import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AutoResizeTextarea, MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

const FAQS = [
  {
    q: 'How are playlist quality scores calculated?',
    a: 'Playlist quality scores combine completion-rate telemetry from verified learners, curriculum recency, audio/video clarity benchmarks, and peer upvotes. Playlists with outdated APIs or broken chapters are automatically down-ranked.',
    keywords: 'playlist quality scores calculated algorithm rating',
  },
  {
    q: 'Does BYTEPATH host YouTube videos?',
    a: 'No. BYTEPATH streams directly through the official YouTube IFrame Player API so creators retain 100% of their views, ad revenue, and engagement metrics. We layer our structured roadmaps, progress sync, and Markdown notes on top.',
    keywords: 'host youtube videos streaming embed privacy',
  },
  {
    q: 'How do I resume from my exact timestamp?',
    a: 'Your playback position is saved automatically every 5 seconds to your BYTEPATH profile. Simply click "Resume" from Overview or My Learning, and the player will seek directly to your last recorded second.',
    keywords: 'resume exact timestamp sync playback progress',
  },
  {
    q: 'Can I export my timestamped Markdown notes?',
    a: 'Yes. Open any course in My Notes and click the Export icon in the top-right toolbar to download a clean .md file complete with clickable YouTube timestamp links and syntax-highlighted code blocks.',
    keywords: 'export markdown notes github obsidian backup',
  },
  {
    q: 'How does the daily learning goal ring work?',
    a: 'The header progress ring tracks active video watch time and note-taking sessions against your daily target (default 60 min). You can adjust your daily target anytime under Settings > Learning Preferences.',
    keywords: 'daily learning goal ring streak minutes',
  },
];

const SHORTCUTS = [
  { keys: ['Cmd', 'K'], sep: '+', action: 'Quick Search', context: 'Global', ctxCls: 'text-secondary', keywords: 'cmd k search global' },
  { keys: ['Space'], action: 'Play / Pause', context: 'Player', ctxCls: 'text-primary', keywords: 'space play pause video' },
  { keys: ['J', 'L'], sep: '/', action: 'Seek -10s / +10s', context: 'Player', ctxCls: 'text-primary', keywords: 'j l seek backward forward 10s' },
  { keys: ['N'], action: 'New Timestamped Note', context: 'Workspace', ctxCls: 'text-tertiary', keywords: 'n add timestamped note' },
  { keys: ['F'], action: 'Toggle Fullscreen', context: 'Player', ctxCls: 'text-primary', keywords: 'f fullscreen player' },
];

