// frontend/src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Components
import AuthComponent     from './components/AuthComponent';
import CourseComponent   from './components/CourseComponent';
import QuizComponent     from './components/QuizComponent';
import DiscussionComponent from './components/DiscussionComponent';
import AdminDashboard    from './components/AdminDashboard';

// Context & Styles
import { AuthProvider }  from './contexts/AuthContext';
import './styles.css';

const App = () => {
  const { t } = useTranslation();

  return (
    <AuthProvider>
      <div className="app">
        <header className="app-header">
          <h1>{t('Educational Website')}</h1>
          <nav>
            <ul>
              <li><a href="/login">{t('Login')}</a></li>
              <li><a href="/courses">{t('Courses')}</a></li>
              <li><a href="/discussion">{t('Discussion')}</a></li>
              <li><a href="/admin">{t('Admin')}</a></li>
            </ul>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/login"       element={<AuthComponent />} />
            <Route path="/courses"     element={<CourseComponent />} />
            <Route path="/quiz/:quizId" element={<QuizComponent />} />
            <Route path="/discussion"  element={<DiscussionComponent />} />
            <Route path="/admin"       element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
};

export default App;