import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  login,
  register,
  googleLogin,
  whatsappLogin,
} from '../api/auth';

const AuthComponent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- helpers --------------------------------------------------
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError(t('Invalid email'));
      return false;
    }
    if (formData.password.length < 6) {
      setError(t('Password must be ≥ 6 characters'));
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await login(formData);
        navigate('/courses');
      } else {
        await register(formData);
        navigate('/login');
      }
    } catch (err) {
      setError(t(err.message || 'Something went wrong'));
    } finally {
      setLoading(false);
    }
  };

  // --- render ---------------------------------------------------
  return (
    <div className="auth-container">
      <h2>{mode === 'login' ? t('Login') : t('Register')}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          name="email"
          placeholder={t('Email')}
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder={t('Password')}
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
        />

        <button type="submit" disabled={loading}>
          {loading ? t('Loading...') : mode === 'login' ? t('Login') : t('Register')}
        </button>

        <div className="auth-actions">
          <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? t('Create account') : t('Back to Login')}
          </button>

          <button type="button" onClick={googleLogin}>
            {t('Login with Google')}
          </button>

          <button type="button" onClick={whatsappLogin}>
            {t('Login with WhatsApp')}
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
};

export default AuthComponent;