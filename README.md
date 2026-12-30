# IT Helpdesk MPP Kota Tegal — Frontend Tahap 2

## File
- `index.html`: beranda tenant
- `lapor.html`: form pelaporan
- `cek-tiket.html`: cek nomor tiket
- `login.html`: login admin
- `admin.html`: dashboard dan update status
- `config.js`: URL backend Apps Script
- `assets/`: CSS dan JavaScript

## Deploy GitHub Pages
1. Buat repository GitHub, misalnya `it-helpdesk-mpp-tegal`.
2. Upload seluruh isi folder ini ke root repository.
3. Settings → Pages → Deploy from a branch → `main` / root.
4. Buka URL GitHub Pages.

## Backend
Frontend dikonfigurasi ke deployment Apps Script yang diberikan:
`https://script.google.com/macros/s/AKfycbzp_xWoE04huOBW8nOl4g3vZpD-kTxw5cqDZ2GBpZaiF8VzOU34IsHtDou6E-rxpi-i/exec`

## Penting: uji CORS
Frontend memakai JSONP untuk GET dan `fetch` POST bertipe `text/plain` untuk menghindari CORS preflight. Google Apps Script ContentService dapat melakukan redirect dan browser dapat menolak pembacaan respons lintas origin. Karena itu, uji dari URL GitHub Pages yang sebenarnya. Jika POST terblokir, perlu menambahkan perantara/proxy backend yang mendukung CORS atau memakai platform backend lain; jangan menaruh token Fonnte atau kredensial admin di frontend.

## Batasan yang perlu diselesaikan sebelum produksi
1. Upload foto masih belum terhubung. Form saat ini memvalidasi file maksimal 5 MB tetapi meminta pengguna mengirim tanpa foto.
2. Backend saat ini belum menyediakan endpoint admin untuk mengambil daftar petugas; penetapan petugas belum tersedia pada UI.
3. API login dan mutasi harus diuji dari origin GitHub Pages. Simpan token sesi hanya di sessionStorage, bukan localStorage.
4. Pengecekan tiket berdasarkan nomor tiket saja sesuai keputusan; nomor tiket bersifat informasi yang perlu dijaga agar tidak tersebar.
5. Pastikan `createInitialAdmin` sudah dijalankan dan akun admin awal dibuat sebelum login.
