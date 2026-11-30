import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="konten" tabIndex={-1} className="site-shell missing-page">
        <h1>Halaman tidak ditemukan.</h1>
        <p>Halaman yang Anda cari mungkin sudah berpindah.</p>
        <Link href="/" className="button button-primary">Ke beranda</Link>
      </main>
    </>
  );
}
