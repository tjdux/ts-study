type World = "world" | "hell";
const a: World = "world";

const b = `hello ${a}`;

// type Greeting = "hello world"
type Greeting = `hello ${World}`;
const c: Greeting = "hello hell";
const d: Greeting = "hello world";

export {};
