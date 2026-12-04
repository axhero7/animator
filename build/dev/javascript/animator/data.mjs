//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const storage_key = "animator_library";

export const starter_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Build the initial library from the built-in examples.
 */
export function default_library() {
  let drawings = $list.map(
    $examples.all,
    (pair) => {
      let name = pair[0];
      let source = pair[1];
      return new Drawing(name, source);
    },
  );
  let _block;
  if (drawings instanceof $Empty) {
    _block = "";
  } else {
    let first = drawings.head;
    _block = first.name;
  }
  let current = _block;
  return new Library(drawings, current);
}

function merge_missing_examples(drawings) {
  let missing = $list.filter_map(
    $examples.all,
    (pair) => {
      let name = pair[0];
      let source = pair[1];
      let $ = $list.any(drawings, (d) => { return d.name === name; });
      if ($) {
        return new Error(undefined);
      } else {
        return new Ok(new Drawing(name, source));
      }
    },
  );
  return $list.append(drawings, missing);
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success(new Drawing(name, source)); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * Restore the saved library from localStorage, falling back to the built-in
 * examples when nothing valid is stored.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = $json.parse(raw, library_decoder());
    if ($1 instanceof Ok) {
      let $2 = $1[0].drawings;
      if ($2 instanceof $Empty) {
        return default_library();
      } else {
        let drawings = $2;
        let current = $1[0].current;
        let first = $2.head;
        let merged = merge_missing_examples(drawings);
        let _block;
        let $3 = $list.any(merged, (d) => { return d.name === current; });
        if ($3) {
          _block = current;
        } else {
          _block = first.name;
        }
        let valid_current = _block;
        return new Library(merged, valid_current);
      }
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

function encode_drawing(drawing) {
  return $json.object(
    listPrepend(
      ["name", $json.string(drawing.name)],
      listPrepend(["source", $json.string(drawing.source)], $List$Empty$const),
    ),
  );
}

function encode_library(library) {
  return $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        ["drawings", $json.array(library.drawings, encode_drawing)],
        $List$Empty$const,
      ),
    ),
  );
}

/**
 * Persist the library to localStorage as JSON text.
 */
export function save(library) {
  let _pipe = library;
  let _pipe$1 = encode_library(_pipe);
  let _pipe$2 = $json.to_string(_pipe$1);
  return ((_capture) => { return storage_set(storage_key, _capture); })(_pipe$2);
}

/**
 * Look up a drawing's source by name.
 */
export function find_source(library, name) {
  let _pipe = $list.find(library.drawings, (d) => { return d.name === name; });
  return $result.map(_pipe, (d) => { return d.source; });
}

/**
 * Return the source code of the currently selected drawing.
 */
export function current_source(library) {
  let _pipe = find_source(library, library.current);
  return $result.unwrap(_pipe, "");
}

/**
 * Check whether a drawing with the given name exists in the library.
 */
export function has_drawing(library, name) {
  return $list.any(library.drawings, (d) => { return d.name === name; });
}

/**
 * Select an existing drawing by name.
 */
export function set_current(library, name) {
  let $ = has_drawing(library, name);
  if ($) {
    return new Library(library.drawings, name);
  } else {
    return library;
  }
}

/**
 * Update the source code of the currently selected drawing.
 */
export function update_current_source(library, source) {
  let drawings = $list.map(
    library.drawings,
    (d) => {
      let $ = d.name === library.current;
      if ($) {
        return new Drawing(d.name, source);
      } else {
        return d;
      }
    },
  );
  return new Library(drawings, library.current);
}

/**
 * Add a new drawing and make it current, or select it if that name already exists.
 */
export function add_drawing(library, name, source) {
  let $ = has_drawing(library, name);
  if ($) {
    return new Library(library.drawings, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend(new Drawing(name, source), $List$Empty$const),
      ),
      name,
    );
  }
}
