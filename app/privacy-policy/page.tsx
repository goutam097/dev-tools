import Link from "next/link";
import SidebarScaffold from "@/components/SidebarScaffold";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "How DevTools Hub handles account details, tool history, contact inquiries, analytics, cookies, and advertising.",
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <SidebarScaffold title="Privacy Policy">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Reviewed 2026-10-26</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">Privacy Policy</h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            This policy explains how DevTools Hub (webcodeveloper.co.in) handles account details, saved tool history, contact inquiries, analytics, cookies, and third-party services such as Google AdSense and EmailJS. Because third-party providers operate under their own privacy terms, please review their policies directly when relevant.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Tool inputs and account history</h2>
            <p className="mt-2">
              Most tool calculations run directly inside your web browser using client-side JavaScript, Canvas APIs, or local PDF processing. However, when you are signed in to an optional account, selected utilities—including JSON Formatter, JWT Decoder, Base64 Converter, Image to Base64, Gradient Generator, Markdown Preview, and UUID Generator—may save a history entry to the site database. History entries can include tool input and output; image history stores the file name and a generated-output note rather than the image bytes.
            </p>
            <p className="mt-2">
              The application displays up to the 50 most recent history entries per account and does not enforce an automatic expiry period. Do not submit passwords, private keys, production access tokens, or confidential personal data into any tool. Email{" "}
              <a className="underline" href="mailto:webcodeveloper731@gmail.com">webcodeveloper731@gmail.com</a>{" "}
              to request deletion of your account or saved history records.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Accounts and session cookies</h2>
            <p className="mt-2">
              When you register for an account, DevTools Hub stores your username, a salted bcrypt password hash, and an account creation timestamp in its database. The registration form does not require an email address. Authentication relies on an HTTP-only session cookie named <code>devtools_session</code> with a configured lifetime of 24 hours. Signing out clears this cookie in your browser.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Contact inquiries</h2>
            <p className="mt-2">
              When EmailJS is configured, submitting the optional contact form sends your name, email address, optional phone number, selected topic, subject, message, and submission timestamp to EmailJS so the message can be delivered. You can also bypass the form entirely and email{" "}
              <a className="underline" href="mailto:webcodeveloper731@gmail.com">webcodeveloper731@gmail.com</a>. Please do not include sensitive credentials in support messages.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Analytics and location signals</h2>
            <p className="mt-2">
              DevTools Hub loads Google Analytics to measure aggregate page views and basic tool interaction counts (such as opening, running, copying, or downloading a result). Tool input values, uploaded files, JWT contents, and query-string parameters are excluded from analytics events. Hosting request headers may supply general country, region, or city values, and Microsoft Clarity may also load when configured by the publisher.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Advertising, cookies, and third parties</h2>
            <p className="mt-2">
              This website displays Google AdSense advertising to support free access to developer utilities and guides. Google and its advertising partners may use cookies or similar technologies to serve, measure, and personalize ads based on your browser settings, location, and applicable policies. Third-party privacy notices include{" "}
              <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>,{" "}
              <a className="underline" href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">EmailJS Privacy Policy</a>, and{" "}
              <a className="underline" href="https://clarity.microsoft.com/terms" target="_blank" rel="noopener noreferrer">Microsoft Clarity Terms</a>.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Questions and requests</h2>
            <p className="mt-2">
              For privacy questions or data deletion requests, email{" "}
              <a className="underline" href="mailto:webcodeveloper731@gmail.com">webcodeveloper731@gmail.com</a>. You can also review our{" "}
              <Link href="/terms-and-conditions" className="underline">Terms and Conditions</Link> and{" "}
              <Link href="/disclaimer" className="underline">Disclaimer</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
