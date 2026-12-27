import json
from pathlib import Path
from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from portal import models as m


class Command(BaseCommand):
    help = "Impor data terverifikasi tanpa menimpa konten admin"

    def add_arguments(self, parser):
        parser.add_argument(
            "--upgrade-v2",
            action="store_true",
            help="Perbarui kolom bawaan versi 2 tanpa menimpa suntingan",
        )
        parser.add_argument(
            "--upgrade-v1",
            action="store_true",
            help="Perbarui profil awal yang masih asli",
        )

    @transaction.atomic
    def handle(self, *args, **kwargs):
        folder = settings.BASE_DIR / "data"
        data = json.loads((folder / "konten.json").read_text(encoding="utf-8-sig"))
        for model in [m.Profil, m.Pengurus, m.Layanan, m.Berita, m.Agenda, m.Tautan, m.FotoSorotan]:
            for row in data.get(model.__name__, []):
                old = model.objects.filter(pk=row["id"]).first()
                if old:
                    if kwargs["upgrade_v2"] and model == m.Profil:
                        defaults = {
                            "visi": "Meningkatkan pendidikan, kesehatan, dan kedisiplinan anak di dalam maupun di luar panti serta menumbuhkan tanggung jawab dalam belajar, beribadah, menjaga kebersihan, dan merawat lingkungan.",
                            "misi": "Memperkuat pendidikan agama dan akhlak melalui pengajian, pembelajaran Al-Qur’an, diskusi keagamaan, dan pengenalan Kemuhammadiyahan.\nMendukung pendidikan sekolah dengan bimbingan belajar, termasuk matematika, bahasa Inggris, dan komputer.\nMelatih kemandirian melalui keterampilan menjahit, menyulam, memasak, merawat diri, dan membuat produk usaha.",
                        }
                        for field in ("jam", "visi", "misi", "jumlah_anak"):
                            value = getattr(old, field)
                            if value in (None, "") or value == defaults.get(field):
                                setattr(old, field, row.get(field, value))
                        old.full_clean()
                        old.save()
                        continue
                    if not kwargs["upgrade_v1"] or model != m.Profil:
                        continue
                    original = {
                        "id": 1,
                        "nama": "Panti Asuhan Yatim Putri ‘Aisyiyah Kottabarat",
                        "singkat": "PAY Putri Kottabarat",
                        "jenis": "AUM sosial",
                        "alamat": "Jl. Samratulangi No. 38, Manahan, Banjarsari, Surakarta, Jawa Tengah",
                        "tentang": "PAY Putri ‘Aisyiyah Kottabarat bergerak di bidang sosial dan pendidikan di Kota Surakarta.",
                        "sejarah": "Pada 28 Maret 2026, Ketua Umum PP ‘Aisyiyah meresmikan gedung baru panti di Manahan.",
                        "nilai1": "2026",
                        "label1": "Tahun peresmian gedung baru",
                    }
                    if (
                        any((getattr(old, k) or "") != v for k, v in original.items())
                        or old.hero
                    ):
                        self.stdout.write(
                            "Profil telah diubah, lewati pembaruan otomatis."
                        )
                        continue
                    obj = old
                    for key, value in row.items():
                        if key not in ("hero", "akreditasi_gambar") and (key in original or not getattr(old, key)):
                            setattr(obj, key, value)
                else:
                    obj = model(**row)
                for key in ("foto", "gambar", "hero", "akreditasi_gambar"):
                    if row.get(key):
                        path = folder / Path(row[key]).name
                        if not path.is_file():
                            raise CommandError(f"Foto belum ada: {path.name}")
                        with path.open("rb") as f:
                            getattr(obj, key).save(path.name, File(f), save=False)
                obj.full_clean()
                obj.save(force_insert=not bool(old))
                self.stdout.write(str(obj))
        from django.core.management.color import no_style
        from django.db import connection

        with connection.cursor() as cursor:
            for sql in connection.ops.sequence_reset_sql(
                no_style(), [m.Pengurus, m.Layanan, m.Berita, m.Agenda, m.Tautan, m.FotoSorotan]
            ):
                cursor.execute(sql)

        from django.core.management import call_command
        call_command("isi_rutin", stdout=self.stdout)
