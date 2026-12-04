import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AutoResizeTextarea, MaterialIcon } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

export const MyNotesPage: React.FC = () => {
  const navigate = useNavigate();
  const { notes, addNote, updateNote, deleteNote, showToast } = useLMS();

  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [activeNoteId, setActiveNoteId] = useState<string>(notes[0]?.id || '1');
  const [copied, setCopied] = useState(false);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return notes.filter((n) => {
      const matchCourse = courseFilter === 'all' || n.course === courseFilter;
      const matchType = typeFilter === 'all' || n.type === typeFilter;
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.modulePath.toLowerCase().includes(q);
      return matchCourse && matchType && matchQuery;
    });
  }, [notes, searchQuery, courseFilter, typeFilter]);

  const activeNote = notes.find((n) => n.id === activeNoteId) || filteredNotes[0] || notes[0];

  const handleNewNote = () => {
    const created = addNote({
      course: courseFilter === 'all' ? 'Full Stack Web Development' : courseFilter,
      modulePath: 'Full Stack Web Dev / Custom Study Note',
      title: 'Untitled Architecture Note',
      type: 'Course Notes',
      timestampOrModule: 'Module 4',
      summary: 'Start writing your technical takeaways, patterns, or code snippets...',
      bodyParagraphs: ['Start writing your technical takeaways, patterns, or code snippets...'],
      bullets: ['Key concept summary'],
    });
    setActiveNoteId(created.id);
  };

  const handleCopyCode = () => {
    if (activeNote?.codeSnippet) {
      navigator.clipboard?.writeText(activeNote.codeSnippet).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-space-lg py-space-xl flex flex-col gap-space-lg">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-wider">
              Workspace
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">/</span>
            <span className="font-label-meta text-label-meta text-text-secondary">
              {notes.length} Saved Notes
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            My Notes
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative flex items-center w-full sm:w-64">
            <MaterialIcon
              name="search"
              className="absolute left-3 text-text-muted text-[18px] pointer-events-none"
            />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, code, tags..."
              className="w-full h-10 pl-9 pr-3 bg-bg-sidebar rounded-xl text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none shadow-sm"
            />
          </div>

          <div className="relative">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="h-10 pl-3 pr-8 bg-bg-elevated hover:bg-bg-hover rounded-xl text-text-primary font-body-compact text-body-compact appearance-none cursor-pointer focus:outline-none shadow-sm transition-colors"
            >
              <option value="all">All Courses</option>
              <option value="Full Stack Web Development">Full Stack Web Development</option>
              <option value="System Design & Architecture">System Design &amp; Architecture</option>
              <option value="Data Structures & Algorithms">Data Structures &amp; Algorithms</option>
            </select>
            <MaterialIcon
              name="expand_more"
              className="absolute right-2.5 top-2.5 text-text-muted text-[18px] pointer-events-none"
            />
          </div>

          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="h-10 pl-3 pr-8 bg-bg-elevated hover:bg-bg-hover rounded-xl text-text-primary font-body-compact text-body-compact appearance-none cursor-pointer focus:outline-none shadow-sm transition-colors"
            >
              <option value="all">All Types</option>
              <option value="Video Notes">Video Notes</option>
              <option value="Course Notes">Course Notes</option>
            </select>
            <MaterialIcon
              name="expand_more"
              className="absolute right-2.5 top-2.5 text-text-muted text-[18px] pointer-events-none"
            />
          </div>

          <button
            type="button"
            onClick={handleNewNote}
            className="h-10 px-4 rounded-xl bg-gradient-to-b from-primary-container to-accent-blue-end text-white font-body-compact text-body-compact font-semibold flex items-center gap-1.5 shadow-sm hover:brightness-110 active:translate-y-px transition-all cursor-pointer"
          >
            <MaterialIcon name="add" className="text-[18px]" />
            <span>New Course Note</span>
          </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="flex flex-col lg:flex-row gap-space-lg items-start">
        {/* Left List */}
        <div className="w-full lg:w-[38%] flex flex-col gap-space-sm">
          <div className="flex items-center justify-between px-1 mb-1">
            <span className="font-label-caps text-label-caps uppercase text-text-muted">
              Recent Captures
            </span>
            <span className="font-label-meta text-label-meta text-text-secondary">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>

          <div className="flex flex-col gap-space-sm">
            {filteredNotes.map((item) => {
              const isSelected = activeNote?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNoteId(item.id)}
                  className={`w-full text-left p-space-md rounded-2xl transition-all cursor-pointer group border ${
                    isSelected
                      ? 'bg-bg-hover shadow-sm border-primary/40'
                      : 'bg-bg-surface border-border-subtle hover:bg-bg-elevated shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MaterialIcon
                        name={item.type === 'Video Notes' ? 'play_circle' : 'menu_book'}
                        className={`text-[14px] flex-shrink-0 ${
                          item.type === 'Video Notes' ? 'text-secondary' : 'text-tertiary'
                        }`}
                      />
                      <span className="font-label-meta text-label-meta text-text-secondary truncate">
                        {item.modulePath}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-label-caps text-label-caps flex-shrink-0">
                      {item.timestampOrModule}
                    </span>
                  </div>
                  <h3 className="font-title-card text-title-card text-text-primary mb-1.5 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="font-body-compact text-body-compact text-text-secondary line-clamp-2 mb-3">
                    {item.summary}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-bg-surface text-text-muted font-label-caps text-label-caps">
                      {item.type}
                    </span>
                    <span className="font-label-meta text-label-meta text-text-muted">
                      {item.editedAgo}
                    </span>
                  </div>
                </button>
              );
            })}
            {filteredNotes.length === 0 && (
              <div className="p-space-lg rounded-2xl bg-bg-surface text-center text-text-muted font-body-compact text-body-compact">
                No notes match the current filter.
              </div>
            )}
          </div>
        </div>

        {/* Right Markdown Editor */}
        {activeNote && (
          <div className="w-full lg:w-[62%] relative">
            <div className="hidden dark:block absolute -inset-4 bg-gradient-to-br from-primary-container/10 via-tertiary-container/5 to-transparent rounded-3xl blur-2xl pointer-events-none" />
            <div className="relative rounded-2xl bg-bg-surface border border-border-subtle shadow-sm overflow-hidden flex flex-col">
              <div className="px-space-lg py-space-md bg-bg-elevated/60 border-b border-border-subtle flex flex-wrap items-center justify-between gap-space-sm">
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-text-secondary font-label-meta text-label-meta">
                    <span>{activeNote.course}</span>
                    <span>/</span>
                    <span>{activeNote.timestampOrModule}</span>
                  </div>
                  <input
                    value={activeNote.title}
                    onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                    placeholder="Note title..."
                    className="w-full rounded-lg px-2.5 py-1.5 bg-[rgb(var(--input))] font-headline-md text-headline-md text-[rgb(var(--input-foreground))] border border-transparent hover:border-[rgb(var(--border))] focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-space-sm flex-shrink-0">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-success/10 text-status-success font-label-meta text-label-meta">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
                    <span>{activeNote.editedAgo}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/my-learning')}
                    className="h-9 px-3.5 rounded-xl bg-bg-surface hover:bg-bg-hover text-secondary font-body-compact text-body-compact font-medium flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <MaterialIcon name="play_arrow" className="text-[18px]" />
                    <span>Jump to {activeNote.timestampOrModule} in Player</span>
                  </button>
                </div>
              </div>

              <div className="px-space-lg py-2.5 bg-bg-surface border-b border-border-subtle flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {['format_bold', 'format_italic', 'code', 'format_list_bulleted'].map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => showToast('Markdown formatting applied', 'info')}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                    >
                      <MaterialIcon name={ic} className="text-[18px]" />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => showToast('Exported note as Markdown (.md)', 'success')}
                    className="font-label-meta text-label-meta text-primary hover:underline flex items-center gap-1"
                  >
                    <MaterialIcon name="download" className="text-[15px]" />
                    Export .md
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteNote(activeNote.id);
                    }}
                    className="font-label-meta text-label-meta text-text-muted hover:text-status-error flex items-center gap-1"
                  >
                    <MaterialIcon name="delete" className="text-[15px]" />
                    Delete
                  </button>
                  <span className="font-label-caps text-label-caps text-text-muted uppercase">
                    Markdown
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col gap-space-md">
                <AutoResizeTextarea
                  minRows={8}
                  value={activeNote.bodyParagraphs.join('\n\n')}
                  onChange={(e) =>
                    updateNote(activeNote.id, {
                      bodyParagraphs: e.target.value.split('\n\n'),
                      summary: e.target.value.slice(0, 120),
                    })
                  }
                  placeholder="Write detailed engineering notes, explanations, or observations..."
                  className="font-body-default text-[15px] leading-relaxed"
                />

                {activeNote.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1 text-text-secondary font-body-compact text-body-compact">
                    {activeNote.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {activeNote.codeSnippet && (
                  <div className="rounded-xl bg-bg-surface border border-border-subtle p-space-md overflow-x-auto">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-label-caps text-label-caps text-text-muted uppercase">
                        {activeNote.codeLang || 'Code Snippet'}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="flex items-center gap-1 text-text-secondary hover:text-text-primary font-label-meta text-label-meta transition-colors"
                      >
                        <MaterialIcon name="content_copy" className="text-[15px]" />
                        <span>{copied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="font-mono text-label-regular leading-relaxed text-text-primary whitespace-pre-wrap">
                      <code>{activeNote.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
