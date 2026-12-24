"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { KINDS } from "@/content/kinds";
import type { Field, Result } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/send-enquiry";

export function EnquiryForm() {
  const [result, send, sending] = useActionState<Result, FormData>(sendEnquiry, { step: "write" });
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (result.step === "correct") box.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (result.step === "done") box.current?.querySelector<HTMLElement>("h2")?.focus();
  }, [result]);

  if (result.step === "done") {
    const { from, subject, lines, about } = result.letter;
    return (
      <div ref={box} className="letter-box">
        <h2 tabIndex={-1} className="title-small">This is the email the studio would get</h2>
        <p>Nothing was sent or saved, because Studio Vellan is a concept project.</p>
        <article className="letter" aria-label="The email">
          <dl><div><dt>From</dt><dd>{from}</dd></div><div><dt>Subject</dt><dd>{subject}</dd></div></dl>
          <dl>{lines.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="letter-about">{about}</p>
        </article>
        {/* A full page load, which empties the form. */}
        <a href="/enquiry" className="button">Write another enquiry</a>
      </div>
    );
  }

  const values = result.step === "correct" ? result.values : null;
  const errors = result.step === "correct" ? result.errors : {};
  const field = (name: Field) => ({ id: name, name, defaultValue: values?.[name], "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined });

  return (
    <div ref={box}>
      <form action={send} noValidate className="form">
        {result.step === "correct" && <p role="alert" className="form-alert">Please correct {Object.keys(errors).length === 1 ? "one answer" : `${Object.keys(errors).length} answers`} below.</p>}
        <Row name="name" label="Your name" error={errors.name}><input {...field("name")} type="text" autoComplete="name" required maxLength={100} /></Row>
        <Row name="email" label="Email" error={errors.email}><input {...field("email")} type="email" autoComplete="email" required maxLength={200} /></Row>
        <Row name="kind" label="What is it?" error={errors.kind}>
          <select key={values?.kind} {...field("kind")} defaultValue={values?.kind || "apartment"}>{Object.entries(KINDS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
        </Row>
        <Row name="place" label="Town or city" error={errors.place}><input {...field("place")} type="text" autoComplete="address-level2" required maxLength={100} /></Row>
        <Row name="start" label="When would you like to start?" error={errors.start}><input {...field("start")} type="text" required maxLength={100} /></Row>
        <Row name="about" label="What are the rooms like now?" error={errors.about} wide><textarea {...field("about")} rows={6} required maxLength={2000} /></Row>
        <button type="submit" className="button" aria-disabled={sending} onClick={(e) => { if (sending) e.preventDefault(); }}>{sending ? "Sending…" : "Send enquiry"}</button>
      </form>
    </div>
  );
}

function Row({ name, label, error, wide, children }: { name: Field; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "row row-wide" : "row"}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="row-error">{error}</p>}
    </div>
  );
}
