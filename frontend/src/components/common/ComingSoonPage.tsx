import { Construction } from 'lucide-react';
import type { PageDef } from '@/config/pages';

/** Placeholder for pages in the guide that are not built yet. Replace it by registering the real page in router.tsx. */
export function ComingSoonPage({ page }: { page: PageDef }) {
  return (
    <main className="flex-1 p-6">
      <div className="max-w-xl mx-auto mt-16 rounded-2xl border border-slate-300 bg-white p-8 text-center space-y-3">
        <Construction className="w-10 h-10 text-amber-500 mx-auto" />
        <p className="text-xs font-semibold text-slate-500">Page {page.code}</p>
        <h1 className="text-xl font-bold text-slate-900">{page.title}</h1>
        <p className="text-sm text-slate-600">
          Not built yet. Owner: <span className="font-semibold">{page.owner}</span>. See
          <span className="font-mono"> docs/Pages-and-Sections-Guide.docx</span> for its sections.
        </p>
      </div>
    </main>
  );
}
