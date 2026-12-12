# Prototype MyTelkomsel — Worksheet 12

Prototype interaktif sederhana untuk tugas Wireframe and Prototype. Dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

## Struktur folder

```text
MyTelkomsel_Worksheet12/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Cara menjalankan
1. Ekstrak folder ZIP.
2. Buka folder `MyTelkomsel_Worksheet12` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka langsung di browser.
4. Mulai dari halaman Beranda dan pilih paket untuk menguji alur.

## Lima layar yang dibuat
1. Beranda / pilih paket.
2. Detail paket.
3. Konfirmasi data pengguna tersimpan (dapat diedit).
4. Ringkasan dan metode pembayaran.
5. Konfirmasi pembelian berhasil.

## Interaksi
- Memilih kartu paket membuka detail paket.
- Tombol lanjutkan berpindah ke konfirmasi data.
- Data tersimpan ditampilkan otomatis dan dapat diedit.
- Validasi sederhana memeriksa nomor telepon dan nama.
- Konfirmasi data membuka ringkasan pembayaran.
- Tombol bayar menampilkan halaman berhasil (simulasi).
- Tombol kembali dan navigasi samping mengarahkan pengguna ke layar terkait.

## Batasan
Ini adalah prototype front-end untuk demonstrasi alur UX, bukan aplikasi resmi MyTelkomsel. Tidak ada koneksi ke API, akun, database, atau payment gateway. Data pengguna dan transaksi bersifat dummy; tombol bayar hanya mensimulasikan hasil transaksi.

## Hubungan dengan kebutuhan pengguna Worksheet 8
Fokus rancangan adalah mengurangi pengisian data berulang pada pembelian berikutnya. Data nama dan nomor telepon yang diasumsikan telah tersimpan ditampilkan kembali, pengguna dapat memeriksa atau mengubahnya, lalu melanjutkan pembayaran. Opsi menyimpan data juga disediakan. Asumsi penyimpanan data perlu ditulis sebagai rancangan solusi, bukan klaim bahwa sistem MyTelkomsel saat ini sudah memiliki perilaku tersebut.


## Revisi logika prototype
- Beranda sekarang merupakan dashboard tersendiri.
- Beli Paket membuka halaman pemilihan paket.
- Riwayat Transaksi membuka halaman riwayat terpisah dan tidak lagi melompat ke pembayaran.
- Riwayat menampilkan transaksi yang berhasil disimulasikan selama sesi browser.
- Saldo pulsa simulasi Rp25.000 diperiksa terhadap harga paket. Jika tidak cukup, pembayaran via pulsa dinonaktifkan dan pengguna mendapat pesan yang jelas.
- E-wallet dan transfer bank tetap menjadi opsi simulasi; tidak ada transaksi nyata.
