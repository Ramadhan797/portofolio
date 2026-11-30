"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEventHandler } from "react";
import styles from "./agro-gallery.module.css";

const screens = [
  { file: "dashboard", title: "Dashboard", alt: "Ringkasan prediksi tanaman dengan foto sawah dan hasil prediksi terakhir" },
  { file: "prediksi", title: "Input kondisi tanah", alt: "Formulir tujuh parameter tanah dan cuaca untuk rekomendasi tanaman" },
  { file: "asisten", title: "Asisten AI tanaman", alt: "Percakapan dengan asisten AgroTree mengenai penanaman padi" },
  { file: "riwayat", title: "Riwayat analisis", alt: "Tabel hasil prediksi beserta tingkat kepercayaan dan kondisi lahan" },
  { file: "ensiklopedia", title: "Ensiklopedia tanaman", alt: "Pencarian tanaman dan kartu komoditas beserta musim tanam" },
  { file: "beranda", title: "Halaman utama", alt: "Halaman pengantar AgroTree dengan tombol untuk memulai prediksi" },
];

const intervalMs = 2000;

export function AgroGallery() {
  const gallery = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [holding, setHolding] = useState(false);
  const screen = screens[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setEnabled(!motion.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (gallery.current) observer.observe(gallery.current);
    syncMotion();
    syncVisibility();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!enabled || holding || !pageVisible || (!visible && !opened)) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % screens.length), intervalMs);
    return () => window.clearTimeout(timer);
  }, [enabled, holding, index, opened, pageVisible, visible]);

  function move(step: number) {
    setIndex(current => (current + step + screens.length) % screens.length);
  }

  const onPointerEnter: PointerEventHandler = event => {
    if (event.pointerType === "mouse") setHolding(true);
  };
  const holdEvents = {
    onPointerEnter,
    onPointerLeave: () => setHolding(false),
    onPointerDown: () => setHolding(true),
    onPointerUp: (event: React.PointerEvent) => setHolding(event.pointerType === "mouse"),
    onPointerCancel: () => setHolding(false),
  };

  function controls() {
    return <div className={styles.controls} role="group" aria-label="Navigasi cuplikan">
      <button type="button" aria-label="Cuplikan sebelumnya" onClick={() => move(-1)}><ChevronLeft /></button>
      <div className={styles.dots}>
        {screens.map((item, i) => <button key={item.file} type="button"
          aria-label={`Cuplikan ${i + 1}: ${item.title}`} aria-current={i === index ? "true" : undefined}
          onClick={() => setIndex(i)} />)}
      </div>
      <button type="button" aria-label="Cuplikan berikutnya" onClick={() => move(1)}><ChevronRight /></button>
      <button type="button" aria-label={enabled ? "Jeda slideshow" : "Putar slideshow"}
        onClick={() => setEnabled(current => !current)}>{enabled ? <Pause /> : <Play />}</button>
    </div>;
  }

  const slides = <span className={styles.slides}>
    {screens.map((item, i) => <Image key={item.file} src={`/agrotree/${item.file}.webp`}
      className={i === index ? styles.active : undefined} width={1912} height={1020}
      aria-hidden={i !== index} alt={item.alt} />)}
  </span>;

  return (
    <div className={styles.gallery} id="galeri-agrotree" ref={gallery}>
      <button className={styles.cover} aria-label="Lihat 6 cuplikan AgroTree" aria-haspopup="dialog"
        {...holdEvents} onClick={() => {
          setHolding(false);
          setOpened(true);
          dialog.current?.showModal();
        }}>
        <span className={styles.frame}>
          <span className={styles.bar} aria-hidden="true"><i /><i /><i /><span>AgroTree / {screen.title}</span></span>
          {slides}
        </span>
        <span className={styles.open}><Expand size={16} /> Lihat 6 cuplikan</span>
      </button>
      {controls()}
      <dialog ref={dialog} className={styles.dialog} aria-label="Galeri AgroTree"
        onClose={() => { setOpened(false); setHolding(false); touch.current = null; }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {opened && <div className={styles.panel}>
          <header><span>AgroTree</span><button autoFocus aria-label="Tutup galeri" onClick={() => dialog.current?.close()}><X /></button></header>
          <div className={styles.viewport} {...holdEvents}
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
            {slides}
          </div>
          <footer>
            <p aria-live={enabled ? "off" : "polite"}><small>{index + 1} / {screens.length}</small>{screen.title}</p>
            {controls()}
          </footer>
        </div>}
      </dialog>
    </div>
  );
}
