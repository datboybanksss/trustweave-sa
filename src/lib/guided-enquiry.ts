import { z } from "zod";
import { trustEnquirySchema, type TrustEnquiryFormValues } from "./trust-enquiry";

export const ENQUIRY_TOPICS = [
  { value: "trust", translationKey: "guided.topicTrust", label: "Planning a trust" },
  { value: "will", translationKey: "guided.topicWill", label: "Preparing a will" },
  { value: "options", translationKey: "guided.topicOptions", label: "Understanding my options" },
  { value: "other", translationKey: "guided.topicOther", label: "Something else" },
] as const;

export const enquiryTopicSchema = z.enum(["trust", "will", "options", "other"]);
export type EnquiryTopic = z.infer<typeof enquiryTopicSchema>;
export const GUIDED_GOAL_MAX = 1900;

// Preserve a readable, stable topic in the existing message field, not an invented goal code.
export function prepareGuidedEnquiry(topic: EnquiryTopic, values: TrustEnquiryFormValues) {
  const validTopic = enquiryTopicSchema.parse(topic);
  const topicDetails = ENQUIRY_TOPICS.find((entry) => entry.value === validTopic);
  if (!topicDetails) throw new Error("Invalid enquiry topic");
  const goal = z.string().trim().max(GUIDED_GOAL_MAX).parse(values.message ?? "");
  return trustEnquirySchema.parse({
    ...values,
    primaryGoal: "guidance",
    message: `Topic: ${topicDetails.label}${goal ? `\n\n${goal}` : ""}`,
  });
}