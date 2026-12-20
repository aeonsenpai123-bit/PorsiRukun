# PorsiRukun
## Dokumen kebutuhan produk · 1.0 · 20 Desember 2026

**Wilayah uji** — Kelurahan Penggilingan, Kecamatan Cakung, Jakarta Timur  
**Tahap** — Prototipe interaktif dengan enam paket simulasi  
**Keputusan produk** — Bantu panitia menyusun anggaran konsumsi bersama usaha mikro setempat.

### 1. Masalah yang hendak diuji

Bendahara rapat warga punya Rp1.000.000 untuk 40 orang. Ia perlu tahu apakah nasi dan minuman cukup untuk semua tamu, kapan harus menghubungi dapur, dan berapa dana yang tersisa. Daftar alamat saja belum menjawab pertanyaan itu. Hipotesis awal kami adalah panitia bisa memilih lebih cepat ketika harga, batas produksi dan waktu persiapan tampil dalam satu alur. Tim perlu mengujinya bersama warga.

Pengguna utama adalah panitia RT/RW, pengurus komunitas dan keluarga. Pemilik dapur rumahan menjadi pemasok informasi menu dan kapasitas. Dalam versi uji, pengelola mengisi katalog secara manual.

### 2. Ruang lingkup dan pembeda

[Spot SiNi](https://spot-sini-direktori-usaha-mikro-penggilingan.ai.studio/) menjadi referensi konteks wilayah. Situs tersebut mengutamakan lokasi usaha, katalog lintas sektor dan rekap per RW. PorsiRukun memakai paket konsumsi sebagai unit pencarian. Hasil akhirnya berupa rincian belanja acara dan pertanyaan ketersediaan per dapur. Tim menyusun kode, naskah dan data contoh secara terpisah. Ilustrasi dan gambar menu dibuat dengan bantuan AI untuk simulasi.

Versi ini tidak menerima pembayaran, memesan otomatis, menampilkan nomor pribadi, menjamin ketersediaan atau mewakili kelurahan. Pengguna mengonfirmasi biaya antar, alergi, jumlah produksi dan jadwal langsung kepada penjual.

### 3. Alur dan kriteria penerimaan

| Prioritas | Kebutuhan | Perilaku yang harus bisa diuji |
| --- | --- | --- |
| P0 | Cari paket | Pencarian nama menu, dapur, isi atau RW bisa digabung dengan kategori. Hasil kosong menyediakan cara menghapus filter. |
| P0 | Atur acara | Masukkan 1–1.000 tamu, anggaran positif dalam rupiah dan tanggal acara opsional. Tolak pecahan tamu dan tanggal lampau. |
| P0 | Periksa kecocokan | Mode sesuai acara menampilkan paket yang cukup untuk semua tamu, memenuhi batas produksi dan waktu, serta cukup dengan sisa dana. |
| P0 | Susun rencana | Tampilkan isi, harga, RW, minimum, kapasitas dan waktu persiapan. Pengguna dapat mengubah jumlah, menghapus paket dan melihat selisih anggaran. |
| P0 | Komunikasi | Buat teks per dapur dan rekap yang bisa disalin atau diunduh. Tandai simulasi dan biarkan pengguna menentukan penerima. |
| P1 | Simpan pilihan | Pengguna bisa menandai menu favorit. Simpan pilihan dan rencana di peramban yang sama. |

### 4. Aturan perhitungan

Satu paket dihitung per orang. Subtotal = harga satuan × jumlah. Sisa = anggaran − jumlah seluruh subtotal. Harga belum termasuk pengiriman. Setiap jenis menu memiliki batas pesanan tersendiri. Angka kapasitas dalam demo berlaku per paket. Jika jumlah tamu berubah, pertahankan kuantitas yang telah dipilih agar pengguna dapat membagi pesanan antarpenjual.

Untuk menyaring pilihan, hitung biaya satu paket untuk seluruh tamu. Jika paket sudah dipilih, keluarkan subtotal lama paket itu sebelum menghitung penggantinya. Tanggal paling awal adalah hari ini di Jakarta ditambah hari persiapan dalam hari kalender. Tanpa tanggal, periksa biaya dan jumlah saja. Peringatkan pengguna bila tanggal terlalu dekat atau biaya melampaui anggaran. Izinkan simulasi melebihi anggaran tanpa membuat transaksi.

### 5. Data dan implementasi

- Paket memuat ID, nama, kategori, dapur, RW, isi, harga rupiah, minimum, maksimum, hari persiapan dan indeks gambar.
- Rencana memuat jumlah tamu, batas dana, tanggal opsional, jumlah per ID serta daftar favorit. Penyimpanan lokal tidak tersinkron antarperangkat. Menghapus data situs menghapus rencana.
- Aplikasi statis menggunakan HTML, CSS dan JavaScript. Aset tersimpan bersama aplikasi. Kontrol harus dapat dioperasikan dengan papan ketik dan layar ponsel. Dialog dapat ditutup dengan Escape.

### 6. Uji dan keputusan peluncuran

1. Atur 40 tamu dengan dana Rp1.000.000. Tambahkan 40 paket seharga Rp20.000 dan 40 minuman seharga Rp5.000. Total harus Rp1.000.000 dan sisa Rp0.
2. Kurangi anggaran Rp100.000. Rencana harus memperlihatkan kekurangan Rp100.000. Hapus minuman dan pastikan tersisa Rp100.000.
3. Pilih hari ini untuk paket dengan waktu persiapan dua hari. Pastikan mode sesuai acara menyisihkannya. Ulangi dengan tanggal tiga hari lagi.
4. Muat ulang halaman. Periksa jumlah, favorit, teks permintaan per dapur dan rincian unduhan.

Target uji awal adalah 4 dari 5 panitia menyelesaikan skenario pertama tanpa bantuan dalam tiga menit. Catat waktu, kesalahan hitung dan istilah yang membingungkan. Angka ini target, belum menjadi hasil penelitian.

### 7. Sebelum digunakan warga

Wawancarai minimal lima dapur dan lima panitia sebagai rencana awal. Minta persetujuan untuk setiap informasi yang akan ditampilkan. Ganti gambar simulasi dengan foto berizin. Catat sumber, tanggal konfirmasi harga, hak penggunaan dan mekanisme koreksi. Uji kapasitas gabungan jika beberapa paket berasal dari dapur yang sama. Prioritas berikutnya adalah panel pembaruan harga oleh mitra, moderasi dan riwayat persetujuan.

Sebelum mengajukan kekayaan intelektual, telusuri nama dan kemiripan bunyi melalui [PDKI](https://pdki-indonesia.dgip.go.id/). Simpan riwayat versi, kontribusi manusia, penggunaan AI, izin aset dan kesepakatan pemegang hak. Bedakan penelusuran merek dari [pencatatan program komputer](https://www.dgip.go.id/faq/daftar-faq/hak-cipta/Hc-umum). Dokumen ini tidak menyatakan nama tersedia atau hak sudah tercatat.
