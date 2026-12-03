import Link from "next/link";
import { shop } from "@/lib/config";
import styles from "./SiteFooter.module.css";

const serviceLinks = [
  { label: "Shop cuts", href: "#cuts" },
  { label: "Kids' cuts", href: "#cuts" },
  { label: "Home service", href: "#home" },
  { label: "Style gallery", href: "/styles" },
];

const infoLinks = [
  { label: "Best times to come", href: "#times" },
  { label: "Find us", href: "#visit" },
  { label: "Book a cut", href: "#book" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-labelledby="footer-title">
      <svg className={styles.wave} viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 0H1440V22C1200 52 960 56 720 40C480 24 240 20 0 40Z" />
      </svg>

      <div className={styles.inner}>
        <div className={styles.grid} data-gsap-fade="">
          <div className={styles.brand}>
            <h2 id="footer-title" className={styles.wordmark}>{shop.name}</h2>
            <p>Clean cuts in the shop on Sapele Road, or at your home.</p>
          </div>

          <nav className={styles.column} aria-labelledby="footer-services">
            <h3 id="footer-services">Services</h3>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-labelledby="footer-info">
            <h3 id="footer-info">Information</h3>
            <ul>
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.column}>
            <h3>Contact</h3>
            <address className={styles.contact}>
              <p>{shop.address}</p>
              <p>{shop.hours}</p>
              <p>For a home service, send your area and the shop will confirm your time.</p>
            </address>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {year} {shop.name} &middot; {shop.address}
          </p>
          <a className={styles.toTop} href="#top">
            <span aria-hidden="true">↑</span> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
