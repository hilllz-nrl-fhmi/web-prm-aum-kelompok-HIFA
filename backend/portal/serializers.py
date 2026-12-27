from drf_spectacular.utils import extend_schema_serializer
from rest_framework import serializers
from . import models


@extend_schema_serializer(many=False)
class ProfilSerializer(serializers.ModelSerializer):
    akreditasi_gambar = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = models.Profil
        fields = "__all__"

    def validate(self, attrs):
        mulai = attrs.get("akreditasi_mulai", getattr(self.instance, "akreditasi_mulai", None))
        sampai = attrs.get("akreditasi_sampai", getattr(self.instance, "akreditasi_sampai", None))
        if mulai and sampai and sampai < mulai:
            raise serializers.ValidationError({"akreditasi_sampai": "Tanggal berakhir tidak boleh sebelum tanggal mulai."})
        return attrs

    def validate_akreditasi_gambar(self, value):
        if value and value.size > 4_000_000:
            raise serializers.ValidationError("Ukuran gambar sertifikat maksimum 4 MB.")
        return value


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Pengurus
        fields = "__all__"


class LayananSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Layanan
        read_only_fields = ["slug"]
        fields = "__all__"


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Berita
        fields = "__all__"
        read_only_fields = ["slug"]

    def validate_gambar(self, value):
        if value and value.size > 4000000:
            raise serializers.ValidationError("Ukuran maksimum 4 MB.")
        return value


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Agenda
        fields = "__all__"


class PesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Pesan
        fields = "__all__"
        read_only_fields = ["dibaca"]

    def validate_pesan(self, value):
        if len(value) < 20:
            raise serializers.ValidationError("Tulis minimal 20 karakter.")
        return value


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.Tautan
        fields = "__all__"

    def validate_url(self, value):
        if not value.lower().startswith(("http://", "https://")):
            raise serializers.ValidationError("Gunakan alamat HTTP atau HTTPS.")
        return value


class RutinSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.KegiatanRutin
        fields = ["id", "nama", "kategori", "frekuensi", "urutan", "aktif"]


class SorotanSerializer(serializers.ModelSerializer):
    class Meta:
        model = models.FotoSorotan
        fields = ["id", "nama", "gambar", "kredit", "urutan", "aktif"]
