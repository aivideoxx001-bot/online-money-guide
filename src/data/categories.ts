import type { Author, Category } from '@/src/types/content';

export const AUTHORS: Author[] = [
  {
    id: 'editorial-team',
    name: 'Editorial Research Desk',
    role: 'Online Money Guide',
    bio: 'Our editorial team reviews digital work methods, mobile earning tools, and platform policies with a focus on realistic expectations and reader safety.',
  },
  {
    id: 'chinedu-okafor',
    name: 'Chinedu Okafor',
    role: 'Senior Editor, Digital Work',
    bio: 'Covers remote freelancing, cross-border payment setups, and practical mobile-first earning strategies across Africa and international markets.',
  },
  {
    id: 'hannah-boateng',
    name: 'Hannah Boateng',
    role: 'Contributing Writer, Creators & Web3',
    bio: 'Writes beginner-friendly explainers on Telegram channels, content monetization, and cryptocurrency security fundamentals.',
  },
];

export const CATEGORIES: Category[] = [
  {
    slug: 'make-money-online',
    name: 'Make Money Online',
    shortName: 'Make Money',
    path: '/make-money-online',
    description:
      'Skill-based remote work, freelancing fundamentals, and realistic ways to build online income streams without falling for exaggerated promises.',
    seoTitle: 'Make Money Online – Practical Guides | Online Money Guide',
    seoDescription:
      'Explore legitimate, skill-based ways to earn money online, including freelancing, digital services, and beginner-friendly remote work strategies.',
    accent: 'green',
  },
  {
    slug: 'telegram-earning',
    name: 'Telegram Earning',
    shortName: 'Telegram',
    path: '/telegram-earning',
    description:
      'Honest breakdowns of how Telegram channels, bots, communities, and paid subscriptions work—and how to spot misleading schemes.',
    seoTitle: 'Telegram Earning Guides & Tips | Online Money Guide',
    seoDescription:
      'Learn legitimate ways to monetize Telegram channels, affiliate links, and communities while avoiding spammy or unverified earning bots.',
    accent: 'blue',
  },
  {
    slug: 'crypto-airdrops',
    name: 'Crypto & Airdrops',
    shortName: 'Crypto',
    path: '/crypto-airdrops',
    description:
      'Plain-English guides explaining how cryptocurrency airdrops, testnets, wallet security, and risk management actually work.',
    seoTitle: 'Crypto & Airdrops Explained Safely | Online Money Guide',
    seoDescription:
      'Understand cryptocurrency airdrops, eligibility rules, gas fees, and essential wallet safety practices before participating in any Web3 campaign.',
    accent: 'blue',
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile Apps That Pay',
    shortName: 'Mobile Apps',
    path: '/mobile-apps',
    description:
      'Reviews and evaluation checklists for Android-friendly earning apps, micro-task platforms, and mobile work options accessible internationally and in Nigeria.',
    seoTitle: 'Mobile Apps That Pay – Android Guides | Online Money Guide',
    seoDescription:
      'Discover how to evaluate legitimate smartphone earning apps, micro-task platforms, and Android-friendly options available to global and Nigerian users.',
    accent: 'green',
  },
  {
    slug: 'online-business',
    name: 'Online Business',
    shortName: 'Business',
    path: '/online-business',
    description:
      'Low-overhead digital business models, content publishing, digital products, and step-by-step validation frameworks for solo founders.',
    seoTitle: 'Online Business Ideas & Guides | Online Money Guide',
    seoDescription:
      'Explore realistic online business ideas you can start small, including digital templates, niche newsletters, service agencies, and print-on-demand.',
    accent: 'green',
  },
  {
    slug: 'tutorials',
    name: 'Tutorials',
    shortName: 'Tutorials',
    path: '/tutorials',
    description:
      'Step-by-step practical walkthroughs covering digital workflows, online safety checklists, payment readiness, and getting started cleanly.',
    seoTitle: 'Step-by-Step Online Earning Tutorials | Online Money Guide',
    seoDescription:
      'Follow practical step-by-step tutorials to build a reliable online work routine, avoid scams, and organize your digital skills on phone or laptop.',
    accent: 'blue',
  },
];
