// 여러 개의 변수를 하나의 그룹으로 묶음
// JS로 변환하면 사라짐
const enum EDirection {
  Up, // 0 // ⬅️⬅️ 명시적으로 지정 가능
  Down, // 1
  Left, // 2
  Right, // 3
}

const a = EDirection.Up; // a=0
const c = EDirection.Left; //c=2

const ODirection = {
  Up: 0,
  Down: 1,
  Left: 2,
  Right: 3,
} as const;

// const ODirection: {
//     readonly Up: 0;
//     readonly Down: 1;
//     readonly Left: 2;
//     readonly Right: 3;
// }

// ❗ 사용 예
// enum
function walk(dir: EDirection) {}
walk(EDirection.Left);

// object
type Direction = (typeof ODirection)[keyof typeof ODirection];
// type Direction = 0 | 1 | 2 | 3
function run(dir: Direction) {}
run(ODirection.Right);

export {};
