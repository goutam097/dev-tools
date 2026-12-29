import type { Metadata } from "next";
import Link from "next/link";
import SidebarScaffold from "@/components/SidebarScaffold";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Image Tools - Resizer, Compressor and Converter",
  description: "Resize, compress, and convert images privately in your browser with free image tools.",
  alternates: { canonical: "/image-tools" },
  openGraph: { title: "Free Image Tools", description: "Resize, compress, and convert images in your browser.", url: `${SITE_URL}/image-tools`, siteName: SITE_NAME, type: "website" },
};

const tools = [
  { href: "/image-tools/image-resizer", title: "Image Resizer", text: "Set exact pixel dimensions or use social presets." },
  { href: "/image-tools/image-compressor", title: "Image Compressor", text: "Reduce JPG or PNG file size with quality controls." },
  { href: "/image-tools/image-converter", title: "Image Converter", text: "Convert images to JPG, PNG or WebP." },
  { href: "/tools/image-to-base64", title: "Image to Base64", text: "Create a Base64 data URI from an image." },
];

export default function ImageToolsPage() {
  return (
    <SidebarScaffold title="Image Tools">
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Breadcrumbs items={[{ label: "Image Tools" }]} />
        <header><p className="font-mono text-[10px] uppercase tracking-widest text-(--muted)">Browser-based image utilities</p><h1 className="mt-2 font-serif text-4xl italic">Free Image Tools</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-(--muted)">Resize, compress, and convert common image formats without uploading files to a server.</p></header>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{tools.map((tool) => <article key={tool.href} className="rounded-3xl border border-(--border) bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl italic">{tool.title}</h2><p className="mt-2 text-sm text-(--muted)">{tool.text}</p><Link href={tool.href} className="tool-btn-primary mt-5">Open tool</Link></article>)}</div>

        <section className="mt-10 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">How Browser-Based Image Tools Work</h2>
          <p className="mt-3 text-sm leading-7 text-(--muted)">
            Every resizer, compressor, and format converter in this collection runs directly inside your browser using the HTML5 Canvas API and Blob encoding. Instead of uploading photos to a remote server and waiting for a queue, your device decodes the file in memory, applies the requested dimensions, quality setting, or output format, and generates a downloadable result locally.
          </p>
          <p className="mt-3 text-sm leading-7 text-(--muted)">
            This approach keeps sensitive assets—such as ID scans, product mockups, screenshots, and internal diagrams—on your own machine. Because processing is local, speed depends on your device memory and image resolution rather than network upload speed.
          </p>
        </section>

        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">Common Image Workflows &amp; Formats</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-(--muted)">
            <li><strong className="text-(--ink)">Form &amp; portal uploads:</strong> Use the compressor or target-size tools to shrink JPG, PNG, or WebP files under strict KB limits (such as 50 KB, 100 KB, or 500 KB).</li>
            <li><strong className="text-(--ink)">Web performance:</strong> Convert heavy PNG screenshots to JPG or WebP and resize oversized hero images to the exact pixel width rendered by your layout.</li>
            <li><strong className="text-(--ink)">Social media preparation:</strong> Crop or scale graphics to consistent dimensions so thumbnails, profile images, and cover banners display cleanly across platforms.</li>
            <li><strong className="text-(--ink)">Batch processing:</strong> Compress multiple files at once with the bulk compressor and download individual outputs or a single ZIP archive.</li>
          </ul>
        </section>

        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl italic text-(--ink)">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-(--muted)">
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Are my images uploaded to a server?</h3>
              <p>No. Standard resizing, compression, and format conversion run entirely in your browser and never leave your device.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Which image format gives the smallest file size?</h3>
              <p>For photographs and gradients, WebP typically produces the smallest file at similar visual quality, followed by JPG. PNG is best for sharp text, UI screenshots, and images requiring transparency.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Can I convert images to Base64 data URIs?</h3>
              <p>Yes. Open the Image to Base64 tool to generate a data URI you can embed directly inside CSS or HTML for small icons and inline assets.</p>
            </div>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
