let discussions = [
  { id: 1, title: 'Math Help', content: 'How to solve x²+2x+1?', subject: 'Algebra', author: 'Student1', approved: true },
  { id: 2, title: 'Verb Tenses', content: 'When do I use past perfect?', subject: 'English', author: 'Student2', approved: false }
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export const fetchDiscussions   = () => sleep(500).then(() => discussions);
export const createDiscussion   = (d) => sleep(500).then(() => discussions.push({ ...d, id: Date.now(), approved: false }));
export const approveDiscussion  = (id) => sleep(500).then(() => { discussions = discussions.map(d => d.id === id ? { ...d, approved: true } : d); });
export const rejectDiscussion   = (id) => sleep(500).then(() => { discussions = discussions.filter(d => d.id !== id); });