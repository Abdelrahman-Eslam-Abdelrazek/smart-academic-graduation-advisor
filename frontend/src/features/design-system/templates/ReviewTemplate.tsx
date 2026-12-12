// TEMPLATE — Review / approval queue. Copy this file for: D2, D3, D4, E2, E3, F2 (and G2 archive queue).
// Structure: PageHeader → 12-column grid: queue list (4) | selected item detail + decision (8).
// Approve = primary button. Reject = danger button that opens a Modal with a REQUIRED comment.
import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Alert, Badge, Button, Card, CardHeader, EmptyState, Modal, PageBody, PageHeader, StatusBadge, TextAreaField } from '@/components/ui';
import { cn } from '@/lib/cn';

interface Item { id: number; title: string; team: string; similarity: number; status: string }

const INITIAL: Item[] = [
  { id: 1, title: 'Smart attendance with face recognition', team: 'Team Orion', similarity: 0.42, status: 'Pending' },
  { id: 2, title: 'IoT greenhouse monitor', team: 'Team Nova', similarity: 0.71, status: 'Pending' },
  { id: 3, title: 'Arabic legal chatbot', team: 'Team Atlas', similarity: 0.18, status: 'Pending' },
];

export function ReviewTemplate() {
  const [items, setItems] = useState(INITIAL);
  const [selectedId, setSelectedId] = useState<number | null>(INITIAL[0].id);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [commentError, setCommentError] = useState('');

  const selected = items.find((i) => i.id === selectedId) ?? null;
  const decide = (status: 'Approved' | 'Rejected') =>
    setItems((list) => list.map((i) => (i.id === selectedId ? { ...i, status } : i)));

  const confirmReject = () => {
    if (comment.trim().length < 10) {
      setCommentError('A comment of at least 10 characters is required when rejecting.');
      return;
    }
    decide('Rejected');
    setRejectOpen(false);
    setComment('');
    setCommentError('');
  };

  return (
    <>
      <PageHeader code="D3" section="Doctor" title="Idea Reviews" />
      <PageBody>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <Card className="xl:col-span-4" padding="none">
            <div className="px-5 pt-5"><CardHeader title="Waiting for you" description={`${items.filter((i) => i.status === 'Pending').length} pending`} /></div>
            <ul className="pb-2">
              {items.map((i) => (
                <li key={i.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(i.id)}
                    aria-current={i.id === selectedId}
                    className={cn(
                      'w-full text-left px-5 py-3 border-l-4 flex items-center justify-between gap-2 cursor-pointer',
                      i.id === selectedId ? 'bg-white border-accent-500' : 'border-transparent hover:bg-white/60',
                    )}
                  >
                    <span>
                      <span className="block text-xs font-semibold text-ink">{i.title}</span>
                      <span className="block text-[11px] text-ink-subtle">{i.team}</span>
                    </span>
                    <StatusBadge status={i.status} />
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="xl:col-span-8">
            {!selected ? (
              <EmptyState title="Select an item to review" />
            ) : (
              <div className="space-y-4">
                <CardHeader title={selected.title} description={selected.team} action={<StatusBadge status={selected.status} />} />
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-ink-muted">Highest similarity:</span>
                  <Badge tone={selected.similarity >= 0.8 ? 'danger' : selected.similarity >= 0.6 ? 'warning' : 'success'}>
                    {Math.round(selected.similarity * 100)}% {selected.similarity >= 0.6 ? '— check closest projects' : '— OK'}
                  </Badge>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Full idea description, specializations, team members and eligibility go here, followed by the 5 closest previous projects.
                </p>
                {selected.status === 'Pending' ? (
                  <div className="flex gap-2 pt-2 border-t border-slate-300">
                    <Button icon={Check} onClick={() => decide('Approved')}>Approve</Button>
                    <Button variant="danger" icon={X} onClick={() => setRejectOpen(true)}>Reject</Button>
                  </div>
                ) : (
                  <Alert tone={selected.status === 'Approved' ? 'success' : 'danger'} title={`You ${selected.status.toLowerCase()} this idea.`}>
                    The team was notified. The decision is saved with the date and your comment.
                  </Alert>
                )}
              </div>
            )}
          </Card>
        </div>

        <Modal
          open={rejectOpen}
          title="Reject idea"
          onClose={() => setRejectOpen(false)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setRejectOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={confirmReject}>Reject</Button>
            </>
          }
        >
          <p className="text-xs text-ink-muted">The team will see your comment and can revise and resubmit.</p>
          <TextAreaField id="reject-comment" label="Comment (required)" value={comment} onChange={(e) => setComment(e.target.value)} error={commentError} />
        </Modal>
      </PageBody>
    </>
  );
}
