# Website PAYPA Kottabarat — Tugas 2 Pemrograman Web berbasis Framework

## Identitas Kelompok

**Mata kuliah:** Pemrograman Web berbasis Framework (TIF1336)

**Kelompok:** HIFA

**PRM/AUM yang dipilih:** Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta

| Anggota | NIM |
|---|---|
| Hilal Nurul Fahmi | L200240179 |
| Fais Bayu Saputra | L200240171 |

**Teknologi yang digunakan:**
- Backend: Django dan Django REST Framework dengan uv sebagai pengelola dependensi.
- Frontend: Vite, React, React Router, dan CSS.
- Database: SQLite untuk pengembangan lokal dan PostgreSQL untuk produksi.
- Penyimpanan gambar: Neon Object Storage.
- Container: Docker Compose.
- Otomatisasi: GitHub Actions.

## Implementasi PAYPA Kottabarat

Objek yang kami pilih adalah **Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta (PAYPA Kottabarat)**, salah satu Amal Usaha Muhammadiyah di bidang sosial yang berada di bawah Pimpinan Cabang ‘Aisyiyah Kottabarat Surakarta. Panti ini beralamat di Jl. Sam Ratulangi No. 38, Manahan, Kecamatan Banjarsari, Kota Surakarta, Jawa Tengah.

PAYPA Kottabarat telah menjalankan kegiatan pengasuhan sejak Oktober 1958. Kegiatan yang diselenggarakan meliputi bimbingan belajar, pembinaan keagamaan, pelatihan keterampilan dan kewirausahaan, kesenian, olahraga, serta kunjungan edukatif.

Melalui website ini, masyarakat dapat melihat profil dan sejarah panti, susunan pengurus, akreditasi, program pelayanan, dokumentasi kegiatan, berita, dan agenda. Masyarakat juga dapat mengirimkan pesan melalui halaman kontak.

