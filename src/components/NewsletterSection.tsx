import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import type { NewsletterSubscriptionRecord } from '@/src/types/content';

const STORAGE_KEY = 'omg_newsletter_subscriptions';

interface NewsletterSectionProps {
  sourcePath?: string;
}

export function NewsletterSection({ sourcePath = '/' }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim().toLowerCase();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: NewsletterSubscriptionRecord[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      const alreadySaved = existing.some((entry) => entry.email === trimmed);
      if (!alreadySaved) {
        const next: NewsletterSubscriptionRecord[] = [
          ...existing,
          { email: trimmed, subscribedAt: new Date().toISOString(), sourcePath },
        ];
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
    } catch {
      // Ignore storage restrictions in private browsing modes
    }

    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="border-t border-slate-200 bg-gradient-to-br from-emerald-50/70 via-white to-blue-50/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="newsletter-heading"
              className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Get new practical guides in your inbox
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
              Subscribe for occasional roundups covering legitimate remote work tips, mobile-friendly
              tutorials, and online safety checklists. No spam and no unrealistic income claims.
            </p>
          </div>

          <div className="lg:col-span-5">
            {submittedEmail ? (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold">You are on the list</p>
                  <p className="mt-1 text-emerald-900/90">
                    Your email (<span className="font-medium">{submittedEmail}</span>) has been
                    recorded locally in this browser. Connect a free email provider (such as
                    Buttondown or Brevo) when deploying live.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="mt-2 font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                  >
                    Use a different email
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <label htmlFor="newsletter-email" className="block text-sm font-medium text-slate-800">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@example.com"
                      className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[46px] shrink-0 whitespace-nowrap rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}
                <p className="text-xs text-slate-500">
                  Read our privacy practices anytime. You can opt out whenever you choose.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
