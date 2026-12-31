import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import SidebarScaffold from "@/components/SidebarScaffold";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Developer Guides",
  description:
    "Read practical guides about JSON formatting, Base64 encoding, and common developer workflows.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Developer Guides",
    description:
      "Explanations and examples for common developer tools and workflows.",
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "DevTools Hub blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Developer Guides",
    description: "Guides about developer tools and practical workflows.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogIndexPage() {
  return (
    <SidebarScaffold title="Developer Blog">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <h1 className="font-serif text-4xl italic text-(--ink)">Developer Guides</h1>
        <p className="mt-3 text-sm leading-7 text-(--muted)">
          Practical explanations, concrete examples, and step-by-step workflows covering everyday software engineering topics such as JSON formatting, Base64 encoding, choosing safe browser-based utilities, and streamlining repetitive debugging tasks. Each guide links directly to the relevant interactive tools so you can test concepts immediately.
        </p>

        <section className="mt-8 space-y-6">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border-b border-(--border) pb-6">
              <h2 className="font-serif text-2xl italic text-(--ink)">
                <Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-7 text-(--muted)">{post.description}</p>
              <p className="mt-2 text-xs text-(--muted)">
                <Link href={`/blog/${post.slug}`} className="underline">Read article</Link>
                {" · "}
                <Link href="/tools" className="underline">Browse related tools</Link>
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 text-sm leading-7 text-(--muted)">
          <h2 className="font-serif text-2xl italic text-(--ink)">About these guides</h2>
          <p className="mt-2">
            Every article is written to complement the browser-based utilities on DevTools Hub. Instead of abstract theory, we focus on common pitfalls—like handling malformed JSON, understanding Base64 padding and size overhead, and checking whether an online utility sends data to a server before pasting sensitive inputs.
          </p>
        </section>
      </main>
    </SidebarScaffold>
  );
}

