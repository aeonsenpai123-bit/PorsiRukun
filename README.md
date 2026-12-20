# PorsiRukun

PorsiRukun membantu panitia acara di Penggilingan, Cakung, Jakarta Timur, menyusun anggaran konsumsi dari beberapa dapur warga.

**Prototipe simulasi.** Enam paket, nama dapur, harga, kapasitas, dan waktu persiapan merupakan contoh. Gambar dibuat dengan bantuan AI. Aplikasi tidak mengirim pesanan atau menerima pembayaran.

## Menjalankan secara lokal

Dari direktori utama repositori, jalankan `python -m http.server 8000 --directory public`, lalu buka [localhost](http://localhost:8000). Tidak ada dependensi aplikasi yang perlu dipasang.

## Mencoba kalkulator

1. Pilih **Atur acara** dan masukkan 40 tamu dengan anggaran Rp1.000.000.
2. Tambahkan 40 porsi Nasi Bakar Ayam dan 40 Es Teh Jeruk.
3. Buka **Rencanaku**. Totalnya Rp1.000.000 dengan sisa Rp0 sebelum ongkir.
4. Pilih **Draf pesan** untuk menyalin pertanyaan kepada dapur atau unduh rincian biaya dalam format teks.

Rencana dan favorit tersimpan di peramban yang digunakan. Menghapus data situs akan menghapus keduanya.

## Struktur proyek

- [PRD](PRD_PorsiRukun.md) memuat kebutuhan produk, aturan perhitungan, dan skenario pengujian.
- [public/index.html](public/index.html) memuat halaman utama.
- [public/style.css](public/style.css) mengatur tampilan responsif.
- [public/app.js](public/app.js) menyimpan katalog contoh dan logika perencanaan.
- Berkas WebP di folder `public` memuat gambar menu dan ilustrasi halaman utama.

## Hosting

Publikasikan isi direktori `public` sebagai situs statis. Untuk Vercel, gunakan preset **Other**, kosongkan perintah build, dan pilih `public` sebagai Output Directory dari root repositori.

Sebelum dipakai warga, perbarui data dengan persetujuan setiap pemilik usaha dan gunakan foto berizin.
