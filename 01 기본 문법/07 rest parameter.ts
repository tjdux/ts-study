function rest(...args: string[]) {
  console.log(args);
  args.forEach((val) => console.log(val));
}

rest("1", "2", "3");

export {};
