import json
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from portal.models import KegiatanRutin

MINGGU = "1 kali seminggu"
KEGIATAN = {
    "Pelayanan dan pendidikan": [
        ("Pendidikan formal", "Sesuai jadwal sekolah"),
        ("Pendidikan mental dan budi pekerti", "2 kali seminggu"),
        ("Olahraga", MINGGU),
        ("Pramuka dan Hizbul Wathan", "Sesuai jadwal sekolah"),
    ],
    "Kesehatan, olahraga, dan kesenian": [
        ("Tapak Suci", MINGGU),
        ("Jalan sehat dan bersepeda", "2 minggu sekali"),
        ("Berenang", "1 kali sebulan"),
        ("Tenis meja", ""),
        ("Rebana dan hadroh", MINGGU),
    ],
    "Pembinaan mental dan spiritual": [
        ("Budi pekerti", MINGGU),
        ("Pendidikan akhlak", MINGGU),
        ("Hafalan Al-Qur’an", "Setiap hari"),
        ("Hadis dan tafsir", "Setiap hari"),
        ("Kuliah subuh dan kajian pagi", MINGGU),
    ],
    "Pendidikan dan kewirausahaan": [
        ("Matematika", MINGGU),
        ("Bahasa Inggris", MINGGU),
        ("Memasak dan membuat kue", MINGGU),
        ("Menyulam dan menjahit", MINGGU),
        ("Pembuatan telur asin dan suvenir hantaran pernikahan", ""),
    ],
}


class Command(BaseCommand):
    help = "Isi kegiatan rutin hanya jika tabel masih kosong."

    @transaction.atomic
    def handle(self, *args, **options):
        if KegiatanRutin.objects.exists():
            self.stdout.write("Data kegiatan rutin sudah ada. Dilewati.")
            return
        path = settings.BASE_DIR / "data" / "konten.json"
        rows = json.loads(path.read_text(encoding="utf-8-sig")).get("KegiatanRutin") if path.exists() else None
        if rows is None:
            rows = []
            for kategori, items in KEGIATAN.items():
                for nama, frekuensi in items:
                    rows.append(dict(kategori=kategori, nama=nama, frekuensi=frekuensi,
                                     urutan=(len(rows) + 1) * 10))
        for row in rows:
            obj = KegiatanRutin(**{k: v for k, v in row.items() if k != "id"})
            obj.full_clean()
            obj.save()
        self.stdout.write(f"{len(rows)} kegiatan rutin ditambahkan.")
