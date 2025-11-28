interface Cat {
  meow: number;
}
interface Dog {
  bark: number;
}

// 타입을 구분해주는 커스텀 함수를 직접 만들 수 있음
// param이 Dog 타입임을 알려주는 함수
function catOrDog(param: Cat | Dog): param is Dog {
  if ((param as Cat).meow) {
    return false;
  }
  return true;
}

const cat: Cat | Dog = { meow: 3 };

if (catOrDog(cat)) {
  console.log(cat.meow);
}
if ("meow" in cat) {
  console.log(cat.meow);
}

// 실전 예제
const isRejected = (
  input: PromiseSettledResult<unknown>
): input is PromiseRejectedResult<unknown> => {
  return input.status === "rejected";
};
const isFulfilled = <T>(
  input: PromiseSettledResult<unknown>
): input is PromiseFulfilledResult<unknown> => {
  return input.status === "fulfilled";
};

const promises = await Promise.allSettled([
  Promise.resolve("a"),
  Promise.resolve("b"),
]);
const errors = promises.filter(isRejected);

export {};