Pengurus dapat memperbarui informasi tersebut melalui [dashboard pengurus](https://paypa-kottabarat.faiyu.my.id/kelola) setelah melakukan login.

### Sumber data dan perizinan

| Data dan aset | Sumber | Tanggal akses atau terima |
|---|---|---|
| Profil dan sejarah panti | Dokumen Profil Singkat PAYPA 2026 | 11-12-2026 |
| Visi dan misi | Dokumen Profil Singkat PAYPA 2026 | 11-12-2026 |
| Susunan pengurus periode 2024–2027 | Dokumen Profil Singkat PAYPA 2026 | 11-12-2026 |
| Program pelayanan dan kegiatan rutin | Dokumen PAYPA | 11-12-2026l |
| Berita peresmian gedung baru PAYPA | Suara ‘Aisyiyah, 30 Maret 2026 | 11-12-2026 |
| Berita dan dokumentasi kegiatan | Dokumen PAYPA 2026 | 11-12-2026l |
| Foto gedung |Foto langsung lokasi | 11-12-2026 |
|logo PAYPA | Google Maps/dokumenPAYPA | 11-12-2026 |
| Sertifikat akreditasi | Kementerian Sosial RI No. 1233.SA-LKS.B/2025 | 11-12-2026 |
| Alamat dan kontak sekretariat | Langsung dari pengurus Panti | 11-12-2026 |

Izin penggunaan data dan dokumentasi diberikan oleh **Bapak Yudi dan Administrasi Tata Usaha dan Logistik**.

Data awal website disimpan pada direktori [`backend/data/`](backend/data/) dan dapat dimasukkan ke database menggunakan perintah `seed_data`.

Bukti perizinan dan akun demo staf untuk penilaian dikumpulkan secara terpisah melalui Google Classroom. Informasi pribadi anak asuh tidak dicantumkan dalam dokumentasi proyek.


### Kontribusi anggota

| Anggota | Kontribusi |
|---|---|
| Hilal Nurul Fahmi | Konfigurasi Backend |
| Fais Bayu Saputra | Konfigurasi Frontend |

Riwayat pengerjaan dapat dilihat melalui [commit repository HIFA](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/commits/master/).

### Arsitektur dan URL produksi

```mermaid
flowchart LR
    Browser --> FE["React dan Vite<br/>[Platform frontend]<br/>paypa-kottabarat.faiyu.my.id"]
    FE --> API["Django REST Framework<br/>[Platform backend]<br/>[Domain API]"]
    API --> DB["PostgreSQL<br/>[Platform database]"]
    API --> Media["Neon Object Storage<br/>paypa-media"]
    Browser -->|Akses gambar| Media
```

| Komponen | URL atau layanan | Alasan penggunaan |
|---|---|---|
| Frontend | PAYPA Kottabarat https://paypa-kottabarat.faiyu.my.id/ di Vercel | Memudahkan deployment hasil build Vite, integrasi dengan GitHub, dan penggunaan domain pribadi. |
| Backend | Django REST API https://paypa-kottabarat-api.vercel.app/api/  di Vercel | Frontend dan backend dapat dikelola dalam satu platform dengan konfigurasi deployment terpisah. |
| Dokumentasi API | Swagger UI  https://paypa-kottabarat-api.vercel.app/api/docs/ dan OpenAPI Schema https://paypa-kottabarat-api.vercel.app/api/schema/ | Memudahkan pemeriksaan dan pengujian endpoint REST API menggunakan drf-spectacular. |
| Database | PostgreSQL | Menyimpan data profil, pengurus, program, berita, agenda, dan pesan masuk. |
| Penyimpanan media | Neon Object Storage dengan bucket `paypa-media` | Menyimpan gambar secara terpisah dari aplikasi sehingga tidak hilang ketika dilakukan deployment ulang. |

Frontend dan backend menggunakan dua project Vercel dalam satu repository GitHub. Direktori `frontend/` digunakan untuk aplikasi React, sedangkan direktori `backend/` digunakan untuk Django REST Framework


### Domain dan DNS

Kami menggunakan domain pribadi `faiyu.my.id` yang didaftarkan melalui **DewaBiz**. Website PAYPA Kottabarat ditempatkan pada subdomain `paypa-kottabarat.faiyu.my.id` dan dapat diakses melalui HTTPS.

| Nama DNS | Jenis | Target | TTL |
|---|---|---|---|
| `paypa-kottabarat.faiyu.my.id` | CNAME | 9781fc4a49f78200.vercel-dns-017.com. | 3600 detik |

### Struktur repository

Frontend dan backend berada dalam satu repository dengan struktur utama sebagai berikut.

```text
web-prm-aum-kelompok-HIFA/
├── .github/
│   └── workflows/          # GitHub Actions
├── backend/
│   ├── config/             # Konfigurasi Django
│   ├── portal/             # Model, admin, dan REST API
│   ├── data/               # Data awal dan gambar
│   ├── .env.example
│   ├── Dockerfile
│   ├── manage.py
│   ├── pyproject.toml
│   └── uv.lock
├── frontend/
│   ├── public/             # Aset statis
│   ├── main.jsx            # Halaman publik dan dashboard
│   ├── GaleriPAY.jsx       # Galeri foto
│   ├── style.css
│   ├── index.html
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── vercel.json
├── compose.yaml
├── .gitignore
└── README.md
```

### Menjalankan dengan Docker Compose

Pastikan Docker Desktop sudah berjalan. Clone repository dan jalankan perintah berikut dari direktori utama proyek.

```bash
git clone https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA.git
cd web-prm-aum-kelompok-HIFA
docker compose up --build
```

Docker Compose menjalankan tiga service, yaitu `db` untuk PostgreSQL 17, `api` untuk Django, dan `web` untuk frontend yang disajikan melalui Nginx.

Pada terminal lain, jalankan perintah berikut untuk mengisi data awal dan membuat akun administrator.

```bash
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

| Layanan | Alamat |
|---|---|
| Frontend | http://localhost:3000/ |
| REST API | http://localhost:8000/api/ |
| Swagger UI | http://localhost:8000/api/docs/ |
| Django Admin | http://localhost:8000/admin/ |
| Login pengurus | http://localhost:3000/masuk |

Database dan gambar unggahan menggunakan volume `database` dan `media` sehingga data tetap tersimpan ketika container dihentikan.

Untuk menghentikan container, jalankan:

```bash
docker compose down
```

### Menjalankan di laptop tanpa Docker

Diperlukan Python, uv, Node.js, dan npm. Perintah berikut menggunakan PowerShell.

**Backend**

```powershell
cd backend
uv sync
Copy-Item .env.example .env
```

Sesuaikan konfigurasi `.env` dan kosongkan `DATABASE_URL` untuk menggunakan SQLite.

```powershell
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver
```

**Frontend**

Buka terminal baru dari direktori utama repository.

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
```

Pastikan nilai `VITE_API_URL` pada `frontend/.env` mengarah ke backend lokal.

```env
VITE_API_URL=http://localhost:8000/api/
```

Jalankan frontend:

```powershell
npm run dev -- --port 3000
```

Website dapat diakses melalui http://localhost:3000/. Pastikan alamat tersebut sudah diizinkan pada `CORS_ALLOWED_ORIGINS` di backend.

### Environment variables

Contoh konfigurasi tersedia pada [`backend/.env.example`](backend/.env.example) dan [`frontend/.env.example`](frontend/.env.example).

| Variabel | Kegunaan |
|---|---|
| `SECRET_KEY` | Kunci rahasia Django |
| `DEBUG` | Pengaturan mode pengembangan dan produksi |
| `ALLOWED_HOSTS` | Host yang diizinkan mengakses Django |
| `CSRF_TRUSTED_ORIGINS` | Origin tepercaya untuk CSRF |
| `CORS_ALLOWED_ORIGINS` | Alamat frontend yang diizinkan mengakses API |
| `DATABASE_URL` | Koneksi database PostgreSQL |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Kredensial object storage |
| `AWS_STORAGE_BUCKET_NAME` | Nama bucket penyimpanan gambar |
| `AWS_S3_ENDPOINT_URL` | Endpoint Neon Object Storage |
| `AWS_S3_REGION_NAME` | Region penyimpanan |
| `AWS_S3_CUSTOM_DOMAIN` | Domain akses media |
| `PORT` | Port backend |
| `VITE_API_URL` | Alamat API yang digunakan frontend |

Konfigurasi produksi menggunakan `DEBUG=False`. Nilai rahasia seperti password database, secret key Django, dan kredensial penyimpanan media harus diatur melalui environment variables pada platform deployment.

### Autentikasi pengurus

Kami menggunakan `TokenAuthentication` bawaan Django REST Framework. Setelah pengurus berhasil login melalui `/masuk`, frontend menyimpan token pada `sessionStorage` dan menyertakannya dalam header `Authorization` saat mengakses endpoint pengelolaan.

Token tetap tersedia ketika halaman dimuat ulang dan umumnya terhapus ketika tab browser ditutup. Penyimpanan ini masih memiliki risiko XSS karena JavaScript yang berjalan pada origin yang sama dapat membaca token.

Token bawaan DRF tidak memiliki masa kedaluwarsa otomatis. Apabila API pengelolaan mengembalikan respons `401` atau `403`, frontend menghapus token dan mengarahkan pengguna kembali ke halaman login. Saat logout, frontend juga mengirim permintaan pencabutan token ke backend.

### Pengujian

Pengujian backend dijalankan dari direktori `backend`.


```bash
uv run python manage.py test
```

Build frontend dijalankan dari direktori `frontend`.

```bash
npm run build
```

Konfigurasi workflow tersedia pada [`.github/workflows/`](.github/workflows/). Riwayat eksekusinya dapat dilihat melalui [GitHub Actions](https://github.com/hilllz-nrl-fhmi/web-prm-aum-kelompok-HIFA/actions).

---

### Dokumentasi Website

| Komponen | URL atau layanan 
|---|---|
| Video Demo | Link Video https://drive.google.com/file/d/12AkO5V1NU2jkPAGTar5NU1bt8yRazlcP/view?usp=drive_link
| PPT Presentasi | Link PPT https://drive.google.com/file/d/1PbWWqgKDBDorh525uecKaGZD21FGSoCeR/view?usp=sharing


Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework dan bukan website resmi Panti Asuhan Yatim Putri ‘Aisyiyah Cabang Kottabarat Surakarta.


