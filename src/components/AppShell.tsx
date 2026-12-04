import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useLMS } from '../context/LMSContext';
import { BRAND_LOGO_URL, COURSE_TOP_10_PLAYLISTS, TOP_PLAYLISTS, USER_AVATAR_URL } from '../data/lmsData';
import { CompareModal, MaterialIcon, SafeImage } from './MediaElements';

const CORE_NAV = [
  { path: '/overview', label: 'Dashboard', icon: 'home' },
  { path: '/explore-courses', label: 'My Courses', icon: 'menu_book' },
  { path: '/my-learning', label: 'My Learning', icon: 'cast_for_education' },
  { path: '/my-roadmaps', label: 'My Roadmaps', icon: 'account_tree' },
  { path: '/top-playlists', label: 'Top Playlists', icon: 'playlist_play' },
  { path: '/recommendations', label: 'Skill Center', icon: 'psychology' },
];

const WORKSPACE_NAV = [
  { path: '/my-notes', label: 'My Notes', icon: 'edit_note' },
  { path: '/bookmarks', label: 'Bookmarks', icon: 'bookmark' },
  { path: '/learning-history', label: 'Learning History', icon: 'history' },
  { path: '/achievements', label: 'Achievements', icon: 'military_tech' },
];

const FOOTER_NAV = [
  { path: '/settings', label: 'Settings', icon: 'settings' },
  { path: '/help-support', label: 'Help & Support', icon: 'help' },
];

