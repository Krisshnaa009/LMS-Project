import React from 'react';
import { MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

export const AchievementsPage: React.FC = () => {
  const { user, completedLessons } = useLMS();
  const goalPct = Math.min(100, Math.round((user.minutesCompletedToday / user.dailyGoalMinutes) * 100));

  const earnedBadges = [
    {
      title: 'First Playlist Started',
      desc: 'Initialized your first structured engineering curriculum on BYTEPATH.',
      date: 'Earned Oct 12',
      tag: 'LVL 1',
      icon: 'terminal',
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      glow: 'bg-secondary/15 group-hover:bg-secondary/25',
    },
    {
      title: 'First Playlist Completed',
      desc: 'Completed 100% of lectures and code checkpoints in a full track.',
      date: 'Earned Oct 19',
      tag: 'LVL 2',
      icon: 'verified',
      color: 'text-status-success',
      bg: 'bg-status-success/10',
      glow: 'bg-status-success/15 group-hover:bg-status-success/25',
    },
    {
      title: `${user.streakDays}-Day Streak`,
      desc: `Maintained daily technical study sessions for ${user.streakDays} consecutive days.`,
      date: 'Earned Today',
      tag: 'ACTIVE',
      icon: 'bolt',
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      glow: 'bg-secondary/15 group-hover:bg-secondary/25',
    },
    {
      title: 'JavaScript Foundations Mastered',
      desc: 'Mastered closures, async/await, prototypes, and event loop internals.',
      date: 'Earned Nov 02',
      tag: 'CORE',
      icon: 'code_blocks',
      color: 'text-status-success',
      bg: 'bg-status-success/10',
      glow: 'bg-status-success/15 group-hover:bg-status-success/25',
    },
  ];

  const upcomingMilestones = [
    {
      title: '7-Day Learning Streak',
      desc: 'Complete 2 more consecutive days of focused study to unlock.',
      pill: `${user.streakDays} / 7 DAYS`,
      pillCls: 'text-status-warning bg-status-warning/10',
      icon: 'date_range',
      iconCls: 'text-text-muted',
      label: 'Progress',
      pct: Math.min(100, Math.round((user.streakDays / 7) * 100)),
      barCls: 'bg-gradient-to-r from-status-warning to-primary-container',
      valCls: 'text-text-primary',
    },
    {
      title: '100 Videos Watched',
      desc: 'Threshold surpassed. Next tier unlocks at 250 technical lectures.',
      pill: `${140 + completedLessons.length} / 100 UNLOCKED`,
      pillCls: 'text-status-success bg-status-success/10',
      icon: 'video_library',
      iconCls: 'text-status-success',
      label: 'Completed',
      pct: 100,
      barCls: 'bg-status-success',
      valCls: 'text-status-success',
    },
    {
      title: '50 Hours of Learning',
      desc: 'Only 1.5 hours of active coursework remaining to reach this milestone.',
      pill: '48.5 / 50H',
      pillCls: 'text-secondary bg-secondary/10',
      icon: 'hourglass_top',
      iconCls: 'text-secondary',
      label: 'Progress',
      pct: 97,
      barCls: 'bg-gradient-to-r from-secondary to-primary-container',
      valCls: 'text-text-primary',
    },
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-space-lg py-space-lg">
      {/* Header & Daily Focus Target */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg mb-space-lg">
        <div>
          <div className="flex items-center gap-space-sm mb-space-xs">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
              TELEMETRY // MILESTONES
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">/</span>
            <span className="font-label-meta text-label-meta text-text-muted">
              SYS.RANK: APPRENTICE_IV
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            Achievements &amp; Milestones
          </h1>
        </div>

        <div className="w-full lg:w-[420px] bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-space-xs">
            <div className="flex items-center gap-space-sm">
              <MaterialIcon name="bolt" className="text-secondary text-[18px]" />
              <span className="font-title-card text-title-card text-text-primary">
                Daily Focus Target
              </span>
            </div>
            <span className="font-label-meta text-label-meta text-secondary">
              {user.minutesCompletedToday} / {user.dailyGoalMinutes} min today
            </span>
          </div>
          <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden mb-space-xs">
            <div
              className="h-full bg-gradient-to-r from-secondary to-primary-container rounded-full transition-all duration-700"
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label-meta text-label-meta text-text-muted">
              Weekly cadence: 5 of 7 days active
            </span>
            <span className="font-label-caps text-label-caps text-status-success">
              {goalPct}% COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* Top Summary Row: 4 Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md mb-12">
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm relative overflow-hidden group hover:bg-bg-elevated transition-colors duration-200">
          <div className="hidden dark:block absolute -right-6 -top-6 w-24 h-24 rounded-full bg-status-warning/10 blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between mb-space-md">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">
              CURRENT STREAK
            </span>
            <MaterialIcon name="local_fire_department" filled className="text-status-warning text-[22px]" />
          </div>
          <div className="flex items-baseline gap-space-sm">
            <span className="font-stat-metric text-stat-metric text-text-primary">
              {user.streakDays}-Day
            </span>
            <span className="font-label-meta text-label-meta text-status-success">+2 vs last wk</span>
          </div>
          <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
            {user.streakDays}-Day Current Streak
          </p>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <svg className="w-24 h-6 text-status-warning" fill="none" viewBox="0 0 96 24">
              <polyline
                points="2,20 18,16 34,18 50,10 66,12 82,4 94,6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span className="font-label-caps text-label-caps text-text-muted">PEAK: 12D</span>
          </div>
        </div>

        <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm relative overflow-hidden group hover:bg-bg-elevated transition-colors duration-200">
          <div className="hidden dark:block absolute -right-6 -top-6 w-24 h-24 rounded-full bg-secondary/10 blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between mb-space-md">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">TOTAL TIME</span>
            <MaterialIcon name="schedule" className="text-secondary text-[22px]" />
          </div>
          <div className="flex items-baseline gap-space-sm">
            <span className="font-stat-metric text-stat-metric text-text-primary">48.5h</span>
            <span className="font-label-meta text-label-meta text-secondary">97% to 50h</span>
          </div>
          <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
            48.5h Total Learning Time
          </p>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <div className="w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-secondary rounded-full w-[97%]" />
            </div>
            <span className="font-label-caps text-label-caps text-text-muted">AVG 1.4H/DAY</span>
          </div>
        </div>

        <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm relative overflow-hidden group hover:bg-bg-elevated transition-colors duration-200">
          <div className="hidden dark:block absolute -right-6 -top-6 w-24 h-24 rounded-full bg-primary-container/10 blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between mb-space-md">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">CURRICULUM</span>
            <MaterialIcon name="playlist_add_check" className="text-primary-container text-[22px]" />
          </div>
          <div className="flex items-baseline gap-space-sm">
            <span className="font-stat-metric text-stat-metric text-text-primary">8</span>
            <span className="font-label-meta text-label-meta text-status-success">2 active</span>
          </div>
          <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
            8 Playlists Completed
          </p>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-meta text-label-meta text-text-muted">JS, TS, React, Node</span>
            <span className="font-label-caps text-label-caps text-primary">TRACKS</span>
          </div>
        </div>

        <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm relative overflow-hidden group hover:bg-bg-elevated transition-colors duration-200">
          <div className="hidden dark:block absolute -right-6 -top-6 w-24 h-24 rounded-full bg-tertiary/10 blur-2xl pointer-events-none" />
          <div className="flex items-start justify-between mb-space-md">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">LECTURES</span>
            <MaterialIcon name="play_circle" className="text-tertiary text-[22px]" />
          </div>
          <div className="flex items-baseline gap-space-sm">
            <span className="font-stat-metric text-stat-metric text-text-primary">
              {140 + completedLessons.length}
            </span>
            <span className="font-label-meta text-label-meta text-tertiary">+14 this wk</span>
          </div>
          <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
            {140 + completedLessons.length} Videos Watched
          </p>
          <div className="mt-space-md pt-space-xs flex items-center justify-between">
            <span className="font-label-meta text-label-meta text-text-muted">94% completion rate</span>
            <span className="font-label-caps text-label-caps text-tertiary">VERIFIED</span>
          </div>
        </div>
      </section>

      {/* Earned Milestones */}
      <section className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-lg">
          <div className="flex items-center gap-space-md">
            <span className="font-label-caps text-label-caps text-status-success bg-status-success/10 px-space-sm py-space-xs rounded-md">
              01 // UNLOCKED
            </span>
            <h2 className="font-headline-md text-headline-md text-text-primary">Earned Milestones</h2>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted">
            4 verified achievements
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-lg">
          {earnedBadges.map((b) => (
            <div
              key={b.title}
              className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm relative overflow-hidden group hover:bg-bg-elevated transition-all duration-200"
            >
              <div
                className={`hidden dark:block absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-colors ${b.glow}`}
              />
              <div className="flex items-center justify-between mb-space-lg relative">
                <div
                  className={`w-11 h-11 rounded-lg bg-bg-elevated flex items-center justify-center shadow-sm ${b.color}`}
                >
                  <MaterialIcon name={b.icon} className="text-[24px]" />
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-caps text-label-caps ${b.bg} ${b.color}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      b.color === 'text-secondary' ? 'bg-secondary' : 'bg-status-success'
                    }`}
                  />
                  UNLOCKED
                </span>
              </div>
              <h3 className="font-title-card text-title-card text-text-primary mb-space-xs">
                {b.title}
              </h3>
              <p className="font-body-compact text-body-compact text-text-secondary mb-space-lg">
                {b.desc}
              </p>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-meta text-label-meta text-text-muted">{b.date}</span>
                <span className={`font-label-caps text-label-caps ${b.color}`}>{b.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Milestones */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-lg">
          <div className="flex items-center gap-space-md">
            <span className="font-label-caps text-label-caps text-text-muted bg-bg-surface px-space-sm py-space-xs rounded-md">
              02 // IN_PROGRESS
            </span>
            <h2 className="font-headline-md text-headline-md text-text-primary">
              Upcoming Milestones
            </h2>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted">
            Next targets in your learning trajectory
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {upcomingMilestones.map((m) => (
            <div
              key={m.title}
              className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-space-md">
                  <div
                    className={`w-10 h-10 rounded-lg bg-bg-surface flex items-center justify-center ${m.iconCls}`}
                  >
                    <MaterialIcon name={m.icon} className="text-[22px]" />
                  </div>
                  <span className={`font-label-caps text-label-caps px-2.5 py-1 rounded-full ${m.pillCls}`}>
                    {m.pill}
                  </span>
                </div>
                <h3 className="font-title-card text-title-card text-text-primary mb-space-xs">
                  {m.title}
                </h3>
                <p className="font-body-compact text-body-compact text-text-muted mb-space-lg">
                  {m.desc}
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-space-xs">
                  <span className="font-label-meta text-label-meta text-text-secondary">
                    {m.label}
                  </span>
                  <span className={`font-label-meta text-label-meta ${m.valCls}`}>{m.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${m.barCls}`}
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
