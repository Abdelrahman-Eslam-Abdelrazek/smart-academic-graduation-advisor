import { Link } from 'react-router-dom';
import { ArrowRight, Construction } from 'lucide-react';
import { TEMPLATE_BY_CODE, type PageDef } from '@/config/pages';

/** Placeholder for pages in the guide that are not built yet. Replace it by registering the real page in router.tsx. */
export function ComingSoonPage({ page }: { page: PageDef }) {
  const template = TEMPLATE_BY_CODE[page.code];
  return (
    <main className="flex-1 p-6">
      <div className="max-w-xl mx-auto mt-16 rounded-2xl border border-slate-300 bg-white p-8 text-center space-y-3">
        <Construction className="w-10 h-10 text-accent-500 mx-auto" />
        <p className="text-xs font-semibold text-ink-subtle">Page {page.code}</p>
        <h1 className="text-xl font-bold text-ink">{page.title}</h1>
        <p className="text-sm text-ink-muted">
          Not built yet. Owner: <span className="font-semibold">{page.owner}</span>. Sections:
          <span className="font-mono"> docs/Pages-and-Sections-Guide.docx</span>.
        </p>
        {template && template !== 'custom' ? (
          <Link
            to={`/design-system/templates/${template}`}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-800 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Start from the “{template}” template <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link to="/design-system" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-600 hover:underline">
            Custom page — build it from the design-system components <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </main>
  );
}
