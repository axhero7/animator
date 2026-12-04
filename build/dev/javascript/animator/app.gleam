//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library}
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render.{type RenderPath}
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://axhero7.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const stroke_color = "#e8d8b0"

const initial_shape_slider = 50

const initial_speed = 1.0

const new_drawing_value = "__new__"

@external(javascript, "./math_ffi.mjs", "atan2Deg")
fn atan2_deg(y: Float, x: Float) -> Float

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The saved drawings and which one is currently open.
    library: Library,
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // The integer passed to draw(shape_slider), in [0, 100].
    shape_slider: Int,
    // Animation speed multiplier (positive = forward, negative = backward, 0 = stopped).
    speed: Float,
    // Whether playback is paused via the play/pause button.
    paused: Bool,
    // Parse or evaluation error for the current source, if any.
    error: Option(String),
    // Bumped when a new-drawing prompt is cancelled so <select> resets its DOM value.
    select_version: Int,
    // Kaleidoscope rotational symmetry folds (1..12).
    symmetry: Int,
    // Whether to mirror each symmetry fold across the vertical axis.
    mirror: Bool,
    // Whether luminous neon glow rendering is enabled.
    glow: Bool,
    // Whether the world-coordinate grid overlay is visible.
    grid: Bool,
    // Current animation clock and total duration, in tenths of a second.
    clock: Float,
    end_clock: Float,
    // Live hovered world coordinate on the canvas, if pointer is inside canvas.
    hover: Option(#(Int, Int)),
    // Click-pinned world coordinate for easy copying into draw code.
    pinned: Option(#(Int, Int)),
  )
}

pub type Msg {
  SetCode(String)
  SetShapeSlider(String)
  SetSpeed(String)
  TogglePause
  ResetClock
  ScrubClock(String)
  TimeUpdated(Float, Float)
  SetSymmetry(String)
  ToggleMirror
  ToggleGlow
  ToggleGrid
  PointerMoved(Int, Int, Bool)
  PointerClicked(Int, Int)
  ClearPin
  SelectDrawing(String)
  NewDrawingNamed(String)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let source = data.current_source(library)
  let #(err, rendered) = eval_and_render(initial_shape_slider, source)
  let model =
    Model(
      library: library,
      source: source,
      code_open: True,
      shape_slider: initial_shape_slider,
      speed: initial_speed,
      paused: False,
      error: err,
      select_version: 0,
      symmetry: 1,
      mirror: False,
      glow: False,
      grid: False,
      clock: 0.0,
      end_clock: 0.0,
      hover: None,
      pinned: None,
    )
  #(
    model,
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) {
        render.on_time_update(fn(cur, end) { dispatch(TimeUpdated(cur, end)) })
        render.on_pointer_update(
          fn(x, y, inside) { dispatch(PointerMoved(x, y, inside)) },
          fn(x, y) { dispatch(PointerClicked(x, y)) },
        )
        render.set_symmetry(1, False)
        render.set_glow(False)
        render.set_grid(False)
        render.set_speed(initial_speed)
        render.reset_clock()
        render.set_drawing(rendered)
      }),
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

fn eval_and_render(
  shape_slider: Int,
  source: String,
) -> #(Option(String), List(RenderPath)) {
  case run_source(shape_slider, source) {
    Ok(paths) -> #(
      None,
      list.map(paths, fn(path) { render.render_path(path, stroke_color) }),
    )
    Error(msg) -> #(Some(msg), [])
  }
}

fn parse_int(raw: String) -> Result(Int, Nil) {
  case int.parse(raw) {
    Ok(n) -> Ok(n)
    Error(Nil) -> float.parse(raw) |> result.map(float.round)
  }
}

