type A = string | number; // 넓은 타입
type B = string;

// 좁은 타입을 넓은 타입에 대입 가능
// 넓은 타입을 좁은 타입에 대입 불가능

// 객체: 객체는 상세할 수록 좁은 타입
type O1 = { name: string }; // 넓은 타입
type O2 = { age: number }; // 넓은 타입
type O3 = { name: string; age: number }; // 좁은 타입
// type O3 = O1 & O2
type O4 = O1 | O2; // 더 넓은 타입

// 실습
let wideObj: O4 = { name: "seoyeon" };
let narrowObj: O3 = { name: "seoyeon", age: 25 };

// narrowObj = wideObj ⬅️ ⚠️ Error
wideObj = narrowObj;

// ⚠️ Caution!: 객체 리터럴 잉여 속성 검사
// const obj: O3 = { name: "seoyeon", age: 25, marrid: false }; ⬅️ ⚠️ Error
const obj = { name: "seoyeon", age: 25, marrid: false };
const obj1: O3 = obj;

export {};
