//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Color extends $CustomType {
  constructor(r, g, b) {
    super();
    this.r = r;
    this.g = g;
    this.b = b;
  }
}
export const Color$Color = (r, g, b) => new Color(r, g, b);
export const Color$isColor = (value) => value instanceof Color;
export const Color$Color$r = (value) => value.r;
export const Color$Color$0 = (value) => value.r;
export const Color$Color$g = (value) => value.g;
export const Color$Color$1 = (value) => value.g;
export const Color$Color$b = (value) => value.b;
export const Color$Color$2 = (value) => value.b;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

export class Arc extends $CustomType {
  constructor(center, radius, start_deg, end_deg) {
    super();
    this.center = center;
    this.radius = radius;
    this.start_deg = start_deg;
    this.end_deg = end_deg;
  }
}
export const Shape$Arc = (center, radius, start_deg, end_deg) =>
  new Arc(center, radius, start_deg, end_deg);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$start_deg = (value) => value.start_deg;
export const Shape$Arc$2 = (value) => value.start_deg;
export const Shape$Arc$end_deg = (value) => value.end_deg;
export const Shape$Arc$3 = (value) => value.end_deg;

export class Bezier extends $CustomType {
  constructor(p0, p1, p2, p3) {
    super();
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
  }
}
export const Shape$Bezier = (p0, p1, p2, p3) => new Bezier(p0, p1, p2, p3);
export const Shape$isBezier = (value) => value instanceof Bezier;
export const Shape$Bezier$p0 = (value) => value.p0;
export const Shape$Bezier$0 = (value) => value.p0;
export const Shape$Bezier$p1 = (value) => value.p1;
export const Shape$Bezier$1 = (value) => value.p1;
export const Shape$Bezier$p2 = (value) => value.p2;
export const Shape$Bezier$2 = (value) => value.p2;
export const Shape$Bezier$p3 = (value) => value.p3;
export const Shape$Bezier$3 = (value) => value.p3;

export class Colored extends $CustomType {
  constructor(shape, color) {
    super();
    this.shape = shape;
    this.color = color;
  }
}
export const Shape$Colored = (shape, color) => new Colored(shape, color);
export const Shape$isColored = (value) => value instanceof Colored;
export const Shape$Colored$shape = (value) => value.shape;
export const Shape$Colored$0 = (value) => value.shape;
export const Shape$Colored$color = (value) => value.color;
export const Shape$Colored$1 = (value) => value.color;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
