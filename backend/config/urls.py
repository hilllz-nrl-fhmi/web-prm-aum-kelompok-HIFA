from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from portal import views as v

router = DefaultRouter()
for url, view in [
    ("profil", v.Profil),
    ("pengurus", v.Pengurus),
    ("layanan", v.Layanan),
    ("agenda", v.Agenda),
    ("sorotan", v.Sorotan),
    ("kelola/sorotan", v.KelolaSorotan),
    ("rutin", v.Rutin),
    ("kelola/rutin", v.KelolaRutin),
    ("tautan", v.Tautan),
    ("berita", v.Berita),
    ("pesan", v.Pesan),
    ("kelola/profil", v.KelolaProfil),
    ("kelola/pengurus", v.KelolaPengurus),
    ("kelola/layanan", v.KelolaLayanan),
    ("kelola/agenda", v.KelolaAgenda),
    ("kelola/tautan", v.KelolaTautan),
    ("kelola/berita", v.Redaksi),
    ("kelola/pesan", v.Kotak),
]:
    router.register(url, view, basename=view.__name__.lower())
urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    path("api/auth/token/", v.Masuk.as_view()),
    path("api/auth/logout/", v.Keluar.as_view()),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
