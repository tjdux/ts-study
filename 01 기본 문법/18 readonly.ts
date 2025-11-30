type A = {
  readonly a: string;
  b: string;
};

const val: A = { a: "Hello", b: "world" };
// val.a = "Hi!"; ⚠️ Error!

export {};
