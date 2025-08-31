import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { fetchCourses, fetchCourseDetails } from '../api/courses';

const CourseComponent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [courses, setCourses]         = useState([]);
  const [selected, setSelected]       = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');

  // load once
  useEffect(() => {
    const load = async () => {
      try {
        setCourses(await fetchCourses());
      } catch {
        setError(t('Failed to load courses'));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSelect = async (id) => {
    setLoading(true);
    try {
      const detail = await fetchCourseDetails(id);
      setSelected(detail);
    } catch {
      setError(t('Failed to load details'));
    } finally {
      setLoading(false);
    }
  };

  // render helpers
  const renderList = () => {
    if (loading) return <p>{t('Loading courses...')}</p>;
    if (error)    return <p className="error-message">{error}</p>;
    if (!courses.length) return <p>{t('No courses available')}</p>;

    return (
      <div className="course-grid">
        {courses.map(c => (
          <div key={c.id} className="course-card" onClick={() => handleSelect(c.id)}>
            {c.thumbnail && (
              <img src={c.thumbnail} alt={c.title} className="course-thumbnail" />
            )}
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p><strong>{t('Grade')}:</strong> {c.grade}</p>
            <p><strong>{t('Language')}:</strong> {c.language}</p>
          </div>
        ))}
      </div>
    );
  };

  const renderDetail = () => (
    <div className="course-detail">
      <button className="back-btn" onClick={() => setSelected(null)}>
        ← {t('Back')}
      </button>
      <h2>{selected.title}</h2>
      <p>{selected.description}</p>
      <p><strong>{t('Grade')}:</strong> {selected.grade}</p>
      <p><strong>{t('Language')}:</strong> {selected.language}</p>

      <div className="course-actions">
        <button onClick={() => navigate(`/quiz/${selected.id}`)}>
          {t('Take Quiz')}
        </button>
        <button onClick={() => navigate('/discussion')}>
          {t('Discussion')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="course-container">
      <h1>{t('Courses')}</h1>

      {selected ? renderDetail() : renderList()}
    </div>
  );
};

export default CourseComponent;