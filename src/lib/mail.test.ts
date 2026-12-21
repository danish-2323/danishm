import { describe, expect, it } from "vitest";
import { buildMailLinks, isValidEmail, CONTACT_EMAIL } from "./mail";

describe("buildMailLinks", () => {
  it("builds encoded mailto and Gmail links addressed to dansk", () => {
    const links = buildMailLinks("Ada Lovelace", "ada@example.com", "Hello & welcome!");
    expect(links.mailto.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    expect(decodeURIComponent(links.mailto)).toContain("Postcard from Ada Lovelace");
    expect(decodeURIComponent(links.mailto)).toContain("Hello & welcome!");
    expect(decodeURIComponent(links.mailto)).toContain("Reply to: ada@example.com");
    expect(links.gmail.startsWith("https://mail.google.com/mail/?view=cm&fs=1&to=")).toBe(true);
    expect(decodeURIComponent(links.gmail)).toContain("Hello & welcome!");
  });
  it("omits reply-to when email is empty", () => {
    expect(decodeURIComponent(buildMailLinks("Bo", "", "Hi").mailto)).not.toContain("Reply to:");
  });
});

describe("isValidEmail", () => {
  it("accepts normal addresses and rejects incomplete ones", () => {
    expect(isValidEmail("a@b.co")).toBe(true);
    expect(isValidEmail("a@b")).toBe(false);
    expect(isValidEmail("not-an-email")).toBe(false);
  });
});
