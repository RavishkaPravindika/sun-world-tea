import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Clock,
  MessageCircle,
  Scale,
  Thermometer,
} from 'lucide-react';
import {
  CEYLON_TEA_GRADES,
  TEA_CATEGORIES,
  TEA_VARIETIES,
  type TeaCategory,
} from '../data/teas';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { LeafVisual, StrengthMeter } from '../components/LeafVisual';
import { useReveal } from '../hooks/useReveal';
import './CollectionPage.css';

export const CollectionPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | TeaCategory>('All');
  const guideReveal = useReveal();

  const filteredTeas = useMemo(() => {
    if (activeCategory === 'All') return TEA_VARIETIES;
    return TEA_VARIETIES.filter((tea) => tea.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TEA_VARIETIES.length };
    TEA_VARIETIES.forEach((tea) => {
      counts[tea.category] = (counts[tea.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  return (
    <>
      {/* 1. Editorial Page Header */}
      <section className="page-hero" aria-labelledby="collection-heading">
        <div className="container">
          <div className="page-hero__inner">
            <span className="kicker kicker--light">The Collection · Pure Ceylon Varieties</span>
            <h1 id="collection-heading" className="page-hero__title">
              Sri Lankan Tea, <em>In Every Shade of Gold</em>
            </h1>
            <p className="page-hero__lead">
              From hand-plucked Silver Tips and graceful whole-leaf OP1 to brisk highland BOPF and
              authentic island spice infusions—explore our curated showcase and discover how leaf
              craftsmanship shapes every cup.
            </p>
            <div className="collection-hero-actions">
              <a href="#grade-guide" className="btn btn--gold">
                <span>Ceylon Tea Grade Guide</span>
                <ArrowDown size={15} />
              </a>
              <Link to="/contact" className="btn btn--outline-light">
                <span>Book an In-Store Visit</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Tea Varieties Showcase */}
      <section className="section section--ivory" aria-labelledby="varieties-heading">
        <div className="container">
          <div className="section-header">
            <span className="kicker">Curated Tea Showcase</span>
            <h2 id="varieties-heading" className="section-title">
              Explore by <em>Tea Style</em>
            </h2>
            <p className="section-lead">
              Every selection at Sun World Tea is presented for sensory discovery in our boutique.
              Browse tasting profiles, ideal steeping guidance, and serving notes—or message us
              directly on WhatsApp about any tea that catches your eye.
            </p>
          </div>

          <div className="filter-bar" role="region" aria-label="Filter teas by category">
            <div className="filter-pills" role="tablist" aria-label="Tea Categories">
              {TEA_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-pill${isActive ? ' filter-pill--active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="filter-pill__count">{categoryCounts[category] ?? 0}</span>
                  </button>
                );
              })}
            </div>
            <p className="filter-status" aria-live="polite">
              Showing <strong>{filteredTeas.length}</strong>{' '}
              {filteredTeas.length === 1 ? 'variety' : 'varieties'}
            </p>
          </div>

          <div className="tea-grid">
            {filteredTeas.map((tea) => {
              const inquiryMessage = `Hello Sun World Tea! I would love to inquire about your ${tea.name} (${tea.grade}) and learn more about tasting or availability at your boutique.`;

              return (
                <article key={tea.id} className="tea-card">
                  <div className="tea-card__media">
                    <img
                      src={tea.image}
                      alt={`${tea.name} — ${tea.subtitle}`}
                      className="tea-card__img"
                      loading="lazy"
                    />
                    <div className="tea-card__badges">
                      <span className="tea-card__grade">{tea.grade}</span>
                      <span className="tea-card__cat">{tea.category}</span>
                    </div>
                  </div>

                  <div className="tea-card__body">
                    <div className="tea-card__meta">
                      <span className="tea-card__elevation">{tea.elevation}</span>
                      <h3 className="tea-card__title">{tea.name}</h3>
                      <span className="tea-card__subtitle">{tea.subtitle}</span>
                    </div>

                    <p className="tea-card__desc">{tea.description}</p>

                    <div className="tea-sensory">
                      <div className="tea-sensory__row">
                        <span className="tea-sensory__label">Aroma</span>
                        <span className="tea-sensory__value">{tea.aroma}</span>
                      </div>
                      <div className="tea-sensory__row">
                        <span className="tea-sensory__label">Liquor</span>
                        <span className="tea-sensory__value">
                          <span
                            className="liquor-dot"
                            style={{ backgroundColor: tea.liquorHex }}
                            aria-hidden="true"
                          />
                          <span>{tea.liquorColor}</span>
                        </span>
                      </div>
                    </div>

                    <div className="tea-card__notes" aria-label="Flavor notes">
                      {tea.flavorNotes.map((note) => (
                        <span key={note} className="note-pill">
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="tea-steeping" aria-label="Ideal steeping guidance">
                      <div className="tea-steeping__item">
                        <Thermometer size={15} className="tea-steeping__icon" />
                        <span className="tea-steeping__val">{tea.steeping.temperature}</span>
                        <span className="tea-steeping__lbl">Water Temp</span>
                      </div>
                      <div className="tea-steeping__item">
                        <Clock size={15} className="tea-steeping__icon" />
                        <span className="tea-steeping__val">{tea.steeping.duration}</span>
                        <span className="tea-steeping__lbl">Steep Time</span>
                      </div>
                      <div className="tea-steeping__item">
                        <Scale size={15} className="tea-steeping__icon" />
                        <span className="tea-steeping__val">{tea.steeping.measure}</span>
                        <span className="tea-steeping__lbl">Measure</span>
                      </div>
                    </div>

                    <div className="tea-serving-row">
                      <div className="tea-serving-tags" aria-label="Best serving style">
                        {tea.bestServed.map((style) => (
                          <span key={style} className="serving-tag">
                            {style}
                          </span>
                        ))}
                      </div>
                      <StrengthMeter level={tea.strength} />
                    </div>

                    <a
                      href={buildWhatsAppUrl(inquiryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tea-card__cta"
                    >
                      <MessageCircle size={15} />
                      <span>Inquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Understanding Ceylon Tea Grades (Educational Section) */}
      <section
        id="grade-guide"
        className="section section--parchment grade-guide"
        aria-labelledby="grade-guide-heading"
      >
        <div
          ref={guideReveal.ref}
          className={`container reveal${guideReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="section-header section-header--center">
            <span className="kicker">Educational Guide</span>
            <h2 id="grade-guide-heading" className="section-title">
              Understanding <em>Ceylon Tea Grades</em>
            </h2>
            <p className="section-lead">
              Sri Lankan tea grades classify the physical size and craftsmanship of the tea leaf—from
              long, wiry whole leaves to crisp broken cuts and downy tips. Use this guide to match
              each grade with your preferred aroma, liquor depth, and daily ritual.
            </p>
          </div>

          <div className="grade-guide__grid">
            {CEYLON_TEA_GRADES.map((grade) => (
              <article key={grade.id} className="grade-card">
                <div className="grade-card__header">
                  <div className="grade-card__titles">
                    <span className="grade-card__code">{grade.code}</span>
                    <h3 className="grade-card__name">{grade.fullName}</h3>
                  </div>
                  <div className="grade-card__visual" title={`${grade.code} leaf visual`}>
                    <LeafVisual type={grade.leafVisual} />
                  </div>
                </div>

                <p className="grade-card__summary">{grade.summary}</p>

                <div className="grade-card__specs">
                  <div className="grade-spec">
                    <span className="grade-spec__label">Leaf Appearance</span>
                    <span className="grade-spec__value">{grade.leafAppearance}</span>
                  </div>
                  <div className="grade-spec">
                    <span className="grade-spec__label">Liquor Color</span>
                    <span className="grade-spec__value">
                      <span
                        className="liquor-dot"
                        style={{ backgroundColor: grade.liquorHex }}
                        aria-hidden="true"
                      />
                      <span>{grade.liquorCharacter}</span>
                    </span>
                  </div>
                  <div className="grade-spec">
                    <span className="grade-spec__label">Aroma Profile</span>
                    <span className="grade-spec__value">{grade.aromaProfile}</span>
                  </div>
                  <div className="grade-spec">
                    <span className="grade-spec__label">Best Enjoyed</span>
                    <span className="grade-spec__value">{grade.bestEnjoyed}</span>
                  </div>
                </div>

                <div className="grade-card__footer">
                  <span className="grade-card__strength-label">Brew Strength &amp; Body</span>
                  <StrengthMeter level={grade.strength} label={grade.strengthLabel} />
                </div>
              </article>
            ))}
          </div>

          <div className="collection-callout">
            <div className="collection-callout__copy">
              <span className="kicker kicker--light">Experience the Difference In Person</span>
              <h3 className="collection-callout__title">
                Compare OP1, FBOP, BOPF &amp; Silver Tips Side by Side
              </h3>
              <p className="collection-callout__text">
                Reading about tea is only the beginning. Stop by Sun World Tea to inspect the dry
                leaves up close, breathe in their fresh Sri Lankan aroma, and enjoy a complimentary
                guided conversation around the grades that best match your taste.
              </p>
            </div>

            <Link to="/contact" className="btn btn--gold">
              <span>Plan Your Boutique Visit</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
