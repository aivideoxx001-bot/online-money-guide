import { SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';

export function DisclaimerPage() {
  useSeo({
    title: 'Disclaimer | Online Money Guide',
    description:
      'Important disclaimer for Online Money Guide regarding educational content, no guaranteed income promises, cryptocurrency risks, and third-party platforms.',
    path: '/disclaimer',
    type: 'website',
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-slate-200 pb-8">
        <h1 className="font-display text-3xl font-semibold text-slate-900 sm:text-4xl">
          Disclaimer
        </h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: December 20, 2026</p>
      </header>

      <div className="mt-10 max-w-prose space-y-8 text-base leading-[1.75] text-slate-700">
        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            1. Educational purpose only
          </h2>
          <p className="mt-3">
            All content published on {SITE_NAME} is intended strictly for general informational and
            educational purposes. Nothing on this website constitutes financial, legal, tax, or
            investment advice.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            2. No income guarantees
          </h2>
          <p className="mt-3">
            We do not guarantee that you will earn any specific amount of money—or any money at
            all—by applying information shared in our guides. Online earning outcomes depend on
            individual skill, effort, time commitment, market demand, internet reliability, and
            country-specific platform eligibility.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            3. Cryptocurrency and airdrop risks
          </h2>
          <p className="mt-3">
            Cryptocurrencies, tokens, and airdrop campaigns carry substantial risk, including loss of
            funds through market volatility, network fees, smart-contract bugs, or phishing attacks.
            Never invest money you cannot afford to lose, and never share wallet recovery phrases
            with any person, website, or messaging bot.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            4. Third-party apps and platform changes
          </h2>
          <p className="mt-3">
            Third-party websites, mobile apps, Telegram programs, and freelance marketplaces update
            their terms, payout minimums, fees, and supported countries without notice. Always
            verify current rules directly on the official platform before registering or investing
            time or money.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            5. Advertising transparency
          </h2>
          <p className="mt-3">
            {SITE_NAME} may display advertisements or clearly disclosed referral links to support
            ongoing free publishing. We are not responsible for the claims, products, or policies of
            external advertisers whose creatives appear via third-party ad networks.
          </p>
        </section>
      </div>
    </article>
  );
}
