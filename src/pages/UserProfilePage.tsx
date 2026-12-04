import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { PROFILE_PORTRAIT_URL } from '../data/lmsData';

export const UserProfilePage: React.FC = () => {
  const { user, updateUser, completedLessons, showToast } = useLMS();
  const [modalOpen, setModalOpen] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editGoal, setEditGoal] = useState(user.goal);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: editName.trim() || user.name,
      goal: editGoal.trim() || user.goal,
    });
    setModalOpen(false);
    showToast('Profile updated', 'success');
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-space-lg py-space-xl flex flex-col gap-space-xl">
      {/* Top Profile Header Card */}
      <section className="relative overflow-hidden rounded-xl bg-bg-surface border border-border-subtle shadow-sm p-space-xl">
        <div className="hidden dark:block pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-container/10 blur-3xl" />
        <div className="hidden dark:block pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-tertiary-container/10 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
          <div className="flex flex-col sm:flex-row sm:items-center gap-space-lg min-w-0">
            <div className="relative flex-shrink-0 w-24 h-24">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle
                  className="text-bg-elevated"
                  cx="50"
                  cy="50"
                  fill="none"
                  r="46"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <circle
                  className="text-secondary"
                  cx="50"
                  cy="50"
                  fill="none"
                  r="46"
                  stroke="currentColor"
                  strokeDasharray="289"
                  strokeDashoffset="72"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
              </svg>
              <SafeImage
                alt={user.name}
                className="absolute inset-2 w-20 h-20 rounded-full object-cover shadow-md"
                src={PROFILE_PORTRAIT_URL}
              />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-bg-elevated text-secondary font-label-caps text-label-caps shadow-sm whitespace-nowrap">
                LVL 4
              </span>
            </div>

            <div className="flex flex-col min-w-0 gap-space-xs">
              <div className="flex flex-wrap items-center gap-space-sm">
                <h1 className="font-headline-lg text-headline-lg text-text-primary truncate">
                  {user.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-container/15 text-tertiary font-label-caps text-label-caps">
                  <MaterialIcon name="verified" filled className="text-[14px]" />
                  PRO APPRENTICE
                </span>
              </div>
              <p className="font-body-default text-body-default text-text-secondary">
                {user.role} • Level 4 Developer
              </p>
              <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs mt-space-xs">
                <span className="inline-flex items-center gap-1.5 font-label-meta text-label-meta text-text-muted">
                  <MaterialIcon name="mail" className="text-[16px] text-primary" />
                  {user.email}
                </span>
                <span className="inline-flex items-center gap-1.5 font-label-meta text-label-meta text-text-muted">
                  <MaterialIcon name="calendar_today" className="text-[16px] text-secondary" />
                  Joined January 2025
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-space-sm flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditName(user.name);
                setEditGoal(user.goal);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-space-lg py-2.5 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold shadow-sm hover:brightness-110 active:translate-y-px transition-all cursor-pointer"
            >
              <MaterialIcon name="edit" className="text-[18px]" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2-Column Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-space-xl">
          {/* Learning Identity */}
          <section className="rounded-xl bg-bg-surface border border-border-subtle shadow-sm p-space-lg flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <MaterialIcon name="badge" className="text-[20px] text-primary" />
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Learning Identity
                </h2>
              </div>
              <span className="font-label-caps text-label-caps text-text-muted">01 / PROFILE</span>
            </div>

            <div className="flex flex-col gap-space-md">
              <div className="rounded-lg bg-bg-elevated p-space-md flex items-center justify-between gap-space-md">
                <div className="flex flex-col min-w-0">
                  <span className="font-label-caps text-label-caps text-text-muted uppercase">
                    Skill Level
                  </span>
                  <span className="font-title-card text-title-card text-text-primary mt-0.5 truncate">
                    Beginner to Intermediate
                  </span>
                </div>
                <MaterialIcon name="trending_up" className="text-[22px] text-secondary flex-shrink-0" />
              </div>
              <div className="rounded-lg bg-bg-elevated p-space-md flex items-center justify-between gap-space-md">
                <div className="flex flex-col min-w-0">
                  <span className="font-label-caps text-label-caps text-text-muted uppercase">
                    Primary Goal
                  </span>
                  <span className="font-title-card text-title-card text-text-primary mt-0.5 truncate">
                    {user.goal}
                  </span>
                </div>
                <MaterialIcon name="flag" className="text-[22px] text-tertiary flex-shrink-0" />
              </div>
            </div>

            <div className="flex flex-col gap-space-sm">
              <span className="font-label-caps text-label-caps text-text-muted uppercase">
                Core Interests
              </span>
              <div className="flex flex-wrap gap-space-sm">
                {[
                  { label: 'React.js', cls: 'text-primary' },
                  { label: 'Node.js', cls: 'text-secondary' },
                  { label: 'TypeScript', cls: 'text-primary' },
                  { label: 'PostgreSQL', cls: 'text-tertiary' },
                  { label: 'Tailwind CSS', cls: 'text-secondary' },
                ].map((tag) => (
                  <span
                    key={tag.label}
                    className={`px-3 py-1.5 rounded-full bg-bg-elevated font-label-meta text-label-meta hover:bg-bg-hover transition-colors cursor-default ${tag.cls}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Active Roadmap */}
          <section className="relative overflow-hidden rounded-xl bg-bg-surface border border-border-subtle shadow-sm p-space-lg flex flex-col gap-space-lg">
            <div className="hidden dark:block pointer-events-none -mt-12 -mr-12 absolute top-0 right-0 w-40 h-40 rounded-full bg-secondary/10 blur-2xl" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <MaterialIcon name="account_tree" className="text-[20px] text-secondary" />
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Active Roadmap
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary font-label-caps text-label-caps">
                IN PROGRESS
              </span>
            </div>

            <div className="relative z-10 rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-md">
              <div className="flex items-start justify-between gap-space-md">
                <div className="flex flex-col min-w-0">
                  <span className="font-label-caps text-label-caps text-text-muted uppercase">
                    Current Track
                  </span>
                  <h3 className="font-headline-md text-headline-md text-text-primary mt-0.5">
                    Full Stack Web Development
                  </h3>
                </div>
                <span className="font-stat-metric text-stat-metric text-secondary flex-shrink-0">
                  35%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-bg-app overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-secondary to-primary-container transition-all duration-500 w-[35%]" />
              </div>
              <div className="flex items-center justify-between text-text-secondary font-label-meta text-label-meta">
                <span>7 of 20 modules completed</span>
                <span className="text-primary font-semibold">Next: REST APIs with Express</span>
              </div>
            </div>

            <Link
              to="/my-roadmaps"
              className="relative z-10 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact font-medium transition-colors"
            >
              <span>Continue Roadmap</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </Link>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7 flex flex-col gap-space-xl">
          <section className="rounded-xl bg-bg-surface border border-border-subtle shadow-sm p-space-lg flex flex-col gap-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <MaterialIcon name="monitoring" className="text-[20px] text-secondary" />
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Learning Statistics
                </h2>
              </div>
              <span className="font-label-caps text-label-caps text-text-muted">LAST 30 DAYS</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
              <div className="rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-xs">
                <MaterialIcon name="schedule" className="text-[20px] text-primary" />
                <span className="font-stat-metric text-stat-metric text-text-primary mt-space-xs">
                  48.5h
                </span>
                <span className="font-label-meta text-label-meta text-text-muted">Total Time</span>
              </div>
              <div className="rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-xs">
                <MaterialIcon name="play_circle" className="text-[20px] text-secondary" />
                <span className="font-stat-metric text-stat-metric text-text-primary mt-space-xs">
                  {140 + completedLessons.length}
                </span>
                <span className="font-label-meta text-label-meta text-text-muted">
                  Videos Watched
                </span>
              </div>
              <div className="rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-xs">
                <MaterialIcon name="playlist_add_check" className="text-[20px] text-status-success" />
                <span className="font-stat-metric text-stat-metric text-text-primary mt-space-xs">
                  8
                </span>
                <span className="font-label-meta text-label-meta text-text-muted">
                  Playlists Completed
                </span>
              </div>
              <div className="rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-xs">
                <MaterialIcon
                  name="local_fire_department"
                  filled
                  className="text-[20px] text-status-warning"
                />
                <span className="font-stat-metric text-stat-metric text-status-warning mt-space-xs">
                  {user.streakDays}-Day
                </span>
                <span className="font-label-meta text-label-meta text-text-muted">
                  Current Streak
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-bg-elevated p-space-md flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-caps text-label-caps text-text-muted uppercase">
                  Weekly Focus Cadence (Hours)
                </span>
                <span className="font-label-meta text-label-meta text-secondary">
                  +14% vs last week
                </span>
              </div>
              <svg className="w-full h-24 text-primary" fill="none" viewBox="0 0 350 70">
                <rect fill="currentColor" height="24" opacity="0.35" rx="4" width="28" x="10" y="38" />
                <rect fill="currentColor" height="38" opacity="0.55" rx="4" width="28" x="60" y="24" />
                <rect fill="currentColor" height="32" opacity="0.45" rx="4" width="28" x="110" y="30" />
                <rect fill="currentColor" height="50" opacity="0.85" rx="4" width="28" x="160" y="12" />
                <rect fill="currentColor" height="44" opacity="0.7" rx="4" width="28" x="210" y="18" />
                <rect className="text-secondary" fill="currentColor" height="54" rx="4" width="28" x="260" y="8" />
                <rect fill="currentColor" height="34" opacity="0.5" rx="4" width="28" x="310" y="28" />
              </svg>
              <div className="flex justify-between px-3 font-label-caps text-label-caps text-text-muted">
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
                <span className="text-secondary">SAT</span>
                <span>SUN</span>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-bg-surface border border-border-subtle shadow-sm p-space-lg flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <MaterialIcon name="history" className="text-[20px] text-tertiary" />
                <h2 className="font-headline-sm text-headline-sm text-text-primary">
                  Recent Activity
                </h2>
              </div>
              <Link
                to="/learning-history"
                className="font-label-meta text-label-meta text-primary hover:underline"
              >
                View full log
              </Link>
            </div>

            <div className="flex flex-col gap-space-sm">
              {[
                {
                  icon: 'check_circle',
                  iconWrap: 'bg-status-success/15 text-status-success',
                  title: 'Completed "Async/Await & Promises Deep Dive"',
                  sub: 'Modern JavaScript Mastery • 32m video',
                  time: '2h ago',
                },
                {
                  icon: 'edit_note',
                  iconWrap: 'bg-secondary/15 text-secondary',
                  title: 'Saved 3 code snippets to TypeScript Notes',
                  sub: 'Generics & Utility Types',
                  time: 'Yesterday',
                },
                {
                  icon: 'military_tech',
                  iconWrap: 'bg-tertiary-container/15 text-tertiary',
                  title: 'Unlocked "5-Day Consistency" Badge',
                  sub: 'Reached daily 60m target 5 days in a row',
                  time: '2d ago',
                },
              ].map((a) => (
                <div
                  key={a.title}
                  className="rounded-lg bg-bg-elevated p-space-md flex items-center justify-between gap-space-md hover:bg-bg-hover transition-colors"
                >
                  <div className="flex items-center gap-space-md min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${a.iconWrap}`}
                    >
                      <MaterialIcon name={a.icon} className="text-[20px]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-card text-body-compact text-text-primary truncate">
                        {a.title}
                      </span>
                      <span className="font-label-meta text-label-meta text-text-muted truncate">
                        {a.sub}
                      </span>
                    </div>
                  </div>
                  <span className="font-label-meta text-label-meta text-text-muted flex-shrink-0">
                    {a.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-app/80 backdrop-blur-sm p-space-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-bg-surface shadow-xl p-space-lg flex flex-col gap-space-lg border border-border-subtle"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">Edit Profile</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <form onSubmit={handleSave} className="flex flex-col gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-caps text-label-caps text-text-muted uppercase">
                  Display Name
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-space-md py-2.5 rounded-lg bg-bg-app text-text-primary font-body-compact text-body-compact focus:outline-none border border-border-subtle focus:border-primary-container"
                />
              </div>
              <div className="flex flex-col gap-space-xs">
                <label className="font-label-caps text-label-caps text-text-muted uppercase">
                  Primary Goal
                </label>
                <input
                  value={editGoal}
                  onChange={(e) => setEditGoal(e.target.value)}
                  className="w-full px-space-md py-2.5 rounded-lg bg-bg-app text-text-primary font-body-compact text-body-compact focus:outline-none border border-border-subtle focus:border-primary-container"
                />
              </div>
              <div className="flex items-center justify-end gap-space-sm mt-space-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-space-md py-2 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-secondary font-body-compact text-body-compact transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-space-lg py-2 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold shadow-sm hover:brightness-110 transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
