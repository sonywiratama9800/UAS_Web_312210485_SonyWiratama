import { authAPI } from '../utils/api.js';

export default {
    name: 'Login',
    data() {
        return {
            form: {
                username: '',
                password: ''
            },
            loading: false,
            error: null,
            showPassword: false
        };
    },
    methods: {
        async handleLogin() {
            this.loading = true;
            this.error = null;
            
            try {
                // Validation
                if (!this.form.username || !this.form.password) {
                    this.error = 'Username dan password wajib diisi';
                    this.loading = false;
                    return;
                }
                
                const response = await authAPI.login(this.form);
                
                if (response.data.status === 'success') {
                    const { token, user } = response.data.data;
                    
                    // Save to localStorage
                    localStorage.setItem('token', token);
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('user', JSON.stringify(user));
                    
                    // Redirect to dashboard
                    const redirect = this.$route.query.redirect || '/admin';
                    this.$router.push(redirect);
                }
            } catch (error) {
                console.error('Login error:', error);
                if (error.response && error.response.data) {
                    this.error = error.response.data.message || 'Login gagal';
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
                    Masuk ke Akun Anda
                </h2>
                <p class="mt-2 text-center text-sm text-gray-600">
                    Atau
                    <router-link to="/register" class="font-medium text-primary-600 hover:text-primary-500">
                        daftar akun baru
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
                    
                    <form @submit.prevent="handleLogin" class="space-y-6">
                        <!-- Username -->
                        <div>
                            <label for="username" class="block text-sm font-medium text-gray-700">
                                Username atau Email
                            </label>
                            <div class="mt-1 relative">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fas fa-user text-gray-400"></i>
                                </div>
                                <input 
                                    id="username" 
                                    v-model="form.username"
                                    type="text" 
                                    required
                                    class="appearance-none block w-full pl-10 px-3 py-3 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                                    placeholder="Masukkan username atau email"
                                >
                            </div>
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
                                    class="appearance-none block w-full pl-10 pr-10 px-3 py-3 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                                    placeholder="Masukkan password"
                                >
                                <button 
                                    type="button"
                                    @click="showPassword = !showPassword"
                                    class="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <i :class="['fas', showPassword ? 'fa-eye-slash' : 'fa-eye', 'text-gray-400 hover:text-gray-600']"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Remember Me & Forgot Password -->
                        <div class="flex items-center justify-between">
                            <div class="flex items-center">
                                <input 
                                    id="remember-me" 
                                    type="checkbox"
                                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                >
                                <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                                    Ingat saya
                                </label>
                            </div>

                            <div class="text-sm">
                                <a href="#" class="font-medium text-primary-600 hover:text-primary-500">
                                    Lupa password?
                                </a>
                            </div>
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
                                <span v-else>Masuk</span>
                            </button>
                        </div>
                    </form>

                    <!-- Demo Credentials -->
                    <div class="mt-6 bg-gray-50 rounded-xl p-4 border border-gray-200">
                        <h4 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Akun Demo</h4>
                        <div class="space-y-2 text-sm">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Admin:</span>
                                <span class="font-mono text-gray-800">admin / admin123</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};
