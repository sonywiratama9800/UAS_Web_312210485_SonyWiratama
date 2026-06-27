import { booksAPI } from '../utils/api.js';

export default {
    name: 'BookDetail',
    data() {
        return {
            book: null,
            loading: true,
            error: null
        };
    },
    async created() {
        await this.fetchBookDetail();
    },
    watch: {
        '$route.params.id': 'fetchBookDetail'
    },
    methods: {
        async fetchBookDetail() {
            this.loading = true;
            this.error = null;
            
            try {
                const bookId = this.$route.params.id;
                const response = await booksAPI.getPublicById(bookId);
                this.book = response.data.data;
            } catch (error) {
                console.error('Error fetching book detail:', error);
                if (error.response?.status === 404) {
                    this.error = 'Buku tidak ditemukan';
                } else {
                    this.error = 'Terjadi kesalahan saat memuat data buku';
                }
            } finally {
                this.loading = false;
            }
        },
        
        goBack() {
            this.$router.back();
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
        <div class="min-h-screen bg-gray-50 py-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Back Button -->
                <button 
                    @click="goBack"
                    class="mb-6 inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
                >
                    <i class="fas fa-arrow-left mr-2"></i>
                    Kembali
                </button>
                
                <!-- Loading State -->
                <div v-if="loading" class="flex justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
                
                <!-- Error State -->
                <div v-else-if="error" class="text-center py-12 bg-white rounded-2xl border border-gray-200">
                    <i class="fas fa-exclamation-circle text-red-400 text-5xl mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">{{ error }}</h3>
                    <button 
                        @click="goBack"
                        class="mt-4 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors"
                    >
                        Kembali ke Beranda
                    </button>
                </div>
                
                <!-- Book Detail -->
                <div v-else-if="book" class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div class="md:flex">
                        <!-- Book Cover -->
                        <div class="md:w-1/3 bg-gray-100 p-8 flex items-center justify-center">
                            <div 
                                class="w-48 h-64 rounded-2xl shadow-2xl flex items-center justify-center text-white"
                                :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                            >
                                <i class="fas fa-book text-8xl opacity-50"></i>
                            </div>
                        </div>
                        
                        <!-- Book Info -->
                        <div class="md:w-2/3 p-8">
                            <div class="flex items-center space-x-3 mb-4">
                                <span 
                                    class="px-4 py-1.5 rounded-full text-sm font-medium text-white"
                                    :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                >
                                    {{ book.category_name || 'Umum' }}
                                </span>
                                <span :class="['px-4 py-1.5 rounded-full text-sm font-medium', getStatusColor(book.status)]">
                                    {{ getStatusLabel(book.status) }}
                                </span>
                            </div>
                            
                            <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ book.title }}</h1>
                            <p class="text-lg text-gray-600 mb-6">{{ book.author }}</p>
                            
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                                <div class="bg-gray-50 rounded-xl p-4 text-center">
                                    <i class="fas fa-calendar-alt text-primary-500 text-xl mb-2"></i>
                                    <p class="text-sm text-gray-500">Tahun</p>
                                    <p class="font-semibold text-gray-900">{{ book.published_year || '-' }}</p>
                                </div>
                                <div class="bg-gray-50 rounded-xl p-4 text-center">
                                    <i class="fas fa-file-alt text-primary-500 text-xl mb-2"></i>
                                    <p class="text-sm text-gray-500">Halaman</p>
                                    <p class="font-semibold text-gray-900">{{ book.pages || '-' }}</p>
                                </div>
                                <div class="bg-gray-50 rounded-xl p-4 text-center">
                                    <i class="fas fa-box text-primary-500 text-xl mb-2"></i>
                                    <p class="text-sm text-gray-500">Stok</p>
                                    <p class="font-semibold" :class="book.stock > 0 ? 'text-green-600' : 'text-red-600'">{{ book.stock }}</p>
                                </div>
                                <div class="bg-gray-50 rounded-xl p-4 text-center">
                                    <i class="fas fa-star text-yellow-500 text-xl mb-2"></i>
                                    <p class="text-sm text-gray-500">Rating</p>
                                    <p class="font-semibold text-gray-900">{{ book.rating || 0 }}/5</p>
                                </div>
                            </div>
                            
                            <div class="space-y-4">
                                <div>
                                    <h3 class="text-lg font-semibold text-gray-900 mb-2">Deskripsi</h3>
                                    <p class="text-gray-600 leading-relaxed">{{ book.description || 'Tidak ada deskripsi' }}</p>
                                </div>
                                
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500 mb-1">Penerbit</h4>
                                        <p class="text-gray-900">{{ book.publisher || '-' }}</p>
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500 mb-1">ISBN</h4>
                                        <p class="text-gray-900">{{ book.isbn || '-' }}</p>
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500 mb-1">Bahasa</h4>
                                        <p class="text-gray-900">{{ book.language || '-' }}</p>
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-medium text-gray-500 mb-1">Ditambahkan</h4>
                                        <p class="text-gray-900">{{ new Date(book.created_at).toLocaleDateString('id-ID') }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};
