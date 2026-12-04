import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

interface RecCard {
  id: string;
  title: string;
  author: string;
  level: string;
  levelCls: string;
  qs: number;
  videos: number;
  why: string;
  whyIcon: string;
  whyColor: string;
  thumb: string;
}

const SECTION_1: RecCard[] = [
  {
    id: 'rec-1',
    title: 'React.js & Component Architecture: Production Patterns',
    author: 'CodeCraft Academy',
    level: 'Intermediate',
    levelCls: 'bg-tertiary-container/15 text-tertiary',
    qs: 96,
    videos: 24,
    why: 'Why: Direct next node after JS Fundamentals',
    whyIcon: 'route',
    whyColor: 'text-secondary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCukr6QepG0yGyA_jsW9Ct1CAF9NEFkheUN_AnXuZmbuJJBNHUTjSNFjyWxG4xpvijMWAFrTe2U0bX_EQ8hMGDiPMFseliW3Wo35Tx2zN6KrisWMmrHxhpQ3ODzZisff-40v4w2lykv0b0wh2JC-Xy1oVNwNWEn6XsW5wp0s8Uex4c8Dgwb5t_qFdezXkjU3b_t7RUCiVSB2o8RZiaSfRxEBkpWbI_D8p7kka0IoLQ',
  },
  {
    id: 'rec-2',
    title: 'TypeScript for React Developers: Zero to Strict Mode',
    author: 'TypeSafe Labs',
    level: 'Beginner-Int',
    levelCls: 'bg-primary-container/15 text-primary',
    qs: 94,
    videos: 18,
    why: 'Why: Required for Full-Stack Track Milestone 3',
    whyIcon: 'route',
    whyColor: 'text-secondary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC30NIOtPN-m7huhGQtepI9pdmo6nztdbhb7ccb4ijIF9EP-l1QO8V276Dz2cuQgRKkvifZUTogcitA9DoloFSZwc6N-IAlzJ8leofDFFobvMQsZueeXxzYhr7iKZFu0XEr1bFmC60kHyrV5OoxCwRBecTAHQ1ZLnd0vZieL2F5uWR7O0zKd8XGO9LyF-E0ua-u8myXA3m1AV4hpOrkaR-IvqAfOBshmjpI8TyhU9A',
  },
  {
    id: 'rec-3',
    title: 'Node.js & Express APIs: Auth, Middleware & Validation',
    author: 'Backend Forge',
    level: 'Intermediate',
    levelCls: 'bg-tertiary-container/15 text-tertiary',
    qs: 92,
    videos: 21,
    why: 'Why: Bridges your JS skills to backend services',
    whyIcon: 'route',
    whyColor: 'text-secondary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5OfBV1snVjBxl13K3ysqbLALaFH0VUEpkHafagNxgFHZh9xhcrPDnetOmxfjGiwsw_LxHHtTH4j5DxWQCBw6T8kQOfnlV-EHifKZyEx9llQgBlArs9x10BOnMes6UKidrA2Tekz-_ZwSkw-3fB1wuaXCfv0BJJqb9G8tk31BrZTqZXumzYCfvzzaEp_IjaHC5nzTcGlfJSflAg-UjTTM5GIdnTqZDvKkdFG8MQO0',
  },
];

const SECTION_2: RecCard[] = [
  {
    id: 'rec-4',
    title: 'Modern State Management: Zustand, Context & TanStack Query',
    author: 'Frontend Mastery',
    level: 'Intermediate',
    levelCls: 'bg-tertiary-container/15 text-tertiary',
    qs: 95,
    videos: 14,
    why: 'Why: Deepens React hooks & async state',
    whyIcon: 'history',
    whyColor: 'text-tertiary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBHe-4gZSR_nVTeO-sla65gubbiiFKhRJ-EcidvSxdigCuybxee0RRCmdFnAgMs1Tp4R1EREWOAvKy7JcNOIGPTDAd4YBJgzaMfdthT6C3wSIdKjCBm4wXfOTLonuCiSLr5xEGGxFWsNqpyGZUdl6fNAGF5lNeFJ7C0ACcXBezp-6sgdKZ-MJLMUX77e9PY3ydJthF1XzU__WfsEpP6JUW7BIU1V9oQXL4OAvphgM',
  },
  {
    id: 'rec-5',
    title: 'Next.js 15 App Router: Server Actions & Streaming',
    author: 'Vercel Builders',
    level: 'Intermediate',
    levelCls: 'bg-tertiary-container/15 text-tertiary',
    qs: 97,
    videos: 28,
    why: 'Why: Natural evolution from React SPA',
    whyIcon: 'history',
    whyColor: 'text-tertiary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9cxtxUjoYbeQY4Sc0bYvbwVBF7ZVcXxxkvYxKJfB7bhkUjiU5HO2T_L9UfFmRkN8oEmQYPf5-3P1uppB7QF24Yz72EXdLvl4JmRuQG5FCO_5nm4q1lyUPPN9OYbGrkjg5dhx_q4XnTV9rY_R4UFM2KGGCgGOAVXGuwj3DZ47v220nKPl3TrSmj-0cDwLl7kR_1_KEdJhh_0DCqi2qSgJYstOSIEyPXZac9a1Wehk',
  },
  {
    id: 'rec-6',
    title: 'Testing React Apps with Vitest & React Testing Library',
    author: 'TestDriven Dev',
    level: 'Beginner-Int',
    levelCls: 'bg-primary-container/15 text-primary',
    qs: 91,
    videos: 12,
    why: 'Why: Complements your React component skills',
    whyIcon: 'history',
    whyColor: 'text-tertiary',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDG-ZUz_atVQD0yL0EioXOsUAVp4UbzBloDa7LzO2G6w5xYKYu2_gV-AE1nSFYJJCPzvP3eOytWS6plTeUepf4DQppK5lmiwTy6F8jCCtnOeRc9QSvlPNMZrFuRS-TQ8BwpnNTakit5NkaGAGlGw7aXBtj34ZZllSb-KbPvpgLbOwElJRq83sbJ6ZCaxz0NgceLK95UGuAgBv9FrjLKdmnedF4IZcltVxUzHa6C8rQ',
  },
];

