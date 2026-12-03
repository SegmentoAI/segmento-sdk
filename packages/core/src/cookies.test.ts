// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import {
  clearSegmentoCookies,
  getSessionCookie,
  setSessionCookie,
  REF_COOKIE,
  IMPRESSION_COOKIE,
} from "./cookies.js";

beforeEach(() => {
  document.cookie
    .split("; ")
    .filter(Boolean)
    .forEach((c) => {
      document.cookie = `${c.split("=")[0]}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    });
});

describe("clearSegmentoCookies", () => {
  it("removes all Segmento cookies", () => {
    setSessionCookie(REF_COOKIE, "ABC123");
    setSessionCookie(IMPRESSION_COOKIE, "1");

    clearSegmentoCookies();

    expect(getSessionCookie(REF_COOKIE)).toBeNull();
    expect(getSessionCookie(IMPRESSION_COOKIE)).toBeNull();
  });

  it("leaves unrelated cookies untouched", () => {
    setSessionCookie("site_pref", "dark");
    setSessionCookie(REF_COOKIE, "ABC123");

    clearSegmentoCookies();

    expect(getSessionCookie("site_pref")).toBe("dark");
  });

  it("is a no-op when no cookies are set", () => {
    expect(() => clearSegmentoCookies()).not.toThrow();
  });
});
