import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Leaf,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { OwnerPhotoSlot } from '../components/OwnerPhotoSlot';
import { useReveal } from '../hooks/useReveal';
import './AboutPage.css';

const CRAFT_PILLARS = [
  {
    number: '01',
    icon: Leaf,
    title: 'Freshness First',
    description:
      'Tea is an agricultural craft best experienced vibrant and aromatic. We focus on fresh, carefully stored small-batch selections rather than stale bulk stock.',
  },
  {
    number: '02',
    icon: Award,
    title: 'Careful Grade Selection',
    description:
      'Whether you favor delicate whole-leaf OP1, sweet tippy FBOP, brisk highland BOPF, or velvety Silver Tips, every grade is curated cleanly with transparent guidance.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Authentic Origin',
    description:
      'Every tin and pouch celebrates genuine Sri Lankan tea heritage—pure Ceylon leaves rooted in the island’s celebrated highland, mid-country, and coastal climates.',
  },
  {
    number: '04',
    icon: HeartHandshake,
    title: 'Personal Hospitality',
    description:
      'We believe buying or exploring tea should feel warm and unhurried. Step inside to smell dry leaves, ask any question freely, and share a welcoming cup with us.',
  },
];

export const AboutPage: React.FC = () => {
  const storyReveal = useReveal();
  const ownerReveal = useReveal();
  const pillarsReveal = useReveal();
  const bannerReveal = useReveal();

  return (
    <>
      {/* Editorial Page Header */}
      <section className="page-hero" aria-labelledby="about-heading">
        <div className="container">
          <div className="page-hero__inner">
            <span className="kicker kicker--light">About Sun World Tea</span>
            <h1 id="about-heading" className="page-hero__title">
              Fresh Energy, Genuine <em>Ceylon Craft</em>
            </h1>
            <p className="page-hero__lead">
              Sun World Tea is a newly opened Sri Lankan tea boutique built on a simple conviction:
              great Ceylon tea deserves an honest, modern setting where freshness, leaf quality,
              and warm personal hospitality speak for themselves.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Our Story (Modern & Authentic) */}
      <section className="section section--ivory" aria-labelledby="story-heading">
        <div
          ref={storyReveal.ref}
          className={`container story-grid reveal${storyReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="story-copy">
            <span className="kicker">Our Story</span>
            <h2 id="story-heading" className="section-title">
              A Modern Boutique Born from <em>Passion</em>
            </h2>
            <p className="story-copy__para">
              When we envisioned <strong>Sun World Tea</strong>, we were not looking to imitate an
              old museum or invent distant stories. Instead, we saw an opportunity right here in Sri
              Lanka to open a contemporary, deeply welcoming boutique that connects travelers and
              local tea lovers directly with truly fresh, high-grade Ceylon teas.
            </p>
            <p className="story-copy__para">
              Too often, visitors leave Sri Lanka unsure what distinguishes an OP1 whole leaf from a
              brisk highland BOPF, or settle for overly blended souvenir packets that have lost
              their bright island fragrance. Sun World Tea was created to change that experience—by
              opening our tasting canisters, sharing clear knowledge about leaf grades, and letting
              every guest judge freshness with their own senses.
            </p>

            <div className="story-highlights">
              <div className="story-highlight">
                <span className="story-highlight__label">Pure Ceylon</span>
                <span className="story-highlight__text">
                  Dedicated exclusively to authentic Sri Lankan teas and island-grown spices.
                </span>
              </div>
              <div className="story-highlight">
                <span className="story-highlight__label">Sensory First</span>
                <span className="story-highlight__text">
                  Smell dry leaves, explore liquor colors, and discover your exact steep in-store.
                </span>
              </div>
            </div>
          </div>

          <div className="story-media">
            <div className="story-media__frame">
              <img
                src="/images/boutique-tasting-bar.jpg"
                alt="Modern luxury Ceylon tea boutique tasting counter with brass canisters and loose tea bowls"
                className="story-media__img"
                loading="lazy"
              />
            </div>
            <div className="story-media__caption">
              <span>Sun World Tea · Tasting Counter</span>
              <span>Sri Lanka</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Meet the Owner / Founders */}
      <section className="section section--parchment" aria-labelledby="meet-owner-heading">
        <div
          ref={ownerReveal.ref}
          className={`container reveal${ownerReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="owner-feature">
            <div className="owner-feature__portrait">
              {/* <!-- Replace with Owner Photo 1 --> */}
              <OwnerPhotoSlot
                src={SITE_CONFIG.ownerPhotos.founderPortrait.src}
                alt={SITE_CONFIG.ownerPhotos.founderPortrait.alt}
                slotLabel={SITE_CONFIG.ownerPhotos.founderPortrait.slotLabel}
                caption={SITE_CONFIG.ownerPhotos.founderPortrait.caption}
                recommendedRatio={SITE_CONFIG.ownerPhotos.founderPortrait.recommendedRatio}
                variant="portrait"
              />
            </div>

            <div className="owner-feature__copy">
              <span className="kicker">Meet the Founder</span>
              <h2 id="meet-owner-heading" className="section-title">
                Guided by Personal <em>Care</em> &amp; Sri Lankan Warmth
              </h2>
              <blockquote className="owner-feature__quote">
                “Ayubowan—may you live long. In Sri Lanka, offering tea is never just a transaction;
                it is our purest gesture of welcome, friendship, and pride in our island.”
              </blockquote>
              <p className="owner-feature__text">
                Behind Sun World Tea is a hands-on founder who personally selects each lot, checks
                leaf appearance and aroma, and greets guests at the counter. Starting a new tea
                boutique means every single visitor matters—and every cup we pour carries our name
                and our genuine pride in Ceylon tea.
              </p>

              <div className="owner-promises">
                <div className="owner-promise">
                  <CheckCircle2 size={17} className="owner-promise__icon" />
                  <span>
                    Honest, pressure-free tasting conversations tailored to how you actually enjoy
                    tea at home.
                  </span>
                </div>
                <div className="owner-promise">
                  <CheckCircle2 size={17} className="owner-promise__icon" />
                  <span>
                    Careful attention to dry-leaf integrity, aromatic storage, and clear steeping
                    advice for every variety.
                  </span>
                </div>
                <div className="owner-promise">
                  <CheckCircle2 size={17} className="owner-promise__icon" />
                  <span>
                    Thoughtful assistance for personal selections and curated Sri Lankan tea gifts.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="owner-gallery">
            {/* <!-- Replace with Owner Photo 2 --> */}
            <OwnerPhotoSlot
              src={SITE_CONFIG.ownerPhotos.inspectingLeaves.src}
              alt={SITE_CONFIG.ownerPhotos.inspectingLeaves.alt}
              slotLabel={SITE_CONFIG.ownerPhotos.inspectingLeaves.slotLabel}
              caption={SITE_CONFIG.ownerPhotos.inspectingLeaves.caption}
              recommendedRatio={SITE_CONFIG.ownerPhotos.inspectingLeaves.recommendedRatio}
              variant="editorial"
            />

            {/* <!-- Replace with Owner Photo 3 --> */}
            <OwnerPhotoSlot
              src={SITE_CONFIG.ownerPhotos.welcomingGuests.src}
              alt={SITE_CONFIG.ownerPhotos.welcomingGuests.alt}
              slotLabel={SITE_CONFIG.ownerPhotos.welcomingGuests.slotLabel}
              caption={SITE_CONFIG.ownerPhotos.welcomingGuests.caption}
              recommendedRatio={SITE_CONFIG.ownerPhotos.welcomingGuests.recommendedRatio}
              variant="editorial"
            />
          </div>
        </div>
      </section>

      {/* 3. Our Craft & Sourcing Philosophy */}
      <section className="section section--forest" aria-labelledby="philosophy-heading">
        <div
          ref={pillarsReveal.ref}
          className={`container reveal${pillarsReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="section-header section-header--center">
            <span className="kicker">Our Craft &amp; Sourcing Philosophy</span>
            <h2 id="philosophy-heading" className="section-title">
              Four Pillars Behind Every <em>Selection</em>
            </h2>
            <p className="section-lead">
              Every tea showcased inside Sun World Tea reflects deliberate standards in sourcing,
              grading, and personal service.
            </p>
          </div>

          <div className="pillars-grid">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.number} className="pillar-card">
                  <div className="pillar-card__top">
                    <span className="pillar-card__icon">
                      <Icon size={21} strokeWidth={1.6} />
                    </span>
                    <span className="pillar-card__num">{pillar.number}</span>
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__text">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. In-Store Experience Banner */}
      <section className="section section--ivory" aria-labelledby="experience-heading">
        <div
          ref={bannerReveal.ref}
          className={`container reveal${bannerReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="experience-banner">
            <div className="experience-banner__bg" aria-hidden="true">
              <img
                src="/images/boutique-tasting-bar.jpg"
                alt=""
                className="experience-banner__img"
                loading="lazy"
              />
              <div className="experience-banner__overlay" />
            </div>

            <div className="experience-banner__content">
              <span className="kicker kicker--light">
                <Sparkles size={13} style={{ marginRight: '-0.25rem' }} />
                In-Boutique Experience
              </span>
              <h2 id="experience-heading" className="experience-banner__title">
                Smell the Leaves, Taste the <em>Island</em> in Person
              </h2>
              <p className="experience-banner__text">
                Nothing compares to lifting the lid of a freshly sealed Ceylon tea caddy and
                experiencing its bright, natural aroma firsthand. Visit Sun World Tea to explore our
                varieties at your own pace, learn your favorite grade, and share a freshly brewed
                cup with us.
              </p>
              <div className="experience-banner__actions">
                <Link to="/contact" className="btn btn--gold">
                  <MapPin size={16} />
                  <span>Visit Our Boutique</span>
                </Link>
                <Link to="/collection" className="btn btn--outline-light">
                  <span>Explore The Collection</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
