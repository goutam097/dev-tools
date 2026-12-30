import Link from "next/link";
import SidebarScaffold from "@/components/SidebarScaffold";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "About",
  "Learn what DevTools Hub publishes, how its browser-based tools work, and how to contact WebCodeveloper.",
  "/about",
);

export default function AboutPage() {
  return (
    <SidebarScaffold title="About DevTools Hub">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Publisher information</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">About DevTools Hub</h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            DevTools Hub is a free collection of browser-based developer utilities, file converters, and practical technical guides published by WebCodeDeveloper. The goal is to provide fast, straightforward tools for everyday software engineering, formatting, debugging, and document tasks without forcing visitors to install software or sign up for paid subscriptions.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">What the site provides</h2>
            <p className="mt-2">
              The directory includes utilities for JSON formatting and validation, JWT inspection, Base64 and URL encoding, regex testing, UUID generation, HTML formatting, JSON-to-TypeScript conversion, JSON Schema validation, cron expression building, CSS Grid layout generation, CSV cleanup, meta tag generation, timestamp conversion, bulk QR codes, and regional font conversion. We also maintain browser-based image tools (resize, compress, convert) and PDF tools (merge, split, rotate, JPG to PDF).
            </p>
            <p className="mt-2">
              Alongside interactive tools, the blog publishes concise reference guides explaining common data formats, encoding concepts, and practical developer workflows with runnable examples.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">How processing and privacy work</h2>
            <p className="mt-2">
              Most calculations, image transformations, and PDF edits run locally inside your browser using JavaScript, Canvas APIs, and <code>pdf-lib</code>. A subset of developer tools can save history entries to your account when you are signed in. Do not submit passwords, private keys, authentication secrets, or sensitive production data. Review the <Link href="/privacy-policy" className="underline">Privacy Policy</Link> for complete details on data handling, cookies, analytics, and advertising.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Corrections and contact</h2>
            <p className="mt-2">
              If you notice a broken utility, confusing label, calculation error, or outdated explanation, please send the page URL and a short description of the issue to{" "}
              <a className="underline" href="mailto:webcodeveloper731@gmail.com">webcodeveloper731@gmail.com</a>. You can also read our{" "}
              <Link href="/editorial-policy" className="underline">Editorial Policy</Link>,{" "}
              <Link href="/code-testing-policy" className="underline">Code Testing Policy</Link>, or visit the{" "}
              <Link href="/contact" className="underline">Contact page</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
