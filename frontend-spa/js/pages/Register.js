import { authAPI } from '../utils/api.js';

export default {
    name: 'Register',
    data() {
        return {
            form: {
                username: '',
                email: '',
                password: '',
                confirmPassword: '',
                full_name: ''
            },
            loading: false,
            error: null,
            showPassword: false,
            showConfirmPassword: false,
            errors: {}
        };
    },
    methods: {
        validateForm() {
            this.errors = {};
            
            if (!this.form.username || this.form.username.length < 3) {
                this.errors.username = 'Username minimal 3 karakter';
            }
            
            if (!this.form.email || !this.form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                this.errors.email = 'Email tidak valid';
            }
            
            if (!this.form.full_name) {
                this.errors.full_name = 'Nama lengkap wajib diisi';
            }
            
            if (!this.form.password || this.form.password.length < 6) {
                this.errors.password = 'Password minimal 6 karakter';
            }
            
            if (this.form.password !== this.form.confirmPassword) {
                this.errors.confirmPassword = 'Password tidak cocok';
            }
            
            return Object.keys(this.errors).length === 0;
        },
        
        async handleRegister() {
            if (!this.validateForm()) {
                return;
            }
            
            this.loading = true;
            this.error = null;
            
            try {
                const data = {
                    username: this.form.username,
                    email: this.form.email,
                    password: this.form.password,
                    full_name: this.form.full_name
                };
                
                const response = await authAPI.register(data);
                
                if (response.data.status === 'success') {
                    const { token, user } = response.data.data;
                    
                    // Save to localStorage
                    localStorage.setItem('token', token);
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('user', JSON.stringify(user));
                    
                    // Redirect to dashboard
                    this.$router.push('/admin');
                }
            } catch (error) {
                console.error('Register error:', error);
                if (error.response && error.response.data) {
                    this.error = error.response.data.message || 'Registrasi gagal';
                } else {
                    this.error = 'Terjadi kesalahan. Silakan coba lagi.';
                }
            } finally {
                this.loading = false;
            }
        }
    },
    template: `
        <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div class="sm:mx-auto sm:w-full sm:max-w-md">
                <!-- Logo -->
                <div class="flex justify-center mb-8">
                    <router-link to="/" class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-book-open text-white text-xl"></i>
                        </div>
                        <span class="text-2xl font-bold text-gray-900">E-Library</span>
                    </router-link>
                </div>
                
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Buat Akun Baru
                </h2>
                <p class="mt-2 text-center text-sm text-gray-600">
                    Sudah punya akun?
                    <router-link to="/login" class="font-medium text-primary-600 hover:text-primary-500">
                        Masuk di sini
                    </router-link>
                </p>
            </div>

            <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div class="bg-white py-8 px-4 shadow-xl rounded-2xl sm:px-10 border border-gray-100">
                    <!-- Error Alert -->
                    <div v-if="error" class="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                        <div class="flex items-center">
                            <i class="fas fa-exclamation-circle mr-2"></i>
                            <span class="text-sm">{{ error }}</span>
                        </div>
                    </div>
                    
                    <form @submit.prevent="handleRegister" class="space-y-5">
                        <!-- Full Name -->
                        <div>
                            <label for="full_name" class="block text-sm font-medium text-gray-700">
                                Nama Lengkap
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-user text-gray-400"></i>
                                </div>
                                <input 
                                    id="full_name" 
                                    v-model="form.full_name"
                                    type="text" 
                                    required
                                    :class="[
                                        'appearance-none block w-full pl-10 px-3 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm',
                                        errors.full_name ? 'border-red-300' : 'border-gray-300'
                                    ]"
                                    placeholder="Masukkan nama lengkap"
                                >
                            </div>
                            <p v-if="errors.full_name" class="mt-1 text-sm text-red-600">{{ errors.full_name }}</p>
                        </div>
                        
                        <!-- Username -->
                        <div>
                            <label for="username" class="block text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-at text-gray-400"></i>
                                </div>
                                <input 
                                    id="username" 
                                    v-model="form.username"
                                    type="text" 
                                    required
                                    :class="[
                                        'appearance-none block w-full pl-10 px-3 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm',
                                        errors.username ? 'border-red-300' : 'border-gray-300'
                                    ]"
                                    placeholder="Pilih username"
                                >
                            </div>
                            <p v-if="errors.username" class="mt-1 text-sm text-red-600">{{ errors.username }}</p>
                        </div>

                        <!-- Email -->
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-envelope text-gray-400"></i>
                                </div>
                                <input 
                                    id="email" 
                                    v-model="form.email"
                                    type="email" 
                                    required
                                    :class="[
                                        'appearance-none block w-full pl-10 px-3 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm',
                                        errors.email ? 'border-red-300' : 'border-gray-300'
                                    ]"
                                    placeholder="Masukkan email"
                                >
                            </div>
                            <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
                        </div>

                        <!-- Password -->
                        <div>
                            <label for="password" class="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-lock text-gray-400"></i>
                                </div>
                                <input 
                                    id="password" 
                                    v-model="form.password"
                                    :type="showPassword ? 'text' : 'password'" 
                                    required
                                    :class="[
                                        'appearance-none block w-full pl-10 pr-10 px-3 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm',
                                        errors.password ? 'border-red-300' : 'border-gray-300'
                                    ]"
                                    placeholder="Minimal 6 karakter"
                                >
                                <button 
                                    type="button"
                                    @click="showPassword = !showPassword"
                                    class="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <i :class="['fas', showPassword ? 'fa-eye-slash' : 'fa-eye', 'text-gray-400 hover:text-gray-600']"></i>
                                </button>
                            </div>
                            <p v-if="errors.password" class="mt-1 text-sm text-red-600">{{ errors.password }}</p>
                        </div>

                        <!-- Confirm Password -->
                        <div>
                            <label for="confirmPassword" class="block text-sm font-medium text-gray-700">
                                Konfirmasi Password
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-lock text-gray-400"></i>
                                </div>
                                <input 
                                    id="confirmPassword" 
                                    v-model="form.confirmPassword"
                                    :type="showConfirmPassword ? 'text' : 'password'" 
                                    required
                                    :class="[
                                        'appearance-none block w-full pl-10 pr-10 px-3 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm',
                                        errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                                    ]"
                                    placeholder="Ulangi password"
                                >
                                <button 
                                    type="button"
                                    @click="showConfirmPassword = !showConfirmPassword"
                                    class="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <i :class="['fas', showConfirmPassword ? 'fa-eye-slash' : 'fa-eye', 'text-gray-400 hover:text-gray-600']"></i>
                                </button>
                            </div>
                            <p v-if="errors.confirmPassword" class="mt-1 text-sm text-red-600">{{ errors.confirmPassword }}</p>
                        </div>

                        <!-- Submit Button -->
                        <div>
                            <button 
                                type="submit" 
                                :disabled="loading"
                                class="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <span v-if="loading" class="flex items-center">
                                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Memproses...
                                </span>
                                <span v-else>Daftar</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `
};
