import { useMemo, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_EMAIL, DEFAULT_SITE_URL, SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';
import type { ContactMessageDraft } from '@/src/types/content';

export function ContactPage() {
  const jsonLd = useMemo(() => {
    const origin = DEFAULT_SITE_URL.replace(/\/+$/, '');
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `Contact ${SITE_NAME}`,
        url: `${origin}/contact`,
        inLanguage: 'en',
        mainEntity: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${origin}/`,
          email: CONTACT_EMAIL,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${origin}/contact` },
        ],
      },
    ];
  }, []);

  useSeo({
    title: 'Contact Us | Online Money Guide',
    description:
      'Get in touch with the Online Money Guide editorial team with article feedback, corrections, topic suggestions, or general inquiries.',
    path: '/contact',
    type: 'website',
    jsonLd,
  });

  const [form, setForm] = useState<ContactMessageDraft>({
    name: '',
    email: '',
    subject: 'Topic suggestion',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 15) {
      setError('Please include a brief message (at least 15 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Have a correction to flag, a topic you want explained clearly, or a general question for{' '}
            {SITE_NAME}? Reach out below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-semibold">Message validated</h2>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-900/90">
                      Thank you, {form.name.trim()}. Because this static deployment has no email
                      server attached yet, please send your note directly to{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`}
                        className="font-semibold underline underline-offset-4"
                      >
                        {CONTACT_EMAIL}
                      </a>{' '}
                      or connect a free form backend (such as Formspree) on Vercel.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          email: '',
                          subject: 'Topic suggestion',
                          message: '',
                        });
                      }}
                      className="mt-4 text-sm font-semibold text-emerald-800 underline underline-offset-4"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-800">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                  >
                    <option value="Topic suggestion">Topic suggestion</option>
                    <option value="Article correction">Article correction</option>
                    <option value="Partnership or advertising">Partnership or advertising</option>
                    <option value="General inquiry">General inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-4 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                    placeholder="How can we help?"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[46px] rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Send message
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6 md:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Mail className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold">Direct email</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                For editorial corrections or partnership inquiries, email us directly:
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-2 inline-block break-all text-sm font-semibold text-blue-700 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Before messaging
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Please note that {SITE_NAME} does not provide personal financial advice, recover
                funds lost to third-party websites, or promote unverified “guaranteed return”
                platforms.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
