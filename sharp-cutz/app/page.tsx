import Image from "next/image";
import Link from "next/link";
import { shop } from "@/lib/config";
import BookingProvider from "./components/booking/BookingProvider";
import BookButton from "./components/booking/BookButton";
import ScrollMotion from "./components/ScrollMotion";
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
    <section className={styles.hero} id="top" aria-labelledby="hero-title" data-hero="">
      <HeroSlideshow />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.heroContent} data-hero-content="">
        <h1 id="hero-title" data-gsap-heading="intro" data-gsap-hero="">{shop.name}</h1>
        <p className={styles.serifPhrase} data-gsap-hero="">{shop.tagline}</p>
        <div data-gsap-hero=""><BookButton label="Book a cut" /></div>
      </div>
    </section>
  );
}

function CutsGrid() {
  return (
    <section className={`${styles.section} ${styles.creamSection}`} id="cuts" aria-labelledby="cuts-title">
      <div className={styles.sectionHeading} data-gsap-stagger="">
        <h2 id="cuts-title" data-gsap-heading="">Our cuts</h2>
        <span className={styles.tag}>3 CUTS</span>
      </div>
      <div className={styles.cutsGrid} data-cuts-stage="">
        {cuts.map((cut, index) => (
          <article key={cut.title} className={styles.cutCard} data-cut-card="">
            <div className={`${styles.imageSurface} ${styles.cardImage}`} data-gsap-clip="">
              <Image
                src={cut.src}
                alt={cut.alt}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                className={styles.cardPhoto}
              />
            </div>
            <div className={styles.cardCopy} data-gsap-card="">
              <span className={styles.cardNumber} aria-hidden="true" data-gsap-number="">{String(index + 1).padStart(2, "0")}</span>
              <h3>{cut.title}</h3>
              <p>{cut.text}</p>
              <div className={styles.cardLink}><BookButton label="Book this cut" /></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StylesTeaser() {
  return (
    <section className={`${styles.section} ${styles.darkSection}`} id="styles" aria-labelledby="styles-title">
      <div className={styles.sectionHeading} data-gsap-stagger="">
        <h2 id="styles-title" data-gsap-heading="">Our <em>styles</em></h2>
        <span className={styles.tag}>{styleList.length} STYLES</span>
      </div>
      <p data-gsap-fade="">Waves, afros, fades, line-ups, kids' cuts and home service — see real photos of each.</p>
      <Link className={styles.directionsLink} href="/styles" data-gsap-fade="">View the style gallery →</Link>
    </section>
  );
}

function BestTimes() {
  return (
    <section className={`${styles.section} ${styles.bestTimes} ${styles.darkSection}`} id="times" aria-labelledby="times-title">
      <div className={styles.sectionHeading} data-gsap-stagger="">
        <h2 id="times-title" data-gsap-heading="" data-gsap-rule="">Best times to come</h2>
        <span className={styles.tag}>3 BEST TIMES</span>
      </div>
      <ul data-gsap-list="">
        {bestTimes.map((time, index) => (
          <li key={time}>
            <span className={`${styles.timeDot} ${index === 2 ? styles.busyDot : ""}`} aria-hidden="true" />
            {time}
          </li>
        ))}
      </ul>
    </section>
  );
}

function HomeService() {
  return (
    <section className={`${styles.section} ${styles.splitSection} ${styles.creamSection}`} id="home" aria-labelledby="home-title">
      <div className={styles.splitCopy} data-gsap-stagger="">
        <span className={styles.tag}>A HOME SERVICE WHEN YOU NEED IT</span>
        <h2 id="home-title" data-gsap-heading="">Home <em>service</em></h2>
        <p>Send us your request and your area. The shop will contact you to confirm a time.</p>
        <BookButton label="Book now" />
      </div>
      <div className={`${styles.imageSurface} ${styles.wideImage} ${styles.homeImage}`} data-gsap-clip="">
        <Image
          src="/images/slideshow-home-20261201.jpg"
          alt="A Nigerian barber cutting a client's hair on a home veranda"
          fill
          sizes="(min-width: 900px) 50vw, 100vw"
          className={styles.widePhoto}
        />
      </div>
    </section>
  );
}

const mapQuery = "Sapele Road, Benin City, Edo State, Nigeria";

function VisitInfo() {
  return (
    <section className={`${styles.section} ${styles.splitSection} ${styles.visitSection} ${styles.darkSection}`} id="visit" aria-labelledby="visit-title">
      <div className={styles.splitCopy} data-gsap-stagger="">
        <span className={styles.tag}>FIND US</span>
        <h2 id="visit-title" data-gsap-heading="">Find us</h2>
        <p>{shop.name}, {shop.address}</p>
        <p className={styles.hours}>Hours: {shop.hours}</p>
      </div>
      <div className={styles.mapCard} data-gsap-fade="">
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
  );
}

function BookCta() {
  return (
    <section className={`${styles.bookCta} ${styles.creamSection}`} id="book" aria-labelledby="book-title" data-gsap-stagger="" data-gsap-scale-in="">
      <span className={styles.tag}>BOOK A CUT</span>
      <h2 id="book-title" data-gsap-heading="">Ready for a <em>fresh cut?</em></h2>
      <p>Tell us when you'd like to come.</p>
      <BookButton label="Book now" />
    </section>
  );
}

function Footer() {
  return <footer className={styles.footer} data-gsap-fade="">{shop.name} · {shop.owner} · {shop.address}</footer>;
}

export default function Home() {
  return (
    <BookingProvider>
      <main className={styles.page}>
        <NavBar />
        <Hero />
        <div className={styles.content}>
          <CutsGrid />
          <StylesTeaser />
          <BestTimes />
          <HomeService />
          <VisitInfo />
          <BookCta />
          <Footer />
        </div>
        <div className={styles.mobileBook} data-book-bar="">
          <BookButton label="Book a cut" />
        </div>
        <ScrollMotion />
      </main>
    </BookingProvider>
  );
}
