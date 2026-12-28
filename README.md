
# Website PAYPA Kottabarat — Kelompok HIFA

Website Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta berbasis Django REST Framework dan React.

![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**Tugas 2 — Pemrograman Web berbasis Framework (TIF1336)**  
Program Studi Teknik Informatika  
Fakultas Komunikasi dan Informatika  
Universitas Muhammadiyah Surakarta  
2026

---

## Daftar Isi

- [Identitas Kelompok](#1-identitas-kelompok)
- [Deskripsi Project](#2-deskripsi-project)
- [Profil AUM](#3-profil-aum)
- [Live Demo](#4-live-demo)
- [Fitur Website](#5-fitur-website)
- [Technology Stack](#6-technology-stack)
- [Arsitektur Sistem](#7-arsitektur-sistem)
- [Struktur Repository](#8-struktur-repository)
- [Dokumentasi REST API](#9-dokumentasi-rest-api)
- [Sumber Data](#10-sumber-data)
- [Perizinan dan Privasi](#11-perizinan-dan-privasi)
- [Penggunaan Ulang Kode](#12-penggunaan-ulang-kode)
- [Kontribusi Anggota](#13-kontribusi-anggota)
- [Instalasi Lokal](#14-instalasi-lokal)
- [Menjalankan dengan Docker](#15-menjalankan-dengan-docker)
- [Environment Variables](#16-environment-variables)
- [Autentikasi dan Keamanan](#17-autentikasi-dan-keamanan)
- [Deployment](#18-deployment)
- [Domain dan DNS](#19-domain-dan-dns)
- [Testing dan CI/CD](#20-testing-dan-cicd)
- [Akun Demo](#21-akun-demo)
- [Disclaimer](#22-disclaimer)

---

## 1. Identitas Kelompok

**Nama Kelompok: HIFA**

| No. | Nama Mahasiswa | NIM | GitHub |
|---|---|---|---|
| 1 | Hilal Nurul Fahmi | L200240179 | [hilllz-nrl-fhmi](https://github.com/hilllz-nrl-fhmi) |
| 2 | [ISI NAMA LENGKAP FAIS] | [ISI NIM] | [Fais1707](https://github.com/Fais1707) |

## 2. Deskripsi Project

Website PAYPA Kottabarat merupakan aplikasi web yang dikembangkan untuk memperkenalkan Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta kepada masyarakat.

Website ini menyediakan informasi mengenai profil lembaga, sejarah, visi dan misi, pengurus, program pelayanan, berita, agenda kegiatan, serta kontak resmi panti asuhan.

Selain menyediakan informasi publik, website dilengkapi dengan dashboard pengurus untuk mengelola konten secara dinamis tanpa harus melakukan perubahan kode program.

Project ini menggunakan arsitektur frontend dan backend terpisah. Backend menyediakan REST API menggunakan Django REST Framework, sedangkan frontend menggunakan React dan Vite untuk menyajikan antarmuka pengguna.

## 3. Profil AUM

| Informasi | Keterangan |
|---|---|
| Nama lembaga | Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta |
| Nama singkat | PAYPA Kottabarat |
| Jenis | Amal Usaha Muhammadiyah (AUM) bidang sosial |
| Organisasi induk | Pimpinan Cabang ‘Aisyiyah Kottabarat, Surakarta |
| Wilayah | Manahan, Banjarsari, Kota Surakarta, Jawa Tengah |
| Alamat | Jl. Sam Ratulangi No. 38, Manahan, Banjarsari, Surakarta |
| Tahun berdiri | 1958 |

PAYPA Kottabarat bergerak dalam bidang pelayanan sosial, pendidikan, pembinaan keagamaan, pengembangan keterampilan, dan pendampingan anak asuh.

## 4. Live Demo

| Layanan | URL |
|---|---|
| Frontend | [paypa-kottabarat.faiyu.my.id](https://paypa-kottabarat.faiyu.my.id/) |
| Backend REST API | [ISI URL BACKEND]/api/ |
| Swagger UI | [ISI URL BACKEND]/api/docs/ |
| OpenAPI Schema | [ISI URL BACKEND]/api/schema/ |
| Django Admin | [ISI URL BACKEND]/admin/ |
| Login Pengurus | [Masuk](https://paypa-kottabarat.faiyu.my.id/masuk) |
| Dashboard Pengurus | [Dashboard](https://paypa-kottabarat.faiyu.my.id/kelola) |
| Video Demo | [ISI LINK VIDEO DEMO] |

## 5. Fitur Website

### 5.1 Halaman Publik

- Beranda dan informasi utama panti.
- Profil, sejarah, visi, dan misi lembaga.
- Informasi susunan pengurus.
- Informasi akreditasi lembaga.
- Statistik lembaga.
- Galeri dan foto sorotan.
- Daftar dan detail program pelayanan.
- Daftar dan detail berita.
- Pencarian, pengurutan, dan pagination berita.
- Agenda mendatang dan agenda yang telah terlaksana.
- Informasi kegiatan rutin.
- Informasi kontak resmi.
- Integrasi Google Maps dan WhatsApp.
- Formulir pengiriman pesan.
- Tampilan responsif untuk desktop dan perangkat mobile.
- Halaman 404.

### 5.2 Dashboard Pengurus

- Autentikasi pengguna staf.
- Ringkasan statistik website.
- Pengelolaan profil lembaga.
- Pengelolaan data pengurus.
- Pengelolaan berita dan status publikasi.
- Pengelolaan program pelayanan.
- Pengelolaan agenda.
- Pengelolaan kegiatan rutin.
- Pengelolaan foto sorotan.
- Pengelolaan tautan terkait.
- Pengelolaan pesan masuk.
- Penandaan pesan sudah dibaca.
- Unggah gambar.
- Logout.

### 5.3 Backend

- REST API berbasis JSON.
- Django Admin.
- Token Authentication.
- Validasi data melalui serializer.
- Pengaturan akses pengguna.
- Pagination dan pencarian berita.
- Filtering agenda.
- Dokumentasi API menggunakan Swagger UI.
- Konfigurasi CORS melalui environment variables.
- Management command untuk pengisian data awal.

## 6. Technology Stack

### Backend

| Teknologi | Fungsi |
|---|---|
| Python | Bahasa pemrograman backend |
| Django 6.x | Framework backend |
| Django REST Framework | Pengembangan REST API |
| uv | Manajemen dependensi Python |
| DRF Token Authentication | Autentikasi staf |
| drf-spectacular | Dokumentasi OpenAPI dan Swagger |
| django-cors-headers | Konfigurasi akses lintas origin |
| Gunicorn | Application server |
| WhiteNoise | Penyajian static files |

### Frontend

| Teknologi | Fungsi |
|---|---|
| React | Pengembangan antarmuka pengguna |
| Vite | Development server dan build tool |
| React Router | Routing halaman |
| JavaScript | Logika aplikasi frontend |
| CSS | Styling dan responsive design |
| npm | Manajemen dependensi frontend |
| Nginx | Penyajian frontend dalam Docker |

### Infrastructure

| Teknologi | Fungsi |
|---|---|
| SQLite | Database pengembangan lokal |
| PostgreSQL 17 | Database Docker |
| [ISI NEON/SUPABASE] | Database PostgreSQL produksi |
| [ISI OBJECT STORAGE] | Penyimpanan media |
| Docker | Containerization |
| Docker Compose | Orkestrasi container |
| GitHub | Version control dan kolaborasi |
| GitHub Actions | Otomatisasi workflow |
| DewaBiz | Registrar domain |

## 7. Arsitektur Sistem

```mermaid
flowchart TD
    U[Pengunjung Website]
    P[Pengurus PAYPA]

    U --> FE
    P --> FE

    FE["Frontend - React + Vite<br/>paypa-kottabarat.faiyu.my.id"]
    BE["Backend - Django REST Framework"]
    DB[("PostgreSQL Cloud")]
    OS[("Object Storage")]
    SW[Swagger UI]
    DA[Django Admin]

    FE <-->|HTTPS REST API JSON| BE
    BE <-->|Database Query| DB
    BE <-->|Upload dan Akses Media| OS
    BE --- SW
    BE --- DA
```

### Alur Kerja Sistem

1. Pengunjung atau pengurus mengakses website melalui browser.
2. Frontend mengirim HTTP request ke REST API.
3. Django REST Framework memproses permintaan dan melakukan validasi.
4. Backend membaca atau menyimpan data pada database PostgreSQL.
5. File media disimpan melalui layanan penyimpanan yang dikonfigurasi.
6. Backend mengembalikan respons JSON kepada frontend.
7. Frontend menampilkan data kepada pengguna.

## 8. Struktur Repository

Project menggunakan konsep monorepo dengan frontend dan backend dalam satu repository.

```text
web-prm-aum-kelompok-HIFA/
├── .github/
│   └── workflows/
├── backend/
│   ├── config/
│   ├── data/
│   │   └── konten.json
│   ├── portal/
│   ├── .dockerignore
│   ├── .env.example
│   ├── .python-version
│   ├── Dockerfile
│   ├── manage.py
│   ├── pyproject.toml
│   └── uv.lock
├── frontend/
│   ├── public/
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── GaleriPAY.jsx
│   ├── main.jsx
│   ├── index.html
│   ├── style.css
│   ├── admin.css
│   ├── footer.css
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── vercel.json
├── compose.yaml
├── .gitignore
└── README.md
```

## 9. Dokumentasi REST API

### 9.1 Endpoint Publik

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/profil/` | Informasi profil lembaga |
| GET | `/api/pengurus/` | Daftar pengurus |
| GET | `/api/layanan/` | Daftar program pelayanan |
| GET | `/api/layanan/<slug>/` | Detail program |
| GET | `/api/berita/` | Daftar berita terbit |
| GET | `/api/berita/<slug>/` | Detail berita |
| GET | `/api/agenda/?waktu=akan-datang` | Agenda mendatang |
| GET | `/api/agenda/?waktu=selesai` | Agenda terlaksana |
| GET | `/api/rutin/` | Daftar kegiatan rutin |
| GET | `/api/tautan/` | Tautan terkait |
| POST | `/api/pesan/` | Pengiriman pesan kontak |

### 9.2 Endpoint Autentikasi dan Pengelolaan

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/auth/token/` | Login dan mendapatkan token |
| POST | `/api/auth/logout/` | Logout dan pencabutan token |
| GET | `/api/kelola/berita/` | Daftar seluruh berita |
| POST | `/api/kelola/berita/` | Menambahkan berita |
| PATCH | `/api/kelola/berita/<id>/` | Mengubah berita |
| DELETE | `/api/kelola/berita/<id>/` | Menghapus berita |
| GET | `/api/kelola/pesan/` | Daftar pesan masuk |
| PATCH | `/api/kelola/pesan/<id>/` | Menandai pesan sudah dibaca |

Endpoint pengelolaan lainnya dapat dilihat melalui Swagger UI.

### 9.3 Dokumentasi API

| Endpoint | Keterangan |
|---|---|
| `/api/schema/` | OpenAPI Schema |
| `/api/docs/` | Swagger UI |

## 10. Sumber Data

Data website bersumber dari informasi lembaga dan sumber berita yang relevan.

| No. | Data | Sumber | Tanggal Pengambilan |
|---|---|---|---|
| 1 | Profil lembaga | Profil Singkat PAYPA 2026 | [ISI TANGGAL] |
| 2 | Sejarah lembaga | Profil Singkat PAYPA 2026 | [ISI TANGGAL] |
| 3 | Visi dan misi | [ISI SUMBER] | [ISI TANGGAL] |
| 4 | Susunan pengurus | [ISI SUMBER] | [ISI TANGGAL] |
| 5 | Program pelayanan | [ISI SUMBER] | [ISI TANGGAL] |
| 6 | Berita peresmian gedung | Suara ‘Aisyiyah, terbit 30 Maret 2026 | [ISI TANGGAL AKSES] |
| 7 | Berita kegiatan lainnya | [ISI SUMBER] | [ISI TANGGAL] |
| 8 | Foto lembaga dan kegiatan | [ISI SUMBER] | [ISI TANGGAL] |
| 9 | Akreditasi | [ISI SUMBER DOKUMEN] | [ISI TANGGAL] |
| 10 | Logo PAYPA | [ISI SUMBER LOGO] | [ISI TANGGAL] |
| 11 | Kontak dan alamat | [ISI SUMBER] | [ISI TANGGAL] |

Data awal project tersimpan dalam file `backend/data/konten.json` beserta aset pendukungnya.

## 11. Perizinan dan Privasi

### Informasi Perizinan

| Informasi | Keterangan |
|---|---|
| Nama pengurus pemberi izin | [ISI NAMA] |
| Jabatan | [ISI JABATAN] |
| Tanggal pengambilan data | [ISI TANGGAL] |
| Metode pengambilan data | [WAWANCARA/OBSERVASI/DOKUMENTASI] |
| Izin penggunaan data dan foto | [ISI STATUS IZIN] |

### Perlindungan Data Pribadi

Pengembangan website memperhatikan perlindungan data pribadi dengan ketentuan berikut:

- Tidak mempublikasikan identitas pribadi anak asuh.
- Tidak menampilkan foto anak yang dapat dikenali tanpa izin tertulis.
- Tidak menampilkan informasi pribadi pengurus tanpa izin.
- Menggunakan kontak resmi lembaga.
- Membatasi akses pengelolaan website kepada pengguna staf.
- Tidak mengunggah dokumen izin yang memuat tanda tangan atau informasi pribadi ke repository publik.

## 12. Penggunaan Ulang Kode

[ISI KETERANGAN APAKAH MENGGUNAKAN KODE TUGAS 1 ATAU TIDAK]

Apabila terdapat penggunaan ulang kode dari Tugas 1, dokumentasinya dicantumkan pada tabel berikut.

| Komponen | Sumber Repository | Keterangan |
|---|---|---|
| [ISI KOMPONEN] | [ISI URL REPOSITORY] | [ISI KETERANGAN] |

Repository acuan ketentuan Tugas 2:

https://github.com/tif1336/2026-tugas2-membangun-website-prm-aum-dengan-drf

## 13. Kontribusi Anggota

| No. | Komponen Pekerjaan | Hilal Nurul Fahmi | Fais |
|---|---|---|---|
| 1 | Analisis kebutuhan | [ISI] | [ISI] |
| 2 | Pengumpulan data | [ISI] | [ISI] |
| 3 | Perancangan database | [ISI] | [ISI] |
| 4 | Pengembangan backend | [ISI] | [ISI] |
| 5 | Pengembangan frontend | [ISI] | [ISI] |
| 6 | Desain antarmuka | [ISI] | [ISI] |
| 7 | Integrasi REST API | [ISI] | [ISI] |
| 8 | Konfigurasi Docker | [ISI] | [ISI] |
| 9 | Deployment | [ISI] | [ISI] |
| 10 | Konfigurasi domain dan DNS | [ISI] | [ISI] |
| 11 | Testing dan debugging | [ISI] | [ISI] |
| 12 | Dokumentasi project | [ISI] | [ISI] |

Riwayat pengerjaan dapat dilihat melalui [GitHub Commit History](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/commits/master/).

## 14. Instalasi Lokal

### Prasyarat

Pastikan perangkat telah memiliki:

- Python sesuai versi pada `backend/.python-version`
- uv
- Node.js versi LTS
- npm
- Git

### 14.1 Clone Repository

```bash
git clone https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA.git

cd web-prm-aum-kelompok-HIFA
```

### 14.2 Menjalankan Backend

Masuk ke direktori backend.

```bash
cd backend
```

Instal dependensi.

```bash
uv sync
```

Salin file konfigurasi environment. Untuk Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Sesuaikan konfigurasi `.env` untuk pengembangan lokal.

Jalankan migrasi database.

```bash
uv run python manage.py migrate
```

Isi data awal pada database kosong.

```bash
uv run python manage.py seed_data
```

Buat akun administrator.

```bash
uv run python manage.py createsuperuser
```

Jalankan backend.

```bash
uv run python manage.py runserver
```

Backend dapat diakses melalui:

- API: http://localhost:8000/api/
- Swagger UI: http://localhost:8000/api/docs/
- Django Admin: http://localhost:8000/admin/

### 14.3 Menjalankan Frontend

Buka terminal baru dari direktori utama project.

```bash
cd frontend
npm ci
```

Salin konfigurasi environment.

```powershell
Copy-Item .env.example .env
```

Pastikan konfigurasi API mengarah ke backend lokal.

```env
VITE_API_URL=http://localhost:8000/api/
```

Jalankan frontend.

```bash
npm run dev -- --port 3000
```

Frontend dapat diakses melalui:

http://localhost:3000/

Pastikan origin frontend lokal diizinkan dalam konfigurasi CORS backend.

## 15. Menjalankan dengan Docker

Pastikan Docker Desktop dan Docker Compose sudah terinstal.

Dari direktori utama repository, jalankan:

```bash
docker compose up --build
```

Service yang digunakan:

| Service | Teknologi | Fungsi |
|---|---|---|
| db | PostgreSQL 17 | Database |
| api | Django dan Gunicorn | Backend REST API |
| web | React dan Nginx | Frontend |

### Mengisi Data Awal

```bash
docker compose exec api uv run python manage.py seed_data
```

### Membuat Superuser

```bash
docker compose exec api uv run python manage.py createsuperuser
```

### Memeriksa Container

```bash
docker compose ps
```

### Mengakses Aplikasi

| Layanan | URL |
|---|---|
| Frontend | http://localhost:3000/ |
| Backend | http://localhost:8000/api/ |
| Swagger UI | http://localhost:8000/api/docs/ |
| Django Admin | http://localhost:8000/admin/ |

### Menghentikan Container

```bash
docker compose down
```

Database dan media lokal menggunakan named volume agar data tetap tersimpan setelah container dihentikan.

Konfigurasi Docker Compose ditujukan untuk pengembangan dan pengujian lokal, bukan deployment produksi.

## 16. Environment Variables

### Backend

Konfigurasi tersedia pada `backend/.env.example`.

| Variabel | Keterangan |
|---|---|
| `SECRET_KEY` | Kunci rahasia Django |
| `DEBUG` | Mode pengembangan atau produksi |
| `ALLOWED_HOSTS` | Hostname backend yang diizinkan |
| `CSRF_TRUSTED_ORIGINS` | Origin tepercaya untuk CSRF |
| `CORS_ALLOWED_ORIGINS` | Origin frontend yang diizinkan |
| `DATABASE_URL` | Koneksi database PostgreSQL |
| `AWS_ACCESS_KEY_ID` | Access key object storage |
| `AWS_SECRET_ACCESS_KEY` | Secret key object storage |
| `AWS_STORAGE_BUCKET_NAME` | Nama bucket penyimpanan |
| `AWS_S3_ENDPOINT_URL` | Endpoint object storage |
| `AWS_S3_REGION_NAME` | Region object storage |
| `AWS_S3_CUSTOM_DOMAIN` | Domain akses media |
| `PORT` | Port application server |

### Frontend

Konfigurasi tersedia pada `frontend/.env.example`.

| Variabel | Keterangan |
|---|---|
| `VITE_API_URL` | Base URL REST API backend |

Seluruh credential dan konfigurasi rahasia disimpan melalui environment variables. File `.env` tidak boleh diunggah ke repository GitHub.

## 17. Autentikasi dan Keamanan

Website menggunakan Token Authentication bawaan Django REST Framework.

### Mekanisme Autentikasi

1. Pengurus memasukkan username dan password melalui halaman `/masuk`.
2. Frontend mengirim permintaan login ke `/api/auth/token/`.
3. Backend mengembalikan token apabila autentikasi berhasil.
4. Token disimpan pada `sessionStorage` browser.
5. Permintaan ke endpoint pengelolaan menyertakan header autentikasi.

```http
Authorization: Token <token>
```

### Penyimpanan Token

Token disimpan di `sessionStorage` agar tidak tersimpan secara permanen seperti pada `localStorage`.

Token tetap tersedia ketika halaman dimuat ulang selama sesi tab masih aktif.

### Risiko Keamanan

Penyimpanan token pada `sessionStorage` tetap memiliki risiko terhadap serangan Cross-Site Scripting (XSS), karena token dapat diakses melalui JavaScript pada origin yang sama.

Oleh karena itu, aplikasi perlu menjaga validasi input, keamanan dependensi, dan menghindari eksekusi script yang tidak tepercaya.

### Token Tidak Valid dan Logout

Token Authentication bawaan DRF tidak menggunakan mekanisme kedaluwarsa otomatis seperti JWT.

Apabila token tidak valid atau akses endpoint pengelolaan ditolak dengan status HTTP 401 atau 403, frontend menghapus token dari `sessionStorage` dan mengarahkan pengguna ke halaman login.

Saat logout, frontend mengirim permintaan pencabutan token ke backend dan menghapus token dari browser.

## 18. Deployment

### Platform yang Digunakan

| Komponen | Platform | Alasan Pemilihan |
|---|---|---|
| Frontend | [ISI PLATFORM] | Mendukung deployment aplikasi React dan integrasi GitHub |
| Backend | [ISI PLATFORM] | Mendukung deployment REST API Django |
| Database | [ISI NEON/SUPABASE] | Menyediakan PostgreSQL terkelola |
| Object Storage | [ISI PLATFORM] | Penyimpanan media secara persisten |
| Domain | DewaBiz | Registrar domain pribadi untuk kebutuhan project |

Deployment menggunakan struktur monorepo dengan direktori frontend dan backend yang dikonfigurasi secara terpisah.

## 19. Domain dan DNS

### Informasi Domain

| Informasi | Keterangan |
|---|---|
| Registrar | DewaBiz |
| Domain utama | faiyu.my.id |
| Subdomain frontend | paypa-kottabarat.faiyu.my.id |
| Protokol | HTTPS |
| URL | https://paypa-kottabarat.faiyu.my.id/ |

Domain pribadi digunakan untuk memenuhi ketentuan deployment website pada Tugas 2.

### Konfigurasi DNS Record

| Type | Name / Host | Value / Target | TTL |
|---|---|---|---|
| [ISI TYPE] | paypa-kottabarat | [ISI TARGET DNS] | [ISI TTL] |

DNS record mengarahkan subdomain menuju platform hosting frontend.

## 20. Testing dan CI/CD

### Backend Testing

Pengujian backend dapat dijalankan menggunakan perintah:

```bash
cd backend
uv run python manage.py test
```

Pengujian mencakup fungsionalitas REST API, validasi data, autentikasi, dan hak akses sesuai test yang tersedia.

### Frontend Build

```bash
cd frontend
npm ci
npm run build
```

### GitHub Actions

Konfigurasi otomatisasi workflow tersedia pada direktori:

```text
.github/workflows/
```

Status workflow dapat dilihat melalui halaman:

[GitHub Actions — HIFA](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/actions)

### Hasil Pengujian

| Pengujian | Status |
|---|---|
| Backend API | [ISI STATUS] |
| Autentikasi staf | [ISI STATUS] |
| Frontend build | [ISI STATUS] |
| Docker Compose | [ISI STATUS] |
| GitHub Actions | [ISI STATUS] |
| Deployment produksi | [ISI STATUS] |
| HTTPS dan custom domain | [ISI STATUS] |

## 21. Akun Demo

Akun demo staf untuk keperluan penilaian disampaikan secara terpisah kepada dosen melalui media pengumpulan yang ditentukan.

Username, password, API keys, dan credential lainnya tidak dicantumkan pada repository publik untuk menjaga keamanan sistem.

## 22. Disclaimer

Website ini dikembangkan sebagai bagian dari Tugas 2 mata kuliah Pemrograman Web berbasis Framework (TIF1336), Program Studi Teknik Informatika, Universitas Muhammadiyah Surakarta.

Website ini merupakan project akademik dan bukan website resmi Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta.

Informasi, logo, dan dokumentasi lembaga tetap menjadi hak pemilik masing-masing.

### Referensi

- [Django](https://www.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Docker](https://docs.docker.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Repository Ketentuan Tugas 2](https://github.com/tif1336/2026-tugas2-membangun-website-prm-aum-dengan-drf)

---

**Developed by HIFA**

Teknik Informatika — Universitas Muhammadiyah Surakarta © 2026
