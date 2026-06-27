import { authAPI } from '../utils/api.js';

export default {
    name: 'AdminLayout',
    data() {
        return {
            sidebarOpen: false,
            user: JSON.parse(localStorage.getItem('user') || '{}'),
            currentTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            currentDate: new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
        };
    },
    created() {
        setInterval(() => {
            this.currentTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        }, 1000);
    },
    methods: {
        async logout() {
            try {
                await authAPI.logout();
            } catch (error) {
                console.error('Logout error:', error);
            } finally {
                localStorage.removeItem('token');
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('user');
                this.$router.push('/login');
            }
        },
        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen;
        }
    },
    template: `
        <div class="min-h-screen bg-gray-50 flex">
            <!-- Mobile Sidebar Overlay -->
            <div 
                v-if="sidebarOpen" 
                @click="toggleSidebar"
                class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            ></div>
            
            <!-- Sidebar -->
            <aside 
                :class="[
                    'fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:transform-none',
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                ]"
            >
                <!-- Sidebar Header -->
                <div class="flex items-center justify-between h-16 px-6 border-b border-gray-200">
                    <router-link to="/admin" class="flex items-center space-x-3">
                        <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <i class="fas fa-book-open text-white text-sm"></i>
                        </div>
                        <span class="text-lg font-bold text-gray-900">E-Library</span>
                    </router-link>
                    <button @click="toggleSidebar" class="lg:hidden text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <!-- User Info -->
                <div class="px-6 py-4 border-b border-gray-100">
                    <div class="flex items-center space-x-3">
                        <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <i class="fas fa-user text-primary-600"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium text-gray-900 truncate">{{ user.full_name || 'Admin' }}</p>
                            <p class="text-xs text-gray-500 truncate">{{ user.email || 'admin@elibrary.com' }}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Navigation -->
                <nav class="px-4 py-4 space-y-1">
                    <router-link 
                        to="/admin" 
                        :class="[
                            'flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                            $route.path === '/admin' 
                                ? 'bg-primary-50 text-primary-700' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        ]"
                    >
                        <i class="fas fa-chart-line w-5 text-center"></i>
                        <span>Dashboard</span>
                    </router-link>
                    
                    <router-link 
                        to="/admin/books" 
                        :class="[
                            'flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                            $route.path === '/admin/books' 
                                ? 'bg-primary-50 text-primary-700' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        ]"
                    >
                        <i class="fas fa-book w-5 text-center"></i>
                        <span>Kelola Buku</span>
                    </router-link>
                    
                    <router-link 
                        to="/admin/categories" 
                        :class="[
                            'flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                            $route.path === '/admin/categories' 
                                ? 'bg-primary-50 text-primary-700' 
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        ]"
                    >
                        <i class="fas fa-tags w-5 text-center"></i>
                        <span>Kelola Kategori</span>
                    </router-link>
                </nav>
                
                <!-- Sidebar Footer -->
                <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                    <button 
                        @click="logout"
                        class="flex items-center space-x-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                    >
                        <i class="fas fa-sign-out-alt w-5 text-center"></i>
                        <span>Keluar</span>
                    </button>
                </div>
            </aside>
            
            <!-- Main Content -->
            <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
                <!-- Top Bar -->
                <header class="bg-white shadow-sm border-b border-gray-200">
                    <div class="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
                        <div class="flex items-center">
                            <button 
                                @click="toggleSidebar"
                                class="lg:hidden p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                            >
                                <i class="fas fa-bars text-lg"></i>
                            </button>
                        </div>
                        
                        <div class="flex items-center space-x-6">
                            <!-- DateTime -->
                            <div class="hidden md:flex items-center space-x-2 text-sm text-gray-500">
                                <i class="far fa-calendar-alt"></i>
                                <span>{{ currentDate }}</span>
                                <span class="text-gray-300">|</span>
                                <i class="far fa-clock"></i>
                                <span>{{ currentTime }}</span>
                            </div>
                            
                            <!-- User Menu -->
                            <div class="flex items-center space-x-3">
                                <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                                    <i class="fas fa-user text-primary-600 text-sm"></i>
                                </div>
                                <span class="hidden sm:block text-sm font-medium text-gray-700">{{ user.full_name || 'Admin' }}</span>
                            </div>
                        </div>
                    </div>
                </header>
                
                <!-- Page Content -->
                <main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <router-view v-slot="{ Component }">
                        <transition name="slide" mode="out-in">
                            <component :is="Component" />
                        </transition>
                    </router-view>
                </main>
            </div>
        </div>
    `
};
