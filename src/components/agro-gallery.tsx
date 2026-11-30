"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./agro-gallery.module.css";

const screens = [
  { file: "dashboard", title: "Dashboard", alt: "Ringkasan prediksi tanaman dengan foto sawah dan hasil prediksi terakhir" },
  { file: "prediksi", title: "Input kondisi tanah", alt: "Formulir tujuh parameter tanah dan cuaca untuk rekomendasi tanaman" },
  { file: "asisten", title: "Asisten AI tanaman", alt: "Percakapan dengan asisten AgroTree mengenai penanaman padi" },
  { file: "riwayat", title: "Riwayat analisis", alt: "Tabel hasil prediksi beserta tingkat kepercayaan dan kondisi lahan" },
  { file: "ensiklopedia", title: "Ensiklopedia tanaman", alt: "Pencarian tanaman dan kartu komoditas beserta musim tanam" },
  { file: "beranda", title: "Halaman utama", alt: "Halaman pengantar AgroTree dengan tombol untuk memulai prediksi" },
];

export function AgroGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);

  function move(step: number) {
    setIndex(current => (current + step + screens.length) % screens.length);
  }

  return (
    <div className={styles.gallery} id="galeri-agrotree">
      <button className={styles.cover} aria-haspopup="dialog" onClick={() => {
        setIndex(0);
        setOpened(true);
        dialog.current?.showModal();
      }}>
        <span className={styles.frame}>
          <span className={styles.bar} aria-hidden="true"><i /><i /><i /><span>AgroTree / Dashboard</span></span>
          <Image src="/agrotree/dashboard.webp" width={1906} height={1020} alt={screens[0].alt} />
        </span>
        <span className={styles.open}><Images size={18} /> Lihat 6 cuplikan <Expand size={16} /></span>
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label="Galeri AgroTree"
        onClose={() => { setOpened(false); touch.current = null; }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {opened && <div className={styles.panel}>
          <header><span><Images size={18} /> AgroTree</span><button autoFocus aria-label="Tutup galeri" onClick={() => dialog.current?.close()}><X /></button></header>
          <div className={styles.viewport}
            onTouchStart={event => {
              const point = event.touches[0];
              touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchCancel={() => { touch.current = null; }}
            onTouchEnd={event => {
              const start = touch.current;
              touch.current = null;
              if (!start) return;
              const point = event.changedTouches[0];
              const dx = point.clientX - start.x;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(point.clientY - start.y)) move(dx < 0 ? 1 : -1);
            }}>
            <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
              {screens.map((screen, i) => <div key={screen.file} aria-hidden={i !== index}>
                <Image src={`/agrotree/${screen.file}.webp`} width={1912} height={1020} alt={screen.alt} />
              </div>)}
            </div>
          </div>
          <footer>
            <p aria-live="polite"><small>{index + 1} / {screens.length}</small>{screens[index].title}</p>
            <button aria-label="Cuplikan sebelumnya" onClick={() => move(-1)}><ChevronLeft /></button>
            <button aria-label="Cuplikan berikutnya" onClick={() => move(1)}><ChevronRight /></button>
          </footer>
        </div>}
      </dialog>
    </div>
  );
}
