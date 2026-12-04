//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result

const storage_key = "animator_library"

pub const starter_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

pub type Drawing {
  Drawing(name: String, source: String)
}

pub type Library {
  Library(drawings: List(Drawing), current: String)
}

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

// ── Library helpers ───────────────────────────────────────────────────────────

/// Build the initial library from the built-in examples.
pub fn default_library() -> Library {
  let drawings =
    list.map(examples.all, fn(pair) {
      let #(name, source) = pair
      Drawing(name: name, source: source)
    })
  let current = case drawings {
    [first, ..] -> first.name
    [] -> ""
  }
  Library(drawings: drawings, current: current)
}

fn merge_missing_examples(drawings: List(Drawing)) -> List(Drawing) {
  let missing =
    list.filter_map(examples.all, fn(pair) {
      let #(name, source) = pair
      case list.any(drawings, fn(d) { d.name == name }) {
        True -> Error(Nil)
        False -> Ok(Drawing(name: name, source: source))
      }
    })
  list.append(drawings, missing)
}

/// Restore the saved library from localStorage, falling back to the built-in
/// examples when nothing valid is stored.
pub fn load() -> Library {
  case storage_get(storage_key) {
    Error(Nil) -> default_library()
    Ok(raw) ->
      case json.parse(raw, library_decoder()) {
        Ok(Library(drawings: [first, ..] as drawings, current: current)) -> {
          let merged = merge_missing_examples(drawings)
          let valid_current = case
            list.any(merged, fn(d) { d.name == current })
          {
            True -> current
            False -> first.name
          }
          Library(drawings: merged, current: valid_current)
        }
        _ -> default_library()
      }
  }
}

/// Persist the library to localStorage as JSON text.
pub fn save(library: Library) -> Nil {
  library
  |> encode_library
  |> json.to_string
  |> storage_set(storage_key, _)
}

/// Return the source code of the currently selected drawing.
pub fn current_source(library: Library) -> String {
  find_source(library, library.current)
  |> result.unwrap("")
}

/// Look up a drawing's source by name.
pub fn find_source(library: Library, name: String) -> Result(String, Nil) {
  list.find(library.drawings, fn(d) { d.name == name })
  |> result.map(fn(d) { d.source })
}

/// Check whether a drawing with the given name exists in the library.
pub fn has_drawing(library: Library, name: String) -> Bool {
  list.any(library.drawings, fn(d) { d.name == name })
}

/// Select an existing drawing by name.
pub fn set_current(library: Library, name: String) -> Library {
  case has_drawing(library, name) {
    True -> Library(..library, current: name)
    False -> library
  }
}

/// Update the source code of the currently selected drawing.
pub fn update_current_source(library: Library, source: String) -> Library {
  let drawings =
    list.map(library.drawings, fn(d) {
      case d.name == library.current {
        True -> Drawing(..d, source: source)
        False -> d
      }
    })
  Library(..library, drawings: drawings)
}

/// Add a new drawing and make it current, or select it if that name already exists.
pub fn add_drawing(library: Library, name: String, source: String) -> Library {
  case has_drawing(library, name) {
    True -> Library(..library, current: name)
    False ->
      Library(
        drawings: list.append(library.drawings, [
          Drawing(name: name, source: source),
        ]),
        current: name,
      )
  }
}

// ── JSON encoding / decoding ──────────────────────────────────────────────────

fn encode_drawing(drawing: Drawing) -> json.Json {
  json.object([
    #("name", json.string(drawing.name)),
    #("source", json.string(drawing.source)),
  ])
}

fn encode_library(library: Library) -> json.Json {
  json.object([
    #("current", json.string(library.current)),
    #("drawings", json.array(library.drawings, encode_drawing)),
  ])
}

fn drawing_decoder() -> decode.Decoder(Drawing) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(Drawing(name: name, source: source))
}

fn library_decoder() -> decode.Decoder(Library) {
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  decode.success(Library(drawings: drawings, current: current))
}
