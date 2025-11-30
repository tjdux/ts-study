// {}, Object => 모든 타입! (null과 undefined 제외)

const x: {} = "hello";
// const a: {} = null; ⚠️ Error
const y: Object = "hi";
// const xx: object = "hi"; ⚠️ Error
const yy: object = { hello: "world" }; // object 타입 지양
const z: unknown = "hi";

// unknown: 모든 타입을 받을 수 있음
// unknown = {} | null | undefined
if (z) {
  z;
  // const z: {}
}

export {};
