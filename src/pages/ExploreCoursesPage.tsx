import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { COURSE_TOP_10_PLAYLISTS } from '../data/lmsData';

export const ExploreCoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    isBookmarked,
    toggleBookmark,
    compareItems,
    toggleCompareItem,
    clearCompare,
    setCompareModalOpen,
    showToast,
  } = useLMS();

  const [activeTab, setActiveTab] = useState<'overview' | 'top10' | 'all' | 'progress' | 'notes'>('top10');
  const [difficulty, setDifficulty] = useState('All');
  const [duration, setDuration] = useState('All');
  const [tagFilter, setTagFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Top Quality Score');
  const [showAll10, setShowAll10] = useState(false);

  const filteredPlaylists = useMemo(() => {
    let list = [...COURSE_TOP_10_PLAYLISTS];
    if (!showAll10 && activeTab === 'top10') {
      list = list.slice(0, 6);
    }

    list = list.filter((p) => {
      const matchDiff = difficulty === 'All' || p.difficulty === difficulty;
      let matchDur = true;
      if (duration === 'short') matchDur = p.hours < 10;
      else if (duration === 'medium') matchDur = p.hours >= 10 && p.hours <= 30;
      else if (duration === 'long') matchDur = p.hours > 30;

      let matchTag = true;
      if (tagFilter === "Editor's Choice") matchTag = p.badge?.label.includes("Editor's Choice") ?? false;
      else if (tagFilter === 'Best for Beginners') matchTag = p.difficulty === 'Beginner';
      else if (tagFilter === 'Project-Based') matchTag = p.badge?.label.includes('Project') ?? false;

      return matchDiff && matchDur && matchTag;
    });

    if (sortBy === 'Duration (High to Low)') {
      list.sort((a, b) => b.hours - a.hours);
    } else if (sortBy === 'Duration (Low to High)') {
      list.sort((a, b) => a.hours - b.hours);
    } else if (sortBy === 'Newest Release') {
      list.sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0));
    } else {
      list.sort((a, b) => b.qualityScore - a.qualityScore);
    }
    return list;
  }, [activeTab, difficulty, duration, tagFilter, sortBy, showAll10]);

  return (
    <div className="flex flex-col w-full">
      {/* Ambient Hero Backdrop Section */}
      <section className="relative w-full overflow-hidden bg-bg-app px-gutter-mobile md:px-margin pt-space-lg pb-space-xl">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary-container/10 blur-[130px]" />
        <div className="pointer-events-none absolute top-10 right-10 h-80 w-80 rounded-full bg-tertiary-container/10 blur-[120px]" />

        <div className="relative max-w-[1440px] mx-auto flex flex-col gap-space-lg">
          <div className="flex flex-wrap items-center gap-space-sm text-text-muted">
            <span className="font-label-meta text-label-meta text-text-secondary flex items-center gap-1">
              <MaterialIcon name="school" className="text-[16px]" />
              <span>Explore Curriculum</span>
            </span>
            <MaterialIcon name="chevron_right" className="text-[14px]" />
            <span className="font-label-meta text-label-meta text-text-secondary">
              Engineering Tracks
            </span>
            <MaterialIcon name="chevron_right" className="text-[14px]" />
            <span className="font-label-caps text-label-caps px-2 py-0.5 rounded-full bg-bg-elevated text-secondary font-semibold">
              TRACK ID: FS-2025
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/15 text-primary font-label-caps text-label-caps">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  VERIFIED CURRICULUM
                </span>
                <span className="px-2.5 py-1 rounded-full bg-bg-elevated text-text-muted font-label-caps text-label-caps">
                  UPDATED JAN 2025
                </span>
              </div>
              <h1 className="font-headline-hero text-headline-hero text-text-primary tracking-tight">
                Full Stack Web Development
              </h1>
              <p className="font-body-default text-body-default text-text-secondary max-w-3xl leading-relaxed">
                Master modern frontend and scalable backend architecture with industry-vetted YouTube
                curriculum. Structured learning pathways vetted across real software engineering
                benchmarks.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-label-caps text-label-caps text-text-muted uppercase tracking-wider mr-1">
                  Stack:
                </span>
                {['React.js', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'].map((tag, i) => (
                  <React.Fragment key={tag}>
                    {i > 0 && <span className="text-text-muted text-label-meta">•</span>}
                    <span className="px-2.5 py-1 rounded bg-bg-surface text-secondary text-label-meta font-label-meta font-medium">
                      {tag}
                    </span>
                  </React.Fragment>
                ))}
                <span className="text-text-muted text-label-meta">•</span>
                <span className="px-2.5 py-1 rounded bg-bg-surface text-primary text-label-meta font-label-meta font-medium">
                  Next.js
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <button
                  type="button"
                  onClick={() => {
                    showToast('Enrolled in Full Stack Web Development', 'success');
                    navigate('/my-learning');
                  }}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary-container to-accent-blue-end text-text-primary font-headline-sm text-title-card font-semibold shadow-lg shadow-primary-container/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
                >
                  <MaterialIcon name="play_circle" className="text-[20px]" />
                  <span>Enroll &amp; Start Course</span>
                </button>
                <a
                  href="#top-playlists-deck"
                  className="px-5 py-3 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary font-title-card text-title-card font-medium transition-all flex items-center gap-2"
                >
                  <span>Explore Top 10</span>
                  <MaterialIcon name="arrow_downward" className="text-[18px] text-text-muted" />
                </a>
                <button
                  type="button"
                  onClick={() => showToast('Course link copied to clipboard', 'info')}
                  className="p-3 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-all"
                  title="Share Course"
                >
                  <MaterialIcon name="share" className="text-[20px]" />
                </button>
              </div>
            </div>

            {/* Right Telemetry Overview */}
            <div className="lg:col-span-4 w-full">
              <div className="p-space-lg rounded-xl bg-bg-surface shadow-xl flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-label-caps text-text-muted uppercase tracking-wider">
                    Telemetry Overview
                  </span>
                  <span className="flex items-center gap-1 font-label-meta text-label-meta text-status-success font-medium">
                    <MaterialIcon name="verified" className="text-[16px]" />
                    Quality Audited
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-space-sm">
                  <div className="p-space-sm rounded-lg bg-bg-elevated flex flex-col">
                    <span className="font-stat-metric text-stat-metric text-text-primary">10</span>
                    <span className="font-label-meta text-label-meta text-text-muted">
                      Curated Playlists
                    </span>
                  </div>
                  <div className="p-space-sm rounded-lg bg-bg-elevated flex flex-col">
                    <span className="font-stat-metric text-stat-metric text-secondary">180+</span>
                    <span className="font-label-meta text-label-meta text-text-muted">
                      Hours of Content
                    </span>
                  </div>
                  <div className="p-space-sm rounded-lg bg-bg-elevated flex flex-col">
                    <span className="font-stat-metric text-stat-metric text-text-primary">L1–L4</span>
                    <span className="font-label-meta text-label-meta text-text-muted">
                      Beginner to Adv.
                    </span>
                  </div>
                  <div className="p-space-sm rounded-lg bg-bg-elevated flex flex-col">
                    <span className="font-stat-metric text-stat-metric text-tertiary">94.2</span>
                    <span className="font-label-meta text-label-meta text-text-muted">
                      Avg Quality Score
                    </span>
                  </div>
                </div>

                <div className="p-space-sm rounded-lg bg-bg-app flex items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-sm">
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-bg-elevated"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="text-secondary"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeDasharray="38, 100"
                          strokeLinecap="round"
                          strokeWidth="4"
                        />
                      </svg>
                      <span className="font-label-caps text-[9px] text-text-primary absolute font-bold">
                        38%
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-meta text-label-meta text-text-primary font-medium">
                        {user.name}
                      </span>
                      <span className="font-label-caps text-label-caps text-text-muted">
                        7/19 modules verified
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded bg-bg-elevated text-secondary font-label-caps text-label-caps">
                    In Progress
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Course Navigation Tabs Strip */}
      <div className="sticky top-[72px] z-30 w-full bg-bg-sidebar/95 backdrop-blur-md px-gutter-mobile md:px-margin shadow-md">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between overflow-x-auto no-scrollbar py-1">
          <nav className="flex items-center gap-space-sm min-w-max">
            {[
              { id: 'overview', label: 'Overview', icon: 'info' },
              { id: 'top10', label: 'Top 10 Playlists', icon: 'workspace_premium', badge: '10' },
              { id: 'all', label: 'All Playlists', icon: 'video_library', sub: '(34)' },
              { id: 'progress', label: 'My Progress', icon: 'insights', pct: '38%' },
              { id: 'notes', label: 'Course Notes', icon: 'sticky_note_2' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id === 'notes') {
                      navigate('/my-notes');
                    } else if (tab.id === 'all') {
                      setShowAll10(true);
                      setActiveTab('top10');
                    } else {
                      setActiveTab(tab.id as typeof activeTab);
                    }
                  }}
                  className={`relative px-4 py-3 rounded-lg font-title-card text-body-compact transition-colors flex items-center gap-2 ${
                    isActive
                      ? 'bg-bg-hover text-text-primary font-semibold shadow-inner'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                  }`}
                >
                  <MaterialIcon
                    name={tab.icon}
                    className={`text-[18px] ${isActive ? 'text-secondary' : ''}`}
                  />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-secondary-container/20 text-secondary font-mono">
                      {tab.badge}
                    </span>
                  )}
                  {tab.sub && (
                    <span className="text-text-muted font-label-meta text-label-meta">{tab.sub}</span>
                  )}
                  {tab.pct && (
                    <span className="px-1.5 py-0.5 bg-secondary/10 text-secondary text-[11px] rounded font-semibold">
                      {tab.pct}
                    </span>
                  )}
                  {isActive && (
                    <div className="absolute bottom-0 left-2 right-2 h-[3px] rounded-full bg-secondary shadow-[0_0_10px_#5de6ff]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-space-sm pl-space-md">
            <span className="font-label-meta text-label-meta text-text-muted">Rubric V3.4 Active</span>
            <span className="w-2 h-2 rounded-full bg-status-success" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        id="top-playlists-deck"
        className="w-full px-gutter-mobile md:px-margin py-space-xl max-w-[1440px] mx-auto flex flex-col gap-space-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-1 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-tertiary-container/20 text-tertiary font-label-caps text-label-caps font-semibold">
                FLAGSHIP RANKINGS
              </span>
              <span className="font-label-meta text-label-meta text-text-muted">Updated 3 days ago</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
              Top Curated Playlists
            </h2>
            <p className="font-body-compact text-body-compact text-text-secondary leading-relaxed">
              Editorial quality scores evaluated against 6 learning rubrics (topic coverage, teaching
              clarity, freshness, structure, projects, and organization). Zero fabricated ratings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-bg-surface p-2 rounded-lg">
            <span className="font-label-caps text-[10px] text-text-muted px-2 uppercase">Rubrics:</span>
            {['Coverage', 'Clarity', 'Freshness', 'Structure', 'Projects'].map((r) => (
              <span
                key={r}
                className="px-2 py-0.5 rounded bg-bg-elevated font-label-caps text-[10px] text-text-secondary"
              >
                {r}
              </span>
            ))}
          </div>
        </div>

        {/* Filter & Sort Bar */}
        <div className="p-space-md rounded-xl bg-bg-surface shadow-md flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm">
            <div className="relative">
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="appearance-none bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact pl-3 pr-8 py-2 rounded-lg focus:outline-none cursor-pointer"
              >
                <option value="All">Difficulty: All</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-text-muted absolute right-2 top-2.5 pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="appearance-none bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact pl-3 pr-8 py-2 rounded-lg focus:outline-none cursor-pointer"
              >
                <option value="All">Duration: All</option>
                <option value="short">&lt; 10 hrs</option>
                <option value="medium">10 - 30 hrs</option>
                <option value="long">30+ hrs</option>
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-text-muted absolute right-2 top-2.5 pointer-events-none"
              />
            </div>

            <div className="hidden sm:block h-6 w-px bg-bg-elevated" />

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['All', "Editor's Choice", 'Best for Beginners', 'Project-Based'].map((tag) => {
                const active = tagFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setTagFilter(tag)}
                    className={`px-3 py-1.5 rounded-full text-label-meta font-label-meta transition-colors whitespace-nowrap flex items-center gap-1 ${
                      active
                        ? 'bg-tertiary-container/20 text-tertiary font-medium'
                        : 'bg-bg-elevated hover:bg-bg-hover text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tag === "Editor's Choice" && (
                      <MaterialIcon name="auto_awesome" className="text-[14px]" />
                    )}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-space-sm justify-end">
            <span className="font-label-meta text-label-meta text-text-muted whitespace-nowrap">
              Sort by:
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact pl-3 pr-8 py-2 rounded-lg focus:outline-none cursor-pointer"
              >
                <option>Top Quality Score</option>
                <option>Newest Release</option>
                <option>Duration (High to Low)</option>
                <option>Duration (Low to High)</option>
              </select>
              <MaterialIcon
                name="sort"
                className="text-[18px] text-text-muted absolute right-2 top-2.5 pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Ranked Playlists Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {filteredPlaylists.map((playlist) => {
            const bookmarked = isBookmarked(playlist.id);
            const compared = compareItems.some((c) => c.id === playlist.id);
            const isHero = playlist.rank === 1;

            return (
              <article
                key={playlist.id}
                className="relative group rounded-xl bg-bg-surface overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between hover:translate-y-[-2px]"
              >
                {isHero && (
                  <>
                    <div className="absolute inset-0 pointer-events-none rounded-xl shadow-[inset_0_0_20px_rgba(93,230,255,0.15)]" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-tertiary z-10" />
                  </>
                )}

                <div>
                  <div className="relative w-full aspect-video bg-surface-container-lowest overflow-hidden">
                    <SafeImage
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={playlist.thumbnail}
                      alt={playlist.title}
                      fallbackLabel={playlist.instructor}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-black/40" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`flex items-center justify-center w-7 h-7 rounded-lg bg-bg-app/90 backdrop-blur-md font-headline-sm font-bold text-[14px] ${
                          isHero ? 'text-secondary' : 'text-text-primary'
                        }`}
                      >
                        #{playlist.rank}
                      </span>
                      {playlist.badge && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full backdrop-blur-md font-label-caps text-label-caps flex items-center gap-1 font-semibold ${
                            playlist.badge.variant === 'tertiary'
                              ? 'bg-tertiary-container/80 text-text-primary'
                              : playlist.badge.variant === 'secondary'
                              ? 'bg-secondary-container/20 text-secondary'
                              : 'bg-primary-container/20 text-primary'
                          }`}
                        >
                          {playlist.badge.icon && (
                            <MaterialIcon name={playlist.badge.icon} className="text-[12px]" />
                          )}
                          <span>{playlist.badge.label}</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-bg-app/90 backdrop-blur-md shadow-lg">
                      <div className="relative w-6 h-6 flex items-center justify-center">
                        <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-bg-elevated"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="text-secondary"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeDasharray={`${playlist.qualityScore}, 100`}
                            strokeLinecap="round"
                            strokeWidth="4"
                          />
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-stat-metric text-[15px] font-bold text-text-primary leading-none">
                          {playlist.qualityScore}
                        </span>
                        <span className="font-label-caps text-[9px] text-text-muted leading-none">
                          /100
                        </span>
                      </div>
                    </div>

                    <label className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-md bg-bg-app/80 backdrop-blur-md cursor-pointer hover:bg-bg-app transition-colors">
                      <input
                        type="checkbox"
                        checked={compared}
                        onChange={() =>
                          toggleCompareItem({
                            id: playlist.id,
                            title: playlist.title,
                            instructor: playlist.instructor,
                            hours: playlist.hours,
                            videosCount: playlist.videosCount,
                            qualityScore: playlist.qualityScore,
                            difficulty: playlist.difficulty,
                          })
                        }
                        className="w-3.5 h-3.5 rounded bg-bg-elevated accent-primary cursor-pointer"
                      />
                      <span className="font-label-caps text-label-caps text-text-secondary select-none">
                        Compare
                      </span>
                    </label>

                    <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-bg-app/90 font-mono text-[11px] text-text-primary font-medium">
                      {playlist.durationLabel}
                    </span>
                  </div>

                  <div className="p-space-md flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between text-text-muted text-label-meta font-label-meta">
                      <span className="text-primary font-semibold">{playlist.instructor}</span>
                      <div className="flex items-center gap-2">
                        <span>{playlist.videosCount} Videos</span>
                        <span>•</span>
                        <span>{playlist.language}</span>
                      </div>
                    </div>
                    <h3 className="font-title-card text-title-card text-text-primary leading-snug group-hover:text-primary transition-colors">
                      {playlist.title}
                    </h3>
                    <div className="p-space-sm rounded-lg bg-bg-elevated flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-secondary font-label-caps text-label-caps">
                        <MaterialIcon name="psychology" className="text-[14px]" />
                        <span>WHY RECOMMENDED?</span>
                      </div>
                      <p className="font-body-compact text-[13px] text-text-secondary leading-normal">
                        {playlist.whyRecommended}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-space-md pb-space-md pt-space-xs flex items-center justify-between gap-space-sm">
                  <button
                    type="button"
                    onClick={() => navigate('/my-learning')}
                    className={`flex-1 py-2.5 rounded-lg font-title-card text-body-compact font-semibold transition-all flex items-center justify-center gap-2 ${
                      isHero
                        ? 'bg-gradient-to-r from-primary-container to-accent-blue-end text-text-primary shadow hover:brightness-110'
                        : 'bg-bg-elevated hover:bg-bg-hover text-text-primary'
                    }`}
                  >
                    <MaterialIcon name="play_arrow" className="text-[18px]" />
                    <span>Start Learning</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(playlist.id, playlist.title)}
                    title="Bookmark playlist"
                    className={`p-2.5 rounded-lg bg-bg-elevated hover:bg-bg-hover transition-colors ${
                      bookmarked ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <MaterialIcon name="bookmark" filled={bookmarked} className="text-[20px]" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Remaining 4 Items Toggle */}
        {!showAll10 && (
          <div className="p-space-lg rounded-xl bg-bg-surface flex flex-col md:flex-row items-center justify-between gap-space-md shadow-md">
            <div className="flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-xl bg-bg-elevated flex items-center justify-center text-secondary">
                <MaterialIcon name="format_list_numbered" className="text-[28px]" />
              </div>
              <div className="flex flex-col">
                <span className="font-title-card text-title-card text-text-primary">
                  Viewing Ranks #1 through #6 of 10
                </span>
                <span className="font-body-compact text-body-compact text-text-muted">
                  Includes Git Subsystems, Redis In-Memory Caching, and AWS Cloud Formations.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowAll10(true)}
              className="px-5 py-2.5 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary font-title-card text-body-compact transition-colors flex items-center gap-2"
            >
              <span>Load Ranks #7 - #10</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </button>
          </div>
        )}
      </div>

      {/* Sticky Comparison Bar Drawer */}
      {compareItems.length > 0 && (
        <aside className="sticky bottom-0 left-0 right-0 z-40 w-full bg-bg-sidebar/95 backdrop-blur-xl px-gutter-mobile md:px-margin py-3 shadow-[0_-8px_25px_rgba(0,0,0,0.5)] border-t border-border-subtle">
          <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-md flex-wrap">
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
                </span>
                <span className="font-title-card text-body-compact text-text-primary font-semibold">
                  Side-by-Side Evaluation
                </span>
              </div>
              <div className="h-4 w-px bg-bg-elevated hidden sm:block" />
              <div className="flex items-center gap-2 flex-wrap">
                {compareItems.map((item, idx) => (
                  <React.Fragment key={item.id}>
                    {idx > 0 && (
                      <span className="font-label-caps text-label-caps text-text-muted">vs</span>
                    )}
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-elevated text-text-primary font-label-meta text-label-meta">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          idx === 0 ? 'bg-tertiary' : 'bg-secondary'
                        }`}
                      />
                      <span className="truncate max-w-[160px]">{item.title}</span>
                      <button
                        type="button"
                        onClick={() => toggleCompareItem(item)}
                        className="text-text-muted hover:text-status-error ml-1 text-xs"
                      >
                        ×
                      </button>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
              <span className="hidden md:inline font-label-caps text-label-caps text-text-muted">
                {compareItems.length} of 3 SELECTED
              </span>
              <button
                type="button"
                onClick={clearCompare}
                className="px-4 py-2 rounded-lg bg-bg-hover hover:bg-bg-elevated text-text-secondary hover:text-text-primary font-label-meta text-label-meta transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary-container to-accent-blue-end text-text-primary font-title-card text-body-compact font-semibold shadow hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <MaterialIcon name="compare_arrows" className="text-[18px]" />
                <span>Compare Playlists</span>
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
