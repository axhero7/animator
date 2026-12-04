//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  setClock as set_clock,
  setSymmetry as set_symmetry,
  setGlow as set_glow,
  setGrid as set_grid,
  onTimeUpdate as on_time_update,
  onPointerUpdate as on_pointer_update,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import { sinDeg as sin_deg, cosDeg as cos_deg } from "./math_ffi.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Bezier, Circle, Color, Colored, Line, Point } from "./shape.mjs";

export {
  on_pointer_update,
  on_time_update,
  reset_clock,
  set_clock,
  set_drawing,
  set_glow,
  set_grid,
  set_speed,
  set_symmetry,
};

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

function range_zero_to(loop$n, loop$acc) {
  while (true) {
    let n = loop$n;
    let acc = loop$acc;
    let $ = n < 0;
    if ($) {
      return acc;
    } else {
      loop$n = n - 1;
      loop$acc = listPrepend(n, acc);
    }
  }
}

function sample_bezier(p0, p1, p2, p3, steps) {
  let steps_f = $int.to_float(steps);
  return $list.map(
    range_zero_to(steps, $List$Empty$const),
    (i) => {
      let t = divideFloat($int.to_float(i), steps_f);
      let u = 1.0 - t;
      let uu = u * u;
      let uuu = uu * u;
      let tt = t * t;
      let ttt = tt * t;
      let x = (((uuu * p0.x) + (((3.0 * uu) * t) * p1.x)) + (((3.0 * u) * tt) * p2.x)) + (ttt * p3.x);
      let y = (((uuu * p0.y) + (((3.0 * uu) * t) * p1.y)) + (((3.0 * u) * tt) * p2.y)) + (ttt * p3.y);
      return new Point(x, y);
    },
  );
}

function sample_arc(center, radius, start_deg, end_deg) {
  let sweep = end_deg - start_deg;
  let _block;
  let _pipe = $float.round($float.absolute_value(sweep) / 5.0);
  _block = $int.clamp(_pipe, 12, 180);
  let steps = _block;
  let steps_f = $int.to_float(steps);
  return $list.map(
    range_zero_to(steps, $List$Empty$const),
    (i) => {
      let t = divideFloat($int.to_float(i), steps_f);
      let deg = start_deg + (sweep * t);
      return new Point(
        center.x + (radius * cos_deg(deg)),
        center.y + (radius * sin_deg(deg)),
      );
    },
  );
}

function shape_points_and_color(loop$shape, loop$default_color) {
  while (true) {
    let shape = loop$shape;
    let default_color = loop$default_color;
    if (shape instanceof Line) {
      let a = shape.start;
      let b = shape.end;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), default_color];
    } else if (shape instanceof Circle) {
      let center = shape.center;
      let radius = shape.radius;
      return [sample_arc(center, radius, 0.0, 360.0), default_color];
    } else if (shape instanceof Arc) {
      let center = shape.center;
      let radius = shape.radius;
      let start_deg = shape.start_deg;
      let end_deg = shape.end_deg;
      return [sample_arc(center, radius, start_deg, end_deg), default_color];
    } else if (shape instanceof Bezier) {
      let p0 = shape.p0;
      let p1 = shape.p1;
      let p2 = shape.p2;
      let p3 = shape.p3;
      return [sample_bezier(p0, p1, p2, p3, 48), default_color];
    } else {
      let inner = shape.shape;
      let r = shape.color.r;
      let g = shape.color.g;
      let b = shape.color.b;
      let css_color = ((((("rgb(" + $int.to_string(r)) + ", ") + $int.to_string(
        g,
      )) + ", ") + $int.to_string(b)) + ")";
      loop$shape = inner;
      loop$default_color = css_color;
    }
  }
}

export function render_path(path, color) {
  let $ = shape_points_and_color(path.shape, color);
  let points = $[0];
  let resolved_color = $[1];
  return new RenderPath(
    points,
    path.thickness,
    resolved_color,
    path.start,
    path.end,
  );
}
