import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { ROADMAP_STAGES, ROADMAP_THUMB_URL } from '../data/lmsData';

export const MyRoadmapsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, milestones, toggleMilestone, showToast } = useLMS();
  const [selectedTrack, setSelectedTrack] = useState<'Full Stack Web' | 'AI & Machine Learning' | 'DevOps & Cloud Native'>('Full Stack Web');
  const [menuOpen, setMenuOpen] = useState(false);

  const stages = ROADMAP_STAGES[selectedTrack] || ROADMAP_STAGES['Full Stack Web'];
  const doneMilestones = milestones.filter((m) => m.completed).length;

  return (
    <div className="w-full max-w-[1440px] mx-auto px-space-md lg:px-space-xl py-space-lg space-y-space-xl">
      {/* Top HUD */}
      <div className="relative rounded-2xl bg-bg-surface border border-border-subtle p-space-lg lg:p-space-xl shadow-sm overflow-hidden">
        <div className="hidden dark:block absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-container/10 blur-[100px] pointer-events-none" />
        <div className="hidden dark:block absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-secondary-container/10 blur-[90px] pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-start justify-between gap-space-lg">
          <div className="space-y-space-sm max-w-3xl">
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-app text-secondary font-label-caps text-label-caps uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
                Active Curriculum Track
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container text-tertiary font-label-caps text-label-caps uppercase">
                <MaterialIcon name="verified_user" className="text-[14px]" />
                Production Ready Standard
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg lg:text-headline-hero text-text-primary tracking-tight">
              {selectedTrack === 'Full Stack Web'
                ? 'Full Stack Web Development Roadmap'
                : `${selectedTrack} Roadmap`}
            </h1>
            <p className="font-body-default text-text-secondary text-body-default max-w-2xl">
              A structured, milestone-based journey from foundations to production engineering. Never
              learn randomly again.
            </p>
            <div className="pt-space-xs flex flex-wrap items-center gap-x-4 gap-y-2 text-text-muted font-label-regular text-label-regular">
              <span className="inline-flex items-center gap-1.5 text-text-primary">
                <MaterialIcon name="account_circle" className="text-primary text-[18px]" />
                Customized for <strong className="text-text-primary font-semibold">{user.name}</strong>
              </span>
              <span className="text-border-strong">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MaterialIcon name="flag" className="text-secondary text-[18px]" />
                Goal: {user.goal}
              </span>
              <span className="text-border-strong">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MaterialIcon name="schedule" className="text-tertiary text-[18px]" />
                Target: Q3 2025
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-xs self-start xl:self-center">
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center justify-between gap-2 px-space-md py-2.5 rounded-xl bg-surface-container hover:bg-bg-hover text-text-primary font-body-compact text-body-compact transition-all shadow-sm w-full sm:w-auto"
              >
                <MaterialIcon name="swap_horiz" className="text-primary text-[20px]" />
                <span className="font-medium">{selectedTrack}</span>
                <MaterialIcon name="expand_more" className="text-text-muted text-[18px]" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-bg-surface shadow-xl p-1.5 z-30 space-y-1 border border-border-subtle">
                  {(
                    [
                      { name: 'Full Stack Web', meta: '6 Stages' },
                      { name: 'AI & Machine Learning', meta: '6 Tracks' },
                      { name: 'DevOps & Cloud Native', meta: '4 Tracks' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setSelectedTrack(item.name);
                        setMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-body-compact text-body-compact transition-colors ${
                        selectedTrack === item.name
                          ? 'bg-surface-container text-text-primary'
                          : 'hover:bg-bg-hover text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      <span>{item.name}</span>
                      {selectedTrack === item.name ? (
                        <MaterialIcon name="check" className="text-[16px] text-secondary" />
                      ) : (
                        <span className="font-label-caps text-label-caps text-text-muted">
                          {item.meta}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => showToast(`Exported ${selectedTrack} roadmap as PDF`, 'success')}
              className="inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-xl bg-surface-container hover:bg-bg-hover text-text-secondary hover:text-text-primary font-body-compact text-body-compact transition-all shadow-sm"
            >
              <MaterialIcon name="picture_as_pdf" className="text-[18px]" />
              <span>PDF Export</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              title="Roadmap Configuration"
              className="inline-flex items-center justify-center p-2.5 rounded-xl bg-surface-container hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-all shadow-sm"
            >
              <MaterialIcon name="tune" className="text-[20px]" />
            </button>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="mt-space-lg pt-space-md bg-bg-surface border border-border-subtle rounded-xl p-space-md flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md w-full md:w-auto">
            <div className="relative flex items-center justify-center w-14 h-14 flex-shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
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
                  strokeDasharray="35, 100"
                  strokeLinecap="round"
                  strokeWidth="3.2"
                />
              </svg>
              <span className="absolute font-stat-metric text-headline-sm text-text-primary font-bold">
                35%
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-text-primary">
                  Curriculum Velocity
                </span>
                <span className="px-2 py-0.5 rounded-full bg-status-success/20 text-status-success font-label-caps text-label-caps font-semibold">
                  On Track
                </span>
              </div>
              <div className="text-text-secondary font-body-compact text-body-compact">
                Stage 2 of {stages.length} Active <span className="text-text-muted">•</span> Estimated
                remaining: <strong className="text-text-primary">65 Hours</strong>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-md w-full">
            <div className="flex justify-between items-center mb-1 text-text-muted font-label-meta text-label-meta">
              <span>Stage Sequence Trajectory</span>
              <span className="text-text-primary font-semibold">
                {doneMilestones} / 18 Core Modules Done
              </span>
            </div>
            <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden flex">
              <div className="h-full bg-status-success w-[16.6%]" />
              <div className="h-full bg-gradient-to-r from-secondary to-primary-container w-[18.4%] relative">
                <span className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse" />
              </div>
              <div className="h-full bg-surface-container-highest w-[65%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 flex flex-col space-y-space-xl relative">
          <div className="absolute left-6 md:left-9 top-6 bottom-24 w-1 -translate-x-1/2 bg-surface-container-highest rounded-full pointer-events-none">
            <div className="absolute top-0 h-[38%] w-full bg-gradient-to-b from-status-success via-secondary to-primary-container rounded-full shadow-[0_0_12px_rgba(93,230,255,0.45)]" />
          </div>

          {stages.map((stage) => {
            if (stage.status === 'completed') {
              return (
                <div key={stage.stageNumber} className="relative flex items-start gap-space-md md:gap-space-lg group">
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 md:w-18 md:h-18 rounded-2xl bg-bg-surface border border-border-subtle flex items-center justify-center shadow-sm">
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-status-success/20 flex items-center justify-center">
                      <MaterialIcon name="check_circle" className="text-status-success text-[24px]" />
                    </div>
                  </div>
                  <div className="flex-1 rounded-2xl bg-bg-surface border border-border-subtle p-space-md md:p-space-lg shadow-sm transition-all hover:border-border-strong">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-space-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-label-caps text-label-caps px-2.5 py-0.5 rounded-full bg-status-success/15 text-status-success font-semibold tracking-wider uppercase">
                          {stage.stageNumber}
                        </span>
                        <span className="font-label-meta text-label-meta text-text-muted">
                          {stage.metaLeft}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-status-success font-label-meta text-label-meta font-medium">
                        <MaterialIcon name="verified" className="text-[16px]" />
                        {stage.metaRight}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-text-primary font-bold">
                      {stage.title}
                    </h3>
                    <p className="font-body-compact text-body-compact text-text-secondary mt-1">
                      {stage.description}
                    </p>
                    {stage.topics && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xs mt-space-md">
                        {stage.topics.map((t) => (
                          <div
                            key={t.label}
                            className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-container text-text-primary"
                          >
                            <MaterialIcon name="task_alt" className="text-status-success text-[18px]" />
                            <span className="font-body-compact text-body-compact font-medium truncate">
                              {t.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    {stage.linkedPlaylist && (
                      <div className="mt-space-md pt-space-xs flex items-center justify-between text-text-muted font-label-meta text-label-meta">
                        <div className="flex items-center gap-2">
                          <MaterialIcon name="playlist_play" className="text-text-secondary text-[18px]" />
                          <span>
                            Linked Playlist:{' '}
                            <span className="text-text-primary font-medium">
                              {stage.linkedPlaylist.title}
                            </span>
                          </span>
                        </div>
                        <span className="text-status-success font-semibold">
                          {stage.linkedPlaylist.progressLabel}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            if (stage.status === 'active') {
              return (
                <div key={stage.stageNumber} className="relative flex items-start gap-space-md md:gap-space-lg group">
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 md:w-18 md:h-18 rounded-2xl bg-bg-surface border border-border-subtle flex items-center justify-center shadow-sm">
                    <span className="absolute inset-0 rounded-2xl bg-secondary/20 animate-ping" />
                    <div className="relative w-9 h-9 md:w-11 md:h-11 rounded-xl bg-gradient-to-tr from-primary-container to-secondary flex items-center justify-center text-white font-bold">
                      <MaterialIcon name="electric_bolt" className="text-[24px]" />
                    </div>
                  </div>

                  <div className="flex-1 rounded-2xl bg-bg-surface border border-border-subtle p-space-md md:p-space-lg shadow-sm relative overflow-hidden">
                    <div className="hidden dark:block absolute -top-16 -right-16 w-56 h-56 rounded-full bg-secondary/10 blur-[60px] pointer-events-none" />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-space-xs relative z-10">
                      <div className="flex items-center gap-2">
                        <span className="font-label-caps text-label-caps px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary font-bold tracking-wider uppercase">
                          {stage.stageNumber}
                        </span>
                        <span className="font-label-meta text-label-meta text-secondary font-medium flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                          {stage.metaLeft}
                        </span>
                      </div>
                      <span className="font-label-meta text-label-meta text-text-primary font-semibold bg-bg-app px-3 py-1 rounded-full">
                        {stage.metaRight}
                      </span>
                    </div>

                    <h3 className="font-headline-sm text-headline-sm md:text-headline-md text-text-primary font-bold relative z-10">
                      {stage.title}
                    </h3>
                    <p className="font-body-compact text-body-compact text-text-secondary mt-1 relative z-10">
                      {stage.description}
                    </p>

                    <div className="mt-space-md rounded-xl bg-bg-surface border border-border-subtle p-space-md space-y-space-sm relative z-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-primary-container text-white font-label-caps text-label-caps font-bold">
                              IN PROGRESS
                            </span>
                            <span className="font-title-card text-title-card text-text-primary font-semibold">
                              React.js Architecture &amp; Hooks
                            </span>
                          </div>
                          <p className="font-label-regular text-label-regular text-text-muted">
                            Playlist:{' '}
                            <span className="text-text-secondary font-medium">
                              Complete React JS Mastery
                            </span>{' '}
                            (26 of 40 completed)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate('/my-learning')}
                          className="inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-xl bg-gradient-to-r from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold shadow-sm hover:brightness-110 active:scale-95 transition-all flex-shrink-0"
                        >
                          <MaterialIcon name="play_circle" className="text-[18px]" />
                          <span>Resume Topic</span>
                        </button>
                      </div>

                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between font-label-caps text-label-caps text-text-muted">
                          <span>Current Lecture: Custom Hooks Optimization &amp; useCallback</span>
                          <span className="text-secondary font-semibold">65% Progress</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-secondary to-primary-container w-[65%]" />
                        </div>
                      </div>
                    </div>

                    {stage.topics && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs mt-space-sm relative z-10">
                        {stage.topics.map((t) => (
                          <div
                            key={t.label}
                            onClick={() => t.unlocked && navigate('/my-learning')}
                            className={`p-space-sm rounded-xl bg-bg-surface border border-border-subtle flex items-center justify-between ${
                              t.unlocked
                                ? 'hover:bg-bg-hover cursor-pointer'
                                : 'opacity-80 hover:opacity-100'
                            } transition-all`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <MaterialIcon
                                name={t.unlocked ? 'radio_button_checked' : 'schedule'}
                                className={`text-[20px] ${
                                  t.unlocked ? 'text-secondary' : 'text-text-muted'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="font-title-card text-body-compact text-text-primary font-medium truncate">
                                  {t.label}
                                </div>
                                <div className="font-label-meta text-label-meta text-text-muted">
                                  {t.note}
                                </div>
                              </div>
                            </div>
                            <MaterialIcon
                              name={t.unlocked ? 'chevron_right' : 'lock'}
                              className="text-text-muted text-[18px]"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={stage.stageNumber}
                className="relative flex items-start gap-space-md md:gap-space-lg group opacity-70 hover:opacity-90 transition-opacity"
              >
                <div className="relative z-10 flex-shrink-0 w-12 h-12 md:w-18 md:h-18 rounded-2xl bg-bg-surface border border-border-subtle flex items-center justify-center shadow-sm">
                  <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-bg-elevated border border-border-subtle flex items-center justify-center">
                    <MaterialIcon name="lock" className="text-text-muted text-[22px]" />
                  </div>
                </div>
                <div className="flex-1 rounded-2xl bg-bg-surface border border-border-subtle p-space-md md:p-space-lg shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-space-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-label-caps text-label-caps px-2.5 py-0.5 rounded-full bg-surface-container-high text-text-muted uppercase font-semibold">
                        {stage.stageNumber}
                      </span>
                      <span className="font-label-meta text-label-meta text-text-muted">
                        {stage.metaLeft}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-text-muted font-label-meta text-label-meta">
                      <MaterialIcon name="lock_clock" className="text-[15px]" />
                      {stage.metaRight}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-text-primary font-semibold">
                    {stage.title}
                  </h3>
                  <p className="font-body-compact text-body-compact text-text-muted mt-1">
                    {stage.description}
                  </p>
                  {stage.topics && (
                    <div className="flex flex-wrap gap-2 mt-space-sm">
                      {stage.topics.map((t) => (
                        <span
                          key={t.label}
                          className="px-3 py-1 rounded-lg bg-surface-container text-text-secondary font-label-meta text-label-meta"
                        >
                          {t.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Flight Deck */}
        <div className="lg:col-span-4 space-y-space-lg sticky top-24">
          <div className="rounded-2xl bg-bg-surface border border-border-subtle p-space-lg shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-primary-container" />
            <div className="flex items-center gap-2 text-secondary mb-space-xs">
              <MaterialIcon name="psychology" className="text-[20px]" />
              <span className="font-label-caps text-label-caps uppercase tracking-wider font-bold">
                Next Best Step
              </span>
            </div>
            <h4 className="font-title-card text-title-card text-text-primary font-semibold leading-snug">
              React Hooks Optimization
            </h4>
            <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
              You completed JavaScript Fundamentals. Complete React Hooks to unlock State Management
              and REST API integration.
            </p>
            <div className="mt-space-md pt-space-xs">
              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="w-full py-2.5 px-space-md rounded-xl bg-gradient-to-r from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold hover:brightness-110 active:scale-95 transition-all text-center"
              >
                Continue Learning
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-bg-surface border border-border-subtle p-space-lg shadow-sm space-y-space-md">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-text-muted uppercase tracking-wider">
                Milestone Playlist
              </span>
              <span className="font-label-meta text-label-meta text-secondary font-medium">
                1-Click Launch
              </span>
            </div>
            <div
              onClick={() => navigate('/my-learning')}
              className="group relative rounded-xl overflow-hidden cursor-pointer"
            >
              <SafeImage
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                src={ROADMAP_THUMB_URL}
                alt="Complete React JS Mastery"
                fallbackLabel="React JS Mastery"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/35 to-transparent dark:from-bg-app dark:via-bg-app/50 flex flex-col justify-end p-space-md">
                <span className="px-2 py-0.5 rounded bg-primary text-white font-label-caps text-label-caps font-bold self-start mb-1">
                  RECOMMENDED
                </span>
                <div className="font-title-card text-title-card text-text-primary font-bold line-clamp-1">
                  Complete React JS Mastery
                </div>
                <div className="font-label-meta text-label-meta text-text-secondary flex items-center gap-2 mt-0.5">
                  <span>By CodeSmith Studio</span>
                  <span>•</span>
                  <span>40 Lectures</span>
                </div>
              </div>
              <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary-container/90 text-on-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <MaterialIcon name="play_arrow" className="text-[20px]" />
              </div>
            </div>
            <div className="flex items-center justify-between text-text-muted font-label-meta text-label-meta pt-space-xs">
              <span>
                Stage Sync: <strong className="text-text-primary font-semibold">26 of 40 Watched</strong>
              </span>
              <span className="text-secondary font-semibold">65% Sync</span>
            </div>
          </div>

          <div className="rounded-2xl bg-bg-surface border border-border-subtle p-space-lg shadow-sm space-y-space-md">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-title-card text-title-card text-text-primary font-bold">
                  Stage 2 Milestones
                </h4>
                <p className="font-label-meta text-label-meta text-text-muted">
                  Mastery verification checklist
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-surface-container font-stat-metric text-label-regular text-secondary font-bold">
                {doneMilestones} / {milestones.length} Done
              </span>
            </div>
            <div className="space-y-2 pt-1">
              {milestones.map((m) => (
                <label
                  key={m.id}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-bg-surface border border-border-subtle hover:bg-bg-hover transition-colors cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={m.completed}
                    onChange={() => toggleMilestone(m.id)}
                    className="mt-1 w-4 h-4 rounded bg-surface-container-high border-border-subtle text-primary-container focus:ring-0 accent-secondary"
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-body-compact text-body-compact ${
                        m.completed
                          ? 'text-text-primary line-through opacity-70'
                          : 'text-text-primary font-medium'
                      }`}
                    >
                      {m.title}
                    </div>
                    <div
                      className={`font-label-meta text-label-meta ${
                        m.completed ? 'text-status-success' : 'text-secondary'
                      }`}
                    >
                      {m.statusText}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-bg-surface border border-border-subtle p-space-lg shadow-sm space-y-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-title-card text-title-card text-text-primary font-bold">
                Skill Competency Index
              </span>
              <MaterialIcon name="insights" className="text-secondary text-[20px]" />
            </div>
            <div className="space-y-3 pt-2">
              {[
                { label: 'Frontend Syntax & Layout', pct: 92, color: 'bg-status-success', text: 'text-status-success' },
                { label: 'React Component Ecosystem', pct: 54, color: 'bg-secondary', text: 'text-secondary' },
                { label: 'Backend & Architecture', pct: 12, color: 'bg-surface-container-highest', text: 'text-text-muted' },
              ].map((skill) => (
                <div key={skill.label}>
                  <div className="flex justify-between text-body-compact font-body-compact text-text-secondary mb-1">
                    <span>{skill.label}</span>
                    <span className={`${skill.text} font-semibold`}>{skill.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className={`h-full ${skill.color}`} style={{ width: `${skill.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
