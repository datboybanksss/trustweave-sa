// @ts-expect-error Bun supplies this module when running the test file with `bun test`.
import { describe, expect, it } from "bun:test";
import { preferredLanguageSchema, trustEnquiryDefaults, trustEnquirySchema } from "../src/lib/trust-enquiry";
import { ENQUIRY_TOPICS, GUIDED_GOAL_MAX, prepareGuidedEnquiry } from "../src/lib/guided-enquiry";

const validEnquiry = {
  ...trustEnquiryDefaults,
  fullName: "TEST Thandi Example",
  email: "test@example.com",
  phone: "+27 82 123 4567",
  primaryGoal: "family_planning" as const,
  preferredContact: "whatsapp" as const,
  intendedTimeframe: "within_3_months" as const,
  consent: true,
};

describe("trust enquiry validation", () => {
  it("allows a blank optional phone for email replies", () => {
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, preferredContact: "email", phone: "" }).success).toBe(true);
  });

  it("requires a phone for a callback", () => {
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, preferredContact: "phone", phone: "" }).success).toBe(false);
  });

  it("requires a phone for WhatsApp replies", () => {
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, preferredContact: "whatsapp", phone: "" }).success).toBe(false);
  });

  it("maps all four topics into the existing message without losing the visitor's goal", () => {
    const labels = ["Planning a trust", "Preparing a will", "Understanding my options", "Something else"];
    ENQUIRY_TOPICS.forEach((topic, index) => {
      const payload = prepareGuidedEnquiry(topic.value, { ...validEnquiry, message: "My original goal" });
      expect(payload.message).toBe(`Topic: ${labels[index]}\n\nMy original goal`);
      expect(payload.primaryGoal).toBe("guidance");
      expect(payload.fullName).toBe("TEST Thandi Example");
      expect(payload.consent).toBe(true);
    });
  });

  it("allows skipping the goal without inventing visitor content", () => {
    expect(prepareGuidedEnquiry("other", { ...validEnquiry, message: "" }).message).toBe("Topic: Something else");
  });

  it("keeps the topic and maximum goal within the existing 2,000-character limit", () => {
    expect(prepareGuidedEnquiry("options", { ...validEnquiry, message: "a".repeat(GUIDED_GOAL_MAX) }).message?.length).toBeLessThanOrEqual(2000);
    expect(() => prepareGuidedEnquiry("options", { ...validEnquiry, message: "a".repeat(GUIDED_GOAL_MAX + 1) })).toThrow();
  });
  it("accepts South African and international phone formats with spaces", () => {
    expect(trustEnquirySchema.safeParse(validEnquiry).success).toBe(true);
    expect(
      trustEnquirySchema.safeParse({ ...validEnquiry, phone: "+44 20 7946 0958" }).success,
    ).toBe(true);
    expect(
      trustEnquirySchema.safeParse({ ...validEnquiry, phone: "082 123 4567" }).success,
    ).toBe(true);
  });

  it("rejects a missing primary goal and preferred contact method", () => {
    const result = trustEnquirySchema.safeParse({
      ...validEnquiry,
      primaryGoal: "",
      preferredContact: "",
    });
    expect(result.success).toBe(false);
  });

  it("requires explicit consent", () => {
    const result = trustEnquirySchema.safeParse({ ...validEnquiry, consent: false });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email or phone number", () => {
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" }).success).toBe(false);
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, phone: "123" }).success).toBe(false);
  });

  it("allows exactly 2,000 message characters and rejects 2,001", () => {
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, message: "a".repeat(2000) }).success).toBe(true);
    expect(trustEnquirySchema.safeParse({ ...validEnquiry, message: "a".repeat(2001) }).success).toBe(false);
  });

  it("defaults preferred language to English for backward-compatible clients", () => {
    expect(preferredLanguageSchema.parse(undefined)).toBe("en");
  });

  it("accepts every supported language and rejects unsupported language codes", () => {
    for (const code of ["en", "af", "zu", "xh", "nr", "ss", "nso", "st", "tn", "ve", "ts"]) {
      expect(preferredLanguageSchema.parse(code)).toBe(code);
    }
    expect(preferredLanguageSchema.safeParse("fr").success).toBe(false);
  });
});
