import { useMemo } from 'react';
import { DEFAULT_SITE_URL, SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';
import { NewsletterSection } from '@/src/components/NewsletterSection';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const jsonLd = useMemo(() => {
    const origin = DEFAULT_SITE_URL.replace(/\/+$/, '');
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `About ${SITE_NAME}`,
        url: `${origin}/about`,
        inLanguage: 'en',
        mainEntity: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${origin}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
        ],
      },
    ];
  }, []);

  useSeo({
    title: 'About Us & Editorial Standards | Online Money Guide',
    description:
      'Learn about Online Money Guide, our editorial standards, and our commitment to honest, practical guides on digital skills and online earning.',
    path: '/about',
    type: 'website',
    jsonLd,
  });

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
            About {SITE_NAME}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            An independent educational publication focused on realistic ways people learn digital
            skills, work online, and build sustainable low-overhead projects.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-prose space-y-10 text-base leading-[1.75] text-slate-700">
          <section>
            <h2 className="font-display text-2xl font-semibold text-slate-900">Why we exist</h2>
            <p className="mt-3">
              Searching for legitimate online earning information often feels exhausting. Far too
              many blogs recycle exaggerated promises, fabricated payment screenshots, or viral
              referral links designed solely to earn quick clicks.
            </p>
            <p className="mt-3">
              {SITE_NAME} takes a quieter, more honest approach. We publish clear guides explaining
              how real digital income models actually operate—including their limitations, regional
              requirements, learning curves, and potential risks—so readers using either a laptop
              or an Android smartphone can make informed decisions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Our editorial principles
            </h2>
            <ul className="mt-4 space-y-3">
              <li className="border-b border-slate-200 pb-3">
                <strong className="font-semibold text-slate-900">No guaranteed income claims.</strong>{' '}
                We never present any platform, app, or cryptocurrency campaign as guaranteed paying
                or effortless income.
              </li>
              <li className="border-b border-slate-200 pb-3">
                <strong className="font-semibold text-slate-900">No fabricated proof.</strong> We
                do not publish fake earnings screenshots, invented testimonials, or inflated user
                statistics.
              </li>
              <li className="border-b border-slate-200 pb-3">
                <strong className="font-semibold text-slate-900">Mobile-first clarity.</strong> Our
                guides are structured to be readable, fast, and practical on everyday Android
                smartphones as well as desktop computers.
              </li>
              <li className="pb-1">
                <strong className="font-semibold text-slate-900">Reader safety first.</strong> We
                actively highlight red flags such as upfront deposit demands, phishing wallets, and
                suspicious APK downloads.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              How this publication is supported
            </h2>
            <p className="mt-3">
              Our articles are free to read. To keep the site running, we may display clearly
              labeled, non-intrusive advertisements (such as through Monetag once approved) and may
              occasionally link to useful tools or resources. Advertising never prevents visitors
              from reading articles, and visitors are never asked or required to click ads.
            </p>
          </section>

          <div className="pt-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Contact our editorial team
            </a>
          </div>
        </div>
      </article>

      <NewsletterSection sourcePath="/about" />
    </>
  );
}
