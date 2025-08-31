import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18next from 'i18next';
import App from './App';
import './index.css';
import { AuthProvider } from './contexts/AuthContext';

// Initialize i18next for multilingual support
i18next.init({
  lng: 'en', // Default language
  fallbackLng: 'en',
  resources: {
    en: {
      translation: {
        "Login": "Login",
        "Register": "Register",
        "Email": "Email",
        "Password": "Password",
        "Loading quiz...": "Loading quiz...",
        "Take the Quiz": "Take the Quiz",
        "Submit": "Submit",
      }
    },
    ar: {
      translation: {
        "Login": "تسجيل الدخول",
        "Register": "التسجيل",
        "Email": "البريد الإلكتروني",
        "Password": "كلمة المرور",
        "Loading quiz...": "جارٍ تحميل الاختبار...",
        "Take the Quiz": "خض الاختبار",
        "Submit": "إرسال",
      }
    },
    fr: {
      translation: {
        "Login": "Connexion",
        "Register": "S'inscrire",
        "Email": "Email",
        "Password": "Mot de passe",
        "Loading quiz...": "Chargement du quiz...",
        "Take the Quiz": "Passer le quiz",
        "Submit": "Soumettre",
      }
    }
  },
  interpolation: {
    escapeValue: false // React already escapes values, so no need to escape again
  }
});

// Get the root DOM element
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

// Render the application
root.render(
  <React.StrictMode>
    <AuthProvider>
      <I18nextProvider i18n={i18next}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </I18nextProvider>
    </AuthProvider>
  </React.StrictMode>
);