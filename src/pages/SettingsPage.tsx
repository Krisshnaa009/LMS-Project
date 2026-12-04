import React, { useState } from 'react';
import { MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

export const SettingsPage: React.FC = () => {
  const { user, updateUser, showToast, darkMode, setDarkMode } = useLMS();
  const [activeNav, setActiveNav] = useState<'general' | 'goals' | 'notifications' | 'appearance' | 'security'>('goals');
  const [selectedPreset, setSelectedPreset] = useState<'30' | '60' | '120' | 'custom'>(() => {
    if (user.dailyGoalMinutes === 30) return '30';
    if (user.dailyGoalMinutes === 60) return '60';
    if (user.dailyGoalMinutes === 120) return '120';
    return 'custom';
  });
  const [customMinutes, setCustomMinutes] = useState(user.dailyGoalMinutes);
  const [language, setLanguage] = useState(user.language);
  const [theme, setTheme] = useState(user.theme);
  const [notifications, setNotifications] = useState(user.notifications);
  const [savedBanner, setSavedBanner] = useState(false);

  const activeMinutes =
    selectedPreset === 'custom' ? Math.max(10, Math.min(480, customMinutes)) : Number(selectedPreset);
  const weeklyHours = ((activeMinutes * 7) / 60).toFixed(1);
  const ringPct = Math.min(100, Math.round((activeMinutes / 120) * 100));

  const handleSave = () => {
    updateUser({
      dailyGoalMinutes: activeMinutes,
      language,
      theme,
      notifications,
    });
    setSavedBanner(true);
    showToast('Preferences saved to your BYTEPATH profile', 'success');
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleReset = () => {
    setSelectedPreset('60');
    setCustomMinutes(60);
    setLanguage('en');
    setTheme('system-sync');
    setDarkMode(false);
    setNotifications({ dailyReminder: true, completionAlerts: true, weeklyDigest: false });
    updateUser({
      dailyGoalMinutes: 60,
      language: 'en',
      theme: 'system-sync',
      notifications: { dailyReminder: true, completionAlerts: true, weeklyDigest: false },
    });
    showToast('Settings reset to defaults', 'info');
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-space-lg md:px-margin py-space-xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
        <div>
          <div className="flex items-center gap-space-sm mb-space-xs">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
              Workspace Configuration
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">/</span>
            <span className="font-label-meta text-label-meta text-text-muted">v2.4.0</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            Settings
          </h1>
          <p className="font-body-default text-body-default text-text-secondary mt-space-xs">
            Manage your account, learning goals, and notification preferences.
          </p>
        </div>

        <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-bg-surface text-text-secondary font-label-meta text-label-meta shadow-sm self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-status-success" />
          All preferences synced
        </span>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <aside className="lg:col-span-3 flex flex-col gap-space-xs bg-bg-surface border border-border-subtle rounded-xl p-space-sm shadow-sm lg:sticky lg:top-[96px]">
          <div className="px-space-md py-space-sm">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">
              Categories
            </span>
          </div>
          <nav className="flex flex-col gap-1">
            {(
              [
                { id: 'general', label: 'General & Profile', icon: 'person' },
                { id: 'goals', label: 'Learning Goals', icon: 'target' },
                { id: 'notifications', label: 'Notifications', icon: 'notifications' },
                { id: 'appearance', label: 'Appearance', icon: 'palette' },
                { id: 'security', label: 'Security & Privacy', icon: 'shield' },
              ] as const
            ).map((nav) => {
              const active = activeNav === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setActiveNav(nav.id)}
                  className={`flex items-center gap-space-sm px-space-md py-space-sm rounded-lg transition-colors text-left font-body-compact text-body-compact ${
                    active
                      ? 'bg-bg-hover text-text-primary font-medium shadow-sm'
                      : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                  }`}
                >
                  <MaterialIcon
                    name={nav.icon}
                    filled={active}
                    className={`text-[20px] ${active ? 'text-primary-container' : ''}`}
                  />
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-space-md p-space-md rounded-lg bg-bg-elevated">
            <div className="flex items-center justify-between mb-space-xs">
              <span className="font-label-caps text-label-caps text-text-muted uppercase">
                Current Streak
              </span>
              <span className="font-label-caps text-label-caps text-status-warning">
                {user.streakDays} Days
              </span>
            </div>
            <p className="font-body-compact text-body-compact text-text-secondary">
              You are on track to hit your{' '}
              <span className="text-text-primary font-medium">{activeMinutes}m</span> daily goal.
            </p>
          </div>
        </aside>

        {/* Right Panel */}
        <div className="lg:col-span-9 flex flex-col gap-space-xl">
          {/* Learning Goals & Preferences */}
          <section className="relative overflow-hidden bg-bg-surface border border-border-subtle rounded-xl p-space-lg md:p-space-xl shadow-sm">
            <div className="hidden dark:block pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary-container/10 blur-3xl" />
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pb-space-lg">
              <div>
                <span className="font-label-caps text-label-caps text-primary uppercase">
                  01 / Study Cadence
                </span>
                <h2 className="font-headline-md text-headline-md text-text-primary mt-space-xs">
                  Learning Goals &amp; Preferences
                </h2>
                <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
                  Calibrate your daily study commitment and curriculum language.
                </p>
              </div>

              <div className="flex items-center gap-space-md bg-bg-elevated px-space-md py-space-sm rounded-xl shadow-sm">
                <svg className="w-10 h-10 text-secondary flex-shrink-0" viewBox="0 0 36 36">
                  <path
                    className="text-surface-container-highest"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-secondary transition-all duration-300"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${ringPct}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <div className="flex flex-col">
                  <span className="font-stat-metric text-headline-sm text-text-primary leading-none">
                    {weeklyHours} hrs
                  </span>
                  <span className="font-label-meta text-label-meta text-text-muted mt-1">
                    Weekly target
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-space-md">
              <label className="block font-title-card text-title-card text-text-primary mb-space-xs">
                Daily Learning Target
              </label>
              <p className="font-body-compact text-body-compact text-text-secondary mb-space-md">
                Choose how much time you want to dedicate to hands-on coding and video lessons each
                day.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
                {(
                  [
                    { id: '30', title: '30m', sub: 'Light • 3.5h / wk' },
                    { id: '60', title: '60m', sub: 'Recommended • 7h / wk' },
                    { id: '120', title: '120m', sub: 'Intensive • 14h / wk' },
                    { id: 'custom', title: 'Custom', sub: 'Set exact minutes' },
                  ] as const
                ).map((preset) => {
                  const active = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`flex flex-col items-start p-space-md rounded-xl transition-all text-left border ${
                        active
                          ? 'bg-primary-container border-primary-container text-white shadow-md'
                          : 'bg-bg-elevated border-border-subtle text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span
                          className={`font-stat-metric text-headline-md ${
                            active ? 'text-white' : 'text-text-primary'
                          }`}
                        >
                          {preset.title}
                        </span>
                        {active && (
                          <MaterialIcon name="check_circle" filled className="text-[18px] text-white" />
                        )}
                      </div>
                      <span
                        className={`font-label-meta text-label-meta mt-1 ${
                          active ? 'text-white/85' : 'text-text-muted'
                        }`}
                      >
                        {preset.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedPreset === 'custom' && (
                <div className="mt-space-md p-space-md rounded-xl bg-bg-elevated flex items-center gap-space-md">
                  <label className="font-body-compact text-body-compact text-text-secondary">
                    Custom daily minutes:
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={480}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(Number(e.target.value) || 60)}
                    className="w-28 h-10 px-space-md bg-bg-app rounded-lg text-text-primary font-body-compact text-body-compact focus:outline-none"
                  />
                  <span className="font-label-meta text-label-meta text-text-muted">min / day</span>
                </div>
              )}
            </div>

            <div className="mt-space-xl pt-space-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg items-center">
                <div>
                  <label className="block font-title-card text-title-card text-text-primary">
                    Preferred Learning Language
                  </label>
                  <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
                    Used for course subtitles, documentation links, and AI code explanations.
                  </p>
                </div>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full h-11 px-space-md bg-bg-app rounded-lg text-text-primary font-body-compact text-body-compact appearance-none cursor-pointer focus:outline-none shadow-sm"
                  >
                    <option value="en">English (US)</option>
                    <option value="en-gb">English (UK)</option>
                    <option value="es">Español</option>
                    <option value="de">Deutsch</option>
                    <option value="ja">日本語</option>
                  </select>
                  <MaterialIcon
                    name="expand_more"
                    className="absolute right-space-md top-1/2 -translate-y-1/2 text-text-muted pointer-events-none text-[20px]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Notification Toggles */}
          <section className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg md:p-space-xl shadow-sm">
            <div className="mb-space-lg">
              <span className="font-label-caps text-label-caps text-secondary uppercase">
                02 / Alerts &amp; Digests
              </span>
              <h2 className="font-headline-md text-headline-md text-text-primary mt-space-xs">
                Notifications
              </h2>
              <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
                Control when and how BYTEPATH nudges you to stay consistent.
              </p>
            </div>

            <div className="flex flex-col gap-space-sm">
              {(
                [
                  {
                    key: 'dailyReminder',
                    icon: 'alarm',
                    iconCls: 'text-secondary',
                    title: 'Daily study reminder',
                    desc: 'Receive a gentle ping at 19:00 if your daily target isn’t met yet.',
                  },
                  {
                    key: 'completionAlerts',
                    icon: 'playlist_add_check',
                    iconCls: 'text-primary',
                    title: 'Playlist completion alerts',
                    desc: 'Celebrate milestones and unlock next-step roadmap recommendations.',
                  },
                  {
                    key: 'weeklyDigest',
                    icon: 'summarize',
                    iconCls: 'text-tertiary',
                    title: 'Weekly progress digest',
                    desc: 'A Monday morning summary of hours logged, streaks, and completed modules.',
                  },
                ] as const
              ).map((item) => {
                const checked = notifications[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-space-md p-space-md rounded-xl bg-bg-elevated border border-border-subtle"
                  >
                    <div className="flex items-start gap-space-md min-w-0">
                      <div className={`p-space-sm rounded-lg bg-bg-surface flex-shrink-0 ${item.iconCls}`}>
                        <MaterialIcon name={item.icon} className="text-[20px]" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-title-card text-title-card text-text-primary">
                          {item.title}
                        </p>
                        <p className="font-body-compact text-body-compact text-text-secondary">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() =>
                        setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none ${
                        checked ? 'bg-primary-container' : 'bg-surface-container-highest'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full shadow-sm transition duration-200 mt-0.5 ml-0.5 ${
                          checked ? 'translate-x-5 bg-white' : 'translate-x-0 bg-white dark:bg-text-secondary'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Theme Selector */}
          <section className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg md:p-space-xl shadow-sm">
            <div className="mb-space-lg">
              <span className="font-label-caps text-label-caps text-tertiary uppercase">
                03 / Interface
              </span>
              <h2 className="font-headline-md text-headline-md text-text-primary mt-space-xs">
                Theme
              </h2>
              <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
                Switch the entire website between Clean White Mode and Dark Mode.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              {(
                [
                  {
                    id: 'white',
                    isDark: false,
                    title: 'Clean White Mode',
                    sub: 'Pure white cards & black text',
                    canvasCls: 'bg-[#FFFFFF] border border-[#E5E7EB]',
                    dotCls: 'bg-[#0B63CE]',
                    sideCls: 'bg-[#FFFFFF] border border-[#E5E7EB]',
                    cardCls: 'bg-[#FFFFFF] border border-[#E5E7EB]',
                  },
                  {
                    id: 'dark',
                    isDark: true,
                    title: 'Dark Mode',
                    sub: 'Dark background (#0F0F0F) & white text',
                    canvasCls: 'bg-[#0F0F0F] border border-[#333333]',
                    dotCls: 'bg-[#60A5FA]',
                    sideCls: 'bg-[#121212] border border-[#333333]',
                    cardCls: 'bg-[#171717] border border-[#333333]',
                  },
                ] as const
              ).map((t) => {
                const active = darkMode === t.isDark;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setDarkMode(t.isDark);
                      setTheme(t.isDark ? 'command-dark' : 'system-sync');
                      showToast(t.isDark ? 'Switched to Dark Mode' : 'Switched to White Mode', 'info');
                    }}
                    className={`flex flex-col p-space-md rounded-xl text-left transition-all border ${
                      active
                        ? 'bg-bg-hover border-primary shadow-sm'
                        : 'bg-bg-surface border-border-subtle hover:bg-bg-elevated'
                    }`}
                  >
                    <div
                      className={`w-full h-20 rounded-lg p-space-sm flex flex-col justify-between mb-space-md ${t.canvasCls}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${t.dotCls}`} />
                        <span className="w-10 h-1.5 rounded-full bg-slate-300/60" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`w-8 h-6 rounded ${t.sideCls}`} />
                        <span className={`flex-1 h-6 rounded ${t.cardCls}`} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`font-title-card text-body-compact font-semibold ${
                          active ? 'text-text-primary' : 'text-text-secondary'
                        }`}
                      >
                        {t.title}
                      </span>
                      <MaterialIcon
                        name="check_circle"
                        filled={active}
                        className={`text-[18px] ${
                          active ? 'text-primary-container' : 'text-text-muted opacity-0'
                        }`}
                      />
                    </div>
                    <span
                      className={`font-label-meta text-label-meta mt-1 ${
                        active ? 'text-primary' : 'text-text-muted'
                      }`}
                    >
                      {active ? 'Active' : t.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm">
            <p
              className={`font-body-compact text-body-compact ${
                savedBanner ? 'text-status-success' : 'text-text-secondary'
              }`}
            >
              {savedBanner
                ? 'Preferences saved to your BYTEPATH profile.'
                : 'Changes apply immediately to your workspace telemetry.'}
            </p>
            <div className="flex items-center gap-space-md w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="px-space-lg py-2.5 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact font-medium transition-colors"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-space-xl py-2.5 rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold shadow-sm hover:opacity-95 active:translate-y-px transition-all flex items-center gap-space-xs"
              >
                <MaterialIcon name="save" className="text-[18px]" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <section className="bg-surface-container-low border border-border-subtle rounded-xl p-space-lg md:p-space-xl shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <div>
                <div className="flex items-center gap-space-xs text-status-error mb-space-xs">
                  <MaterialIcon name="warning" className="text-[18px]" />
                  <span className="font-label-caps text-label-caps uppercase">Danger Zone</span>
                </div>
                <h3 className="font-title-card text-title-card text-text-primary">Delete Account</h3>
                <p className="font-body-compact text-body-compact text-text-secondary mt-space-xs">
                  Permanently remove your BYTEPATH profile, roadmaps, and learning history. This
                  action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast('Account deletion requires email confirmation (disabled in demo)', 'warning')
                }
                className="flex-shrink-0 px-space-lg py-2.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#DC2626] border border-red-200 dark:bg-red-950/40 dark:hover:bg-red-950/70 dark:text-red-400 dark:border-red-900/50 font-body-compact text-body-compact font-medium transition-colors"
              >
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
