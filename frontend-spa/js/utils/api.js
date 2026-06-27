// API Configuration
const API_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    timeout: 10000
});

// Request Interceptor - Add token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor - Handle 401 errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const status = error.response && error.response.status;
        const url = error.config && error.config.url;

        // Ignore auth route failures for login/register so user sees the actual error message.
        const authRoutes = ['/login', '/register'];
        const isAuthRoute = authRoutes.some(route => url && url.endsWith(route));

        if (status === 401 && !isAuthRoute) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('user');
            
            alert('Sesi Anda telah berakhir. Silakan login kembali.');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
const authAPI = {
    login: (credentials) => api.post('/login', credentials),
    register: (data) => api.post('/register', data),
    logout: () => api.post('/logout')
};

// Books API
const booksAPI = {
    getAll: (params = {}) => api.get('/books', { params }),
    getPublic: () => api.get('/books/public'),
    getPublicById: (id) => api.get(`/books/public/${id}`),
    getById: (id) => api.get(`/books/${id}`),
    create: (data) => api.post('/books', data),
    update: (id, data) => api.put(`/books/${id}`, data),
    delete: (id) => api.delete(`/books/${id}`)
};

// Categories API
const categoriesAPI = {
    getAll: () => api.get('/categories'),
    getPublic: () => api.get('/categories/public'),
    getById: (id) => api.get(`/categories/${id}`),
    create: (data) => api.post('/categories', data),
    update: (id, data) => api.put(`/categories/${id}`, data),
    delete: (id) => api.delete(`/categories/${id}`)
};

// Dashboard API
const dashboardAPI = {
    getStats: () => api.get('/dashboard')
};

// Users API
const usersAPI = {
    getAll: () => api.get('/users'),
    getById: (id) => api.get(`/users/${id}`),
    update: (id, data) => api.put(`/users/${id}`, data),
    delete: (id) => api.delete(`/users/${id}`)
};

export { api, authAPI, booksAPI, categoriesAPI, dashboardAPI, usersAPI };
