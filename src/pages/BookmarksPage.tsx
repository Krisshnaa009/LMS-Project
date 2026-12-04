import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MaterialIcon, SafeImage } from '../components/MediaElements';
import { useLMS } from '../context/LMSContext';

const SAVED_COURSES = [
  { id: 'sc-1', tag: 'Full-Stack', tagCls: 'bg-primary-container/15 text-primary', title: 'Full-Stack Rust & WebAssembly', meta: '12 modules • 28 hours total' },
  { id: 'sc-2', tag: 'Systems', tagCls: 'bg-tertiary-container/15 text-tertiary', title: 'Operating Systems: Three Easy Pieces', meta: '9 modules • 18 hours total' },
  { id: 'sc-3', tag: 'Frontend', tagCls: 'bg-secondary-container/15 text-secondary', title: 'React Server Components Deep Dive', meta: '7 modules • 11 hours total' },
];

const SAVED_VIDEOS = [
  { id: 'sv-1', duration: '18:42', title: 'Understanding Event Loops in Node.js', meta: 'JSConf • Saved 2d ago' },
  { id: 'sv-2', duration: '42:15', title: 'Zero-Copy Networking Explained', meta: 'Systems With Dan • Saved 4d ago' },
  { id: 'sv-3', duration: '27:09', title: 'CSS Grid Subgrid in Production', meta: 'Kevin Powell • Saved 1w ago' },
  { id: 'sv-4', duration: '31:20', title: 'PostgreSQL MVCC Internals', meta: 'Hussein Nasser • Saved 1w ago' },
  { id: 'sv-5', duration: '24:05', title: 'Building Custom React Hooks', meta: 'Academind • Saved 2w ago' },
  { id: 'sv-6', duration: '19:50', title: 'Docker Multi-Stage Builds', meta: 'TechWorld with Nana • Saved 2w ago' },
];

