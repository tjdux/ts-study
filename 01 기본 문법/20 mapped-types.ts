type Animal = "Human" | "Mammal" | "Reptile";
type typeA = { [key in Animal]: boolean };

// 모든 키가 다 있어야 함
const a: typeA = { Human: true, Mammal: true, Reptile: false };
const b: typeA = { Human: false, Mammal: false, Reptile: true };

type typeB = { [key in Animal]: Animal };

const c: typeB = { Human: "Mammal", Mammal: "Mammal", Reptile: "Reptile" };

export {};
