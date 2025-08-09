import type { Metadata } from "next";

export const metadata: Metadata = { title: "Enquire — Peggy & Polly" };

export default function Enquire() {
  return (
    <main className="container-edge py-16 md:py-24 text-center">
      <h1 className="font-display text-4xl md:text-5xl">Let’s work together</h1>
      <p className="prose-p mt-4">Share a few details and we’ll be in touch shortly.</p>
      <a className="btn mt-6" href="https://www.peggyandpolly.com/enquire" target="_blank" rel="noreferrer">Open Enquiry Form</a>
      <p className="text-sm text-neutral-500 mt-4">Prefer email? Reach us at <a className="link" href="mailto:hello@peggyandpolly.com">hello@peggyandpolly.com</a>.</p>
    </main>
  );
}
