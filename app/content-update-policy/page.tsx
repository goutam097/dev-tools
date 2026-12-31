import Link from "next/link";
import { createPageMetadata } from "@/lib/site";
import SidebarScaffold from "@/components/SidebarScaffold";

export const metadata = createPageMetadata(
  "Content Update Policy",
  "How DevTools Hub handles corrections and updates to developer guides and tool documentation.",
  "/content-update-policy",
);

export default function ContentUpdatePolicyPage() {
  return (
    <SidebarScaffold title="Content Update Policy">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Policy</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">Content Update Policy</h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            Developer tools, browser APIs, and best practices evolve over time. DevTools Hub revises pages when a utility changes behavior, a bug or factual inaccuracy is confirmed, or a reader suggests a helpful clarification. We do not claim a fixed calendar review cycle across every page.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">What may be updated</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Tool controls, supported input formats, limitations, and step-by-step usage instructions.</li>
              <li>Code samples, configuration snippets, and worked examples inside blog guides.</li>
              <li>Page titles, meta descriptions, structured data, and internal links connecting related tools and guides.</li>
              <li>Accuracy notes reflecting updated browser behavior, standards, or security recommendations.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">How update dates are shown</h2>
            <p className="mt-2">
              An updated date is displayed only when a meaningful revision has been recorded for that page. If a guide shows only its original publication date, readers should not interpret that date as a recent technical review. Minor formatting or typo fixes may be made without changing the listed revision date.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Requesting a correction</h2>
            <p className="mt-2">
              If you spot outdated instructions or a broken link, email us or send the URL via our <Link href="/contact" className="underline">Contact page</Link>. You can also read our <Link href="/editorial-policy" className="underline">Editorial Policy</Link> and <Link href="/code-testing-policy" className="underline">Code Testing Policy</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
