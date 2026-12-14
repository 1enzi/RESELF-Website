import { test, expect } from "vitest";
import { secureLink } from "../src/content/release";
test.each([
  "#",
  "https://",
  "javascript:alert(1)",
  "http://example.org",
  "https://user@example.com",
  "//example.org",
  "https://localhost",
])("reject %s", (url) => expect(secureLink(url)).toBeUndefined());
test("HTTPS", () =>
  expect(secureLink("https://github.com/1enzi/RESELF-Website")).toBe(
    "https://github.com/1enzi/RESELF-Website",
  ));
