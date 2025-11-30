function func(a: number, b?: number) {}
func(1);
func(1, 2);
// func(1, 2, 3); ⚠️ Error

let obj: { a: string; b?: string } = { a: "hello", b: "world" };
obj = { a: "hello" };

export {};
