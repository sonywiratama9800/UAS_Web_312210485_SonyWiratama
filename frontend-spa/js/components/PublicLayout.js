export default {
    name: 'PublicLayout',
    template: `
        <div class="min-h-screen bg-gray-50">
            <!-- Navigation -->
            <nav class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <!-- Logo -->
                        <div class="flex items-center">
                            <router-link to="/" class="flex items-center space-x-3">
                                <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                                    <i class="fas fa-book-open text-white text-lg"></i>
                                </div>
                                <span class="text-xl font-bold text-gray-900">E-Library</span>
                            </router-link>
                        </div>
                        
                        <!-- Desktop Menu -->
                        <div class="hidden md:flex items-center space-x-8">
                            <router-link to="/" class="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                                Beranda
                            </router-link>
                            <router-link to="/" class="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                                Koleksi Buku
                            </router-link>
                            <router-link to="/" class="text-gray-600 hover:text-primary-600 font-medium transition-colors">
                                Tentang
                            </router-link>
                        </div>
                        
                        <!-- Auth Buttons -->
                        <div class="flex items-center space-x-4">
                            <router-link 
                                to="/login" 
                                class="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-primary-600 bg-primary-50 hover:bg-primary-100 transition-colors"
                            >
                                Masuk
                            </router-link>
                            <router-link 
                                to="/register" 
                                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                            >
                                Daftar
                            </router-link>
                        </div>
                    </div>
                </div>
            </nav>
            
            <!-- Main Content -->
            <main>
                <router-view v-slot="{ Component }">
                    <transition name="fade" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </main>
            
            <!-- Footer -->
            <footer class="bg-white border-t border-gray-200 mt-16">
                <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div class="col-span-1 md:col-span-2">
                            <div class="flex items-center space-x-3 mb-4">
                                <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                    <i class="fas fa-book-open text-white text-sm"></i>
                                </div>
                                <span class="text-lg font-bold text-gray-900">E-Library</span>
                            </div>
                            <p class="text-gray-500 text-sm leading-relaxed max-w-md">
                                Sistem Informasi Perpustakaan Digital yang menyediakan akses mudah ke ribuan koleksi buku digital untuk mendukung pembelajaran dan penelitian.
                            </p>
                        </div>
                        <div>
                            <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Tautan Cepat</h3>
                            <ul class="space-y-3">
                                <li><router-link to="/" class="text-gray-500 hover:text-primary-600 text-sm transition-colors">Beranda</router-link></li>
                                <li><router-link to="/" class="text-gray-500 hover:text-primary-600 text-sm transition-colors">Koleksi Buku</router-link></li>
                                <li><router-link to="/login" class="text-gray-500 hover:text-primary-600 text-sm transition-colors">Masuk</router-link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Kontak</h3>
                            <ul class="space-y-3">
                                <li class="flex items-center text-gray-500 text-sm">
                                    <i class="fas fa-envelope w-5 text-gray-400"></i>
                                    info@elibrary.com
                                </li>
                                <li class="flex items-center text-gray-500 text-sm">
                                    <i class="fas fa-phone w-5 text-gray-400"></i>
                                    (021) 1234-5678
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="border-t border-gray-200 mt-8 pt-8">
                        <p class="text-center text-gray-400 text-sm">
                            &copy; 2024 E-Library. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    `
};
