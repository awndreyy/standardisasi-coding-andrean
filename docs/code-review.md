# Code Review

## Temuan

| No  | Severity | Temuan                                | Rekomendasi                                     |
| --- | -------- | ------------------------------------- | ----------------------------------------------- |
| 1   | Minor    | Validasi input berada pada satu class | Pisahkan validator jika domain bertambah        |
| 2   | Minor    | Penyimpanan masih in-memory           | Gunakan repository/database pada tahap produksi |
| 3   | Major    | Belum ada API layer                   | Tambahkan controller dan validation schema      |

## Kesimpulan

Untuk ukuran latihan, struktur sudah mudah diuji. Pengembangan berikutnya perlu memisahkan domain, storage, dan interface agar perubahan tidak terkonsentrasi pada satu class.
