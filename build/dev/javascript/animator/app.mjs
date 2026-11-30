//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import { after } from "./app_ffi.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Line } from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, error, shape_slider, speed, drawings, current_name, hue_offset, rainbow_speed, trail_style, background) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.current_name = current_name;
    this.hue_offset = hue_offset;
    this.rainbow_speed = rainbow_speed;
    this.trail_style = trail_style;
    this.background = background;
  }
}
export const Model$Model = (source, code_open, output, error, shape_slider, speed, drawings, current_name, hue_offset, rainbow_speed, trail_style, background) =>
  new Model(source,
  code_open,
  output,
  error,
  shape_slider,
  speed,
  drawings,
  current_name,
  hue_offset,
  rainbow_speed,
  trail_style,
  background);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$6 = (value) => value.drawings;
export const Model$Model$current_name = (value) => value.current_name;
export const Model$Model$7 = (value) => value.current_name;
export const Model$Model$hue_offset = (value) => value.hue_offset;
export const Model$Model$8 = (value) => value.hue_offset;
export const Model$Model$rainbow_speed = (value) => value.rainbow_speed;
export const Model$Model$9 = (value) => value.rainbow_speed;
export const Model$Model$trail_style = (value) => value.trail_style;
export const Model$Model$10 = (value) => value.trail_style;
export const Model$Model$background = (value) => value.background;
export const Model$Model$11 = (value) => value.background;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class TickHue extends $CustomType {}
export const Msg$TickHue$const = new TickHue();
export const Msg$TickHue = () => Msg$TickHue$const;
export const Msg$isTickHue = (value) => value instanceof TickHue;

export class SetRainbowSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetRainbowSpeed = ($0) => new SetRainbowSpeed($0);
export const Msg$isSetRainbowSpeed = (value) =>
  value instanceof SetRainbowSpeed;
export const Msg$SetRainbowSpeed$0 = (value) => value[0];

export class SetTrailStyle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetTrailStyle = ($0) => new SetTrailStyle($0);
export const Msg$isSetTrailStyle = (value) => value instanceof SetTrailStyle;
export const Msg$SetTrailStyle$0 = (value) => value[0];

export class SetBackground extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetBackground = ($0) => new SetBackground($0);
export const Msg$isSetBackground = (value) => value instanceof SetBackground;
export const Msg$SetBackground$0 = (value) => value[0];

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class NewStars extends $CustomType {}
export const Msg$NewStars$const = new NewStars();
export const Msg$NewStars = () => Msg$NewStars$const;
export const Msg$isNewStars = (value) => value instanceof NewStars;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://kumajir0.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

/**
 * Returns an HSL color string that cycles through the rainbow.
 * `index` is the path’s position, `total` is how many paths there are.
 * 
 * @ignore
 */
function rainbow_color(index, total, offset) {
  let total$1 = $int.max(total, 1);
  let base = (divideFloat($int.to_float(index), $int.to_float(total$1))) * 360.0;
  let _block;
  let $ = $float.modulo(base + offset, 360.0);
  if ($ instanceof Ok) {
    let v = $[0];
    _block = v;
  } else {
    _block = 0.0;
  }
  let hue = _block;
  return ("hsl(" + $float.to_string(hue)) + ", 100%, 50%)";
}

function hue_tick() {
  return $effect.from(
    (dispatch) => {
      return after(30, () => { return dispatch(Msg$TickHue$const); });
    },
  );
}

