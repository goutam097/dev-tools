import Link from "next/link";
import { createPageMetadata } from "@/lib/site";
import SidebarScaffold from "@/components/SidebarScaffold";

export const metadata = createPageMetadata(
  "Publisher and Authors",
  "Publisher information and a way to send questions or corrections about DevTools Hub content.",
  "/author",
);

export default function AuthorPage() {
  return (
    <SidebarScaffold title="About the Author">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Publisher information</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">
            Publisher and Authors
          </h1>
          <p className="mt-4 text-sm leading-7 text-(--muted)">
            DevTools Hub is published and maintained by WebCodeDeveloper. Rather than listing individual pen names or claiming unverified personal credentials, we keep our publishing process transparent and welcome technical corrections, bug reports, and documentation updates directly through our contact page.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">How content is prepared and updated</h2>
            <p className="mt-2">
              Every utility page and guide on DevTools Hub is written to address a specific everyday engineering, formatting, debugging, or document task. When a browser API changes, a reader reports an edge case, or an instruction becomes unclear, we revise the affected page and update its tests where applicable.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Interactive tools run primarily inside your browser; signed-in history storage is documented explicitly in our Privacy Policy.</li>
              <li>Technical guides include practical examples and should still be verified against official specification docs before production use.</li>
              <li>Readers can report inaccuracies or request clarifications using the email or form on our Contact page.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Editorial and testing standards</h2>
            <p className="mt-2">
              We aim to explain clearly what each utility accepts, how it transforms input, and what limitations apply (for example, file-size limits, browser decoding support, or password-protected PDFs). We avoid claiming artificial accuracy guarantees or publishing unverified claims.
            </p>
            <p className="mt-2">
              Review our <Link href="/editorial-policy" className="underline">Editorial Policy</Link>, <Link href="/code-testing-policy" className="underline">Code Testing Policy</Link>, and <Link href="/content-update-policy" className="underline">Content Update Policy</Link> to learn how pages are maintained over time.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Why transparency matters for readers</h2>
            <p className="mt-2">
              Knowing how an online tool handles your input and who maintains it helps you decide whether a utility is appropriate for your workflow. For publisher details, visit <Link href="/about" className="underline">About DevTools Hub</Link>, or send us a message via <Link href="/contact" className="underline">Contact</Link>.
            </p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
