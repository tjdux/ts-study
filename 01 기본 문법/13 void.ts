// 객체 리터럴: 잉여 속성 검사
interface A {
  a: string;
}
// const obj: A = { a: "hello", b: "world" }; ⬅️⚠️Error
const obj = { a: "hello", b: "world" };
const obj1: A = obj; // 이건 됨....

// void
function a(callback: () => void) {
  return undefined; // undefined는 리턴 가능
} //function a(): void
// 1️⃣ 함수의 리턴 타입이 void인 경우: undefined, void만 리턴 가능

// 2️⃣ 콜백함수의 리턴 타입이 void인 경우: 콜백함수의 리턴값이 존재해도 됨
a(() => {
  return 3;
});

interface Human {
  talk: () => void;
}

// 3️⃣ 메서드의 리턴 타입이 void인 경우: 콜백함수의 리턴값이 존재해도 됨
const human: Human = {
  talk() {
    return "abc";
  },
};

// 예제
// declare: 구현부가 없어도 되나 js 변환 시 사라짐
declare function forEach(arr: number[], callback: (el: number) => void): void;

let target: number[] = [];
forEach([1, 2, 3], (el) => target.push(el)); // Array<number>.push(...items: number[]): number
forEach([1, 2, 3], (el) => {
  target.push(el);
});

interface B {
  talk: () => void;
}
const objB: B = {
  talk() {
    return 3;
  },
};
const b = objB.talk();
// const b: void
// console.log(b) => 3
// 런타임 값 3, 타입스크립트 타입 void

export {};
