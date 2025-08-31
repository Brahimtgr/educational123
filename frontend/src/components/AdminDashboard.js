import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  fetchUsers,
  fetchCourses,
  fetchQuizzes,
  fetchDiscussions,
  deleteUser,
  approveDiscussion,
  rejectDiscussion,
} from '../../api/admin';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [data, setData] = useState({
    users: [],
    courses: [],
    quizzes: [],
    discussions: [],
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');              // search / filter
  const [page, setPage] = useState(1);                   // simple paging
  const pageSize = 10;

  // -------------------------------------------------
  // Load all admin data
  // -------------------------------------------------
  useEffect(() => {
    const load = async () => {
      try {
        const [u, c, q, d] = await Promise.all([
          fetchUsers(),
          fetchCourses(),
          fetchQuizzes(),
          fetchDiscussions(),
        ]);
        setData({ users: u, courses: c, quizzes: q, discussions: d });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // -------------------------------------------------
  // Actions
  // -------------------------------------------------
  const handleDeleteUser = async (id) => {
    await deleteUser(id);
    setData((p) => ({ ...p, users: p.users.filter((u) => u.id !== id) }));
  };

  const handleApprove = async (id) => {
    await approveDiscussion(id);
    setData((p) => ({
      ...p,
      discussions: p.discussions.map((d) =>
        d.id === id ? { ...d, approved: true } : d
      ),
    }));
  };

  const handleReject = async (id) => {
    await rejectDiscussion(id);
    setData((p) => ({
      ...p,
      discussions: p.discussions.filter((d) => d.id !== id),
    }));
  };

  // -------------------------------------------------
  // Render helpers
  // -------------------------------------------------
  const renderSection = (title, items, renderItem) => (
    <section className="dashboard-section">
      <h2>{t(title)}</h2>
      {loading ? (
        <p>{t('Loading...')}</p>
      ) : !items.length ? (
        <p>{t('No data')}</p>
      ) : (
        items.slice((page - 1) * pageSize, page * pageSize).map(renderItem)
      )}
    </section>
  );

  return (
    <div className="admin-dashboard">
      <h1>{t('Admin Dashboard')}</h1>

      {/* Simple search */}
      <input
        placeholder={t('Search...')}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: '1rem', width: '100%', maxWidth: 300 }}
      />

      <div className="dashboard-sections">
        {renderSection('Users', data.users, (u) => (
          <div key={u.id} className="admin-card">
            <p><strong>{u.name}</strong> ({u.email})</p>
            <p>{t('Role')}: {u.role}</p>
            <button onClick={() => handleDeleteUser(u.id)}>{t('Delete')}</button>
          </div>
        ))}

        {renderSection('Courses', data.courses, (c) => (
          <div key={c.id} className="admin-card">
            <p><strong>{c.title}</strong></p>
            <p>{c.description}</p>
            <p>{t('Grade')}: {c.grade}</p>
          </div>
        ))}

        {renderSection('Quizzes', data.quizzes, (q) => (
          <div key={q.id} className="admin-card">
            <p><strong>{q.title}</strong></p>
            <p>{q.course}</p>
          </div>
        ))}

        {renderSection('Discussions', data.discussions, (d) => (
          <div key={d.id} className="admin-card">
            <p><strong>{d.title}</strong> – {d.author}</p>
            {!d.approved && (
              <>
                <button onClick={() => handleApprove(d.id)}>{t('Approve')}</button>
                <button onClick={() => handleReject(d.id)}>{t('Reject')}</button>
              </>
            )}
            {d.approved && <span className="approved-badge">{t('Approved')}</span>}
          </div>
        ))}
      </div>

      {/* Simple paging */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          &larr; {t('Prev')}
        </button>
        <span style={{ margin: '0 1rem' }}>{page}</span>
        <button
          disabled={data.users.length <= page * pageSize}
          onClick={() => setPage(page + 1)}
        >
          {t('Next')} &rarr;
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;