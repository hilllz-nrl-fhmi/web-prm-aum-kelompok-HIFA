import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
  Navigate,
} from "react-router-dom";
import "./style.css";
import "./rutin.css";
import GaleriPAY from "./GaleriPAY.jsx";
import "./admin.css";
import "./footer.css";
import "./map.css";
import "./scroll-reveal.js";
const missing = "Belum tersedia";
const date = (x) =>
  new Date(x).toLocaleString("id-ID", {
    dateStyle: "long",
    ...(x.includes("T") ? { timeStyle: "short" } : {}),
    timeZone: "Asia/Jakarta",
  });
async function api(path, method = "GET", body) {
  const headers = {};
  if (
    (path.startsWith("kelola/") || path === "auth/logout/") &&
    sessionStorage.token
  )
    headers.Authorization = "Token " + sessionStorage.token;
  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const res = await fetch(import.meta.env.VITE_API_URL + path, {
    method,
    body,
    headers,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if ([401, 403].includes(res.status) && path.startsWith("kelola/")) {
      sessionStorage.removeItem("token");
      location.replace("/masuk");
    }
    throw { status: res.status, data };
  }
  return data;
}
function Load({ paths, children }) {
  const [state, set] = useState({}),
    [retry, bump] = useState(0);
  const key = JSON.stringify(paths) + retry;
  useEffect(() => {
    let active = true;
    Promise.all(paths.map((x) => api(x)))
      .then((values) => active && set({ key, values }))
      .catch((error) => active && set({ key, error }));
    return () => {
      active = false;
    };
  }, [key]);
  if (state.key !== key) return <p role="status">Memuat…</p>;
  if (state.error)
    return state.error.status === 404 ? (
      <Missing />
    ) : (
      <p role="alert">
        Data gagal dimuat.{" "}
        <button onClick={() => bump(retry + 1)}>Coba lagi</button>
      </p>
    );
  return children(...state.values);
}
function Title({ name, desc }) {
  useEffect(() => {
    document.title = name + " | Portal AUM";
    document.querySelector("meta[name=description]").content =
      desc || name + " • Informasi dan kegiatan lembaga.";
  }, [name, desc]);
  return <h1>{name}</h1>;
}
function Missing() {
  return (
    <>
      <Title name="404 · Halaman tidak ditemukan" />
      <Link to="/">Kembali ke beranda →</Link>
    </>
  );
}
function Photo({ x }) {
  return (
    x.gambar && (
      <figure>
        <img src={x.gambar} alt={x.judul || x.nama} />
        <figcaption>{x.kredit}</figcaption>
      </figure>
    )
  );
}
function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <use href={"/paypa/icons.svg#" + name} />
    </svg>
  );
}
function SiteHeader({ p }) {
  const [open, set] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    set(false);
  }, [loc]);
  const staff = sessionStorage.token;
  const [name, ...branch] = (p.nama || p.singkat || "PAYPA").split(" Cabang ");
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Link className="brand" to="/">
        <img src="/logo-paypa.webp" alt="" />
        <span>
          <span className="longname">{name}</span>
          <span className="shortname">{p.singkat || name}</span>
          <small>
            {branch.length ? "Cabang " + branch.join(" Cabang ") : p.singkat}
          </small>
        </span>
      </Link>
      <nav
        id="navigation"
        aria-label="Navigasi utama"
        className={open ? "expanded" : ""}
        onClick={() => set(false)}
      >
        {["Beranda", "Profil", "Program", "Berita", "Agenda", "Kontak"].map(
          (label, i) => (
            <NavLink
              key={label}
              to={
                ["/", "/profil", "/layanan", "/berita", "/agenda", "/kontak"][i]
              }
            >
              {label}
            </NavLink>
          ),
        )}
      </nav>
      <div className="actions">
        <Link className="button outline" to={staff ? "/kelola" : "/masuk"}>
          <Icon name={staff ? "user-round" : "log-in"} />
          {staff ? "Kelola" : "Masuk"}
        </Link>
        <Link className="button cta" to="/kontak">
          Hubungi Kami
        </Link>
        <button
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="navigation"
          className="toggle"
          onClick={() => set(!open)}
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>
    </header>
  );
}
function Cards({ items, type, empty = missing }) {
  return items.length ? (
    <div className="grid">
      {items.map((x, i) => {
        const program = type === "layanan";
        const news = type === "berita";
        const symbol = program
          ? [
              "graduation-cap",
              "moon-star",
              "scissors",
              "palette",
              "bike",
              "landmark",
            ][i % 6]
          : news
            ? "newspaper"
            : x.mulai
              ? "calendar-days"
              : "user-round";
        return (
          <article
            key={x.id}
            className={type || (x.jabatan ? "person" : "event")}
          >
            {x.gambar ? (
              <Photo x={x} />
            ) : x.foto ? (
              <img className="face" src={x.foto} alt={x.nama} />
            ) : (
              <div className={news ? "placeholder" : "tile"}>
                <Icon name={symbol} />
              </div>
            )}
            {x.tanggal && (
              <small>
                <Icon name="calendar-days" />
                {date(x.tanggal)}
              </small>
            )}
            {x.mulai && <small>{date(x.mulai)} WIB</small>}
            {x.jabatan && <small>{x.jabatan}</small>}
            <h3>{x.nama || x.judul}</h3>
            <p>{x.ringkasan || x.tempat || x.periode}</p>
            {x.keterangan}
            {type && (
              <Link to={"/" + type + "/" + x.slug}>
                Baca selengkapnya <Icon name="arrow-right" />
              </Link>
            )}
          </article>
        );
      })}
    </div>
  ) : (
    <p className="empty">
      <Icon name="calendar-days" />
      {empty}
    </p>
  );
}
function Stat({ icon, label, value }) {
  return (
    <div>
      <span className="tile">
        <Icon name={icon} />
      </span>
      <div>
        {label}
        <b>{value}</b>
      </div>
    </div>
  );
}
// Akreditasi: status dihitung berdasarkan tanggal WIB.
function statusAkreditasi(p) {
  const hariIni = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
  if (p.akreditasi_sampai && p.akreditasi_sampai < hariIni) return "Masa berlaku berakhir";
  if (p.akreditasi_mulai && p.akreditasi_mulai > hariIni) return "Belum berlaku";
  if (p.akreditasi_mulai && p.akreditasi_sampai) return "Berlaku";
  return "Masa berlaku belum lengkap";
}

