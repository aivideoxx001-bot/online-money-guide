import { CONTACT_EMAIL, SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy | Online Money Guide',
    description:
      'Read the Privacy Policy for Online Money Guide explaining how browser storage, cookies, third-party advertising partners, and contact information are handled.',
    path: '/privacy-policy',
    type: 'website',
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-slate-200 pb-8">
        <h1 className="font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: December 20, 2026</p>
      </header>

      <div className="mt-10 max-w-prose space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            1. Overview
          </h2>
          <p className="mt-3">
            {SITE_NAME} respects your privacy. This policy explains what limited information may be
            processed when you visit our website, read articles, subscribe to updates, or interact
            with future third-party advertising partners.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            2. Information you provide voluntarily
          </h2>
          <p className="mt-3">
            You can browse every article on this site without creating an account or submitting
            personal details. If you choose to enter your email address into our newsletter form or
            contact form, we use that information solely for the purpose you requested (such as
            sending editorial updates or responding to an inquiry). We do not sell personal email
            addresses to data brokers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            3. Browser storage and cookies
          </h2>
          <p className="mt-3">
            This website may store simple preferences locally in your browser (such as newsletter
            signup state in local storage) to improve usability. You can clear cookies and browser
            storage at any time through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            4. Advertising partners (Monetag)
          </h2>
          <p className="mt-3">
            To keep our guides free to read, we may partner with advertising networks such as
            Monetag after approval. When active, third-party ad networks may use cookies, web
            beacons, or similar standard technologies to serve relevant, non-intrusive
            advertisements and measure basic impression performance according to their own privacy
            policies. You are never required to click any advertisement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            5. External links
          </h2>
          <p className="mt-3">
            Our articles may link to external websites, app stores, or official documentation. We do
            not control the content or privacy practices of external services and encourage you to
            review their policies before sharing personal or financial information.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            6. Contact regarding privacy
          </h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, contact us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-blue-700 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
