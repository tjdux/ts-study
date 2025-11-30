const func1 = (val1: number = 3, val2: number = 5) => {
  return "3";
};

const func2 = (obj: { children: boolean } = { children: true }) => {};

const func3 = <T>(x: T, y: T) => ({ x, y });

// JSX 에서는...
const func4 = <T extends unknown>(x: T, y: T) => ({ x, y });
func4(1, 2); // func4(x: number, y: number): { x: number; y: number; }
