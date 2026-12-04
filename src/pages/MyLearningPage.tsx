import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AutoResizeTextarea, MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { PLAYER_LESSONS, PLAYER_POSTER_URL } from '../data/lmsData';

const COURSE_MODULES = [
  {
    id: 'mod-1',
    label: 'MODULE 1',
    title: 'Introduction to React & JSX',
    duration: '16m',
    lessons: [
      { id: 101, title: 'Why React & Component Thinking', duration: '08:15' },
      { id: 102, title: 'Vite Setup & JSX Compilation', duration: '07:45' },
    ],
  },
  {
    id: 'mod-2',
    label: 'MODULE 2',
    title: 'State, Props & Rendering',
    duration: '35m',
    lessons: [
      { id: 103, title: 'Props Drilling & Composition', duration: '17:20' },
      { id: 104, title: 'Reconciliation & Keys in Lists', duration: '17:40' },
    ],
  },
  {
    id: 'mod-3',
    label: 'MODULE 3',
    title: 'React Hooks & Lifecycle',
    duration: '1h 42m',
    isMain: true,
  },
  {
    id: 'mod-4',
    label: 'MODULE 4',
    title: 'Identity, Context & Auth Guards',
    duration: '28m',
    lessons: [
      { id: 105, title: 'Context Providers Without Re-renders', duration: '14:10' },
      { id: 106, title: 'Protected Routes & Session Sync', duration: '13:50' },
    ],
  },
  {
    id: 'mod-5',
    label: 'MODULE 5',
    title: 'State Persistence & Caching',
    duration: '45m',
    lessons: [
      { id: 107, title: 'TanStack Query Fundamentals', duration: '24:00' },
      { id: 108, title: 'Optimistic UI Mutations', duration: '21:00' },
    ],
  },
  {
    id: 'mod-6',
    label: 'MODULE 6',
    title: 'Production Optimization & Deploy',
    duration: '1h 15m',
    lessons: [
      { id: 109, title: 'Code Splitting & Lazy Suspense', duration: '35:00' },
      { id: 110, title: 'Bundle Auditing & Edge Deploy', duration: '40:00' },
    ],
  },
];

