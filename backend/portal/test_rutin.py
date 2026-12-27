from django.contrib.auth import get_user_model
from django.core.management import call_command
from rest_framework.test import APITestCase
from .models import KegiatanRutin


class RutinTests(APITestCase):
    def test_kelola(self):
        url = "/api/kelola/rutin/"
        public = "/api/rutin/"
        self.assertEqual(self.client.get(url).status_code, 401)
        user = get_user_model().objects.create_user(username="operator")
        self.client.force_authenticate(user=user)
        self.assertEqual(self.client.get(url).status_code, 403)
        user.is_staff = True
        user.save()
        fields = dict(nama="Tenis meja", kategori="Olahraga", aktif="false")
        response = self.client.post(url, fields, format="multipart")
        self.assertEqual(response.status_code, 201)
        detail = url + str(response.data["id"]) + "/"
        self.assertEqual(self.client.get(public).data, [])
        self.assertEqual(self.client.patch(detail, {"aktif": "true"}, format="multipart").status_code, 200)
        self.client.force_authenticate(user=None)
        self.assertEqual(self.client.get(public).data[0]["nama"], "Tenis meja")
        self.client.force_authenticate(user=user)
        self.assertEqual(self.client.delete(detail).status_code, 204)

    def test_lindungi_suntingan(self):
        KegiatanRutin.objects.create(nama="Latihan", kategori="Seni", aktif=False)
        call_command("isi_rutin")
        self.assertEqual(KegiatanRutin.objects.count(), 1)
        self.assertFalse(KegiatanRutin.objects.get().aktif)
