// TEMPLATE — Detail / workspace page. Copy this file for: C1, C7, C10 detail, D5 detail, B4-like pages, F3 team detail.
// Structure: PageHeader → 12-column grid: main column (8) with info + table cards, side column (4) with status timeline + links.
import { CalendarClock, FileText, MessageSquare, Users } from 'lucide-react';
import { Button, Card, CardHeader, DataTable, PageBody, PageHeader, ProgressBar, StatusBadge, Timeline, type Column } from '@/components/ui';

interface Member { id: number; name: string; role: string; earnedHours: number; gp1: string }

const MEMBERS: Member[] = [
  { id: 1, name: 'Youssef Ahmed', role: 'Leader', earnedHours: 112, gp1: 'Passed' },
  { id: 2, name: 'Mariam Adel', role: 'Member', earnedHours: 101, gp1: 'In progress' },
  { id: 3, name: 'Omar Khaled', role: 'Member', earnedHours: 96, gp1: 'In progress' },
];

const columns: Column<Member>[] = [
  { header: 'Name', cell: (m) => <span className="font-semibold">{m.name}</span> },
  { header: 'Role', cell: (m) => m.role },
  { header: 'Earned hours', cell: (m) => `${m.earnedHours} (≥ 95 ✓)` },
  { header: 'CS 498', cell: (m) => <StatusBadge status={m.gp1} />, align: 'right' },
];

export function DetailTemplate() {
  return (
    <>
      <PageHeader code="C7" section="Project" title="Project Workspace" actions={<Button variant="secondary" icon={MessageSquare}>Team chat</Button>} />
      <PageBody>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 space-y-6">
            <Card>
              <CardHeader title="Smart campus navigation app" description="Project code 2026-014 · Supervisor: Dr. Ahmed Ibrahim" action={<StatusBadge status="Ongoing" />} />
              <p className="text-xs text-ink-muted leading-relaxed">
                Indoor navigation for the academy buildings using BLE beacons, with a mobile app and an admin dashboard for
                room schedules. Specializations: Mobile, AI.
              </p>
              <div className="mt-4">
                <ProgressBar label="Time plan progress" value={5} max={12} tone="accent" />
              </div>
            </Card>

            <Card>
              <CardHeader title="Team" icon={Users} description="3 of 3–6 members · Eligible" />
              <DataTable columns={columns} rows={MEMBERS} rowKey={(m) => m.id} />
            </Card>
          </div>

          <div className="xl:col-span-4 space-y-6">
            <Card>
              <CardHeader title="Status history" />
              <Timeline
                steps={[
                  { label: 'Supervision request', state: 'done', meta: 'Dr. Ahmed · 01 Oct 2026' },
                  { label: 'Doctor review', state: 'done', meta: '04 Oct 2026' },
                  { label: 'TA review', state: 'done', meta: '07 Oct 2026' },
                  { label: 'Admin final approval', state: 'done', meta: '10 Oct 2026 · code generated' },
                ]}
              />
            </Card>
            <Card>
              <CardHeader title="Shortcuts" />
              <div className="grid gap-2">
                <Button variant="secondary" icon={CalendarClock}>Time plan</Button>
                <Button variant="secondary" icon={FileText}>Documentation</Button>
              </div>
            </Card>
          </div>
        </div>
      </PageBody>
    </>
  );
}
