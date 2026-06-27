import { dashboardAPI, booksAPI } from '../utils/api.js';

export default {
    name: 'Dashboard',
    data() {
        return {
            loading: true,
            stats: {
                total_books: 0,
                available_books: 0,
                borrowed_books: 0,
                low_stock_books: 0,
                total_categories: 0,
                total_users: 0
            },
            recentBooks: [],
            booksByCategory: [],
            lowStockBooks: []
        };
    },
    async created() {
        await this.fetchDashboardData();
    },
    methods: {
        async fetchDashboardData() {
            this.loading = true;
            try {
                const response = await dashboardAPI.getStats();
                const data = response.data.data;
                
                this.stats = data.statistics;
                this.recentBooks = data.recent_books;
                this.booksByCategory = data.books_by_category;
                this.lowStockBooks = data.low_stock_books;
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                this.loading = false;
            }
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
        },
        
        viewBookDetail(bookId) {
            this.$router.push(`/book/${bookId}`);
        }
    },
    template: `
        <div>
            <!-- Page Header -->
            <div class="mb-8">
                <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p class="mt-1 text-gray-500">Ringkasan data perpustakaan</p>
            </div>
            
            <!-- Loading State -->
            <div v-if="loading" class="flex justify-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
            
            <div v-else>
                <!-- Statistics Cards -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-book text-primary-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Total Buku</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.total_books }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-check-circle text-green-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Tersedia</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.available_books }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-hand-holding text-yellow-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Dipinjam</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.borrowed_books }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-exclamation-triangle text-red-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Stok Rendah</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.low_stock_books }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-tags text-secondary-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Kategori</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.total_categories }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                <i class="fas fa-users text-orange-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <p class="text-sm text-gray-500">Pengguna</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stats.total_users }}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <!-- Recent Books -->
                    <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                            <h3 class="text-lg font-semibold text-gray-900">Buku Terbaru</h3>
                            <router-link to="/admin/books" class="text-sm text-primary-600 hover:text-primary-700 font-medium">
                                Lihat Semua
                            </router-link>
                        </div>
                        <div class="divide-y divide-gray-100">
                            <div 
                                v-for="book in recentBooks" 
                                :key="book.id"
                                class="px-6 py-4 flex items-center space-x-4 hover:bg-gray-50 transition-colors cursor-pointer"
                                @click="viewBookDetail(book.id)"
                            >
                                <div 
                                    class="w-12 h-16 rounded-lg flex-shrink-0 flex items-center justify-center text-white"
                                    :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                >
                                    <i class="fas fa-book text-lg"></i>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <p class="text-sm font-medium text-gray-900 truncate">{{ book.title }}</p>
                                    <p class="text-sm text-gray-500">{{ book.author }}</p>
                                </div>
                                <span :class="['px-2 py-1 rounded-full text-xs font-medium', getStatusColor(book.status)]">
                                    {{ getStatusLabel(book.status) }}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Books by Category -->
                    <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
                        <div class="px-6 py-4 border-b border-gray-200">
                            <h3 class="text-lg font-semibold text-gray-900">Buku per Kategori</h3>
                        </div>
                        <div class="p-6 space-y-4">
                            <div v-for="category in booksByCategory" :key="category.name" class="flex items-center">
                                <div class="flex-1">
                                    <div class="flex items-center justify-between mb-1">
                                        <span class="text-sm font-medium text-gray-700">{{ category.name }}</span>
                                        <span class="text-sm text-gray-500">{{ category.count }} buku</span>
                                    </div>
                                    <div class="w-full bg-gray-100 rounded-full h-2">
                                        <div 
                                            class="h-2 rounded-full transition-all duration-500"
                                            :style="{ 
                                                width: stats.total_books > 0 ? (category.count / stats.total_books * 100) + '%' : '0%',
                                                backgroundColor: category.color || '#3B82F6'
                                            }"
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Low Stock Books -->
                <div v-if="lowStockBooks.length > 0" class="mt-8 bg-white rounded-xl border border-gray-200 shadow-sm">
                    <div class="px-6 py-4 border-b border-gray-200">
                        <h3 class="text-lg font-semibold text-gray-900 flex items-center">
                            <i class="fas fa-exclamation-triangle text-red-500 mr-2"></i>
                            Buku Stok Rendah
                        </h3>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penulis</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                <tr v-for="book in lowStockBooks" :key="book.id" class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ book.title }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ book.author }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span class="px-2 py-1 text-xs font-bold rounded-full" :class="book.stock === 0 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'">
                                            {{ book.stock }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <span :class="['px-2 py-1 rounded-full text-xs font-medium', getStatusColor(book.status)]">
                                            {{ getStatusLabel(book.status) }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `
};