fn parse_float(raw: String) -> Result(Float, Nil) {
  case float.parse(raw) {
    Ok(f) -> Ok(f)
    Error(Nil) -> int.parse(raw) |> result.map(int.to_float)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, save and evaluate user code.
    SetCode(text) -> {
      let library = data.update_current_source(model.library, text)
      let #(err, rendered) = eval_and_render(model.shape_slider, text)
      #(
        Model(..model, library: library, source: text, error: err),
        effect.from(fn(_) {
          data.save(library)
          render.set_drawing(rendered)
        }),
      )
    }

    SetShapeSlider(raw) ->
      case parse_int(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(value) ->
          case value == model.shape_slider {
            True -> #(model, effect.none())
            False -> {
              let #(err, rendered) = eval_and_render(value, model.source)
              #(
                Model(..model, shape_slider: value, error: err),
                effect.from(fn(_) { render.set_drawing(rendered) }),
              )
            }
          }
      }

    SetSpeed(raw) ->
      case parse_float(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(rate) ->
          case rate == model.speed && !model.paused {
            True -> #(model, effect.none())
            False -> #(
              Model(..model, speed: rate, paused: False),
              effect.from(fn(_) { render.set_speed(rate) }),
            )
          }
      }

    TogglePause ->
      case model.paused {
        False -> #(
          Model(..model, paused: True),
          effect.from(fn(_) { render.set_speed(0.0) }),
        )
        True -> {
          let resume_speed = case model.speed == 0.0 {
            True -> initial_speed
            False -> model.speed
          }
          #(
            Model(..model, speed: resume_speed, paused: False),
            effect.from(fn(_) { render.set_speed(resume_speed) }),
          )
        }
      }

    ResetClock -> #(
      Model(..model, clock: 0.0),
      effect.from(fn(_) { render.reset_clock() }),
    )

    ScrubClock(raw) ->
      case parse_float(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(t) -> #(
          Model(..model, clock: t),
          effect.from(fn(_) { render.set_clock(t) }),
        )
      }

    TimeUpdated(cur, end) -> #(
      Model(..model, clock: cur, end_clock: end),
      effect.none(),
    )

    SetSymmetry(raw) ->
      case parse_int(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(folds) -> {
          let clamped = int.clamp(folds, 1, 12)
          #(
            Model(..model, symmetry: clamped),
            effect.from(fn(_) { render.set_symmetry(clamped, model.mirror) }),
          )
        }
      }

    ToggleMirror -> {
      let next = !model.mirror
      #(
        Model(..model, mirror: next),
        effect.from(fn(_) { render.set_symmetry(model.symmetry, next) }),
      )
    }

    ToggleGlow -> {
      let next = !model.glow
      #(Model(..model, glow: next), effect.from(fn(_) { render.set_glow(next) }))
    }

    ToggleGrid -> {
      let next = !model.grid
      let pinned = case next {
        True -> model.pinned
        False -> None
      }
      #(
        Model(..model, grid: next, pinned: pinned),
        effect.from(fn(_) { render.set_grid(next) }),
      )
    }

    PointerMoved(x, y, inside) ->
      case inside {
        True -> #(Model(..model, hover: Some(#(x, y))), effect.none())
        False -> #(Model(..model, hover: None), effect.none())
      }

    PointerClicked(x, y) -> #(
      Model(..model, pinned: Some(#(x, y))),
      effect.none(),
    )

    ClearPin -> #(Model(..model, pinned: None), effect.none())

    SelectDrawing(choice) ->
      case choice == new_drawing_value {
        True -> #(
          model,
          effect.from(fn(dispatch) {
            dispatch(NewDrawingNamed(data.prompt_drawing_name()))
          }),
        )
        False -> open_drawing(model, choice)
      }

    NewDrawingNamed(raw_name) -> {
      let name = string.trim(raw_name)
      case name == "" || name == new_drawing_value {
        True -> #(
          Model(..model, select_version: model.select_version + 1),
          effect.none(),
        )
        False ->
          case data.has_drawing(model.library, name) {
            True ->
              open_drawing(
                Model(..model, select_version: model.select_version + 1),
                name,
              )
            False -> {
              let source = data.starter_code
              let library = data.add_drawing(model.library, name, source)
              let #(err, rendered) = eval_and_render(model.shape_slider, source)
              #(
                Model(
                  ..model,
                  library: library,
                  source: source,
                  error: err,
                  select_version: model.select_version + 1,
                ),
                effect.batch([
                  editor.mount(source, SetCode),
                  effect.from(fn(_) {
                    data.save(library)
                    render.reset_clock()
                    render.set_drawing(rendered)
                  }),
                ]),
              )
            }
          }
      }
    }
  }
}

