import json
from pathlib import Path
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db.models import ImageField
from django.core.serializers.json import DjangoJSONEncoder
from portal import models as m


class Command(BaseCommand):
    help = (
        "Salin konten publik untuk seed ke folder baru. Periksa izin sebelum publikasi."
    )

    def add_arguments(self, parser):
        parser.add_argument("folder")

    def handle(self, *args, **options):
        target = Path(options["folder"])
        if target.exists():
            raise CommandError("Gunakan folder baru agar data lama tetap aman.")
        target.mkdir(parents=True)
        data = {}
        for model in (m.Profil, m.Pengurus, m.Layanan, m.Berita, m.Agenda, m.Tautan, m.KegiatanRutin, m.FotoSorotan):
            name = model.__name__
            data[name] = []
            objects = (
                model.objects.terbit() if model == m.Berita else model.objects.all()
            )
            if model in (m.KegiatanRutin, m.FotoSorotan):
                objects = objects.filter(aktif=True)
            for obj in objects:
                row = {}
                for field in model._meta.fields:
                    val = getattr(obj, field.name)
                    if isinstance(field, ImageField):
                        filename = ""
                        if val:
                            suffix = "-akreditasi" if field.name == "akreditasi_gambar" else ""
                            filename = f"{name}-{obj.pk}{suffix}{Path(val.name).suffix}"
                            with (
                                val.open("rb") as src,
                                (target / filename).open("wb") as dest,
                            ):
                                for chunk in src.chunks():
                                    dest.write(chunk)
                        val = filename
                    row[field.name] = val
                data[name].append(row)
        (target / "konten.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=2, cls=DjangoJSONEncoder),
            encoding="utf8",
        )
