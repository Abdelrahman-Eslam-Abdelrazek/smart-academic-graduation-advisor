// TEMPLATE — Searchable list. Copy this file for: C2, C3, C5, C10, D5, D6, D7, F3, F4, F5, F6, F8, F12, F13, G2, G3, H2, H3.
// Structure: PageHeader (+ main action) → Card { search + FilterChips + DataTable } . Row click opens the detail page.
// The "Preview state" switch shows the 3 states every list must support: Loading, Empty, Error.
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, Plus, Search } from 'lucide-react';
import { Button, Card, DataTable, FilterChips, PageBody, PageHeader, StatusBadge, type Column } from '@/components/ui';

interface IdeaRow { id: number; title: string; doctor: string; specializations: string[]; status: 'Available' | 'Taken' }

const IDEAS: IdeaRow[] = [
  { id: 1, title: 'Smart campus navigation app', doctor: 'Dr. Ahmed Ibrahim', specializations: ['Mobile', 'AI'], status: 'Available' },
  { id: 2, title: 'Network intrusion detection with ML', doctor: 'Dr. Sara Nabil', specializations: ['Cyber Security', 'AI'], status: 'Available' },
  { id: 3, title: 'IoT water quality monitor', doctor: 'Dr. Ahmed Ibrahim', specializations: ['IoT'], status: 'Taken' },
  { id: 4, title: 'Microservices e-commerce platform', doctor: 'Dr. Omar Fathy', specializations: ['Backend', 'Frontend'], status: 'Available' },
];

const FILTERS = ['All', 'Available', 'Taken'] as const;
const PREVIEW = ['Data', 'Loading', 'Empty', 'Error'] as const;

const columns: Column<IdeaRow>[] = [
  { header: 'Title', cell: (r) => <span className="font-semibold">{r.title}</span> },
  { header: 'Specializations', cell: (r) => r.specializations.join(', ') },
  { header: 'Doctor', cell: (r) => r.doctor },
  { header: 'Status', cell: (r) => <StatusBadge status={r.status} />, align: 'right' },
];

export function ListTemplate() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [preview, setPreview] = useState<(typeof PREVIEW)[number]>('Data');

  const rows = useMemo(
    () => IDEAS.filter((i) => (filter === 'All' || i.status === filter) && i.title.toLowerCase().includes(query.toLowerCase())),
    [query, filter],
  );

  return (
    <>
      <PageHeader code="C5" section="Project" title="Idea Bank" actions={<Button icon={Plus}>Add idea</Button>} />
      <PageBody>
        <div className="flex items-center gap-2 text-xs text-ink-subtle">
          <span className="font-semibold">Preview state:</span>
          <FilterChips options={PREVIEW} value={preview} onChange={setPreview} label="Preview state" />
        </div>

        <Card>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
            <div className="relative w-full lg:max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                aria-label="Search ideas"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title…"
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-slate-900"
              />
            </div>
            <FilterChips options={FILTERS} value={filter} onChange={setFilter} counts={{ All: IDEAS.length }} />
          </div>

          <DataTable
            columns={columns}
            rows={preview === 'Empty' ? [] : rows}
            rowKey={(r) => r.id}
            isLoading={preview === 'Loading'}
            error={preview === 'Error' ? new Error('demo') : undefined}
            onRetry={() => setPreview('Data')}
            emptyTitle="No ideas match your search"
            emptyText="Try another keyword or clear the filters."
            onRowClick={() => navigate('/design-system/templates/detail')}
          />
        </Card>

        <p className="flex items-center gap-1.5 text-[11px] text-ink-subtle">
          <Lightbulb className="w-3.5 h-3.5" /> Click a row to open its detail page.
        </p>
      </PageBody>
    </>
  );
}
