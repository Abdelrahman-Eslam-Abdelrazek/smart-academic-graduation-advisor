// TEMPLATE — Form page. Copy this file for: C6 Proposal, C8 Time plan editor, C9 upload, D6 add idea, F4 create user,
// F7/F9/F10 settings forms, A3/A4.
// Structure: PageHeader → blocking Alert if the action is not allowed → Card form (max-w-3xl) → buttons at the bottom right.
// Validation: a zod schema (put real ones in src/lib/validation) + fieldErrors() + error under each field.
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { z } from 'zod';
import { Alert, Button, Card, CardHeader, PageBody, PageHeader, SelectField, TextAreaField, TextField } from '@/components/ui';
import { fieldErrors } from '@/lib/validation/common';
import { SPECIALIZATIONS } from '@/types/common';
import { cn } from '@/lib/cn';

const proposalSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters.'),
  description: z.string().trim().min(50, 'Describe the idea in at least 50 characters.'),
  specializations: z.array(z.string()).min(1, 'Choose at least one specialization.'),
  supervisorId: z.string().min(1, 'Choose a supervisor.'),
});

export function FormTemplate() {
  const [form, setForm] = useState({ title: '', description: '', specializations: [] as string[], supervisorId: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const toggleSpec = (s: string) =>
    setForm((f) => ({ ...f, specializations: f.specializations.includes(s) ? f.specializations.filter((x) => x !== s) : [...f.specializations, s] }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = proposalSchema.safeParse(form);
    setErrors(parsed.success ? {} : fieldErrors(parsed.error));
    setSent(parsed.success);
  };

  return (
    <>
      <PageHeader code="C6" section="Project" title="Proposal" />
      <PageBody>
        <Alert tone="success" title="Your team is eligible">3 members, all with at least 95 earned hours.</Alert>
        {sent && <Alert tone="info" title="Similarity check passed — idea submitted for review." />}

        <Card className="max-w-3xl">
          <CardHeader title="Submit your idea" description="The AI similarity check runs when you submit. Threshold: 80%." />
          <form onSubmit={submit} noValidate className="space-y-4">
            <TextField id="title" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} error={errors.title} />
            <TextAreaField id="description" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} error={errors.description} />

            <fieldset className="space-y-1.5">
              <legend className="block text-sm font-medium text-slate-700">Specializations</legend>
              <div className="flex flex-wrap gap-2">
                {SPECIALIZATIONS.map((s) => {
                  const on = form.specializations.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleSpec(s)}
                      className={cn('px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer', on ? 'bg-brand-800 text-accent-400 border-brand-800' : 'bg-white text-ink-muted border-slate-300')}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              {errors.specializations && <p className="text-xs text-red-600">{errors.specializations}</p>}
            </fieldset>

            <SelectField id="supervisor" label="Supervisor" value={form.supervisorId} onChange={(e) => setForm({ ...form, supervisorId: e.target.value })} error={errors.supervisorId}>
              <option value="">Choose a doctor…</option>
              <option value="1">Dr. Ahmed Ibrahim (2 of 6 slots free)</option>
              <option value="2">Dr. Sara Nabil (full)</option>
            </SelectField>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-300">
              <Button variant="secondary">Save draft</Button>
              <Button type="submit" icon={Send}>Submit for review</Button>
            </div>
          </form>
        </Card>
      </PageBody>
    </>
  );
}
