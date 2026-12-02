import Image from "next/image";
import { shop } from "@/lib/config";
import BookingProvider from "./components/booking/BookingProvider";
import BookButton from "./components/booking/BookButton";
import Reveal from "./components/Reveal";
import HeroSlideshow from "./components/HeroSlideshow";
import NavBar from "./components/NavBar";
import { styles as styleList } from "./components/style-list";
import styles from "./page.module.css";

export const metadata = {
  title: "Sharp Cutz | Cuts & Home Service in Benin City",
  description: "Shop cuts, kids' cuts and home-service haircuts from Sharp Cutz on Sapele Road, Benin City. Browse our work and book a cut.",
  openGraph: {
    title: "Sharp Cutz | Cuts & Home Service in Benin City",
    description: "Shop cuts, kids' cuts and home-service haircuts on Sapele Road, Benin City.",
    type: "website",
    images: ["https://sharp-cutz.vercel.app/images/hero-barbershop-20261128.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharp Cutz | Cuts & Home Service in Benin City",
    description: "Shop cuts, kids' cuts and home-service haircuts on Sapele Road, Benin City.",
    images: ["https://sharp-cutz.vercel.app/images/hero-barbershop-20261128.jpg"],
  },
};

const cuts = [
  {
    title: "Shop cuts",
    text: "Fades, low cuts and clean line-ups, done by our barbers.",
    src: "/images/shop-cuts.jpg",
    alt: "Clippers shaping a clean hairline",
  },
  {
    title: "Kids' cuts",
    text: "Gentle, quick cuts for boys. Weekday afternoons are fastest.",
    src: "/images/kids-cuts.jpg",
    alt: "A smiling Nigerian boy in a barber cape during a haircut",
  },
  {
    title: "Home service",
    text: "We come to you. Ask us, and the shop confirms your time.",
    src: "/images/slideshow-home-20261201.jpg",
    alt: "A barber cutting a client's hair on a home veranda",
  },
];

const bestTimes = [
  "Weekday afternoons are the quickest.",
  "Friday and Saturday are the busiest.",
  "Saturday has the longest wait, so come early or pick a weekday.",
];

function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <HeroSlideshow />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroContent}>
        <Reveal mode="load" fadeOnly><span className={styles.tag}>BARBERSHOP · BENIN CITY</span></Reveal>
        <Reveal mode="load" delay={0.08}><h1 id="hero-title">{shop.name}</h1></Reveal>
        <Reveal mode="load" delay={0.16}><p className={styles.serifPhrase}>{shop.tagline}</p></Reveal>
        <Reveal mode="load" delay={0.24} fadeOnly><BookButton label="Book a cut" /></Reveal>
      </div>
    </section>
  );
}

