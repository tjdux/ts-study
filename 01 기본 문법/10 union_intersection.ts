type A = { a: string };
const a: A = { a: "hello" };

interface B {
  a: string;
} // 객체지향이 필요할 때 인터페이스 사용
const b: B = { a: "hello" };

// union
function add(x: string | number, y: string | number): string | number {
  return typeof x == "number" && typeof y == "number" ? x + y : `${x}${y}`;
}
add(1, 2); // 3
add("1", "2"); // 12
add(1, "2"); // 12

// intersection
type C = string & number; // type C = never

type IntersectionO = { hello: "world" } & { zero: "hi" };
type UnionO = { hello: "world" } | { zero: "hi" };
// ✨ intersection과 union 의미 구별하기!
// intersection: 모든 속성이 다 있어야 함
// union: 여러 속성 중 하나만 있으면 됨
const o: IntersectionO = { hello: "world", zero: "hi" };
const o2: UnionO = { hello: "world" };

export {};
