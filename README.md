# my-shop-app
## Informasi Mahasiswa
- Nama : Muhammad Kevin
- NIM : 2410501040
## Deskripsi Aplikasi
Aplikasi e-commerce sederhana untuk menampilkan produk, menambah ke keranjang, dan mengelola quantity. Menggunakan Redux untuk manajemen state keranjang: addItem, removeItem, updateQuantity, clearCart.
## Fitur yang Diimplementasikan
- Daftar produk: menampilkan produk dari `src/data/products.js` di halaman Product List, menggunakan FlatList.
- Cart (Keranjang): menambah dan menghapus produk dengan Redux Toolkit (cartSlice), menggunakan action `addItem` dan `removeItem`.
- Quantity: ubah jumlah barang di keranjang dengan tombol + / - di layar keranjang dan pada item produk menggunakan `updateQuantity`.
- Total: kalkulasi total harga dan jumlah item di state global, menggunakan selector dari state `cart`.
- Bottom navigation: dua tab (Produk dan Keranjang) menggunakan Ionicons icon `list-outline` dan `cart-outline`.
## Screenshot
### 1. Tampilan Tab Produk
<img src="assets/SS1.png" width="300">

### 2. Tampilan Tab Keranjang
<img src="assets/SS2.png" width="300">

## Cara Menjalankan
npm install && npx expo start
