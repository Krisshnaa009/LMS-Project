import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { TOP_PLAYLISTS } from '../data/lmsData';

const DOMAINS = ['All', 'Web Dev', 'AI/ML', 'Backend', 'DevOps', 'DSA'];

export const TopPlaylistsPage: React.FC = () => {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark, compareItems, toggleCompareItem, clearCompare, setCompareModalOpen } = useLMS();

  const [activeDomain, setActiveDomain] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [duration, setDuration] = useState('All');
  const [language, setLanguage] = useState('All');

  const filtered = useMemo(() => {
    return TOP_PLAYLISTS.filter((p) => {
      const matchDomain = activeDomain === 'All' || p.domain === activeDomain;
      const matchDiff = difficulty === 'All' || p.difficulty === difficulty;
      const matchLang = language === 'All' || p.language === language;
      let matchDur = true;
      if (duration === 'short') matchDur = p.hours < 10;
      else if (duration === 'medium') matchDur = p.hours >= 10 && p.hours <= 25;
      else if (duration === 'long') matchDur = p.hours > 25;
      return matchDomain && matchDiff && matchLang && matchDur;
    });
  }, [activeDomain, difficulty, duration, language]);

  return (
    <div className="max-w-[1440px] w-full mx-auto px-space-lg py-space-xl flex flex-col gap-space-xl">
      {/* Header */}
      <section className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
        <div className="hidden dark:block absolute -top-12 -left-12 w-72 h-72 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col gap-space-sm max-w-2xl">
          <div className="flex items-center gap-space-sm">
            <span className="px-2.5 py-1 rounded-full bg-bg-elevated text-secondary font-label-caps text-label-caps uppercase">
              Global Discovery
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">/</span>
            <span className="text-text-muted font-label-meta text-label-meta">
              Q2 2025 Editorial Index
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            Top Curated Playlists
          </h1>
          <p className="font-body-default text-body-default text-text-secondary">
            Editorial-vetted YouTube playlists ranked by quality, clarity, and structure across all
            tech domains.
          </p>
        </div>

        <div className="relative flex items-center gap-space-lg bg-bg-surface border border-border-subtle rounded-xl px-space-lg py-space-md shadow-sm">
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">
              Vetted Hours
            </span>
            <span className="font-stat-metric text-stat-metric text-text-primary">142.5h</span>
          </div>
          <div className="w-px h-10 bg-bg-elevated" />
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">
              Avg. Quality
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-stat-metric text-stat-metric text-secondary">91.7</span>
              <span className="font-label-meta text-label-meta text-text-muted">/100</span>
            </div>
          </div>
          <div aria-hidden="true" className="hidden sm:flex items-end gap-1 h-8 pl-space-sm">
            <div className="w-1.5 h-3 rounded-full bg-bg-elevated" />
            <div className="w-1.5 h-5 rounded-full bg-primary-container/50" />
            <div className="w-1.5 h-4 rounded-full bg-primary-container/70" />
            <div className="w-1.5 h-7 rounded-full bg-secondary" />
            <div className="w-1.5 h-8 rounded-full bg-primary-container" />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-xs flex-wrap">
          {DOMAINS.map((dom) => {
            const active = activeDomain === dom;
            return (
              <button
                key={dom}
                type="button"
                onClick={() => setActiveDomain(dom)}
                className={`px-3.5 py-1.5 rounded-lg font-body-compact text-body-compact font-medium transition-colors ${
                  active
                    ? 'bg-primary-container text-white'
                    : 'bg-bg-elevated text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                }`}
              >
                {dom}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative flex items-center bg-[rgb(var(--input))] border border-border-subtle rounded-lg px-3 py-1.5">
            <MaterialIcon name="signal_cellular_alt" className="text-[16px] text-text-muted mr-2" />
            <select
              data-inline-input="true"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="bg-transparent text-text-primary font-body-compact text-body-compact focus:outline-none cursor-pointer pr-2"
            >
              <option className="bg-bg-surface text-text-primary" value="All">
                Difficulty: All
              </option>
              <option className="bg-bg-surface text-text-primary" value="Beginner">
                Beginner
              </option>
              <option className="bg-bg-surface text-text-primary" value="Intermediate">
                Intermediate
              </option>
              <option className="bg-bg-surface text-text-primary" value="Advanced">
                Advanced
              </option>
            </select>
          </div>

          <div className="relative flex items-center bg-[rgb(var(--input))] border border-border-subtle rounded-lg px-3 py-1.5">
            <MaterialIcon name="schedule" className="text-[16px] text-text-muted mr-2" />
            <select
              data-inline-input="true"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="bg-transparent text-text-primary font-body-compact text-body-compact focus:outline-none cursor-pointer pr-2"
            >
              <option className="bg-bg-surface text-text-primary" value="All">
                Duration: Any
              </option>
              <option className="bg-bg-surface text-text-primary" value="short">
                &lt; 10 hrs
              </option>
              <option className="bg-bg-surface text-text-primary" value="medium">
                10–25 hrs
              </option>
              <option className="bg-bg-surface text-text-primary" value="long">
                25+ hrs
              </option>
            </select>
          </div>

          <div className="relative flex items-center bg-[rgb(var(--input))] border border-border-subtle rounded-lg px-3 py-1.5">
            <MaterialIcon name="translate" className="text-[16px] text-text-muted mr-2" />
            <select
              data-inline-input="true"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-text-primary font-body-compact text-body-compact focus:outline-none cursor-pointer pr-2"
            >
              <option className="bg-bg-surface text-text-primary" value="All">
                Language: All
              </option>
              <option className="bg-bg-surface text-text-primary" value="English">
                English
              </option>
              <option className="bg-bg-surface text-text-primary" value="Hindi">
                Hindi
              </option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      {filtered.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg pb-space-xl">
          {filtered.map((pl) => {
            const bookmarked = isBookmarked(pl.id);
            const compared = compareItems.some((c) => c.id === pl.id);

            return (
              <article
                key={pl.id}
                className="group bg-bg-surface border border-border-subtle rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
                  <SafeImage
                    alt={`${pl.title} thumbnail`}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    src={pl.thumbnail}
                    fallbackLabel={pl.instructor}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/15 to-transparent dark:from-bg-app/90 dark:via-bg-app/20" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/95 dark:bg-bg-app/90 backdrop-blur-md text-text-primary font-headline-sm text-label-meta font-bold shadow-sm">
                      #{pl.rank}
                    </span>
                    {pl.badge && (
                      <span
                        className={`px-2.5 py-1 rounded-full backdrop-blur-md font-label-caps text-label-caps bg-white/95 dark:bg-[#171717]/90 shadow-sm ${
                          pl.badge.variant === 'tertiary'
                            ? 'text-tertiary dark:bg-tertiary-container/20'
                            : pl.badge.variant === 'success'
                            ? 'text-status-success dark:bg-status-success/20'
                            : pl.badge.variant === 'secondary'
                            ? 'text-secondary dark:bg-secondary/20'
                            : 'text-primary dark:bg-primary-container/20'
                        }`}
                      >
                        {pl.badge.label}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-bg-app/90 backdrop-blur-md flex items-center gap-1 shadow-sm">
                    <MaterialIcon name="verified" filled className="text-[14px] text-secondary" />
                    <span className="font-label-caps text-label-caps text-secondary">
                      {pl.qualityScore}/100
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-text-primary font-label-meta text-label-meta">
                    <span className="flex items-center gap-1 bg-white/95 dark:bg-bg-app/80 backdrop-blur-sm px-2 py-0.5 rounded shadow-sm">
                      <MaterialIcon name="play_circle" className="text-[14px] text-primary" />
                      {pl.videosCount} videos
                    </span>
                    <span className="bg-white/95 dark:bg-bg-app/80 backdrop-blur-sm px-2 py-0.5 rounded shadow-sm">
                      {pl.durationLabel}
                    </span>
                  </div>
                </div>

                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label-caps text-label-caps text-primary uppercase">
                        {pl.domain} • {pl.difficulty}
                      </span>
                      <span className="font-label-meta text-label-meta text-text-muted">
                        {pl.language}
                      </span>
                    </div>
                    <h2 className="font-title-card text-title-card text-text-primary line-clamp-2">
                      {pl.title}
                    </h2>
                    <p className="font-body-compact text-body-compact text-text-secondary">
                      by <span className="text-text-primary font-medium">{pl.instructor}</span>
                    </p>
                    <div className="bg-bg-elevated/70 rounded-lg p-space-sm mt-1">
                      <span className="font-label-caps text-label-caps text-secondary uppercase block mb-0.5">
                        Why Recommended?
                      </span>
                      <p className="font-body-compact text-body-compact text-text-secondary line-clamp-2">
                        {pl.whyRecommended}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-space-sm pt-space-xs">
                    <button
                      type="button"
                      onClick={() => navigate('/my-learning')}
                      className="flex-1 h-10 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
                    >
                      <span>Start Learning</span>
                      <MaterialIcon name="arrow_forward" className="text-[18px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(pl.id, pl.title)}
                      aria-label="Bookmark playlist"
                      className={`h-10 w-10 rounded-lg bg-bg-elevated hover:bg-bg-hover flex items-center justify-center transition-colors ${
                        bookmarked ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      <MaterialIcon name="bookmark" filled={bookmarked} className="text-[20px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        toggleCompareItem({
                          id: pl.id,
                          title: pl.title,
                          instructor: pl.instructor,
                          hours: pl.hours,
                          videosCount: pl.videosCount,
                          qualityScore: pl.qualityScore,
                          difficulty: pl.difficulty,
                        })
                      }
                      className={`h-10 px-3 rounded-lg font-label-meta text-label-meta flex items-center gap-1 transition-colors ${
                        compared
                          ? 'bg-primary-container text-white'
                          : 'bg-bg-elevated text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                      }`}
                    >
                      <MaterialIcon name="compare_arrows" className="text-[18px]" />
                      <span>Compare</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center py-space-xl text-center bg-bg-surface rounded-xl">
          <MaterialIcon name="filter_list_off" className="text-[40px] text-text-muted mb-2" />
          <h3 className="font-headline-sm text-headline-sm text-text-primary">
            No playlists match these filters
          </h3>
          <p className="font-body-compact text-body-compact text-text-secondary mt-1">
            Try broadening your domain, difficulty, or duration selection.
          </p>
        </div>
      )}

      {/* Floating Compare Bar */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-3xl bg-bg-elevated/95 backdrop-blur-xl rounded-xl p-space-md shadow-xl flex items-center justify-between gap-space-md border border-border-strong">
          <div className="flex items-center gap-space-md min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-shrink-0">
              <MaterialIcon name="compare_arrows" className="text-[20px] text-secondary" />
              <span className="font-title-card text-body-compact text-text-primary">
                {compareItems.length} selected
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto min-w-0">
              {compareItems.map((c) => (
                <span
                  key={c.id}
                  className="px-2.5 py-1 rounded-full bg-bg-surface text-text-primary font-label-meta text-label-meta truncate max-w-[160px] flex-shrink-0"
                >
                  {c.title}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-space-sm flex-shrink-0">
            <button
              type="button"
              onClick={clearCompare}
              className="px-3 py-2 rounded-lg bg-bg-surface text-text-secondary hover:text-text-primary font-body-compact text-body-compact transition-colors"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold hover:opacity-95 transition-opacity"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
