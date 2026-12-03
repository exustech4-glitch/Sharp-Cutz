"use client";

import { useEffect, useState } from "react";
import BookButton from "./booking/BookButton";
import ThemeToggle from "./ThemeToggle";
import styles from "./NavBar.module.css";

const links = [
  ["Our cuts", "#cuts"],
  ["Styles", "/styles"],
  ["Best times", "#times"],
  ["Home service", "#home"],
  ["Find us", "#visit"],
] as const;

export default function NavBar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .filter(([, href]) => href.startsWith("#"))
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      <a className={styles.wordmark} href="/#top" aria-label="Sharp Cutz home">
        SHARP CUTZ
      </a>
      <nav className={styles.nav} aria-label="Site navigation">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href.startsWith("#") ? `/${href}` : href}
            className={`${styles.link} ${active === href ? styles.active : ""}`}
            aria-current={active === href ? "true" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <ThemeToggle />
        <BookButton label="Book now" />
      </div>
    </header>
  );
}
