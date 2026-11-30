import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "../../../../db";
import { leadSubmissions } from "../../../../db/schema";

// ─── Validation Contract ───

const eventSessions = ["2026-12-11", "2026-12-12"] as const;
const educationLevels = [
  "class_11_12",
  "undergraduate",
  "postgraduate",
  "working_professional",
  "other",
] as const;
const attendeeTypes = ["student", "parent"] as const;

const attributionSchema = z.object({
  source: z.string().trim().max(100).optional(),
  medium: z.string().trim().max(100).optional(),
  campaign: z.string().trim().max(100).optional(),
  content: z.string().trim().max(100).optional(),
  term: z.string().trim().max(100).optional(),
});

export const leadSchema = z
  .object({
    formCode: z.string().trim().min(1).max(100),
    sourcePath: z.string().trim().startsWith("/").max(300),
    name: z.string().trim().min(2, "Please enter your full name.").max(120),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(320),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number.")
      .max(32)
      .regex(/^[+()\-\s0-9]+$/, "Please enter a valid phone number."),
    message: z
      .string()
      .trim()
      .max(1500, "Please keep your message under 1,500 characters.")
      .optional(),
    eventSession: z.enum(eventSessions).optional(),
    educationLevel: z.enum(educationLevels).optional(),
    attendeeType: z.enum(attendeeTypes).optional(),
    contactConsent: z.boolean().optional(),
    attribution: attributionSchema.optional(),
  })
  .superRefine((input, context) => {
    if (input.formCode !== "event_ntu_2_0") return;
    for (const field of [
      "eventSession",
      "educationLevel",
      "attendeeType",
    ] as const) {
      if (!input[field]) {
        context.addIssue({
          code: "custom",
          path: [field],
          message: "Please select an option.",
        });
      }
    }
    if (input.contactConsent !== true) {
      context.addIssue({
        code: "custom",
        path: ["contactConsent"],
        message: "Please confirm that we may contact you about this event.",
      });
    }
  });
const allowedFormCodes = new Set([
  "homepage_consultation",
  "landing_study_in_france",
  "landing_study_in_germany",
  "landing_study_in_europe",
  "landing_study_business_in_europe_france_germany",
  "landing_study_at_icn",
  "event_ntu_2_0",
]);
export type LeadInput = z.infer<typeof leadSchema>;

// ─── Form Authorization ───

export function isSupportedForm(formCode: string) {
  return allowedFormCodes.has(formCode);
}

// ─── Idempotent Persistence ───

export async function acceptLead(input: LeadInput, idempotencyKey: string) {
  const db = await getDb();
  const existing = await db
    .select({
      submissionReference: leadSubmissions.submissionReference,
    })
    .from(leadSubmissions)
    .where(eq(leadSubmissions.idempotencyKey, idempotencyKey))
    .limit(1);
  if (existing[0])
    return {
      submissionReference: existing[0].submissionReference,
      duplicate: true,
    };
  const submissionReference = `OW-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  await db.insert(leadSubmissions).values({
    id: crypto.randomUUID(),
    idempotencyKey,
    formCode: input.formCode,
    sourcePath: input.sourcePath,
    fullName: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone,
    message: input.message || null,
    eventSession: input.eventSession || null,
    educationLevel: input.educationLevel || null,
    attendeeType: input.attendeeType || null,
    marketingAttribution: input.attribution
      ? JSON.stringify(input.attribution)
      : null,
    submissionReference,
    status: "accepted",
    createdAt: new Date(),
  });
  return {
    submissionReference,
    duplicate: false,
  };
}
