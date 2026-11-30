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
    "star",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 1 + shape_slider / 12
  stars(1, n)
}

fn stars(i: Int, n: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> list.append(star(300 * i / n, i * 15), stars(i + 1, n))
  }
}

fn star(s: Int, t: Int) -> List(Path) {
  [
    edge(0, 2, s, t),
    edge(2, 4, s, t + 6),
    edge(4, 1, s, t + 12),
    edge(1, 3, s, t + 18),
    edge(3, 0, s, t + 24),
  ]
}

fn edge(a: Int, b: Int, s: Int, t: Int) -> Path {
  Path(Line(star_point(a, s), star_point(b, s)), t, t + 6, 3)
}

fn star_point(k: Int, s: Int) -> Point {
  case k {
    0 -> Point(0, 0 - s)
    1 -> Point(95 * s / 100, { 0 - 31 } * s / 100)
    2 -> Point(59 * s / 100, 81 * s / 100)
    3 -> Point({ 0 - 59 } * s / 100, 81 * s / 100)
    _ -> Point({ 0 - 95 } * s / 100, { 0 - 31 } * s / 100)
  }
}
",
  ),
    #(
    "flower",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 1 + shape_slider / 9
  flower(0, n, 300)
}

fn flower(i: Int, n: Int, s: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> list.append(petal(i, s, i * 6), flower(i + 1, n, s))
  }
}

fn petal(i: Int, s: Int, t: Int) -> List(Path) {
  let c = Point(0, 0)
  let a = ring(i, s * 55 / 100)
  let tip = ring(i + 1, s)
  let b = ring(i + 2, s * 55 / 100)
  [
    Path(Line(c, a), t, t + 3, 3),
    Path(Line(a, tip), t + 3, t + 6, 3),
    Path(Line(tip, b), t + 6, t + 9, 3),
    Path(Line(b, c), t + 9, t + 12, 3),
  ]
}

fn ring(k: Int, s: Int) -> Point {
  case k {
    0 -> Point(s, 0)
    1 -> Point(87 * s / 100, 50 * s / 100)
    2 -> Point(50 * s / 100, 87 * s / 100)
    3 -> Point(0, s)
    4 -> Point({ 0 - 50 } * s / 100, 87 * s / 100)
    5 -> Point({ 0 - 87 } * s / 100, 50 * s / 100)
    6 -> Point(0 - s, 0)
    7 -> Point({ 0 - 87 } * s / 100, { 0 - 50 } * s / 100)
    8 -> Point({ 0 - 50 } * s / 100, { 0 - 87 } * s / 100)
    9 -> Point(0, 0 - s)
    10 -> Point(50 * s / 100, { 0 - 87 } * s / 100)
    11 -> Point(87 * s / 100, { 0 - 50 } * s / 100)
    12 -> Point(s, 0)
    _ -> Point(87 * s / 100, 50 * s / 100)
  }
}
",
  ),
]
