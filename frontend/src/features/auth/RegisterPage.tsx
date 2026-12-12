import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Loader2, Lock, Phone } from 'lucide-react';
import { TextField } from '@/components/common/TextField';
import { fieldErrors } from '@/lib/validation/common';
import { registerStudentSchema } from '@/lib/validation/auth.schemas';
import { authService } from '@/services/auth.service';
import type { ProblemDetails } from '@/types/common';
import { AuthBrandPanel } from './AuthBrandPanel';

/**
 * A2 — Student registration (FR-ACC-03/04).
 * Only college code, phone and password are entered: name, admission year and level come from University data.
 */
export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ collegeCode: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = registerStudentSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setFormError('');
    setSubmitting(true);
    try {
      const { collegeCode, phone, password } = parsed.data;
      await authService.registerStudent({ collegeCode, phone, password });
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (err) {
      const problem = err as ProblemDetails;
      // Backend field errors (e.g. "college code not found") are shown under the matching input.
      if (problem.errors) {
        setErrors(Object.fromEntries(Object.entries(problem.errors).map(([k, v]) => [k, v[0]])));
      } else {
        setFormError(problem.title);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-slate-50">
      <div className="w-full h-full bg-[#08172c] flex flex-col justify-between [&>*]:w-full [&>*]:h-full [&>*]:max-w-none">
        <AuthBrandPanel />
      </div>

      <div className="w-full h-full flex items-center justify-center p-6 sm:p-10 bg-slate-50">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-navy-900">Create Student Account</h1>
            <p className="text-sm text-slate-500 mt-1">
              Your name and level are loaded from University records using your college code.
            </p>
          </div>

          {formError && (
            <div role="alert" className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <TextField
              id="collegeCode"
              label="College code"
              icon={GraduationCap}
              inputMode="numeric"
              maxLength={8}
              placeholder="20231045"
              value={form.collegeCode}
              onChange={set('collegeCode')}
              error={errors.collegeCode}
            />
            <TextField
              id="phone"
              label="Phone"
              icon={Phone}
              inputMode="tel"
              maxLength={11}
              placeholder="01012345678"
              value={form.phone}
              onChange={set('phone')}
              error={errors.phone}
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              icon={Lock}
              autoComplete="new-password"
              hint="At least 8 characters with uppercase, lowercase, a number and a symbol."
              value={form.password}
              onChange={set('password')}
              error={errors.password}
            />
            <TextField
              id="confirmPassword"
              label="Confirm password"
              type="password"
              icon={Lock}
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={set('confirmPassword')}
              error={errors.confirmPassword}
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white font-semibold text-sm transition cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Create Account
            </button>
          </form>

          <p className="text-sm text-slate-500 text-center mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-gold-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