export const AppShell: React.FC = () => {
  const { user, toast, notes, completedLessons, showToast, darkMode, toggleDarkMode } = useLMS();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setNotifOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const firstName = user.name.split(' ')[0] || user.name;
  const xpAmount = 240 + completedLessons.length * 25;

  const allNavItems = [
    ...CORE_NAV,
    ...WORKSPACE_NAV,
    ...FOOTER_NAV,
    { path: '/profile', label: 'User Profile', icon: 'person' },
  ];

  const searchableItems = [
    ...allNavItems.map((n) => ({
      id: `nav-${n.path}`,
      title: n.label,
      subtitle: 'Page Navigation',
      path: n.path,
      icon: n.icon,
    })),
    ...TOP_PLAYLISTS.map((p) => ({
      id: `pl-${p.id}`,
      title: p.title,
      subtitle: `${p.instructor} • ${p.domain} • ${p.durationLabel}`,
      path: '/top-playlists',
      icon: 'playlist_play',
    })),
    ...COURSE_TOP_10_PLAYLISTS.slice(0, 5).map((c) => ({
      id: `c10-${c.id}`,
      title: c.title,
      subtitle: `${c.instructor} • Quality ${c.qualityScore}/100`,
      path: '/explore-courses',
      icon: 'explore',
    })),
    ...notes.map((note) => ({
      id: `note-${note.id}`,
      title: note.title,
      subtitle: `${note.course} • ${note.timestampOrModule}`,
      path: '/my-notes',
      icon: 'edit_note',
    })),
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors bg-bg-hover text-primary font-semibold text-[14px]'
      : 'flex items-center gap-3 px-4 py-2.5 rounded-xl text-text-secondary hover:bg-bg-elevated hover:text-text-primary transition-colors font-medium text-[14px]';

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full bg-bg-sidebar">
      <div className="flex flex-col flex-1">
        <div className="h-[68px] px-5 flex items-center justify-between border-b border-border-subtle">
          <Link to="/overview" className="flex items-center gap-2.5 min-w-0">
            <SafeImage
              alt="BYTEPATH Logo"
              className="h-8 w-8 rounded-lg object-contain flex-shrink-0"
              src={BRAND_LOGO_URL}
            />
            {!sidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-headline-sm text-[17px] font-bold tracking-tight text-text-primary leading-none truncate">
                  BYTEPATH
                </span>
                <span className="text-[10px] font-semibold text-text-muted mt-1 tracking-wider truncate">
                  LEARN • BUILD
                </span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
            aria-label="Toggle sidebar"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <MaterialIcon name="menu" className="text-[20px]" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {!sidebarCollapsed && (
            <div className="px-3 pb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Learning
              </span>
            </div>
          )}

          {CORE_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <MaterialIcon name={item.icon} className="text-[20px] flex-shrink-0" />
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}

          {!sidebarCollapsed && (
            <div className="pt-4 pb-1.5 px-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                Workspace
              </span>
            </div>
          )}

          {WORKSPACE_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <MaterialIcon name={item.icon} className="text-[20px] flex-shrink-0" />
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-3 border-t border-border-subtle bg-bg-sidebar">
        <div className="space-y-1 mb-3">
          {FOOTER_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <MaterialIcon name={item.icon} className="text-[20px] flex-shrink-0" />
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </div>

        {!sidebarCollapsed && (
          <Link
            to="/profile"
            className="p-2.5 rounded-xl bg-surface-container-low border border-border-subtle hover:border-border-strong transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-border-strong"
                src={USER_AVATAR_URL}
              />
              <div className="min-w-0 flex flex-col">
                <span className="text-[13px] text-text-primary font-semibold truncate leading-tight">
                  {user.name}
                </span>
                <span className="text-[11px] text-text-muted truncate leading-tight">
                  {user.role}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-status-warning/15 text-status-warning font-semibold whitespace-nowrap">
              {user.streakDays}d 🔥
            </span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-app text-text-primary transition-colors duration-200">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-screen ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        } bg-bg-sidebar border-r border-border-subtle z-50 flex-col justify-between overflow-y-auto transition-all duration-200`}
      >
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-64 h-full bg-bg-sidebar border-r border-border-subtle overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      <div
        className={
          sidebarCollapsed
            ? 'lg:pl-20 transition-all duration-200'
            : 'lg:pl-64 transition-all duration-200'
        }
      >
        {/* Top Header Bar */}
        <header
          className={`fixed top-0 left-0 ${
            sidebarCollapsed ? 'lg:left-20' : 'lg:left-64'
          } right-0 h-[68px] bg-[#0B63CE] dark:bg-[#171717] dark:border-b dark:border-[#333333] text-white z-40 px-4 lg:px-7 flex items-center justify-between gap-4 shadow-sm transition-all duration-200`}
        >
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Open navigation menu"
            >
              <MaterialIcon name="menu" className="text-[22px]" />
            </button>

            <button
              type="button"
              onClick={() => {
                showToast('Pro Plan active — Full-Stack Advance unlocked', 'info');
                navigate('/settings');
              }}
              className="px-4 sm:px-5 py-2 rounded-full bg-[#EEA236] hover:bg-[#DF9227] text-white text-xs sm:text-[13px] font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              Get Subscription
            </button>

            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[13px] font-semibold text-white">Current Plan</span>
              <span className="text-[11px] text-white/75">6 Month Advance</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark / White Mode Switch Button */}
            <button
              type="button"
              onClick={() => {
                toggleDarkMode();
                showToast(
                  darkMode ? 'Switched to White Mode' : 'Switched to Dark Mode',
                  'info'
                );
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-white/90 text-[#0B63CE] dark:bg-bg-elevated dark:hover:bg-bg-hover dark:text-text-primary text-xs font-semibold transition-colors shadow-sm"
              aria-label={darkMode ? 'Switch to White Mode' : 'Switch to Dark Mode'}
              title={darkMode ? 'Switch to White Mode' : 'Switch to Dark Mode'}
            >
              <MaterialIcon
                name={darkMode ? 'light_mode' : 'dark_mode'}
                className="text-[16px]"
              />
              <span className="hidden sm:inline">{darkMode ? 'White Mode' : 'Dark Mode'}</span>
            </button>

            {/* Quick Search Pill */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 dark:bg-bg-elevated dark:hover:bg-bg-hover text-white dark:text-text-primary text-xs transition-colors"
              aria-label="Quick search"
            >
              <MaterialIcon name="search" className="text-[17px]" />
              <span className="opacity-90">Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/20 dark:bg-bg-app text-[10px] font-semibold">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-full text-white/90 hover:bg-white/10 transition-colors"
              aria-label="Quick search"
            >
              <MaterialIcon name="search" className="text-[20px]" />
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileMenuOpen(false);
                }}
                className="relative p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Notifications"
              >
                <MaterialIcon name="notifications" filled className="text-[21px]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FBBF24] ring-2 ring-[#0B63CE] dark:ring-bg-sidebar" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl p-2 z-50 space-y-1 text-text-primary">
                  <div className="px-3 py-2 flex items-center justify-between border-b border-border-subtle">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Notifications
                    </span>
                    <span className="text-xs font-medium text-primary">3 unread</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/achievements')}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-bg-elevated transition-colors"
                  >
                    <p className="text-[13px] text-text-primary font-semibold">
                      {user.streakDays}-Day Streak Unlocked!
                    </p>
                    <p className="text-xs text-text-muted">
                      {Math.max(0, user.dailyGoalMinutes - user.minutesCompletedToday)} mins left to reach today's goal.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/my-learning')}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-bg-elevated transition-colors"
                  >
                    <p className="text-[13px] text-text-primary font-semibold">
                      Instructor replied in Lesson #26
                    </p>
                    <p className="text-xs text-text-muted">
                      TechDev Academy answered your AbortController thread.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/recommendations')}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-bg-elevated transition-colors"
                  >
                    <p className="text-[13px] text-text-primary font-semibold">
                      New Node.js Roadmap Module Ready
                    </p>
                    <p className="text-xs text-text-muted">Unlocks Stage 3 prerequisites.</p>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('/help-support')}
              className="hidden sm:inline-flex p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Messages and support"
              title="Help & Support"
            >
              <MaterialIcon name="mail" filled className="text-[20px]" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/learning-history')}
              className="hidden sm:inline-flex p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Learning schedule and history"
              title="Learning History"
            >
              <MaterialIcon name="calendar_today" className="text-[19px]" />
            </button>

            {/* XP / Points Badges in Top Bar */}
            <div className="hidden xl:flex items-center gap-4 pl-2 border-l border-white/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <span className="inline-flex items-center justify-center w-6 h-5 rounded bg-[#4ADE80]/25 text-[#86EFAC]">
                  <MaterialIcon name="payments" className="text-[16px]" />
                </span>
                <span>{xpAmount}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <span className="inline-flex items-center justify-center w-6 h-5 rounded bg-[#FBBF24]/25 text-[#FDE047]">
                  <MaterialIcon name="monetization_on" filled className="text-[16px]" />
                </span>
                <span>{user.streakDays} PTS</span>
              </div>
            </div>

            {/* Profile Dropdown */}
            <div className="relative pl-1">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer group py-1 px-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <SafeImage
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-white/40"
                  src={USER_AVATAR_URL}
                />
                <span className="hidden sm:inline text-[13px] font-medium text-white">
                  Hi, {firstName}
                </span>
                <MaterialIcon
                  name="expand_more"
                  className="text-[18px] text-white/80 group-hover:text-white transition-colors"
                />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl p-1.5 z-50 space-y-1 text-text-primary">
                  <div className="px-3 py-2 border-b border-border-subtle">
                    <p className="text-[13px] font-semibold text-text-primary truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-text-muted truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/profile')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-bg-elevated text-text-secondary hover:text-text-primary text-[13px]"
                  >
                    <MaterialIcon name="person" className="text-[18px]" />
                    <span>User Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/achievements')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-bg-elevated text-text-secondary hover:text-text-primary text-[13px]"
                  >
                    <MaterialIcon name="military_tech" className="text-[18px]" />
                    <span>Achievements</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleDarkMode}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-bg-elevated text-text-secondary hover:text-text-primary text-[13px]"
                  >
                    <span className="flex items-center gap-2">
                      <MaterialIcon
                        name={darkMode ? 'light_mode' : 'dark_mode'}
                        className="text-[18px]"
                      />
                      <span>{darkMode ? 'Switch to White Mode' : 'Switch to Dark Mode'}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/settings')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-bg-elevated text-text-secondary hover:text-text-primary text-[13px]"
                  >
                    <MaterialIcon name="settings" className="text-[18px]" />
                    <span>Settings</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="relative pt-[68px] bg-bg-app min-h-screen transition-colors duration-200">
          <div className="flex flex-col w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Quick Search Modal (Cmd+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-900/50 backdrop-blur-sm p-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border-subtle">
              <MaterialIcon name="search" className="text-primary text-[20px]" />
              <input
                ref={searchInputRef}
                type="text"
                data-inline-input="true"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to courses, playlists, notes, or pages..."
                className="flex-1 bg-transparent text-text-primary text-[15px] placeholder:text-text-muted focus:outline-none"
              />
              <kbd className="px-2 py-0.5 rounded text-[11px] font-semibold text-text-muted bg-bg-elevated border border-border-subtle">
                ESC
              </kbd>
            </div>
            <div className="max-h-96 overflow-y-auto p-2 space-y-1">
              {searchableItems.slice(0, 10).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="w-full flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-bg-elevated transition-colors text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-bg-hover flex items-center justify-center text-primary flex-shrink-0">
                      <MaterialIcon name={item.icon} className="text-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-text-primary truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-text-muted truncate">{item.subtitle}</p>
                    </div>
                  </div>
                  <MaterialIcon name="arrow_forward" className="text-text-muted text-[16px]" />
                </button>
              ))}
              {searchableItems.length === 0 && (
                <div className="py-8 text-center text-text-muted text-sm">
                  No matching courses, playlists, or notes found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-bg-surface border border-border-strong shadow-xl flex items-center gap-2.5">
          <MaterialIcon
            name={
              toast.tone === 'success'
                ? 'check_circle'
                : toast.tone === 'warning'
                ? 'warning'
                : 'info'
            }
            filled
            className={
              toast.tone === 'success'
                ? 'text-status-success text-[20px]'
                : toast.tone === 'warning'
                ? 'text-status-warning text-[20px]'
                : 'text-primary text-[20px]'
            }
          />
          <span className="text-[13px] font-medium text-text-primary">{toast.text}</span>
        </div>
      )}

      <CompareModal />
    </div>
  );
};
