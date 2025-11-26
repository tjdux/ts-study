const obj = { a: "123", b: "hello", c: "world" };
type Key = keyof typeof obj;
// type Key = "a" | "b" | "c"

// keyof는 ✨타입✨을 대상으로만 쓸 수 있음
// typeof obj = {
//    a: string;
//    b: string;
//    c: string;
//}

export {};
