import { categoriesAPI } from '../utils/api.js';

export default {
    name: 'Categories',
    data() {
        return {
            categories: [],
            loading: true,
            showModal: false,
            modalMode: 'add',
            currentCategory: {
                id: null,
                name: '',
                description: '',
                icon: 'book',
                color: '#3B82F6',
                is_active: 1
            },
            errors: {},
            submitting: false,
            deleteConfirm: null,
            iconOptions: [
                'book', 'book-open', 'document-text', 'chip', 'academic-cap', 
                'briefcase', 'clock', 'beaker', 'color-swatch', 'heart',
                'star', 'music', 'film', 'globe', 'code'
            ]
        };
    },
    async created() {
        await this.fetchCategories();
    },
    methods: {
        async fetchCategories() {
            this.loading = true;
            try {
                const response = await categoriesAPI.getAll();
                this.categories = response.data.data || [];
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                this.loading = false;
            }
        },
        
        openAddModal() {
            this.modalMode = 'add';
            this.currentCategory = {
                id: null,
                name: '',
                description: '',
                icon: 'book',
                color: '#3B82F6',
                is_active: 1
            };
            this.errors = {};
            this.showModal = true;
        },
        
        openEditModal(category) {
            this.modalMode = 'edit';
            this.currentCategory = { ...category };
            this.errors = {};
            this.showModal = true;
        },
        
        closeModal() {
            this.showModal = false;
            this.currentCategory = {};
            this.errors = {};
        },
        
        validateForm() {
            this.errors = {};
            if (!this.currentCategory.name) this.errors.name = 'Nama kategori wajib diisi';
            return Object.keys(this.errors).length === 0;
        },
        
        async saveCategory() {
            if (!this.validateForm()) return;
            
            this.submitting = true;
            try {
                if (this.modalMode === 'add') {
                    await categoriesAPI.create(this.currentCategory);
                } else {
                    await categoriesAPI.update(this.currentCategory.id, this.currentCategory);
                }
                await this.fetchCategories();
                this.closeModal();
            } catch (error) {
                console.error('Error saving category:', error);
                if (error.response?.data?.message) {
                    alert(error.response.data.message);
                }
            } finally {
                this.submitting = false;
            }
        },
        
        confirmDelete(category) {
            this.deleteConfirm = category;
        },
        
        async deleteCategory() {
            if (!this.deleteConfirm) return;
            
            try {
                await categoriesAPI.delete(this.deleteConfirm.id);
                await this.fetchCategories();
                this.deleteConfirm = null;
            } catch (error) {
                console.error('Error deleting category:', error);
                if (error.response?.data?.message) {
                    alert(error.response.data.message);
                }
            }
        },
        
        async toggleStatus(category) {
            try {
                await categoriesAPI.update(category.id, {
                    is_active: category.is_active ? 0 : 1
                });
                await this.fetchCategories();
            } catch (error) {
                console.error('Error toggling status:', error);
            }
        }
    },
    template: `
        <div>
            <!-- Page Header -->
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900">Kelola Kategori</h1>
                    <p class="mt-1 text-gray-500">Manajemen kategori buku</p>
                </div>
                <div class="mt-4 sm:mt-0">
                    <button 
                        @click="openAddModal"
                        class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all"
                    >
                        <i class="fas fa-plus mr-2"></i>
                        Tambah Kategori
                    </button>
                </div>
            </div>
            
            <!-- Loading State -->
            <div v-if="loading" class="flex justify-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
            
            <!-- Categories Grid -->
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <div 
                    v-for="category in categories" 
                    :key="category.id"
                    class="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all"
                >
                    <div class="flex items-start justify-between mb-4">
                        <div 
                            class="w-14 h-14 rounded-xl flex items-center justify-center text-white"
                            :style="{ backgroundColor: category.color }"
                        >
                            <i :class="['fas', 'fa-' + category.icon, 'text-2xl']"></i>
                        </div>
                        <div class="flex space-x-2">
                            <button 
                                @click="openEditModal(category)"
                                class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                                title="Edit"
                            >
                                <i class="fas fa-edit"></i>
                            </button>
                            <button 
                                @click="confirmDelete(category)"
                                class="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                title="Hapus"
                            >
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                    
                    <h3 class="text-lg font-bold text-gray-900 mb-1">{{ category.name }}</h3>
                    <p class="text-sm text-gray-500 mb-4 line-clamp-2">{{ category.description || 'Tidak ada deskripsi' }}</p>
                    
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">
                            <i class="fas fa-book mr-1"></i>
                            {{ category.book_count || 0 }} buku
                        </span>
                        <button 
                            @click="toggleStatus(category)"
                            :class="[
                                'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                                category.is_active 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-gray-100 text-gray-600'
                            ]"
                        >
                            {{ category.is_active ? 'Aktif' : 'Nonaktif' }}
                        </button>
                    </div>
                </div>
                
                <!-- Empty State -->
                <div v-if="categories.length === 0" class="col-span-full text-center py-12">
                    <i class="fas fa-tags text-gray-300 text-5xl mb-4"></i>
                    <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak ada kategori</h3>
                    <p class="text-gray-500 mb-4">Belum ada data kategori yang tersedia</p>
                    <button 
                        @click="openAddModal"
                        class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition-colors"
                    >
                        <i class="fas fa-plus mr-2"></i>
                        Tambah Kategori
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
                                        {{ modalMode === 'add' ? 'Tambah Kategori Baru' : 'Edit Kategori' }}
                                    </h3>
                                    <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
                                        <i class="fas fa-times text-lg"></i>
                                    </button>
                                </div>
                                
                                <form @submit.prevent="saveCategory" class="space-y-4">
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                                        <input 
                                            v-model="currentCategory.name"
                                            type="text" 
                                            :class="['w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none', errors.name ? 'border-red-300' : 'border-gray-300']"
                                        >
                                        <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                                        <textarea 
                                            v-model="currentCategory.description"
                                            rows="3"
                                            class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                                        ></textarea>
                                    </div>
                                    
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Warna</label>
                                            <div class="flex items-center space-x-2">
                                                <input 
                                                    v-model="currentCategory.color"
                                                    type="color" 
                                                    class="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer"
                                                >
                                                <input 
                                                    v-model="currentCategory.color"
                                                    type="text" 
                                                    class="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm"
                                                >
                                            </div>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                            <select 
                                                v-model="currentCategory.is_active"
                                                class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                                            >
                                                <option :value="1">Aktif</option>
                                                <option :value="0">Nonaktif</option>
                                            </select>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-2">Ikon</label>
                                        <div class="grid grid-cols-5 gap-2">
                                            <button 
                                                v-for="icon in iconOptions" 
                                                :key="icon"
                                                type="button"
                                                @click="currentCategory.icon = icon"
                                                :class="[
                                                    'p-3 rounded-xl border-2 transition-all flex items-center justify-center',
                                                    currentCategory.icon === icon 
                                                        ? 'border-primary-500 bg-primary-50 text-primary-600' 
                                                        : 'border-gray-200 hover:border-gray-300 text-gray-500'
                                                ]"
                                            >
                                                <i :class="['fas', 'fa-' + icon]"></i>
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <!-- Preview -->
                                    <div class="bg-gray-50 rounded-xl p-4 flex items-center space-x-4">
                                        <div 
                                            class="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                                            :style="{ backgroundColor: currentCategory.color }"
                                        >
                                            <i :class="['fas', 'fa-' + currentCategory.icon, 'text-xl']"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-900">{{ currentCategory.name || 'Nama Kategori' }}</p>
                                            <p class="text-sm text-gray-500">Preview</p>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button 
                                    @click="saveCategory"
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
                                        <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">Hapus Kategori</h3>
                                        <div class="mt-2">
                                            <p class="text-sm text-gray-500">
                                                Apakah Anda yakin ingin menghapus kategori "<strong>{{ deleteConfirm.name }}</strong>"? Kategori yang memiliki buku tidak dapat dihapus.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button 
                                    @click="deleteCategory"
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
