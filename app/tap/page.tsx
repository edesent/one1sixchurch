import {
  ArrowRight,
  BookOpen,
  Heart,
  MapPin,
  MessageCircleHeart,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import styles from "./tap.module.css";

const copy = {
  en: {
    heroLabel: "ONE1SIX CHURCH · UNASHAMED",
    city: "THIS CITY.",
    church: "YOUR CHURCH.",
    welcome: "You made it. We’re glad you’re here.",
    service: "SUNDAYS · 4:30–6:00 PM",
    address: "1048 Main St · Worcester, MA",
    start: "NEW HERE? START HERE",
    todayTitle: "WHAT HAPPENS TODAY?",
    todayShort: "Worship. The Word. Prayer.",
    kidsTitle: "HERE WITH KIDS?",
    kidsShort: "We’ll help your family get settled.",
    personTitle: "NEED A REAL PERSON?",
    personShort: "Find the welcome team.",
    prayerTitle: "PRAYER? WE’RE HERE.",
    prayerAction: "REQUEST PRAYER",
    followText: "Want us to follow up?",
    followAction: "Leave Your Info",
    todayDetail: "TODAY AT ONE1SIX",
    doorTime: "4:20 PM",
    doorCopy: "Doors open and coffee is ready.",
    startTime: "4:30 PM",
    startCopy: "Worship begins. Then a Bible message and prayer.",
    endTime: "6:00 PM",
    endCopy: "Service wraps up. Stay and say hello.",
    noPressure: "Come as you are. There’s no pressure to give or fill anything out.",
    kidsDetail: "UNASHAMED KIDS",
    kidsDetailCopy: "For children ages 6 months through 11 years. Ask someone from the welcome team to walk you to the children’s area and help your family get settled.",
    kidsLink: "Learn About Unashamed Kids",
    helpDetail: "A REAL PERSON IS RIGHT HERE.",
    helpCopy: "Look for a welcome team member at the entrance. If you’d rather send a message, Pastor Joe is one tap away.",
    helpAction: "WhatsApp · Pastor Joe",
    explore: "EXPLORE ONE1SIX",
    story: "Our Story",
    groups: "Groups",
    watch: "Watch + Listen",
    outreach: "Outreach",
    give: "Give",
    footer: "ONE CHURCH FOR THE ONE. A FAMILY FOR THE SIX.",
  },
  es: {
    heroLabel: "ONE1SIX CHURCH · SIN VERGÜENZA",
    city: "ESTA CIUDAD.",
    church: "TU IGLESIA.",
    welcome: "Llegaste. Nos alegra que estés aquí.",
    service: "DOMINGOS · 4:30–6:00 PM",
    address: "1048 Main St · Worcester, MA",
    start: "¿PRIMERA VEZ? COMIENZA AQUÍ",
    todayTitle: "¿QUÉ PASA HOY?",
    todayShort: "Adoración. La Palabra. Oración.",
    kidsTitle: "¿VINISTE CON NIÑOS?",
    kidsShort: "Te ayudamos a acomodar a tu familia.",
    personTitle: "¿QUIERES HABLAR CON ALGUIEN?",
    personShort: "Encuentra al equipo de bienvenida.",
    prayerTitle: "¿NECESITAS ORACIÓN? AQUÍ ESTAMOS.",
    prayerAction: "PEDIR ORACIÓN",
    followText: "¿Quieres que nos comuniquemos contigo?",
    followAction: "Deja Tus Datos",
    todayDetail: "HOY EN ONE1SIX",
    doorTime: "4:20 PM",
    doorCopy: "Abrimos las puertas y servimos café.",
    startTime: "4:30 PM",
    startCopy: "Comienza la adoración. Luego, un mensaje bíblico y oración.",
    endTime: "6:00 PM",
    endCopy: "Termina el servicio. Quédate y salúdanos.",
    noPressure: "Ven tal como eres. No tienes que ofrendar ni llenar ningún formulario.",
    kidsDetail: "UNASHAMED KIDS",
    kidsDetailCopy: "Para niños de 6 meses a 11 años. Pídele a alguien del equipo de bienvenida que te acompañe al área de niños y te ayude a acomodar a tu familia.",
    kidsLink: "Conoce Unashamed Kids",
    helpDetail: "HAY ALGUIEN AQUÍ PARA AYUDARTE.",
    helpCopy: "Busca a alguien del equipo de bienvenida en la entrada. Si prefieres enviar un mensaje, puedes escribirle al Pastor Joe.",
    helpAction: "WhatsApp · Pastor Joe",
    explore: "EXPLORA ONE1SIX",
    story: "Nuestra Historia",
    groups: "Grupos",
    watch: "Mira + Escucha",
    outreach: "Alcance Comunitario",
    give: "Ofrendar",
    footer: "UNA IGLESIA PARA EL UNO. UNA FAMILIA PARA EL SEIS.",
  },
} as const;

export const metadata = {
  title: "Welcome | ONE1SIX Church",
  description: "New to ONE1SIX Church? Find Sunday service details, Unashamed Kids, prayer, and someone to help you feel at home.",
};

export default async function TapPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const language = (await searchParams).lang === "es" ? "es" : "en";
  const text = copy[language];
  const langQuery = `?lang=${language}`;
  const whatsappMessage = language === "es"
    ? "Hola, estoy en ONE1SIX Church por primera vez y quisiera hablar con alguien."
    : "Hello, I’m visiting ONE1SIX Church for the first time and would like to speak with someone.";
  const whatsappUrl = `https://wa.me/17742321064?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className={styles.page} lang={language} data-tap-page>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link className={styles.logo} href="/" aria-label="ONE1SIX Church home">
            <Image src="/one1six-official-logo-black-transparent.png" alt="ONE1SIX Church" width={1253} height={577} priority />
          </Link>
          <nav className={styles.language} aria-label={language === "es" ? "Idioma" : "Language"}>
            <Link className={language === "en" ? styles.activeLanguage : ""} href="/tap?lang=en" lang="en" aria-current={language === "en" ? "page" : undefined}>EN</Link>
            <Link className={language === "es" ? styles.activeLanguage : ""} href="/tap?lang=es" lang="es" aria-current={language === "es" ? "page" : undefined}>ES</Link>
          </nav>
        </header>

        <section className={styles.hero} aria-labelledby="tap-title">
          <div className={styles.heroContent}>
            <p className={styles.heroLabel}>{text.heroLabel}</p>
            <h1 id="tap-title">{text.city}<span>{text.church}</span></h1>
            <p className={styles.welcome}>{text.welcome}</p>
          </div>
        </section>

        <div className={styles.serviceBar}>
          <MapPin size={24} aria-hidden="true" />
          <div>
            <strong>{text.service}</strong>
            <a href="https://www.google.com/maps/search/?api=1&query=1048+Main+St+Worcester+MA+01603" target="_blank" rel="noopener noreferrer">{text.address}</a>
          </div>
        </div>

        <section className={styles.content} aria-labelledby="guest-guide">
          <h2 className={styles.sectionTitle} id="guest-guide">{text.start}</h2>
          <div className={styles.cards}>
            <a className={`${styles.card} ${styles.cardPrimary}`} href="#today">
              <span className={styles.cardIcon}><BookOpen size={27} aria-hidden="true" /></span>
              <span className={styles.cardCopy}><strong>{text.todayTitle}</strong><small>{text.todayShort}</small></span>
              <span className={styles.cardArrow}><ArrowRight size={21} aria-hidden="true" /></span>
            </a>
            <a className={styles.card} href="#kids">
              <span className={styles.cardIcon}><Users size={27} aria-hidden="true" /></span>
              <span className={styles.cardCopy}><strong>{text.kidsTitle}</strong><small>{text.kidsShort}</small></span>
              <span className={styles.cardArrow}><ArrowRight size={21} aria-hidden="true" /></span>
            </a>
            <a className={styles.card} href="#help">
              <span className={styles.cardIcon}><MessageCircleHeart size={27} aria-hidden="true" /></span>
              <span className={styles.cardCopy}><strong>{text.personTitle}</strong><small>{text.personShort}</small></span>
              <span className={styles.cardArrow}><ArrowRight size={21} aria-hidden="true" /></span>
            </a>
          </div>

          <section className={styles.prayer} aria-labelledby="prayer-heading">
            <div><Heart size={25} aria-hidden="true" /><h2 id="prayer-heading">{text.prayerTitle}</h2></div>
            <Link href="/#prayer">{text.prayerAction}<ArrowRight size={19} aria-hidden="true" /></Link>
          </section>

          <div className={styles.follow}>
            <span>{text.followText}</span>
            <Link href={`/first-time${langQuery}`}>{text.followAction}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>

          <section className={styles.detailSection} id="today" aria-labelledby="today-heading">
            <h2 id="today-heading">{text.todayDetail}</h2>
            <div className={styles.schedule}>
              <div><strong>{text.doorTime}</strong><span>{text.doorCopy}</span></div>
              <div><strong>{text.startTime}</strong><span>{text.startCopy}</span></div>
              <div><strong>{text.endTime}</strong><span>{text.endCopy}</span></div>
            </div>
            <p className={styles.noPressure}>{text.noPressure}</p>
          </section>

          <section className={styles.detailSection} id="kids" aria-labelledby="kids-heading">
            <h2 id="kids-heading">{text.kidsDetail}</h2>
            <p>{text.kidsDetailCopy}</p>
            <Link className={styles.detailLink} href="/unashamed-kids">{text.kidsLink}<ArrowRight size={17} aria-hidden="true" /></Link>
          </section>

          <section className={styles.detailSection} id="help" aria-labelledby="help-heading">
            <h2 id="help-heading">{text.helpDetail}</h2>
            <p>{text.helpCopy}</p>
            <a className={styles.detailLink} href={whatsappUrl} target="_blank" rel="noopener noreferrer">{text.helpAction}<ArrowRight size={17} aria-hidden="true" /></a>
          </section>

          <nav className={styles.explore} aria-label={text.explore}>
            <h2>{text.explore}</h2>
            <div>
              <Link href="/our-dna">{text.story}</Link>
              <a href="mailto:info@one1sixchurch.org?subject=ONE1SIX%20Groups">{text.groups}</a>
              <a href="https://youtube.com/@one1sixchurch" target="_blank" rel="noopener noreferrer">{text.watch}</a>
              <Link href="/meals-of-love">{text.outreach}</Link>
              <Link href={`/give${langQuery}`}>{text.give}</Link>
            </div>
          </nav>
        </section>

        <footer className={styles.footer}>{text.footer}</footer>
      </div>
    </main>
  );
}
