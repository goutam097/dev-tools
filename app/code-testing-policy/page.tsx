import Link from "next/link";
import { createPageMetadata } from "@/lib/site";
import SidebarScaffold from "@/components/SidebarScaffold";

export const metadata = createPageMetadata(
  "Code Testing Policy",
  "What DevTools Hub does and does not claim about validating code examples.",
  "/code-testing-policy",
);

export default function CodeTestingPolicyPage() {
  return (
    <SidebarScaffold title="Code Testing Policy">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Policy</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">Code Testing Policy</h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            DevTools Hub publishes browser-based utilities and illustrative code snippets to help developers understand formats, APIs, and everyday workflows. A code example is meant to demonstrate a technique clearly—it is not a guarantee that the snippet has been verified in every runtime, browser version, framework, or production environment.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Testing principles</h2>
            <p className="mt-2">
              Before adopting any snippet or tool output in production code, review it carefully against your own project requirements:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Check official language, runtime, or specification documentation (such as MDN or RFCs) for edge cases and browser compatibility.</li>
              <li>Validate generated outputs—including JSON schemas, TypeScript interfaces, cron expressions, regex patterns, and meta tags—inside your target application.</li>
              <li>Never paste production passwords, private keys, API tokens, or customer records into sample code or online utilities.</li>
              <li>Report any broken example or unexpected behavior with the page URL and a minimal non-sensitive reproduction via our Contact page.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">What our automated checks cover</h2>
            <p className="mt-2">
              Our repository includes automated checks for core utility helpers, TypeScript type checking, and basic SEO metadata validation across built pages. However, those checks do not guarantee every prose snippet across every article has been executed against every third-party library version.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Related policies</h2>
            <p className="mt-2">
              For more context on how content is written, maintained, and handled, read our <Link href="/editorial-policy" className="underline">Editorial Policy</Link>, <Link href="/content-update-policy" className="underline">Content Update Policy</Link>, and <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