function CutsGrid() {
  return (
    <section className={`${styles.section} ${styles.creamSection}`} id="cuts" aria-labelledby="cuts-title">
      <div className={styles.sectionHeading}>
        <h2 id="cuts-title">Our cuts</h2>
        <span className={styles.tag}>3 CUTS</span>
      </div>
      <div className={styles.cutsGrid}>
        {cuts.map((cut, index) => (
          <Reveal key={cut.title} delay={index * 0.06}>
          <article className={styles.cutCard}>
            <div className={`${styles.imageSurface} ${styles.cardImage}`}>
              <Image
                src={cut.src}
                alt={cut.alt}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                className={styles.cardPhoto}
              />
            </div>
            <div className={styles.cardCopy}>
              <span className={styles.cardNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{cut.title}</h3>
              <p>{cut.text}</p>
              <div className={styles.cardLink}><BookButton label="Book this cut" /></div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StylesGallery() {
  return (
    <section className={`${styles.section} ${styles.darkSection}`} id="styles" aria-labelledby="styles-title">
      <div className={styles.sectionHeading}>
        <h2 id="styles-title">Our styles</h2>
        <span className={styles.tag}>{styleList.length} STYLES</span>
      </div>
      <div className={styles.stylesGrid}>
        {styleList.map((style, index) => (
          <Reveal key={style.name} delay={(index % 3) * 0.06}>
            <article className={styles.styleCard}>
              <div className={`${styles.imageSurface} ${styles.cardImage} ${styles.styleImage}`}>
                <Image
                  src={style.src}
                  alt={style.alt}
                  fill
                  sizes="(min-width: 900px) 33vw, 100vw"
                  className={styles.cardPhoto}
                />
              </div>
              <div className={styles.styleCopy}>
                <h3>{style.name}</h3>
                <p>{style.text}</p>
                <div className={styles.styleBook}>
                  <BookButton label={`Book ${style.name.toLowerCase()}`} preset={style.preset} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BestTimes() {
  return (
    <Reveal>
    <section className={`${styles.section} ${styles.bestTimes} ${styles.darkSection}`} id="times" aria-labelledby="times-title">
      <div className={styles.sectionHeading}>
        <h2 id="times-title">Best times to come</h2>
        <span className={styles.tag}>3 BEST TIMES</span>
      </div>
      <ul>
        {bestTimes.map((time, index) => (
          <li key={time}>
            <span className={`${styles.timeDot} ${index === 2 ? styles.busyDot : ""}`} aria-hidden="true" />
            {time}
          </li>
        ))}
      </ul>
    </section>
    </Reveal>
  );
}

function HomeService() {
  return (
    <Reveal fadeOnly>
    <section className={`${styles.section} ${styles.splitSection} ${styles.creamSection}`} id="home" aria-labelledby="home-title">
      <div className={styles.splitCopy}>
        <span className={styles.tag}>A HOME SERVICE WHEN YOU NEED IT</span>
        <h2 id="home-title">Home <em>service</em></h2>
        <p>Send us your request and your area. The shop will contact you to confirm a time.</p>
        <BookButton label="Book now" />
      </div>
      <div className={`${styles.imageSurface} ${styles.wideImage} ${styles.homeImage}`}>
        <Image
          src="/images/slideshow-home-20261201.jpg"
          alt="A Nigerian barber cutting a client's hair on a home veranda"
          fill
          sizes="(min-width: 900px) 50vw, 100vw"
          className={styles.widePhoto}
        />
      </div>
    </section>
    </Reveal>
  );
}

const mapQuery = "Sapele Road, Benin City, Edo State, Nigeria";

function VisitInfo() {
  return (
    <Reveal>
    <section className={`${styles.section} ${styles.splitSection} ${styles.visitSection} ${styles.darkSection}`} id="visit" aria-labelledby="visit-title">
      <div className={styles.splitCopy}>
        <span className={styles.tag}>FIND US</span>
        <h2 id="visit-title">Find us</h2>
        <p>{shop.name}, {shop.address}</p>
        <p className={styles.hours}>Hours: {shop.hours}</p>
      </div>
      <div className={styles.mapCard}>
        <iframe
          className={styles.mapFrame}
          title="Map showing Sharp Cutz on Sapele Road, Benin City"
          src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className={styles.mapBar}>
          <span><span className={styles.locationMark} aria-hidden="true">●</span> {shop.address}</span>
          <a
            className={styles.directionsLink}
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`}
          >
            Get directions →
          </a>
        </div>
      </div>
    </section>
    </Reveal>
  );
}

function BookCta() {
  return (
    <Reveal fadeOnly>
    <section className={`${styles.bookCta} ${styles.creamSection}`} id="book" aria-labelledby="book-title">
      <span className={styles.tag}>BOOK A CUT</span>
      <h2 id="book-title">Ready for a <em>fresh cut?</em></h2>
      <p>Tell us when you'd like to come.</p>
      <BookButton label="Book now" />
    </section>
    </Reveal>
  );
}

function Footer() {
  return <Reveal fadeOnly><footer className={styles.footer}>{shop.name} · {shop.owner} · {shop.address}</footer></Reveal>;
}

export default function Home() {
  return (
    <BookingProvider>
      <main className={styles.page}>
        <NavBar />
        <Hero />
        <div className={styles.content}>
          <CutsGrid />
          <StylesGallery />
          <BestTimes />
          <HomeService />
          <VisitInfo />
          <BookCta />
          <Footer />
        </div>
        <div className={styles.mobileBook}>
          <BookButton label="Book a cut" />
        </div>
      </main>
    </BookingProvider>
  );
}
