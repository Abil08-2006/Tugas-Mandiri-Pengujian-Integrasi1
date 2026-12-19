
# Shopping Cart - Unit Testing

## Deskripsi
Proyek ini merupakan tugas mandiri pengujian dan integrasi kode menggunakan JavaScript. Program Shopping Cart digunakan untuk mengelola barang dalam keranjang belanja.

## Teknologi
- JavaScript
- Node.js 20
- Jest
- ESLint
- Prettier
- GitHub Actions

## Fitur
- Menambahkan barang
- Menghapus barang
- Menghitung subtotal
- Menghitung total belanja
- Menerapkan diskon
- Menghitung pajak
- Menghitung jumlah barang
- Mengosongkan keranjang

## Pengujian
Proyek ini memiliki 16 test case menggunakan metode AAA:
- Arrange
- Act
- Assert

## Perintah Pengujian
```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## Continuous Integration
GitHub Actions digunakan untuk menjalankan pengujian otomatis, ESLint, dan pemeriksaan format Prettier setiap kali terdapat push atau pull request ke branch main.

## Struktur Folder
```text
tugas-mandiri-shopping-cart/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   └── ShoppingCart.js
├── tests/
│   └── ShoppingCart.test.js
├── .eslintrc.json
├── .prettierrc.json
├── package.json
└── README.md
```
