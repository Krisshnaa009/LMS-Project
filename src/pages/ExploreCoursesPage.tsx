import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { COURSE_TOP_10_PLAYLISTS, USER_AVATAR_URL } from '../data/lmsData';

const MY_ENROLLED_COURSES = [
  {
    id: 'my-c-1',
    title: 'Complete React JS Mastery: Certified Course for Frontend...',
    instructor: 'Academind / Tech Pro',
    progress: 44.0,
    thumb: COURSE_TOP_10_PLAYLISTS[0]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'my-c-2',
    title: 'Node.js & Express API Backend Architecture with Docker...',
    instructor: 'Traversy Media',
    progress: 12.12,
    thumb: COURSE_TOP_10_PLAYLISTS[1]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'my-c-3',
    title: 'TypeScript Deep Dive for Modern React Engineers',
    instructor: 'Matt Pocock',
    progress: 0.0,
    thumb: COURSE_TOP_10_PLAYLISTS[2]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'my-c-4',
    title: 'AWS & Cloud Fundamentals Certification Path',
    instructor: 'Yash Raj',
    progress: 18.5,
    thumb: COURSE_TOP_10_PLAYLISTS[3]?.thumbnail || USER_AVATAR_URL,
  },
];

const TRENDING_TABS = [
  { id: 'swe', label: 'Software Engineering', icon: 'terminal' },
  { id: 'ds', label: 'Data Science', icon: 'hub' },
  { id: 'lang', label: 'Programming Languages', icon: 'code' },
  { id: 'fw', label: 'Programming Framework', icon: 'account_tree' },
  { id: 'sys', label: 'System Design', icon: 'computer' },
];

const TRENDING_COURSES = [
  {
    id: 'tr-1',
    category: 'swe',
    title: 'Java Course - Mastering the...',
    instructor: 'Tarun Luthra',
    modules: 12,
    lessons: 95,
    thumb: COURSE_TOP_10_PLAYLISTS[0]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-2',
    category: 'swe',
    title: 'DBMS Course - Master the...',
    instructor: 'Srikanth Varma',
    modules: 16,
    lessons: 90,
    thumb: COURSE_TOP_10_PLAYLISTS[1]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-3',
    category: 'swe',
    title: 'JavaScript Course With...',
    instructor: 'Mrinal Bhattacharya',
    modules: 9,
    lessons: 78,
    thumb: COURSE_TOP_10_PLAYLISTS[2]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-4',
    category: 'swe',
    title: 'C++ Course: Learn the...',
    instructor: 'Prateek Narang',
    modules: 14,
    lessons: 105,
    thumb: COURSE_TOP_10_PLAYLISTS[3]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-5',
    category: 'swe',
    title: 'DSA Problem Solving for...',
    instructor: 'Jitender Punia',
    modules: 11,
    lessons: 80,
    thumb: COURSE_TOP_10_PLAYLISTS[4]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-6',
    category: 'ds',
    title: 'Python & Agentic AI Bootcamp',
    instructor: 'Gaurav Dadhich',
    modules: 10,
    lessons: 64,
    thumb: COURSE_TOP_10_PLAYLISTS[5]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-7',
    category: 'lang',
    title: 'Rust & Systems Programming',
    instructor: 'Jon Gjengset',
    modules: 13,
    lessons: 72,
    thumb: COURSE_TOP_10_PLAYLISTS[6]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-8',
    category: 'fw',
    title: 'Next.js 15 Full-Stack Path',
    instructor: 'ByteGrad Studio',
    modules: 15,
    lessons: 88,
    thumb: COURSE_TOP_10_PLAYLISTS[0]?.thumbnail || USER_AVATAR_URL,
  },
  {
    id: 'tr-9',
    category: 'sys',
    title: 'Distributed Systems & Kafka',
    instructor: 'Arpit Bhayani',
    modules: 12,
    lessons: 60,
    thumb: COURSE_TOP_10_PLAYLISTS[1]?.thumbnail || USER_AVATAR_URL,
  },
];

