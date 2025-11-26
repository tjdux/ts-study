try {
  const array = []; //const array: never[]
  array.push("hello"); //Argument of type '"hello"' is not assignable to parameter of type 'never'
} catch (error) {
  error;
}

// 빈 배열을 만들 때는 타입 꼭 지정하기!
const array: string[] = [];
array.push("hello");

export {};