export const MyLearningPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    completedLessons,
    toggleLessonComplete,
    isBookmarked,
    toggleBookmark,
    notes,
    addNote,
    deleteNote,
    showToast,
  } = useLMS();

  const [activeLessonId, setActiveLessonId] = useState(26);
  const [expandedModuleId, setExpandedModuleId] = useState<string>('mod-3');
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState('1.25x');
  const [progressPct, setProgressPct] = useState(44);
  const [autoplay, setAutoplay] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'takeaways'>('overview');

  const [noteInput, setNoteInput] = useState(
    'Important cleanup idiom: Return function is invoked BEFORE unmounting and right before subsequent effect execution if dependencies change.'
  );
  const [capturedTime, setCapturedTime] = useState<string | null>(null);

  const activeLesson =
    PLAYER_LESSONS.find((l) => l.id === activeLessonId) || PLAYER_LESSONS[2];
  const lessonCompleted = completedLessons.includes(activeLesson.id);
  const totalDone = 24 + completedLessons.length;
  const totalPct = Math.min(100, Math.round((totalDone / 40) * 100));
  const ringCircumference = 113.1;
  const ringOffset = ringCircumference - (ringCircumference * totalPct) / 100;

  const currentIdx = PLAYER_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const goPrev = () => {
    if (currentIdx > 0) setActiveLessonId(PLAYER_LESSONS[currentIdx - 1].id);
  };
  const goNext = () => {
    if (currentIdx < PLAYER_LESSONS.length - 1) {
      setActiveLessonId(PLAYER_LESSONS[currentIdx + 1].id);
    }
  };

  const cycleSpeed = () => {
    const speeds = ['1x', '1.25x', '1.5x', '2x'];
    const next = speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
    setPlaybackSpeed(next);
  };

  const handleCaptureTimestamp = () => {
    setCapturedTime('12:35');
    showToast('Timestamp 12:35 attached to note composer', 'info');
  };

  const handleSaveNote = () => {
    if (!noteInput.trim()) return;
    addNote({
      course: 'Full Stack Web Development',
      modulePath: `Full Stack Web Dev / React Hooks / Ep. ${activeLesson.id}`,
      title: `Lesson #${activeLesson.id}: ${activeLesson.title.slice(0, 42)}`,
      type: 'Video Notes',
      timestampOrModule: capturedTime || '12:35',
      summary: noteInput.trim(),
      bodyParagraphs: [noteInput.trim()],
      bullets: [],
      lessonNumber: activeLesson.id,
    });
    setNoteInput('');
    setCapturedTime(null);
  };

  const videoNotes = notes
    .filter((n) => n.course === 'Full Stack Web Development')
    .slice(0, 4);

  return (
    <div className="w-full min-h-[calc(100vh-68px)] bg-bg-app">
      {/* Top Course Sub-Header Bar */}
      <div className="bg-bg-surface border-b border-border-subtle px-4 lg:px-7 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/explore-courses"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors flex-shrink-0"
              title="Back to My Courses"
            >
              <MaterialIcon name="arrow_back" className="text-[18px]" />
            </Link>
            <div className="min-w-0">
              <h1 className="text-[15px] sm:text-[16px] font-bold text-text-primary truncate">
                Complete React JS Mastery Course with Certification
              </h1>
              <p className="text-[11px] text-text-muted truncate">
                Lesson {activeLesson.id} of 40 • {activeLesson.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-elevated hover:bg-bg-hover text-xs font-medium text-text-secondary transition-colors"
            >
              <MaterialIcon name="track_changes" className="text-[16px] text-[#E11D48]" />
              <span>Set Goal</span>
              <span className="flex items-center gap-1 ml-1">
                {[0, 1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full ${
                      dot < Math.min(5, user.streakDays) ? 'bg-primary' : 'bg-border-strong'
                    }`}
                  />
                ))}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                toggleBookmark(`lesson-${activeLesson.id}`, activeLesson.title)
              }
              className={`p-2 rounded-lg border transition-colors ${
                isBookmarked(`lesson-${activeLesson.id}`)
                  ? 'border-primary bg-bg-hover text-primary'
                  : 'border-border-subtle text-text-muted hover:text-text-primary hover:bg-bg-elevated'
              }`}
              title="Bookmark lesson"
            >
              <MaterialIcon
                name={
                  isBookmarked(`lesson-${activeLesson.id}`)
                    ? 'bookmark'
                    : 'bookmark_border'
                }
                filled={isBookmarked(`lesson-${activeLesson.id}`)}
                className="text-[18px]"
              />
            </button>

            <button
              type="button"
              onClick={() => navigate('/my-roadmaps')}
              className="px-4 py-2 rounded-lg bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              Experience Roadmap
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-7 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Video Player + Banner + Course Details */}
        <div className="lg:col-span-8 space-y-5 min-w-0">
          {/* Video Player Canvas */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-bg-surface dark:bg-[#171717] border border-border-subtle shadow-sm group flex flex-col justify-between">
            <div
              className="hidden dark:block absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-[1.01]"
              style={{ backgroundImage: `url('${PLAYER_POSTER_URL}')` }}
            />
            <div className="hidden dark:block absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/50 to-[#0F0F0F]/30 pointer-events-none" />

            {/* Top Player Overlay */}
            <div className="relative z-10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-white text-black border border-[#E5E7EB] dark:bg-[#1F1F1F] dark:text-white dark:border-[#333333] text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                  Lesson #{activeLesson.id}
                </span>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-white text-black border border-[#E5E7EB] dark:bg-[#1F1F1F] dark:text-white dark:border-[#333333] text-[11px] font-medium truncate max-w-md shadow-sm">
                  {activeLesson.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleLessonComplete(activeLesson.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors shadow-sm ${
                  lessonCompleted
                    ? 'bg-[#16A34A] text-white'
                    : 'bg-white hover:bg-[#F3F4F6] text-black border border-[#E5E7EB] dark:bg-[#1F1F1F] dark:hover:bg-[#262626] dark:text-white dark:border-[#333333]'
                }`}
              >
                <MaterialIcon name="check_circle" filled={lessonCompleted} className="text-[15px]" />
                <span>{lessonCompleted ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>

            {/* Simulated Terminal / Code Snippet Preview */}
            <div className="relative z-10 px-6 hidden sm:block pointer-events-none">
              <div className="max-w-xl rounded-lg bg-white dark:bg-[#1F1F1F] border border-[#E5E7EB] dark:border-[#333333] p-4 font-mono text-xs text-black dark:text-white space-y-1 shadow-sm">
                <p className="text-[#16A34A] dark:text-[#4ADE80] font-semibold">
                  $ bytepath run lesson-{activeLesson.id}.tsx
                </p>
                <p className="text-[#444444] dark:text-[#D1D5DB]">
                  useEffect(() =&gt; &#123; const controller = new AbortController();
                </p>
                <p className="text-[#0B63CE] dark:text-[#60A5FA] pl-4">
                  return () =&gt; controller.abort(); // Cleanup before unmount
                </p>
                <p className="text-[#444444] dark:text-[#D1D5DB]">&#125;, [lessonId]);</p>
              </div>
            </div>

            {/* Bottom Video Controls */}
            <div className="relative z-10 bg-white dark:bg-[#171717] border-t border-[#E5E7EB] dark:border-[#333333] px-4 pt-2 pb-3 space-y-2 text-black dark:text-white">
              {/* Progress Scrubber */}
              <div
                className="relative w-full h-1.5 rounded-full bg-[#E5E7EB] dark:bg-[#333333] cursor-pointer group/scrub"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.max(
                    0,
                    Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100))
                  );
                  setProgressPct(pct);
                }}
              >
                <div
                  className="h-full rounded-full bg-[#0B63CE] dark:bg-[#60A5FA] relative transition-all"
                  style={{ width: `${progressPct}%` }}
                >
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#0B63CE] dark:bg-white shadow opacity-0 group-hover/scrub:opacity-100 transition-opacity" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="hover:text-[#0B63CE] dark:hover:text-[#60A5FA] transition-colors"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    <MaterialIcon
                      name={isPlaying ? 'pause' : 'play_arrow'}
                      filled
                      className="text-[22px]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="hover:text-[#0B63CE] dark:hover:text-[#60A5FA] transition-colors"
                    title="Previous lesson"
                  >
                    <MaterialIcon name="skip_previous" className="text-[20px]" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="hover:text-[#0B63CE] dark:hover:text-[#60A5FA] transition-colors"
                    title="Next lesson"
                  >
                    <MaterialIcon name="skip_next" className="text-[20px]" />
                  </button>
                  <span className="font-mono text-[11px] text-[#444444] dark:text-[#D1D5DB]">
                    12:35 / {activeLesson.duration}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <label className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#444444] dark:text-[#D1D5DB] cursor-pointer">
                    <span>Autoplay</span>
                    <input
                      type="checkbox"
                      checked={autoplay}
                      onChange={(e) => setAutoplay(e.target.checked)}
                      className="accent-[#0B63CE] dark:accent-[#60A5FA]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    className="px-2 py-0.5 rounded bg-white hover:bg-[#F3F4F6] text-black border border-[#E5E7EB] dark:bg-[#262626] dark:hover:bg-[#333333] dark:text-white dark:border-[#333333] text-[11px] font-semibold"
                  >
                    {playbackSpeed}
                  </button>
                  <button
                    type="button"
                    onClick={handleCaptureTimestamp}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0B63CE] hover:bg-[#0953AE] text-white text-[11px] font-semibold"
                  >
                    <MaterialIcon name="add_comment" className="text-[14px]" />
                    <span className="hidden sm:inline">Note @ 12:35</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Career Path Promo Banner */}
          <div className="rounded-xl bg-bg-surface border border-[#BFDBFE] dark:border-border-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div>
                <h2 className="text-[14px] font-bold text-text-primary">
                  Find the right <span className="text-primary">career path</span> for you in tech
                  with BYTEPATH
                </h2>
                <p className="text-xs text-text-muted mt-0.5">
                  In 4 simple steps you can unlock a personalized roadmap for your engineering goals.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-text-secondary">
                <span className="inline-flex items-center gap-1">
                  <MaterialIcon name="work_outline" className="text-[14px] text-primary" />
                  Interview Process
                </span>
                <span className="inline-flex items-center gap-1">
                  <MaterialIcon name="trending_up" className="text-[14px] text-primary" />
                  Skill Benchmarks
                </span>
                <span className="inline-flex items-center gap-1">
                  <MaterialIcon name="edit_note" className="text-[14px] text-primary" />
                  Timestamp Notes
                </span>
                <span className="inline-flex items-center gap-1">
                  <MaterialIcon name="build" className="text-[14px] text-primary" />
                  Projects on Track
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => navigate('/my-roadmaps')}
                className="px-5 py-2.5 rounded-lg bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
              >
                Generate your career path
              </button>
              <span className="text-[10px] text-text-muted">100k+ Learners Transformed</span>
            </div>
          </div>

          {/* Course Details / Notes / Takeaways */}
          <div className="bg-bg-surface rounded-xl border border-border-subtle p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-6 border-b border-border-subtle">
              {(
                [
                  { id: 'overview', label: 'Course Overview' },
                  { id: 'notes', label: `Timestamp Notes (${videoNotes.length})` },
                  { id: 'takeaways', label: 'Key Features & Prerequisites' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs sm:text-[13px] font-semibold border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-muted hover:text-text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
                <p>
                  This Complete React JS Mastery course is designed to help learners build
                  production-grade frontend applications from scratch. You will master component
                  composition, state architecture, hooks lifecycle, cleanup idioms, and performance
                  tuning.
                </p>
                <p>
                  Through real-world code examples and guided projects, you will understand how
                  React reconciles updates, prevents race conditions with{' '}
                  <code className="px-1.5 py-0.5 rounded bg-bg-elevated text-text-primary text-xs">
                    AbortController
                  </code>
                  , and structures reusable custom hooks.
                </p>

                <div className="space-y-2 pt-2">
                  <h3 className="text-[15px] font-bold text-text-primary">
                    Key Features of this React Certification Course
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-[13px] text-text-secondary">
                    <li>Gain a clear overview of modern React 19 hooks, effects, and state patterns.</li>
                    <li>Build interactive Kanban and API-driven dashboards with clean cleanup logic.</li>
                    <li>Optimize heavy component trees using useMemo, useCallback, and lazy loading.</li>
                    <li>Earn a verified completion milestone as you finish all module checkpoints.</li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h3 className="text-[15px] font-bold text-text-primary">
                    Pre-requisites for this Course
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-[13px] text-text-secondary">
                    <li>Basic familiarity with HTML, CSS, and modern JavaScript (ES6+).</li>
                    <li>Comfort working with async/await, promises, and browser developer tools.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      Add Timestamp Note {capturedTime ? `@ ${capturedTime}` : '@ 12:35'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCaptureTimestamp}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Capture Current Timestamp
                    </button>
                  </div>
                  <AutoResizeTextarea
                    minRows={3}
                    maxHeight={320}
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Write a note for this lesson..."
                    className="text-xs sm:text-sm"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveNote}
                      className="px-4 py-2 rounded-lg bg-[#0B63CE] hover:bg-[#0953AE] text-white text-xs font-semibold"
                    >
                      Save Note
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-border-subtle">
                  {videoNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3.5 rounded-xl bg-bg-app border border-border-subtle flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-bg-hover text-primary text-[10px] font-bold">
                            {note.timestampOrModule}
                          </span>
                          <span className="text-xs font-semibold text-text-primary truncate">
                            {note.title}
                          </span>
                        </div>
                        <p className="text-xs text-text-secondary">{note.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteNote(note.id)}
                        className="p-1 text-text-muted hover:text-status-error transition-colors"
                        title="Delete note"
                      >
                        <MaterialIcon name="delete_outline" className="text-[17px]" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'takeaways' && (
              <div className="space-y-3 text-xs sm:text-[13px] text-text-secondary">
                <p className="font-semibold text-text-primary">
                  Who should learn this course?
                </p>
                <p>
                  Frontend beginners transitioning from vanilla JS, full-stack apprentices preparing
                  for technical interviews, and developers upgrading to React 19 patterns.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Course Progress + Accordion Modules */}
        <aside className="lg:col-span-4 bg-bg-surface border border-border-subtle rounded-xl p-4 space-y-4 lg:sticky lg:top-[84px]">
          {/* Progress Ring Header */}
          <div className="flex items-center gap-3.5 pb-4 border-b border-border-subtle">
            <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
              <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  className="text-surface-container-highest"
                />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  className="text-[#14B8A6] transition-all duration-500"
                />
              </svg>
              <span className="absolute text-[11px] font-bold text-text-primary">
                {totalPct}%
              </span>
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Course Progress</h2>
              <p className="text-xs text-text-muted">{totalDone} / 40 lessons completed</p>
            </div>
          </div>

          <div className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            Course Content
          </div>

          {/* Module Accordion Stack */}
          <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-0.5">
            {COURSE_MODULES.map((mod) => {
              const isOpen = expandedModuleId === mod.id;
              return (
                <div
                  key={mod.id}
                  className="rounded-xl border border-border-subtle overflow-hidden bg-bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                    className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-bg-app transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted block">
                        {mod.label}
                      </span>
                      <span className="text-[13px] font-bold text-text-primary block truncate">
                        {mod.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0 text-xs text-text-muted">
                      <MaterialIcon name="schedule" className="text-[14px]" />
                      <span>{mod.duration}</span>
                      <MaterialIcon
                        name={isOpen ? 'expand_less' : 'expand_more'}
                        className="text-[18px]"
                      />
                    </div>
                  </button>

                  {isOpen && mod.isMain && (
                    <div className="border-t border-border-subtle divide-y divide-border-subtle">
                      {PLAYER_LESSONS.map((lesson) => {
                        const isActive = lesson.id === activeLesson.id;
                        const isDone = completedLessons.includes(lesson.id);

                        return (
                          <div
                            key={lesson.id}
                            onClick={() => setActiveLessonId(lesson.id)}
                            className={`px-3.5 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                              isActive
                                ? 'bg-[#ECFDF5] dark:bg-[#1C2A24] border-l-[3px] border-[#10B981]'
                                : 'hover:bg-bg-app'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleLessonComplete(lesson.id);
                                }}
                                className="flex-shrink-0"
                                title={
                                  isDone ? 'Mark incomplete' : 'Mark lesson completed'
                                }
                              >
                                <MaterialIcon
                                  name={
                                    isDone
                                      ? 'check_circle'
                                      : isActive
                                      ? 'play_circle'
                                      : 'radio_button_unchecked'
                                  }
                                  filled={isDone || isActive}
                                  className={`text-[18px] ${
                                    isDone || isActive
                                      ? 'text-[#10B981]'
                                      : 'text-text-muted'
                                  }`}
                                />
                              </button>
                              <span
                                className={`text-xs truncate ${
                                  isActive
                                    ? 'font-semibold text-[#047857] dark:text-[#6EE7B7]'
                                    : 'text-text-secondary font-medium'
                                }`}
                              >
                                {lesson.title}
                              </span>
                            </div>
                            <span className="text-[11px] font-mono text-text-muted flex-shrink-0">
                              {lesson.duration}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {isOpen && !mod.isMain && mod.lessons && (
                    <div className="border-t border-border-subtle divide-y divide-border-subtle">
                      {mod.lessons.map((sub) => (
                        <div
                          key={sub.id}
                          onClick={() => {
                            showToast(`Loaded preview: ${sub.title}`, 'info');
                          }}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-bg-app cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <MaterialIcon
                              name="check_circle"
                              filled
                              className="text-[18px] text-[#10B981] flex-shrink-0"
                            />
                            <span className="text-xs text-text-secondary font-medium truncate">
                              {sub.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-text-muted flex-shrink-0">
                            {sub.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
