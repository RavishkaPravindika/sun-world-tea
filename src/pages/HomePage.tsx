import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Coffee,
  ExternalLink,
  Leaf,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { CEYLON_TEA_GRADES, TEA_VARIETIES } from '../data/teas';
import { GOOGLE_REVIEWS } from '../data/reviews';
import { OwnerPhotoSlot } from '../components/OwnerPhotoSlot';
import { StrengthMeter } from '../components/LeafVisual';
import { GoogleGIcon } from '../components/BrandMark';
import { useReveal } from '../hooks/useReveal';
import './HomePage.css';

const TEASER_GRADE_IDS = ['grade-silver-tips', 'grade-op1', 'grade-fbop', 'grade-bopf'];

export const HomePage: React.FC = () => {
  const featuredTeas = TEA_VARIETIES.filter((t) => t.featuredOnHome);
  const teaserGrades = CEYLON_TEA_GRADES.filter((g) => TEASER_GRADE_IDS.includes(g.id));

  const highlightsReveal = useReveal();
  const gradesReveal = useReveal();
  const founderReveal = useReveal();
  const reviewsReveal = useReveal();

  return (
    <>
      {/* 1. Full-Screen Luxury Hero */}
      <section className="hero" aria-label="Sun World Tea Introduction">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/hero-ceylon-tea.jpg"
            alt=""
            className="hero__image"
            fetchPriority="high"
          />
          <div className="hero__overlay" />
        </div>

        <div className="container hero__body">
          <div className="hero__content">
            <span className="kicker kicker--light">Sri Lanka · Fine Ceylon Tea Boutique</span>
            <h1 className="hero__title">
              Pure Ceylon Tea, <em>Curated</em> for the Modern Palate
            </h1>
            <p className="hero__lead">
              Welcome to <strong>Sun World Tea</strong>—a newly established Sri Lankan tea boutique
              born from a genuine passion for fresh leaves, unhurried hospitality, and the quiet
              elegance of authentic Ceylon tea craftsmanship.
            </p>
            <div className="hero__actions">
              <Link to="/collection" className="btn btn--gold">
                <span>Explore The Collection</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--outline-light">
                <MapPin size={16} />
                <span>Visit Our Shop</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__strip">
          <div className="container hero__strip-inner">
            <div className="hero__pillar">
              <Leaf size={17} className="hero__pillar-icon" />
              <span>Freshly Sourced Pure Ceylon Leaves</span>
            </div>
            <div className="hero__pillar">
              <Sparkles size={17} className="hero__pillar-icon" />
              <span>Whole-Leaf OP1, Silver Tips &amp; Brisk BOPF</span>
            </div>
            <div className="hero__pillar">
              <Coffee size={17} className="hero__pillar-icon" />
              <span>Personal In-Boutique Tasting Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Tea Highlights */}
      <section className="section section--ivory" aria-labelledby="signature-heading">
        <div
          ref={highlightsReveal.ref}
          className={`container reveal${highlightsReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="highlights__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="kicker">Signature Highlights</span>
              <h2 id="signature-heading" className="section-title">
                Four Expressions of <em>Ceylon</em>
              </h2>
              <p className="section-lead">
                Discover a curated glimpse of our boutique showcase—from delicate sun-dried white
                buds to robust highland brews and aromatic island spice blends.
              </p>
            </div>

            <Link to="/collection" className="btn btn--outline-dark">
              <span>View Full Collection</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="highlights__grid">
            {featuredTeas.map((tea) => (
              <Link key={tea.id} to="/collection" className="highlight-card">
                <div className="highlight-card__media">
                  <img
                    src={tea.image}
                    alt={`${tea.name} — ${tea.grade} Ceylon tea`}
                    className="highlight-card__img"
                    loading="lazy"
                  />
                  <span className="highlight-card__badge">{tea.grade}</span>
                </div>

                <div className="highlight-card__body">
                  <span className="highlight-card__elevation">{tea.elevation}</span>
                  <h3 className="highlight-card__title">{tea.name}</h3>
                  <div className="highlight-card__liquor">
                    <span
                      className="liquor-dot"
                      style={{ backgroundColor: tea.liquorHex }}
                      aria-hidden="true"
                    />
                    <span>{tea.liquorColor}</span>
                  </div>
                  <div className="highlight-card__notes">
                    {tea.flavorNotes.slice(0, 3).map((note) => (
                      <span key={note} className="note-pill">
                        {note}
                      </span>
                    ))}
                  </div>
                  <div className="highlight-card__footer">
                    <span>Explore Tasting Notes</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Art of Ceylon Tea Grades (Teaser) */}
      <section className="section section--forest grades-teaser" aria-labelledby="grades-teaser-heading">
        <div
          ref={gradesReveal.ref}
          className={`container grades-teaser__layout reveal${gradesReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="grades-teaser__copy">
            <span className="kicker">The Art of Ceylon Tea Grades</span>
            <h2 id="grades-teaser-heading" className="section-title">
              Every Leaf Size Tells a Different <em>Story</em>
            </h2>
            <p className="section-lead">
              In Sri Lanka, tea grades such as OP1, FBOP, BOP, and BOPF do not rank flavor from
              inferior to superior—they describe leaf size, roll, and how quickly the leaf releases
              its aroma and strength into your cup.
            </p>
            <p className="section-lead">
              Long wiry whole leaves deliver luminous, floral elegance meant to be sipped plain,
              while finer highland fannings brew brisk, coppery richness crafted for silky milk tea.
            </p>
            <div style={{ marginTop: '0.6rem' }}>
              <Link to="/collection#grade-guide" className="btn btn--gold">
                <span>Read the Tea Grade Guide</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grades-teaser__cards">
            {teaserGrades.map((grade) => (
              <div key={grade.id} className="grade-mini">
                <div className="grade-mini__head">
                  <span className="grade-mini__code">{grade.code}</span>
                  <span
                    className="liquor-dot"
                    style={{
                      backgroundColor: grade.liquorHex,
                      width: '13px',
                      height: '13px',
                      boxShadow: '0 0 0 2px rgba(250,247,242,0.18)',
                    }}
                    title={`Liquor: ${grade.liquorCharacter}`}
                  />
                </div>
                <span className="grade-mini__name">{grade.fullName}</span>
                <p className="grade-mini__text">{grade.bestEnjoyed}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                  <StrengthMeter level={grade.strength} label={grade.strengthLabel} tone="dark" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Founder / Owner Feature Spotlight */}
      <section className="section section--parchment" aria-labelledby="founder-heading">
        <div
          ref={founderReveal.ref}
          className={`container founder-spotlight__grid reveal${founderReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="founder-spotlight__frame">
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

          <div className="founder-spotlight__content">
            <span className="kicker">A Personal Welcome</span>
            <h2 id="founder-heading" className="section-title">
              Why We Opened <em>Sun World Tea</em>
            </h2>
            <blockquote className="founder-spotlight__quote">
              “We wanted to create a calm, honest space in Sri Lanka where anyone—whether a lifelong
              tea drinker or a first-time visitor—can smell truly fresh Ceylon leaves and fall in
              love with the craft behind every cup.”
            </blockquote>
            <p className="founder-spotlight__body">
              Sun World Tea is a new chapter, shaped not by dusty clichés, but by genuine excitement
              for what Sri Lankan tea tastes like when it is sourced fresh, stored with care, and
              shared personally. Every time you step into our boutique, we invite you to slow down,
              compare grades side by side, and discover the aroma that feels unmistakably yours.
            </p>

            <div className="founder-spotlight__signoff">
              <span className="founder-spotlight__sig-name">Founder, Sun World Tea</span>
              <span className="founder-spotlight__sig-role">Sri Lanka · Modern Ceylon Tea Boutique</span>
            </div>

            <div style={{ marginTop: '0.4rem' }}>
              <Link to="/about" className="btn btn--forest">
                <span>Meet the Founder &amp; Our Story</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Google Reviews Section */}
      <section className="section section--ivory" aria-labelledby="reviews-heading">
        <div
          ref={reviewsReveal.ref}
          className={`container reveal${reviewsReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="reviews-header">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <span className="kicker">Guest Impressions</span>
              <h2 id="reviews-heading" className="section-title">
                Warm Words from Our <em>Visitors</em>
              </h2>
              <p className="section-lead">
                Nothing means more to a newly opened boutique than the conversations and memories
                shared over a fresh cup of Ceylon tea.
              </p>
            </div>

            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="google-rating-pill"
              aria-label="View Sun World Tea 5-star reviews on Google Maps"
            >
              <span className="google-rating-pill__score">5.0</span>
              <div className="google-rating-pill__meta">
                <div className="stars-row" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="#E8C15D" stroke="#E8C15D" />
                  ))}
                </div>
                <span className="google-rating-pill__label">
                  <GoogleGIcon size={16} />
                  <span>Google Maps Reviews</span>
                </span>
              </div>
            </a>
          </div>

          <div className="reviews-grid">
            {GOOGLE_REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-card__top">
                  <div className="stars-row" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} size={14} fill="#E8C15D" stroke="#E8C15D" />
                    ))}
                  </div>
                  <GoogleGIcon size={16} />
                </div>

                <p className="review-card__quote">“{review.quote}”</p>
                <span className="review-card__tea">{review.teaMentioned}</span>

                <div className="review-card__author">
                  <span className="review-card__name">{review.author}</span>
                  <span className="review-card__origin">
                    {review.origin} · {review.dateLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="reviews-cta-row">
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--forest"
            >
              <span>Read All Reviews on Google Maps</span>
              <ExternalLink size={15} />
            </a>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-dark"
            >
              <Star size={15} />
              <span>Leave Us a Review</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
