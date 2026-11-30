//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/list
import gleam/option
import gleam/string

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

/// our key yo
const library_key = "library"
const current_key = "current"

pub fn save_current(name: String) -> Nil {
  storage_set(current_key, name)
}

pub fn load_current() -> option.Option(String) {
  case storage_get(current_key) {
    Ok(name) -> option.Some(name)
    Error(_) -> option.None
  }
}
/// encodes a list of #(name, source) into a single string!
pub fn encode_library(drawings: List(#(String, String))) -> String {
    drawings
    |> list.map(fn(pair) {
        let #(name, source) = pair
        name <> "\n" <> source
    })
    |> string.join("\n---\n")
}

/// decode teh string produced by encode_library, returns an empty list on failure 
pub fn decode_library(stored: String) -> List(#(String, String)) {
    case string.trim(stored) {
        "" -> []
        text -> 
            text
            |> string.split("\n---\n")
            |> list.filter_map(fn(chunk) {
                case string.split_once(chunk, "\n") {
                    Ok(#(name, source)) -> Ok(#(string.trim(name), source))
                    Error(_) -> Error(Nil)
                }
            })
    }
}

//load the librarby
pub fn load_library() -> option.Option(List(#(String, String))) 
{
    case storage_get(library_key) {
        Ok(text) -> {
            let decoded = decode_library(text)
            case decoded {
                [] -> option.None
                drawings -> option.Some(drawings)
            }
        }
        Error(_) -> option.None
    }
}

// save the library!
pub fn save_library(drawings: List(#(String, String))) -> Nil {
    storage_set(library_key, encode_library(drawings))
}