export function init(_) {
  let _block;
  let $ = $data.load_library();
  if ($ instanceof $option.Some) {
    let stored = $[0];
    let missing = $list.filter(
      $examples.all,
      (e) => { return !$list.any(stored, (s) => { return s[0] === e[0]; }); },
    );
    _block = $list.append(stored, missing);
  } else {
    _block = $examples.all;
  }
  let drawings = _block;
  let _block$1;
  let $1 = $data.load_current();
  if ($1 instanceof $option.Some) {
    let name = $1[0];
    _block$1 = name;
  } else {
    if (drawings instanceof $Empty) {
      _block$1 = "untitled";
    } else {
      let name = drawings.head[0];
      _block$1 = name;
    }
  }
  let current_name = _block$1;
  let _block$2;
  let $2 = $list.find(drawings, (p) => { return p[0] === current_name; });
  if ($2 instanceof Ok) {
    let s = $2[0][1];
    _block$2 = s;
  } else {
    _block$2 = default_code;
  }
  let source = _block$2;
  return [
    new Model(
      source,
      true,
      "",
      Option$None$const,
      0,
      1.0,
      drawings,
      current_name,
      0.0,
      1.0,
      "classic",
      "space",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          listPrepend(
            $effect.from((_) => { return $render.set_speed(1.0); }),
            listPrepend(hue_tick(), $List$Empty$const),
          ),
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function update_from_shape(model, value) {
  let model$1 = new Model(
    model.source,
    model.code_open,
    model.output,
    model.error,
    value,
    model.speed,
    model.drawings,
    model.current_name,
    model.hue_offset,
    model.rainbow_speed,
    model.trail_style,
    model.background,
  );
  let $ = run_source(value, model$1.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let total = $list.length(paths);
    let render_paths = $list.index_map(
      paths,
      (p, i) => {
        return $render.render_path(
          p,
          rainbow_color(i, total, model$1.hue_offset),
        );
      },
    );
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        model$1.output,
        Option$None$const,
        model$1.shape_slider,
        model$1.speed,
        model$1.drawings,
        model$1.current_name,
        model$1.hue_offset,
        model$1.rainbow_speed,
        model$1.trail_style,
        model$1.background,
      ),
      $effect.from((_) => { return $render.set_drawing(render_paths); }),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        model$1.output,
        new Some(msg),
        model$1.shape_slider,
        model$1.speed,
        model$1.drawings,
        model$1.current_name,
        model$1.hue_offset,
        model$1.rainbow_speed,
        model$1.trail_style,
        model$1.background,
      ),
      $effect.none(),
    ];
  }
}

