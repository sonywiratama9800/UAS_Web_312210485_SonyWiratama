export default {
    name: 'NotFound',
    template: `
        <div class="min-h-screen bg-gray-50 flex items-center justify-center">
            <div class="text-center px-4">
                <div class="w-32 h-32 bg-primary-100 rounded-full mx-auto mb-8 flex items-center justify-center">
                    <i class="fas fa-search text-primary-600 text-5xl"></i>
                </div>
                <h1 class="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <h2 class="text-2xl font-semibold text-gray-700 mb-4">Halaman Tidak Ditemukan</h2>
                <p class="text-gray-500 mb-8 max-w-md mx-auto">
                    Maaf, halaman yang Anda cari tidak dapat ditemukan. Mungkin halaman telah dipindahkan atau dihapus.
                </p>
                <router-link 
                    to="/" 
                    class="inline-flex items-center px-6 py-3 bg-primary-600 text-white text-base font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
                >
                    <i class="fas fa-home mr-2"></i>
                    Kembali ke Beranda
                </router-link>
            </div>
        </div>
    `
};
