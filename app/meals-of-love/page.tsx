import {
  ArrowRight,
  Droplets,
  HandHeart,
  Heart,
  Package,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "../_components/SiteFooter";
import { SiteHeader } from "../_components/SiteHeader";
import "./meals-of-love.css";

const GOAL = 3000;
const RAISED = 0;

const givingLevels = [
  {
    amount: "$10",
    title: "Help Provide A Meal",
    copy: "Help us place food directly into the hands of someone in need.",
    icon: UtensilsCrossed,
  },
  {
    amount: "$25",
    title: "Meals + Outreach Supplies",
    copy: "Help provide food, water, and practical supplies for outreach.",
    icon: Package,
  },
  {
    amount: "$50",
    title: "Help Serve Multiple People",
    copy: "Multiply your impact as our team serves families and neighbors.",
    icon: HandHeart,
  },
  {
    amount: "$100",
    title: "Outreach Partner",
    copy: "Stand with ONE1SIX as we continue bringing the love of Jesus to our city.",
    icon: Heart,
  },
];

export const metadata = {
  title: "100 Meals of Love | ONE1SIX Church",
  description:
    "Help ONE1SIX Church bring meals, water, practical resources, prayer, and the love of Jesus to our community.",
};

export default function MealsOfLovePage() {
  const percentage = Math.min(100, Math.round((RAISED / GOAL) * 100));
  const remaining = Math.max(0, GOAL - RAISED);

  return (
    <>
      <SiteHeader />
      <main className="mol-page">
        <section className="mol-hero">
          <Image
            className="mol-hero-photo"
            src="/meals-of-love-volunteers-packing.jpg"
            alt="ONE1SIX Church volunteers preparing meals for Worcester neighbors"
            fill
            priority
            sizes="100vw"
          />
          <div className="mol-hero-photo-shade" aria-hidden="true" />
          <div className="mol-grain" aria-hidden="true" />
          <div className="mol-hero-inner">
            <div className="mol-brand-lockup">
              <Image
                src="/one1six-logo.png"
                alt="ONE1SIX Church"
                width={320}
                height={130}
                priority
              />
              <span>UNASHAMED · WORCESTER, MA</span>
            </div>

            <div className="mol-hero-grid">
              <div className="mol-hero-copy">
                <p className="mol-kicker">LOVE IN ACTION · 1 JOHN 3:18</p>
                <h1>
                  <span>100</span>
                  <strong>MEALS OF</strong>
                  <em>LOVE</em>
                </h1>
                <p className="mol-lead">
                  We are taking the love of Christ beyond the walls of the church—bringing meals,
                  water, practical help, prayer, and hope to people in our community.
                </p>
                <a className="mol-shelter-jump" href="#winter-shelter">Need shelter? / <span lang="es">¿Necesitas refugio?</span></a>
                <div className="mol-scripture">
                  <span>“</span>
                  <p>
                    Let us not love with words or speech but with actions and in truth.
                    <strong>1 John 3:18</strong>
                  </p>
                </div>
              </div>

              <aside className="mol-give-card" aria-label="Donate to 100 Meals of Love">
                <p className="mol-card-eyebrow">BE PART OF THE MISSION</p>
                <h2>Your generosity helps love show up.</h2>
                <p>
                  Give securely through Tithely or Venmo to <strong>@One1SixChurch</strong>. When
                  using Venmo, please include <strong>“100 Meals of Love”</strong> in the payment note.
                </p>
                <a
                  className="mol-venmo-button"
                  href="https://give.tithe.ly/?formId=70a68a4d-2f9e-40fd-a859-672fa486a22f"
                  target="_blank"
                  rel="noreferrer"
                >
                  Give With Tithely <ArrowRight size={20} />
                </a>
                <a
                  className="mol-venmo-button"
                  href="https://venmo.com/u/One1SixChurch"
                  target="_blank"
                  rel="noreferrer"
                  style={{ marginTop: 12 }}
                >
                  Give With Venmo <ArrowRight size={20} />
                </a>
                <div className="mol-handle">
                  <span>VENMO</span>
                  <strong>@One1SixChurch</strong>
                </div>
                <p className="mol-small-note">
                  For giving records or questions, contact info@one1sixchurch.org.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="mol-shelter" id="winter-shelter" aria-labelledby="winter-shelter-heading">
          <div className="mol-section-shell mol-shelter-layout">
            <div>
              <p className="mol-section-label">WORCESTER, MA · WINTER SHELTER</p>
              <h2 id="winter-shelter-heading">
                Need shelter tonight?
                <span lang="es">¿Necesitas refugio esta noche?</span>
              </h2>
              <p>
                Call first to check for space and ask where to go.<br />
                <span lang="es">Llama primero para confirmar si hay cupo y preguntar adónde ir.</span>
              </p>
              <ul className="mol-shelter-numbers">
                <li><a href="tel:+15087570103"><span>Individuals / <span lang="es">Personas</span></span><strong>508-757-0103</strong></a></li>
                <li><a href="tel:+18665840653"><span>Families / <span lang="es">Familias</span></span><strong>1-866-584-0653</strong></a></li>
                <li><a href="tel:211"><span>Local resources / <span lang="es">Recursos locales</span></span><strong>211</strong></a></li>
              </ul>
              <a className="mol-shelter-source" href="https://www.worcesterma.gov/homeless-services">
                Worcester shelter information <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <Image
              className="mol-shelter-art"
              src="/one1six-worcester-winter-shelter.png"
              alt="Bilingual ONE1SIX Church shelter flyer with the same referral numbers listed here."
              width={1254}
              height={1254}
              sizes="(max-width: 740px) 94vw, 540px"
            />
          </div>
        </section>

        <section className="mol-progress-section" id="progress">
          <div className="mol-section-shell">
            <div className="mol-progress-heading">
              <div>
                <p className="mol-section-label">OUR CURRENT GOAL</p>
                <h2>$3,000 to keep serving our community.</h2>
              </div>
              <div className="mol-percent">{percentage}%</div>
            </div>

            <div
              className="mol-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={GOAL}
              aria-valuenow={RAISED}
              aria-label={`${RAISED} dollars raised of ${GOAL} dollar goal`}
            >
              <span style={{ width: `${percentage}%` }} />
            </div>

            <div className="mol-progress-stats">
              <div>
                <span>RAISED</span>
                <strong>${RAISED.toLocaleString()}</strong>
              </div>
              <div>
                <span>GOAL</span>
                <strong>${GOAL.toLocaleString()}</strong>
              </div>
              <div>
                <span>TO GO</span>
                <strong>${remaining.toLocaleString()}</strong>
              </div>
            </div>

            <p className="mol-progress-note">
              This progress is updated as gifts are received and recorded by our outreach team.
            </p>
          </div>
        </section>

        <section className="mol-story-section">
          <div className="mol-section-shell">
            <div className="mol-story-heading">
              <div>
                <p className="mol-section-label">THIS IS CHURCH TOO</p>
                <h2>Prepared with love.<br /><span>Served with dignity.</span></h2>
              </div>
              <p>Every bag, every pot, and every meal represents a real person who deserves to be seen, loved, and reminded that Jesus has not forgotten them.</p>
            </div>
            <div className="mol-photo-grid">
              <figure className="mol-photo-feature">
                <Image src="/meals-of-love-volunteers-packing.jpg" alt="ONE1SIX volunteers packing meals" fill sizes="(max-width: 680px) 100vw, 58vw" />
                <figcaption>Hands ready to serve.</figcaption>
              </figure>
              <figure>
                <Image src="/meals-of-love-preparing-food.jpg" alt="A ONE1SIX volunteer preparing hot food" fill sizes="(max-width: 680px) 100vw, 42vw" />
                <figcaption>Made with care.</figcaption>
              </figure>
              <figure>
                <Image src="/meals-of-love-hot-meals.jpg" alt="Hot meals prepared for the Worcester community" fill sizes="(max-width: 680px) 100vw, 42vw" />
                <figcaption>Real meals. Real love.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="mol-story-section" aria-labelledby="community-volunteers">
          <div className="mol-section-shell">
            <div className="mol-story-heading">
              <div>
                <p className="mol-section-label">SERVING OUR NEIGHBORS</p>
                <h2 id="community-volunteers">Love shows up.<br /><span>Beyond the meal.</span></h2>
              </div>
              <p>As part of our outreach, ONE1SIX Church is serving as volunteers at South Worcester Neighborhood Improvement Center. Learn about the center and connect with our outreach team to get involved.</p>
            </div>
            <Link className="mol-outline-button" href="/south-worcester-neighborhood-center" aria-label="Learn about volunteering at South Worcester Neighborhood Improvement Center">
              South Worcester Neighborhood Improvement Center <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mol-impact-section">
          <div className="mol-section-shell">
            <div className="mol-impact-heading">
              <p className="mol-section-label">WHERE YOUR GIFT GOES</p>
              <h2>More than a meal. <span>A tangible expression of Christ’s love.</span></h2>
              <p>
                Our $3,000 campaign goal supports food, bottled water, outreach supplies, hygiene
                resources, and the practical needs involved in consistently serving people in our city.
              </p>
            </div>

            <div className="mol-impact-grid">
              <article>
                <UtensilsCrossed size={30} />
                <span>01</span>
                <h3>Meals</h3>
                <p>Food prepared and distributed with dignity and compassion.</p>
              </article>
              <article>
                <Droplets size={30} />
                <span>02</span>
                <h3>Water</h3>
                <p>Hydration and basic resources for neighbors facing difficult circumstances.</p>
              </article>
              <article>
                <Package size={30} />
                <span>03</span>
                <h3>Supplies</h3>
                <p>Practical outreach items that help us meet real needs on the ground.</p>
              </article>
              <article>
                <Heart size={30} />
                <span>04</span>
                <h3>Prayer + Presence</h3>
                <p>Every outreach is centered on people, prayer, the Gospel, and the love of Jesus.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="mol-giving-section" id="give">
          <div className="mol-section-shell">
            <div className="mol-giving-title">
              <p className="mol-section-label">YOU CAN BE PART</p>
              <h2>Choose your level of impact.</h2>
            </div>

            <div className="mol-giving-grid">
              {givingLevels.map((level) => {
                const Icon = level.icon;
                return (
                  <article className="mol-giving-card" key={level.amount}>
                    <Icon size={28} />
                    <strong>{level.amount}</strong>
                    <h3>{level.title}</h3>
                    <p>{level.copy}</p>
                    <a
                      href="https://give.tithe.ly/?formId=70a68a4d-2f9e-40fd-a859-672fa486a22f"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Give Now <ArrowRight size={17} />
                    </a>
                  </article>
                );
              })}
            </div>

            <div className="mol-custom-gift">
              <div>
                <ShieldCheck size={27} />
                <p>
                  <strong>Want to give another amount?</strong>
                  Give as God leads. Every gift helps us keep showing up and serving faithfully.
                </p>
              </div>
              <a
                className="mol-outline-button"
                href="https://give.tithe.ly/?formId=70a68a4d-2f9e-40fd-a859-672fa486a22f"
                target="_blank"
                rel="noreferrer"
              >
                Give With Tithely
              </a>
            </div>
          </div>
        </section>

        <section className="mol-final-section">
          <div className="mol-final-cross" aria-hidden="true">†</div>
          <div className="mol-final-inner">
            <p className="mol-section-label">ONE CHURCH FOR THE ONE, A FAMILY FOR THE SIX</p>
            <h2>Love doesn’t just speak. <span>Love shows up.</span></h2>
            <p>
              Thank you for helping ONE1SIX Church bring hope, dignity, practical care, prayer,
              and the Gospel of Jesus Christ to our community.
            </p>
            <a
              className="mol-venmo-button mol-final-button"
              href="https://give.tithe.ly/?formId=70a68a4d-2f9e-40fd-a859-672fa486a22f"
              target="_blank"
              rel="noreferrer"
            >
              Donate Today <Heart size={19} fill="currentColor" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
