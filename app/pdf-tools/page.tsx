import type { Metadata } from "next";
import Link from "next/link";
import SidebarScaffold from "@/components/SidebarScaffold";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free PDF Tools - Merge, Split and Convert PDFs",
  description: "Use browser-based PDF tools to merge, split, rotate and convert images to PDF.",
  alternates: { canonical: "/pdf-tools" },
  openGraph: { title: "Free PDF Tools", description: "Merge, split, rotate, and convert PDF files.", url: `${SITE_URL}/pdf-tools`, siteName: SITE_NAME, type: "website" },
};

const tools = [
  { href: "/pdf-tools/merge-pdf", title: "Merge PDF", text: "Combine multiple PDF documents into one file." },
  { href: "/pdf-tools/split-pdf", title: "Split PDF", text: "Extract selected pages into a new PDF." },
  { href: "/pdf-tools/rotate-pdf", title: "Rotate PDF", text: "Rotate every page by 90, 180 or 270 degrees." },
  { href: "/pdf-tools/jpg-to-pdf", title: "JPG to PDF", text: "Place JPG or PNG images into a PDF document." },
];

export default function PDFToolsPage() {
  return (
    <SidebarScaffold title="PDF Tools">
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Breadcrumbs items={[{ label: "PDF Tools" }]} />
        <header><p className="font-mono text-[10px] uppercase tracking-widest text-(--muted)">Browser-based PDF utilities</p><h1 className="mt-2 font-serif text-4xl italic">Free PDF Tools</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-(--muted)">Process PDF documents locally with pdf-lib. Files are not uploaded to a server by these tools.</p></header>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{tools.map((tool) => <article key={tool.href} className="rounded-3xl border border-(--border) bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl italic">{tool.title}</h2><p className="mt-2 text-sm text-(--muted)">{tool.text}</p><Link href={tool.href} className="tool-btn-primary mt-5">Open tool</Link></article>)}</div>

        <section className="mt-10 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">Private Local PDF Processing</h2>
          <p className="mt-3 text-sm leading-7 text-(--muted)">
            All PDF tools on DevTools Hub are powered by <code>pdf-lib</code> running directly in your browser. Contracts, invoices, resumes, and scanned forms are parsed and rebuilt in client memory without sending file contents to an external server or storing copies in cloud storage.
          </p>
          <p className="mt-3 text-sm leading-7 text-(--muted)">
            Because these utilities do not require an account, watermark output, or enforce daily cloud quotas, they are ideal for quick everyday document preparation on desktop or mobile browsers.
          </p>
        </section>

        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">When to Use Each PDF Utility</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-(--muted)">
            <li><strong className="text-(--ink)">Merge PDF:</strong> Combine cover letters, resumes, supporting certificates, or monthly receipts into a single clean document before sending or archiving.</li>
            <li><strong className="text-(--ink)">Split PDF:</strong> Extract specific page numbers or ranges from a large report when you only need to share one section.</li>
            <li><strong className="text-(--ink)">Rotate PDF:</strong> Fix sideways or upside-down scans permanently by rotating all pages by 90, 180, or 270 degrees and saving a new file.</li>
            <li><strong className="text-(--ink)">JPG to PDF:</strong> Package photos of handwritten notes, whiteboards, or documents into a neatly ordered PDF file.</li>
          </ul>
        </section>

        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-(--muted)">
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Do these PDF tools add watermarks?</h3>
              <p>No. Generated PDFs contain only your selected pages or images without any added branding or watermarks.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Can I process password-protected PDFs?</h3>
              <p>No. Encrypted PDFs must be unlocked first using a tool you are authorized to access before they can be merged, split, or rotated in the browser.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Is there a strict file count or size limit?</h3>
              <p>There is no server upload limit because processing happens locally. Very large PDFs with hundreds of high-resolution scans may take longer depending on your device memory.</p>
            </div>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
