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
            "star",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 1 + shape_slider / 12\n  stars(1, n)\n}\n\nfn stars(i: Int, n: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> list.append(star(300 * i / n, i * 15), stars(i + 1, n))\n  }\n}\n\nfn star(s: Int, t: Int) -> List(Path) {\n  [\n    edge(0, 2, s, t),\n    edge(2, 4, s, t + 6),\n    edge(4, 1, s, t + 12),\n    edge(1, 3, s, t + 18),\n    edge(3, 0, s, t + 24),\n  ]\n}\n\nfn edge(a: Int, b: Int, s: Int, t: Int) -> Path {\n  Path(Line(star_point(a, s), star_point(b, s)), t, t + 6, 3)\n}\n\nfn star_point(k: Int, s: Int) -> Point {\n  case k {\n    0 -> Point(0, 0 - s)\n    1 -> Point(95 * s / 100, { 0 - 31 } * s / 100)\n    2 -> Point(59 * s / 100, 81 * s / 100)\n    3 -> Point({ 0 - 59 } * s / 100, 81 * s / 100)\n    _ -> Point({ 0 - 95 } * s / 100, { 0 - 31 } * s / 100)\n  }\n}\n",
          ],
          listPrepend(
            [
              "flower",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 1 + shape_slider / 9\n  flower(0, n, 300)\n}\n\nfn flower(i: Int, n: Int, s: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> list.append(petal(i, s, i * 6), flower(i + 1, n, s))\n  }\n}\n\nfn petal(i: Int, s: Int, t: Int) -> List(Path) {\n  let c = Point(0, 0)\n  let a = ring(i, s * 55 / 100)\n  let tip = ring(i + 1, s)\n  let b = ring(i + 2, s * 55 / 100)\n  [\n    Path(Line(c, a), t, t + 3, 3),\n    Path(Line(a, tip), t + 3, t + 6, 3),\n    Path(Line(tip, b), t + 6, t + 9, 3),\n    Path(Line(b, c), t + 9, t + 12, 3),\n  ]\n}\n\nfn ring(k: Int, s: Int) -> Point {\n  case k {\n    0 -> Point(s, 0)\n    1 -> Point(87 * s / 100, 50 * s / 100)\n    2 -> Point(50 * s / 100, 87 * s / 100)\n    3 -> Point(0, s)\n    4 -> Point({ 0 - 50 } * s / 100, 87 * s / 100)\n    5 -> Point({ 0 - 87 } * s / 100, 50 * s / 100)\n    6 -> Point(0 - s, 0)\n    7 -> Point({ 0 - 87 } * s / 100, { 0 - 50 } * s / 100)\n    8 -> Point({ 0 - 50 } * s / 100, { 0 - 87 } * s / 100)\n    9 -> Point(0, 0 - s)\n    10 -> Point(50 * s / 100, { 0 - 87 } * s / 100)\n    11 -> Point(87 * s / 100, { 0 - 50 } * s / 100)\n    12 -> Point(s, 0)\n    _ -> Point(87 * s / 100, 50 * s / 100)\n  }\n}\n",
            ],
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ),
);
