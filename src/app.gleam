//// Animator -- an application for program-generated drawings.

import examples
import builtins
import drawing
import editor
import errors
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
//import shape.{type Path}

///added these one cuz grok told me to and i'm a bot
import gleam/option.{type Option, None, Some}
import gleam/list 
import render
import gleam/float
import gleam/int
import data
import shape.{type Path, Line}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://kumajir0.github.io/animator/".
pub const public_url = "https://github.com/kumajir0/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = True

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1zV_Hmsom02VVn7JXbxJZa4W7osNjTRfd/view?usp=drive_link"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = True

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// Coloring of the paths to be rainbow for our extension! :) 
/// Returns an HSL color string that cycles through the rainbow.
/// `index` is the path’s position, `total` is how many paths there are.
fn rainbow_color(index: Int, total: Int, offset: Float) -> String {
  let total = int.max(total, 1)
  let base = int.to_float(index) /. int.to_float(total) *. 360.0
  let hue = case float.modulo(base +. offset, 360.0) {
    Ok(v) -> v
    Error(_) -> 0.0
  }
  "hsl(" <> float.to_string(hue) <> ", 100%, 50%)"
}

///added from the app_ffi.mjs file so taht we can have a changing rainbow
@external(javascript, "./app_ffi.mjs", "after")
fn after(ms: Int, callback: fn() -> Nil) -> Nil

fn hue_tick() -> Effect(Msg) {
  effect.from(fn(dispatch) {
    after(30, fn() { dispatch(TickHue) })
  })
}



// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    ///new types!
    error: Option(String), //q9
    shape_slider: Int, // q1
    speed: Float, //q10, pos or neg
    //q11
    drawings: List(#(String, String)), //name, source
    current_name: String,
    ///extension! 
    hue_offset: Float,
    rainbow_speed: Float,
    trail_style: String, 
    background: String,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode
  //added these!
  SetShapeSlider(Int)
  SetSpeed(Float)
  //q11
  SelectDrawing(String) //name chosen in the <select>
  // extension 👀
  TickHue
  SetRainbowSpeed(Float)
  SetTrailStyle(String)
  SetBackground(String)
  Replay
  NewStars
}

// ── Init ───────────────────────────────────────────────────────────────────────
pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
    let drawings = case data.load_library() {
    option.Some(stored) -> {
      // Add any built-in examples the saved library doesn't have yet.
      let missing =
        list.filter(examples.all, fn(e) {
          !list.any(stored, fn(s) { s.0 == e.0 })
        })
      list.append(stored, missing)
    }
    option.None -> examples.all
  }
  let current_name = case data.load_current() {
    option.Some(name) -> name
    option.None -> {
      case drawings {
        [#(name, _), ..] -> name
        [] -> "untitled"
      }
    }
  }
  let source = case list.find(drawings, fn(p) { p.0 == current_name }) {
    Ok(#(_, s)) -> s
    Error(_) -> default_code
  }
  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      error: None,
      shape_slider: 0,
      speed: 1.0,
      drawings: drawings,
      current_name: current_name,
      hue_offset: 0.0,
      rainbow_speed: 1.0,
      trail_style: "classic",
      background: "space",
    ),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
      effect.from(fn(_) {render.set_speed(1.0) }),
      hue_tick(),
    ]),
  )
}


// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    Replay -> #(model, effect.from(fn(_) { render.reset_clock() }))
    NewStars -> #(model, effect.from(fn(_) { render.new_stars() }))
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())
    TickHue -> {
      let step = 15.0 *. model.rainbow_speed
      let new_offset = case float.modulo(model.hue_offset +. step, 360.0) {
        Ok(v) -> v
        Error(_) -> 0.0
    }
    let model = Model(..model, hue_offset: new_offset)
    case run_source(model.shape_slider, model.source) {
      Ok(paths) -> {
        let total = list.length(paths)
        let render_paths =
          list.index_map(paths, fn(p, i) {
            render.render_path(p, rainbow_color(i, total, new_offset))
          })
        #(
          model,
          effect.batch([
            effect.from(fn(_) { render.set_drawing(render_paths) }),
            hue_tick(),
          ]),
        )
      }
      Error(_) -> #(model, hue_tick())
    }
  }
    // After each keystroke in the editor, evaluate user code and report errors.
    //* SetCode(text) ->
      //case run_source(10, text) {
        
      //  Ok(paths) -> {
      //    let render_paths = list.map(paths, fn(p) {render.render_path(p, "#000000") })
      //    #(
      //      Model(..model, source: text, output: "", error: None), effect.from(fn(_) {render.set_drawing(render_paths)}), 
      //    )
      //  }
        // Broken (parse or evaluation): show the error.
      //  Error(msg) -> #(
      //    Model(..model, output: msg, source: text),
      //    effect.none(),
      //  )
      //}
      SetCode(text) -> update_from_code(model, text)
      SetShapeSlider(value) -> update_from_shape(model, value)
      SetSpeed(rate) -> #(
        Model(..model, speed: rate), 
        effect.from(fn(_) {render.set_speed(rate) }) 
      )

    SetRainbowSpeed(r) -> #(Model(..model, rainbow_speed: r), effect.none())  // ← add this arm
    SetTrailStyle(style) -> #(
      Model(..model, trail_style: style),
      effect.from(fn(_) { render.set_trail_style(style) }),
    )
    SetBackground(style) -> #(
    Model(..model, background: style),
    effect.from(fn(_) { render.set_background(style) }),
    )
    // this part ... grr
    SelectDrawing(name) ->
      case name {
      "__new__" -> {
        let new_name = data.prompt_drawing_name()
        case new_name {
          "" -> #(model, effect.none())
          name -> {
            let name = case list.any(model.drawings, fn(p) { p.0 == name }) {
              True -> name <> " (2)"
              False -> name
            }
            let new_source = default_code
            let drawings = list.append(model.drawings, [#(name, new_source)])
            data.save_library(drawings)
            #(
              Model(
                ..model,
                drawings: drawings,
                current_name: name,
                source: new_source,
                error: None,
              ),
              editor.mount(new_source, SetCode),
            )
          }
        }
      }
      _ -> {
        data.save_library(model.drawings)
        data.save_current(name)   
        case list.find(model.drawings, fn(pair) { pair.0 == name }) {
          Ok(#(_, source)) -> #(
            Model(..model, current_name: name, source: source),
            editor.mount(source, SetCode),
          )
          Error(_) -> #(model, effect.none())
          }
        }
      }

  }
}

fn update_from_code(model: Model, text: String) -> #(Model, Effect(Msg)) {
  let drawings =
    list.map(model.drawings, fn(pair) {
      case pair.0 == model.current_name {
        True -> #(model.current_name, text)
        False -> pair
      }
    })
  data.save_library(drawings)   // save the exact text every time
  data.save_current(model.current_name) //so the selected drawings load
  
  case run_source(model.shape_slider, text) {
    //Ok(paths) -> {
      //let render_paths =
      //  list.map(paths, fn(p) { render.render_path(p, "#ffffff") })
      //#(
      //  Model(..model, source: text, drawings: drawings, output: "", error: None),
      //  effect.from(fn(_) { render.set_drawing(render_paths) }),
      //)
    //}
    Ok(paths) -> {
      let total = list.length(paths)
      let render_paths =
        list.index_map(paths, fn(p, i) {
        render.render_path(p, rainbow_color(i, total, model.hue_offset))
      })
    #(
      Model(..model, source: text, drawings: drawings, output: "", error: None),
      effect.from(fn(_) { render.set_drawing(render_paths) }),
    )
}
    Error(msg) -> #(
      Model(..model, source: text, drawings: drawings, output: "", error: Some(msg)),
      effect.none(),
    )
  }
}