export const ExploreCoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    isBookmarked,
    toggleBookmark,
    compareItems,
    toggleCompareItem,
    clearCompare,
    setCompareModalOpen,
    showToast,
  } = useLMS();

  const [searchQuery, setSearchQuery] = useState('');
  const [trendingTab, setTrendingTab] = useState('swe');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'shortest' | 'longest'>('popular');
  const myCoursesRef = useRef<HTMLDivElement>(null);

  const visibleTrending = useMemo(() => {
    const base = TRENDING_COURSES.filter((c) => c.category === trendingTab);
    return base.length >= 5 ? base.slice(0, 5) : TRENDING_COURSES.slice(0, 5);
  }, [trendingTab]);

  const allCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = COURSE_TOP_10_PLAYLISTS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q)
    );

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.qualityScore - a.qualityScore);
    }
    if (sortBy === 'shortest') {
      return [...list].sort((a, b) => a.hours - b.hours);
    }
    if (sortBy === 'longest') {
      return [...list].sort((a, b) => b.hours - a.hours);
    }
    return list;
  }, [searchQuery, sortBy]);

  const scrollMyCourses = (dir: 'left' | 'right') => {
    if (!myCoursesRef.current) return;
    myCoursesRef.current.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-[calc(100vh-68px)] bg-bg-app">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Top Search Input */}
        <div className="relative">
          <MaterialIcon
            name="search"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-[20px]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Courses"
            className="w-full h-11 pl-11 pr-4 rounded-xl bg-bg-surface border border-border-subtle text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-all"
          />
        </div>

        {/* My Courses Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-[20px] font-bold text-text-primary">My Courses</h1>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMyCourses('left')}
                className="w-8 h-8 rounded-full bg-bg-surface border border-border-subtle hover:bg-bg-elevated text-text-secondary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Scroll my courses left"
              >
                <MaterialIcon name="chevron_left" className="text-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => scrollMyCourses('right')}
                className="w-8 h-8 rounded-full bg-bg-surface border border-border-subtle hover:bg-bg-elevated text-text-secondary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Scroll my courses right"
              >
                <MaterialIcon name="chevron_right" className="text-[18px]" />
              </button>
            </div>
          </div>

          <div
            ref={myCoursesRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
          >
            {MY_ENROLLED_COURSES.map((course) => (
              <div
                key={course.id}
                className="min-w-[285px] sm:min-w-[310px] flex-1 bg-bg-surface rounded-xl border border-border-subtle p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-3.5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-bg-elevated flex-shrink-0 border border-border-subtle">
                    <SafeImage
                      src={course.thumb}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[14px] font-bold text-text-primary leading-snug line-clamp-2">
                      {course.title}
                    </h2>
                    <p className="text-xs text-text-muted mt-1 truncate">{course.instructor}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-text-primary min-w-[44px]">
                    {course.progress.toFixed(2)}%
                  </span>
                  <div className="flex-1 h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#14B8A6] transition-all"
                      style={{ width: `${Math.max(course.progress, 2)}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    showToast(`Resuming "${course.title}"`, 'info');
                    navigate('/my-learning');
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Courses Section */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-bold text-text-primary">Trending Courses</h2>

          <div className="flex items-center gap-6 border-b border-border-subtle overflow-x-auto no-scrollbar">
            {TRENDING_TABS.map((tab) => {
              const active = trendingTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTrendingTab(tab.id)}
                  className={`inline-flex items-center gap-2 pb-3 text-[13px] whitespace-nowrap border-b-2 transition-colors ${
                    active
                      ? 'border-primary text-primary font-semibold'
                      : 'border-transparent text-text-secondary hover:text-text-primary font-medium'
                  }`}
                >
                  <MaterialIcon name={tab.icon} className="text-[17px]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTrending.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate('/my-learning')}
                className="bg-bg-surface rounded-xl border border-border-subtle p-4 hover:border-border-strong hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-bg-elevated border border-border-subtle flex-shrink-0">
                    <SafeImage
                      src={item.thumb}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-bold text-text-primary truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5 truncate">{item.instructor}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-text-muted pt-1">
                  <span className="inline-flex items-center gap-1">
                    <MaterialIcon name="layers" className="text-[15px]" />
                    <span>{item.modules} modules</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MaterialIcon name="play_circle" className="text-[15px]" />
                    <span>{item.lessons} Lessons</span>
                  </span>
                </div>
              </div>
            ))}

            {/* 6th Highlight Specialization Card matching reference */}
            <div
              onClick={() => navigate('/my-roadmaps')}
              className="bg-bg-surface rounded-xl border border-border-subtle p-4 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[#FEF3C7] text-[#D97706] dark:bg-[#262626] dark:text-[#FBBF24] flex items-center justify-center flex-shrink-0">
                  <MaterialIcon name="workspace_premium" className="text-[26px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-bold text-text-primary truncate">
                    Fullstack Specialization
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-[#D97706] dark:text-[#FBBF24] font-semibold mt-0.5">
                    <MaterialIcon name="diamond" className="text-[13px]" />
                    <span>Premium Roadmap</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-text-muted truncate">
                Structured learning from senior engineers at top tech teams
              </p>
            </div>
          </div>
        </section>

        {/* Explore All Programming Courses List */}
        <section id="top-playlists-deck" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-bold text-text-primary">
              Explore All Programming Courses
            </h2>

            <div className="flex items-center gap-2">
              <MaterialIcon name="sort" className="text-[18px] text-text-muted" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'popular' | 'rating' | 'shortest' | 'longest')
                }
                className="bg-bg-surface border border-border-subtle rounded-lg px-3 py-1.5 text-xs font-medium text-text-primary focus:outline-none focus:border-primary"
                aria-label="Sort courses"
              >
                <option value="popular">Sort: Popular</option>
                <option value="rating">Sort: Highest Quality</option>
                <option value="shortest">Sort: Shortest Duration</option>
                <option value="longest">Sort: Longest Duration</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {allCourses.map((course, idx) => {
              const rating = (4.6 + (course.qualityScore % 4) * 0.1).toFixed(2);
              const learners = `${(5.3 + idx * 18.4).toFixed(1)}k`;
              const modules = Math.max(7, Math.round(course.videosCount / 4));
              const bookmarked = isBookmarked(course.id);
              const isCompared = compareItems.some((c) => c.id === course.id);
              const isNew = idx % 2 === 0;

              return (
                <div
                  key={course.id}
                  className="bg-bg-surface rounded-xl border border-border-subtle p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-border-strong hover:shadow-md transition-all"
                >
                  {/* Thumbnail + Rating */}
                  <div className="w-full md:w-44 flex-shrink-0 space-y-2">
                    <div
                      onClick={() => navigate('/my-learning')}
                      className="relative aspect-[16/10] rounded-lg overflow-hidden bg-bg-elevated border border-border-subtle cursor-pointer group"
                    >
                      <SafeImage
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        fallbackLabel={course.domain}
                      />
                      <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-white/95 text-[#0F172A] dark:bg-black/75 dark:text-white text-[10px] font-semibold shadow-sm">
                        {course.domain}
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-3 text-xs text-text-secondary">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <MaterialIcon name="star" filled className="text-[14px] text-[#F59E0B]" />
                        {rating}
                      </span>
                      <span className="text-border-strong">|</span>
                      <span className="inline-flex items-center gap-1">
                        <MaterialIcon name="group" className="text-[14px] text-[#16A34A]" />
                        {learners}
                      </span>
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[16px] font-bold text-text-primary leading-snug">
                        {course.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isNew ? 'text-[#16A34A] dark:text-emerald-400' : 'text-[#E11D48] dark:text-rose-400'
                        }`}
                      >
                        <MaterialIcon name="trending_up" className="text-[14px]" />
                        {isNew ? 'New & Trending' : 'Popular'}
                      </span>
                    </div>

                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                      {course.whyRecommended} Structured hands-on lessons covering{' '}
                      {course.tags?.slice(0, 3).join(', ') || course.domain} with certification and
                      real-world projects.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-text-muted">
                      <span>By {course.instructor}</span>
                      <span className="inline-flex items-center gap-1">
                        <MaterialIcon name="layers" className="text-[14px]" />
                        {modules} modules
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MaterialIcon name="play_circle" className="text-[14px]" />
                        {course.videosCount} Lessons ({course.durationLabel})
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        toggleCompareItem({
                          id: course.id,
                          title: course.title,
                          instructor: course.instructor,
                          hours: course.hours,
                          videosCount: course.videosCount,
                          qualityScore: course.qualityScore,
                          difficulty: course.difficulty,
                        })
                      }
                      title={isCompared ? 'Remove from compare' : 'Compare course'}
                      className={`p-2 rounded-lg border transition-colors ${
                        isCompared
                          ? 'border-primary bg-bg-hover text-primary'
                          : 'border-border-subtle text-text-muted hover:text-text-primary hover:bg-bg-elevated'
                      }`}
                    >
                      <MaterialIcon name="compare_arrows" className="text-[18px]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(course.id, course.title)}
                      title={bookmarked ? 'Remove bookmark' : 'Save bookmark'}
                      className={`p-2 rounded-lg border transition-colors ${
                        bookmarked
                          ? 'border-primary bg-bg-hover text-primary'
                          : 'border-border-subtle text-text-muted hover:text-text-primary hover:bg-bg-elevated'
                      }`}
                    >
                      <MaterialIcon
                        name={bookmarked ? 'bookmark' : 'bookmark_border'}
                        filled={bookmarked}
                        className="text-[18px]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        showToast(`Started "${course.title}"`, 'success');
                        navigate('/my-learning');
                      }}
                      className="px-6 py-2.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Start Learning
                    </button>
                  </div>
                </div>
              );
            })}

            {allCourses.length === 0 && (
              <div className="bg-bg-surface rounded-xl border border-dashed border-border-strong p-10 text-center space-y-2">
                <p className="text-sm font-medium text-text-secondary">
                  No courses found for "{searchQuery}".
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Floating Compare Bar when items are selected */}
      {compareItems.length > 0 && (
        <aside className="sticky bottom-0 left-0 right-0 z-40 w-full bg-bg-surface/95 backdrop-blur-xl px-4 sm:px-8 py-3 shadow-lg border-t border-border-subtle">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-primary">
                {compareItems.length} of 3 courses selected for comparison
              </span>
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs text-text-muted hover:text-text-primary underline"
              >
                Clear
              </button>
            </div>
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:opacity-95 transition-opacity"
            >
              Compare Side-by-Side
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};
