from django.utils import timezone
from rest_framework import (
    viewsets,
    mixins,
    permissions,
    filters,
    pagination,
    throttling,
)
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.views import APIView
from drf_spectacular.utils import extend_schema, OpenApiParameter
from . import models as m, serializers as s


class Staf(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_staff


class BatasPesan(throttling.SimpleRateThrottle):
    rate = "5/hour"
    scope = "pesan"

    def get_cache_key(self, request, view):
        return self.scope + self.get_ident(request)


class BatasMasuk(BatasPesan):
    scope = "login"
    rate = "20/hour"


class Masuk(ObtainAuthToken):
    throttle_classes = [BatasMasuk]

    @extend_schema(responses={200: dict})
    def post(self, request, *args, **kwargs):
        form = self.get_serializer(data=request.data)
        form.is_valid(raise_exception=True)
        user = form.validated_data["user"]
        if not user.is_staff:
            raise PermissionDenied()
        return Response({"token": Token.objects.get_or_create(user=user)[0].key})


class Keluar(APIView):
    permission_classes = [Staf]

    @extend_schema(request=None, responses={204: None})
    def post(self, request):
        request.auth.delete()
        return Response(status=204)


class Profil(viewsets.GenericViewSet):
    queryset = m.Profil.objects.all()
    serializer_class = s.ProfilSerializer

    @extend_schema(responses=s.ProfilSerializer(many=False))
    def list(self, request):
        obj = self.queryset.first()
        return Response(self.get_serializer(obj).data if obj else {})


class Daftar(mixins.ListModelMixin, viewsets.GenericViewSet):
    pass


class Pengurus(Daftar):
    queryset = m.Pengurus.objects.all()
    serializer_class = s.PengurusSerializer


class Tautan(Daftar):
    queryset = m.Tautan.objects.all()
    serializer_class = s.TautanSerializer


class Agenda(Daftar):
    queryset = m.Agenda.objects.all()
    serializer_class = s.AgendaSerializer

    @extend_schema(
        parameters=[OpenApiParameter("waktu", str, enum=["akan-datang", "selesai"])]
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    def get_queryset(self):
        if self.request.query_params.get("waktu") == "selesai":
            return self.queryset.filter(mulai__lt=timezone.now()).order_by("-mulai")
        return self.queryset.filter(mulai__gte=timezone.now()).order_by("mulai")


class Layanan(viewsets.ReadOnlyModelViewSet):
    queryset = m.Layanan.objects.all()
    serializer_class = s.LayananSerializer
    lookup_field = "slug"


class Halaman(pagination.PageNumberPagination):
    page_size = 6


class Berita(viewsets.ReadOnlyModelViewSet):
    queryset = m.Berita.objects.all()
    serializer_class = s.BeritaSerializer
    lookup_field = "slug"
    pagination_class = Halaman
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        qs = self.queryset.terbit()
        if self.request.query_params.get("urutan") == "terlama":
            return qs.order_by("tanggal", "pk")
        return qs.order_by("-tanggal", "-pk")

    @extend_schema(parameters=[
        OpenApiParameter("urutan", str, enum=["terbaru", "terlama"], default="terbaru")
    ])
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)


class Pesan(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = m.Pesan.objects.all()
    serializer_class = s.PesanSerializer
    throttle_classes = [BatasPesan]


class Redaksi(viewsets.ModelViewSet):
    queryset = m.Berita.objects.all()
    serializer_class = s.BeritaSerializer
    permission_classes = [Staf]


class Kotak(Daftar):
    queryset = m.Pesan.objects.all()
    serializer_class = s.PesanSerializer
    permission_classes = [Staf]

    @extend_schema(
        request={
            "application/json": {
                "type": "object",
                "properties": {"dibaca": {"type": "boolean"}},
            }
        },
        responses=s.PesanSerializer,
    )
    def partial_update(self, request, pk=None):
        if request.data != {"dibaca": True}:
            raise ValidationError("Hanya boleh menandai sudah dibaca.")
        obj = self.get_object()
        obj.dibaca = True
        obj.save(update_fields=["dibaca"])
        return Response(self.get_serializer(obj).data)


class KelolaProfil(
    mixins.RetrieveModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet
):
    queryset = m.Profil.objects.all()
    permission_classes = [Staf]
    serializer_class = s.ProfilSerializer


class KontenStaf(viewsets.ModelViewSet):
    permission_classes = [Staf]


class KelolaPengurus(KontenStaf):
    queryset = m.Pengurus.objects.all()
    serializer_class = s.PengurusSerializer


class KelolaLayanan(KontenStaf):
    queryset = m.Layanan.objects.all()
    serializer_class = s.LayananSerializer


class KelolaAgenda(KontenStaf):
    queryset = m.Agenda.objects.order_by("-mulai")
    serializer_class = s.AgendaSerializer


class KelolaTautan(KontenStaf):
    queryset = m.Tautan.objects.all()
    serializer_class = s.TautanSerializer


class Rutin(Daftar):
    queryset = m.KegiatanRutin.objects.filter(aktif=True)
    serializer_class = s.RutinSerializer
    pagination_class = None


class KelolaRutin(KontenStaf):
    queryset = m.KegiatanRutin.objects.all()
    serializer_class = s.RutinSerializer
    pagination_class = None


class Sorotan(Daftar):
    queryset = m.FotoSorotan.objects.filter(aktif=True)
    serializer_class = s.SorotanSerializer
    pagination_class = None


class KelolaSorotan(KontenStaf):
    queryset = m.FotoSorotan.objects.all()
    serializer_class = s.SorotanSerializer
    pagination_class = None
