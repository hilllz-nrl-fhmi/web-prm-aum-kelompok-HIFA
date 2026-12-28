
# Website PAYPA Kottabarat | HIFA

Website Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta.

![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker)

**Tugas 2 — Pemrograman Web berbasis Framework (TIF1336)**  
Teknik Informatika — Universitas Muhammadiyah Surakarta  
2026

## 1. Anggota Kelompok

| Nama | NIM | GitHub |
|---|---|---|
| Hilal Nurul Fahmi | L200240179 | [hilllz-nrl-fhmi](https://github.com/hilllz-nrl-fhmi) |
| Fais Bayu Saputra | L200240171 | [Fais1707](https://github.com/Fais1707) |

## 2. Profil AUM

| Informasi | Keterangan |
|---|---|
| Nama | Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta |
| Jenis | AUM Sosial |
| Organisasi induk | Pimpinan Cabang ‘Aisyiyah Kottabarat |
| Wilayah | Manahan, Banjarsari, Surakarta, Jawa Tengah |
| Tahun berdiri | 1958 |

Website ini dikembangkan sebagai media informasi digital PAYPA Kottabarat yang menyediakan profil lembaga, program pelayanan, berita, agenda, kontak, serta dashboard pengurus untuk mengelola konten secara mandiri.

## 3. Live Demo

| Layanan | URL |
|---|---|
| Website | [paypa-kottabarat.faiyu.my.id](https://paypa-kottabarat.faiyu.my.id/) |
| REST API | [URL Backend]/api/ |
| Swagger UI | [URL Backend]/api/docs/ |
| Dashboard Pengurus | [Dashboard](https://paypa-kottabarat.faiyu.my.id/kelola) |
| Video Demo | [Link video] |

## 4. Sumber Data dan Perizinan

| Data | Sumber | Tanggal Pengambilan |
|---|---|---|
| Profil dan sejarah | Profil Singkat PAYPA 2026 | [Tanggal] |
| Visi dan misi | [Sumber] | [Tanggal] |
| Susunan pengurus | [Sumber] | [Tanggal] |
| Program dan kegiatan | [Sumber] | [Tanggal] |
| Berita | Suara ‘Aisyiyah dan [sumber lainnya] | [Tanggal] |
| Foto dan logo | [Sumber] | [Tanggal] |
| Akreditasi | [Sumber dokumen] | [Tanggal] |

**Pengurus pemberi izin:** [Nama dan jabatan]

Publikasi data dan dokumentasi memperhatikan privasi pengurus serta anak asuh. Dokumen izin disampaikan secara terpisah dan tidak diunggah ke repository publik.

## 5. Kontribusi Anggota

| Komponen | Hilal | Fais |
|---|---|---|
| Pengumpulan data | [Kontribusi] | [Kontribusi] |
| Backend dan database | [Kontribusi] | [Kontribusi] |
| Frontend dan UI/UX | [Kontribusi] | [Kontribusi] |
| Docker dan deployment | [Kontribusi] | [Kontribusi] |
| Testing dan dokumentasi | [Kontribusi] | [Kontribusi] |

Riwayat kontribusi: [GitHub Commits](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/commits/master/).

### Penggunaan Ulang Kode Tugas 1

[Isi bagian kode yang digunakan kembali dan URL repository asal. Apabila tidak ada, tulis bahwa tidak menggunakan ulang kode Tugas 1.]

## 6. Technology Stack dan Arsitektur

| Komponen | Teknologi |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Django, Django REST Framework |
| Autentikasi | DRF Token Authentication |
| Database lokal | SQLite |
| Database Docker | PostgreSQL 17 |
| Database produksi | [Neon/Supabase] |
| Object Storage | [Platform storage] |
| Container | Docker Compose |
| CI/CD | GitHub Actions |
| Domain | DewaBiz |

```mermaid
flowchart TD
    A[Browser Pengunjung dan Pengurus]
    B["Frontend - React + Vite<br/>paypa-kottabarat.faiyu.my.id<br/>[Platform hosting]"]
    C["Backend - Django REST Framework<br/>[Domain API]<br/>[Platform hosting]"]
    D[("PostgreSQL<br/>[Neon/Supabase]")]
    E[("Object Storage<br/>[Platform storage]")]

    A <-->|HTTPS| B
    B <-->|REST API - JSON| C
    C <--> D
    C <--> E
```

## 7. Struktur Repository dan Menjalankan Project Secara Lokal

Project menggunakan arsitektur monorepo dengan frontend dan backend yang terpisah dalam satu repository.

```text
web-prm-aum-kelompok-HIFA/
├── .github/
│   └── workflows/          # Konfigurasi CI/CD
├── backend/
│   ├── config/             # Konfigurasi Django
│   ├── portal/             # Aplikasi dan REST API
│   ├── data/               # Data awal dan aset pendukung
│   ├── .env.example        # Template environment backend
│   ├── .dockerignore
│   ├── .python-version
│   ├── Dockerfile
│   ├── manage.py
│   ├── pyproject.toml      # Dependensi Python
│   └── uv.lock
├── frontend/
│   ├── public/             # Aset statis
│   ├── main.jsx            # Komponen utama React
│   ├── GaleriPAY.jsx       # Komponen galeri
│   ├── style.css           # Styling website
│   ├── index.html
│   ├── .env.example        # Template environment frontend
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── vercel.json
├── compose.yaml            # Konfigurasi Docker Compose
├── .gitignore
└── README.md
```

### Clone Repository

```bash
git clone https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA.git
cd web-prm-aum-kelompok-HIFA
```

### Backend

```powershell
cd backend
uv sync
Copy-Item .env.example .env
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver
```

Backend: http://localhost:8000/api/

Swagger: http://localhost:8000/api/docs/

### Frontend

Buka terminal baru pada direktori utama project.

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev -- --port 3000
```

Pastikan `VITE_API_URL` pada file `.env` mengarah ke `http://localhost:8000/api/` dan origin frontend lokal diizinkan pada konfigurasi CORS backend.

Frontend: http://localhost:3000/

### Docker Compose

```bash
docker compose up --build
```

Pengisian data awal dan pembuatan superuser:

```bash
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

Menghentikan container:

```bash
docker compose down
```

## 8. Environment Variables dan Autentikasi

### Backend

Konfigurasi tersedia pada `backend/.env.example`.

| Variabel | Keterangan |
|---|---|
| `SECRET_KEY` | Kunci rahasia Django |
| `DEBUG` | Mode aplikasi |
| `ALLOWED_HOSTS` | Host backend |
| `CSRF_TRUSTED_ORIGINS` | Origin tepercaya |
| `CORS_ALLOWED_ORIGINS` | Origin frontend yang diizinkan |
| `DATABASE_URL` | Koneksi database |
| `AWS_ACCESS_KEY_ID` | Access key storage |
| `AWS_SECRET_ACCESS_KEY` | Secret key storage |
| `AWS_STORAGE_BUCKET_NAME` | Nama bucket |
| `AWS_S3_ENDPOINT_URL` | Endpoint storage |
| `AWS_S3_REGION_NAME` | Region storage |
| `AWS_S3_CUSTOM_DOMAIN` | Domain media |
| `PORT` | Port backend |

### Frontend

Konfigurasi tersedia pada `frontend/.env.example`.

| Variabel | Keterangan |
|---|---|
| `VITE_API_URL` | Base URL REST API |

### Autentikasi

Aplikasi menggunakan DRF Token Authentication. Token disimpan pada `sessionStorage` dan dikirim melalui header `Authorization: Token <token>`.

Penyimpanan token pada `sessionStorage` memiliki risiko XSS karena token dapat diakses oleh JavaScript pada origin yang sama.

Token DRF tidak memiliki masa kedaluwarsa otomatis secara bawaan. Ketika token tidak valid atau akses pengelolaan ditolak dengan HTTP 401/403, token dihapus dari browser dan pengguna diarahkan kembali ke halaman login.

Seluruh credential disimpan melalui environment variables dan tidak diunggah ke GitHub.

## 9. Deployment dan Domain

### Platform Deployment

| Komponen | Platform | Alasan |
|---|---|---|
| Frontend | [Platform] | Mendukung React dan integrasi GitHub |
| Backend | [Platform] | Mendukung deployment Django REST API |
| Database | [Platform] | PostgreSQL terkelola |
| Object Storage | [Platform] | Penyimpanan media persisten |

### Informasi Domain

- **Registrar:** DewaBiz
- **Domain:** faiyu.my.id
- **Subdomain:** paypa-kottabarat.faiyu.my.id
- **Protokol:** HTTPS

### DNS Record

| Type | Host | Target | TTL |
|---|---|---|---|
| [Type] | paypa-kottabarat | [Target DNS] | [TTL] |

## 10. Testing dan CI/CD

Pengujian backend:

```bash
cd backend
uv run python manage.py test
```

Pengujian build frontend:

```bash
cd frontend
npm run build
```

Otomatisasi workflow tersedia pada `.github/workflows/`.

Status workflow: [GitHub Actions](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/actions).

## 11. Akun Demo dan Disclaimer

Akun demo staf untuk penilaian diberikan secara terpisah kepada dosen. Credential tidak dicantumkan pada repository publik.

Website ini dibuat untuk memenuhi Tugas 2 mata kuliah Pemrograman Web berbasis Framework dan bukan website resmi PAYPA Kottabarat.

---

**Developed by HIFA**