import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useLMS } from '../context/LMSContext';
import { BRAND_LOGO_URL, COURSE_TOP_10_PLAYLISTS, TOP_PLAYLISTS, USER_AVATAR_URL } from '../data/lmsData';
import { CompareModal, MaterialIcon, SafeImage } from './MediaElements';

const CORE_NAV = [
  { path: '/overview', label: 'Overview', icon: 'grid_view' },
  { path: '/explore-courses', label: 'Explore Courses', icon: 'explore' },
  { path: '/my-learning', label: 'My Learning', icon: 'school' },
  { path: '/my-roadmaps', label: 'My Roadmaps', icon: 'account_tree' },
  { path: '/top-playlists', label: 'Top Playlists', icon: 'playlist_play' },
  { path: '/recommendations', label: 'Recommendations', icon: 'auto_awesome' },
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
  const { user, toast, notes } = useLMS();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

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

  const goalPct = Math.min(100, Math.round((user.minutesCompletedToday / user.dailyGoalMinutes) * 100));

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
      ? 'flex items-center gap-space-sm px-space-md py-space-sm rounded-lg transition-colors bg-bg-hover text-text-primary border-l-[3px] border-primary-container font-medium font-body-compact text-body-compact'
      : 'flex items-center gap-space-sm px-space-md py-space-sm rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors font-body-compact text-body-compact';

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col flex-1">
        <Link
          to="/overview"
          className="h-[72px] px-space-lg flex items-center gap-space-sm border-b border-border-subtle"
        >
          <SafeImage
            alt="BYTEPATH Logo"
            className="h-8 w-8 rounded-lg object-contain"
            src={BRAND_LOGO_URL}
          />
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-text-primary leading-none">
              BYTEPATH
            </span>
            <span className="font-label-caps text-label-caps text-text-muted mt-space-xs tracking-wider">
              LEARN • BUILD • TRACK
            </span>
          </div>
        </Link>

        <div className="px-space-md py-space-sm">
          <span className="font-label-caps text-label-caps text-text-muted uppercase px-space-sm">
            Core Curriculum
          </span>
        </div>

        <nav className="flex-1 px-space-sm space-y-1">
          {CORE_NAV.map((item) => (
            <NavLink key={item.path} to={item.path} className={navLinkClass}>
              <MaterialIcon name={item.icon} className="text-[20px]" />
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div className="pt-space-sm pb-space-xs">
            <span className="font-label-caps text-label-caps text-text-muted uppercase px-space-sm">
              Workspace
            </span>
          </div>

          {WORKSPACE_NAV.map((item) => (
            <NavLink key={item.path} to={item.path} className={navLinkClass}>
              <MaterialIcon name={item.icon} className="text-[20px]" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-space-sm border-t border-border-subtle bg-bg-sidebar">
        <div className="space-y-1 mb-space-sm">
          {FOOTER_NAV.map((item) => (
            <NavLink key={item.path} to={item.path} className={navLinkClass}>
              <MaterialIcon name={item.icon} className="text-[20px]" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <Link
          to="/profile"
          className="p-space-sm rounded-xl bg-bg-elevated border border-border-subtle hover:border-border-strong transition-colors flex items-center justify-between"
        >
          <div className="flex items-center gap-space-sm min-w-0">
            <SafeImage
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-border-strong"
              src={USER_AVATAR_URL}
            />
            <div className="min-w-0 flex flex-col">
              <span className="font-title-card text-body-compact text-text-primary font-semibold truncate leading-tight">
                {user.name}
              </span>
              <span className="font-label-meta text-label-meta text-text-muted truncate leading-tight">
                {user.role}
              </span>
            </div>
          </div>
          <div className="flex-shrink-0 ml-space-xs">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full font-label-caps text-label-caps bg-surface-container-high border border-border-subtle text-status-warning font-semibold whitespace-nowrap">
              {user.streakDays}d 🔥
            </span>
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-app text-on-surface">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 bg-bg-sidebar border-r border-border-subtle z-50 flex-col justify-between overflow-y-auto">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-bg-app/80 backdrop-blur-sm"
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

      <div className="lg:pl-64">
        <header className="fixed top-0 left-0 lg:left-64 right-0 h-[72px] bg-bg-sidebar/95 backdrop-blur-xl border-b border-border-subtle z-40 px-space-md lg:px-space-lg flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              aria-label="Open navigation menu"
            >
              <MaterialIcon name="menu" className="text-[22px]" />
            </button>

            <div className="relative flex items-center flex-1">
              <MaterialIcon
                name="search"
                className="absolute left-space-md text-text-muted pointer-events-none text-[20px]"
              />
              <input
                type="text"
                readOnly
                onClick={() => setSearchOpen(true)}
                placeholder="Quick search courses, playlists, roadmaps..."
                className="w-full h-10 pl-11 pr-20 bg-bg-app border border-border-subtle rounded-lg text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all cursor-pointer"
              />
              <div className="absolute right-space-sm pointer-events-none flex items-center">
                <kbd className="px-1.5 py-0.5 rounded text-[11px] font-label-caps text-text-muted bg-bg-elevated border border-border-subtle">
                  ⌘K
                </kbd>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-space-md">
            <Link
              to="/settings"
              title="Adjust daily learning target"
              className="hidden md:flex items-center gap-space-sm px-space-md py-1.5 rounded-full bg-bg-elevated border border-border-subtle hover:border-border-strong transition-colors"
            >
              <div className="relative flex items-center justify-center">
                <svg className="w-5 h-5 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-border-strong"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <path
                    className="text-secondary"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${goalPct}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                <MaterialIcon name="target" className="absolute text-[12px] text-secondary" />
              </div>
              <span className="font-label-meta text-label-meta text-text-secondary font-medium">
                {user.minutesCompletedToday} / {user.dailyGoalMinutes} min
              </span>
              <span className="font-label-caps text-label-caps text-secondary font-semibold">
                ({goalPct}%)
              </span>
            </Link>

            <div className="h-5 w-px bg-border-subtle hidden md:block" />

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileMenuOpen(false);
                }}
                className="relative p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                aria-label="Notifications"
              >
                <MaterialIcon name="notifications" className="text-[22px]" />
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-status-error text-[10px] font-bold text-on-error">
                  3
                </span>
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl bg-bg-elevated border border-border-subtle shadow-2xl p-space-sm z-50 space-y-1">
                  <div className="px-space-sm py-1.5 flex items-center justify-between border-b border-border-subtle">
                    <span className="font-label-caps text-label-caps text-text-muted uppercase">
                      Notifications
                    </span>
                    <span className="font-label-meta text-label-meta text-secondary">3 unread</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/achievements')}
                    className="w-full text-left p-space-sm rounded-lg hover:bg-bg-hover transition-colors"
                  >
                    <p className="font-body-compact text-body-compact text-text-primary font-medium">
                      5-Day Streak Unlocked!
                    </p>
                    <p className="font-label-meta text-label-meta text-text-muted">
                      15 mins left to reach today's goal.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/my-learning')}
                    className="w-full text-left p-space-sm rounded-lg hover:bg-bg-hover transition-colors"
                  >
                    <p className="font-body-compact text-body-compact text-text-primary font-medium">
                      Instructor replied in Lesson #26
                    </p>
                    <p className="font-label-meta text-label-meta text-text-muted">
                      TechDev Academy answered your AbortController thread.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/recommendations')}
                    className="w-full text-left p-space-sm rounded-lg hover:bg-bg-hover transition-colors"
                  >
                    <p className="font-body-compact text-body-compact text-text-primary font-medium">
                      New Node.js Roadmap Module Ready
                    </p>
                    <p className="font-label-meta text-label-meta text-text-muted">
                      Unlocks Stage 3 prerequisites.
                    </p>
                  </button>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-space-sm pl-space-xs cursor-pointer group"
              >
                <SafeImage
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover border border-border-strong group-hover:border-primary-container transition-colors"
                  src={USER_AVATAR_URL}
                />
                <MaterialIcon
                  name="expand_more"
                  className="text-[18px] text-text-muted group-hover:text-text-primary transition-colors"
                />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-bg-elevated border border-border-subtle shadow-2xl p-1.5 z-50 space-y-1">
                  <div className="px-3 py-2 border-b border-border-subtle">
                    <p className="font-title-card text-body-compact text-text-primary truncate">
                      {user.name}
                    </p>
                    <p className="font-label-meta text-label-meta text-text-muted truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/profile')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-bg-hover text-text-secondary hover:text-text-primary font-body-compact text-body-compact"
                  >
                    <MaterialIcon name="person" className="text-[18px]" />
                    <span>User Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/achievements')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-bg-hover text-text-secondary hover:text-text-primary font-body-compact text-body-compact"
                  >
                    <MaterialIcon name="military_tech" className="text-[18px]" />
                    <span>Achievements</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/settings')}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-bg-hover text-text-secondary hover:text-text-primary font-body-compact text-body-compact"
                  >
                    <MaterialIcon name="settings" className="text-[18px]" />
                    <span>Settings</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="relative pt-[72px] bg-bg-app min-h-screen">
          <div className="flex flex-col w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Quick Search Modal (Cmd+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-bg-app/80 backdrop-blur-sm p-space-md"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-space-sm px-space-md py-3 border-b border-border-subtle">
              <MaterialIcon name="search" className="text-secondary text-[20px]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to courses, playlists, notes, or pages..."
                className="flex-1 bg-transparent text-text-primary font-body-default text-body-default placeholder:text-text-muted focus:outline-none"
              />
              <kbd className="px-2 py-0.5 rounded text-[11px] font-label-caps text-text-muted bg-bg-elevated border border-border-subtle">
                ESC
              </kbd>
            </div>
            <div className="max-h-96 overflow-y-auto p-space-sm space-y-1">
              {searchableItems.slice(0, 10).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="w-full flex items-center justify-between gap-space-md px-space-md py-2.5 rounded-xl hover:bg-bg-hover transition-colors text-left"
                >
                  <div className="flex items-center gap-space-sm min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center text-secondary flex-shrink-0">
                      <MaterialIcon name={item.icon} className="text-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-title-card text-body-compact text-text-primary truncate">
                        {item.title}
                      </p>
                      <p className="font-label-meta text-label-meta text-text-muted truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <MaterialIcon name="arrow_forward" className="text-text-muted text-[16px]" />
                </button>
              ))}
              {searchableItems.length === 0 && (
                <div className="py-8 text-center text-text-muted font-body-compact text-body-compact">
                  No matching courses, playlists, or notes found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-bg-elevated border border-border-strong shadow-2xl flex items-center gap-2.5 animate-fade-in">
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
                : 'text-secondary text-[20px]'
            }
          />
          <span className="font-body-compact text-body-compact text-text-primary">{toast.text}</span>
        </div>
      )}

      <CompareModal />
    </div>
  );
};