fn update_from_shape(model: Model, value: Int) -> #(Model, Effect(Msg)) {
  let model = Model(..model, shape_slider: value)
  case run_source(value, model.source){
    //Ok(paths) -> {
    //  let render_paths = list.map(paths, fn(p) {render.render_path(p, "#ffffff")
    //  })
    //  #(
    //    Model(..model, error: None),
    //    effect.from(fn(_) {render.set_drawing(render_paths) }),
    //  )
    //}
    Ok(paths) -> {
      let total = list.length(paths)
      let render_paths =
        list.index_map(paths, fn(p, i) {
        render.render_path(p, rainbow_color(i, total, model.hue_offset))
      })
      #(
        Model(..model, error: None),
        effect.from(fn(_) { render.set_drawing(render_paths) }),
      ) 
}

    Error(msg) -> #(
      Model(..model, error: Some(msg)), 
      effect.none()
    )

  }
}



// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
    ]),
    view_controls(model),
    view_drawing_select(model),   
    view_error_banner(model),
    
  ])
}

///to view any errors :) 
fn view_error_banner(model: Model) -> Element(Msg) {
  case model.error {
    None -> element.none()
    Some(msg) -> 
      html.div([attr.class("error-banner")], [html.text(msg), ])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    // Shape slider
    html.label([], [html.text("Shape")]),
    html.input([
      attr.type_("range"),
      attr.min("0"),
      attr.max("100"),
      attr.step("1"),
      attr.value(int.to_string(model.shape_slider)),
      attr.attribute("data-test-id", "shape-slider"),
      event.on_input(fn(s) {
        case int.parse(s) {
          Ok(n) -> SetShapeSlider(n)
          Error(_) -> SetShapeSlider(model.shape_slider)
        }
      }),
    ]),

    // Speed slider
    html.label([], [html.text("Speed: " <> float.to_string(model.speed))]),
    html.input([
      attr.type_("range"),
      attr.min("-3"),
      attr.max("3"),
      attr.step("0.1"),
      attr.value(float.to_string(model.speed)),
      attr.attribute("data-test-id", "speed-slider"),
      event.on_input(fn(s) {
        let cleaned = string.trim(s)
        case float.parse(cleaned) {
          Ok(n) -> SetSpeed(n)
          Error(_) -> {
            case string.contains(cleaned, "-") {
              True -> SetSpeed(-3.0)
              False -> SetSpeed(3.0)
            }
          }
        }
      }),
    ]),

    // Rainbow slider
    html.label([], [html.text("Rainbow Intensity!!")]),
    html.input([
      attr.type_("range"),
      attr.min("0"),
      attr.max("5"),
      attr.step("0.1"),
      attr.value(float.to_string(model.rainbow_speed)),
      event.on_input(fn(s) {
        case float.parse(s) {
          Ok(n) -> SetRainbowSpeed(n)
          Error(_) -> SetRainbowSpeed(model.rainbow_speed)
        }
      }),
    ]),

    // Trail style
        // Trail style
    html.label([], [html.text("Trail")]),
    html.select([event.on_change(SetTrailStyle)], [
      html.option(
        [attr.value("classic"), attr.selected(model.trail_style == "classic")],
        "Classic stripes",
      ),
      html.option(
        [attr.value("rainbow"), attr.selected(model.trail_style == "rainbow")],
        "Shifting rainbow",
      ),
    ]),

    // Background
    html.label([], [html.text("Background")]),
    html.select([event.on_change(SetBackground)], [
      html.option(
        [attr.value("space"), attr.selected(model.background == "space")],
        "Starry space",
      ),
      html.option(
        [attr.value("plain"), attr.selected(model.background == "plain")],
        "Plain",
      ),
    ]),
    html.button([event.on_click(Replay)], [html.text("Replay")]),
    html.button([event.on_click(NewStars)], [html.text("New stars")]),
  ])
}

/// q.10 and q.11 sorta
fn view_drawing_select(model: Model) -> Element(Msg) {
  html.select(
    [
      attr.attribute("data-test-id", "drawing-select"),
      event.on_change(SelectDrawing),
    ],
    list.append(
      list.map(model.drawings, fn(pair) {
        let #(name, _) = pair
        html.option(
          [attr.value(name), attr.selected(name == model.current_name)],
          name,
        )
      }),
      [
        html.option([attr.value("__new__")], "New drawing…"),
      ],
    ),
  )
}


// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
