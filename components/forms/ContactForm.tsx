"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { contactInputSchema } from "@/lib/domain/schemas";

import { FormErrorSummary } from "./FormErrorSummary";
import { CONTACT_TOPIC_OPTIONS } from "./form-options";

type ContactFormInput = z.input<typeof contactInputSchema>;
type ContactFormOutput = z.output<typeof contactInputSchema>;

type ApiResponse = {
  ok: boolean;
  message: string;
  reference?: string | null;
};

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ApiResponse | null>(null);
  const successRef = useRef<HTMLElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormOutput>({
    resolver: zodResolver(contactInputSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      countryCode: "",
      topic: "general",
      message: "",
      locale: "en",
      website: "",
    },
  });

  const validationMessages = [
    errors.firstName?.message,
    errors.lastName?.message,
    errors.email?.message,
    errors.companyName?.message,
    errors.countryCode?.message,
    errors.topic?.message,
    errors.message?.message,
    errors.consent?.message,
    serverError,
  ].filter((message): message is string => Boolean(message));

  useEffect(() => {
    if (confirmation?.ok) {
      successRef.current?.focus();
    }
  }, [confirmation]);

  async function onSubmit(values: ContactFormOutput): Promise<void> {
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.ok) {
        setServerError(result.message || "The enquiry could not be sent.");
        return;
      }

      setConfirmation(result);
    } catch {
      setServerError(
        "The enquiry could not be sent. Check your connection and try again.",
      );
    }
  }

  if (confirmation?.ok) {
    return (
      <section
        className="form-success"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        ref={successRef}
        tabIndex={-1}
      >
        <CheckCircle2 aria-hidden="true" />
        <h2>Your enquiry has been received.</h2>
        <p>
          The acknowledgement confirms receipt only. It does not confirm any
          service, asset onboarding, program eligibility or future
          participation.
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
      aria-label="Contact enquiry"
    >
      <FormErrorSummary messages={validationMessages} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-first-name">First name</label>
          <input
            className="input"
            id="contact-first-name"
            autoComplete="given-name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={
              errors.firstName ? "contact-first-name-error" : undefined
            }
            aria-errormessage={
              errors.firstName ? "contact-first-name-error" : undefined
            }
            {...register("firstName")}
          />
          {errors.firstName ? (
            <p className="field__error" id="contact-first-name-error">
              {errors.firstName.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-last-name">Last name</label>
          <input
            className="input"
            id="contact-last-name"
            autoComplete="family-name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={
              errors.lastName ? "contact-last-name-error" : undefined
            }
            aria-errormessage={
              errors.lastName ? "contact-last-name-error" : undefined
            }
            {...register("lastName")}
          />
          {errors.lastName ? (
            <p className="field__error" id="contact-last-name-error">
              {errors.lastName.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-email">Business email</label>
          <input
            className="input"
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "contact-email-error" : undefined
            }
            aria-errormessage={
              errors.email ? "contact-email-error" : undefined
            }
            {...register("email")}
          />
          {errors.email ? (
            <p className="field__error" id="contact-email-error">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-company">
            Company <span className="field__hint">(optional)</span>
          </label>
          <input
            className="input"
            id="contact-company"
            autoComplete="organization"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "contact-company-error" : undefined
            }
            aria-errormessage={
              errors.companyName ? "contact-company-error" : undefined
            }
            {...register("companyName")}
          />
          {errors.companyName ? (
            <p className="field__error" id="contact-company-error">
              {errors.companyName.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-country">Country</label>
          <input
            className="input"
            id="contact-country"
            autoComplete="country"
            maxLength={2}
            placeholder="Two-letter ISO code, e.g. CH"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.countryCode)}
            aria-describedby={
              errors.countryCode ? "contact-country-error" : undefined
            }
            aria-errormessage={
              errors.countryCode ? "contact-country-error" : undefined
            }
            {...register("countryCode")}
          />
          {errors.countryCode ? (
            <p className="field__error" id="contact-country-error">
              {errors.countryCode.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-topic">Topic</label>
          <select
            className="select"
            id="contact-topic"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={
              errors.topic ? "contact-topic-error" : undefined
            }
            aria-errormessage={
              errors.topic ? "contact-topic-error" : undefined
            }
            {...register("topic")}
          >
            {CONTACT_TOPIC_OPTIONS.map((option) => (
              <option value={option.value} key={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.topic ? (
            <p className="field__error" id="contact-topic-error">
              {errors.topic.message}
            </p>
          ) : null}
        </div>

        <div className="field field--full">
          <label htmlFor="contact-message">Message</label>
          <textarea
            className="textarea"
            id="contact-message"
            maxLength={4_000}
            placeholder="Describe the context, organisation and subject you would like ReserveChain to review."
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? "contact-message-hint contact-message-error"
                : "contact-message-hint"
            }
            aria-errormessage={
              errors.message ? "contact-message-error" : undefined
            }
            {...register("message")}
          />
          <p className="field__hint" id="contact-message-hint">
            Do not include passwords, wallet keys, sensitive identity
            documents or confidential asset evidence.
          </p>
          {errors.message ? (
            <p className="field__error" id="contact-message-error">
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <label className="checkbox">
        <input
          id="contact-consent"
          type="checkbox"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={
            errors.consent ? "contact-consent-error" : undefined
          }
          aria-errormessage={
            errors.consent ? "contact-consent-error" : undefined
          }
          {...register("consent")}
        />
        <span>
          I consent to ReserveChain processing this information to review and
          respond to my enquiry.
        </span>
      </label>
      {errors.consent ? (
        <p className="field__error" id="contact-consent-error">
          Consent is required.
        </p>
      ) : null}

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
            Sending
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  );
}
