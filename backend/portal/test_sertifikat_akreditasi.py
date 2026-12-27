import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.test import override_settings
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase
from .models import Profil


def foto(nama, warna):
    buffer = io.BytesIO()
    Image.new("RGB", (16, 12), warna).save(buffer, "PNG")
    return SimpleUploadedFile(nama, buffer.getvalue(), content_type="image/png")


class SertifikatAkreditasiTest(APITestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.settings = override_settings(MEDIA_ROOT=Path(self.temp.name) / "media")
        self.settings.enable()
        self.addCleanup(self.settings.disable)
        self.profil = Profil.objects.create(nama="Panti Uji", jenis="AUM sosial", akreditasi_predikat="B", hero=foto("hero.png", "blue"))
        user = get_user_model().objects.create_user("staf_sertifikat", is_staff=True)
        self.client.credentials(HTTP_AUTHORIZATION="Token " + Token.objects.create(user=user).key)
        self.url = "/api/kelola/profil/1/"

    def test_upload_baca_dan_hapus_sertifikat(self):
        resp = self.client.patch(self.url, {"akreditasi_gambar": foto("sertifikat.png", "yellow")}, format="multipart")
        self.assertEqual(resp.status_code, 200, resp.data)
        public = self.client.get("/api/profil/").data
        self.assertTrue(public["akreditasi_gambar"].startswith("http"), public)
        self.assertIn("sertifikat", public["akreditasi_gambar"])
        cleared = self.client.patch(self.url, {"akreditasi_gambar": ""}, format="multipart")
        self.assertEqual(cleared.status_code, 200, cleared.data)
        self.assertFalse(self.client.get("/api/profil/").data["akreditasi_gambar"])
        self.profil.refresh_from_db()
        self.assertTrue(self.profil.hero)

    def test_ekspor_dan_seed_dua_gambar_profil(self):
        self.profil.akreditasi_gambar = foto("sertifikat.png", "yellow")
        self.profil.save()
        base = Path(self.temp.name) / "base"
        base.mkdir()
        target = base / "data"
        call_command("ekspor_konten", str(target), stdout=io.StringIO())
        row = json.loads((target / "konten.json").read_text(encoding="utf-8"))["Profil"][0]
        self.assertNotEqual(row["hero"], row["akreditasi_gambar"])
        a = (target / row["hero"]).read_bytes()
        b = (target / row["akreditasi_gambar"]).read_bytes()
        self.assertNotEqual(a, b)
        Profil.objects.filter(pk=1).delete()
        with override_settings(BASE_DIR=base):
            call_command("seed_data", stdout=io.StringIO())
        result = Profil.objects.get(pk=1)
        with result.hero.open("rb") as h, result.akreditasi_gambar.open("rb") as g:
            self.assertEqual(h.read(), a)
            self.assertEqual(g.read(), b)
