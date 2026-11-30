//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import { Ok, Error, Empty as $Empty, List$Empty$const as $List$Empty$const } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const current_key = "current";

/**
 * our key yo
 * 
 * @ignore
 */
const library_key = "library";

export function save_current(name) {
  return storage_set(current_key, name);
}

export function load_current() {
  let $ = storage_get(current_key);
  if ($ instanceof Ok) {
    let name = $[0];
    return new $option.Some(name);
  } else {
    return $option.Option$None$const;
  }
}

/**
 * encodes a list of #(name, source) into a single string!
 */
export function encode_library(drawings) {
  let _pipe = drawings;
  let _pipe$1 = $list.map(
    _pipe,
    (pair) => {
      let name = pair[0];
      let source = pair[1];
      return (name + "\n") + source;
    },
  );
  return $string.join(_pipe$1, "\n---\n");
}

/**
 * decode teh string produced by encode_library, returns an empty list on failure
 */
export function decode_library(stored) {
  let $ = $string.trim(stored);
  if ($ === "") {
    return $List$Empty$const;
  } else {
    let text = $;
    let _pipe = text;
    let _pipe$1 = $string.split(_pipe, "\n---\n");
    return $list.filter_map(
      _pipe$1,
      (chunk) => {
        let $1 = $string.split_once(chunk, "\n");
        if ($1 instanceof Ok) {
          let name = $1[0][0];
          let source = $1[0][1];
          return new Ok([$string.trim(name), source]);
        } else {
          return new Error(undefined);
        }
      },
    );
  }
}

export function load_library() {
  let $ = storage_get(library_key);
  if ($ instanceof Ok) {
    let text = $[0];
    let decoded = decode_library(text);
    if (decoded instanceof $Empty) {
      return $option.Option$None$const;
    } else {
      let drawings = decoded;
      return new $option.Some(drawings);
    }
  } else {
    return $option.Option$None$const;
  }
}

export function save_library(drawings) {
  return storage_set(library_key, encode_library(drawings));
}
