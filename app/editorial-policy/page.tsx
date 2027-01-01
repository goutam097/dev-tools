import Link from "next/link";
import { createPageMetadata } from "@/lib/site";
import SidebarScaffold from "@/components/SidebarScaffold";

export const metadata = createPageMetadata(
  "Editorial Policy",
  "Read the editorial aims and correction process for DevTools Hub technical guides and tools.",
  "/editorial-policy",
);

export default function EditorialPolicyPage() {
  return (
    <SidebarScaffold title="Editorial Policy">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Policy</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">Editorial Policy</h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            DevTools Hub publishes free browser-based developer utilities, file tools, and practical technical guides. The site is published by WebCodeDeveloper, and we do not claim individual academic or professional credentials on behalf of anonymous authors.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">What we prioritize</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Accuracy, plain language, and practical usefulness for developers and students.</li>
              <li>Clear explanations of what each tool accepts, how it processes input, and any known limits.</li>
              <li>Concrete examples and steps that readers can verify directly inside their own browsers.</li>
              <li>Open disclosure that advertising (such as Google AdSense) helps keep these utilities free to use.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">What we avoid</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Keyword stuffing, misleading titles, or duplicate pages targeting the same query.</li>
              <li>Fabricated reviews, fake ratings, or unverified claims about privacy and accuracy.</li>
              <li>Overly generic filler content that fails to help readers solve a real problem.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Corrections and review process</h2>
            <p className="mt-2">
              We aim to present technical information clearly and correct mistakes promptly when they are identified. This policy reflects our editorial goals and does not imply formal peer review by an external standards body. To report an error, visit our <Link href="/contact" className="underline">Contact page</Link>. You can also review our <Link href="/content-update-policy" className="underline">Content Update Policy</Link> and <Link href="/code-testing-policy" className="underline">Code Testing Policy</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
