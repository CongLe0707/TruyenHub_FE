import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { ComicDetailPage } from './pages/ComicDetailPage';
import { StoryDetailPage } from './pages/StoryDetailPage';
import { ComicReadPage } from './pages/ComicReadPage';
import { StoryReadPage } from './pages/StoryReadPage';

import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageCategoriesPage } from './pages/admin/ManageCategoriesPage';
import { ManageAuthorsPage } from './pages/admin/ManageAuthorsPage';
import { ManageComicsPage } from './pages/admin/ManageComicsPage';
import { ManageStoriesPage } from './pages/admin/ManageStoriesPage';
import { ManageStoryChaptersPage } from './pages/admin/ManageStoryChaptersPage';
import { ManageComicChaptersPage } from './pages/admin/ManageComicChaptersPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<ManageCategoriesPage />} />
          <Route path="authors" element={<ManageAuthorsPage />} />
          <Route path="comics" element={<ManageComicsPage />} />
          <Route path="comic-chapters" element={<ManageComicChaptersPage />} />
          <Route path="stories" element={<ManageStoriesPage />} />
          <Route path="story-chapters" element={<ManageStoryChaptersPage />} />
        </Route>

        {/* Public Routes */}
        <Route path="/login" element={<AuthPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/comic/:id" element={<ComicDetailPage />} />
        <Route path="/story/:id" element={<StoryDetailPage />} />
        <Route path="/comic/chapter/:chapterId" element={<ComicReadPage />} />
        <Route path="/story/chapter/:chapterId" element={<StoryReadPage />} />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
