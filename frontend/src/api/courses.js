const courses = [
  { id: 1, title: 'Intro to Math', description: 'Basic concepts', grade: 'Primary', language: 'English', thumbnail: 'https://via.placeholder.com/150' },
  { id: 2, title: 'Arabic Basics', description: 'Grammar & vocab', grade: 'Secondary', language: 'Arabic', thumbnail: 'https://via.placeholder.com/150' }
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export const fetchCourses = () => sleep(500).then(() => courses);

export const fetchCourseDetails = (id) =>
  sleep(500).then(() => courses.find(c => c.id === +id) || Promise.reject('Course not found'));