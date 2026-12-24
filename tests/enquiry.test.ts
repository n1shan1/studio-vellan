import { describe, expect, it } from "vitest";
import { readEnquiry, type Values } from "../src/lib/enquiry";

const GOOD: Values = { name: "Claire Moreau", email: "claire@example.com", kind: "apartment", place: "Lyon", start: "Next autumn", about: "Two dark rooms and a corridor.\nWe cook a lot." };
const send = (changes: Partial<Values> = {}) => {
  const form = new FormData();
  for (const [k, v] of Object.entries({ ...GOOD, ...changes })) form.set(k, v);
  return readEnquiry(form);
};

describe("an enquiry", () => {
  it("becomes the email a studio would get", () => {
    expect(send()).toEqual({
      step: "done",
      letter: { from: "Claire Moreau <claire@example.com>", subject: "An apartment in Lyon", lines: [["What", "An apartment"], ["Where", "Lyon"], ["Start", "Next autumn"]], about: GOOD.about },
    });
  });

  it("comes back with a message for each wrong answer and keeps what was written", () => {
    const result = send({ email: "claire@", place: " ", about: "Dark." });
    expect(result).toMatchObject({ step: "correct", values: { name: "Claire Moreau", email: "claire@", about: "Dark." } });
    expect(result.step === "correct" && Object.keys(result.errors).sort()).toEqual(["about", "email", "place"]);
  });

  it("says something about every field when the form is empty or missing", () => {
    const empty = readEnquiry(new FormData());
    expect(empty.step === "correct" && Object.keys(empty.errors).sort()).toEqual(["about", "email", "kind", "name", "place", "start"]);
  });

  it("refuses a kind that isn't on the list", () => expect(send({ kind: "castle" })).toMatchObject({ step: "correct", errors: { kind: "Choose what it is." } }));

  it("keeps line breaks out of the sender and subject", () => {
    const result = send({ name: "Claire\r\nBcc: everyone@example.com", place: "Lyon\nParis" });
    expect(result.step === "done" && [result.letter.from, result.letter.subject]).toEqual(["Claire Bcc: everyone@example.com <claire@example.com>", "An apartment in Lyon Paris"]);
  });

  it("cuts and refuses a huge text", () => {
    const result = send({ about: "a".repeat(500_000) });
    expect(result).toMatchObject({ step: "correct", errors: { about: "Please keep this under 2000 characters." } });
    expect(result.step === "correct" && result.values.about.length).toBe(3000);
  });
});
