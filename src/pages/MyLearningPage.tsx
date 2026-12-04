import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';
import { PLAYER_LESSONS, PLAYER_POSTER_URL } from '../data/lmsData';

export const MyLearningPage: React.FC = () => {
  const {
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
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState('1.25x');
  const [progressPct, setProgressPct] = useState(44);
  const [autoplay, setAutoplay] = useState(true);
  const [speedBoost, setSpeedBoost] = useState(false);
  const [activeTab, setActiveTab] = useState<'notes' | 'overview' | 'discussion'>('notes');

  const [noteInput, setNoteInput] = useState(
    'Important cleanup idiom: Return function is invoked BEFORE unmounting and right before subsequent effect execution if dependencies change.'
  );
  const [capturedTime, setCapturedTime] = useState<string | null>(null);

  const activeLesson = PLAYER_LESSONS.find((l) => l.id === activeLessonId) || PLAYER_LESSONS[2];
  const lessonCompleted = completedLessons.includes(activeLesson.id);
  const totalDone = 24 + completedLessons.length;
  const totalPct = ((totalDone / 40) * 100).toFixed(totalDone % 40 === 0 ? 0 : 1);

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

  const videoNotes = notes.filter((n) => n.course === 'Full Stack Web Development').slice(0, 4);

  const currentIdx = PLAYER_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const goPrev = () => {
    if (currentIdx > 0) setActiveLessonId(PLAYER_LESSONS[currentIdx - 1].id);
  };
  const goNext = () => {
    if (currentIdx < PLAYER_LESSONS.length - 1) setActiveLessonId(PLAYER_LESSONS[currentIdx + 1].id);
  };

  const cycleSpeed = () => {
    const speeds = ['1x', '1.25x', '1.5x', '2x'];
    const next = speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
    setPlaybackSpeed(next);
  };

  return (
    <div className="p-space-lg max-w-[1560px] mx-auto w-full space-y-space-md">
      {/* Breadcrumb Context */}
      <div className="flex flex-wrap items-center justify-between gap-y-space-xs text-label-meta font-label-meta">
        <nav className="flex items-center gap-space-xs text-text-muted overflow-x-auto whitespace-nowrap">
          <Link to="/explore-courses" className="hover:text-primary transition-colors">
            Courses
          </Link>
          <MaterialIcon name="chevron_right" className="text-[14px]" />
          <Link to="/explore-courses" className="hover:text-primary transition-colors">
            Full Stack Web Development
          </Link>
          <MaterialIcon name="chevron_right" className="text-[14px]" />
          <span className="text-text-secondary">Complete React JS Course</span>
          <MaterialIcon name="chevron_right" className="text-[14px]" />
          <span className="text-secondary font-semibold">Video {activeLesson.id} of 40</span>
        </nav>

        <div className="flex items-center gap-space-sm">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-secondary text-label-caps font-label-caps">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            STREAM SYNC READY
          </span>
          <span className="text-text-muted text-label-meta font-label-meta">Session ID: #RT-9942</span>
        </div>
      </div>

      {/* Main Split (70% Player / 30% Playlist Hub) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Left Column */}
        <section className="lg:col-span-8 flex flex-col gap-space-md min-w-0">
          {/* 16:9 Video Canvas Frame */}
          <div className="relative w-full aspect-video rounded-xl bg-surface-container-lowest overflow-hidden group shadow-2xl flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.01]"
              style={{ backgroundImage: `url('${PLAYER_POSTER_URL}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-surface-container-lowest/20 pointer-events-none" />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="pointer-events-auto w-16 h-16 rounded-full bg-surface-container-highest/80 backdrop-blur-md text-text-primary flex items-center justify-center transform transition-all duration-300 hover:scale-110 shadow-xl opacity-90"
              >
                <MaterialIcon
                  name={isPlaying ? 'pause' : 'play_arrow'}
                  filled
                  className="text-[36px] text-secondary"
                />
              </button>
            </div>

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-space-xs pointer-events-auto">
                <span className="px-2.5 py-1 rounded bg-surface-container-lowest/90 backdrop-blur-sm text-text-primary text-label-caps font-label-caps tracking-wider flex items-center gap-1.5 shadow-sm">
                  <MaterialIcon name="sensors" className="text-status-error text-[14px]" />
                  LIVE CODE RUNNER
                </span>
                <span className="px-2 py-1 rounded bg-bg-surface/80 backdrop-blur-sm text-primary text-label-caps font-label-caps font-semibold">
                  REACT 19 READY
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-space-xs pointer-events-auto">
                <span className="px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-sm text-text-secondary text-label-meta font-label-meta">
                  Hotkeys: <kbd className="text-text-primary">Space</kbd> Play •{' '}
                  <kbd className="text-text-primary">J/L</kbd> Seek
                </span>
              </div>
            </div>

            {/* Scrub Deck */}
            <div className="relative z-10 p-space-md bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/95 to-transparent space-y-space-xs">
              <div
                className="relative w-full h-2 rounded-full bg-surface-container-high cursor-pointer group/scrub"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
                  setProgressPct(pct);
                }}
              >
                <div className="absolute top-0 left-0 h-full w-[65%] rounded-full bg-surface-bright/40" />
                <div
                  className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-secondary to-primary-container flex items-center justify-end transition-all"
                  style={{ width: `${progressPct}%` }}
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-text-primary shadow-md scale-0 group-hover/scrub:scale-125 transition-transform -mr-1.5" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-text-primary">
                <div className="flex items-center gap-space-sm">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="p-1 rounded text-text-primary hover:text-secondary transition-colors"
                    title="Play / Pause"
                  >
                    <MaterialIcon name={isPlaying ? 'pause' : 'play_arrow'} filled className="text-[24px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgressPct((p) => Math.max(0, p - 8))}
                    className="p-1 rounded text-text-secondary hover:text-text-primary transition-colors"
                    title="Rewind 10s"
                  >
                    <MaterialIcon name="replay_10" className="text-[20px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgressPct((p) => Math.min(100, p + 8))}
                    className="p-1 rounded text-text-secondary hover:text-text-primary transition-colors"
                    title="Forward 10s"
                  >
                    <MaterialIcon name="forward_10" className="text-[20px]" />
                  </button>
                  <div className="flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors pl-1">
                    <MaterialIcon name="volume_up" className="text-[20px]" />
                    <div className="w-16 h-1 rounded-full bg-surface-container-high relative overflow-hidden hidden sm:block">
                      <div className="h-full w-[80%] bg-text-primary" />
                    </div>
                  </div>
                  <div className="pl-space-xs font-label-meta text-label-meta text-text-secondary">
                    <span className="text-text-primary font-semibold">12:35</span> / {activeLesson.duration}
                  </div>
                </div>

                <div className="flex items-center gap-space-xs">
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    className="px-2 py-0.5 rounded text-label-caps font-label-caps text-secondary bg-surface-container-high hover:bg-surface-bright transition-colors"
                  >
                    {playbackSpeed}
                  </button>
                  <button
                    type="button"
                    className="px-2 py-0.5 rounded text-label-caps font-label-caps text-text-primary bg-surface-container-high hover:bg-surface-bright transition-colors font-bold tracking-wider"
                  >
                    1080p HD
                  </button>
                  <button type="button" className="p-1 rounded text-text-secondary hover:text-text-primary" title="Subtitles">
                    <MaterialIcon name="closed_caption" className="text-[20px]" />
                  </button>
                  <button type="button" className="p-1 rounded text-text-secondary hover:text-text-primary hidden sm:inline-flex" title="Picture in Picture">
                    <MaterialIcon name="picture_in_picture_alt" className="text-[20px]" />
                  </button>
                  <button type="button" className="p-1 rounded text-text-secondary hover:text-text-primary" title="Fullscreen">
                    <MaterialIcon name="fullscreen" className="text-[20px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Meta Bar & Interactive Actions */}
          <div className="bg-bg-surface rounded-xl p-space-md space-y-space-md shadow-md">
            <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-space-md">
              <div className="space-y-space-xs min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-label-caps font-label-caps bg-surface-container-high text-primary font-semibold">
                    LESSON {activeLesson.id}
                  </span>
                  <span className="text-text-muted text-label-meta font-label-meta">Updated 3 days ago</span>
                </div>
                <h1 className="font-headline-md text-headline-md text-text-primary tracking-tight">
                  {activeLesson.title}
                </h1>
                <div className="flex items-center gap-space-md pt-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-text-primary text-label-caps">
                      TD
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-body-compact font-title-card text-text-primary">
                        <span>TechDev Academy</span>
                        <MaterialIcon name="verified" filled className="text-secondary text-[16px]" />
                      </div>
                      <p className="text-label-meta font-label-meta text-text-muted">
                        480K Developers enrolled
                      </p>
                    </div>
                  </div>
                  <div className="h-6 w-0.5 bg-surface-container-high hidden sm:block" />
                  <div className="hidden sm:flex flex-col">
                    <span className="text-label-caps font-label-caps text-text-muted">
                      CURRICULUM MODULE
                    </span>
                    <span className="text-body-compact font-body-compact text-text-secondary">
                      04: Reactive State &amp; Lifecycles
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-space-xs shrink-0 self-start xl:self-center">
                <div className="flex items-center rounded-lg bg-bg-elevated p-1">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="p-1.5 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                    title="Previous Video"
                  >
                    <MaterialIcon name="skip_previous" className="text-[20px]" />
                  </button>
                  <span className="px-2 text-label-caps font-label-caps text-text-muted">
                    {activeLesson.id} / 40
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    className="p-1.5 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                    title="Next Video"
                  >
                    <MaterialIcon name="skip_next" className="text-[20px]" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`px-space-md py-2 rounded-lg font-title-card text-body-compact flex items-center gap-1.5 transition-all shadow-sm active:scale-95 ${
                    lessonCompleted
                      ? 'bg-status-success text-surface-container-lowest'
                      : 'bg-surface-container-high hover:bg-status-success/20 text-status-success'
                  }`}
                >
                  <MaterialIcon name="check_circle" filled className="text-[18px]" />
                  <span>
                    {lessonCompleted ? `Completed (Video ${activeLesson.id})` : 'Mark as Completed'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleBookmark(`lesson-${activeLesson.id}`, activeLesson.title)}
                  className={`p-2 rounded-lg bg-bg-elevated hover:bg-bg-hover transition-colors ${
                    isBookmarked(`lesson-${activeLesson.id}`) ? 'text-secondary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                  title="Bookmark Video"
                >
                  <MaterialIcon
                    name="bookmark_add"
                    filled={isBookmarked(`lesson-${activeLesson.id}`)}
                    className="text-[20px]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => showToast('Lesson timestamp link copied', 'info')}
                  className="p-2 rounded-lg bg-bg-elevated text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                  title="Share Lesson"
                >
                  <MaterialIcon name="share" className="text-[20px]" />
                </button>

                <div className="flex items-center gap-2 pl-space-xs py-1.5">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoplay}
                      onChange={(e) => setAutoplay(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-primary after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container" />
                  </label>
                  <span className="text-label-caps font-label-caps text-text-secondary">AUTOPLAY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Workspace Deck */}
          <div className="bg-bg-surface rounded-xl overflow-hidden shadow-md">
            <div className="flex items-center justify-between px-space-md pt-space-xs bg-bg-sidebar overflow-x-auto">
              <div className="flex items-center gap-space-sm">
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className={`px-space-md py-3 text-body-compact font-title-card flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'notes'
                      ? 'text-secondary border-b-2 border-secondary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <MaterialIcon name="edit_note" className="text-[18px]" />
                  <span>Interactive Notes</span>
                  <span className="px-1.5 py-0.5 rounded-full text-label-caps font-label-caps bg-surface-container-high text-text-primary">
                    {videoNotes.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`px-space-md py-3 text-body-compact font-title-card flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'overview'
                      ? 'text-secondary border-b-2 border-secondary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <MaterialIcon name="menu_book" className="text-[18px]" />
                  <span>Overview &amp; Code Resources</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('discussion')}
                  className={`px-space-md py-3 text-body-compact font-title-card flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'discussion'
                      ? 'text-secondary border-b-2 border-secondary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <MaterialIcon name="forum" className="text-[18px]" />
                  <span>Discussion &amp; QA</span>
                  <span className="px-1.5 py-0.5 rounded-full text-label-caps font-label-caps bg-bg-elevated text-text-muted">
                    48
                  </span>
                </button>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-text-muted text-label-meta font-label-meta">
                <MaterialIcon name="cloud_done" className="text-[16px]" />
                <span>Notes Auto-Saved</span>
              </div>
            </div>

            {activeTab === 'notes' && (
              <div className="p-space-md space-y-space-md">
                <div className="bg-bg-elevated rounded-xl p-space-md space-y-space-sm">
                  <div className="flex flex-wrap items-center justify-between gap-space-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCaptureTimestamp}
                        className={`px-2.5 py-1.5 rounded-lg text-label-caps font-label-caps flex items-center gap-1.5 transition-colors ${
                          capturedTime
                            ? 'bg-secondary text-surface-container-lowest'
                            : 'bg-surface-container text-secondary hover:bg-surface-container-high'
                        }`}
                      >
                        <MaterialIcon name={capturedTime ? 'check' : 'schedule'} className="text-[16px]" />
                        <span>
                          {capturedTime ? `Timestamp ${capturedTime} Attached!` : 'Capture Timestamp (12:35)'}
                        </span>
                      </button>
                      <span className="text-label-meta font-label-meta text-text-muted">
                        Will anchor markdown card to current frame
                      </span>
                    </div>
                    <div className="flex items-center gap-1 bg-bg-surface p-1 rounded-lg text-text-secondary">
                      {['format_bold', 'format_italic', 'code', 'format_list_bulleted'].map((ic) => (
                        <button
                          key={ic}
                          type="button"
                          onClick={() =>
                            setNoteInput((prev) =>
                              ic === 'code' ? `${prev}\n\`\`\`ts\n// code snippet\n\`\`\`` : prev
                            )
                          }
                          className={`p-1 rounded hover:text-text-primary hover:bg-bg-hover ${
                            ic === 'code' ? 'text-secondary' : ''
                          }`}
                        >
                          <MaterialIcon name={ic} className="text-[16px]" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    rows={3}
                    placeholder="Take technical notes, record key concepts, or paste snippet dependencies..."
                    className="w-full bg-surface-container-lowest rounded-lg p-space-sm text-body-compact font-body-compact text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-secondary transition-all resize-none"
                  />

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-label-meta font-label-meta text-text-muted">
                      Supports GitHub Flavored Markdown
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setNoteInput('')}
                        className="px-space-md py-1.5 rounded-lg bg-surface-container text-text-secondary text-body-compact font-body-compact hover:text-text-primary"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveNote}
                        className="px-space-md py-1.5 rounded-lg bg-gradient-to-r from-primary-container to-accent-blue-end text-text-primary font-title-card text-body-compact hover:opacity-95 shadow-sm"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-text-primary flex items-center justify-between">
                    <span>Personal Video Annotations</span>
                    <span className="text-label-caps font-label-caps text-text-muted">
                      {videoNotes.length} NOTES CREATED
                    </span>
                  </h3>

                  {videoNotes.map((note) => (
                    <div
                      key={note.id}
                      className="bg-surface-container rounded-xl p-space-md space-y-space-xs transition-colors hover:bg-surface-container-high group"
                    >
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setProgressPct(44)}
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-lowest text-secondary font-label-caps text-label-caps hover:underline"
                        >
                          <MaterialIcon name="play_circle" className="text-[14px]" />
                          <span>{note.timestampOrModule}</span>
                        </button>
                        <div className="flex items-center gap-2 text-text-muted text-label-meta font-label-meta">
                          <span>{note.title}</span>
                          <button
                            type="button"
                            onClick={() => deleteNote(note.id)}
                            className="opacity-0 group-hover:opacity-100 hover:text-status-error p-1 transition-opacity"
                            title="Delete note"
                          >
                            <MaterialIcon name="delete" className="text-[16px]" />
                          </button>
                        </div>
                      </div>
                      <p className="text-body-compact font-body-compact text-text-secondary leading-relaxed">
                        {note.bodyParagraphs[0] || note.summary}
                      </p>
                      {note.codeSnippet && (
                        <div className="bg-surface-container-lowest rounded-lg p-space-sm font-mono text-label-meta text-on-surface overflow-x-auto">
                          <pre className="whitespace-pre-wrap">{note.codeSnippet}</pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="p-space-md space-y-space-md">
                <div className="space-y-space-xs">
                  <h3 className="font-headline-sm text-headline-sm text-text-primary">
                    Lesson Description
                  </h3>
                  <p className="font-body-default text-body-default text-text-secondary leading-relaxed">
                    In this video session, we master the subtleties of synchronization in modern React
                    applications. You will learn the exact timeline of when cleanup callbacks fire,
                    how to prevent race conditions during network requests, and why omitting values
                    from dependencies array creates stale closure traps.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md pt-space-xs">
                  <div className="p-space-md rounded-xl bg-surface-container space-y-space-xs">
                    <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
                      Repository Code
                    </span>
                    <h4 className="font-title-card text-title-card text-text-primary">
                      Starter &amp; Completed Codebase
                    </h4>
                    <p className="font-body-compact text-body-compact text-text-muted">
                      Includes Vitest test suites verifying hook teardown memory isolation.
                    </p>
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => showToast('Opening GitHub starter repository...', 'info')}
                        className="px-3 py-1.5 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary text-label-meta font-label-meta flex items-center gap-1.5"
                      >
                        <MaterialIcon name="terminal" className="text-[16px]" />
                        GitHub Repo
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast('Downloading lecture slides PDF...', 'info')}
                        className="px-3 py-1.5 rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary text-label-meta font-label-meta flex items-center gap-1.5"
                      >
                        <MaterialIcon name="file_download" className="text-[16px]" />
                        Slides (PDF)
                      </button>
                    </div>
                  </div>
                  <div className="p-space-md rounded-xl bg-surface-container space-y-space-xs">
                    <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-wider">
                      Prerequisites Check
                    </span>
                    <h4 className="font-title-card text-title-card text-text-primary">
                      Verified Dependencies
                    </h4>
                    <div className="space-y-1 pt-1 text-label-meta font-label-meta text-text-secondary">
                      <div className="flex items-center gap-1.5 text-status-success">
                        <MaterialIcon name="check_circle" className="text-[16px]" />
                        <span>Video 24: Component Lifecycle Phases (Passed)</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-status-success">
                        <MaterialIcon name="check_circle" className="text-[16px]" />
                        <span>Video 25: useState &amp; Re-rendering Mechanics (Passed)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'discussion' && (
              <div className="p-space-md space-y-space-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-text-primary">
                      Developer Discussion Thread
                    </h3>
                    <p className="font-body-compact text-body-compact text-text-muted">
                      48 questions and solutions discussed by community engineers
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast('Question composer opened', 'info')}
                    className="px-space-md py-1.5 rounded-lg bg-surface-container-high text-secondary hover:bg-surface-bright text-body-compact font-title-card"
                  >
                    Ask a Question
                  </button>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container space-y-space-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container font-bold text-label-caps flex items-center justify-center">
                        DK
                      </div>
                      <span className="text-body-compact font-title-card text-text-primary">David K.</span>
                      <span className="px-2 py-0.5 rounded text-label-caps font-label-caps bg-surface-container-high text-secondary">
                        Instructor Reply
                      </span>
                    </div>
                    <span className="text-label-meta font-label-meta text-text-muted">2 hours ago</span>
                  </div>
                  <p className="text-body-compact font-body-compact text-text-secondary">
                    "What happens if I instantiate an AbortController inside the useEffect body? Does
                    cleanup hold onto the same reference?"
                  </p>
                  <div className="p-space-sm rounded-lg bg-surface-container-lowest text-label-meta font-label-meta text-text-muted border-l-2 border-primary-container">
                    <strong className="text-text-primary">TechDev Academy:</strong> Yes! Because the
                    cleanup function forms a closure over the scope in which it was declared, it
                    references the exact same AbortController instance created in that execution
                    cycle.
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Persistent Playlist Track Hub */}
        <aside className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="bg-bg-surface rounded-xl p-space-md space-y-space-md shadow-lg sticky top-[88px]">
            <div className="space-y-space-xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-label-caps font-label-caps bg-primary-container/20 text-primary font-semibold uppercase">
                  Active Track
                </span>
                <span className="inline-flex items-center gap-1 text-label-meta font-label-meta text-status-success font-medium">
                  <span className="w-2 h-2 rounded-full bg-status-success" />
                  In Progress
                </span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-text-primary leading-tight">
                Complete React JS Mastery Course
              </h2>
              <div className="pt-space-xs space-y-1.5">
                <div className="flex items-center justify-between text-label-meta font-label-meta">
                  <span className="text-text-muted">Module Completion</span>
                  <span className="text-secondary font-semibold font-title-card">
                    {totalPct}% ({totalDone} / 40)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-secondary to-primary-container transition-all duration-500"
                    style={{ width: `${totalPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-label-caps font-label-caps text-text-muted pt-1">
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="timer" className="text-[14px]" />
                    18h 45m Total
                  </span>
                  <span className="flex items-center gap-1">
                    <MaterialIcon name="videocam" className="text-[14px]" />
                    40 Lessons
                  </span>
                  <span className="text-secondary font-medium">{40 - totalDone} Remaining</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-surface-container-high">
              <span className="text-label-caps font-label-caps text-text-muted uppercase tracking-wider">
                Module 4: Hooks System
              </span>
              <span className="text-label-caps font-label-caps text-primary">View All (40)</span>
            </div>

            <div className="space-y-space-xs max-h-[540px] overflow-y-auto pr-1">
              {PLAYER_LESSONS.map((lesson) => {
                const isDone = completedLessons.includes(lesson.id);
                const isCurrent = activeLesson.id === lesson.id;

                if (isCurrent) {
                  return (
                    <div
                      key={lesson.id}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className="flex flex-col gap-2 p-space-sm rounded-xl bg-surface-container-high border-l-4 border-secondary shadow-md cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-space-sm">
                        <div className="shrink-0 w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                          <MaterialIcon name="volume_up" filled className="text-[20px] animate-pulse" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 text-label-caps font-label-caps text-secondary font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
                              NOW PLAYING #{lesson.id}
                            </span>
                            <span className="text-label-meta font-label-meta text-secondary font-semibold">
                              12:35 / {lesson.duration}
                            </span>
                          </div>
                          <h4 className="text-body-compact font-title-card text-text-primary truncate">
                            {lesson.title}
                          </h4>
                        </div>
                      </div>
                      <div className="w-full bg-surface-container-lowest h-1.5 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full rounded-full" style={{ width: `${progressPct}%` }} />
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={lesson.id}
                    onClick={() => setActiveLessonId(lesson.id)}
                    className={`flex items-center gap-space-sm p-space-sm rounded-xl transition-colors cursor-pointer group ${
                      isDone
                        ? 'bg-surface-container/60 hover:bg-surface-container'
                        : 'bg-surface-container/40 hover:bg-surface-container-high'
                    }`}
                  >
                    <div
                      className={`shrink-0 w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center ${
                        isDone
                          ? 'text-status-success'
                          : lesson.status === 'milestone'
                          ? 'text-tertiary'
                          : 'text-text-muted group-hover:text-text-primary'
                      }`}
                    >
                      <MaterialIcon
                        name={
                          isDone
                            ? 'check_circle'
                            : lesson.status === 'milestone'
                            ? 'construction'
                            : lesson.status === 'up-next'
                            ? 'play_circle'
                            : 'radio_button_unchecked'
                        }
                        filled={isDone}
                        className="text-[20px]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-label-caps font-label-caps ${
                            lesson.status === 'milestone'
                              ? 'text-tertiary'
                              : lesson.status === 'up-next'
                              ? 'text-primary'
                              : 'text-text-muted'
                          }`}
                        >
                          {lesson.status === 'milestone'
                            ? `MILESTONE #${lesson.id}`
                            : lesson.status === 'up-next'
                            ? `UP NEXT #${lesson.id}`
                            : `#${lesson.id}`}
                        </span>
                        <span className="text-label-meta font-label-meta text-text-muted">
                          {lesson.duration}
                        </span>
                      </div>
                      <h4 className="text-body-compact font-body-compact text-text-secondary truncate group-hover:text-text-primary">
                        {lesson.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-space-sm rounded-xl bg-surface-container-lowest flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MaterialIcon name="bolt" className="text-secondary text-[20px]" />
                <div className="flex flex-col">
                  <span className="text-label-caps font-label-caps text-text-primary">
                    Speed Boost Mode
                  </span>
                  <span className="text-label-meta font-label-meta text-text-muted">
                    Skip silence &amp; intros
                  </span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={speedBoost}
                  onChange={(e) => {
                    setSpeedBoost(e.target.checked);
                    showToast(e.target.checked ? 'Speed Boost enabled' : 'Speed Boost disabled', 'info');
                  }}
                  className="sr-only peer"
                />
                <div className="w-8 h-4 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-text-primary after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-secondary" />
              </label>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
