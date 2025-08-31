import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { getQuizQuestions, submitQuizAnswers } from '../api/quizzes';

const QuizComponent = () => {
  const { t } = useTranslation();
  const { quizId } = useParams();
  const navigate = useNavigate();

  /* ---------- state ---------- */
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent]     = useState(0);
  const [answers, setAnswers]     = useState({});
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [results, setResults]     = useState(null);

  /* ---------- fetch questions ---------- */
  useEffect(() => {
    const fetch = async () => {
      try {
        const qs = await getQuizQuestions(quizId);
        if (!qs || !qs.length) throw new Error('Empty quiz');
        setQuestions(qs);
      } catch (e) {
        setError(t('Failed to load quiz'));
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [quizId]);

  /* ---------- handlers ---------- */
  const selectAnswer = (qId, option) =>
    setAnswers({ ...answers, [qId]: option });

  const next = () =>
    setCurrent(prev => Math.min(prev + 1, questions.length - 1));

  const prev = () =>
    setCurrent(prev => Math.max(prev - 1, 0));

  const submitQuiz = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError(t('Please answer all questions'));
      return;
    }
    try {
      const res = await submitQuizAnswers(quizId, answers);
      setResults(res);
    } catch {
      setError(t('Submission failed'));
    }
  };

  /* ---------- render ---------- */
  const progress = ((current + 1) / questions.length) * 100;

  if (loading) return <div className="quiz-loading">{t('Loading quiz...')}</div>;
  if (error)   return <div className="quiz-error">{error}</div>;
  if (results) return (
    <div className="quiz-results">
      <h2>{t('Quiz Results')}</h2>
      <p>{t('Score')}: {results.score}</p>
      <button onClick={() => navigate('/courses')}>{t('Back to Courses')}</button>
    </div>
  );

  const q = questions[current];

  return (
    <div className="quiz-container">
      <h1>{t('Take the Quiz')}</h1>

      {/* progress bar */}
      <div className="quiz-progress">
        <div style={{ width: `${progress}%` }}></div>
      </div>

      {/* question */}
      <div className="quiz-question">
        <h3>{q.question}</h3>
        {q.options.map(opt => (
          <label key={opt} className="quiz-option">
            <input
              type="radio"
              name={`q-${q.id}`}
              value={opt}
              checked={answers[q.id] === opt}
              onChange={() => selectAnswer(q.id, opt)}
            />
            {opt}
          </label>
        ))}
      </div>

      {/* navigation */}
      <div className="quiz-navigation">
        <button onClick={prev} disabled={current === 0}>{t('Previous')}</button>
        {current < questions.length - 1 ? (
          <button onClick={next}>{t('Next')}</button>
        ) : (
          <button onClick={submitQuiz}>{t('Submit')}</button>
        )}
      </div>
    </div>
  );
};

export default QuizComponent;