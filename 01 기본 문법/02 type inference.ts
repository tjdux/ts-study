const a = 5; //const a: 5
const b = "5"; // const b: "5"
const c = true; // const c: true
const d = undefined; //const d: undefined
const e = null; // const e: null

function add(x: number, y: number) {
  return x + y;
}
const result = add(1, 2); //const result: number

const obj = { lat: 37.5, lon: 127.5 };
// const obj: {
//     lat: number;
//     lon: number;
// }

export {};
