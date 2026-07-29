import { randomUUID } from "node:crypto";

import { MANDATORY_PRELAUNCH_NOTICE_VERSION } from "../config/legal";
import type {
  ContactEnquiry,
  WaitlistEntry,
} from "../domain/types";
import type {
  ContactInput,
  WaitlistInput,
} from "../domain/schemas";

import { appendDemoRecord } from "./demo-persistence";

export async function persistWaitlistSubmission(
  input: WaitlistInput,
): Promise<WaitlistEntry> {
  const now = new Date().toISOString();
  const entry: WaitlistEntry = {
    id: `waitlist-${randomUUID()}`,
    version: 1,
    contentState: "draft",
    createdAt: now,
    updatedAt: now,
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email.toLowerCase(),
    countryCode: input.countryCode,
    participantType: input.participantType,
    entityType: input.entityType,
    companyName: input.companyName || null,
    interestAreas: input.interestAreas,
    intendedUse: input.intendedUse || null,
    consent: true,
    prelaunchAcknowledgement: true,
    acknowledgedLegalNoticeVersion: MANDATORY_PRELAUNCH_NOTICE_VERSION,
    locale: input.locale,
    status: "received",
    source: "website",
  };

  await appendDemoRecord("waitlist", entry);
  return entry;
}

export async function persistContactSubmission(
  input: ContactInput,
): Promise<ContactEnquiry> {
  const now = new Date().toISOString();
  const enquiry: ContactEnquiry = {
    id: `enquiry-${randomUUID()}`,
    version: 1,
    contentState: "draft",
    createdAt: now,
    updatedAt: now,
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email.toLowerCase(),
    companyName: input.companyName || null,
    countryCode: input.countryCode,
    topic: input.topic,
    message: input.message,
    consent: true,
    locale: input.locale,
    status: "received",
    assignedToUserId: null,
    source: "website",
  };

  await appendDemoRecord("contact", enquiry);
  return enquiry;
}
