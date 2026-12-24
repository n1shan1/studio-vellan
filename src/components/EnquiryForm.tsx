"use client";

import { useState } from "react";
import {
  type EnquiryFieldErrors,
  type EnquiryValues,
  validateEnquiry,
} from "@/lib/enquirySchema";

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>({
    name: "",
    email: "",
    projectType: "apartment",
    location: "",
    timeline: "",
    notes: "",
  });
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateEnquiry(values);

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    // Concept demo: simulate local acknowledgement without sending real email
    setTimeout(() => {
      setStatus("success");
    }, 350);
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border border-olive bg-plaster/50 p-8"
      >
        <p className="font-display text-lg italic text-olive-text">
          Enquiry recorded (concept demo)
        </p>
        <h2 className="mt-2 font-display text-3xl text-ink">
          Thank you, {values.name}.
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
          Because Studio Vellan is a concept project, no real email was sent. In
          a live studio site, your note regarding{" "}
          <span className="text-ink">{values.location}</span> would now be in
          our studio inbox.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setValues({
              name: "",
              email: "",
              projectType: "apartment",
              location: "",
              timeline: "",
              notes: "",
            });
          }}
          className="mt-6 inline-flex min-h-11 items-center border border-ink px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-limewash"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm text-ink">
            Your name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-err" : undefined}
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
          />
          {errors.name && (
            <p id="enquiry-name-err" className="mt-1.5 text-xs text-clay-text">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm text-ink">
            Email address
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-err" : undefined}
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
          />
          {errors.email && (
            <p id="enquiry-email-err" className="mt-1.5 text-xs text-clay-text">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="enquiry-type" className="block text-sm text-ink">
            Project type
          </label>
          <select
            id="enquiry-type"
            name="projectType"
            value={values.projectType}
            onChange={(e) =>
              setValues({
                ...values,
                projectType: e.target.value as EnquiryValues["projectType"],
              })
            }
            className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
          >
            <option value="apartment">City apartment</option>
            <option value="house">House</option>
            <option value="hospitality">Café or hospitality</option>
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-location" className="block text-sm text-ink">
            Location
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            autoComplete="address-level2"
            required
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? "enquiry-location-err" : undefined
            }
            value={values.location}
            onChange={(e) => setValues({ ...values, location: e.target.value })}
            className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
          />
          {errors.location && (
            <p
              id="enquiry-location-err"
              className="mt-1.5 text-xs text-clay-text"
            >
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-timeline" className="block text-sm text-ink">
            Target timeline
          </label>
          <input
            id="enquiry-timeline"
            name="timeline"
            type="text"
            required
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={
              errors.timeline ? "enquiry-timeline-err" : undefined
            }
            value={values.timeline}
            onChange={(e) => setValues({ ...values, timeline: e.target.value })}
            className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
          />
          {errors.timeline && (
            <p
              id="enquiry-timeline-err"
              className="mt-1.5 text-xs text-clay-text"
            >
              {errors.timeline}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-notes" className="block text-sm text-ink">
          About the space
        </label>
        <p id="enquiry-notes-hint" className="mt-1 text-xs text-ink-muted">
          Include approximate floor area, current layout challenges, and how you
          use the space.
        </p>
        <textarea
          id="enquiry-notes"
          name="notes"
          rows={5}
          required
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={
            errors.notes
              ? "enquiry-notes-hint enquiry-notes-err"
              : "enquiry-notes-hint"
          }
          value={values.notes}
          onChange={(e) => setValues({ ...values, notes: e.target.value })}
          className="mt-2 block w-full border border-hairline bg-limewash px-3.5 py-2.5 text-sm text-ink focus:border-olive-text focus:outline-none"
        />
        {errors.notes && (
          <p id="enquiry-notes-err" className="mt-1.5 text-xs text-clay-text">
            {errors.notes}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text disabled:opacity-60"
        >
          {status === "submitting" ? "Sending note..." : "Send project enquiry"}
        </button>
        <span className="text-xs text-ink-muted">
          Concept demo: no real emails are sent.
        </span>
      </div>
    </form>
  );
}
