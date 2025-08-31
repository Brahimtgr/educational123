import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  fetchDiscussions,
  createDiscussion,
  approveDiscussion,
  rejectDiscussion
} from '../api/discussions';

const DiscussionComponent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [discussions, setDiscussions] = useState([]);
  const [newDiscussion, setNewDiscussion] = useState({
    title: '',
    content: '',
    subject: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userRole = localStorage.getItem('userRole'); // student | teacher | moderator | admin

  // ———————————————————————— load once ————————————————————————
  useEffect(() => {
    const load = async () => {
      try {
        setDiscussions(await fetchDiscussions());
      } catch {
        setError(t('Failed to load discussions'));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ———————————————————————— create new ————————————————————————
  const handleChange = (e) =>
    setNewDiscussion({ ...newDiscussion, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newDiscussion.title || !newDiscussion.content || !newDiscussion.subject) {
      setError(t('Please fill in all fields'));
      return;
    }
    try {
      await createDiscussion(newDiscussion);
      setNewDiscussion({ title: '', content: '', subject: '' });
      setDiscussions(await fetchDiscussions()); // refresh
      setError('');
    } catch {
      setError(t('Failed to create discussion'));
    }
  };

  // ———————————————————————— moderation ————————————————————————
  const handleApprove = async (id) => {
    await approveDiscussion(id);
    setDiscussions(d => d.map(item => item.id === id ? { ...item, approved: true } : item));
  };

  const handleReject = async (id) => {
    await rejectDiscussion(id);
    setDiscussions(d => d.filter(item => item.id !== id));
  };

  // ———————————————————————— render helpers ————————————————————————
  const canModerate = ['teacher', 'moderator', 'admin'].includes(userRole);

  return (
    <div className="discussion-container">
      <h1>{t('Course Discussions')}</h1>

      {/* Create form */}
      <form onSubmit={handleCreate} className="discussion-form">
        <input
          name="title"
          placeholder={t('Title')}
          value={newDiscussion.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="content"
          placeholder={t('Content')}
          rows="4"
          value={newDiscussion.content}
          onChange={handleChange}
          required
        />
        <input
          name="subject"
          placeholder={t('Subject')}
          value={newDiscussion.subject}
          onChange={handleChange}
          required
        />
        <button type="submit">{t('Post')}</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {/* Discussion list */}
      {loading ? (
        <p>{t('Loading discussions...')}</p>
      ) : discussions.length === 0 ? (
        <p>{t('No discussions found')}</p>
      ) : (
        <div className="discussion-list">
          {discussions.map(d => (
            <div key={d.id} className="discussion-item">
              <h3>{d.title}</h3>
              <p>{d.content}</p>
              <p><strong>{t('Subject')}:</strong> {d.subject}</p>
              <p><strong>{t('Author')}:</strong> {d.author}</p>

              {!d.approved && canModerate && (
                <>
                  <button onClick={() => handleApprove(d.id)}>{t('Approve')}</button>
                  <button onClick={() => handleReject(d.id)}>{t('Reject')}</button>
                </>
              )}
              {d.approved && <span className="approved-badge">{t('Approved')}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DiscussionComponent;