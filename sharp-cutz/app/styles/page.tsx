import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BookingProvider from "../components/booking/BookingProvider";
import BookButton from "../components/booking/BookButton";
import NavBar from "../components/NavBar";
import ScrollMotion from "../components/ScrollMotion";
import { styles as styleList } from "../components/style-list";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Style gallery | Sharp Cutz, Benin City",
  description: "Photos of waves, afros, fades, line-ups, kids' cuts and home service from Sharp Cutz on Sapele Road, Benin City.",
};

export default function StylesPage() {
  return (
    <BookingProvider>
      <main className={styles.page}>
        <NavBar />
        <div className={styles.content}>
          <section className={`${styles.section} ${styles.darkSection}`} aria-labelledby="gallery-title">
            <Link className={styles.directionsLink} href="/">← Back to home</Link>
            <div className={styles.sectionHeading} data-gsap-stagger="">
              <h1 id="gallery-title" data-gsap-heading="">Style <em>gallery</em></h1>
              <span className={styles.tag}>{styleList.length} STYLES</span>
            </div>
            <div className={styles.stylesGrid}>
              {styleList.map((style) => (
                <article key={style.name} className={styles.styleCard} data-gsap-fade="">
                    <div className={`${styles.imageSurface} ${styles.cardImage} ${styles.styleImage}`}>
                      <Image src={style.src} alt={style.alt} fill sizes="(min-width: 900px) 33vw, 100vw" className={styles.cardPhoto} />
                    </div>
                    <div className={styles.styleCopy}>
                      <h3>{style.name}</h3>
                      <p>{style.text}</p>
                      <div className={styles.styleBook}>
                        <BookButton label={`Book ${style.name.toLowerCase()}`} preset={style.preset} />
                      </div>
                    </div>
                  </article>
              ))}
            </div>
          </section>
        </div>
        <div className={styles.mobileBook}>
          <BookButton label="Book a cut" />
        </div>
        <ScrollMotion />
      </main>
    </BookingProvider>
  );
}
