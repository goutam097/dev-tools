import type { Metadata } from "next";
import Link from "next/link";
import SidebarScaffold from "@/components/SidebarScaffold";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Image & PDF Tools Suite",
  description: "Resize and convert images, compress files, merge PDFs, split pages, rotate documents, and create PDFs in one browser-based suite.",
  alternates: { canonical: "/image-pdf-tools" },
  openGraph: {
    title: "Image & PDF Tools Suite",
    description: "A focused suite of free browser-based image and PDF tools.",
    url: `${SITE_URL}/image-pdf-tools`,
    siteName: SITE_NAME,
    type: "website",
  },
};

const imageTools = [
  ["Image Resizer", "/image-tools/image-resizer"],
  ["Resize to Pixels", "/image-tools/image-resizer-to-pixels"],
  ["Social Media Resizer", "/image-tools/image-resizer-for-social-media"],
  ["Image Compressor", "/image-tools/image-compressor"],
  ["Compress to 100KB", "/image-tools/compress-image-to-100kb"],
  ["Resize to 500KB", "/image-tools/resize-image-to-500-kb"],
  ["Bulk Image Compressor", "/image-tools/bulk-image-compressor"],
  ["Image Converter", "/image-tools/image-converter"],
  ["JPG to PNG", "/image-tools/jpg-to-png"],
];

const pdfTools = [
  ["Merge PDF", "/pdf-tools/merge-pdf"],
  ["Split PDF", "/pdf-tools/split-pdf"],
  ["Rotate PDF", "/pdf-tools/rotate-pdf"],
  ["JPG to PDF", "/pdf-tools/jpg-to-pdf"],
];

export default function ImagePDFToolsPage() {
  return (
    <SidebarScaffold title="Image & PDF Tools">
      <main className="mx-auto max-w-4xl px-6 py-12">
        <Breadcrumbs items={[{ label: "Tools", href: "/tools" }, { label: "Image & PDF Tools Suite" }]} />
        <header>
          <p className="text-xs uppercase tracking-widest text-(--muted)">Browser-based productivity suite</p>
          <h1 className="mt-2 font-serif text-4xl italic text-(--ink)">Image &amp; PDF Tools Suite</h1>
          <p className="mt-3 text-sm leading-7 text-(--muted)">
            Choose a dedicated image or PDF category, then open the exact tool for your file operation. Every supported utility runs locally in your browser without uploading files to a server, adding watermarks, or requiring an account.
          </p>
        </header>

        <section className="mt-8 space-y-6 text-sm leading-7 text-(--muted)">
          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Image Tools</h2>
            <p className="mt-2">
              Resize, compress, and convert JPG, PNG, and WebP images directly in your browser.{" "}
              <Link href="/image-tools" className="underline">Browse all image tools</Link>.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {imageTools.map(([title, href]) => (
                <li key={href}><Link href={href} className="underline">{title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">PDF Tools</h2>
            <p className="mt-2">
              Merge, split, rotate, and convert images into PDF documents using <code>pdf-lib</code>.{" "}
              <Link href="/pdf-tools" className="underline">Browse all PDF tools</Link>.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {pdfTools.map(([title, href]) => (
                <li key={href}><Link href={href} className="underline">{title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Choosing the Right File Workflow</h2>
            <p className="mt-2">
              Use the <strong className="text-(--ink)">Image Tools</strong> section when you need to adjust pixel dimensions, reduce file sizes to meet upload limits (such as 100 KB or 500 KB), or convert between JPG, PNG, and WebP formats for web publishing. Use the <strong className="text-(--ink)">PDF Tools</strong> section when preparing multi-page documents—combining separate PDFs, extracting specific pages, fixing page orientation, or bundling images into a single PDF file.
            </p>
            <p className="mt-2">
              A common workflow is to first resize and compress scanned photos using the Image Compressor, then combine the optimized images into one lightweight document using the JPG to PDF tool.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Privacy &amp; Client-Side Execution</h2>
            <p className="mt-2">
              All standard image and PDF utilities in this suite run directly in your web browser using Canvas APIs and <code>pdf-lib</code>. Files are read locally in memory, processed on your device, and offered back as direct browser downloads without uploading content to a server or requiring an account.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl italic text-(--ink)">Frequently Asked Questions</h2>
            <h3 className="mt-3 font-semibold text-(--ink)">Are these tools free to use?</h3>
            <p>Yes. Every browser-based image and PDF utility in the suite is free to use with no account signup or watermarks.</p>
            <h3 className="mt-3 font-semibold text-(--ink)">Which browsers are supported?</h3>
            <p>Modern versions of Chrome, Edge, Firefox, and Safari on desktop and mobile devices are supported.</p>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
