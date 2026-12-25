import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BrandEmblem } from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import './Footer.css';

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Sun World Tea! I saw your website and would love to learn more about your Ceylon teas.',
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          {/* Brand Column */}
          <div className="site-footer__brand">
            <Link to="/" className="site-logo">
              <BrandEmblem size={40} />
              <span className="site-logo__text">
                <span className="site-logo__name">{SITE_CONFIG.brandName}</span>
                <span className="site-logo__sub">Fine Ceylon Tea Boutique</span>
              </span>
            </Link>
            <p className="site-footer__desc">
              A modern Sri Lankan tea boutique dedicated to fresh, carefully selected pure Ceylon
              teas—from delicate whole-leaf OP1 and Silver Tips to brisk highland BOPF.
            </p>
            <span className="site-footer__badge">
              <Sparkles size={13} />
              100% Pure Sri Lankan Ceylon Tea
            </span>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="site-footer__col-title">Explore</h2>
            <ul className="site-footer__links">
              <li>
                <Link to="/" className="site-footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/collection" className="site-footer__link">
                  The Collection
                </Link>
              </li>
              <li>
                <Link to="/collection#grade-guide" className="site-footer__link">
                  Ceylon Tea Grade Guide
                </Link>
              </li>
              <li>
                <Link to="/about" className="site-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="site-footer__link">
                  Contact &amp; Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit Us */}
          <div>
            <h2 className="site-footer__col-title">Visit The Boutique</h2>
            <div className="site-footer__info-list">
              <div className="site-footer__info-item">
                <MapPin size={16} className="site-footer__info-icon" />
                <div>
                  <div>{SITE_CONFIG.addressLine1}</div>
                  <div>{SITE_CONFIG.addressLine2}</div>
                  <div>{SITE_CONFIG.addressLine3}</div>
                </div>
              </div>
              <div className="site-footer__info-item">
                <Clock size={16} className="site-footer__info-icon" />
                <div>
                  {SITE_CONFIG.openingHours.map((slot) => (
                    <div key={slot.days}>
                      {slot.days}: {slot.hours}
                    </div>
                  ))}
                </div>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link"
                style={{ color: 'var(--color-gold-light)', marginTop: '0.2rem' }}
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h2 className="site-footer__col-title">Connect With Us</h2>
            <div className="site-footer__info-list">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__info-item site-footer__link"
              >
                <MessageCircle size={16} className="site-footer__info-icon" />
                <span>WhatsApp: {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`} className="site-footer__info-item site-footer__link">
                <Phone size={16} className="site-footer__info-icon" />
                <span>Call: {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            <div className="site-footer__socials" aria-label="Social Media Links">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label="Sun World Tea on Instagram"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label="Sun World Tea on Facebook"
                title="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Crafted with passion in Sri Lanka.</p>

          <a
            href="https://ravishka.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__credit"
            aria-label="Designed and Developed by Ravishka"
          >
            <span className="site-footer__credit-label">Designed &amp; Developed by</span>
            <span className="site-footer__credit-logo">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 500 500"
                width="40"
                height="40"
                aria-hidden="true"
              >
                <defs>
                  {/* Defining the Cyan to Purple Gradient */}
                  <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00D4FF" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>

                {/* Scaled-down 'R' Logo Mark (70% size, centered) */}
                <g transform="translate(75, 60) scale(0.70)">
                  <path
                    fill="url(#brandGradient)"
                    d="M 70 50 L 250 50 A 150 150 0 0 1 340 320 L 430 420 L 364 420 L 220 260 L 220 340 L 170 340 L 170 150 L 336.6 150 A 100 100 0 0 0 250 100 L 120 100 L 120 420 L 70 420 Z M 220 200 L 220 260 L 257 301 A 100 100 0 0 0 350 200 Z"
                  />
                </g>

                {/* Prominent Brand Wordmark Centered Below */}
                <text
                  x="250"
                  y="470"
                  textAnchor="middle"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontSize="80"
                  fontWeight="900"
                  letterSpacing="10"
                  fill="url(#brandGradient)"
                >
                  RAVISHKA
                </text>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
