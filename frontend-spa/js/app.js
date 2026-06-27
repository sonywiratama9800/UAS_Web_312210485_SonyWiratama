const { createApp } = Vue;
const { createRouter, createWebHistory } = VueRouter;

// Import Pages
import Home from './pages/Home.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import Dashboard from './pages/Dashboard.js';
import Books from './pages/Books.js';
import Categories from './pages/Categories.js';
import BookDetail from './pages/BookDetail.js';
import NotFound from './pages/NotFound.js';

// Import Layouts
import PublicLayout from './components/PublicLayout.js';
import AdminLayout from './components/AdminLayout.js';

// Define Routes
const routes = [
    {
        path: '/',
        component: PublicLayout,
        children: [
            { path: '', name: 'Home', component: Home },
            { path: 'book/:id', name: 'BookDetail', component: BookDetail }
        ]
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: { requiresGuest: true }
    },
    {
        path: '/register',
        name: 'Register',
        component: Register,
        meta: { requiresGuest: true }
    },
    {
        path: '/admin',
        component: AdminLayout,
        meta: { requiresAuth: true },
        children: [
            { path: '', name: 'Dashboard', component: Dashboard },
            { path: 'books', name: 'Books', component: Books },
            { path: 'categories', name: 'Categories', component: Categories }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound
    }
];

// Create Router
const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 };
    }
});

// Navigation Guards
router.beforeEach((to, from, next) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const token = localStorage.getItem('token');
    
    // Check if route requires authentication
    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!isLoggedIn || !token) {
            next({ name: 'Login', query: { redirect: to.fullPath } });
        } else {
            next();
        }
    }
    // Check if route requires guest (not logged in)
    else if (to.matched.some(record => record.meta.requiresGuest)) {
        if (isLoggedIn && token) {
            next({ name: 'Dashboard' });
        } else {
            next();
        }
    }
    else {
        next();
    }
});

// Create App
const app = createApp({
    template: '<router-view></router-view>'
});

app.use(router);
app.mount('#app');
