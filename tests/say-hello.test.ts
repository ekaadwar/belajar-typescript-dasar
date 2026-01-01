import { sayHello } from "../src/say-hello";

describe("sayHello", function (): void {
  it("should return hello eka", function (): void {
    expect(sayHello("eka")).toBe("Hello eko");
  });
});