export const BookmarksPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedPlaylists, removeSavedPlaylist } = useLMS();

  const [activeTab, setActiveTab] = useState<'playlists' | 'courses' | 'videos'>('playlists');
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filteredPlaylists = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return savedPlaylists.filter((p) => {
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.channel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchCat = category === 'all' || p.category === category;
      return matchQuery && matchCat;
    });
  }, [savedPlaylists, searchQuery, category]);

  return (
    <div className="max-w-[1440px] mx-auto w-full px-space-lg md:px-space-xl py-space-xl flex flex-col gap-space-xl">
      {/* Header & Search/Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
              Workspace / Library
            </span>
            <span className="text-text-muted font-label-meta text-label-meta">•</span>
            <span className="font-label-meta text-label-meta text-text-muted">
              {savedPlaylists.length + SAVED_COURSES.length + SAVED_VIDEOS.length} saved items
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-text-primary tracking-tight">
            Bookmarks
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm w-full lg:w-auto">
          <div className="relative flex-1 sm:w-72">
            <MaterialIcon
              name="search"
              className="absolute left-space-md top-1/2 -translate-y-1/2 text-text-muted text-[18px] pointer-events-none"
            />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, channel, or tag..."
              className="w-full h-10 pl-10 pr-space-md bg-bg-sidebar rounded-lg text-text-primary font-body-compact text-body-compact placeholder:text-text-muted focus:outline-none focus:bg-bg-elevated transition-colors"
            />
          </div>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 pl-space-md pr-9 bg-bg-sidebar rounded-lg text-text-secondary font-body-compact text-body-compact focus:outline-none focus:bg-bg-elevated appearance-none cursor-pointer transition-colors"
            >
              <option value="all">All Categories</option>
              <option value="Frontend">Frontend</option>
              <option value="Systems">Systems</option>
              <option value="Backend">Backend</option>
              <option value="DevOps">DevOps</option>
              <option value="AI / ML">AI / ML</option>
            </select>
            <MaterialIcon
              name="expand_more"
              className="absolute right-space-sm top-1/2 -translate-y-1/2 text-text-muted text-[18px] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-space-sm bg-bg-surface border border-border-subtle p-1.5 rounded-xl w-fit overflow-x-auto max-w-full shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('playlists')}
          className={`px-space-md py-2 rounded-lg font-body-compact text-body-compact font-medium transition-all flex items-center gap-space-sm ${
            activeTab === 'playlists'
              ? 'bg-bg-hover text-primary font-semibold border border-primary/25 shadow-sm'
              : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover/50'
          }`}
        >
          <span>Saved Playlists</span>
          <span className="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-caps text-label-caps">
            {savedPlaylists.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('courses')}
          className={`px-space-md py-2 rounded-lg font-body-compact text-body-compact font-medium transition-all flex items-center gap-space-sm ${
            activeTab === 'courses'
              ? 'bg-bg-hover text-primary font-semibold border border-primary/25 shadow-sm'
              : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover/50'
          }`}
        >
          <span>Saved Courses</span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-text-muted font-label-caps text-label-caps">
            {SAVED_COURSES.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className={`px-space-md py-2 rounded-lg font-body-compact text-body-compact font-medium transition-all flex items-center gap-space-sm ${
            activeTab === 'videos'
              ? 'bg-bg-hover text-primary font-semibold border border-primary/25 shadow-sm'
              : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover/50'
          }`}
        >
          <span>Saved Videos</span>
          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-text-muted font-label-caps text-label-caps">
            {SAVED_VIDEOS.length}
          </span>
        </button>
      </div>

      {/* Playlists Panel */}
      {activeTab === 'playlists' && (
        <>
          {filteredPlaylists.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {filteredPlaylists.map((item) => (
                <article
                  key={item.id}
                  className="bg-bg-surface border border-border-subtle rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-bg-elevated">
                      <SafeImage
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        src={item.thumbnail}
                        alt={item.title}
                        fallbackLabel={item.channel}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/15 to-transparent dark:from-bg-app/90 dark:via-bg-app/20" />
                      <button
                        type="button"
                        onClick={() => removeSavedPlaylist(item.id)}
                        aria-label="Remove bookmark"
                        className="absolute top-space-sm right-space-sm w-9 h-9 rounded-full bg-white/95 dark:bg-bg-app/80 backdrop-blur-md flex items-center justify-center text-primary hover:text-status-error hover:bg-bg-elevated transition-colors shadow-sm"
                      >
                        <MaterialIcon name="bookmark" filled className="text-[20px]" />
                      </button>
                      <div className="absolute bottom-space-sm left-space-sm flex items-center gap-space-xs px-2.5 py-1 rounded-md bg-white/95 dark:bg-bg-app/85 backdrop-blur-md shadow-sm">
                        <MaterialIcon name="playlist_play" className="text-[14px] text-secondary" />
                        <span className="font-label-meta text-label-meta text-text-primary">
                          {item.durationLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-space-lg flex flex-col gap-space-sm">
                      <div className="flex items-center justify-between gap-space-sm">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-container/15 text-primary font-label-caps text-label-caps uppercase">
                          {item.category}
                        </span>
                        <span className="font-label-meta text-label-meta text-text-muted">
                          {item.channel}
                        </span>
                      </div>
                      <h2 className="font-title-card text-title-card text-text-primary line-clamp-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <div className="px-space-lg pb-space-lg flex flex-col gap-space-md">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label-meta text-label-meta text-text-secondary">
                          Progress
                        </span>
                        <span
                          className={`font-label-caps text-label-caps ${
                            (item.progress ?? 0) > 0 ? 'text-secondary' : 'text-text-muted'
                          }`}
                        >
                          {(item.progress ?? 0) > 0 ? `${item.progress}%` : 'Not Started'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-bg-elevated overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-secondary to-primary-container transition-all duration-300"
                          style={{ width: `${item.progress ?? 0}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('/my-learning')}
                      className={`w-full py-2.5 px-space-md rounded-lg font-body-compact text-body-compact font-semibold transition-all flex items-center justify-center gap-space-xs ${
                        (item.progress ?? 0) > 0
                          ? 'bg-gradient-to-b from-primary-container to-accent-blue-end text-white hover:brightness-110'
                          : 'bg-bg-elevated hover:bg-bg-hover text-text-primary'
                      }`}
                    >
                      <MaterialIcon
                        name={(item.progress ?? 0) > 0 ? 'play_arrow' : 'play_circle'}
                        className="text-[18px]"
                      />
                      <span>{(item.progress ?? 0) > 0 ? 'Resume Learning' : 'Start Learning'}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-space-xl flex flex-col items-center justify-center text-center gap-space-sm bg-bg-surface rounded-xl p-space-xl">
              <MaterialIcon name="bookmark_border" className="text-[40px] text-text-muted" />
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                No matching bookmarks
              </h3>
              <p className="font-body-compact text-body-compact text-text-secondary max-w-md">
                Try adjusting your search query or category filter to find your saved playlists.
              </p>
            </div>
          )}
        </>
      )}

      {/* Courses Panel */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {SAVED_COURSES.map((c) => (
            <div
              key={c.id}
              className="bg-bg-surface border border-border-subtle rounded-xl p-space-lg shadow-sm flex flex-col justify-between gap-space-md"
            >
              <div className="flex items-start justify-between gap-space-sm">
                <span className={`px-2.5 py-0.5 rounded-full font-label-caps text-label-caps uppercase ${c.tagCls}`}>
                  {c.tag}
                </span>
                <MaterialIcon name="bookmark" filled className="text-primary text-[20px]" />
              </div>
              <div>
                <h3 className="font-title-card text-title-card text-text-primary">{c.title}</h3>
                <p className="font-body-compact text-body-compact text-text-secondary mt-1">{c.meta}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/explore-courses')}
                className="w-full py-2 px-space-md rounded-lg bg-bg-elevated hover:bg-bg-hover text-text-primary font-body-compact text-body-compact font-semibold transition-colors"
              >
                Open Course
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Videos Panel */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {SAVED_VIDEOS.map((v) => (
            <div
              key={v.id}
              onClick={() => navigate('/my-learning')}
              className="bg-bg-surface border border-border-subtle hover:bg-bg-elevated rounded-xl p-space-lg shadow-sm flex items-center justify-between gap-space-md cursor-pointer transition-colors"
            >
              <div className="min-w-0">
                <span className="font-label-caps text-label-caps text-secondary">{v.duration}</span>
                <h3 className="font-title-card text-title-card text-text-primary truncate">
                  {v.title}
                </h3>
                <p className="font-label-meta text-label-meta text-text-muted truncate">{v.meta}</p>
              </div>
              <MaterialIcon name="bookmark" filled className="text-primary text-[20px] flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
