import { booksAPI, categoriesAPI } from '../utils/api.js';

export default {
    name: 'Books',
    data() {
        return {
            books: [],
            categories: [],
            loading: true,
            searchQuery: '',
            selectedCategory: null,
            showModal: false,
            modalMode: 'add', // 'add' or 'edit'
            currentBook: {
                id: null,
                title: '',
                author: '',
                publisher: '',
                isbn: '',
                description: '',
                category_id: '',
                published_year: new Date().getFullYear(),
                pages: 0,
                language: 'Indonesia',
                status: 'available',
                stock: 1,
                rating: 0
            },
            errors: {},
            submitting: false,
            deleteConfirm: null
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
                    booksAPI.getAll(),
                    categoriesAPI.getAll()
                ]);
                this.books = booksRes.data.data || [];
                this.categories = categoriesRes.data.data || [];
            } catch (error) {
                console.error('Error fetching data:', error);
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
        
        openAddModal() {
            this.modalMode = 'add';
            this.currentBook = {
                id: null,
                title: '',
                author: '',
                publisher: '',
                isbn: '',
                description: '',
                category_id: '',
                published_year: new Date().getFullYear(),
                pages: 0,
                language: 'Indonesia',
                status: 'available',
                stock: 1,
                rating: 0
            };
            this.errors = {};
            this.showModal = true;
        },
        
        openEditModal(book) {
            this.modalMode = 'edit';
            this.currentBook = { ...book };
            this.errors = {};
            this.showModal = true;
        },
        
        closeModal() {
            this.showModal = false;
            this.currentBook = {};
            this.errors = {};
        },
        
        validateForm() {
            this.errors = {};
            if (!this.currentBook.title) this.errors.title = 'Judul wajib diisi';
            if (!this.currentBook.author) this.errors.author = 'Penulis wajib diisi';
            if (!this.currentBook.publisher) this.errors.publisher = 'Penerbit wajib diisi';
            if (!this.currentBook.isbn) this.errors.isbn = 'ISBN wajib diisi';
            if (!this.currentBook.category_id) this.errors.category_id = 'Kategori wajib dipilih';
            return Object.keys(this.errors).length === 0;
        },
        
        async saveBook() {
            if (!this.validateForm()) return;
            
            this.submitting = true;
            try {
                if (this.modalMode === 'add') {
                    const response = await booksAPI.create(this.currentBook);
                    if (response.data.status === 'success') {
                        this.$root.$toast?.success('Buku berhasil ditambahkan');
                    }
                } else {
                    const response = await booksAPI.update(this.currentBook.id, this.currentBook);
                    if (response.data.status === 'success') {
                        this.$root.$toast?.success('Buku berhasil diupdate');
                    }
                }
                await this.fetchData();
                this.closeModal();
            } catch (error) {
                console.error('Error saving book:', error);
                if (error.response?.data?.message) {
                    alert(error.response.data.message);
                }
            } finally {
                this.submitting = false;
            }
        },
        
        confirmDelete(book) {
            this.deleteConfirm = book;
        },
        
        async deleteBook() {
            if (!this.deleteConfirm) return;
            
            try {
                await booksAPI.delete(this.deleteConfirm.id);
                await this.fetchData();
                this.deleteConfirm = null;
            } catch (error) {
                console.error('Error deleting book:', error);
                if (error.response?.data?.message) {
                    alert(error.response.data.message);
                }
            }
        },
        
        getCategoryName(categoryId) {
            const category = this.categories.find(c => c.id == categoryId);
            return category ? category.name : '-';
        },
        
        getCategoryColor(categoryId) {
            const category = this.categories.find(c => c.id == categoryId);
            return category ? category.color : '#3B82F6';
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
            <!-- Page Header -->
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">Kelola Buku</h1>
                    <p class="mt-1 text-gray-500">Manajemen data buku perpustakaan</p>
                </div>
                <div class="mt-4 sm:mt-0">
                    <button 
                        @click="openAddModal"
                        class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
                    >
                        <i class="fas fa-plus mr-2"></i>
                        Tambah Buku
                    </button>
                </div>
            </div>
            
            <!-- Search Bar -->
            <div class="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
                <div class="flex flex-col sm:flex-row gap-4">
                    <div class="flex-1 relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fas fa-search text-gray-400"></i>
                        </div>
                        <input 
                            v-model="searchQuery"
                            @keyup.enter="searchBooks"
                            type="text" 
                            placeholder="Cari judul, penulis, atau ISBN..."
                            class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                        >
                    </div>
                    <button 
                        @click="searchBooks"
                        class="px-6 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
                    >
                        Cari
                    </button>
                </div>
            </div>
            
            <!-- Loading State -->
            <div v-if="loading" class="flex justify-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
            
            <!-- Books Table -->
            <div v-else class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Buku</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tahun</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            <tr v-for="book in books" :key="book.id" class="hover:bg-gray-50 transition-colors">
                                <td class="px-6 py-4">
                                    <div class="flex items-center">
                                        <div 
                                            class="w-10 h-14 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                                            :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                        >
                                            <i class="fas fa-book text-sm"></i>
                                        </div>
                                        <div class="ml-4">
                                            <div class="text-sm font-medium text-gray-900">{{ book.title }}</div>
                                            <div class="text-sm text-gray-500">{{ book.author }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <span 
                                        class="px-3 py-1 rounded-full text-xs font-medium text-white"
                                        :style="{ backgroundColor: book.category_color || '#3B82F6' }"
                                    >
                                        {{ book.category_name || '-' }}
                                    </span>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {{ book.published_year }}
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                    {{ book.stock }}
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <span :class="['px-3 py-1 rounded-full text-xs font-medium', getStatusColor(book.status)]">
                                        {{ getStatusLabel(book.status) }}
                                    </span>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button 
                                        @click="openEditModal(book)"
                                        class="text-primary-600 hover:text-primary-900 mr-3 transition-colors"
                                        title="Edit"
                                    >
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button 
                                        @click="confirmDelete(book)"
                                        class="text-red-600 hover:text-red-900 transition-colors"
                                        title="Hapus"
                                    >
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <!-- Empty State -->
                <div v-if="books.length === 0" class="text-center py-12">
                    <i class="fas fa-book-open text-gray-300 text-5xl mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada buku</h3>
                    <p class="text-gray-500 mb-4">Belum ada data buku yang tersedia</p>
                    <button 
                        @click="openAddModal"
                        class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition-colors"
                    >
                        <i class="fas fa-plus mr-2"></i>
                        Tambah Buku
                    </button>
                </div>
            </div>
            
            <!-- Add/Edit Modal -->
            <transition name="modal">
                <div v-if="showModal" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity" aria-hidden="true" @click="closeModal"></div>
                        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div class="flex items-center justify-between mb-5">
                                    <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                                        {{ modalMode === 'add' ? 'Tambah Buku Baru' : 'Edit Buku' }}
                                    </h3>
                                    <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
                                        <i class="fas fa-times text-lg"></i>
                                    </button>
                                </div>
                                
                                <form @submit.prevent="saveBook" class="space-y-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                                        <input 
                                            v-model="currentBook.title"
                                            type="text" 
                                            :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.title ? 'border-red-300' : 'border-gray-300']"
                                        >
                                        <p v-if="errors.title" class="mt-1 text-sm text-red-600">{{ errors.title }}</p>
                                    </div>
                                    
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Penulis</label>
                                            <input 
                                                v-model="currentBook.author"
                                                type="text" 
                                                :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.author ? 'border-red-300' : 'border-gray-300']"
                                            >
                                            <p v-if="errors.author" class="mt-1 text-sm text-red-600">{{ errors.author }}</p>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Penerbit</label>
                                            <input 
                                                v-model="currentBook.publisher"
                                                type="text" 
                                                :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.publisher ? 'border-red-300' : 'border-gray-300']"
                                            >
                                            <p v-if="errors.publisher" class="mt-1 text-sm text-red-600">{{ errors.publisher }}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
                                            <input 
                                                v-model="currentBook.isbn"
                                                type="text" 
                                                :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.isbn ? 'border-red-300' : 'border-gray-300']"
                                            >
                                            <p v-if="errors.isbn" class="mt-1 text-sm text-red-600">{{ errors.isbn }}</p>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                                            <select 
                                                v-model="currentBook.category_id"
                                                :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.category_id ? 'border-red-300' : 'border-gray-300']"
                                            >
                                                <option value="">Pilih Kategori</option>
                                                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                                            </select>
                                            <p v-if="errors.category_id" class="mt-1 text-sm text-red-600">{{ errors.category_id }}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="grid grid-cols-3 gap-4">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Tahun</label>
                                            <input 
                                                v-model="currentBook.published_year"
                                                type="number" 
                                                class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                            >
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Halaman</label>
                                            <input 
                                                v-model="currentBook.pages"
                                                type="number" 
                                                class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                            >
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Stok</label>
                                            <input 
                                                v-model="currentBook.stock"
                                                type="number" 
                                                class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                            >
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                                        <textarea 
                                            v-model="currentBook.description"
                                            rows="3"
                                            class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                                        ></textarea>
                                    </div>
                                </form>
                            </div>
                            <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button 
                                    @click="saveBook"
                                    :disabled="submitting"
                                    class="w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-2 bg-primary-600 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                                >
                                    {{ submitting ? 'Menyimpan...' : 'Simpan' }}
                                </button>
                                <button 
                                    @click="closeModal"
                                    class="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                                >
                                    Batal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>
            
            <!-- Delete Confirmation Modal -->
            <transition name="modal">
                <div v-if="deleteConfirm" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity" aria-hidden="true" @click="deleteConfirm = null"></div>
                        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-sm sm:w-full">
                            <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div class="sm:flex sm:items-start">
                                    <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                                        <i class="fas fa-exclamation-triangle text-red-600"></i>
                                    </div>
                                    <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                        <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">Hapus Buku</h3>
                                        <div class="mt-2">
                                            <p class="text-sm text-gray-500">
                                                Apakah Anda yakin ingin menghapus buku "<strong>{{ deleteConfirm.title }}</strong>"? Tindakan ini tidak dapat dibatalkan.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button 
                                    @click="deleteBook"
                                    class="w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
                                >
                                    Hapus
                                </button>
                                <button 
                                    @click="deleteConfirm = null"
                                    class="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                                >
                                    Batal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </transition>
        </div>
    `
};
