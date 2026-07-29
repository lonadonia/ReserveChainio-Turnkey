"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";

import {
  MANDATORY_PRELAUNCH_DISCLOSURE,
  SHORT_DISCLOSURES,
} from "@/lib/config/legal";
import { waitlistInputSchema } from "@/lib/domain/schemas";

import { FormErrorSummary } from "./FormErrorSummary";
import {
  INTEREST_AREA_OPTIONS,
  PARTICIPANT_TYPE_OPTIONS,
} from "./form-options";

type WaitlistFormInput = z.input<typeof waitlistInputSchema>;
type WaitlistFormOutput = z.output<typeof waitlistInputSchema>;

type ApiResponse = {
  ok: boolean;
  message: string;
  reference?: string | null;
  fieldErrors?: Readonly<Record<string, readonly string[]>>;
  formErrors?: readonly string[];
};

export function WaitlistForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ApiResponse | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormInput, unknown, WaitlistFormOutput>({
    resolver: zodResolver(waitlistInputSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      countryCode: "",
      participantType: "individual",
      entityType: "individual",
      companyName: "",
      interestAreas: [],
      intendedUse: "",
      locale: "en",
      website: "",
    },
  });

  const entityType = useWatch({ control, name: "entityType" });
  const validationMessages = [
    errors.firstName?.message,
    errors.lastName?.message,
    errors.email?.message,
    errors.countryCode?.message,
    errors.participantType?.message,
    errors.entityType?.message,
    errors.companyName?.message,
    errors.interestAreas?.message,
    errors.intendedUse?.message,
    errors.consent?.message,
    errors.prelaunchAcknowledgement?.message,
    serverError,
  ].filter((message): message is string => Boolean(message));

  async function onSubmit(values: WaitlistFormOutput): Promise<void> {
    setServerError(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setServerError(
          result.message || "The form could not be submitted.",
        );
        return;
      }

      setConfirmation(result);
    } catch {
      setServerError(
        "The form could not be submitted. Check your connection and try again.",
      );
    }
  }

  if (confirmation?.ok) {
    return (
      <section className="form-success" aria-live="polite">
        <CheckCircle2 aria-hidden="true" />
        <h2>{SHORT_DISCLOSURES.formConfirmation}</h2>
        <p>
          This acknowledgement records a non-binding expression of interest
          only. It does not reserve an asset, price, token, allocation or place
          in any future program.
        </p>
        {confirmation.reference ? (
          <p className="field__hint">
            Demo acknowledgement:{" "}
            <span className="mono">{confirmation.reference}</span>
          </p>
        ) : null}
      </section>
    );
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Registration of interest"
    >
      <FormErrorSummary messages={validationMessages} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="waitlist-first-name">First name</label>
          <input
            className="input"
            id="waitlist-first-name"
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={
              errors.firstName ? "waitlist-first-name-error" : undefined
            }
            {...register("firstName")}
          />
          {errors.firstName ? (
            <p className="field__error" id="waitlist-first-name-error">
              {errors.firstName.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="waitlist-last-name">Last name</label>
          <input
            className="input"
            id="waitlist-last-name"
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={
              errors.lastName ? "waitlist-last-name-error" : undefined
            }
            {...register("lastName")}
          />
          {errors.lastName ? (
            <p className="field__error" id="waitlist-last-name-error">
              {errors.lastName.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="waitlist-email">Business email</label>
          <input
            className="input"
            id="waitlist-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "waitlist-email-error" : undefined
            }
            {...register("email")}
          />
          {errors.email ? (
            <p className="field__error" id="waitlist-email-error">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="waitlist-country">Country</label>
          <input
            className="input"
            id="waitlist-country"
            autoComplete="country"
            inputMode="text"
            maxLength={2}
            placeholder="Two-letter ISO code, e.g. CH"
            aria-invalid={Boolean(errors.countryCode)}
            aria-describedby="waitlist-country-hint waitlist-country-error"
            {...register("countryCode")}
          />
          <p className="field__hint" id="waitlist-country-hint">
            Jurisdictional eligibility will be assessed separately.
          </p>
          {errors.countryCode ? (
            <p className="field__error" id="waitlist-country-error">
              {errors.countryCode.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="waitlist-participant-type">
            Participant type
          </label>
          <select
            className="select"
            id="waitlist-participant-type"
            aria-invalid={Boolean(errors.participantType)}
            {...register("participantType")}
          >
            {PARTICIPANT_TYPE_OPTIONS.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="field">
          <legend>Registering as</legend>
          <label className="checkbox">
            <input
              type="radio"
              value="individual"
              {...register("entityType")}
            />
            <span>Individual</span>
          </label>
          <label className="checkbox">
            <input
              type="radio"
              value="company"
              {...register("entityType")}
            />
            <span>Company or institution</span>
          </label>
        </fieldset>

        {entityType === "company" ? (
          <div className="field field--full">
            <label htmlFor="waitlist-company-name">Company name</label>
            <input
              className="input"
              id="waitlist-company-name"
              autoComplete="organization"
              aria-invalid={Boolean(errors.companyName)}
              aria-describedby={
                errors.companyName ? "waitlist-company-name-error" : undefined
              }
              {...register("companyName")}
            />
            {errors.companyName ? (
              <p className="field__error" id="waitlist-company-name-error">
                {errors.companyName.message}
              </p>
            ) : null}
          </div>
        ) : null}

        <fieldset className="field field--full">
          <legend>Areas of interest</legend>
          <div className="grid grid-2">
            {INTEREST_AREA_OPTIONS.map((option) => (
              <label className="checkbox" key={option.value}>
                <input
                  type="checkbox"
                  value={option.value}
                  {...register("interestAreas")}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {errors.interestAreas ? (
            <p className="field__error">{errors.interestAreas.message}</p>
          ) : null}
        </fieldset>

        <div className="field field--full">
          <label htmlFor="waitlist-intended-use">
            Intended use or area of enquiry{" "}
            <span className="field__hint">(optional)</span>
          </label>
          <textarea
            className="textarea"
            id="waitlist-intended-use"
            maxLength={1_000}
            placeholder="Briefly describe your institutional, industrial or advisory interest."
            {...register("intendedUse")}
          />
        </div>
      </div>

      <aside className="disclosure" aria-label="Required prelaunch disclosure">
        <div>
          <strong>Prelaunch acknowledgement</strong>
          <p>{MANDATORY_PRELAUNCH_DISCLOSURE}</p>
        </div>
      </aside>

      <label className="checkbox">
        <input type="checkbox" {...register("prelaunchAcknowledgement")} />
        <span>
          I have read and acknowledge the prelaunch disclosure above.
        </span>
      </label>
      {errors.prelaunchAcknowledgement ? (
        <p className="field__error">
          You must acknowledge the prelaunch disclosure.
        </p>
      ) : null}

      <label className="checkbox">
        <input type="checkbox" {...register("consent")} />
        <span>
          I consent to ReserveChain processing this information to respond to
          my registration of interest.
        </span>
      </label>
      {errors.consent ? (
        <p className="field__error">Consent is required.</p>
      ) : null}

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="waitlist-website">Website</label>
        <input
          id="waitlist-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <input type="hidden" value="en" {...register("locale")} />

      <button
        className="button button-primary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <LoaderCircle aria-hidden="true" />
            Submitting
          </>
        ) : (
          "Register interest"
        )}
      </button>
    </form>
  );
}
