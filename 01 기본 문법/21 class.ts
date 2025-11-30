class A {
  a: string;
  b: number;
  #c: number = 444; // 타입스크립트의 private // 사용 권장
  // js로 변환시 public으로 변경

  constructor(a: string, b: number = 123) {
    this.a = a;
    this.b = b;
  }
}

const a = new A("123");

// ✨ 클래스 이름은 그 자체로 타입
// ✨ 인스턴스 타입 (A): new A()로 만들어진 객체의 타입
// ✨ 클래스 타입 (typeof A): new를 호출할 수 있는 생성자 함수 자체의 타입
type AA = A; // new A()
// 타입이 와야하는 위치에 클래스 이름을 사용하면 해당 클래스로 생성된 인스턴스의 타입이라고 해석
const b: A = new A("123");

// 클래스 자체를 가르키는 타입
const c: typeof A = A;

interface B {
  readonly c: string;
  d: string;
}

class C implements B {
  c: string;
  d: string;

  constructor(c: string, d: string) {
    this.c = c;
    this.d = d;
  }
}
new C("1", "2").c;
new C("1", "2").d;

// 접근 제어자
class Access {
  private a: string;
  protected b: number; // 상속받은 클래스 내에서만 사용 가능
  public c: boolean;

  constructor(a: string, b: number, c: boolean) {
    this.a = a;
    this.b = b;
    this.c = c;
  }
}

//            public      protected     private
// 클래스 내부    ✅            ✅          ✅
// 인스턴스      ✅             ❌         ❌
// 상속 클래스   ✅             ✅          ❌

// 자바스크립트로 변환 후 접근 제어자 사라짐

// 추상클래스
abstract class Abstract {
  protected abstract readonly a: string;
  abstract b: string;
  abstract c: string;

  abstract method(): void;
}

class E extends Abstract {
  protected readonly a: string = "123";
  b = "456";
  c = "789";

  method() {}
}

export {};
