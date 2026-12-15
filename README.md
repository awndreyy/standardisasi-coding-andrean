# Personal Expense Tracker

Project latihan Standarisasi Coding Pertemuan 9-15.

## Menjalankan Project

```bash
npm ci
npm run lint
npm run format:check
npm test
npm run test:coverage
```

## Fitur

- Menambah pemasukan dan pengeluaran.
- Menghapus transaksi.
- Menghitung total pemasukan, pengeluaran, dan saldo.
- Mengelompokkan transaksi berdasarkan kategori.
- Validasi tipe, kategori, dan nominal.

## Standar

- Node.js dikunci melalui `.nvmrc`.
- Dependency dikunci melalui `package-lock.json`.
- Commit menggunakan Conventional Commits.
- Commit message divalidasi oleh commitlint dan Husky.
- CI menjalankan lint, format check, test, dan coverage.
