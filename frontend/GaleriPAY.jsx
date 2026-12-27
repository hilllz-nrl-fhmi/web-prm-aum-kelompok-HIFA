import React, { useEffect, useRef, useState } from "react";
import "./sorotan.css";

export default function GaleriPAY({ api }) {
  const [photos, setPhotos] = useState([]);
  useEffect(() => {
    let active = true;
    api("sorotan/").then(rows => {
      if (active && Array.isArray(rows)) setPhotos(rows.filter(x => x.gambar));
    }).catch(() => { /* Beranda tetap tersedia saat galeri belum siap. */ });
    return () => { active = false; };
  }, [api]);
  return photos.length ? <Spotlight photos={photos} /> : null;
}

function Spotlight({ photos }) {
  const n = photos.length;
  const [index, setIndex] = useState(0);
  const [paused, pause] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hover, setHover] = useState(false);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef(null);
  const start = useRef(null);
  const dragged = useRef(false);
  const wrap = i => ((i % n) + n) % n;
  const current = photos[wrap(index)];
  const step = d => setIndex(i => i + d);

  useEffect(() => {
    if (n < 2 || paused || hover || zoom) return;
    const timer = setTimeout(() => setIndex(i => i + 1), 2000);
    return () => clearTimeout(timer);
  }, [n, paused, hover, zoom, index]);

  function swipe(e) {
    if (!start.current || n < 2) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      dragged.current = true;
      step(dx < 0 ? 1 : -1);
    }
  }
  function arrows(e) {
    if (n < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }
  const controls = n > 1 && (
    <>
      <button aria-label="Foto sebelumnya" onClick={() => step(-1)}>‹</button>
      <span>{wrap(index) + 1} / {n}</span>
      <button aria-label="Foto berikutnya" onClick={() => step(1)}>›</button>
    </>
  );
  return (
    <section className="paySpot" aria-label="Sorotan foto" aria-roledescription="karusel"
      onKeyDown={arrows}
      onFocus={e => { if (!dialog.current?.open && e.target.matches(":focus-visible")) pause(true); }}>
      <div
        className="psStage"
        onPointerEnter={e => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onPointerDown={e => {
          dragged.current = false;
          start.current = {
            x: e.clientX,
            y: e.clientY
          };
        }}
        onPointerUp={swipe}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        {(n === 1 ? [0] : [-2,-1,0,1,2]).map(offset => {
          const photo = photos[wrap(index + offset)];
          return (
            <button className="psCard" key={index + offset}
              data-side={Math.abs(offset)} style={{ "--slot": offset }}
              tabIndex={offset === 0 ? 0 : -1} aria-hidden={offset !== 0}
              aria-label={"Perbesar foto " + photo.nama}
              onClick={e => {
                if (dragged.current && e.detail) return;
                step(offset);
                setZoom(true);
                dialog.current.showModal();
              }}>
              <img src={photo.gambar} alt="" draggable="false" />
              <span>{photo.nama}</span>
            </button>
          );
        })}
      </div>
      <div className="psBar">
        {controls}
        {n > 1 && <button onClick={() => pause(!paused)}
          aria-label={paused ? "Putar otomatis" : "Jeda otomatis"}
          title={paused ? "Putar otomatis" : "Jeda otomatis"}>{paused ? "▶︎" : "Ⅱ"}</button>}
        {current.kredit && <small>{current.kredit}</small>}
      </div>
      <dialog ref={dialog} aria-label="Pratinjau foto" onClose={() => setZoom(false)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div>
          <img src={current.gambar} alt={current.nama} />
          <p>{current.nama}</p>
          {current.kredit && <small>{current.kredit}</small>}
          <div className="psBar">{controls}
            <button aria-label="Tutup" onClick={() => dialog.current.close()}>×</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
