import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SidebarScaffold from "@/components/SidebarScaffold";
import Breadcrumbs from "@/components/Breadcrumbs";
import PDFToolsSuite, { type PDFToolMode } from "@/components/PDFToolsSuite";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const routeConfig: Record<string, { title: string; description: string; mode: PDFToolMode }> = {
  "merge-pdf": { title: "Merge PDF", description: "Combine two or more PDF documents into one downloadable PDF.", mode: "merge" },
  "split-pdf": { title: "Split PDF", description: "Extract selected PDF pages into a new document.", mode: "split" },
  "rotate-pdf": { title: "Rotate PDF", description: "Rotate every page in a PDF and download the updated file.", mode: "rotate" },
  "jpg-to-pdf": { title: "JPG to PDF", description: "Convert JPG or PNG images into a single PDF document.", mode: "jpg-to-pdf" },
};

export function generateStaticParams() {
  return Object.keys(routeConfig).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const config = routeConfig[slug];
  if (!config) return {};
  const canonical = `${SITE_URL}/pdf-tools/${slug}`;
  return { title: config.title, description: config.description, alternates: { canonical }, openGraph: { title: config.title, description: config.description, url: canonical, siteName: SITE_NAME, type: "website" } };
}

export default async function PDFToolPage({ params }: Props) {
  const { slug } = await params;
  const config = routeConfig[slug];
  if (!config) notFound();
  const canonicalUrl = `${SITE_URL}/pdf-tools/${slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "PDF Tools", item: `${SITE_URL}/pdf-tools` },
      { "@type": "ListItem", position: 3, name: config.title, item: canonicalUrl },
    ],
  };
  return (
    <SidebarScaffold title={config.title}>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs items={[{ label: "PDF Tools", href: "/pdf-tools" }, { label: config.title }]} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        <h1 className="font-serif text-3xl italic sm:text-4xl">{config.title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-(--muted)">{config.description} Processing happens locally in the browser with pdf-lib.</p>
        <section className="mt-8"><PDFToolsSuite mode={config.mode} /></section>
        <section className="mt-10 rounded-3xl border border-(--border) bg-white p-6">
          <h2 className="font-serif text-2xl italic">How to Use {config.title}</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-(--muted)">
            <li>Select the PDF or image files from your computer or mobile device for this operation.</li>
            <li>Specify any required options such as page order, page range to extract, or rotation angle (90°, 180°, or 270°).</li>
            <li>Start processing and wait for the browser to rebuild the document using <code>pdf-lib</code>.</li>
            <li>Review the confirmation status and download your updated PDF file directly to your device.</li>
          </ol>
        </section>
        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6">
          <h2 className="font-serif text-2xl italic">Practical Tips for Working with PDFs</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-(--muted)">
            <li>Before converting large photos to PDF, compressing them with our Image Compressor helps keep the final PDF small enough for email attachments and upload portals.</li>
            <li>Double-check page order and orientation after downloading when preparing official submissions, resumes, or legal paperwork.</li>
            <li>If a file is very large and takes extra time, close unused browser tabs so more memory is available for local PDF processing.</li>
          </ul>
        </section>
        <section className="mt-6 rounded-3xl border border-(--border) bg-white p-6">
          <h2 className="font-serif text-2xl italic">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-(--muted)">
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Are PDF files uploaded to a server?</h3>
              <p>No. Supported operations run completely locally in your browser using <code>pdf-lib</code>, so sensitive documents never leave your device.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Can I process password-protected PDFs?</h3>
              <p>No. Remove password protection only if you are authorized to modify the document, then upload the unlocked PDF to merge, split, or rotate it.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-(--ink)">Does the output include watermarks or require an account?</h3>
              <p>No. All PDF tools on DevTools Hub are free to use without watermarks, signups, or server-side queues.</p>
            </div>
          </div>
        </section>
      </main>
    </SidebarScaffold>
  );
}