fn open_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case data.find_source(model.library, name) {
    Error(Nil) -> #(
      Model(..model, select_version: model.select_version + 1),
      effect.none(),
    )
    Ok(source) -> {
      let library = data.set_current(model.library, name)
      let #(err, rendered) = eval_and_render(model.shape_slider, source)
      #(
        Model(..model, library: library, source: source, error: err),
        effect.batch([
          editor.mount(source, SetCode),
          effect.from(fn(_) {
            data.save(library)
            render.reset_clock()
            render.set_drawing(rendered)
          }),
        ]),
      )
    }
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and the animated canvas
// with its timeline scrubber and control panel on the right. The code column
// can be hidden to expand the right pane.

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
  html.div([attr.class("right-col")], [
    html.div([attr.class("canvas-area")], [
      view_reveal_code(model),
      view_coord_hud(model),
      html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
      view_error(model.error),
    ]),
    view_timeline(model),
    view_controls(model),
  ])
}

fn view_coord_hud(model: Model) -> Element(Msg) {
  case model.hover, model.pinned, model.grid {
    None, None, False -> element.none()
    _, _, _ ->
      html.div([attr.class("coord-hud")], [
        case model.hover {
          Some(#(x, y)) -> {
            let fx = int.to_float(x)
            let fy = int.to_float(y)
            let r =
              float.square_root(fx *. fx +. fy *. fy)
              |> result.unwrap(0.0)
              |> float.round
            let deg = float.round(atan2_deg(fy, fx))
            html.span([attr.class("coord-pill")], [
              html.text(
                "Point("
                <> int.to_string(x)
                <> ", "
                <> int.to_string(y)
                <> ")  ·  r="
                <> int.to_string(r)
                <> "  θ="
                <> int.to_string(deg)
                <> "°",
              ),
            ])
          }
          None ->
            case model.grid {
              True ->
                html.span([attr.class("coord-pill coord-pill-muted")], [
                  html.text("Hover canvas to inspect · Click to pin Point"),
                ])
              False -> element.none()
            }
        },
        case model.pinned {
          Some(#(px, py)) ->
            html.span([attr.class("coord-pill coord-pill-pin")], [
              html.text(
                "Pinned: Point("
                <> int.to_string(px)
                <> ", "
                <> int.to_string(py)
                <> ")",
              ),
              html.button(
                [
                  attr.class("pin-clear"),
                  attr.attribute("title", "Clear pinned point"),
                  event.on_click(ClearPin),
                ],
                [html.text("×")],
              ),
            ])
          None -> element.none()
        },
      ])
  }
}

fn view_error(error: Option(String)) -> Element(Msg) {
  case error {
    None -> element.none()
    Some(msg) ->
      html.div(
        [attr.class("error-banner"), attr.attribute("role", "alert")],
        [
          html.span([attr.class("error-label")], [html.text("Error")]),
          html.pre([attr.class("error-text")], [html.text(msg)]),
        ],
      )
  }
}

fn view_timeline(model: Model) -> Element(Msg) {
  let pause_icon = case model.paused {
    True -> "▶"
    False -> "⏸"
  }
  let pause_title = case model.paused {
    True -> "Play"
    False -> "Pause"
  }
  let max_t = case model.end_clock >. 0.0 {
    True -> model.end_clock
    False -> 1.0
  }

  html.div([attr.class("timeline-bar")], [
    html.div([attr.class("playback-buttons")], [
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", pause_title),
          attr.attribute("aria-label", pause_title),
          event.on_click(TogglePause),
        ],
        [html.text(pause_icon)],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Restart animation"),
          attr.attribute("aria-label", "Restart animation"),
          event.on_click(ResetClock),
        ],
        [html.text("↺")],
      ),
    ]),
    html.input([
      attr.type_("range"),
      attr.class("slider timeline-slider"),
      attr.min("0"),
      attr.max(float.to_string(max_t)),
      attr.step("0.1"),
      attr.value(float.to_string(model.clock)),
      attr.attribute("aria-label", "Animation timeline"),
      event.on_input(ScrubClock),
      event.on_change(ScrubClock),
    ]),
    html.span([attr.class("timeline-readout")], [
      html.text(
        format_seconds(model.clock) <> " / " <> format_seconds(model.end_clock),
      ),
    ]),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  let effective_speed = case model.paused {
    True -> 0.0
    False -> model.speed
  }

  html.div([attr.class("controls")], [
    html.div([attr.class("controls-row")], [
      view_drawing_select(model),
      html.label([attr.class("slider-group")], [
        html.span([attr.class("control-label")], [html.text("Shape")]),
        html.input([
          attr.type_("range"),
          attr.class("slider"),
          attr.min("0"),
          attr.max("100"),
          attr.step("1"),
          attr.value(int.to_string(model.shape_slider)),
          attr.attribute("data-test-id", "shape-slider"),
          event.on_input(SetShapeSlider),
          event.on_change(SetShapeSlider),
        ]),
        html.span([attr.class("slider-value")], [
          html.text(int.to_string(model.shape_slider)),
        ]),
      ]),
      html.label([attr.class("slider-group")], [
        html.span([attr.class("control-label")], [html.text("Speed")]),
        html.input([
          attr.type_("range"),
          attr.class("slider"),
          attr.min("-4"),
          attr.max("4"),
          attr.step("0.1"),
          attr.value(float.to_string(model.speed)),
          attr.attribute("data-test-id", "speed-slider"),
          event.on_input(SetSpeed),
          event.on_change(SetSpeed),
        ]),
        html.span([attr.class("slider-value")], [
          html.text(format_speed(effective_speed)),
        ]),
      ]),
    ]),
    html.div([attr.class("controls-row lab-row")], [
      html.label([attr.class("slider-group symmetry-group")], [
        html.span([attr.class("control-label")], [html.text("Symmetry")]),
        html.input([
          attr.type_("range"),
          attr.class("slider"),
          attr.min("1"),
          attr.max("12"),
          attr.step("1"),
          attr.value(int.to_string(model.symmetry)),
          attr.attribute("aria-label", "Kaleidoscope symmetry folds"),
          event.on_input(SetSymmetry),
          event.on_change(SetSymmetry),
        ]),
        html.span([attr.class("slider-value")], [
          html.text(int.to_string(model.symmetry) <> "×"),
        ]),
      ]),
      html.div([attr.class("lab-toggles")], [
        view_toggle_btn(
          "Mirror",
          "Reflect each symmetry fold across the vertical axis",
          model.mirror,
          ToggleMirror,
        ),
        view_toggle_btn(
          "Glow",
          "Enable luminous neon glow effect",
          model.glow,
          ToggleGlow,
        ),
        view_toggle_btn(
          "Grid",
          "Show world-coordinate grid and symmetry guides",
          model.grid,
          ToggleGrid,
        ),
      ]),
    ]),
  ])
}

