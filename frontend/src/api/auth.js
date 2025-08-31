// Simple in-memory user store + social mocks
const users = [
  { id: 1, name: 'John Doe',  email: 'john@example.com',  password: 'password123', role: 'student' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com',  password: 'password123', role: 'teacher' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', password: 'admin123',    role: 'admin'   }
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export const login = ({ email, password }) =>
  sleep(500).then(() => {
    const user = users.find(u => u.email === email && u.password === password);
    return user ? { ...user, token: 'mock-token' } : Promise.reject(new Error('Invalid credentials'));
  });

export const register = ({ name, email, password }) =>
  sleep(500).then(() => {
    const exists = users.some(u => u.email === email);
    if (exists) throw new Error('Email already registered');
    const newUser = { id: users.length + 1, name, email, password, role: 'student' };
    users.push(newUser);
    return { ...newUser, token: 'mock-token' };
  });

export const googleLogin  = () => sleep(500).then(() => ({ id: 100, name: 'Google User',  email: 'google@example.com',  role: 'student', token: 'mock-google-token' }));
export const whatsappLogin = () => sleep(500).then(() => ({ id: 101, name: 'WhatsApp User', email: 'wa@example.com', role: 'student', token: 'mock-wa-token' }));