function update_from_code(model, text) {
  let drawings = $list.map(
    model.drawings,
    (pair) => {
      let $ = pair[0] === model.current_name;
      if ($) {
        return [model.current_name, text];
      } else {
        return pair;
      }
    },
  );
  $data.save_library(drawings);
  $data.save_current(model.current_name);
  let $ = run_source(model.shape_slider, text);
  if ($ instanceof Ok) {
    let paths = $[0];
    let total = $list.length(paths);
    let render_paths = $list.index_map(
      paths,
      (p, i) => {
        return $render.render_path(p, rainbow_color(i, total, model.hue_offset));
      },
    );
    return [
      new Model(
        text,
        model.code_open,
        "",
        Option$None$const,
        model.shape_slider,
        model.speed,
        drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        model.trail_style,
        model.background,
      ),
      $effect.from((_) => { return $render.set_drawing(render_paths); }),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        text,
        model.code_open,
        "",
        new Some(msg),
        model.shape_slider,
        model.speed,
        drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        model.trail_style,
        model.background,
      ),
      $effect.none(),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    return update_from_code(model, text);
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        model.trail_style,
        model.background,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    return update_from_shape(model, value);
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.error,
        model.shape_slider,
        rate,
        model.drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        model.trail_style,
        model.background,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    if (name === "__new__") {
      let new_name = $data.prompt_drawing_name();
      if (new_name === "") {
        return [model, $effect.none()];
      } else {
        let name$1 = new_name;
        let _block;
        let $ = $list.any(model.drawings, (p) => { return p[0] === name$1; });
        if ($) {
          _block = name$1 + " (2)";
        } else {
          _block = name$1;
        }
        let name$2 = _block;
        let new_source = default_code;
        let drawings = $list.append(
          model.drawings,
          listPrepend([name$2, new_source], $List$Empty$const),
        );
        $data.save_library(drawings);
        return [
          new Model(
            new_source,
            model.code_open,
            model.output,
            Option$None$const,
            model.shape_slider,
            model.speed,
            drawings,
            name$2,
            model.hue_offset,
            model.rainbow_speed,
            model.trail_style,
            model.background,
          ),
          $editor.mount(new_source, (var0) => { return new SetCode(var0); }),
        ];
      }
    } else {
      $data.save_library(model.drawings);
      $data.save_current(name);
      let $ = $list.find(model.drawings, (pair) => { return pair[0] === name; });
      if ($ instanceof Ok) {
        let source = $[0][1];
        return [
          new Model(
            source,
            model.code_open,
            model.output,
            model.error,
            model.shape_slider,
            model.speed,
            model.drawings,
            name,
            model.hue_offset,
            model.rainbow_speed,
            model.trail_style,
            model.background,
          ),
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
        ];
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof TickHue) {
    let step = 15.0 * model.rainbow_speed;
    let _block;
    let $ = $float.modulo(model.hue_offset + step, 360.0);
    if ($ instanceof Ok) {
      let v = $[0];
      _block = v;
    } else {
      _block = 0.0;
    }
    let new_offset = _block;
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.output,
      model.error,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.current_name,
      new_offset,
      model.rainbow_speed,
      model.trail_style,
      model.background,
    );
    let $1 = run_source(model$1.shape_slider, model$1.source);
    if ($1 instanceof Ok) {
      let paths = $1[0];
      let total = $list.length(paths);
      let render_paths = $list.index_map(
        paths,
        (p, i) => {
          return $render.render_path(p, rainbow_color(i, total, new_offset));
        },
      );
      return [
        model$1,
        $effect.batch(
          listPrepend(
            $effect.from((_) => { return $render.set_drawing(render_paths); }),
            listPrepend(hue_tick(), $List$Empty$const),
          ),
        ),
      ];
    } else {
      return [model$1, hue_tick()];
    }
  } else if (msg instanceof SetRainbowSpeed) {
    let r = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current_name,
        model.hue_offset,
        r,
        model.trail_style,
        model.background,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetTrailStyle) {
    let style = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        style,
        model.background,
      ),
      $effect.from((_) => { return $render.set_trail_style(style); }),
    ];
  } else if (msg instanceof SetBackground) {
    let style = msg[0];
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.current_name,
        model.hue_offset,
        model.rainbow_speed,
        model.trail_style,
        style,
      ),
      $effect.from((_) => { return $render.set_background(style); }),
    ];
  } else if (msg instanceof Replay) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else {
    return [model, $effect.from((_) => { return $render.new_stars(); })];
  }
}

/**
 *to view any errors :)
 * 
 * @ignore
 */
