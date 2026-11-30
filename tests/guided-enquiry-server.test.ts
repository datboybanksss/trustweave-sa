// @ts-expect-error Bun supplies this module when running the test file with `bun test`.
import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { z } from "zod";

// Exercise the actual checked-in service schema without starting its handler,
// connecting to storage, or sending notifications.
const source = readFileSync(new URL("../supabase/functions/submit-trust-enquiry/index.ts", import.meta.url), "utf8");
const schemaSource = source.slice(source.indexOf("const optionalText"), source.indexOf("const goalLabels"));
const executable = ts.transpileModule(`${schemaSource}\nreturn bodySchema;`, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None },
}).outputText;
const schema = new Function("z", executable)(z) as z.ZodType;
const input = {
  fullName: "TEST Guided contact", email: "test@example.com", phone: "",
  primaryGoal: "guidance", preferredContact: "email", consent: true,
  message: "Topic: Preparing a will", website: "",
  submissionKey: "00000000-0000-4000-8000-000000000001", sourcePage: "/trust-enquiry",
};

describe("locally prepared enquiry service validation", () => {
  it("accepts an email-only guided enquiry and defaults language", () => {
    const result = schema.parse(input);
    expect(result.phone).toBe("");
    expect(result.preferredLanguage).toBe("en");
    expect(result.message).toBe("Topic: Preparing a will");
  });
  it("rejects callbacks without a phone and accepts valid callback details", () => {
    expect(schema.safeParse({ ...input, preferredContact: "phone" }).success).toBe(false);
    expect(schema.safeParse({ ...input, preferredContact: "phone", phone: "+27 82 123 4567" }).success).toBe(true);
  });
  it("retains consent, message length, strict payload, and retry key protections", () => {
    expect(schema.safeParse({ ...input, consent: false }).success).toBe(false);
    expect(schema.safeParse({ ...input, message: "a".repeat(2001) }).success).toBe(false);
    expect(schema.safeParse({ ...input, submissionKey: "invalid" }).success).toBe(false);
    expect(schema.safeParse({ ...input, extra: "unapproved" }).success).toBe(false);
  });
});