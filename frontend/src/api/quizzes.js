const quizzes = {
  1: [
    { id: 1, question: '2 + 2 = ?', options: ['3', '4', '5'], correct: '4' },
    { id: 2, question: 'Capital of France?', options: ['Berlin', 'Madrid', 'Paris'], correct: 'Paris' }
  ]
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export const getQuizQuestions = (quizId) =>
  sleep(500).then(() => quizzes[quizId] || []);

export const submitQuizAnswers = (quizId, answers) =>
  sleep(500).then(() => {
    const qs = quizzes[quizId];
    let score = 0;
    qs.forEach(q => q.correct === answers[q.id] && score++);
    return { score: `${score}/${qs.length}`, results: qs };
  });