const SECTION_3: RecCard[] = [
  {
    id: 'rec-7',
    title: 'PostgreSQL & Prisma ORM: Schema Design to Production',
    author: 'DataLayer Pro',
    level: 'Intermediate',
    levelCls: 'bg-tertiary-container/15 text-tertiary',
    qs: 96,
    videos: 19,
    why: 'Why: #1 trending backend skill in Full Stack',
    whyIcon: 'trending_up',
    whyColor: 'text-status-warning',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBmnaIcGUY49gf-ouUoNfA_IUcmzya9F_vRHWv7ndbK2hPhDfwWxYArE6DXdZKpyazH2OPQYP198y3QAlLJZfQhCsaRKzg_1j8vt8714-0kt-FHzvgSqBs5i0vTdENplAiI4tglaCm-wvaNZfX11VWyw_cYR7kYVSGk7Wpgj5Y9jzU_XRqYCsY4IMneQaq74akC8SufJ-PELugPCdvtL-Do-g8iu6KbHtsVXm-yY0',
  },
  {
    id: 'rec-8',
    title: 'Docker & Compose for Full-Stack Developers',
    author: 'CloudNative Ops',
    level: 'Beginner-Int',
    levelCls: 'bg-primary-container/15 text-primary',
    qs: 93,
    videos: 16,
    why: 'Why: High completion rate among peers',
    whyIcon: 'trending_up',
    whyColor: 'text-status-warning',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8FuUo_1hG2LE2iEROUXRjVHhG1sRmeUSKJAvuAInovogQflgrfgbZws2u808BpTRSwSTBu_A_68GdEZHLikpfFC2nhGYcL0UGpKL9v-qAwOhmxCdonvzQxxGfW6jHqTIJ89TWTKs_1lM3e5_8mNyGGM4OLU5XwN1cKMiN7jcAtKGXglrE2FWSQD-ctxkU1LdRJx00ZZUtM9rgb4NEHXjvVThR8XzgssB8_hSzQJw',
  },
  {
    id: 'rec-9',
    title: 'Tailwind CSS & Design Systems for Engineers',
    author: 'PixelCraft Studio',
    level: 'Beginner-Int',
    levelCls: 'bg-primary-container/15 text-primary',
    qs: 94,
    videos: 15,
    why: 'Why: 4.9★ rated UI engineering course',
    whyIcon: 'trending_up',
    whyColor: 'text-status-warning',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC08x6amgWTjc1nI715UF07oJpFNtvcxS6QM7s-GsSwlUPYzRmsU4ULaNW9HH2dV3cwEqD2puyXKp5Vyoh1A5anx081CI5Q0KiNOH2FJPUHPW1wzLl5ci3s9Bhr_jNvaMR-3WJybc0naghOnTitE3RTLcb4qndjUNN3rH5qWWJ1rJa1BlTXR4713u2oiL1P9AbHbn4cJeme-jdCVpYjzpIGSq4Ncl9KKcuwqIKPHoM',
  },
];

