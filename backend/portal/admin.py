from django.contrib import admin
from .models import FotoSorotan
from .models import KegiatanRutin
from .models import Profil, Pengurus, Layanan, Berita, Agenda, Pesan, Tautan

admin.site.site_header = "Admin Website AUM"


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ["nama", "jenis", "jam", "jumlah_anak"]

    def has_add_permission(self, request):
        return not Profil.objects.exists() and super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ["judul", "tanggal", "status"]
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal"
    search_fields = ["judul", "isi"]
    list_filter = ["status"]


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ["nama", "urutan", "slug"]
    prepopulated_fields = {"slug": ("nama",)}
    search_fields = ["nama"]


@admin.register(Pesan)
class PesanAdmin(admin.ModelAdmin):
    list_display = ["subjek", "nama", "dikirim", "dibaca"]
    list_filter = ["dibaca"]
    search_fields = ["nama", "subjek"]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


admin.site.register(
    Pengurus,
    list_display=["nama", "jabatan", "periode", "urutan"],
    search_fields=["nama", "jabatan"],
)
admin.site.register(
    Agenda, list_display=["nama", "mulai", "tempat"], search_fields=["nama"]
)
admin.site.register(
    Tautan, list_display=["nama", "url", "urutan"], search_fields=["nama"]
)


@admin.register(KegiatanRutin)
class RutinAdmin(admin.ModelAdmin):
    list_display = ["nama", "kategori", "frekuensi", "urutan", "aktif"]
    list_editable = ["urutan", "aktif"]
    list_filter = ["kategori", "aktif"]
    search_fields = ["nama", "kategori", "frekuensi"]


@admin.register(FotoSorotan)
class SorotanAdmin(admin.ModelAdmin):
    list_display = ["nama", "gambar", "kredit", "urutan", "aktif"]
    list_editable = ["urutan", "aktif"]
    list_filter = ["aktif"]
    search_fields = ["nama", "kredit"]