function view_error_banner(model) {
  let $ = model.error;
  if ($ instanceof Some) {
    let msg = $[0];
    return $html.div(
      listPrepend($attr.class$("error-banner"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

/**
 * q.10 and q.11 sorta
 * 
 * @ignore
 */
function view_drawing_select(model) {
  return $html.select(
    listPrepend(
      $attr.attribute("data-test-id", "drawing-select"),
      listPrepend(
        $event.on_change((var0) => { return new SelectDrawing(var0); }),
        $List$Empty$const,
      ),
    ),
    $list.append(
      $list.map(
        model.drawings,
        (pair) => {
          let name = pair[0];
          return $html.option(
            listPrepend(
              $attr.value(name),
              listPrepend(
                $attr.selected(name === model.current_name),
                $List$Empty$const,
              ),
            ),
            name,
          );
        },
      ),
      listPrepend(
        $html.option(
          listPrepend($attr.value("__new__"), $List$Empty$const),
          "New drawing…",
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    toList([
      $html.label(
        $List$Empty$const,
        listPrepend($html.text("Shape"), $List$Empty$const),
      ),
      $html.input(
        listPrepend(
          $attr.type_("range"),
          listPrepend(
            $attr.min("0"),
            listPrepend(
              $attr.max("100"),
              listPrepend(
                $attr.step("1"),
                listPrepend(
                  $attr.value($int.to_string(model.shape_slider)),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $event.on_input(
                        (s) => {
                          let $ = $int.parse(s);
                          if ($ instanceof Ok) {
                            let n = $[0];
                            return new SetShapeSlider(n);
                          } else {
                            return new SetShapeSlider(model.shape_slider);
                          }
                        },
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $html.label(
        $List$Empty$const,
        listPrepend(
          $html.text("Speed: " + $float.to_string(model.speed)),
          $List$Empty$const,
        ),
      ),
      $html.input(
        listPrepend(
          $attr.type_("range"),
          listPrepend(
            $attr.min("-3"),
            listPrepend(
              $attr.max("3"),
              listPrepend(
                $attr.step("0.1"),
                listPrepend(
                  $attr.value($float.to_string(model.speed)),
                  listPrepend(
                    $attr.attribute("data-test-id", "speed-slider"),
                    listPrepend(
                      $event.on_input(
                        (s) => {
                          let cleaned = $string.trim(s);
                          let $ = $float.parse(cleaned);
                          if ($ instanceof Ok) {
                            let n = $[0];
                            return new SetSpeed(n);
                          } else {
                            let $1 = $string.contains(cleaned, "-");
                            if ($1) {
                              return new SetSpeed(-3.0);
                            } else {
                              return new SetSpeed(3.0);
                            }
                          }
                        },
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $html.label(
        $List$Empty$const,
        listPrepend($html.text("Rainbow Intensity!!"), $List$Empty$const),
      ),
      $html.input(
        listPrepend(
          $attr.type_("range"),
          listPrepend(
            $attr.min("0"),
            listPrepend(
              $attr.max("5"),
              listPrepend(
                $attr.step("0.1"),
                listPrepend(
                  $attr.value($float.to_string(model.rainbow_speed)),
                  listPrepend(
                    $event.on_input(
                      (s) => {
                        let $ = $float.parse(s);
                        if ($ instanceof Ok) {
                          let n = $[0];
                          return new SetRainbowSpeed(n);
                        } else {
                          return new SetRainbowSpeed(model.rainbow_speed);
                        }
                      },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $html.label(
        $List$Empty$const,
        listPrepend($html.text("Trail"), $List$Empty$const),
      ),
      $html.select(
        listPrepend(
          $event.on_change((var0) => { return new SetTrailStyle(var0); }),
          $List$Empty$const,
        ),
        listPrepend(
          $html.option(
            listPrepend(
              $attr.value("classic"),
              listPrepend(
                $attr.selected(model.trail_style === "classic"),
                $List$Empty$const,
              ),
            ),
            "Classic stripes",
          ),
          listPrepend(
            $html.option(
              listPrepend(
                $attr.value("rainbow"),
                listPrepend(
                  $attr.selected(model.trail_style === "rainbow"),
                  $List$Empty$const,
                ),
              ),
              "Shifting rainbow",
            ),
            $List$Empty$const,
          ),
        ),
      ),
      $html.label(
        $List$Empty$const,
        listPrepend($html.text("Background"), $List$Empty$const),
      ),
      $html.select(
        listPrepend(
          $event.on_change((var0) => { return new SetBackground(var0); }),
          $List$Empty$const,
        ),
        listPrepend(
          $html.option(
            listPrepend(
              $attr.value("space"),
              listPrepend(
                $attr.selected(model.background === "space"),
                $List$Empty$const,
              ),
            ),
            "Starry space",
          ),
          listPrepend(
            $html.option(
              listPrepend(
                $attr.value("plain"),
                listPrepend(
                  $attr.selected(model.background === "plain"),
                  $List$Empty$const,
                ),
              ),
              "Plain",
            ),
            $List$Empty$const,
          ),
        ),
      ),
      $html.button(
        listPrepend($event.on_click(Msg$Replay$const), $List$Empty$const),
        listPrepend($html.text("Replay"), $List$Empty$const),
      ),
      $html.button(
        listPrepend($event.on_click(Msg$NewStars$const), $List$Empty$const),
        listPrepend($html.text("New stars"), $List$Empty$const),
      ),
    ]),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_controls(model),
          listPrepend(
            view_drawing_select(model),
            listPrepend(view_error_banner(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      531,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 16114,
        end: 16163,
        pattern_start: 16125,
        pattern_end: 16130
      }
    )
  }
  return undefined;
}
