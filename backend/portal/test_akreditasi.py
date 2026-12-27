from django.contrib.auth import get_user_model
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase
from .models import Profil


class AkreditasiTest(APITestCase):
    def setUp(self):
        Profil.objects.create(nama="Panti Uji", jenis="AUM sosial")
        self.url = "/api/kelola/profil/1/"
        self.data = {
            "akreditasi_predikat": "B",
            "akreditasi_lembaga": "Lembaga Uji",
            "akreditasi_nomor": "UJI-01",
            "akreditasi_mulai": "2025-12-05",
            "akreditasi_sampai": "2028-12-05",
        }

    def test_akreditasi_staf_dan_publik(self):
        self.assertEqual(self.client.get("/api/profil/").data["akreditasi_predikat"], "")
        self.assertEqual(self.client.patch(self.url, self.data, format="multipart").status_code, 401)
        user = get_user_model().objects.create_user("staf_akreditasi", is_staff=True)
        self.client.credentials(HTTP_AUTHORIZATION="Token " + Token.objects.create(user=user).key)
        response = self.client.patch(self.url, self.data, format="multipart")
        self.assertEqual(response.status_code, 200, response.data)
        public = self.client.get("/api/profil/").data
        for key, value in self.data.items():
            self.assertEqual(public[key], value)
        invalid = self.client.patch(self.url, {"akreditasi_sampai": "2020-01-01"}, format="multipart")
        self.assertEqual(invalid.status_code, 400)
        kosong = self.client.patch(self.url, {"akreditasi_predikat": "", "akreditasi_mulai": "", "akreditasi_sampai": ""}, format="multipart")
        self.assertEqual(kosong.status_code, 200, kosong.data)
        self.assertIsNone(kosong.data["akreditasi_sampai"])