export const RecommendationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useLMS();

  const renderGrid = (items: RecCard[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg">
      {items.map((item) => {
        const bookmarked = isBookmarked(item.id);
        return (
          <article
            key={item.id}
            className="group flex flex-col rounded-2xl bg-bg-surface border border-border-subtle overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
              <SafeImage
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                src={item.thumb}
                alt={item.title}
                fallbackLabel={item.author}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/15 to-transparent dark:from-bg-app/90 dark:via-bg-app/20" />
              <button
                type="button"
                aria-label="Bookmark playlist"
                onClick={() => toggleBookmark(item.id, item.title)}
                className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 dark:bg-bg-app/80 backdrop-blur-md flex items-center justify-center transition-colors shadow-sm ${
                  bookmarked ? 'text-secondary' : 'text-text-secondary hover:text-secondary'
                }`}
              >
                <MaterialIcon name="bookmark" filled={bookmarked} className="text-[20px]" />
              </button>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-bg-app/85 backdrop-blur-md font-label-caps text-label-caps text-status-success shadow-sm">
                  <MaterialIcon name="verified" filled className="text-[13px]" />
                  {item.qs}/100 Quality
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/95 dark:bg-bg-app/85 backdrop-blur-md font-label-meta text-label-meta text-text-primary shadow-sm">
                  {item.videos} Videos
                </span>
              </div>
            </div>

            <div className="flex-1 p-space-lg flex flex-col justify-between space-y-space-md">
              <div className="space-y-space-sm">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label-caps text-label-caps ${item.levelCls}`}
                  >
                    {item.level}
                  </span>
                  <span className="font-label-meta text-label-meta text-text-muted truncate">
                    {item.author}
                  </span>
                </div>
                <h3 className="font-title-card text-title-card text-text-primary line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-elevated font-label-meta text-label-meta max-w-full ${item.whyColor}`}
                >
                  <MaterialIcon name={item.whyIcon} className="text-[15px] flex-shrink-0" />
                  <span className="truncate">{item.why}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                <MaterialIcon name="play_circle" filled className="text-[18px]" />
                <span>Start Learning</span>
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="w-full max-w-[1440px] mx-auto px-space-lg py-space-xl space-y-14">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-bg-surface border border-border-subtle p-space-xl shadow-sm">
        <div className="hidden dark:block pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary-container/15 blur-[100px]" />
        <div className="hidden dark:block pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-tertiary-container/10 blur-[100px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-8 space-y-space-md">
            <div className="flex flex-wrap items-center gap-space-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 text-secondary font-label-caps text-label-caps uppercase">
                <MaterialIcon name="auto_awesome" filled className="text-[14px]" />
                Next Best Step
              </span>
              <span className="font-label-meta text-label-meta text-text-muted">
                Full Stack Web Development • Beginner-Intermediate
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-text-primary leading-tight">
              You completed <span className="text-secondary">JavaScript Fundamentals</span> — your
              next recommended step is{' '}
              <span className="text-primary">React.js &amp; Component Architecture</span>
            </h1>
            <p className="font-body-default text-body-default text-text-secondary max-w-2xl">
              Based on your 94% mastery in async patterns and DOM manipulation, transitioning into
              declarative UI state and component lifecycles will unlock 3 downstream Full-Stack
              milestones.
            </p>
            <div className="pt-space-xs flex flex-wrap items-center gap-space-md">
              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-title-card text-title-card shadow-md hover:brightness-110 active:translate-y-px transition-all"
              >
                <MaterialIcon name="play_arrow" filled className="text-[20px]" />
                <span>Start Recommended Path</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/my-roadmaps')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bg-elevated text-text-primary font-body-compact text-body-compact hover:bg-bg-hover transition-colors"
              >
                <MaterialIcon name="account_tree" className="text-[18px] text-text-secondary" />
                <span>View Roadmap Fit</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-bg-elevated/90 p-space-lg space-y-space-md shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-text-muted uppercase">
                Track Readiness
              </span>
              <span className="font-label-meta text-label-meta text-status-success font-semibold">
                +18% Velocity
              </span>
            </div>
            <div className="flex items-center gap-space-md">
              <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container-highest"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="text-secondary"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="88, 100"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
                <span className="absolute font-stat-metric text-headline-sm text-text-primary">
                  88%
                </span>
              </div>
              <div className="min-w-0 space-y-1">
                <div className="font-title-card text-title-card text-text-primary truncate">
                  Frontend Core
                </div>
                <div className="font-label-meta text-label-meta text-text-secondary">
                  14 / 16 prerequisites met
                </div>
                <div className="font-label-meta text-label-meta text-secondary">
                  Est. 6.5 hrs to complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 */}
      <section className="space-y-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
          <div className="space-y-1">
            <span className="font-label-caps text-label-caps text-secondary uppercase">
              01 / Active Curriculum
            </span>
            <h2 className="font-headline-md text-headline-md text-text-primary">
              Based on Your Active Roadmap
            </h2>
          </div>
          <Link
            to="/my-roadmaps"
            className="inline-flex items-center gap-1 font-label-meta text-label-meta text-primary hover:text-secondary transition-colors"
          >
            <span>Explore Full Stack Roadmap</span>
            <MaterialIcon name="arrow_forward" className="text-[16px]" />
          </Link>
        </div>
        {renderGrid(SECTION_1)}
      </section>

      {/* Section 2 */}
      <section className="space-y-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
          <div className="space-y-1">
            <span className="font-label-caps text-label-caps text-tertiary uppercase">
              02 / Watch History Match
            </span>
            <h2 className="font-headline-md text-headline-md text-text-primary">
              Because You Watched Complete React JS Mastery
            </h2>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted">Updated 2h ago</span>
        </div>
        {renderGrid(SECTION_2)}
      </section>

      {/* Section 3 */}
      <section className="space-y-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
          <div className="space-y-1">
            <span className="font-label-caps text-label-caps text-status-warning uppercase">
              03 / Community Pulse
            </span>
            <h2 className="font-headline-md text-headline-md text-text-primary">
              Trending in Full Stack
            </h2>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted">Top rated this week</span>
        </div>
        {renderGrid(SECTION_3)}
      </section>
    </div>
  );
};
