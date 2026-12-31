import Link from "next/link";
import { createPageMetadata } from "@/lib/site";
import ContactForm from "./contact-form";

export const metadata = createPageMetadata(
  "Contact",
  "Reach WebCodeveloper by email or contact form for corrections and questions about DevTools Hub.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 text-slate-800">
      <p><Link href="/" className="underline">Back to Home</Link></p>
      <h1 className="mt-4 font-serif text-4xl italic text-slate-900">Contact DevTools Hub</h1>
      <p className="mt-4 leading-7">
        Have a bug report, correction, feature suggestion, or general inquiry about DevTools Hub? Send us a message using the form below or email us directly. We review messages covering tool accuracy, documentation updates, privacy requests, and technical issues across the site.
      </p>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Direct Contact Information</h2>
        <p className="leading-7">
          <strong>Email:</strong>{" "}
          <a href="mailto:webcodeveloper731@gmail.com" className="underline">webcodeveloper731@gmail.com</a>
        </p>
        <p className="leading-7">
          <strong>Website:</strong>{" "}
          <a href="https://www.webcodeveloper.co.in" target="_blank" rel="noopener noreferrer" className="underline">www.webcodeveloper.co.in</a>
        </p>
        <p className="leading-7">
          When reporting a broken tool or incorrect output, please include the page URL, the browser you are using, and a sample non-sensitive input that reproduces the issue. Do not send passwords, private keys, or production secrets by email or through the contact form.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-slate-900">Send an Inquiry</h2>
        <p className="mt-2 leading-7">
          The contact form requires EmailJS to be configured in the deployment environment. If the form is unavailable, email us directly at the address above.
        </p>
        <div className="mt-6">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
