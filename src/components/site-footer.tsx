import { CodeXml } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/content/portfolio";

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="site-shell site-footer">
      <Link className="brand" href={home ? "#atas" : "/"}>
        <span className="brand-icon"><CodeXml size={17} strokeWidth={1.8} aria-hidden="true" /></span>
        <span>{portfolio.name}<span className="brand-period">.</span></span>
      </Link>
      <span className="footer-role">{portfolio.role}</span>
      <a className="footer-link" href="#atas">Kembali ke atas</a>
    </footer>
  );
}