export const HelpSupportPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useLMS();

  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('bug');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const q = query.trim().toLowerCase();
  const filteredFaqs = FAQS.filter(
    (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q) || f.keywords.includes(q)
  );
  const filteredShortcuts = SHORTCUTS.filter(
    (s) => !q || s.action.toLowerCase().includes(q) || s.keywords.includes(q)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSubject('');
    setMessage('');
    showToast('Support ticket #BP-4092 submitted', 'success');
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-space-lg py-space-xl flex flex-col gap-space-xl">
      {/* Header & Search Hero */}
      <section className="relative overflow-hidden rounded-xl bg-bg-surface border border-border-subtle p-space-xl shadow-sm">
        <div className="hidden dark:block absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
        <div className="hidden dark:block absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-tertiary-container/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
          <div className="flex flex-col gap-space-sm max-w-2xl">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-caps text-label-caps uppercase text-secondary tracking-wider">
                Documentation &amp; Diagnostics
              </span>
              <span className="text-text-muted font-label-meta text-label-meta">/</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-bg-elevated font-label-caps text-label-caps text-status-success">
                <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
                All Systems Operational
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
              Help &amp; Support
            </h1>
            <p className="font-body-default text-body-default text-text-secondary">
              Master BYTEPATH's developer-first learning workflows, keyboard shortcuts, and YouTube
              sync engine.
            </p>
          </div>

          <div className="w-full lg:w-[440px] flex-shrink-0">
            <div className="relative flex items-center">
              <MaterialIcon
                name="search"
                className="absolute left-space-md text-text-muted pointer-events-none text-[20px]"
              />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, shortcuts, and FAQs..."
                className="w-full h-12 pl-11 pr-16 bg-bg-sidebar rounded-xl text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none focus:bg-bg-app shadow-sm transition-colors"
              />
              <div className="absolute right-space-sm pointer-events-none flex items-center">
                <kbd className="px-2 py-1 rounded-lg font-label-caps text-label-caps text-text-muted bg-bg-elevated">
                  /
                </kbd>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Start Guides */}
      <section className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-caps text-label-caps text-text-muted">01</span>
            <h2 className="font-headline-sm text-headline-sm text-text-primary">Quick-Start Guides</h2>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted">3 Core Workflows</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {[
            {
              icon: 'account_tree',
              iconWrap: 'bg-primary-container/15 text-primary',
              tag: 'Curriculum',
              tagColor: 'text-primary',
              title: 'Smart Roadmaps Guide',
              desc: 'Learn how to fork community skill trees, set milestone deadlines, and track prerequisite dependencies across stacks.',
              time: '4 min read',
              route: '/my-roadmaps',
            },
            {
              icon: 'sync',
              iconWrap: 'bg-secondary/15 text-secondary',
              tag: 'Telemetry',
              tagColor: 'text-secondary',
              title: 'YouTube Progress Sync',
              desc: 'Understand real-time playback heartbeats, cross-device timestamping, and automatic playlist completion thresholds.',
              time: '3 min read',
              route: '/my-learning',
            },
            {
              icon: 'edit_note',
              iconWrap: 'bg-tertiary-container/15 text-tertiary',
              tag: 'Workspace',
              tagColor: 'text-tertiary',
              title: 'Timestamped Notes & Shortcuts',
              desc: 'Capture Markdown code snippets pinned to exact video seconds and navigate the player without touching your mouse.',
              time: '5 min read',
              route: '/my-notes',
            },
          ].map((g) => (
            <article
              key={g.title}
              onClick={() => navigate(g.route)}
              className="group bg-bg-surface border border-border-subtle hover:bg-bg-elevated rounded-xl p-space-lg shadow-sm transition-all duration-200 flex flex-col justify-between gap-space-lg cursor-pointer"
            >
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${g.iconWrap}`}>
                    <MaterialIcon name={g.icon} className="text-[24px]" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full bg-bg-elevated group-hover:bg-surface-container-high font-label-caps text-label-caps transition-colors ${g.tagColor}`}
                  >
                    {g.tag}
                  </span>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-title-card text-title-card text-text-primary transition-colors">
                    {g.title}
                  </h3>
                  <p className="font-body-compact text-body-compact text-text-secondary line-clamp-2">
                    {g.desc}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-meta text-label-meta text-text-muted">{g.time}</span>
                <span
                  className={`inline-flex items-center gap-1 font-label-meta text-label-meta group-hover:translate-x-1 transition-transform ${g.tagColor}`}
                >
                  Read guide
                  <MaterialIcon name="arrow_forward" className="text-[16px]" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Two-Column FAQ + Shortcuts | Support Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-space-xl">
          {/* FAQ Accordion */}
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-caps text-label-caps text-text-muted">02</span>
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Frequently Asked Questions
                </h2>
              </div>
              <span className="font-label-meta text-label-meta text-text-muted">
                {filteredFaqs.length} article{filteredFaqs.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="flex flex-col gap-space-sm">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-bg-surface border border-border-subtle rounded-xl shadow-sm overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-space-lg py-space-md flex items-center justify-between gap-space-md text-left hover:bg-bg-elevated transition-colors"
                    >
                      <span className="font-title-card text-title-card text-text-primary">{faq.q}</span>
                      <MaterialIcon
                        name="expand_more"
                        className={`text-text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-space-lg pb-space-md">
                        <p className="font-body-compact text-body-compact text-text-secondary leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-caps text-label-caps text-text-muted">03</span>
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Keyboard Shortcuts
                </h2>
              </div>
              <span className="font-label-meta text-label-meta text-text-muted">Global &amp; Player</span>
            </div>

            <div className="bg-bg-surface border border-border-subtle rounded-xl shadow-sm overflow-hidden">
              <div className="grid grid-cols-12 px-space-lg py-space-sm bg-bg-elevated">
                <span className="col-span-4 font-label-caps text-label-caps text-text-muted uppercase">
                  Shortcut
                </span>
                <span className="col-span-5 font-label-caps text-label-caps text-text-muted uppercase">
                  Action
                </span>
                <span className="col-span-3 font-label-caps text-label-caps text-text-muted uppercase text-right">
                  Context
                </span>
              </div>
              <div className="flex flex-col">
                {filteredShortcuts.map((s, idx) => (
                  <div
                    key={s.action}
                    className={`grid grid-cols-12 items-center px-space-lg py-space-md hover:bg-bg-hover/50 transition-colors border-t border-border-subtle ${
                      idx % 2 === 1 ? 'bg-bg-surface dark:bg-[#1F1F1F]' : 'bg-bg-surface'
                    }`}
                  >
                    <div className="col-span-4 flex items-center gap-1.5">
                      {s.keys.map((k, ki) => (
                        <React.Fragment key={k}>
                          {ki > 0 && s.sep && (
                            <span className="text-text-muted font-label-meta text-label-meta">
                              {s.sep}
                            </span>
                          )}
                          <kbd className="px-2.5 py-1 rounded-lg bg-surface-container-high font-label-caps text-label-caps text-text-primary shadow-sm">
                            {k}
                          </kbd>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="col-span-5 font-body-compact text-body-compact text-text-primary">
                      {s.action}
                    </span>
                    <span
                      className={`col-span-3 font-label-meta text-label-meta text-right ${s.ctxCls}`}
                    >
                      {s.context}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Support Form */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-caps text-label-caps text-text-muted">04</span>
            <h2 className="font-headline-sm text-headline-sm text-text-primary">
              Contact Support / Report an Issue
            </h2>
          </div>

          <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
            <div className="flex items-start gap-space-md p-space-md rounded-xl bg-bg-elevated">
              <MaterialIcon name="support_agent" className="text-secondary text-[22px] mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-title-card text-body-compact text-text-primary">
                  Direct Engineering Support
                </span>
                <span className="font-label-meta text-label-meta text-text-secondary">
                  Typical response time: under 4 hours on weekdays.
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-meta text-label-meta text-text-secondary">Subject</label>
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., YouTube timestamp not syncing on Firefox"
                  className="w-full h-11 px-space-md bg-bg-sidebar rounded-lg text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none focus:bg-bg-app transition-colors"
                />
              </div>

              <div className="flex flex-col gap-space-xs">
                <label className="font-label-meta text-label-meta text-text-secondary">Category</label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-space-md pr-10 bg-bg-sidebar rounded-lg text-text-primary font-body-compact text-body-compact appearance-none focus:outline-none focus:bg-bg-app transition-colors cursor-pointer"
                  >
                    <option value="bug">Bug Report</option>
                    <option value="sync">YouTube Sync Issue</option>
                    <option value="feature">Feature Request</option>
                    <option value="roadmap">Roadmap &amp; Curriculum</option>
                    <option value="account">Account &amp; Preferences</option>
                  </select>
                  <MaterialIcon
                    name="expand_more"
                    className="absolute right-space-sm top-1/2 -translate-y-1/2 text-text-muted pointer-events-none text-[20px]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-space-xs">
                <label className="font-label-meta text-label-meta text-text-secondary">Message</label>
                <AutoResizeTextarea
                  required
                  minRows={5}
                  maxHeight={420}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what happened, steps to reproduce, or your feature idea..."
                  className="text-sm"
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-space-sm p-space-md rounded-xl bg-status-success/15 text-status-success font-body-compact text-body-compact">
                  <MaterialIcon name="check_circle" className="text-[20px]" />
                  <span>Ticket #BP-4092 submitted! We've sent a confirmation to your email.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-title-card text-body-compact shadow-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-space-sm cursor-pointer"
              >
                <MaterialIcon name="send" className="text-[18px]" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
