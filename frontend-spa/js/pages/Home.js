import { booksAPI, categoriesAPI } from '../utils/api.js';

export default {
    name: 'Home',
    data() {
        return {
            books: [],
            categories: [],
            featuredBooks: [],
            searchQuery: '',
            selectedCategory: null,
            loading: true,
            error: null,
            stats: {
                totalBooks: 0,
                totalCategories: 0,
                totalUsers: 0
            }
        };
    },
    async created() {
        await this.fetchData();
    },
    methods: {
        async fetchData() {
            this.loading = true;
            try {
                const [booksRes, categoriesRes] = await Promise.all([
                    booksAPI.getPublic(),
                    categoriesAPI.getPublic()
                ]);
                
                this.books = booksRes.data.data || [];
                this.categories = categoriesRes.data.data || [];
                this.featuredBooks = this.books.slice(0, 6);
                
                this.stats.totalBooks = this.books.length;
                this.stats.totalCategories = this.categories.length;
                
            } catch (error) {
                console.error('Error fetching data:', error);
                this.error = 'Terjadi kesalahan saat memuat data';
            } finally {
                this.loading = false;
            }
        },
        
        async searchBooks() {
            if (!this.searchQuery.trim()) {
                await this.fetchData();
                return;
            }
            
            this.loading = true;
            try {
                const response = await booksAPI.getAll({ search: this.searchQuery });
                this.books = response.data.data || [];
            } catch (error) {
                console.error('Error searching books:', error);
            } finally {
                this.loading = false;
            }
        },
        
        async filterByCategory(categoryId) {
            if (this.selectedCategory === categoryId) {
                this.selectedCategory = null;
                await this.fetchData();
                return;
            }
            
            this.selectedCategory = categoryId;
            this.loading = true;
            try {
                const response = await booksAPI.getAll({ category: categoryId });
                this.books = response.data.data || [];
            } catch (error) {
                console.error('Error filtering books:', error);
            } finally {
                this.loading = false;
            }
        },
        
        viewBookDetail(bookId) {
            this.$router.push(`/book/${bookId}`);
        },
        
        getStatusColor(status) {
            const colors = {
                'available': 'bg-green-100 text-green-800',
                'borrowed': 'bg-yellow-100 text-yellow-800',
                'reserved': 'bg-blue-100 text-blue-800',
                'damaged': 'bg-red-100 text-red-800'
            };
            return colors[status] || 'bg-gray-100 text-gray-800';
        },
        
        getStatusLabel(status) {
            const labels = {
                'available': 'Tersedia',
                'borrowed': 'Dipinjam',
                'reserved': 'Dipesan',
                'damaged': 'Rusak'
            };
            return labels[status] || status;
        }
    },
    template: `
        <div>
            <!-- Hero Section -->
            <section class="relative bg-white overflow-hidden">
                <div class="max-w-7xl mx-auto">
                    <div class="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div class="sm:text-center lg:text-left">
                                <h1 class="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span class="block xl:inline">Perpustakaan Digital</span>
                                    <span class="block text-primary-600 xl:inline">Masa Depan</span>
                                </h1>
                                <p class="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Akses ribuan koleksi buku digital dengan mudah. Temukan ilmu pengetahuan, fiksi, teknologi, dan banyak lagi dalam satu platform.
                                </p>
                                <div class="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div class="rounded-md shadow">
                                        <router-link to="/register" class="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10 transition-all">
                                            Mulai Sekarang
                                        </router-link>
                                    </div>
                                    <div class="mt-3 sm:mt-0 sm:ml-3">
                                        <router-link to="/login" class="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-primary-700 bg-primary-100 hover:bg-primary-200 md:py-4 md:text-lg md:px-10 transition-all">
                                            Masuk
                                        </router-link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div class="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <div class="h-56 w-full bg-primary-50 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
                        <div class="text-center p-12">
                            <div class="w-32 h-32 bg-primary-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                                <i class="fas fa-book-reader text-primary-600 text-5xl"></i>
                            </div>
                            <div class="grid grid-cols-3 gap-8 mt-8">
                                <div class="text-center">
                                    <p class="text-3xl font-bold text-primary-600">{{ stats.totalBooks }}+</p>
                                    <p class="text-sm text-gray-600">Koleksi Buku</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-3xl font-bold text-primary-600">{{ stats.totalCategories }}+</p>
                                    <p class="text-sm text-gray-600">Kategori</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-3xl font-bold text-primary-600">24/7</p>
                                    <p class="text-sm text-gray-600">Akses Online</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Search Section -->
            <section class="py-12 bg-gray-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-8">
                        <h2 class="text-3xl font-bold text-gray-900">Cari Buku</h2>
                        <p class="mt-2 text-gray-600">Temukan buku yang Anda cari dengan mudah</p>
                    </div>
                    
                    <div class="max-w-2xl mx-auto">
                        <div class="relative">
                            <input 
                                v-model="searchQuery"
                                @keyup.enter="searchBooks"
                                type="text" 
                                placeholder="Cari judul, penulis, atau ISBN..."
                                class="w-full px-6 py-4 pl-14 pr-32 rounded-2xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-gray-700 shadow-sm"
                            >
                            <i class="fas fa-search absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
                            <button 
                                @click="searchBooks"
                                class="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
                            >
                                Cari
                            </button>
                        </div>
                    </div>
                    
                    <!-- Categories Filter -->
                    <div class="mt-8 flex flex-wrap justify-center gap-3">
                        <button 
                            @click="filterByCategory(null)"
                            :class="[
                                'px-5 py-2 rounded-xl text-sm font-medium transition-all',
                                !selectedCategory 
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' 
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                            ]"
                        >
                            Semua
                        </button>
                        <button 
                            v-for="category in categories" 
                            :key="category.id"
                            @click="filterByCategory(category.id)"
                            :class="[
                                'px-5 py-2 rounded-xl text-sm font-medium transition-all',
                                selectedCategory === category.id 
                                    ? 'text-white shadow-lg' 
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                            ]"
                            :style="selectedCategory === category.id ? { backgroundColor: category.color } : {}"
                        >
                            {{ category.name }}
                        </button>
                    </div>
                </div>
            </section>
            
            <!-- Books Section -->
            <section class="py-12 bg-white">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex items-center justify-between mb-8">
                        <div>
                            <h2 class="text-3xl font-bold text-gray-900">Koleksi Buku</h2>
                            <p class="mt-2 text-gray-600">Jelajahi koleksi buku terbaik kami</p>
                        </div>
                    </div>
                    
                    <!-- Loading State -->
                    <div v-if="loading" class="flex justify-center py-12">
                        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                    
                    <!-- Error State -->
                    <div v-else-if="error" class="text-center py-12">
                        <i class="fas fa-exclamation-circle text-red-400 text-5xl mb-4"></i>
                        <p class="text-gray-600">{{ error }}</p>
                    </div>
                    
                    <!-- Books Grid -->
                    <div v-else-if="books.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        <div 
                            v-for="book in books" 
                            :key="book.id"
                            @click="viewBookDetail(book.id)"
                            class="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
                        >
                            <!-- Book Cover -->
                            <div class="h-48 bg-gray-100 flex items-center justify-center relative overflow-hidden">
                                <div 
                                    class="w-24 h-32 rounded-lg shadow-md flex items-center justify-center text-white font-bold text-2xl"
                                    :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                >
                                    <i class="fas fa-book text-4xl opacity-50"></i>
                                </div>
                                <div class="absolute top-3 right-3">
                                    <span :class="['px-3 py-1 rounded-full text-xs font-medium', getStatusColor(book.status)]">
                                        {{ getStatusLabel(book.status) }}
                                    </span>
                                </div>
                            </div>
                            
                            <!-- Book Info -->
                            <div class="p-5">
                                <div class="flex items-center space-x-2 mb-2">
                                    <span 
                                        class="px-2 py-1 rounded-md text-xs font-medium text-white"
                                        :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                    >
                                        {{ book.category_name || 'Umum' }}
                                    </span>
                                </div>
                                <h3 class="font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-primary-600 transition-colors">
                                    {{ book.title }}
                                </h3>
                                <p class="text-sm text-gray-500 mb-3">{{ book.author }}</p>
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center space-x-1">
                                        <i class="fas fa-star text-yellow-400 text-xs"></i>
                                        <span class="text-sm text-gray-600">{{ book.rating || 0 }}</span>
                                    </div>
                                    <span class="text-xs text-gray-400">{{ book.published_year }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Empty State -->
                    <div v-else class="text-center py-12">
                        <i class="fas fa-book-open text-gray-300 text-6xl mb-4"></i>
                        <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada buku</h3>
                        <p class="text-gray-500">Belum ada buku yang tersedia dalam kategori ini</p>
                    </div>
                </div>
            </section>
            
            <!-- Features Section -->
            <section class="py-16 bg-gray-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-12">
                        <h2 class="text-3xl font-bold text-gray-900">Mengapa E-Library?</h2>
                        <p class="mt-4 text-xl text-gray-600">Platform perpustakaan digital dengan fitur lengkap</p>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                <i class="fas fa-search text-primary-600 text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-3">Pencarian Cerdas</h3>
                            <p class="text-gray-600">Cari buku berdasarkan judul, penulis, ISBN, atau kategori dengan hasil yang akurat dan cepat.</p>
                        </div>
                        
                        <div class="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div class="w-14 h-14 bg-secondary-100 rounded-xl flex items-center justify-center mb-6">
                                <i class="fas fa-shield-alt text-secondary-600 text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-3">Aman & Terpercaya</h3>
                            <p class="text-gray-600">Sistem keamanan berbasis token untuk melindungi data dan privasi pengguna.</p>
                        </div>
                        
                        <div class="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                            <div class="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                                <i class="fas fa-clock text-green-600 text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 mb-3">Akses 24/7</h3>
                            <p class="text-gray-600">Akses perpustakaan kapan saja dan di mana saja tanpa batasan waktu.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `
};
