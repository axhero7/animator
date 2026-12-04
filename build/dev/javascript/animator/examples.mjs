//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "kaleido_lotus",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let petals = 6 + shape_slider / 12\n  let spread = 90 + shape_slider * 2\n  list.flatten([\n    petal_ring(petals, 360, spread, 0, 0),\n    petal_ring(petals, 220, spread / 2, 180 / petals, 10),\n    accent_arcs(petals, 110 + shape_slider, 20),\n  ])\n}\n\nfn petal_ring(\n  n: Int,\n  radius: Int,\n  spread: Int,\n  offset: Int,\n  delay: Int,\n) -> List(Path) {\n  list.range(0, n - 1)\n  |> list.map(fn(i) {\n    let a = i * 360 / n + offset\n    let tip = polar(radius, a)\n    let c1 = polar(radius / 2, a - spread / 6)\n    let c2 = polar(radius * 4 / 5, a - spread / 12)\n    let c3 = polar(radius / 2, a + spread / 6)\n    let c4 = polar(radius * 4 / 5, a + spread / 12)\n    let hue = { a + delay * 10 } % 360\n    let t = delay + i * 2\n    [\n      Path(\n        Colored(Bezier(Point(0, 0), c1, c2, tip), hsv(hue, 85, 95)),\n        t,\n        t + 14,\n        3,\n      ),\n      Path(\n        Colored(Bezier(Point(0, 0), c3, c4, tip), hsv(hue + 28, 80, 95)),\n        t + 2,\n        t + 16,\n        3,\n      ),\n    ]\n  })\n  |> list.flatten\n}\n\nfn accent_arcs(n: Int, radius: Int, delay: Int) -> List(Path) {\n  list.range(0, n - 1)\n  |> list.map(fn(i) {\n    let a = i * 360 / n\n    let hue = { a + 160 } % 360\n    Path(\n      Colored(Arc(Point(0, 0), radius, a, a + 280 / n), hsv(hue, 75, 100)),\n      delay + i,\n      delay + i + 10,\n      2,\n    )\n  })\n}\n\nfn polar(r: Int, deg: Int) -> Point {\n  Point(r * cos(deg) / 1000, r * sin(deg) / 1000)\n}\n",
          ],
          listPrepend(
            [
              "chromatic_orbit",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let count = 18 + shape_slider / 3\n  let orbit_r = 160 + shape_slider\n  let ring_r = 90 + { 100 - shape_slider }\n  list.range(0, count - 1)\n  |> list.map(fn(i) {\n    let deg = i * 360 / count\n    let center = Point(orbit_r * cos(deg) / 1000, orbit_r * sin(deg) / 1000)\n    let color = hsv(deg, 85, 95)\n    let t = i * 2\n    Path(Colored(Circle(center, ring_r), color), t, t + 12, 2)\n  })\n}\n",
            ],
            listPrepend(
              [
                "aurora_ribbons",
                "fn draw(shape_slider: Int) -> List(Path) {\n  let strands = 14 + shape_slider / 5\n  let wave = 120 + shape_slider * 3\n  list.range(0, strands - 1)\n  |> list.map(fn(i) {\n    let y = -300 + i * 600 / strands\n    let shift = i * 18\n    let p0 = Point(-440, y)\n    let p1 = Point(-160, y - wave * sin(shift) / 1000)\n    let p2 = Point(160, y + wave * cos(shift) / 1000)\n    let p3 = Point(440, 0 - y / 2)\n    let color = hsv(155 + i * 9, 85, 95)\n    let t = i * 2\n    Path(Colored(Bezier(p0, p1, p2, p3), color), t, t + 18, 3)\n  })\n}\n",
              ],
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  ),
);
