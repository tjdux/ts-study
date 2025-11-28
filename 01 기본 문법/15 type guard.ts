// 타입 좁히기 (타입 가드)
// 1️⃣
function numOrStr(a: number | string) {
  if (typeof a === "string") {
    a.split(",");
  } else {
    a.toFixed(1);
  }
}

numOrStr("123");
numOrStr(1);

// 2️⃣
function numOrNumArr(a: number | number[]) {
  if (Array.isArray(a)) {
    a.push(4);
  } else {
    a.toFixed(3);
  }
}

numOrNumArr(123);
numOrNumArr([1, 2, 3]);

// 3️⃣
class A {
  aaa() {}
}
class B {
  bbb() {}
}

// ✨ 클래스는 그 자체로 타입
function aOrB(param: A | B) {
  if (param instanceof A) {
    param.aaa();
  } else {
    param.bbb();
  }
}
aOrB(new A());
aOrB(new B());

// 4️⃣
// 같은 속성인데 다른 값, 다른 이름의 속성으로 객체 간 구분 가능
// 객체를 만들 때 객체에 type이라는 이름의 속성을 넣는 습관을 들이는 것이 좋음
type C = { type: "c"; ccc: string };
type D = { type: "d"; ddd: string };
type E = { type: "e"; eee: string };

function typeCheck(param: C | D | E) {
  if (param.type === "c") {
    param.ccc;
  } else if (param.type === "d") {
    param.ddd;
  } else {
    param.eee;
  }
}

export {};
