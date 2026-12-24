import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Enquiry",
  description:
    "Send a project enquiry to Studio Vellan with your space, location, and timeline.",
};

export default function EnquiryPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-16">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-lg italic text-olive-text">
            New commissions
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05] font-normal text-ink sm:text-5xl">
            Tell us about the space.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            We review new residential and small-hospitality enquiries each
            week and reply within three working days to arrange an initial site
            or plan walk-through.
          </p>

          <dl className="mt-10 space-y-4 border-t border-hairline pt-6 text-sm">
            <div>
              <dt className="text-xs text-ink-muted">Studio email</dt>
              <dd className="mt-1 text-ink">hello@studiovellan.example.com</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Telephone</dt>
              <dd className="mt-1 text-ink">+1 (555) 014-8290</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
