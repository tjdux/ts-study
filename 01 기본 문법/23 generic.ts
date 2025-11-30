// 함수를 사용할 때 타입이 결정됨
function add<T extends string | number, K extends string | number>(
  x: T,
  y: K
): T {
  return x + y;
}

add(1, 2); // 3
add("1", "2"); // '12'

// <T extends {...}>
function func1<T extends { a: string }>(x: T): T {
  return x;
}
func1({ a: "hello" });

// <T extends any[]>
function func2<T extends string[]>(x: T): T {
  return x;
}
func2(["a", "b", "c"]);

// <T extends (...arg: any) => any>
function func3<T extends (a: string) => number>(x: T): T {
  return x;
}
func3((a) => +a);

// <T extends abstract new (...args: any) => any>
// abstract new (...args: any) => any: 생성자 함수
function func4<T extends abstract new (...args: any) => any>(x: T): T {
  return x;
}
class A {}
func4(A);

export {};
