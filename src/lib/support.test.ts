import { describe, expect, it } from "vitest";
import { kofiUrl } from "./support";

describe("kofiUrl", () => {
  it("returns null while no Ko-fi username is configured", () => {
    expect(kofiUrl("")).toBeNull();
    expect(kofiUrl("   ")).toBeNull();
  });

  it("builds the Ko-fi page URL from the username", () => {
    expect(kofiUrl("tarnished")).toBe("https://ko-fi.com/tarnished");
    expect(kofiUrl(" @tarnished ")).toBe("https://ko-fi.com/tarnished");
  });

  it("keeps the username inside the path", () => {
    expect(kofiUrl("a/b?c")).toBe("https://ko-fi.com/a%2Fb%3Fc");
  });
});
