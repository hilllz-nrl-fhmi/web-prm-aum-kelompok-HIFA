from django.core.exceptions import ValidationError
from django.db import models as m
from django.utils import timezone
from django.utils.text import slugify


def teks():
    return m.CharField(max_length=250, blank=True)


def gambar():
    return m.ImageField(upload_to="publik/", blank=True)


class Profil(m.Model):
    id = m.PositiveSmallIntegerField(primary_key=True, default=1, editable=False)
    nama = m.CharField(max_length=200)
    singkat = teks()
    jenis = m.CharField(
        max_length=25,
        choices=[
            (x, x)
            for x in (
                "PRM",
                "AUM pendidikan",
                "AUM kesehatan",
                "AUM sosial",
                "AUM ekonomi",
                "AUM lainnya",
            )
        ],
    )
    induk = teks()
    tagline = teks()
    tentang = m.TextField(blank=True)
    sejarah = m.TextField(blank=True)
    visi = m.TextField(blank=True)
    misi = m.TextField(blank=True, help_text="Satu misi per baris")
    alamat = teks()
    telepon = teks()
    whatsapp = teks()
    email = m.EmailField(blank=True)
    jam = teks()
    jumlah_anak = m.PositiveIntegerField(
        null=True,
        blank=True,
        help_text="Jumlah anak yang tinggal di panti. Kosongkan jika belum diketahui.",
    )
    hero = gambar()
    kredit = m.TextField(blank=True)
    label1 = teks()
    nilai1 = teks()
    label2 = teks()
    nilai2 = teks()
    label3 = teks()
    nilai3 = teks()

    akreditasi_predikat = m.CharField("Predikat akreditasi", max_length=30, blank=True)
    akreditasi_lembaga = m.CharField("Lembaga penerbit", max_length=200, blank=True)
    akreditasi_nomor = m.CharField("Nomor sertifikat akreditasi", max_length=120, blank=True)
    akreditasi_mulai = m.DateField("Tanggal mulai akreditasi", null=True, blank=True)
    akreditasi_sampai = m.DateField("Masa berlaku akreditasi sampai", null=True, blank=True)

    akreditasi_gambar = m.ImageField("Foto sertifikat akreditasi", upload_to="akreditasi/", blank=True, null=True)

    class Meta:
        verbose_name_plural = "Profil Panti"
        constraints = [m.CheckConstraint(condition=m.Q(id=1), name="profil_tunggal")]

    def clean(self):
        super().clean()
        if self.akreditasi_mulai and self.akreditasi_sampai and self.akreditasi_sampai < self.akreditasi_mulai:
            raise ValidationError({"akreditasi_sampai": "Tanggal berakhir tidak boleh sebelum tanggal mulai."})

    def __str__(self):
        return self.nama


class Urut(m.Model):
    nama = m.CharField(max_length=200)
    urutan = m.PositiveIntegerField(default=0)

    class Meta:
        abstract = True
        ordering = ["urutan", "pk"]

    def __str__(self):
        return self.nama


class Pengurus(Urut):
    jabatan = teks()
    periode = teks()
    foto = gambar()

    class Meta(Urut.Meta):
        verbose_name_plural = "Struktur Pengurus"


class Tautan(Urut):
    url = m.URLField()

    class Meta(Urut.Meta):
        verbose_name_plural = "Tautan Terkait"


class Artikel(m.Model):
    slug = m.SlugField(max_length=230, unique=True, blank=True)
    ringkasan = teks()
    gambar = gambar()
    kredit = teks()

    class Meta:
        abstract = True

    def save(self, *a, **kw):
        if not self.slug:
            root = slugify(str(self))[:200] or "artikel"
            self.slug = root
            i = 1
            while (
                type(self).objects.exclude(pk=self.pk).filter(slug=self.slug).exists()
            ):
                i += 1
                self.slug = f"{root}-{i}"
        super().save(*a, **kw)


class Layanan(Urut, Artikel):
    deskripsi = m.TextField(blank=True)

    class Meta(Urut.Meta):
        verbose_name_plural = "Layanan & Program"


class Publikasi(m.QuerySet):
    def terbit(self):
        return self.filter(status="terbit", tanggal__lte=timezone.localdate())


class Berita(Artikel):
    judul = m.CharField(max_length=200)
    isi = m.TextField()
    tanggal = m.DateField(default=timezone.localdate)
    status = m.CharField(
        max_length=6, choices=[("draf", "Draf"), ("terbit", "Terbit")], default="draf"
    )
    objects = Publikasi.as_manager()

    class Meta:
        verbose_name_plural = "Berita"
        ordering = ["-tanggal", "-pk"]

    def __str__(self):
        return self.judul


class Agenda(m.Model):
    nama = m.CharField(max_length=200)
    mulai = m.DateTimeField()
    tempat = teks()
    keterangan = m.TextField(blank=True)

    class Meta:
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.nama


class Pesan(m.Model):
    nama = m.CharField(max_length=120)
    email = m.EmailField()
    subjek = m.CharField(max_length=160)
    pesan = m.TextField(max_length=4000)
    dikirim = m.DateTimeField(auto_now_add=True)
    dibaca = m.BooleanField(default=False)

    class Meta:
        verbose_name_plural = "Pesan Masuk"
        ordering = ["-dikirim"]

    def __str__(self):
        return self.subjek


class KegiatanRutin(m.Model):
    kategori = m.CharField(max_length=100)
    nama = m.CharField(max_length=150)
    frekuensi = m.CharField(max_length=80, blank=True)
    urutan = m.PositiveIntegerField(default=0)
    aktif = m.BooleanField(default=True)

    class Meta:
        verbose_name = verbose_name_plural = "Kegiatan rutin"
        ordering = ["urutan", "pk"]

    def __str__(self):
        return self.nama


class FotoSorotan(m.Model):
    gambar = m.ImageField(upload_to="sorotan/")
    nama = m.CharField(max_length=150)
    kredit = m.CharField(max_length=250, blank=True)
    urutan = m.PositiveIntegerField(default=0)
    aktif = m.BooleanField(default=True)

    class Meta:
        verbose_name = verbose_name_plural = "Foto sorotan"
        ordering = ["urutan", "pk"]

    def __str__(self):
        return self.nama
