// Live style guide: every token and component in one page. Open /design-system while you build.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Download, Plus, Sparkles, Trash2 } from 'lucide-react';
import {
  Alert, Badge, Button, Card, CardHeader, EmptyState, ErrorState, FilterChips, LoadingState, Modal, PageBody, PageHeader,
  ProgressBar, StatCard, StatusBadge, Timeline,
} from '@/components/ui';

const COLORS = [
  { name: 'brand-900', cls: 'bg-brand-900', use: 'Sidebar' },
  { name: 'brand-800', cls: 'bg-brand-800', use: 'Primary button' },
  { name: 'accent-500', cls: 'bg-accent-500', use: 'Active item, highlight' },
  { name: 'canvas', cls: 'bg-canvas', use: 'App background' },
  { name: 'surface', cls: 'bg-surface', use: 'Page header' },
  { name: 'card', cls: 'bg-card', use: 'Default card' },
  { name: 'card-success', cls: 'bg-card-success', use: 'Passed / eligible' },
  { name: 'card-warning', cls: 'bg-card-warning', use: 'Pending / at risk' },
  { name: 'card-danger', cls: 'bg-card-danger', use: 'Failed / blocked' },
  { name: 'card-info', cls: 'bg-card-info', use: 'Informational' },
];

const TEMPLATES = [
  { to: 'dashboard', name: 'Dashboard', pages: 'D1, E1, F1, G1, H1' },
  { to: 'list', name: 'List', pages: 'C2, C3, C5, C10, D5–D7, F3–F6, F8, F12, F13, G2, G3, H2, H3' },
  { to: 'detail', name: 'Detail / workspace', pages: 'C1, C7, C10 detail, D5 detail' },
  { to: 'review', name: 'Review queue', pages: 'D2, D3, D4, E2, E3, F2' },
  { to: 'form', name: 'Form', pages: 'C6, C8, C9, D6, F4, F7, F9, F10, A3, A4' },
];

const STATUSES = ['Passed', 'Failed', 'In progress', 'Pending', 'Approved', 'Rejected', 'Eligible', 'Not eligible', 'Overdue', 'Draft', 'API', 'Manual', 'Dummy'];

export function DesignSystemPage() {
  const [chip, setChip] = useState<'All' | 'Pending' | 'Approved'>('All');
  const [modal, setModal] = useState(false);

  return (
    <>
      <PageHeader code="DS" section="Developers" title="Design System" />
      <PageBody>
        <Alert tone="info" title="How to use this page">
          Build every page from these components (<code>@/components/ui</code>) and start from one of the page templates below.
          Rules: <code>docs/DESIGN_SYSTEM.md</code>.
        </Alert>

        <Card>
          <CardHeader title="1. Page templates — start every new page from one of these" icon={BookOpen} />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
            {TEMPLATES.map((t) => (
              <Link key={t.to} to={`/design-system/templates/${t.to}`} className="group rounded-xl border border-slate-300 bg-white p-4 hover:border-accent-500">
                <p className="flex items-center justify-between text-sm font-bold text-ink">
                  {t.name} <ArrowRight className="w-4 h-4 text-accent-600 group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-[11px] text-ink-subtle mt-1">Use for: {t.pages}</p>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="2. Colours (tokens)" description="Use the class names, never hex values." />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {COLORS.map((c) => (
              <div key={c.name} className="rounded-lg border border-slate-300 bg-white overflow-hidden">
                <div className={`h-12 ${c.cls}`} />
                <div className="p-2">
                  <p className="text-xs font-bold font-mono">{c.name}</p>
                  <p className="text-[11px] text-ink-subtle">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card>
            <CardHeader title="3. Typography" />
            <div className="space-y-2">
              <p className="text-xl font-bold">Page title — text-xl bold (PageHeader)</p>
              <p className="text-sm font-bold">Card title — text-sm bold (CardHeader)</p>
              <p className="text-xs">Body text, table cells — text-xs</p>
              <p className="text-[11px] text-ink-subtle">Meta / hints — text-[11px] ink-subtle</p>
              <p className="text-2xl font-bold">3.42 — numbers in StatCard (text-2xl)</p>
            </div>
          </Card>

          <Card>
            <CardHeader title="4. Buttons" description="One primary button per area." />
            <div className="flex flex-wrap gap-2">
              <Button icon={Plus}>Primary</Button>
              <Button variant="secondary" icon={Download}>Secondary</Button>
              <Button variant="accent" icon={Sparkles}>Accent</Button>
              <Button variant="danger" icon={Trash2}>Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button loading>Saving</Button>
              <Button size="sm">Small</Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="5. Status badges" description="Always text + colour. Use <StatusBadge status=… />." />
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => <StatusBadge key={s} status={s} />)}
              <Badge tone="info">Custom badge</Badge>
            </div>
          </Card>

          <Card>
            <CardHeader title="6. Filters, progress" />
            <div className="space-y-4">
              <FilterChips options={['All', 'Pending', 'Approved'] as const} value={chip} onChange={setChip} counts={{ Pending: 3 }} />
              <ProgressBar label="Earned hours" value={98} max={136} />
              <ProgressBar label="Electives" value={20} max={24} tone="success" />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Neutral" value="3.42" hint="CGPA" />
          <StatCard label="Success" value="98" hint="of 136 hours" tone="success" />
          <StatCard label="Warning" value={2} hint="pending reviews" tone="warning" />
          <StatCard label="Danger" value={1} hint="academic warning" tone="danger" />
        </div>

        <Card>
          <CardHeader title="7. Alerts / banners" />
          <div className="space-y-2">
            <Alert tone="danger" title="AI service is not available right now.">Similarity check cannot run. Try again later.</Alert>
            <Alert tone="warning" title="University data may be outdated.">Last successful sync: yesterday 09:00 PM.</Alert>
            <Alert tone="success" title="Plan activated." />
            <Alert tone="info">Plans are recommendations only. Register your courses through the University system.</Alert>
          </div>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Card><CardHeader title="8a. Loading" /><LoadingState /></Card>
          <Card><CardHeader title="8b. Empty" /><EmptyState title="No notifications" text="You are all caught up." /></Card>
          <Card><CardHeader title="8c. Error" /><ErrorState onRetry={() => undefined} /></Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card>
            <CardHeader title="9. Timeline (approvals / history)" />
            <Timeline
              steps={[
                { label: 'Doctor review', state: 'done', meta: 'Dr. Ahmed · 04 Oct' },
                { label: 'TA review', state: 'rejected', meta: 'Eng. Amina · 07 Oct', comment: 'Scope is too large for two terms.' },
                { label: 'Admin approval', state: 'upcoming' },
              ]}
            />
          </Card>
          <Card>
            <CardHeader title="10. Modal" description="Confirmations and short forms." />
            <Button variant="secondary" onClick={() => setModal(true)}>Open modal</Button>
            <Modal
              open={modal}
              title="Dissolve team?"
              onClose={() => setModal(false)}
              footer={<><Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button><Button variant="danger" onClick={() => setModal(false)}>Dissolve</Button></>}
            >
              <p className="text-xs text-ink-muted">All members will be removed and pending invitations cancelled. This cannot be undone.</p>
            </Modal>
          </Card>
        </div>
      </PageBody>
    </>
  );
}
