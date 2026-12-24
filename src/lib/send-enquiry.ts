"use server";

import { readEnquiry, type Result } from "./enquiry";

/** Checks the form and shows the email. A real studio would send it here. Nothing is sent, stored or logged. */
export async function sendEnquiry(_: Result, form: FormData): Promise<Result> {
  return readEnquiry(form);
}
