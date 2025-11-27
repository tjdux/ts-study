// type
type Animal = { breathe: true };
type Mammal = Animal & { breed: true };
type Human = Mammal & { think: true };

const me: Human = { breathe: true, breed: true, think: true };

// interface
interface A {
  breath: boolean;
}
interface B extends A {
  sleep: boolean;
}

const b: B = { breath: true, sleep: false };

// 인터페이스는 같은 이름으로 여러 번 선언 가능 (쉬운 확장)
interface X {
  talk: () => void;
}
interface X {
  eat: () => void;
}
interface X {
  sleep: () => void;
}

const x: X = { talk() {}, eat() {}, sleep() {}, walk() {} };

interface X {
  walk: () => void;
}

export {};
