import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Loader2, Lock, User } from 'lucide-react';
import { TextField } from '@/components/common/TextField';
import { HOME_BY_ROLE } from '@/config/pages';
import { env } from '@/config/env';
import { fieldErrors } from '@/lib/validation/common';
import { loginSchema } from '@/lib/validation/auth.schemas';
import type { ProblemDetails } from '@/types/common';
import { AuthBrandPanel } from './AuthBrandPanel';
import { useAuth } from './useAuth';

/** A1 — Login. Students use their 8-digit college code; staff use the username the Admin created. */
export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({ identifier: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = loginSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setFormError('');
    setSubmitting(true);
    try {
      const user = await login(parsed.data);
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? HOME_BY_ROLE[user.roles[0]], { replace: true });
    } catch (err) {
      // One generic message: never say which field was wrong (A1 section 3).
      setFormError((err as ProblemDetails).status === 0 ? (err as ProblemDetails).title : 'Invalid college code/username or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      <div className="w-full h-full bg-[#08172c] flex flex-col justify-between [&>*]:w-full [&>*]:h-full [&>*]:max-w-none">
        <AuthBrandPanel />
      </div>

      <div className="w-full h-full flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Sign in</h1>
            <p className="text-sm text-slate-500">Students use their college code. Staff use their username.</p>
          </div>

          {env.useMocks && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
              Mock mode: any password works. Use an 8-digit code for a Student, or
              <span className="font-mono"> doctor, ta, admin, library, manager</span>.
            </div>
          )}

          {formError && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <TextField
              id="identifier"
              label="College code / Username"
              icon={User}
              autoComplete="username"
              placeholder="20240418"
              value={form.identifier}
              onChange={(e) => setForm({ ...form, identifier: e.target.value })}
              error={errors.identifier}
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              icon={Lock}
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
            />

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Sign In
            </button>
          </form>

          <p className="text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-amber-600 hover:text-amber-700">
              Create student account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
