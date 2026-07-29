import { z } from "zod";

import { auditEventSchema } from "../domain/schemas";
import type { AuditEvent } from "../domain/types";

export const adminWorkflowActionSchema = z
  .object({
    action: z.enum([
      "attach_document",
      "submit_review",
      "approve",
      "publish",
      "restart",
    ]),
    documentTitle: z.string().trim().min(3).max(180).optional(),
    note: z.string().trim().max(500).optional(),
    priorEvents: z.array(auditEventSchema).min(1).max(40).optional(),
  })
  .superRefine((value, context) => {
    if (
      value.action === "attach_document" &&
      !value.documentTitle?.trim()
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["documentTitle"],
        message: "Enter a title for the illustrative document placeholder.",
      });
    }
  });

type ParsedAdminWorkflowActionInput = z.output<
  typeof adminWorkflowActionSchema
>;

export type AdminWorkflowActionInput = Omit<
  ParsedAdminWorkflowActionInput,
  "priorEvents"
> & {
  priorEvents?: readonly AuditEvent[];
};
