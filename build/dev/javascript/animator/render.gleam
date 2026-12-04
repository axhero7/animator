//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/list
import shape.{
  type Path, type Point, type Shape, Arc, Bezier, Circle, Color, Colored, Line,
  Point,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// Jump the animation clock to a specific time (in tenths of a second).
@external(javascript, "./canvas.mjs", "setClock")
pub fn set_clock(t: Float) -> Nil

/// Configure kaleidoscope rotational symmetry (1..12 folds) and mirror reflection.
@external(javascript, "./canvas.mjs", "setSymmetry")
pub fn set_symmetry(folds: Int, mirror: Bool) -> Nil

/// Toggle luminous neon glow/bloom rendering on paths.
@external(javascript, "./canvas.mjs", "setGlow")
pub fn set_glow(enabled: Bool) -> Nil

/// Toggle the world-coordinate grid and symmetry guides overlay.
@external(javascript, "./canvas.mjs", "setGrid")
pub fn set_grid(enabled: Bool) -> Nil

/// Subscribe to throttled (clock, end_clock) updates for the timeline scrubber.
@external(javascript, "./canvas.mjs", "onTimeUpdate")
pub fn on_time_update(callback: fn(Float, Float) -> Nil) -> Nil

/// Subscribe to canvas hover and click events in world coordinates (-500..500).
@external(javascript, "./canvas.mjs", "onPointerUpdate")
pub fn on_pointer_update(
  on_move: fn(Int, Int, Bool) -> Nil,
  on_click: fn(Int, Int) -> Nil,
) -> Nil

@external(javascript, "./math_ffi.mjs", "sinDeg")
fn sin_deg(deg: Float) -> Float

@external(javascript, "./math_ffi.mjs", "cosDeg")
fn cos_deg(deg: Float) -> Float

pub fn render_path(path: Path, color: String) -> RenderPath {
  let #(points, resolved_color) = shape_points_and_color(path.shape, color)
  RenderPath(points, path.thickness, resolved_color, path.start, path.end)
}

fn shape_points_and_color(
  shape: Shape,
  default_color: String,
) -> #(List(Point), String) {
  case shape {
    Line(a, b) -> #([a, b], default_color)
    Circle(center, radius) -> #(
      sample_arc(center, radius, 0.0, 360.0),
      default_color,
    )
    Arc(center, radius, start_deg, end_deg) -> #(
      sample_arc(center, radius, start_deg, end_deg),
      default_color,
    )
    Bezier(p0, p1, p2, p3) -> #(sample_bezier(p0, p1, p2, p3, 48), default_color)
    Colored(inner, Color(r, g, b)) -> {
      let css_color =
        "rgb("
        <> int.to_string(r)
        <> ", "
        <> int.to_string(g)
        <> ", "
        <> int.to_string(b)
        <> ")"
      shape_points_and_color(inner, css_color)
    }
  }
}

fn sample_arc(
  center: Point,
  radius: Float,
  start_deg: Float,
  end_deg: Float,
) -> List(Point) {
  let sweep = end_deg -. start_deg
  let steps =
    float.round(float.absolute_value(sweep) /. 5.0)
    |> int.clamp(12, 180)
  let steps_f = int.to_float(steps)
  list.map(range_zero_to(steps, []), fn(i) {
    let t = int.to_float(i) /. steps_f
    let deg = start_deg +. sweep *. t
    Point(
      center.x +. radius *. cos_deg(deg),
      center.y +. radius *. sin_deg(deg),
    )
  })
}

fn sample_bezier(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  steps: Int,
) -> List(Point) {
  let steps_f = int.to_float(steps)
  list.map(range_zero_to(steps, []), fn(i) {
    let t = int.to_float(i) /. steps_f
    let u = 1.0 -. t
    let uu = u *. u
    let uuu = uu *. u
    let tt = t *. t
    let ttt = tt *. t
    let x =
      uuu *. p0.x
      +. 3.0 *. uu *. t *. p1.x
      +. 3.0 *. u *. tt *. p2.x
      +. ttt *. p3.x
    let y =
      uuu *. p0.y
      +. 3.0 *. uu *. t *. p1.y
      +. 3.0 *. u *. tt *. p2.y
      +. ttt *. p3.y
    Point(x, y)
  })
}

fn range_zero_to(n: Int, acc: List(Int)) -> List(Int) {
  case n < 0 {
    True -> acc
    False -> range_zero_to(n - 1, [n, ..acc])
  }
}
