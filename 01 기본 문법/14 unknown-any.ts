// any 쓸 바에 unknown 쓰기
// any: ts가 타입 검사를 포기
// unknown: 타입을 정해주어야 함 (지금은 타입을 모를 때 사용)

interface A {
  talk: () => void;
}

const a: A = {
  talk() {
    return 3;
  },
};

const b: unknown = a.talk();
(b as A).talk();
// const b: unknown

const c = a.talk() as unknown as number;
// const c: number

////////
try {
} catch (error) {
  (error as Error).message;
}
// var error: unknown

export {};
