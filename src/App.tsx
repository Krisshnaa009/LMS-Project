import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { LMSProvider } from './context/LMSContext';
import { AchievementsPage } from './pages/AchievementsPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { ExploreCoursesPage } from './pages/ExploreCoursesPage';
import { HelpSupportPage } from './pages/HelpSupportPage';
import { LearningHistoryPage } from './pages/LearningHistoryPage';
import { MyLearningPage } from './pages/MyLearningPage';
import { MyNotesPage } from './pages/MyNotesPage';
import { MyRoadmapsPage } from './pages/MyRoadmapsPage';
import { OverviewPage } from './pages/OverviewPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { TopPlaylistsPage } from './pages/TopPlaylistsPage';
import { UserProfilePage } from './pages/UserProfilePage';

export function App() {
  return (
    <LMSProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Navigate to="/overview" replace />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/explore-courses" element={<ExploreCoursesPage />} />
            <Route path="/my-learning" element={<MyLearningPage />} />
            <Route path="/my-roadmaps" element={<MyRoadmapsPage />} />
            <Route path="/top-playlists" element={<TopPlaylistsPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/my-notes" element={<MyNotesPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/learning-history" element={<LearningHistoryPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/help-support" element={<HelpSupportPage />} />
            <Route path="/profile" element={<UserProfilePage />} />
            <Route path="*" element={<Navigate to="/overview" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LMSProvider>
  );
}

export default App;
