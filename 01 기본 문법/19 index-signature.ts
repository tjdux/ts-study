type typeA = { [key: string]: string };

const a: typeA = { a: "hello", b: "world" };
const b: typeA = { c: "hi", d: "world", e: "✨" };

type typeB = { [key: string]: number };

const c: typeB = { a: 1, b: 2 };
const d: typeB = { c: 3, d: 4, e: 5, f: 6 };

export {};
