import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOOKMARK_PLAYLISTS,
  INITIAL_NOTES,
  INITIAL_ROADMAP_MILESTONES,
  NoteItem,
  PlaylistItem,
  RoadmapMilestone,
} from '../data/lmsData';

export interface UserSettings {
  name: string;
  role: string;
  goal: string;
  email: string;
  dailyGoalMinutes: number;
  minutesCompletedToday: number;
  streakDays: number;
  language: string;
  theme: 'command-dark' | 'obsidian-focus' | 'system-sync';
  notifications: {
    dailyReminder: boolean;
    completionAlerts: boolean;
    weeklyDigest: boolean;
  };
}

interface CompareEntry {
  id: string;
  title: string;
  instructor: string;
  hours: number;
  videosCount: number;
  qualityScore: number;
  difficulty: string;
}

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface LMSContextValue {
  user: UserSettings;
  updateUser: (partial: Partial<UserSettings>) => void;
  bookmarkedIds: string[];
  toggleBookmark: (id: string, title?: string) => void;
  isBookmarked: (id: string) => boolean;
  savedPlaylists: (PlaylistItem & { category: string; channel: string })[];
  removeSavedPlaylist: (id: string) => void;
  notes: NoteItem[];
  addNote: (note: Omit<NoteItem, 'id' | 'editedAgo'>) => NoteItem;
  updateNote: (id: string, partial: Partial<NoteItem>) => void;
  deleteNote: (id: string) => void;
  completedLessons: number[];
  toggleLessonComplete: (lessonId: number) => void;
  milestones: RoadmapMilestone[];
  toggleMilestone: (id: string) => void;
  compareItems: CompareEntry[];
  toggleCompareItem: (item: CompareEntry) => void;
  clearCompare: () => void;
  isCompareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  toggleDarkMode: () => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

const DEFAULT_USER: UserSettings = {
  name: 'Alex Morgan',
  role: 'Full-Stack Apprentice',
  goal: 'Junior Full-Stack Engineer',
  email: 'alex.morgan@bytepath.dev',
  dailyGoalMinutes: 60,
  minutesCompletedToday: 45,
  streakDays: 5,
  language: 'en',
  theme: 'command-dark',
  notifications: {
    dailyReminder: true,
    completionAlerts: true,
    weeklyDigest: false,
  },
};

const LMSContext = createContext<LMSContextValue | null>(null);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSettings>(() => {
    try {
      const stored = localStorage.getItem('bytepath_user');
      return stored ? { ...DEFAULT_USER, ...JSON.parse(stored) } : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('bytepath_bookmarks');
      return stored ? JSON.parse(stored) : ['c10-1', 'rec-2', ...INITIAL_BOOKMARK_PLAYLISTS.map((p) => p.id)];
    } catch {
      return ['c10-1', 'rec-2', ...INITIAL_BOOKMARK_PLAYLISTS.map((p) => p.id)];
    }
  });

  const [savedPlaylists, setSavedPlaylists] = useState(INITIAL_BOOKMARK_PLAYLISTS);
  const [notes, setNotes] = useState<NoteItem[]>(INITIAL_NOTES);
  const [completedLessons, setCompletedLessons] = useState<number[]>([24, 25]);
  const [milestones, setMilestones] = useState<RoadmapMilestone[]>(INITIAL_ROADMAP_MILESTONES);
  const [compareItems, setCompareItems] = useState<CompareEntry[]>([]);
  const [isCompareModalOpen, setCompareModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      localStorage.removeItem('bytepath_dark_mode');
      return localStorage.getItem('bytepath_theme_mode_v2') === 'dark';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('bytepath_theme_mode_v2', darkMode ? 'dark' : 'white');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  useEffect(() => {
    try {
      localStorage.setItem('bytepath_user', JSON.stringify(user));
    } catch {
      // ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('bytepath_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  const showToast = (text: string, tone: 'success' | 'info' | 'warning' = 'info') => {
    setToast({ id: Date.now(), text, tone });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const updateUser = (partial: Partial<UserSettings>) => {
    setUser((prev) => ({ ...prev, ...partial }));
  };

  const toggleBookmark = (id: string, title?: string) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? `Removed ${title ? `"${title}"` : 'item'} from Bookmarks` : `Saved ${title ? `"${title}"` : 'item'} to Bookmarks`, exists ? 'info' : 'success');
      return next;
    });
  };

  const isBookmarked = (id: string) => bookmarkedIds.includes(id);

  const removeSavedPlaylist = (id: string) => {
    setSavedPlaylists((prev) => prev.filter((item) => item.id !== id));
    setBookmarkedIds((prev) => prev.filter((item) => item !== id));
    showToast('Bookmark removed', 'info');
  };

  const addNote = (note: Omit<NoteItem, 'id' | 'editedAgo'>): NoteItem => {
    const created: NoteItem = {
      ...note,
      id: String(Date.now()),
      editedAgo: 'Edited just now',
    };
    setNotes((prev) => [created, ...prev]);
    showToast('Note saved to workspace', 'success');
    return created;
  };

  const updateNote = (id: string, partial: Partial<NoteItem>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...partial, editedAgo: 'Auto-saved just now' } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    showToast('Note deleted', 'info');
  };

  const toggleLessonComplete = (lessonId: number) => {
    setCompletedLessons((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      showToast(exists ? `Lesson #${lessonId} marked incomplete` : `Lesson #${lessonId} marked completed! +25 XP`, exists ? 'info' : 'success');
      return next;
    });
  };

  const toggleMilestone = (id: string) => {
    setMilestones((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              completed: !m.completed,
              statusText: !m.completed ? 'Completed' : 'Active Objective',
            }
          : m
      )
    );
  };

  const toggleCompareItem = (item: CompareEntry) => {
    setCompareItems((prev) => {
      const exists = prev.some((c) => c.id === item.id);
      if (exists) {
        return prev.filter((c) => c.id !== item.id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 playlists at once', 'warning');
        return prev;
      }
      return [...prev, item];
    });
  };

  const clearCompare = () => setCompareItems([]);

  return (
    <LMSContext.Provider
      value={{
        user,
        updateUser,
        bookmarkedIds,
        toggleBookmark,
        isBookmarked,
        savedPlaylists,
        removeSavedPlaylist,
        notes,
        addNote,
        updateNote,
        deleteNote,
        completedLessons,
        toggleLessonComplete,
        milestones,
        toggleMilestone,
        compareItems,
        toggleCompareItem,
        clearCompare,
        isCompareModalOpen,
        setCompareModalOpen,
        darkMode,
        setDarkMode,
        toggleDarkMode,
        toast,
        showToast,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
};

export function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) {
    throw new Error('useLMS must be used within LMSProvider');
  }
  return ctx;
}
