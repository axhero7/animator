//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

/// An RGB color with channels in 0..255.
pub type Color {
  Color(r: Int, g: Int, b: Int)
}

pub type Shape {
  Line(start: Point, end: Point)
  Circle(center: Point, radius: Float)
  Arc(center: Point, radius: Float, start_deg: Float, end_deg: Float)
  Bezier(p0: Point, p1: Point, p2: Point, p3: Point)
  Colored(shape: Shape, color: Color)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
