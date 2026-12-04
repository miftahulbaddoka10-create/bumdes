# BUMDes Superapp (Laravel 11) — Cara Pemasangan

## Kebutuhan
- PHP 8.2 atau lebih baru (ekstensi: mbstring, openssl, pdo_sqlite atau pdo_mysql, fileinfo, tokenizer, xml, ctype, json)
- Composer 2
- Di Windows paling mudah memakai Laragon (sudah berisi PHP + Composer + MySQL)

## Langkah
1. Buat proyek Laravel kosong:
   composer create-project laravel/laravel bumdes
   cd bumdes
2. Salin SELURUH isi folder paket ini (app, database, public, resources, routes) ke dalam folder `bumdes`.
   Jika ditanya menimpa file, pilih "Ya" (routes/web.php akan terganti).
3. Buat tabel database (bawaan memakai SQLite, tidak perlu pengaturan lain):
   php artisan migrate
   (Jika diminta membuat file database.sqlite, jawab Yes.)
4. Buat akun login Anda (ganti email dan sandi):
   php artisan bumdes:admin email@anda.com SandiKuat123
   Perintah yang sama dipakai lagi untuk mengganti sandi atau menambah pengguna lain.
5. Jalankan:
   php artisan serve
   Buka http://127.0.0.1:8000 lalu masuk dengan akun di langkah 4.

Jangan menjalankan `php artisan db:seed`.

## Tentang logo dan layar loading
Logo yang Anda unggah di menu Identitas & Kop dipakai otomatis di kop surat/proposal/laporan, sidebar, layar loading, dan halaman login.
Supaya logo muncul di layar loading dan halaman login, buka aplikasi sekali di browser yang sama setelah mengunggah logo.

## Pemakaian pertama
1. Menu Identitas & Kop: isi nama BUMDes, alamat, kode surat, nama direktur, dan logo.
2. Menu Jurnal: catat saldo awal (jenis "Saldo Awal") dari neraca akhir tahun lalu.
3. Pakai menu lain seperti biasa. Tombol Cetak ada di setiap menu (pilih "Simpan sebagai PDF" di dialog cetak).

## Akhir tahun
1. Menu Tutup Buku: tutup Januari sampai Desember, lalu klik "Tutup buku tahun".
2. Menu Arsip Tahun: klik "Buat tahun berikutnya". Tahun baru bersih, hanya membawa saldo awal
   (aset, kewajiban, ekuitas), daftar unit usaha, dan identitas/kop.
3. Tahun lama tetap bisa dibuka dari Arsip Tahun, dengan semua menunya.

## Pencadangan (penting)
Semua data ada di satu file: database/database.sqlite. Salin file itu secara berkala ke flashdisk atau cloud.
Jika memakai MySQL, ubah DB_CONNECTION dan kawan-kawannya di file .env, lalu jalankan `php artisan migrate`.

## Dipasang di server/hosting
- Arahkan document root ke folder `public`.
- Di .env set APP_ENV=production, APP_DEBUG=false, APP_URL sesuai domain, lalu `php artisan key:generate` bila APP_KEY kosong.
- Pakai HTTPS karena ada halaman login.
