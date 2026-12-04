import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon } from '../components/MediaElements';
import { LEARNING_HISTORY_ITEMS } from '../data/lmsData';

const GROUPS_META = [
  { id: 'today', label: 'Today', dotCls: 'bg-secondary', dateLabel: 'OCTOBER 24' },
  { id: 'yesterday', label: 'Yesterday', dotCls: 'bg-primary', dateLabel: 'OCTOBER 23' },
  { id: 'earlier', label: 'Earlier This Week', dotCls: 'bg-text-muted', dateLabel: 'OCTOBER 19 – 22' },
] as const;

export const LearningHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'all' | 'video' | 'completed' | 'note' | 'milestone'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState<'all' | 'today' | 'yesterday' | '30d'>('all');

  const grouped = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GROUPS_META.map((g) => {
      let allowedByDate = true;
      if (dateRange === 'today' && g.id !== 'today') allowedByDate = false;
      if (dateRange === 'yesterday' && g.id === 'earlier') allowedByDate = false;

      const items = allowedByDate
        ? LEARNING_HISTORY_ITEMS.filter((item) => {
            if (item.group !== g.id) return false;
            const matchType = activeFilter === 'all' || item.type === activeFilter;
            const matchSearch =
              !q ||
              item.searchKeywords.includes(q) ||
              item.title.toLowerCase().includes(q) ||
              item.course.toLowerCase().includes(q);
            return matchType && matchSearch;
          })
        : [];

      return { ...g, items };
    }).filter((g) => g.items.length > 0);
  }, [activeFilter, searchQuery, dateRange]);

  const iconForType = (type: string) => {
    switch (type) {
      case 'video':
        return { name: 'play_circle', cls: 'text-secondary', badgeCls: 'text-secondary', filled: false };
      case 'note':
        return { name: 'edit_note', cls: 'text-tertiary', badgeCls: 'text-tertiary', filled: false };
      case 'completed':
        return { name: 'check_circle', cls: 'text-status-success', badgeCls: 'text-status-success', filled: true };
      default:
        return { name: 'military_tech', cls: 'text-status-warning', badgeCls: 'text-status-warning', filled: true };
    }
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-space-lg py-space-xl flex flex-col gap-space-xl">
      {/* Header + 4 Metric Tiles */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-wider">
              TELEMETRY &amp; LOGS
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">/</span>
            <span className="font-label-meta text-label-meta text-text-muted">SYNCED 2M AGO</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            Learning History
          </h1>
          <p className="font-body-default text-body-default text-text-secondary max-w-2xl">
            Chronological log of your watched lectures, completed modules, technical notes, and
            curriculum milestones.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col justify-between gap-space-xs">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">THIS WEEK</span>
            <div className="flex items-baseline gap-space-xs">
              <span className="font-stat-metric text-stat-metric text-text-primary">14.5h</span>
              <span className="font-label-meta text-label-meta text-status-success">+18%</span>
            </div>
          </div>
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col justify-between gap-space-xs">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">COMPLETED</span>
            <div className="flex items-baseline gap-space-xs">
              <span className="font-stat-metric text-stat-metric text-text-primary">23</span>
              <span className="font-label-meta text-label-meta text-text-secondary">lessons</span>
            </div>
          </div>
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col justify-between gap-space-xs">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">NOTES TAKEN</span>
            <div className="flex items-baseline gap-space-xs">
              <span className="font-stat-metric text-stat-metric text-text-primary">11</span>
              <span className="font-label-meta text-label-meta text-tertiary">entries</span>
            </div>
          </div>
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col justify-between gap-space-xs">
            <span className="font-label-caps text-label-caps text-text-muted uppercase">WEEKLY PACE</span>
            <div className="flex items-center gap-space-sm pt-1">
              <svg className="w-24 h-7 text-secondary" fill="none" viewBox="0 0 96 28">
                <rect fill="currentColor" height="12" opacity="0.35" rx="2" width="8" x="0" y="16" />
                <rect fill="currentColor" height="18" opacity="0.5" rx="2" width="8" x="14" y="10" />
                <rect fill="currentColor" height="14" opacity="0.4" rx="2" width="8" x="28" y="14" />
                <rect fill="currentColor" height="22" opacity="0.75" rx="2" width="8" x="42" y="6" />
                <rect fill="currentColor" height="16" opacity="0.6" rx="2" width="8" x="56" y="12" />
                <rect fill="currentColor" height="26" rx="2" width="8" x="70" y="2" />
                <rect fill="currentColor" height="20" opacity="0.85" rx="2" width="8" x="84" y="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-bg-surface border border-border-subtle rounded-xl p-space-md shadow-sm flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-xs">
          {(
            [
              { id: 'all', label: 'All Activity' },
              { id: 'video', label: 'Videos Watched', icon: 'play_circle' },
              { id: 'completed', label: 'Completed', icon: 'check_circle' },
              { id: 'note', label: 'Notes', icon: 'edit_note' },
              { id: 'milestone', label: 'Milestones', icon: 'military_tech' },
            ] as const
          ).map((btn) => {
            const active = activeFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveFilter(btn.id)}
                className={`px-space-md py-space-sm rounded-lg font-body-compact text-body-compact transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-primary-container text-on-primary-container font-medium'
                    : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                }`}
              >
                {'icon' in btn && <MaterialIcon name={btn.icon} className="text-[16px]" />}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm">
          <div className="relative flex items-center min-w-[260px]">
            <MaterialIcon
              name="search"
              className="absolute left-space-md text-text-muted text-[18px] pointer-events-none"
            />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title or course..."
              className="w-full h-10 pl-10 pr-space-md bg-bg-sidebar rounded-lg text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none focus:bg-bg-app transition-colors"
            />
          </div>
          <div className="relative flex items-center">
            <MaterialIcon
              name="calendar_today"
              className="absolute left-space-sm text-text-muted text-[18px] pointer-events-none"
            />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as typeof dateRange)}
              className="h-10 pl-9 pr-space-lg bg-bg-elevated rounded-lg text-text-primary font-body-compact text-body-compact focus:outline-none cursor-pointer appearance-none"
            >
              <option value="all">Last 7 Days</option>
              <option value="today">Today Only</option>
              <option value="yesterday">Since Yesterday</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <MaterialIcon
              name="expand_more"
              className="absolute right-space-sm text-text-muted text-[18px] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Timeline Groups */}
      <div className="flex flex-col gap-space-xl">
        {grouped.map((group) => (
          <section key={group.id} className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className={`w-2 h-2 rounded-full ${group.dotCls}`} />
                <h2 className="font-headline-sm text-headline-sm text-text-primary">{group.label}</h2>
                <span className="font-label-meta text-label-meta text-text-muted ml-space-xs">
                  {group.items.length} activities
                </span>
              </div>
              <span className="font-label-caps text-label-caps text-text-muted uppercase">
                {group.dateLabel}
              </span>
            </div>

            <div className="flex flex-col gap-space-sm">
              {group.items.map((item) => {
                const ic = iconForType(item.type);
                const isPrimaryResume = item.type === 'video';
                return (
                  <div
                    key={item.id}
                    className="group bg-bg-surface border border-border-subtle hover:bg-bg-elevated rounded-xl p-space-md shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-space-md"
                  >
                    <div className="flex items-start md:items-center gap-space-md min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg bg-bg-elevated group-hover:bg-bg-hover flex items-center justify-center flex-shrink-0 ${ic.cls}`}
                      >
                        <MaterialIcon name={ic.name} filled={ic.filled} className="text-[22px]" />
                      </div>
                      <div className="flex flex-col min-w-0 gap-0.5">
                        <div className="flex flex-wrap items-center gap-space-sm">
                          <span className="font-title-card text-title-card text-text-primary truncate">
                            {item.title}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full bg-surface-container-high font-label-caps text-label-caps whitespace-nowrap ${ic.badgeCls}`}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-space-sm font-label-meta text-label-meta text-text-secondary">
                          <span className="truncate">{item.course}</span>
                          <span className="text-text-muted">•</span>
                          <span className="text-text-muted">{item.timeAgo}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-space-sm flex-shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            item.type === 'note'
                              ? '/my-notes'
                              : item.type === 'milestone'
                              ? '/achievements'
                              : '/my-learning'
                          )
                        }
                        className={
                          isPrimaryResume
                            ? 'px-space-md py-space-sm rounded-lg bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold shadow-sm hover:opacity-95 transition-opacity flex items-center gap-1.5'
                            : 'px-space-md py-space-sm rounded-lg bg-bg-elevated group-hover:bg-bg-hover text-text-primary font-body-compact text-body-compact font-medium transition-colors flex items-center gap-1.5'
                        }
                      >
                        <MaterialIcon
                          name={
                            isPrimaryResume
                              ? 'play_arrow'
                              : item.type === 'note'
                              ? 'description'
                              : item.type === 'milestone'
                              ? 'workspace_premium'
                              : 'replay'
                          }
                          className={`text-[18px] ${
                            isPrimaryResume
                              ? ''
                              : item.type === 'note'
                              ? 'text-tertiary'
                              : item.type === 'milestone'
                              ? 'text-status-warning'
                              : 'text-text-secondary'
                          }`}
                        />
                        <span>{item.actionLabel}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {grouped.length === 0 && (
          <div className="bg-bg-surface rounded-xl p-space-xl text-center flex flex-col items-center justify-center gap-space-sm">
            <MaterialIcon name="history_toggle_off" className="text-[36px] text-text-muted" />
            <p className="font-title-card text-title-card text-text-primary">
              No matching learning activity
            </p>
            <p className="font-body-compact text-body-compact text-text-secondary">
              Try adjusting your activity filter, date range, or search query.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
