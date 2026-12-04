import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { DASHBOARD_HERO_THUMB } from '../data/lmsData';

const WEEKLY_BARS = [
  { day: 'MON', minutes: 36, pct: 48 },
  { day: 'TUE', minutes: 50, pct: 65 },
  { day: 'WED', minutes: 42, pct: 55 },
  { day: 'THU', minutes: 75, pct: 100, peak: true },
  { day: 'FRI (TODAY)', minutes: 45, pct: 60, today: true },
  { day: 'SAT', minutes: 0, pct: 10, dim: true },
  { day: 'SUN', minutes: 0, pct: 10, dim: true },
];

const DASHBOARD_RECOMMENDED = [
  {
    id: 'dash-rec-1',
    badge: "EDITOR'S CHOICE",
    badgeCls: 'bg-status-warning/90 text-on-primary',
    episodes: '18 Episodes • 14.2h',
    author: 'Traversy Media',
    qs: '94/100 QS',
    title: 'Node.js & Express API Backend Architecture',
    reason: 'Directly unlocks Full Stack Stage 3 backend prerequisites.',
    level: 'Intermediate Level',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSNmMeW-2k4k6XRqrD98zlRBIHQwtmeyFeaoM_aqRdT554cjC7gjb1hhvakvWLa26xq7BZXnAGRFerP3n6gsKXmU8RJ6HD-r_LIdA5dpgUEe0nysxVcqa7DxCmy4a2fFBu4caYjjGmtqZAhml0P4Tt4Wc-mAT4ifQnjCxbcr5DPPN1pJiUyXW27XITLTB2rOexTmZwUdJEK_5Fyk2gqanizleDRydgNLNOVRC7LMU',
  },
  {
    id: 'dash-rec-2',
    badge: 'TOP RATED',
    badgeCls: 'bg-tertiary-container/90 text-on-tertiary-container',
    episodes: '24 Episodes • 9.8h',
    author: 'Matt Pocock',
    qs: '91/100 QS',
    title: 'TypeScript Deep Dive for React Engineers',
    reason: 'Industry standard for modern enterprise frontend.',
    level: 'Best for Intermediate',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsrArtUXV8nlb63BVM3JfR6-X12EzrqPTg_hZ00yC0uSVQ0gbYMAlAduYyUrouWeaFK_GSSSHTDGxEo4lrjX_yb3ecOMD_P1Ic3V36ErExnKQy2sNP7I_WFVy2Bt7I0LIhgtnomQRChb1qM9JcgIToYlieND4t-6mQRuswRQaktuwvnaMYhMLxJe9cdEJldj797kYYXRB-RLsSd1snGnujmi9-8AuxVOhqoKlmqCc',
  },
  {
    id: 'dash-rec-3',
    badge: 'PROJECT BASED',
    badgeCls: 'bg-secondary-container/90 text-on-secondary-container',
    episodes: '12 Episodes • 6.5h',
    author: 'Kevin Powell',
    qs: '89/100 QS',
    title: 'Tailwind CSS Pro Layouts & Animations',
    reason: 'Recommended because you completed CSS Fundamentals.',
    level: 'Practical Projects',
    thumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuActMiWLSo97S-mwon4iNOPK2HnTaAR3-J0KnFLN2YJh9hQYoSlGsEkcs5G1eeg_7mYMMpVeZ-Jp5hlqXd2XYvixjeJNl5Z4faCHJYUV992Q92siW1cD8ZV7GfDhaHmucFio1tjRMhk_5TB_LNDixarmfhctPHLkoMNRlkRnDnLDHx_CQqBiFozW8qol94Hh4kYG_KV0qrHyI6qVl2k14hZK8LNMDK7R-oXk2lJHMs',
  },
];

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, completedLessons, showToast } = useLMS();

  const goalPct = Math.min(100, Math.round((user.minutesCompletedToday / user.dailyGoalMinutes) * 100));
  const circumference = 188.5;
  const dashOffset = circumference - (circumference * goalPct) / 100;
  const remainingMins = Math.max(0, user.dailyGoalMinutes - user.minutesCompletedToday);
  const completedCount = 24 + completedLessons.length;

  return (
    <div className="relative w-full overflow-hidden px-space-md lg:px-space-xl py-space-lg space-y-space-xl max-w-[1440px] mx-auto">
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary-container/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-48 right-0 w-80 h-80 rounded-full bg-secondary-container/10 blur-[140px] pointer-events-none" />

      {/* Welcome & Telemetry Hero */}
      <section className="relative rounded-2xl bg-surface-container-low p-space-md lg:p-space-lg shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container/10 via-transparent to-secondary-container/5 pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
          <div className="space-y-space-xs max-w-2xl">
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-elevated text-secondary font-label-caps text-label-caps uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                Level 4 Developer
              </span>
              <span className="text-text-muted text-label-meta font-label-meta">•</span>
              <span className="text-text-secondary font-label-meta text-label-meta">
                On Track to Complete React
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-text-primary via-primary to-secondary bg-clip-text text-transparent">
                {user.name}
              </span>
            </h1>
            <p className="font-body-default text-body-default text-text-secondary">
              Your telemetry indicates high velocity. 2 modules remain to hit this week's milestone
              target for the {user.role} certificate.
            </p>
            <div className="pt-space-sm flex flex-wrap items-center gap-space-md">
              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-xl bg-gradient-to-b from-primary-container to-accent-blue-end text-text-primary font-title-card text-body-compact shadow-lg shadow-primary-container/20 hover:brightness-110 active:scale-95 transition-all"
              >
                <MaterialIcon name="play_arrow" filled className="text-[20px]" />
                <span>Continue Learning</span>
              </button>
              <div className="flex items-center gap-2 text-text-muted font-label-regular text-label-regular">
                <MaterialIcon name="bolt" className="text-[18px] text-status-success" />
                <span>Current pace: +28m/day faster than average</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-space-md bg-surface-container rounded-xl p-space-md shadow-md">
            <div className="flex items-center gap-space-md pr-space-md">
              <div className="relative flex items-center justify-center w-20 h-20">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
                  <circle
                    className="text-bg-elevated"
                    cx="36"
                    cy="36"
                    fill="none"
                    r="30"
                    stroke="currentColor"
                    strokeWidth="6"
                  />
                  <circle
                    className="text-secondary transition-all duration-500"
                    cx="36"
                    cy="36"
                    fill="none"
                    r="30"
                    stroke="currentColor"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    strokeWidth="6"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(93, 230, 255, 0.4))' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-stat-metric text-stat-metric text-text-primary leading-none">
                    {goalPct}%
                  </span>
                  <span className="font-label-caps text-label-caps text-text-muted mt-0.5">GOAL</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-label-caps text-label-caps text-text-muted uppercase">
                  Daily Learning Goal
                </span>
                <span className="font-headline-sm text-headline-sm text-text-primary mt-0.5">
                  {user.minutesCompletedToday}{' '}
                  <span className="font-label-regular text-label-regular text-text-muted">
                    / {user.dailyGoalMinutes} min
                  </span>
                </span>
                <span className="font-label-meta text-label-meta text-secondary mt-1">
                  {remainingMins} mins to target
                </span>
              </div>
            </div>

            <div className="hidden sm:block w-px h-16 bg-surface-container-highest" />

            <div className="flex flex-col justify-between pl-space-xs">
              <div className="flex items-center justify-between gap-space-md">
                <span className="font-label-caps text-label-caps text-text-muted uppercase">
                  Streak Counter
                </span>
                <span className="px-2 py-0.5 rounded-full bg-status-warning/10 text-status-warning font-label-caps text-label-caps font-semibold">
                  🔥 {user.streakDays}-Day
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <span className="font-headline-sm text-headline-sm text-text-primary">
                  {user.streakDays} Consecutive Days
                </span>
                <div className="flex items-center gap-1.5">
                  {['M', 'T', 'W', 'T'].map((d, idx) => (
                    <span
                      key={idx}
                      className="w-5 h-5 rounded-md bg-status-warning/20 text-status-warning flex items-center justify-center text-[10px] font-bold"
                    >
                      {d}
                    </span>
                  ))}
                  <span className="w-5 h-5 rounded-md bg-status-warning text-on-primary-fixed flex items-center justify-center text-[10px] font-bold shadow-sm">
                    F
                  </span>
                  <span className="w-5 h-5 rounded-md bg-bg-elevated text-text-muted flex items-center justify-center text-[10px]">
                    S
                  </span>
                  <span className="w-5 h-5 rounded-md bg-bg-elevated text-text-muted flex items-center justify-center text-[10px]">
                    S
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 KPI Stat Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-md">
        {[
          { icon: 'school', iconColor: 'text-primary', tag: 'Active', tagColor: 'text-text-muted', val: '4', label: 'Courses Enrolled' },
          { icon: 'pending_actions', iconColor: 'text-secondary', tag: 'Tracking', tagColor: 'text-secondary', val: '3', label: 'Playlists In Progress' },
          { icon: 'task_alt', iconColor: 'text-status-success', tag: 'Mastered', tagColor: 'text-status-success', val: '8', label: 'Playlists Completed' },
          { icon: 'ondemand_video', iconColor: 'text-tertiary', tag: 'Sessions', tagColor: 'text-text-muted', val: String(140 + completedLessons.length), label: 'Videos Watched' },
          { icon: 'timer', iconColor: 'text-primary-fixed', tag: 'Logged', tagColor: 'text-text-muted', val: '48.5', suffix: 'h', label: 'Total Hours' },
          { icon: 'local_fire_department', iconColor: 'text-status-warning', tag: '+12%', tagColor: 'text-status-success', val: String(user.streakDays), suffix: 'd', label: 'Current Streak' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-space-md rounded-xl bg-surface-container hover:bg-bg-hover transition-colors shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className={`p-2 rounded-lg bg-bg-elevated ${stat.iconColor}`}>
                <MaterialIcon name={stat.icon} className="text-[20px]" />
              </span>
              <span className={`font-label-caps text-label-caps uppercase ${stat.tagColor}`}>
                {stat.tag}
              </span>
            </div>
            <div className="mt-space-md">
              <span className="font-stat-metric text-stat-metric text-text-primary block leading-none">
                {stat.val}
                {stat.suffix && (
                  <span className="text-headline-sm font-normal text-text-muted ml-0.5">
                    {stat.suffix}
                  </span>
                )}
              </span>
              <span className="font-label-meta text-label-meta text-text-secondary mt-1 block">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Continue Where You Left Off */}
      <section className="rounded-2xl bg-surface-container p-space-md lg:p-space-lg shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md">
          <div className="flex items-center gap-space-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-success/15 text-status-success font-label-caps text-label-caps">
              <span className="w-2 h-2 rounded-full bg-status-success animate-ping" />
              LIVE SESSION
            </span>
            <span className="font-headline-sm text-headline-sm text-text-primary">
              Continue Where You Left Off
            </span>
          </div>
          <span className="font-label-meta text-label-meta text-text-muted flex items-center gap-1">
            <MaterialIcon name="schedule" className="text-[16px]" />
            Last watched 2 hours ago
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div
            onClick={() => navigate('/my-learning')}
            className="lg:col-span-5 relative group rounded-xl overflow-hidden bg-bg-elevated aspect-video shadow-lg cursor-pointer"
          >
            <SafeImage
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              src={DASHBOARD_HERO_THUMB}
              alt="Complete React JS Mastery Course"
              fallbackLabel="React JS Mastery"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-app via-bg-app/40 to-transparent flex flex-col justify-between p-space-md">
              <div className="flex justify-between items-start">
                <span className="px-2 py-1 rounded-md bg-surface-container/90 text-text-primary font-label-caps text-label-caps uppercase backdrop-blur-sm">
                  4K UHD
                </span>
                <span className="px-2 py-1 rounded-md bg-bg-app/80 text-text-muted font-label-caps text-label-caps backdrop-blur-sm">
                  Lesson 26 of 40
                </span>
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="w-12 h-12 rounded-full bg-primary-container text-text-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                >
                  <MaterialIcon name="play_arrow" filled className="text-[28px]" />
                </button>
                <div className="px-2.5 py-1 rounded-md bg-bg-app/90 font-label-caps text-label-caps text-secondary font-mono">
                  12:35 / 28:40
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-surface-container-highest">
              <div className="h-full bg-gradient-to-r from-secondary to-primary-container w-[44%]" />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-space-md">
            <div className="space-y-space-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label-caps text-label-caps text-primary uppercase">
                  Full Stack Web Development
                </span>
                <span className="text-text-muted text-label-meta font-label-meta">/</span>
                <span className="font-label-caps text-label-caps text-text-muted uppercase">
                  Frontend Track
                </span>
              </div>
              <h2 className="font-headline-md text-headline-md text-text-primary tracking-tight">
                Complete React JS Mastery Course
              </h2>
              <div className="flex items-center gap-space-sm pt-1">
                <span className="font-label-meta text-label-meta text-text-secondary">
                  Instructor: <strong className="text-text-primary font-medium">Academind / Tech Pro</strong>
                </span>
                <span className="w-1 h-1 rounded-full bg-border-strong" />
                <span className="inline-flex items-center gap-1 font-label-meta text-label-meta text-secondary">
                  <MaterialIcon name="verified" className="text-[14px]" />
                  Verified Curriculum
                </span>
              </div>

              <div className="mt-space-md p-space-sm rounded-xl bg-surface-container-high space-y-2">
                <div className="flex items-center justify-between text-body-compact font-body-compact">
                  <span className="text-text-primary font-medium flex items-center gap-2">
                    <MaterialIcon name="play_circle" className="text-[18px] text-secondary" />
                    #26 • React Hooks in Depth: useEffect &amp; Custom Hooks
                  </span>
                  <span className="text-text-muted font-label-meta font-label-meta">44% watched</span>
                </div>
                <div className="w-full bg-bg-app rounded-full h-2 overflow-hidden">
                  <div className="bg-secondary h-2 rounded-full transition-all w-[44%]" />
                </div>
                <div className="flex justify-between items-center font-label-meta text-label-meta text-text-muted">
                  <span>Playlist Progress: {completedCount} of 40 videos completed</span>
                  <span className="text-text-primary font-semibold">
                    {Math.round((completedCount / 40) * 100)}% Total Complete
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <button
                type="button"
                onClick={() => navigate('/my-learning')}
                className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-xl bg-gradient-to-r from-primary-container to-accent-blue-end text-text-primary font-title-card text-body-compact shadow-md hover:brightness-110 active:scale-95 transition-all"
              >
                <MaterialIcon name="play_arrow" filled className="text-[20px]" />
                <span>Resume Learning</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/explore-courses')}
                className="inline-flex items-center gap-2 px-space-md py-2.5 rounded-xl bg-bg-elevated hover:bg-bg-hover text-text-primary font-title-card text-body-compact transition-colors"
              >
                <MaterialIcon name="playlist_play" className="text-[18px]" />
                <span>View Playlist Details</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/my-notes')}
                className="inline-flex items-center gap-2 px-space-md py-2.5 rounded-xl bg-bg-elevated hover:bg-bg-hover text-text-secondary hover:text-text-primary font-title-card text-body-compact transition-colors"
              >
                <MaterialIcon name="edit_note" className="text-[18px]" />
                <span>Jump to Notes</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Stack Developer Roadmap Summary */}
      <section className="rounded-2xl bg-surface-container-low p-space-md lg:p-space-lg relative overflow-hidden shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-md">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MaterialIcon name="alt_route" className="text-[20px] text-tertiary" />
              <span className="font-headline-sm text-headline-sm text-text-primary">
                Full Stack Developer Roadmap
              </span>
            </div>
            <p className="font-label-meta text-label-meta text-text-muted">
              Current Stage:{' '}
              <span className="text-secondary font-medium">Modern Frontend (Stage 2 of 6)</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/my-roadmaps')}
            className="self-start md:self-auto inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-lg bg-bg-elevated text-primary font-body-compact text-body-compact hover:bg-bg-hover transition-colors"
          >
            <span>View Roadmap Journey</span>
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </button>
        </div>

        <div className="space-y-space-sm">
          <div className="flex items-center justify-between font-label-meta text-label-meta">
            <span className="text-text-secondary">Syllabus Completion</span>
            <span className="font-stat-metric text-body-default text-primary font-semibold">
              35% Completed
            </span>
          </div>
          <div className="w-full h-2.5 bg-bg-app rounded-full overflow-hidden p-0.5">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full w-[35%]" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm pt-space-xs">
            <div className="p-space-sm rounded-lg bg-surface-container flex items-center gap-space-sm">
              <MaterialIcon name="check_circle" filled className="text-status-success text-[20px]" />
              <div className="flex flex-col min-w-0">
                <span className="font-title-card text-label-regular text-text-primary truncate">
                  1. HTML &amp; CSS
                </span>
                <span className="font-label-caps text-label-caps text-status-success">COMPLETED</span>
              </div>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container flex items-center gap-space-sm">
              <MaterialIcon name="check_circle" filled className="text-status-success text-[20px]" />
              <div className="flex flex-col min-w-0">
                <span className="font-title-card text-label-regular text-text-primary truncate">
                  2. JS Fundamentals
                </span>
                <span className="font-label-caps text-label-caps text-status-success">COMPLETED</span>
              </div>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container-high flex items-center gap-space-sm ring-1 ring-secondary/40">
              <MaterialIcon name="radio_button_checked" className="text-secondary text-[20px]" />
              <div className="flex flex-col min-w-0">
                <span className="font-title-card text-label-regular text-text-primary truncate">
                  3. React.js Mastery
                </span>
                <span className="font-label-caps text-label-caps text-secondary font-semibold">
                  IN PROGRESS
                </span>
              </div>
            </div>
            <div className="p-space-sm rounded-lg bg-surface-container/60 opacity-60 flex items-center gap-space-sm">
              <MaterialIcon name="lock" className="text-text-muted text-[20px]" />
              <div className="flex flex-col min-w-0">
                <span className="font-title-card text-label-regular text-text-muted truncate">
                  4. Backend API
                </span>
                <span className="font-label-caps text-label-caps text-text-muted">LOCKED</span>
              </div>
            </div>
          </div>

          <div className="mt-space-md p-space-sm rounded-xl bg-bg-app flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <span className="p-1 rounded-md bg-tertiary-container/20 text-tertiary">
                <MaterialIcon name="recommend" className="text-[18px]" />
              </span>
              <span className="font-label-regular text-label-regular text-text-secondary">
                Next Recommended Step:{' '}
                <strong className="text-text-primary font-medium">
                  Master React Query &amp; State Management
                </strong>
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-bg-elevated text-secondary font-label-caps text-label-caps font-semibold">
              Unlocks Stage 3
            </span>
          </div>
        </div>
      </section>

      {/* Weekly Learning Activity + Recent Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-7 space-y-space-md">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                Weekly Learning Activity
              </h3>
              <p className="font-label-meta text-label-meta text-text-muted">
                Minutes spent in focus modes across 7 days
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-surface-container font-label-meta text-label-meta text-text-secondary">
              Avg: 54m/day
            </span>
          </div>

          <div className="rounded-2xl bg-surface-container p-space-md space-y-space-md shadow-md">
            <div className="h-44 w-full flex items-end justify-between gap-2 pt-space-md px-space-xs">
              {WEEKLY_BARS.map((bar) => (
                <div
                  key={bar.day}
                  className={`flex-1 flex flex-col items-center gap-2 group ${bar.dim ? 'opacity-40' : ''}`}
                >
                  <div className="w-full flex items-end justify-center h-32">
                    <div
                      className={`w-full max-w-[36px] rounded-t-md transition-all relative flex flex-col justify-end ${
                        bar.peak
                          ? 'bg-gradient-to-t from-primary-container to-secondary shadow-md'
                          : bar.today
                          ? 'bg-primary-container'
                          : 'bg-bg-elevated group-hover:bg-primary-container/40'
                      }`}
                      style={{ height: `${bar.pct}%` }}
                    >
                      {!bar.dim && (
                        <span
                          className={`${
                            bar.peak ? 'block text-secondary font-bold' : 'hidden group-hover:block text-text-primary'
                          } absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-bg-app text-[11px] font-mono shadow z-20 whitespace-nowrap`}
                        >
                          {bar.minutes}m{bar.peak ? ' 🔥' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-label-caps text-label-caps ${
                      bar.peak
                        ? 'text-secondary font-bold'
                        : bar.today
                        ? 'text-text-primary font-semibold'
                        : 'text-text-muted'
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-space-sm rounded-xl bg-surface-container-low flex items-center justify-between text-label-meta font-label-meta text-text-secondary">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                Peak study window: 20:00 - 22:30 (Late Night Focus)
              </span>
              <span className="text-text-primary font-semibold">Top Performance</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-space-md">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                Recent Activity Feed
              </h3>
              <p className="font-label-meta text-label-meta text-text-muted">
                Real-time learning telemetry
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/learning-history')}
              className="text-primary font-label-meta text-label-meta hover:underline"
            >
              View Log
            </button>
          </div>

          <div className="rounded-2xl bg-surface-container p-space-md space-y-space-sm shadow-md">
            <div className="relative pl-6 pb-space-sm border-l border-border-subtle">
              <span className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-status-success" />
              </span>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-title-card text-body-compact text-text-primary">
                    Completed 'useEffect Basics'
                  </span>
                  <span className="font-label-caps text-label-caps text-text-muted">2h ago</span>
                </div>
                <p className="font-body-compact text-body-compact text-text-secondary">
                  Marked video #25 as completed. Duration: 18m 42s.
                </p>
              </div>
            </div>

            <div className="relative pl-6 pb-space-sm border-l border-border-subtle">
              <span className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-status-warning" />
              </span>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-title-card text-body-compact text-text-primary">
                    Earned '7-Day Streak Badge'
                  </span>
                  <span className="font-label-caps text-label-caps text-text-muted">Yesterday</span>
                </div>
                <p className="font-body-compact text-body-compact text-text-secondary">
                  Maintained consecutive study rhythm. +150 XP rewarded.
                </p>
              </div>
            </div>

            <div className="relative pl-6">
              <span className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
              </span>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-title-card text-body-compact text-text-primary">
                    Saved Timestamp Note at 14:10
                  </span>
                  <span className="font-label-caps text-label-caps text-text-muted">Yesterday</span>
                </div>
                <p className="font-body-compact text-body-compact text-text-secondary">
                  "Dependency arrays trigger cleanup runs on prop alteration."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended For You */}
      <section className="space-y-space-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
          <div>
            <h3 className="font-headline-md text-headline-md text-text-primary tracking-tight">
              Recommended For You
            </h3>
            <p className="font-body-compact text-body-compact text-text-secondary">
              Algorithmic course paths matching your stack velocity and roadmap targets
            </p>
          </div>
          <span className="font-label-caps text-label-caps text-text-muted uppercase">
            Curated by BYTEPATH Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {DASHBOARD_RECOMMENDED.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-surface-container p-space-md flex flex-col justify-between hover:bg-bg-hover transition-all duration-200 group shadow-md"
            >
              <div className="space-y-space-md">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-bg-elevated">
                  <SafeImage
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src={item.thumb}
                    alt={item.title}
                    fallbackLabel={item.author}
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full ${item.badgeCls} font-label-caps text-label-caps font-bold backdrop-blur-sm`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-bg-app/90 font-label-caps text-label-caps text-text-primary">
                    {item.episodes}
                  </div>
                </div>

                <div className="space-y-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-text-muted uppercase">
                      {item.author}
                    </span>
                    <div className="flex items-center gap-1 text-secondary font-label-caps text-label-caps font-semibold">
                      <MaterialIcon name="verified" className="text-[16px]" />
                      <span>{item.qs}</span>
                    </div>
                  </div>
                  <h4 className="font-title-card text-title-card text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <div className="p-2.5 rounded-lg bg-surface-container-low text-label-meta font-label-meta text-text-secondary">
                    <span className="text-secondary font-medium">Why recommended:</span>{' '}
                    {item.reason}
                  </div>
                </div>
              </div>

              <div className="pt-space-md flex items-center justify-between border-t border-border-subtle/50 mt-space-md">
                <span className="font-label-meta text-label-meta text-text-muted">{item.level}</span>
                <button
                  type="button"
                  onClick={() => {
                    showToast(`Enrolled in "${item.title}"`, 'success');
                    navigate('/my-learning');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bg-elevated hover:bg-primary-container hover:text-text-primary text-text-secondary font-body-compact text-body-compact transition-colors"
                >
                  <span>Enroll Track</span>
                  <MaterialIcon name="add" className="text-[16px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
