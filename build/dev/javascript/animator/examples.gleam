//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  #(
    "kaleido_lotus",
    "fn draw(shape_slider: Int) -> List(Path) {
  let petals = 6 + shape_slider / 12
  let spread = 90 + shape_slider * 2
  list.flatten([
    petal_ring(petals, 360, spread, 0, 0),
    petal_ring(petals, 220, spread / 2, 180 / petals, 10),
    accent_arcs(petals, 110 + shape_slider, 20),
  ])
}

fn petal_ring(
  n: Int,
  radius: Int,
  spread: Int,
  offset: Int,
  delay: Int,
) -> List(Path) {
  list.range(0, n - 1)
  |> list.map(fn(i) {
    let a = i * 360 / n + offset
    let tip = polar(radius, a)
    let c1 = polar(radius / 2, a - spread / 6)
    let c2 = polar(radius * 4 / 5, a - spread / 12)
    let c3 = polar(radius / 2, a + spread / 6)
    let c4 = polar(radius * 4 / 5, a + spread / 12)
    let hue = { a + delay * 10 } % 360
    let t = delay + i * 2
    [
      Path(
        Colored(Bezier(Point(0, 0), c1, c2, tip), hsv(hue, 85, 95)),
        t,
        t + 14,
        3,
      ),
      Path(
        Colored(Bezier(Point(0, 0), c3, c4, tip), hsv(hue + 28, 80, 95)),
        t + 2,
        t + 16,
        3,
      ),
    ]
  })
  |> list.flatten
}

fn accent_arcs(n: Int, radius: Int, delay: Int) -> List(Path) {
  list.range(0, n - 1)
  |> list.map(fn(i) {
    let a = i * 360 / n
    let hue = { a + 160 } % 360
    Path(
      Colored(Arc(Point(0, 0), radius, a, a + 280 / n), hsv(hue, 75, 100)),
      delay + i,
      delay + i + 10,
      2,
    )
  })
}

fn polar(r: Int, deg: Int) -> Point {
  Point(r * cos(deg) / 1000, r * sin(deg) / 1000)
}
",
  ),
  #(
    "chromatic_orbit",
    "fn draw(shape_slider: Int) -> List(Path) {
  let count = 18 + shape_slider / 3
  let orbit_r = 160 + shape_slider
  let ring_r = 90 + { 100 - shape_slider }
  list.range(0, count - 1)
  |> list.map(fn(i) {
    let deg = i * 360 / count
    let center = Point(orbit_r * cos(deg) / 1000, orbit_r * sin(deg) / 1000)
    let color = hsv(deg, 85, 95)
    let t = i * 2
    Path(Colored(Circle(center, ring_r), color), t, t + 12, 2)
  })
}
",
  ),
  #(
    "aurora_ribbons",
    "fn draw(shape_slider: Int) -> List(Path) {
  let strands = 14 + shape_slider / 5
  let wave = 120 + shape_slider * 3
  list.range(0, strands - 1)
  |> list.map(fn(i) {
    let y = -300 + i * 600 / strands
    let shift = i * 18
    let p0 = Point(-440, y)
    let p1 = Point(-160, y - wave * sin(shift) / 1000)
    let p2 = Point(160, y + wave * cos(shift) / 1000)
    let p3 = Point(440, 0 - y / 2)
    let color = hsv(155 + i * 9, 85, 95)
    let t = i * 2
    Path(Colored(Bezier(p0, p1, p2, p3), color), t, t + 18, 3)
  })
}
",
  ),
]
