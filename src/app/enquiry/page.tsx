import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Enquiry",
  description: "Describe your rooms and when you'd like to start. A demo form: nothing is sent or saved.",
  alternates: { canonical: "/enquiry" },
};

export default function EnquiryPage() {
  return (
    <div className="page enquiry wrap">
      <div>
        <h1 className="display">Tell us about your rooms.</h1>
        <p className="lead">The size, what doesn&rsquo;t work now, and when you&rsquo;d like to start. That&rsquo;s enough for a first reply.</p>
        <p className="notice">This is a demo. Nothing you write is sent or saved. You&rsquo;ll see the email that a real studio would get.</p>
      </div>
      <EnquiryForm />
    </div>
  );
}
