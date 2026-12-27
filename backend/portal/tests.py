from datetime import timedelta
from django.contrib.auth.models import User
from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework.authtoken.models import Token
from .models import Berita, Pesan, Agenda


class PortalTest(APITestCase):
    def setUp(self):
        cache.clear()
        self.msg = dict(
            nama="Penguji",
            email="uji@example.org",
            subjek="Jam",
            pesan="Kapan waktu kunjungan tersedia?",
        )
        self.url = "/api/kelola/berita/"

    def login(self, staff=True):
        u = User.objects.create_user("uji", is_staff=staff)
        self.client.credentials(
            HTTP_AUTHORIZATION="Token " + Token.objects.create(user=u).key
        )

    def test_publik(self):
        for route in [
            "profil",
            "pengurus",
            "berita",
            "agenda",
            "layanan",
            "tautan",
            "docs",
            "schema",
        ]:
            self.assertEqual(self.client.get("/api/" + route + "/").status_code, 200)

    def test_status(self):
        for item in [
            Berita.objects.create(judul="A"),
            Berita.objects.create(
                judul="A",
                status="terbit",
                tanggal=timezone.localdate() + timedelta(days=1),
            ),
        ]:
            self.assertEqual(
                self.client.get("/api/berita/" + item.slug + "/").status_code, 404
            )
        self.assertEqual(self.client.get("/api/berita/").data["count"], 0)

    def test_cari(self):
        for i in range(7):
            Berita.objects.create(judul="Uji", status="terbit", isi="arsip")
        self.assertEqual(
            len(self.client.get("/api/berita/?search=arsip&page=2").data["results"]), 1
        )
        self.assertEqual(self.client.get("/api/berita/?search=lain").data["count"], 0)

    def test_kirim(self):
        self.assertEqual(self.client.post("/api/pesan/", self.msg).status_code, 201)
        self.assertEqual(Pesan.objects.count(), 1)

    def test_invalid(self):
        self.assertEqual(
            self.client.post("/api/pesan/", dict(self.msg, pesan="x")).status_code, 400
        )

    def test_batas(self):
        for i in range(5):
            self.client.post("/api/pesan/", self.msg)
        self.assertEqual(self.client.post("/api/pesan/", self.msg).status_code, 429)

    def test_hak(self):
        self.assertEqual(self.client.get(self.url).status_code, 401)
        self.login(False)
        self.assertEqual(self.client.get(self.url).status_code, 403)

    def test_staf(self):
        self.login()
        self.assertEqual(
            self.client.post(self.url, dict(judul="Uji", isi="Tulisan")).status_code,
            201,
        )

    def test_inbox(self):
        self.login()
        obj = Pesan.objects.create(**self.msg)
        path = f"/api/kelola/pesan/{obj.pk}/"
        self.assertEqual(
            self.client.patch(path, {"pesan": "ubah"}, format="json").status_code, 400
        )
        self.assertTrue(
            self.client.patch(path, {"dibaca": True}, format="json").data["dibaca"]
        )

    def test_agenda(self):
        Agenda.objects.create(nama="Lalu", mulai=timezone.now() - timedelta(days=1))
        self.assertEqual(self.client.get("/api/agenda/?waktu=akan-datang").data, [])
        self.assertEqual(len(self.client.get("/api/agenda/?waktu=selesai").data), 1)

    def test_staf_only(self):
        for path in ["profil/1", "agenda", "layanan", "pengurus", "tautan"]:
            self.assertEqual(
                self.client.get("/api/kelola/" + path + "/").status_code, 401
            )
        self.login(False)
        for path in ["profil/1", "agenda", "layanan", "pengurus", "tautan"]:
            self.assertEqual(
                self.client.get("/api/kelola/" + path + "/").status_code, 403
            )

    def test_total(self):
        from .models import Profil

        Profil.objects.create(nama="Uji", jenis="AUM sosial")
        self.login()
        path = "/api/kelola/profil/1/"
        self.assertEqual(self.client.patch(path, {"jumlah_anak": -1}).status_code, 400)
        self.assertEqual(
            self.client.patch(
                path, {"jumlah_anak": 10, "jam": "Setiap hari"}
            ).status_code,
            200,
        )
        self.assertEqual(self.client.get("/api/profil/").data["jumlah_anak"], 10)
        self.assertEqual(self.client.delete(path).status_code, 405)
        self.assertEqual(
            self.client.patch(path, {"jumlah_anak": ""}).data["jumlah_anak"], None
        )

    def test_crud_konten(self):
        self.login()
        for name, extra in [
            ("agenda", dict(mulai="2039-01-01T09:30:00+07:00")),
            ("layanan", {}),
            ("pengurus", {}),
            ("tautan", dict(url="https://example.com")),
        ]:
            path = "/api/kelola/" + name + "/"
            created = self.client.post(path, dict(nama="Baru", **extra))
            self.assertEqual(created.status_code, 201)
            url = path + str(created.data["id"]) + "/"
            self.assertEqual(
                self.client.patch(url, {"nama": "Revisi"}).status_code, 200
            )
            self.assertEqual(
                self.client.get("/api/" + name + "/").data[0]["nama"], "Revisi"
            )
            self.assertEqual(self.client.delete(url).status_code, 204)
