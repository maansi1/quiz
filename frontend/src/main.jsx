import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import './index.css';

// Layouts
import { Shell } from './components/layout/Shell';

// Pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { QuizList } from './pages/QuizList';
import { QuizDetails } from './pages/QuizDetails';
import { Attempt } from './pages/Attempt';
import { History } from './pages/History';
import { Leaderboard } from './pages/Leaderboard';

// Admin Pages
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminQuizzes } from './pages/AdminQuizzes';
import { AdminUsers } from './pages/AdminUsers';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);

    // Smooth scroll and standard scroll restoration
    window.history.scrollRestoration = 'manual';
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="*" element={
          <ProtectedRoute>
            <Shell theme={theme} setTheme={setTheme}>
              <Routes>
                {/* Student Routes */}
                <Route path="/" element={<Dashboard />} />
                <Route path="/quizzes" element={<QuizList />} />
                <Route path="/quiz/:id" element={<QuizDetails />} />
                <Route path="/attempt/:id" element={<Attempt />} />
                <Route path="/history" element={<History />} />
                <Route path="/leaderboard" element={<Leaderboard />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/quizzes" element={<AdminQuizzes />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/analytics" element={<AdminDashboard />} />

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Shell>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
};

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
