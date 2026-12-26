import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Menu, MessageCircle, X } from 'lucide-react';
import { BrandEmblem } from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'The Collection', to: '/collection' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const headerClass = [
    'site-header',
    isHome && !scrolled ? 'site-header--hero-top' : '',
    scrolled ? 'site-header--scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Hello Sun World Tea! I would love to inquire about your Ceylon tea collection or visiting the boutique.',
  );

  return (
    <>
      <header className={headerClass}>
        <div className="container site-header__inner">
          <Link to="/" className="site-logo" aria-label="Sun World Tea — Home">
            <BrandEmblem size={46} />
            <span className="site-logo__text">
              <span className="site-logo__name">{SITE_CONFIG.brandName}</span>
              <span className="site-logo__sub">Ceylon Tea Boutique</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-header__cta"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`drawer-backdrop${drawerOpen ? ' drawer-backdrop--open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Sleek Mobile Navigation Drawer */}
      <aside
        id="mobile-navigation-drawer"
        className={`mobile-drawer${drawerOpen ? ' mobile-drawer--open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="mobile-drawer__top">
            <Link to="/" className="site-logo" onClick={() => setDrawerOpen(false)}>
              <BrandEmblem size={38} />
              <span className="site-logo__text">
                <span className="site-logo__name" style={{ fontSize: '1.15rem' }}>
                  {SITE_CONFIG.brandName}
                </span>
                <span className="site-logo__sub">Sri Lanka</span>
              </span>
            </Link>

            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mobile-drawer__nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `mobile-drawer__link${isActive ? ' mobile-drawer__link--active' : ''}`
                }
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} strokeWidth={1.6} />
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mobile-drawer__footer">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold"
            style={{ width: '100%' }}
          >
            <MessageCircle size={16} />
            <span>Inquire on WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light"
            style={{ width: '100%' }}
          >
            <MapPin size={16} />
            <span>View on Google Maps</span>
          </a>
          <p className="mobile-drawer__note">
            {SITE_CONFIG.addressLine2}, {SITE_CONFIG.addressLine3}
          </p>
        </div>
      </aside>
    </>
  );
};
