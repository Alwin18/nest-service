# NestJS + Prisma 7 (PostgreSQL) Boilerplate

Proyek ini dibangun menggunakan **NestJS** sebagai framework backend dan **Prisma 7** sebagai ORM untuk berinteraksi dengan database PostgreSQL lokal bernama `nest_service`.

---

## 🚀 Persyaratan Sistem

Sebelum memulai, pastikan kamu sudah menginstal:
* [Node.js](https://nodejs.org/) (Versi v18 atau terbaru)
* [PostgreSQL](https://www.postgresql.org/) (Sudah menyala di lokal dan database `nest_service` sudah dibuat)

---

## 🛠️ Langkah-Langkah Menjalankan Proyek

### 1. Install Dependencies
Instal semua modul Node.js yang dibutuhkan oleh proyek ini:
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Buat file .env di root proyek (jika belum ada), lalu masukkan detail koneksi database PostgreSQL kamu:
```bash
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/nest_service?schema=public"
```

### 3. Pull DB
```bash
npx prisma db pull
```

### 4. Generate
```bash
npx prisma generate
```

### 5. Running Server
```bash
npm run start:dev
```


## Prisma Studio
```bash
npx prisma studio
```

