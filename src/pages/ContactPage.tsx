import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import './ContactPage.css';

const TEA_INTEREST_OPTIONS = [
  'General Inquiry',
  'OP / Whole Leaf Teas',
  'BOPF / Strong Brews',
  'Gift Inquiries',
  'Store Visit',
] as const;

type TeaInterest = (typeof TEA_INTEREST_OPTIONS)[number];

interface FormValues {
  fullName: string;
  contactInfo: string;
  teaInterest: TeaInterest;
  message: string;
}

interface FormErrors {
  fullName?: string;
  contactInfo?: string;
  message?: string;
}

function validateContactInfo(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/[^\d]/g, '');
  const isPhone = digits.length >= 7 && /^[+\d\s().-]+$/.test(trimmed);
  return isEmail || isPhone;
}

export const ContactPage: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    contactInfo: '',
    teaInterest: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const mapReveal = useReveal();

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (draft.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!draft.contactInfo.trim()) {
      nextErrors.contactInfo = 'Please provide an email address or phone number.';
    } else if (!validateContactInfo(draft.contactInfo)) {
      nextErrors.contactInfo = 'Please enter a valid email address or phone number.';
    }
    if (draft.message.trim().length < 8) {
      nextErrors.message = 'Please write a short message (at least 8 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value } as FormValues;
    setValues(updated);
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSubmitAttempt(true);
    const validationErrors = validate(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as (keyof FormErrors)[];
    if (errorKeys.length > 0) {
      // Smoothly bring the first invalid field into view on mobile viewports
      const firstInvalidEl = document.getElementById(errorKeys[0]);
      if (firstInvalidEl) {
        firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalidEl.focus({ preventScroll: true });
      }
      return;
    }

    const formattedMessage = [
      'Hello Sun World Tea,',
      '',
      `Name: ${values.fullName.trim()}`,
      `Contact: ${values.contactInfo.trim()}`,
      `Tea Interest: ${values.teaInterest}`,
      '',
      'Message:',
      values.message.trim(),
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    setLastWhatsAppUrl(whatsappUrl);

    // Reliable mobile + desktop launch: open in new tab, fall back cleanly if mobile blocks popups
    const openedTab = window.open(whatsappUrl, '_blank');
    if (openedTab) {
      try {
        openedTab.opener = null;
      } catch {
        // Ignore cross-origin opener assignment errors
      }
    } else {
      window.location.assign(whatsappUrl);
    }

    window.setTimeout(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      contactInfo: '',
      teaInterest: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setHasSubmitAttempt(false);
    setLastWhatsAppUrl(null);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Sun World Tea! I would love to inquire about visiting your boutique or learning more about your Ceylon teas.',
  );

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <>
      {/* Editorial Page Header */}
      <section className="page-hero" aria-labelledby="contact-heading">
        <div className="container">
          <div className="page-hero__inner">
            <span className="kicker kicker--light">Contact &amp; Visit Us</span>
            <h1 id="contact-heading" className="page-hero__title">
              Visit Our Boutique or <em>Message Us Directly</em>
            </h1>
            <p className="page-hero__lead">
              Whether you are planning a visit in Sri Lanka, looking for guidance on Ceylon tea
              grades, or inquiring about thoughtful tea gifts, we are always delighted to help
              personally on WhatsApp or in-store.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Boutique Info */}
      <section className="section section--ivory" aria-labelledby="whatsapp-form-heading">
        <div className="container contact-grid">
          {/* 1. WhatsApp-Connected Contact Form */}
          <div className="contact-form-card">
            <div className="contact-form-card__head">
              <span className="kicker">Direct WhatsApp Inquiry</span>
              <h2 id="whatsapp-form-heading" className="contact-form-card__title">
                Start a Conversation with Sun World Tea
              </h2>
              <p className="contact-form-card__sub">
                Complete the details below and submit to open a pre-filled WhatsApp chat directly
                with our boutique team.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span className="form-label__req">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Amaya Perera"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className={`form-control${errors.fullName ? ' form-control--error' : ''}`}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    required
                  />
                  {errors.fullName && (
                    <span id="fullName-error" className="form-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contactInfo" className="form-label">
                    Email or Phone Number <span className="form-label__req">*</span>
                  </label>
                  <input
                    id="contactInfo"
                    name="contactInfo"
                    type="text"
                    inputMode="text"
                    autoComplete="email"
                    placeholder="e.g. you@email.com or +94 77..."
                    value={values.contactInfo}
                    onChange={(e) => handleChange('contactInfo', e.target.value)}
                    className={`form-control${errors.contactInfo ? ' form-control--error' : ''}`}
                    aria-invalid={Boolean(errors.contactInfo)}
                    aria-describedby={errors.contactInfo ? 'contactInfo-error' : undefined}
                    required
                  />
                  {errors.contactInfo && (
                    <span id="contactInfo-error" className="form-error" role="alert">
                      {errors.contactInfo}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="teaInterest" className="form-label">
                  Tea Interest
                </label>
                <select
                  id="teaInterest"
                  name="teaInterest"
                  value={values.teaInterest}
                  onChange={(e) => handleChange('teaInterest', e.target.value)}
                  className="form-control"
                >
                  {TEA_INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Message <span className="form-label__req">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us which Ceylon tea varieties you'd love to explore, or let us know when you plan to visit..."
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className={`form-control${errors.message ? ' form-control--error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  required
                />
                {errors.message && (
                  <span id="message-error" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {hasSubmitAttempt && errorCount > 0 && (
                <div className="form-error-summary" role="alert">
                  Please check the highlighted {errorCount === 1 ? 'field' : 'fields'} above before
                  opening WhatsApp.
                </div>
              )}

              <div className="form-submit-row">
                <button type="submit" className="btn btn--forest" style={{ width: '100%' }}>
                  <Send size={15} />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
                <p className="form-whatsapp-note">
                  <MessageCircle size={15} />
                  <span>
                    Opens WhatsApp with your formatted inquiry addressed to{' '}
                    {SITE_CONFIG.phoneDisplay}.
                  </span>
                </p>
              </div>
            </form>

            {lastWhatsAppUrl && (
              <div
                ref={confirmationRef}
                className="form-confirmation"
                role="status"
                aria-live="polite"
              >
                <div className="form-confirmation__head">
                  <CheckCircle2 size={18} color="#124424" />
                  <span>Your WhatsApp message is ready!</span>
                </div>
                <p className="form-confirmation__text">
                  We prepared your WhatsApp inquiry. If WhatsApp did not open automatically, tap the
                  button below to launch the chat directly.
                </p>
                <div className="form-confirmation__actions">
                  <a
                    href={lastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--gold"
                  >
                    <MessageCircle size={15} />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button type="button" onClick={handleReset} className="btn btn--outline-dark">
                    Reset Form
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. Shop Details & Direct Links */}
          <aside className="contact-details" aria-label="Boutique Details and Direct Links">
            <div className="detail-card">
              <h2 className="detail-card__title">Boutique Details</h2>

              <div className="detail-list">
                <div className="detail-item">
                  <span className="detail-item__icon">
                    <MapPin size={18} />
                  </span>
                  <div className="detail-item__body">
                    <span className="detail-item__label">Location</span>
                    <div className="detail-item__value">
                      <div>{SITE_CONFIG.addressLine1}</div>
                      <div>{SITE_CONFIG.addressLine2}</div>
                      <div>{SITE_CONFIG.addressLine3}</div>
                    </div>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-item__icon">
                    <Clock size={18} />
                  </span>
                  <div className="detail-item__body">
                    <span className="detail-item__label">Opening Hours</span>
                    <div className="detail-item__value">
                      {SITE_CONFIG.openingHours.map((slot) => (
                        <div key={slot.days}>
                          <strong>{slot.days}:</strong> {slot.hours}
                        </div>
                      ))}
                    </div>
                    <span className="detail-item__note">{SITE_CONFIG.hoursNote}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-item__icon">
                    <Phone size={18} />
                  </span>
                  <div className="detail-item__body">
                    <span className="detail-item__label">Phone &amp; WhatsApp</span>
                    <a
                      href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                      className="detail-item__value"
                      style={{ color: 'var(--color-gold-light)' }}
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-item__icon">
                    <Mail size={18} />
                  </span>
                  <div className="detail-item__body">
                    <span className="detail-item__label">Email</span>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="detail-item__value">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="detail-card__actions">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--gold"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                  style={{ width: '100%' }}
                >
                  <Navigation size={15} />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            <div className="hours-note-card">
              <h3 className="hours-note-card__title">Planning a Group or Gift Visit?</h3>
              <p className="hours-note-card__text">
                Send us a quick WhatsApp message ahead of time if you are visiting with family,
                travelers, or looking to prepare bespoke Ceylon tea gift selections—we will have
                fresh leaves ready for you to sample.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Interactive Google Maps Embed */}
      <section className="section section--parchment" aria-labelledby="map-heading">
        <div
          ref={mapReveal.ref}
          className={`container reveal${mapReveal.visible ? ' reveal--visible' : ''}`}
        >
          <div className="map-section__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span className="kicker">Find Us in Sri Lanka</span>
              <h2 id="map-heading" className="section-title">
                Visit <em>Sun World Tea</em> on the Map
              </h2>
            </div>

            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--forest"
            >
              <span>Open Full Map &amp; Directions</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="map-wrapper">
            <iframe
              title="Sun World Tea Location on Google Maps"
              src={SITE_CONFIG.googleMapsEmbedSrc}
              width="400"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </>
  );
};
