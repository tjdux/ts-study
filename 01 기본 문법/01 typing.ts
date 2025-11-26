const a: number = 5;
const b: string = "5";
const c: boolean = true;
const d: undefined = undefined;
const e: null = null;
const f: symbol = Symbol.for("abc");
const g: null = null;
const h: any = true;
// ts의 주 목적: any 타입 없애기!!

// 값 고정
const i: true = true;
const j: 5 = 5;

// 함수
function add(x: number, y: number): number {
  return x + y;
}

// 화살표 함수
const arrowAdd: (x: number, y: number) => number = (x, y) => x + y;

// type alias
type Add = (x: number, y: number) => number;
const aliasedArrowAdd: Add = (x, y) => x + y;

// interface
interface AddInterface {
  (x: number, y: number): number;
}
const arrowAddInterface: Add = (x, y) => x + y;

// 객체
const obj: { lat: number; lon: number } = { lat: 37.5, lon: 127.5 };

// 배열
const arr: string[] = ["123", "456"];
const arr2: number[] = [123, 456];
const arr3: Array<number> = [123, 456];

// 튜플: 길이가 고정된 배열
const tuple: [number, number, string] = [123, 456, "hello"];
// tuple[3] = "hi!" ⬅️ Error
// Tuple type '[number, number, string]' of length '3' has no element at index '3'.
// Type '"hi!"' is not assignable to type 'undefined'.
tuple.push("hi!"); // ⬅️⬅️ 근데 이거는 가능;; 😓

// as: 타입 강제 변환 (type assertion)
let aa = 123;
aa = "hello" as unknown as number;

// type, type alias, interface, generi, as는 js 변환 시 사라짐
// ✨ 타입 부분이 없어도 작동하는 js 코드여야 함

function addType(x: number, y: number): number;
function addType(x, y) {
  return x + y;
}

export {};
