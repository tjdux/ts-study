const head = document.querySelector("#head"); //const head: Element | null
if (head) {
  head.innerHTML = "hello world!";
  console.log(head);
}

// !: null이나 undefined가 아님을 보증
// 비추 😓
const headForSure = document.querySelector("#head")!; // const headForSure: Element

export {};
