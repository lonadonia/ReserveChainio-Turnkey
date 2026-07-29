"use client";

type FormErrorSummaryProps = {
  messages: readonly string[];
};

export function FormErrorSummary({
  messages,
}: FormErrorSummaryProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div
      className="form-error-summary"
      role="alert"
      aria-labelledby="form-error-title"
      tabIndex={-1}
    >
      <h3 id="form-error-title">Please review the form</h3>
      <ul>
        {[...new Set(messages)].map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