function Akreditasi({ p }) {
  if (!p.akreditasi_predikat && !p.akreditasi_gambar)
    return null;

  return (
    <section id="akreditasi" className="chapter payAcc">
      <h2>Akreditasi</h2>

      <div className="payAcc-layout">
        {/* Gambar sertifikat */}
        {p.akreditasi_gambar ? (
          <a
            className="payAcc-certificateLink"
            href={p.akreditasi_gambar}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={p.akreditasi_gambar}
              alt="Sertifikat akreditasi PAYPA Kottabarat"
              loading="lazy"
            />
          </a>
        ) : (
          <p className="empty">
            Sertifikat belum tersedia.
          </p>
        )}

        {/* Informasi akreditasi */}
        <div className="payAcc-detail">
          <h3>Predikat {p.akreditasi_predikat || "—"}</h3>

          <span className="payAcc-status">
            {statusAkreditasi(p)}
          </span>

          <dl>
            <dt>Lembaga penerbit</dt>
            <dd>{p.akreditasi_lembaga || missing}</dd>

            <dt>Nomor sertifikat</dt>
            <dd>{p.akreditasi_nomor || missing}</dd>

            <dt>Masa berlaku</dt>
            <dd>
              {p.akreditasi_mulai
                ? date(p.akreditasi_mulai)
                : "—"}
              {" – "}
              {p.akreditasi_sampai
                ? date(p.akreditasi_sampai)
                : "—"}
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Home({ p }) {
  return (
    <>
      <div className="hero">
        <div>
          <div className="payAcc-badges">
            <small className="badge">
            {p.jenis === "AUM sosial"
              ? "Amal Usaha Muhammadiyah · Bidang Sosial"
              : p.jenis || p.singkat}
          </small>
            {p.akreditasi_predikat?.trim() && (
              <Link className="payAcc-badge" to="/profil#akreditasi">
                <span>Akreditasi {p.akreditasi_predikat}{statusAkreditasi(p) === "Masa berlaku berakhir" ? " · Berakhir" : statusAkreditasi(p) === "Belum berlaku" ? " · Belum berlaku" : ""}</span>
                <Icon name="arrow-right" />
              </Link>
            )}
          </div>
          <Title name={p.nama || "Portal AUM"} desc={p.tentang} />
          <p>{p.tagline || p.tentang?.split("\n")[0]}</p>
          <div className="actions">
            <Link className="button outline" to="/profil">
              Kenali Kami
            </Link>
            <Link className="button" to="/kontak">
              <Icon name="mail" />
              Hubungi Kami
            </Link>
          </div>
        </div>
        <img
          className={p.hero ? "cover" : "emblem"}
          src={p.hero || "/logo-paypa.webp"}
          alt={p.hero ? p.nama : "Logo PAYPA Kottabarat"}
        />
      </div>
      <GaleriPAY api={api} />
      <div className="stats">
        {p.jumlah_anak != null && (
          <Stat
            icon="users"
            value={p.jumlah_anak}
            label="Jumlah Anak Asuh PAYPA"
          />
        )}
        {[1, 2, 3].map((i) => (
          <Stat
            key={i}
            icon={["calendar-days", "land-plot", "building-2"][i - 1]}
            value={p["nilai" + i] || "—"}
            label={p["label" + i] || missing}
          />
        ))}
        {p.akreditasi_predikat && (
      <Stat
        icon="newspaper"
        label={
          statusAkreditasi(p) === "Berlaku"
            ? "Akreditasi"
            : "Akreditasi (" + statusAkreditasi(p) + ")"
        }
        value={p.akreditasi_predikat}
      />
    )}
      </div>
      {["layanan", "berita", "agenda"].map((t, i) => (
        <section key={t}>
          <div className="row">
            <h2>
              {["Program dan Layanan", "Berita Terbaru", "Agenda Mendatang"][i]}
            </h2>
            <Link to={"/" + t}>
              Lihat semua <Icon name="arrow-right" />
            </Link>
          </div>
          <Load paths={[t + "/" + (i === 2 ? "?waktu=akan-datang" : "")]}>
            {(data) => (
              <Cards
                empty={
                  i === 2 ? "Belum ada agenda publik yang diumumkan." : missing
                }
                type={i === 2 ? null : t}
                items={(data.results || data).slice(0, 3)}
              />
            )}
          </Load>
        </section>
      ))}
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l1.1-4.1a8.5 8.5 0 1 1 15.4-4.4Z" />
      <path d="M9 7.5 7.8 8.7c-.5.5-.2 1.5.2 2.3 1.2 2.4 2.9 4.1 5.3 5.1.8.4 1.7.5 2.2 0l1.2-1.2-2.5-2.1-1.1 1.1a8 8 0 0 1-3.1-3.1l1.1-1.1Z" />
    </svg>
  );
}

function Contact({ p }) {
  const tel = p.telepon?.replace(/[^+0-9]/g, "");
  const wa = p.whatsapp?.replace(/\D/g, "").replace(/^0/, "62");

  return (
    <div className="pcContactList">
      {tel && (
        <a
          className="pcContactLink"
          href={`tel:${tel}`}
          aria-label={`Telepon kantor ${p.telepon}`}
        >
          <Icon name="phone" />
          <span>{p.telepon}</span>
        </a>
      )}

      {wa && (
        <a
          className="pcContactLink"
          href={`https://wa.me/${wa}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${p.whatsapp}`}
        >
          <WhatsAppIcon />
          <span>{p.whatsapp}</span>
        </a>
      )}

      {p.email && (
        <a
          className="pcContactLink"
          href={`mailto:${p.email}`}
        >
          <Icon name="mail" />
          <span>{p.email}</span>
        </a>
      )}
    </div>
  );
}

function Profile({ p }) {
  const loc = useLocation();
  useEffect(() => {
    if (!loc.hash) return;
    const id = requestAnimationFrame(() =>
      document
        .getElementById(loc.hash.slice(1))
        ?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, [loc]);

  return (
    <>
      <small className="eyebrow">Profil Panti</small>
      <Title name={p.nama || "Profil"} />
      <p>{p.induk}</p>
      {p.jumlah_anak != null && (
        <p>
          Jumlah anak yang tinggal di panti · <b>{p.jumlah_anak}</b>
        </p>
      )}
      {["Tentang", "Sejarah", "Visi", "Misi"].map((label) => (
        <section
          id={label.toLowerCase()}
          className={"chapter " + label}
          key={label}
        >
          <h2>{label}</h2>
          {label === "Sejarah" && p.sejarah ? (
            <ol className="timeline">
              {p.sejarah
                .split("\n")
                .filter(Boolean)
                .map((line, i) => {
                  const [year, ...detail] = line.split(" — ");
                  return (
                    <li key={i}>
                      {detail.length ? (
                        <>
                          <strong>{year}</strong>
                          {detail.join(" — ")}
                        </>
                      ) : (
                        year
                      )}
                    </li>
                  );
                })}
            </ol>
          ) : ["Visi", "Misi"].includes(label) && p[label.toLowerCase()] ? (
            <ol>
              {p[label.toLowerCase()]
                .split("\n")
                .filter(Boolean)
                .map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
            </ol>
          ) : (
            <p>{p[label.toLowerCase()] || missing}</p>
          )}
        </section>
      ))}
      <Akreditasi p={p} />
      <h2 id="pengurus">Susunan Pengurus</h2>
      <Load paths={["pengurus/"]}>
        {(items) => (
          <Cards empty="Informasi pengurus belum tersedia." items={items} />
        )}
      </Load>
    </>
  );
}
function News() {
  const [params, set] = useSearchParams();
  const q = params.get("q") || "";
  const page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  const urutan = params.get("urutan") === "terlama" ? "terlama" : "terbaru";
  const query = new URLSearchParams({ search: q, urutan, page: String(page) });
  function apply(form) {
    const values = new FormData(form);
    set({ q: values.get("q").trim(), urutan: values.get("urutan"), page: "1" });
  }
  return (
    <>
      <Title name="Berita" />
      <form className="payNewsSort" role="search" onSubmit={(e) => {
        e.preventDefault();
        apply(e.currentTarget);
      }}>
        <input type="search" key={q} name="q" defaultValue={q}
          aria-label="Cari berita" placeholder="Cari judul atau isi berita" />
        <button type="submit">Cari</button>
        <label>Urutkan
          <select name="urutan" value={urutan} onChange={(e) => apply(e.currentTarget.form)}>
            <option value="terbaru">Terbaru</option>
            <option value="terlama">Terlama</option>
          </select>
        </label>
      </form>
      <Load paths={["berita/?" + query.toString()]}>
        {(d) => (
          <>
            <Cards items={d.results} type="berita" empty={q ? "Berita tidak ditemukan." : "Belum ada berita."} />
            <div className="row">
              <button disabled={!d.previous} onClick={() => set({ q, urutan, page: page - 1 })}>Sebelumnya</button>
              <span>Halaman {page}</span>
              <button disabled={!d.next} onClick={() => set({ q, urutan, page: page + 1 })}>Berikutnya</button>
            </div>
          </>
        )}
      </Load>
    </>
  );
}
function Detail({ t }) {
  const { slug } = useParams();
  return (
    <Load paths={[t + "/" + encodeURIComponent(slug) + "/"]}>
      {(x) => (
        <>
          <section className="reading">
            <Link to={"/" + t}>← Semua {t}</Link>
            <Title name={x.judul || x.nama} desc={x.ringkasan} />
            {x.tanggal && date(x.tanggal)}
            <Photo x={x} />
            <p>{x.isi || x.deskripsi || x.ringkasan}</p>
          </section>
          {t === "berita" && (
            <>
              <h2>Berita lainnya</h2>
              <Load paths={["berita/"]}>
                {(d) => (
                  <Cards
                    items={d.results.filter((a) => a.id !== x.id).slice(0, 3)}
                    type={t}
                  />
                )}
              </Load>
            </>
          )}
        </>
      )}
    </Load>
  );
}
function Form({ mode, item = {}, done }) {
  const [errors, set] = useState({}),
    [busy, wait] = useState(false);
  const login = mode === "masuk",
    contact = mode === "kontak";
  const fields = login
    ? ["username", "password"]
    : contact
      ? ["nama", "email", "subjek", "pesan"]
      : ["judul", "ringkasan", "isi", "tanggal", "status", "gambar", "kredit"];
  async function send(e) {
    e.preventDefault();
    const form = e.target,
      data = new FormData(form);
    wait(true);
    set({});
    if (!data.get("gambar")?.size) data.delete("gambar");
    try {
      if (login) {
        sessionStorage.token = (await api("auth/token/", "POST", data)).token;
        done();
      } else if (contact) {
        await api("pesan/", "POST", data);
        form.reset();
        set({ success: "Pesan berhasil dikirim." });
      } else {
        await api(
          "kelola/berita/" + (item.id ? item.id + "/" : ""),
          item.id ? "PATCH" : "POST",
          data,
        );
        done();
      }
    } catch (err) {
      set({
        ...err.data,
        info:
          err.status === 429
            ? "Batas pengiriman tercapai. Coba lagi nanti."
            : login && err.status
              ? "Periksa akun dan kata sandi staf."
              : err.status === 400
                ? "Periksa isian formulir."
                : "Permintaan gagal. Silakan coba lagi.",
      });
    } finally {
      wait(false);
    }
  }
  return (
    <form className="panel" noValidate onSubmit={send}>
      {contact && <h2>Kirim Pesan</h2>}
      {fields.map((k) => (
        <label key={k}>
          {{
            username: "Nama pengguna",
            password: "Kata sandi",
            kredit: "Kredit foto",
            tanggal: "Tanggal terbit",
          }[k] || k}
          {k === "status" ? (
            <select name={k} defaultValue={item.status}>
              <option value="draf">Draf</option>
              <option value="terbit">Terbit</option>
            </select>
          ) : ["isi", "pesan", "ringkasan"].includes(k) ? (
            <textarea
              name={k}
              defaultValue={item[k]}
              placeholder={k === "pesan" ? "Minimal 20 karakter" : undefined}
            />
          ) : k === "gambar" ? (
            <input type="file" name={k} accept="image/*" />
          ) : (
            <input
              type={
                { tanggal: "date", email: "email", password: "password" }[k] ||
                "text"
              }
              name={k}
              defaultValue={item[k]}
            />
          )}
          <span role="alert">{errors[k]}</span>
        </label>
      ))}
      <button disabled={busy}>
        {busy
          ? "Memproses…"
          : login
            ? "Masuk"
            : contact
              ? "Kirim pesan"
              : "Simpan berita"}
      </button>
      <p role="alert">{errors.info}</p>
      <b role="status">{errors.success}</b>
    </form>
  );
}
const sections = {
  sorotan: ["Foto sorotan", "nama gambar kredit urutan aktif"],
  profil: [
    "Profil & kontak",
    "nama singkat jenis induk tagline tentang sejarah visi misi alamat jam telepon whatsapp email jumlah_anak label1 nilai1 label2 nilai2 label3 nilai3 hero kredit akreditasi_predikat akreditasi_lembaga akreditasi_nomor akreditasi_mulai akreditasi_sampai akreditasi_gambar",
  ],
  agenda: ["Agenda", "nama mulai tempat keterangan"],
  rutin: ["Kegiatan rutin", "nama kategori frekuensi urutan aktif"],
  pengurus: ["Pengurus", "nama jabatan periode urutan foto"],
  layanan: ["Program", "nama ringkasan deskripsi urutan gambar kredit"],
  berita: ["Berita", "judul tanggal status ringkasan isi gambar kredit"],
  tautan: ["Tautan", "nama url urutan"],
  pesan: ["Pesan masuk", ""],
};
const captions = {
  akreditasi_gambar: "Foto sertifikat akreditasi (maks. 4 MB)",
  akreditasi_predikat: "Predikat akreditasi",
  akreditasi_lembaga: "Lembaga penerbit akreditasi",
  akreditasi_nomor: "Nomor sertifikat akreditasi",
  akreditasi_mulai: "Tanggal mulai akreditasi",
  akreditasi_sampai: "Masa berlaku akreditasi sampai",
  kategori: "Kategori",
  frekuensi: "Frekuensi (boleh kosong)",
  aktif: "Tampilan di website",
  nama: "Nama",
  singkat: "Nama singkat",
  induk: "Organisasi induk",
  jenis: "Jenis lembaga",
  jam: "Jam pelayanan",
  jumlah_anak: "Jumlah anak yang tinggal di panti",
  mulai: "Tanggal dan jam mulai (WIB)",
  urutan: "Urutan tampil",
  tanggal: "Tanggal terbit",
  url: "Alamat tautan",
  hero: "Foto utama",
  kredit: "Kredit foto",
  foto: "Foto pengurus",
  label1: "Label statistik 1",
  label2: "Label statistik 2",
  label3: "Label statistik 3",
  nilai1: "Nilai statistik 1",
  nilai2: "Nilai statistik 2",
  nilai3: "Nilai statistik 3",
};
const choices = {
  kategori: [
    "Pelayanan dan pendidikan",
    "Kesehatan, olahraga, dan kesenian",
    "Pembinaan mental dan spiritual",
    "Pendidikan dan kewirausahaan",
  ],
  jenis: [
    "PRM",
    "AUM pendidikan",
    "AUM kesehatan",
    "AUM sosial",
    "AUM ekonomi",
    "AUM lainnya",
  ],
  status: ["draf", "terbit"],
};
function Editor({ section, item, done, cancel }) {
  const [busy, wait] = useState(false),
    [errors, show] = useState({});
  async function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    for (const key of ["hero", "gambar", "foto", "akreditasi_gambar"]) {
      if (!data.get(key)?.size) data.delete(key);
      if (data.has("clear_" + key)) {
        data.set(key, "");
        data.delete("clear_" + key);
      }
    }
    if (data.get("mulai")) data.set("mulai", data.get("mulai") + "+07:00");
    if (data.get("urutan") === "") data.set("urutan", "0");
    wait(true);
    show({});
    try {
      await api(
        "kelola/" + section + "/" + (item.id ? item.id + "/" : ""),
        item.id ? "PATCH" : "POST",
        data,
      );
      done();
    } catch (err) {
      show({
        ...err.data,
        info:
          err.data?.detail ||
          err.data?.non_field_errors?.join(" ") ||
          "Belum tersimpan. Periksa isian dan koneksi.",
      });
    } finally {
      wait(false);
    }
  }
  return (
    <form className="panel" onSubmit={submit}>
      <h2>
        {item.id ? "Ubah" : "Tambah"} {sections[section][0]}
      </h2>
      {sections[section][1].split(" ").map((k) => {
        let value = item[k] ?? "";
        const inputType =
          {
            mulai: "datetime-local",
            tanggal: "date",
            akreditasi_mulai: "date",
            akreditasi_sampai: "date",
            email: "email",
            url: "url",
            urutan: "number",
            jumlah_anak: "number",
          }[k] || "text";
        if (k === "mulai" && value)
          value = new Date(Date.parse(value) + 7 * 3600000)
            .toISOString()
            .slice(0, 16);
        const long = [
          "tentang",
          "sejarah",
          "visi",
          "misi",
          "deskripsi",
          "keterangan",
          "ringkasan",
          "isi",
        ].includes(k);
        const photo = ["foto", "gambar", "hero", "akreditasi_gambar"].includes(k);
        return (
          <div
            key={k}
            className={
              long ||
              photo ||
              [
                "nama",
                "judul",
                "url",
                "alamat",
                "kredit",
                "tagline",
                "jumlah_anak",
              ].includes(k)
                ? "wide"
                : ""
            }
          >
            <label>
              {section === "sorotan" && k === "nama" ? "Judul atau deskripsi foto" : captions[k] || k}
              {k === "aktif" ? (
                <select name={k} defaultValue={String(item.aktif ?? true)}>
                  <option value="true">Tampilkan</option>
                  <option value="false">Sembunyikan</option>
                </select>
              ) : choices[k] ? (
                <select name={k} defaultValue={value || choices[k][0]}>
                  {value && !choices[k].includes(value) && <option>{value}</option>}
                  {choices[k].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              ) : photo ? (
                <>
                  <input type="file" name={k} accept="image/*" />
                  {value && <img src={value} width="100" alt="Foto saat ini" />}
                </>
              ) : long ? (
                <textarea name={k} defaultValue={value} />
              ) : (
                <input
                  type={inputType}
                  min={inputType === "number" ? 0 : undefined}
                  name={k}
                  defaultValue={value}
                  required={[
                    "nama",
                    "mulai",
                    "url",
                    "judul",
                    "tanggal",
                  ].includes(k)}
                />
              )}
              {["visi", "misi", "sejarah"].includes(k) && (
                <small>Satu poin per baris</small>
              )}
              {k === "jumlah_anak" && (
                <small>
                  Hanya angka total. Kosongkan untuk menyembunyikan.
                </small>
              )}
              <span role="alert">{errors[k]}</span>
            </label>
            {photo && value && section !== "sorotan" && (
              <label className="remove">
                <input type="checkbox" name={"clear_" + k} /> Hapus foto saat
                ini
              </label>
            )}
          </div>
        );
      })}
      <p role="alert">{errors.info}</p>
      <div className="editorEnd">
        <button disabled={busy}>
          {busy ? "Menyimpan…" : "Simpan perubahan"}
        </button>
        <button type="button" disabled={busy} onClick={cancel}>
          Batal
        </button>
      </div>
    </form>
  );
}
const adminNames = {
  sorotan: "Foto sorotan",
  home: "Ringkasan",
  profil: "Profil & kontak",
  pengurus: "Pengurus",
  layanan: "Program",
  berita: "Berita",
  agenda: "Agenda",
  rutin: "Kegiatan rutin",
  tautan: "Tautan",
  pesan: "Pesan masuk",
};
const adminIcon = {
  sorotan: "palette",
  home: "layout-dashboard",
  profil: "building-2",
  pengurus: "users",
  layanan: "book-open",
  berita: "newspaper",
  agenda: "calendar-days",
  rutin: "clock",
  tautan: "link",
  pesan: "inbox",
};
const wib = (x) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" }).format(x);
const published = (x) =>
  x.status === "draf"
    ? "Draf"
    : x.tanggal > wib(new Date())
      ? "Terjadwal"
      : "Terbit";
function Badge({ text }) {
  return (
    <span
      className={
        "badgeAdmin " +
        (text === "Terbit" || text === "Mendatang"
          ? "live"
          : text === "Draf" || text === "Selesai"
            ? "past"
            : "later")
      }
    >
      {text}
    </span>
  );
}
function Thumb({ row, kind }) {
  const url = row.gambar || row.foto;
  return url ? (
    <img className="thumb" src={url} alt="" />
  ) : (
    <span className="thumb">
      <Icon name={adminIcon[kind]} />
    </span>
  );
}
function Summary({ db, open }) {
  const upcoming = db.agenda
    .filter((x) => Date.parse(x.mulai) >= Date.now())
    .sort((a, b) => Date.parse(a.mulai) - Date.parse(b.mulai));
  const unread = db.pesan.filter((x) => !x.dibaca).length;
  return (
    <>
      <div className="metrics">
        {[
          ["berita", "Total berita", db.berita.length],
          ["agenda", "Agenda mendatang", upcoming.length],
          ["layanan", "Program", db.layanan.length],
          ["pesan", "Pesan belum dibaca", unread],
        ].map(([id, name, n]) => (
          <button className={"metric " + id} key={id} onClick={() => open(id)}>
            <span className="square">
              <Icon name={adminIcon[id]} />
            </span>
            <span>
              {name}
              <b>{n}</b>
            </span>
            <Icon name="arrow-up-right" />
          </button>
        ))}
      </div>
      <div className="overview">
        <div className="box">
          <div className="bar">
            <h2>Berita terbaru</h2>
            <button className="quiet" onClick={() => open("berita")}>
              Lihat semua <Icon name="arrow-right" />
            </button>
          </div>
          {db.berita.slice(0, 5).map((x) => (
            <button
              className="story"
              key={x.id}
              title="Ubah berita"
              onClick={() => open("berita", x)}
            >
              <Thumb row={x} kind="berita" />
              <span>
                <b>{x.judul}</b>
                <small>{date(x.tanggal)}</small>
              </span>
              <Badge text={published(x)} />
            </button>
          ))}
          {!db.berita.length && <p className="noData">Belum ada berita.</p>}
        </div>
        <div className="box">
          <div className="bar">
            <h2>Agenda terdekat</h2>
            <button className="quiet" onClick={() => open("agenda")}>
              Semua <Icon name="arrow-right" />
            </button>
          </div>
          {upcoming.length ? (
            upcoming.slice(0, 3).map((x) => (
              <button
                className="story"
                key={x.id}
                onClick={() => open("agenda", x)}
              >
                <span className="square">
                  <Icon name="calendar-days" />
                </span>
                <span>
                  <b>{x.nama}</b>
                  <small>{date(x.mulai)} WIB</small>
                </span>
              </button>
            ))
          ) : (
            <div className="vacant">
              <span className="square">
                <Icon name="calendar-days" />
              </span>
              <b>Belum ada agenda</b>
              <span>Agenda mendatang akan tampil di sini.</span>
              <button className="secondary" onClick={() => open("agenda", {})}>
                <Icon name="plus" />
                Tambah agenda
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="box shortcuts">
        <h2>Akses cepat</h2>
        <div>
          {[
            ["profil", "Ubah profil", db.profil],
            ["layanan", "Tambah program", {}],
            ["pengurus", "Tambah pengurus", {}],
            ["pesan", "Buka pesan", null],
          ].map(([id, title, x]) => (
            <button key={id} onClick={() => open(id, x)}>
              <Icon name={adminIcon[id]} />
              {title}
              <Icon name="chevron-right" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
function Records({ rows, section, edit, action, busy }) {
  const [q, query] = useState(""),
    [filter, select] = useState(""),
    [page, move] = useState(1);
  const news = section === "berita",
    agenda = section === "agenda",
    mail = section === "pesan";
  const status = (x) =>
    news
      ? published(x)
      : agenda
        ? Date.parse(x.mulai) >= Date.now()
          ? "Mendatang"
          : "Selesai"
        : mail
          ? x.dibaca
            ? "Dibaca"
            : "Belum dibaca"
          : "";
  const list = rows.filter(
    (x) =>
      (!filter || status(x) === filter) &&
      [
        x.judul,
        x.nama,
        x.jabatan,
        x.subjek,
        x.email,
        x.url,
        x.tempat, x.kategori, x.frekuensi, x.ringkasan,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const pages = Math.max(1, Math.ceil(list.length / 8)),
    current = Math.min(page, pages),
    shown = list.slice((current - 1) * 8, current * 8);
  return (
    <div className="box records">
      <div className="bar">
        <h2>
          {adminNames[section]} <span className="count">{list.length}</span>
        </h2>
        <div className="filters">
          <div>
            <Icon name="search" />
            <input
              type="search"
              aria-label="Cari data"
              value={q}
              onChange={(e) => {
                query(e.target.value);
                move(1);
              }}
              placeholder={"Cari " + adminNames[section].toLowerCase() + "…"}
            />
          </div>
          {(agenda || news || mail) && (
            <select
              aria-label="Filter status"
              value={filter}
              onChange={(e) => {
                select(e.target.value);
                move(1);
              }}
            >
              <option value="">Semua status</option>
              {(news
                ? ["Terbit", "Draf", "Terjadwal"]
                : agenda
                  ? ["Mendatang", "Selesai"]
                  : ["Dibaca", "Belum dibaca"]
              ).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
        </div>
      </div>
      {!shown.length ? (
        <p className="noData">
          {rows.length
            ? "Tidak ada hasil yang cocok."
            : "Belum ada " + adminNames[section].toLowerCase() + "."}
        </p>
      ) : mail ? (
        shown.map((x) => (
          <div className="letter" key={x.id}>
            <Badge text={status(x)} />
            <h3>{x.subjek}</h3>
            <small>
              {x.nama} · {x.email} · {date(x.dikirim)} WIB
            </small>
            <p>{x.pesan}</p>
            {!x.dibaca && (
              <button disabled={busy} onClick={() => action(x)}>
                Tandai sudah dibaca
              </button>
            )}
          </div>
        ))
      ) : (
        <div className="tableFrame">
          <table>
            <thead>
              <tr>
                <th>{news ? "Judul berita" : "Nama"}</th>
                <th>
                  {news
                    ? "Tanggal terbit"
                    : agenda
                      ? "Waktu mulai"
                      : section === "pengurus"
                        ? "Jabatan"
                        : section === "tautan"
                          ? "URL"
                          : section === "sorotan" ? "Urutan dan status" : section === "rutin" ? "Frekuensi dan status" : "Ringkasan"}
                </th>
                {(news || agenda) && <th>Status</th>}
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((x) => (
                <tr key={x.id}>
                  <td>
                    <div className="recordName">
                      <Thumb row={x} kind={section} />
                      <b>{section === "rutin" && <><small>{x.kategori}</small><br /></>}{x.judul || x.nama}</b>
                    </div>
                  </td>
                  <td>
                    {news
                      ? date(x.tanggal)
                      : agenda
                        ? date(x.mulai) + " WIB"
                         : section === "sorotan"
                          ? <>{x.urutan} · {x.aktif ? "Tampil" : "Tersembunyi"}</>
                          : section === "rutin" ? <>{x.frekuensi || "Belum ditentukan"}<br />
                              <small>{x.aktif ? "Tampil" : "Tersembunyi"} · Urutan {x.urutan}</small></>
                          : x.jabatan || x.url || x.ringkasan || "—"}
                  </td>
                  {(news || agenda) && (
                    <td>
                      <Badge text={status(x)} />
                    </td>
                  )}
                  <td>
                    <div className="tools">
                      <button
                        aria-label={"Ubah " + (x.judul || x.nama)}
                        title="Ubah"
                        onClick={() => edit(x)}
                      >
                        <Icon name="pencil" />
                      </button>
                      <button
                        disabled={busy}
                        aria-label={"Hapus " + (x.judul || x.nama)}
                        title="Hapus"
                        onClick={() => action(x)}
                      >
                        <Icon name="trash-2" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <div className="bar">
          <button
            className="secondary"
            disabled={current === 1}
            onClick={() => move(current - 1)}
          >
            Sebelumnya
          </button>
          {current} / {pages}
          <button
            className="secondary"
            disabled={current === pages}
            onClick={() => move(current + 1)}
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  );
}
function Dashboard() {
  const go = useNavigate();
  const [section, tab] = useState("home"),
    [item, edit] = useState(null),
    [version, bump] = useState(0),
    [note, msg] = useState(""),
    [menu, toggle] = useState(false),
    [busy, wait] = useState(false);
  const home = section === "home",
    profile = section === "profil",
    mail = section === "pesan";
  const keys = home
    ? ["profil", "berita", "layanan", "agenda", "pesan"]
    : [section];
  const safe = () =>
    !item || confirm("Tinggalkan perubahan yang belum disimpan?");
  function open(key, x = null) {
    if (!safe()) return;
    tab(key);
    edit(x);
    toggle(false);
    msg("");
    window.scrollTo(0, 0);
  }
  function done(text) {
    edit(null);
    bump((v) => v + 1);
    msg(text);
    window.scrollTo(0, 0);
  }
  async function action(x) {
    if (!mail && !confirm("Hapus “" + (x.judul || x.nama) + "”?")) return;
    wait(true);
    try {
      await api(
        "kelola/" + section + "/" + x.id + "/",
        mail ? "PATCH" : "DELETE",
        mail ? { dibaca: true } : undefined,
      );
      done(mail ? "Pesan ditandai sudah dibaca." : "Data dihapus.");
    } catch {
      msg("Perubahan gagal disimpan. Coba lagi.");
    } finally {
      wait(false);
    }
  }
  async function logout() {
    if (!safe()) return;
    try {
      await api("auth/logout/", "POST");
    } catch {
      alert("Token server belum dicabut.");
    }
    sessionStorage.removeItem("token");
    go("/masuk", { replace: true });
  }
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  if (!sessionStorage.token) return <Navigate replace to="/masuk" />;
  return (
    <div className="adminUI">
      {menu && (
        <button
          className="shade"
          aria-label="Tutup navigasi"
          onClick={() => toggle(false)}
        />
      )}
      <div id="side" className={"side " + (menu ? "shown" : "")}>
        <div className="identity">
          <img src="/logo-paypa.webp" alt="" />
          <div>
            PAYPA<small>Kottabarat</small>
          </div>
          <button
            className="drawerBtn"
            aria-label="Tutup menu"
            onClick={() => toggle(false)}
          >
            <Icon name="x" />
          </button>
        </div>
        {[
          ["Menu utama", "home", "berita", "sorotan", "agenda", "rutin", "layanan", "pesan"],
          ["Lembaga", "profil", "pengurus", "tautan"],
        ].map(([group, ...ids]) => (
          <div key={group}>
            <div className="groupName">{group}</div>
            {ids.map((id) => (
              <button
                key={id}
                aria-current={section === id ? "page" : undefined}
                onClick={() => open(id)}
              >
                <Icon name={adminIcon[id]} />
                {adminNames[id]}
              </button>
            ))}
          </div>
        ))}
        <div className="bottomNav">
          <a href="/" target="_blank" rel="noopener noreferrer">
            <Icon name="external-link" />
            Lihat website
          </a>
          <button onClick={logout}>
            <Icon name="log-out" />
            Keluar
          </button>
        </div>
      </div>
      <div className="adminBody">
        <div className="topline">
          <button
            className="drawerBtn"
            aria-label="Buka menu"
            aria-controls="side"
            aria-expanded={menu}
            onClick={() => toggle(true)}
          >
            <Icon name="menu" />
          </button>
          <span>Panel admin</span>
          <Icon name="chevron-right" />
          <b>{adminNames[section]}</b>
          <button
            className="mini"
            aria-label="Buka pesan masuk"
            onClick={() => open("pesan")}
          >
            <Icon name="inbox" />
          </button>
          <span className="avatar">
            <Icon name="user-round" />
          </span>
          <b className="roleName">Pengurus</b>
        </div>
        <div className="canvas">
          <Load
            key={version}
            paths={keys.map(
              (k) => "kelola/" + k + "/" + (k === "profil" ? "1/" : ""),
            )}
          >
            {(...res) => {
              const db = Object.fromEntries(keys.map((k, i) => [k, res[i]]));
              const x = db[section];
              return (
                <>
                  <div className="headingAdmin">
                    <div>
                      <Title
                        name={
                          home ? "Ringkasan dashboard" : adminNames[section]
                        }
                      />
                      <p>
                        {home
                          ? new Intl.DateTimeFormat("id-ID", {
                              dateStyle: "full",
                              timeZone: "Asia/Jakarta",
                            }).format(new Date())
                          : {
                              sorotan: "Gunakan foto lanskap tanpa identitas anak. Urutan terkecil tampil lebih dulu.",
                              agenda: "Waktu kegiatan menggunakan WIB.",
  rutin: "Atur kegiatan tanpa tanggal. Gunakan urutan kecil untuk tampil lebih awal.",
                              berita:
                                "Kelola berita terbit, terjadwal, dan draf.",
                              pengurus:
                                "Kelola jabatan, periode, dan urutan tampil.",
                              layanan: "Kelola program yang tampil di website.",
                              profil:
                                "Perbarui informasi panti dan kontak resmi.",
                              tautan: "Kelola tautan di bagian bawah website.",
                              pesan: "Pesan dari formulir kontak website.",
                            }[section]}
                      </p>
                    </div>
                    {!item && !mail && (
                      <button
                        onClick={() =>
                          open(home ? "berita" : section, profile ? x : {})
                        }
                      >
                        <Icon name={profile ? "pencil" : "plus"} />
                        {profile
                          ? "Ubah profil"
                          : "Tambah " +
                            (home
                              ? "berita"
                              : adminNames[section].toLowerCase())}
                      </button>
                    )}
                  </div>
                  {note && (
                    <p role="status" className="feedback">
                      {note}
                    </p>
                  )}
                  {home ? (
                    <Summary db={db} open={open} />
                  ) : item ? (
                    <Editor
                      section={section}
                      item={item}
                      done={() => done("Perubahan tersimpan.")}
                      cancel={() => open(section)}
                    />
                  ) : profile ? (
                    <div className="box profileCard">
                      {x.hero && <img src={x.hero} alt="Gedung panti" />}
                      <h2>{x.nama}</h2>
                      <p>{x.tentang}</p>
                      <dl>
                        {[
                          ["Alamat", x.alamat],
                          ["Telepon", x.telepon],
                          ["Email", x.email],
                          ["Jam pelayanan", x.jam],
                          ["Jumlah anak", x.jumlah_anak],
                          ["Visi", x.visi],
                          ["Misi", x.misi],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <dt>{k}</dt>
                            <dd>{v ?? missing}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : (
                    <Records
                      key={section}
                      section={section}
                      rows={x}
                      edit={(v) => open(section, v)}
                      action={action}
                      busy={busy}
                    />
                  )}
                </>
              );
            }}
          </Load>
        </div>
      </div>
    </div>
  );
}
// Social icons from Simple Icons (CC0). Only show links configured by staff.
const socialPaths = {
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  tiktok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
};
function network(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();
    const domain = [
      "facebook.com",
      "instagram.com",
      "x.com",
      "twitter.com",
      "youtube.com",
      "youtu.be",
      "tiktok.com",
    ].find((d) => host === d || host.endsWith("." + d));
    return domain
      ? { "twitter.com": "x", "youtu.be": "youtube" }[domain] ||
          domain.split(".")[0]
      : null;
  } catch {
    return null;
  }
}
const mainPlace =
  "Panti Asuhan Yatim Putri Aisyiyah Cabang Kottabarat, Jl. Sam Ratulangi No. 38, Manahan, Surakarta";
const placeId = "ChIJX66ktSgUei4RmVUXW7tHuIs";
function mapDestination(p) {
  const address = (p.alamat || "").trim();
  if (
    !address ||
    address === p.nama ||
    /panti asuhan.*aisyiyah.*kotta/i.test(address) ||
    /sam\s*ratulangi.*\b38\b/i.test(address)
  )
    return mainPlace;
  return address;
}
function mapUrl(p) {
  const place = mapDestination(p);
  return (
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(place) +
    (place === mainPlace ? "&query_place_id=" + placeId : "")
  );
}
function LocationMap({ p }) {
  const place = mapDestination(p);
  const query = encodeURIComponent(place);
  const maps = mapUrl(p);
  const route =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    query +
    (place === mainPlace ? "&destination_place_id=" + placeId : "");
  return (
    <section className="payMap" aria-label="Lokasi panti">
      <h3>
        <Icon name="map-pin" />
        Lokasi panti
      </h3>
      {place === mainPlace && (
        <p>Jl. Samratulangi No.38, Manahan, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57139.</p>
      )}
      <iframe
        title={"Lokasi " + (p.singkat || p.nama || "panti")}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={
          "https://www.google.com/maps?q=" + query + "&hl=id&z=17&output=embed"
        }
      />
      <div className="mapActions">
        <a
          href={route}
          target="_blank"
          rel="noopener noreferrer"
          className="button"
        >
          <Icon name="arrow-up-right" />
          Petunjuk Arah
        </a>
        <a href={maps} target="_blank" rel="noopener noreferrer">
          Buka Google Maps <Icon name="external-link" />
        </a>
      </div>
    </section>
  );
}

function PublicFooter({ p, links }) {
  const social = links.filter((x) => network(x.url));
  const related = links.filter((x) => !network(x.url));
  const tel = p.telepon?.replace(/[^+0-9]/g, "");
  const wa = p.whatsapp?.replace(/\D/g, "").replace(/^0/, "62");
  const brand = p.singkat || p.nama;
  const maps = mapUrl(p);
  return (
    <footer className="payFooter">
      <div className="pfGrid">
        <div className="pfBrand">
          <Link to="/" className="pfIdentity">
            <img src="/logo-paypa.webp" alt="Logo PAYPA Kottabarat" />
            <span>
              {brand}
              <small>{p.nama !== brand ? p.nama : p.induk}</small>
            </span>
          </Link>
          <div className="pfAddress">
            {p.alamat && (
              <a href={maps} target="_blank" rel="noopener noreferrer">
                <Icon name="map-pin" />
                <span>{p.alamat}</span>
              </a>
            )}
            {tel && (
              <a href={"tel:" + tel}>
                <Icon name="phone" />
                {p.telepon}
              </a>
            )}
            {wa && (
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi melalui WhatsApp"
              >
                <WhatsAppIcon />
                {p.whatsapp}
              </a>
            )}
            {p.email && (
              <a href={"mailto:" + p.email}>
                <Icon name="mail" />
                <span>{p.email}</span>
              </a>
            )}
            {p.jam && (
              <span className="pfHours">
                <Icon name="clock" />
                {p.jam}
              </span>
            )}
          </div>
          {social.length > 0 && (
            <div className="pfSocial">
              {social.map((x) => (
                <a
                  key={x.id}
                  aria-label={x.nama}
                  title={x.nama}
                  href={x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d={socialPaths[network(x.url)]} />
                  </svg>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="pfCol">
          <h3>Jelajahi</h3>
          <Link to="/profil">Profil panti</Link>
          <Link to="/layanan">Program</Link>
          <Link to="/berita">Berita</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/kontak">Kontak</Link>
        </div>
        <div className="pfCol">
          <h3>Tentang kami</h3>
          <Link to="/profil#sejarah">Sejarah</Link>
          <Link to="/profil#visi">Visi dan misi</Link>
          <Link to="/profil#pengurus">Pengurus</Link>
        </div>
        <div className="pfCol pfRelated">
          <h3>Tautan terkait</h3>
          {related.map((x) => (
            <a
              key={x.id}
              href={x.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {x.nama}
              <Icon name="arrow-up-right" />
            </a>
          ))}
          <Link
            className="pfLogin"
            to={sessionStorage.token ? "/kelola" : "/masuk"}
          >
            <Icon name="log-in" />
            Ruang pengurus
          </Link>
        </div>
      </div>
      <div className="pfBase">
        <strong>
          © {new Date().getFullYear()} {brand}
        </strong>
        <p>Logo PAYPA Kottabarat: disediakan untuk proyek tugas ini.</p>
        {p.kredit && <p>{p.kredit}</p>}
        <p>
          Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis
          Framework dan bukan website resmi {p.nama}.
        </p>
      </div>
    </footer>
  );
}

function App() {
  const loc = useLocation(),
    go = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc]);
  if (/^\/kelola\/?$/i.test(loc.pathname)) return <Dashboard />;
  return (
    <Load paths={["profil/", "tautan/"]}>
      {(p, links) => (
        <>
          <SiteHeader p={p} />
          <main
            className={
              loc.pathname === "/"
                ? "home"
                : loc.pathname.slice(1).split("/")[0]
            }
          >
            <Routes location={loc} key={loc.pathname}>
              <Route path="/" element={<Home p={p} />} />
              <Route path="/profil" element={<Profile p={p} />} />
              <Route path="/berita" element={<News />} />
              <Route
                path="/layanan"
                element={
                  <>
                    <Title name="Program & layanan" />
                    <Load paths={["layanan/"]}>
                      {(items) => <Cards items={items} type="layanan" />}
                    </Load>
                  </>
                }
              />
              {["layanan", "berita"].map((t) => (
                <Route
                  key={t}
                  path={"/" + t + "/:slug"}
                  element={<Detail t={t} />}
                />
              ))}
              <Route
                path="/agenda"
                element={
                  <>
                    <Title name="Agenda dan Kegiatan" />
                    <Load paths={["rutin/"]}>
                      {(rows) => <RutinPAY rows={rows} />}
                    </Load>
                    {["akan-datang", "selesai"].map((t, i) => (
                      <section key={t}>
                        <h2>{i ? "Sudah terlaksana" : "Akan datang"}</h2>
                        <Load paths={["agenda/?waktu=" + t]}>
                          {(items) => (
                            <Cards
                              empty={
                                i
                                  ? "Belum ada arsip agenda publik."
                                  : "Belum ada agenda yang diumumkan. Hubungi sekretariat untuk informasi kunjungan."
                              }
                              items={items}
                            />
                          )}
                        </Load>
                      </section>
                    ))}
                  </>
                }
              />
              <Route
                path="/kontak"
                element={
                  <>
                    <Title name="Hubungi kami" />
                    <div className="split">
                      <div>
                        <h2>Informasi Sekretariat</h2>

                        <h3>
                          <Icon name="map-pin" />
                          Alamat
                        </h3>

                        <div className="contact-detail">
                          <a
                            href={mapUrl(p)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="alamat-link"
                          > 
                            {p.alamat || missing}
                          </a>
                        </div>
                        <h3>
                          <Icon name="clock" />
                          Jam layanan
                        </h3>
                        <div className="contact-detail">
                          {p.jam || "Silakan hubungi sekretariat sebelum berkunjung."}
                        </div>

                        <h3>
                          <Icon name="phone" />
                          Kontak resmi
                        </h3>
                        <div className="contact-detail">
                          <Contact p={p} />
                        </div>

                        <LocationMap p={p} />
                      </div>

                      <Form mode="kontak" />
                    </div>
                  </>
                }
              />
              <Route
                path="/masuk"
                element={
                  <>
                    <img src="/logo-paypa.webp" alt="" width="60" />
                    <Title name="Masuk pengurus" />
                    <Form mode="masuk" done={() => go("/kelola")} />
                  </>
                }
              />

              <Route path="*" element={<Missing />} />
            </Routes>
          </main>
          {loc.pathname === "/" && (
            <aside>
              <div>
                <h2>Hubungi {p.singkat}</h2>
                <p>{p.jam}</p>
              </div>
              <Link className="button" to="/kontak">
                <Icon name="mail" />
                Hubungi Kami
              </Link>
            </aside>
          )}
          <PublicFooter p={p} links={links} />
        </>
      )}
    </Load>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);


function RutinPAY({ rows }) {
  if (!rows.length) return null;
  const groups = new Map();
  for (const row of rows) {
    if (!groups.has(row.kategori)) groups.set(row.kategori, []);
    groups.get(row.kategori).push(row);
  }
  const icons = ["graduation-cap", "bike", "moon-star", "scissors"];
  return (
    <section className="payRoutine">
      <h2>Kegiatan Rutin</h2>
      <div className="payRoutineGrid">
        {[...groups].map(([name, items]) => (
          <article key={name}>
            <h3>
              <span><Icon name={icons[choices.kategori.indexOf(name)] || "clock"} /></span>
              {name}
            </h3>
            <dl>
              {items.map((x) => (
                <div key={x.id}>
                  <dt>{x.nama}</dt>
                  <dd>{x.frekuensi || "Belum ditentukan"}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
