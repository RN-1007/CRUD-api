# ALASAN MENGGUNAKAN ARSITEKTUR MVC
Pada proyek ini, saya memilih untuk menggunakan **Arsitektur MVC=**. Struktur folder pada proyek ini dikelompokkan berdasarkan jenis file (seperti folder `controllers`, `services`, dan `models`), bukan dipisahkan berdasarkan nama fiturnya.

## Alasan Memilih Pattern Ini
**1. Lebih Familiar dan Mudah Dipahami**
Berdasarkan pengalaman menggunakan framework seperti Express.js atau Laravel, pola MVC ini terasa lebih mudah untuk dimengerti bagi saya. Jika ada pengembang (developer) lain yang akan membaca atau melanjutkan kode ini, proses pencarian file akan menjadi lebih cepat karena semua file Controller terkumpul di satu folder, begitu juga dengan file Service dan Model-nya.
mengingat

**2. Pembagian Tugas yang Jelas**
Dengan struktur ini, tugas dari masing-masing file menjadi tidak bercampur:
- **Controllers**: Hanya fokus untuk menerima permintaan (request) dari luar dan mengirimkan balasan (response). Pada bagian ini, tidak boleh ada proses logika bisnis yang rumit.
- **Services**: Bagian ini adalah tempat di mana seluruh logika utama aplikasi ditulis. Karena dipisahkan dari Controller, kode akan menjadi jauh lebih mudah saat kita ingin melakukan pengujian (unit testing).
- **Models**: Bagian ini khusus digunakan untuk menentukan struktur tabel di dalam database (menggunakan TypeORM).
- **Modules**: Berfungsi untuk mendaftarkan dan menghubungkan antara Controller dan Service agar aplikasi dapat berjalan dengan baik.

Kesimpulannya, alasan utama saya menggunakan pola ini adalah agar struktur kode tetap rapi, mudah dipelihara, dan nyaman dibaca oleh siapa saja dengan arsitektur MVC.