fn view_toggle_btn(
  label: String,
  tooltip: String,
  active: Bool,
  on_click: Msg,
) -> Element(Msg) {
  let cls = case active {
    True -> "toggle-btn active"
    False -> "toggle-btn"
  }
  html.button(
    [
      attr.class(cls),
      attr.attribute("title", tooltip),
      attr.attribute("aria-pressed", case active {
        True -> "true"
        False -> "false"
      }),
      event.on_click(on_click),
    ],
    [html.text(label)],
  )
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  let drawing_options =
    list.map(model.library.drawings, fn(d) {
      html.option(
        [attr.value(d.name), attr.selected(d.name == model.library.current)],
        d.name,
      )
    })
  let new_option =
    html.option(
      [attr.value(new_drawing_value), attr.selected(False)],
      "New drawing...",
    )
  let options = list.append(drawing_options, [new_option])

  html.label([attr.class("select-group")], [
    html.span([attr.class("control-label")], [html.text("Drawing")]),
    keyed.div([attr.class("select-wrap")], [
      #(
        int.to_string(model.select_version),
        html.select(
          [
            attr.class("drawing-select"),
            attr.attribute("data-test-id", "drawing-select"),
            attr.value(model.library.current),
            event.on_change(SelectDrawing),
          ],
          options,
        ),
      ),
    ]),
  ])
}

fn format_speed(rate: Float) -> String {
  let tenths = float.round(rate *. 10.0)
  let sign = case tenths < 0 {
    True -> "-"
    False -> ""
  }
  let abs_tenths = int.absolute_value(tenths)
  let whole = abs_tenths / 10
  let frac = abs_tenths % 10
  sign <> int.to_string(whole) <> "." <> int.to_string(frac) <> "×"
}

fn format_seconds(tenths_f: Float) -> String {
  let tenths = int.max(0, float.round(tenths_f))
  let whole = tenths / 10
  let frac = tenths % 10
  int.to_string(whole) <> "." <> int.to_string(frac) <> "s"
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

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
