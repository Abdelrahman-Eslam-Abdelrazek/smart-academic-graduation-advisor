// TEMPLATE — Role dashboard. Copy this file for: D1, E1, F1, G1, H1 (and use it as reference for B1).
// Structure: PageHeader → optional Alert banner → 3–4 StatCards → 2 cards with short lists (max 5 rows + "View all").
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, Gauge, GraduationCap, Inbox, UserCheck } from 'lucide-react';
import { Alert, Button, Card, CardHeader, DataTable, PageBody, PageHeader, StatCard, StatusBadge, type Column } from '@/components/ui';

interface RequestRow { id: number; team: string; idea: string; date: string; status: string }

const REQUESTS: RequestRow[] = [
  { id: 1, team: 'Team Orion', idea: 'Smart attendance with face recognition', date: '10 Dec 2026', status: 'Pending' },
  { id: 2, team: 'Team Nova', idea: 'IoT greenhouse monitor', date: '09 Dec 2026', status: 'Pending' },
  { id: 3, team: 'Team Atlas', idea: 'Arabic legal chatbot', date: '05 Dec 2026', status: 'Accepted' },
];

const columns: Column<RequestRow>[] = [
  { header: 'Team', cell: (r) => <span className="font-semibold">{r.team}</span> },
  { header: 'Idea', cell: (r) => r.idea },
  { header: 'Date', cell: (r) => r.date },
  { header: 'Status', cell: (r) => <StatusBadge status={r.status} />, align: 'right' },
];

export function DashboardTemplate() {
  const navigate = useNavigate();
  return (
    <>
      <PageHeader code="D1" section="Doctor" title="Dashboard" />
      <PageBody>
        <Alert tone="warning" title="University data may be outdated">
          Last successful sync: yesterday 09:00 PM. Numbers below use the last good copy.
        </Alert>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Supervised projects" value={4} hint="Ongoing this year" icon={GraduationCap} />
          <StatCard label="Supervision requests" value={2} hint="Waiting for your decision" icon={UserCheck} tone="warning" />
          <StatCard label="Ideas to review" value={3} icon={ClipboardCheck} tone="info" />
          <StatCard label="Capacity" value="4 / 6" hint="Projects of max allowed" icon={Gauge} tone="success" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <Card className="xl:col-span-8">
            <CardHeader
              title="Latest supervision requests"
              icon={Inbox}
              action={<Button size="sm" variant="secondary" onClick={() => navigate('/design-system/templates/review')}>View all</Button>}
            />
            <DataTable columns={columns} rows={REQUESTS} rowKey={(r) => r.id} />
          </Card>
          <Card className="xl:col-span-4">
            <CardHeader title="Quick actions" />
            <div className="flex flex-col gap-2">
              <Button variant="primary" icon={UserCheck}>Review requests</Button>
              <Button variant="secondary" icon={ClipboardCheck}>Review ideas</Button>
            </div>
          </Card>
        </div>
      </PageBody>
    </>
  );
}
