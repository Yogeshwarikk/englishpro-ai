import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      const refresh = localStorage.getItem('refresh_token');
      if (refresh) {
        try {
          const res = await axios.post(`${API_BASE}/auth/token/refresh/`, { refresh });
          localStorage.setItem('access_token', res.data.access);
          error.config.headers.Authorization = `Bearer ${res.data.access}`;
          return api(error.config);
        } catch {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  getProfile: () => api.get('/auth/profile/'),
  updateProfile: (data) => api.patch('/auth/profile/', data),
  getDashboard: () => api.get('/auth/dashboard/'),
  getLeaderboard: () => api.get('/auth/leaderboard/'),
  getBadges: () => api.get('/auth/badges/'),
  getNotes: () => api.get('/auth/notes/'),
  createNote: (data) => api.post('/auth/notes/', data),
  updateNote: (id, data) => api.patch(`/auth/notes/${id}/`, data),
  deleteNote: (id) => api.delete(`/auth/notes/${id}/`),
};

export const vocabAPI = {
  getAll: (params) => api.get('/vocabulary/', { params }),
  getWordOfDay: () => api.get('/vocabulary/word-of-day/'),
  bookmark: (id) => api.post(`/vocabulary/${id}/bookmark/`),
  markLearned: (id) => api.post(`/vocabulary/${id}/learned/`),
  getBookmarks: () => api.get('/vocabulary/bookmarks/'),
};

export const grammarAPI = {
  getAll: (params) => api.get('/grammar/', { params }),
  getOne: (id) => api.get(`/grammar/${id}/`),
  complete: (id) => api.post(`/grammar/${id}/complete/`),
  getDailyChallenge: () => api.get('/grammar/daily-challenge/'),
  getMyProgress: () => api.get('/grammar/my-progress/'),
};

export const quizAPI = {
  getAll: (params) => api.get('/quizzes/', { params }),
  getOne: (id) => api.get(`/quizzes/${id}/`),
  getDaily: () => api.get('/quizzes/daily/'),
  submit: (id, data) => api.post(`/quizzes/${id}/submit/`, data),
  getAttempts: () => api.get('/quizzes/my-attempts/'),
};

export const progressAPI = {
  getWeekly: () => api.get('/progress/weekly/'),
  getMonthly: () => api.get('/progress/monthly/'),
  getAnalytics: () => api.get('/progress/analytics/'),
};

export const interviewAPI = {
  getAll: (params) => api.get('/interviews/', { params }),
  practice: (id, data) => api.post(`/interviews/${id}/practice/`, data),
  getHistory: () => api.get('/interviews/my-history/'),
};

export default api;
