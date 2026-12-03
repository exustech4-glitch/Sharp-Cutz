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

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.6 5.96L.08 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.47-8.42ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.89 9.9Z" />
      <path d="M17.45 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent("Hello Sharp Cutz, I’d like to ask about a service.")}`;

  return (
    <footer className={styles.footer} aria-labelledby="footer-title">
      <svg className={styles.wave} viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 0H1440V22C1200 52 960 56 720 40C480 24 240 20 0 40Z" />
      </svg>

      <a className={styles.whatsappButton} href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Sharp Cutz on WhatsApp">
        <WhatsAppIcon />
      </a>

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
              <a className={styles.whatsappContact} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>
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
