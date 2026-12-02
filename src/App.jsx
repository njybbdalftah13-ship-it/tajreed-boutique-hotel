import { useEffect, useState } from 'react'
import { copy } from './i18n.js'
import './App.css'

const BOOKING_URL = ''

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

const HERO_IMG = img('1582719478250-c89cae4dc85b', 1600)
const ABOUT_IMG = img('1600585154340-be6161a56a0c', 1200)
const ROOM_IMGS = [
  img('1611892440504-42a792e24d32', 900),
  img('1590490360182-c33d57733427', 900),
  img('1631049307264-da0ec9d70304', 900),
]
const DINING_IMGS = [
  img('1517248135467-4c7edcad34c4', 1000),
  img('1414235077428-338989a2e8c0', 1000),
]
const GALLERY_IMGS = [
  img('1582719478250-c89cae4dc85b', 800),
  img('1600607687939-ce8a6c25118c', 800),
  img('1600566753086-00f18fb6b3ea', 800),
  img('1600585154526-990dced4db0d', 800),
  img('1517248135467-4c7edcad34c4', 800),
  img('1414235077428-338989a2e8c0', 800),
]

function BookingLink({ t, className = 'btn btn-primary' }) {
  return (
    <a className={className} href={BOOKING_URL || '#contact'}>
      {t.nav.book}
    </a>
  )
}

function Navbar({ t, toggleLang }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['home', t.nav.home],
    ['about', t.nav.about],
    ['rooms', t.nav.rooms],
    ['dining', t.nav.dining],
    ['gallery', t.nav.gallery],
    ['contact', t.nav.contact],
  ]

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__brand-mark">T</span>
          <span className="nav__brand-text">Tajreed</span>
        </a>

        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__lang"
            onClick={toggleLang}
            aria-label="Switch language"
          >
            {t.nav.lang}
          </button>
          <BookingLink t={t} className="btn btn-primary nav__book" />
          <button
            type="button"
            className="nav__burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <div className="hero__media">
        <img src={HERO_IMG} alt="" loading="eager" fetchpriority="high" />
      </div>
      <div className="hero__overlay" />
      <div className="hero__side-rays" aria-hidden="true" />
      <div className="container hero__content">
        <p className="eyebrow hero__eyebrow">{t.hero.eyebrow}</p>
        <h1 className="hero__title">
          <span className="hero__title-mask" aria-hidden="true">{t.hero.title}</span>
          {t.hero.title}
        </h1>
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <div className="hero__cta">
          <a className="btn btn-primary" href="#rooms">
            {t.hero.cta}
          </a>
          <BookingLink t={t} className="btn btn-ghost" />
        </div>
        <a href="#about" className="hero__scroll">
          <span className="hero__scroll-line" />
          {t.hero.scroll}
        </a>
      </div>
    </section>
  )
}

function About({ t }) {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__media">
          <img src={ABOUT_IMG} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="about__body">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="about__title">{t.about.title}</h2>
          <p className="about__subtitle">{t.about.subtitle}</p>
          <p className="about__text">{t.about.p1}</p>
          <p className="fineprint">{t.about.note}</p>
        </div>
      </div>
    </section>
  )
}

function Rooms({ t }) {
  return (
    <section id="rooms" className="section rooms">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{t.rooms.eyebrow}</p>
          <h2 className="section__title">{t.rooms.title}</h2>
          <p className="lead">{t.rooms.intro}</p>
        </div>
        <div className="rooms__grid">
          {t.rooms.items.map((item, i) => (
            <article
              key={item.name}
              className="room-card"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.removeProperty('--mouse-x');
                e.currentTarget.style.removeProperty('--mouse-y');
              }}
            >
              <div className="room-card__media">
                <img src={ROOM_IMGS[i]} alt="" loading="lazy" decoding="async" />
                <div className="room-card__glow" aria-hidden="true" />
              </div>
              <div className="room-card__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="rooms__foot">
          <p className="fineprint">{t.rooms.note}</p>
          <a className="btn btn-outline" href="#contact">
            {t.rooms.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

function Dining({ t }) {
  return (
    <section id="dining" className="section dining">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{t.dining.eyebrow}</p>
          <h2 className="section__title">{t.dining.title}</h2>
          <p className="lead">{t.dining.intro}</p>
        </div>
        <div className="dining__layout">
          <article className="dining-main">
            <div className="dining-main__media">
              <img src={DINING_IMGS[0]} alt="" loading="eager" decoding="async" />
            </div>
            <div className="dining-main__content">
              <h3>{t.dining.restaurant.name}</h3>
              <p>{t.dining.restaurant.desc}</p>
            </div>
          </article>
          <article className="dining-secondary">
            <div className="dining-secondary__media">
              <img src={DINING_IMGS[1]} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="dining-secondary__content">
              <h3>{t.dining.rooftop.name}</h3>
              <p>{t.dining.rooftop.desc}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function Gallery({ t }) {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((i) => i === null ? 0 : (i + 1) % GALLERY_IMGS.length)
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => i === null ? GALLERY_IMGS.length - 1 : (i - 1 + GALLERY_IMGS.length) % GALLERY_IMGS.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeIndex])

  const openLightbox = (index) => setActiveIndex(index)
  const closeLightbox = () => setActiveIndex(null)
  const nextImage = () => setActiveIndex((i) => (i + 1) % GALLERY_IMGS.length)
  const prevImage = () => setActiveIndex((i) => (i - 1 + GALLERY_IMGS.length) % GALLERY_IMGS.length)

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">{t.gallery.eyebrow}</p>
          <h2 className="section__title">{t.gallery.title}</h2>
          <p className="fineprint">{t.gallery.note}</p>
        </div>
        <div className="gallery__grid">
          {GALLERY_IMGS.map((src, index) => (
            <button
              type="button"
              className={`gallery__item gallery__item--${index}`}
              key={src}
              onClick={() => openLightbox(index)}
              aria-label={`${t.gallery.open} ${index + 1}`}
            >
              <img src={src} alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
              <span className="gallery__overlay" aria-hidden="true">
                <span className="gallery__zoom">{t.gallery.open}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label={t.gallery.close}
            onClick={closeLightbox}
          >
            {t.gallery.close}
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label={t.gallery.prev || 'السابق'}
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label={t.gallery.next || 'التالي'}
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_IMGS[activeIndex]}
              alt=""
              loading="eager"
              decoding="async"
            />
            <p className="lightbox__counter">{activeIndex + 1} / {GALLERY_IMGS.length}</p>
          </div>
        </div>
      )}
    </section>
  )
}

function Contact({ t }) {
  return (
    <section id="contact" className="section contact">
      <div className="container contact__layout">
        <div className="contact__info">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="contact__title">{t.contact.title}</h2>
          <p className="contact__lead">{t.contact.intro}</p>
          
          <dl className="contact__details">
            <div className="contact__detail">
              <dt>{t.contact.addressLabel}</dt>
              <dd>{t.contact.address}</dd>
            </div>
            <div className="contact__detail">
              <dt>{t.contact.hoursLabel}</dt>
              <dd>{t.contact.hours}</dd>
            </div>
            <div className="contact__detail">
              <dt>{t.contact.emailLabel}</dt>
              <dd>
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
              </dd>
            </div>
            <div className="contact__detail">
              <dt>{t.contact.phoneLabel}</dt>
              <dd>
                <a href={`tel:${t.contact.phone}`}>{t.contact.phone}</a>
              </dd>
            </div>
          </dl>
          
          <a className="btn btn-primary" href={BOOKING_URL || '#home'}>{t.contact.cta}</a>
        </div>
        
        <div className="contact__map-wrapper">
          <div className="contact__map-placeholder" aria-label={t.contact.mapNote}>
            <div className="contact__map-pattern" />
            <div className="contact__map-content">
              <span className="contact__map-mark" aria-hidden="true">T</span>
              <p>{t.contact.mapNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ t }) {
  const currentYear = new Date().getFullYear()
  const navLinks = [
    ['#about', t.nav.about],
    ['#rooms', t.nav.rooms],
    ['#dining', t.nav.dining],
    ['#gallery', t.nav.gallery],
    ['#contact', t.nav.contact],
  ]
  const contactInfo = [
    { icon: '✉', label: t.contact.emailLabel, value: t.contact.email, href: `mailto:${t.contact.email}` },
    { icon: '📞', label: t.contact.phoneLabel, value: t.contact.phone, href: `tel:${t.contact.phone}` },
    { icon: '📍', label: t.contact.addressLabel, value: t.contact.address, href: '#contact' },
  ]

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="footer__logo" aria-label="Tajreed Boutique Hotel">Tajreed</span>
          <p>{t.footer.tagline}</p>
        </div>
        <nav className="footer__nav" aria-label={t.footer.linksTitle}>
          <h4>{t.footer.linksTitle}</h4>
          <ul>
            {navLinks.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="footer__contact" aria-label={t.footer.contactTitle}>
          <h4>{t.footer.contactTitle}</h4>
          <ul>
            {contactInfo.map((item, i) => (
              <li key={i}>
                <a href={item.href}>
                  <span className="footer__contact-icon" aria-hidden="true">{item.icon}</span>
                  <span className="footer__contact-text">
                    <span className="footer__contact-label">{item.label}</span>
                    <span className="footer__contact-value">{item.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="container footer__bottom">
        <p className="footer__copyright">
          &copy; {currentYear} Tajreed Boutique Hotel. {t.footer.rights}
        </p>
        <p className="fineprint">{t.footer.disclaimer}</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useState('ar')
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [lang, t.dir])

  const toggleLang = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))

  return (
    <>
      <Navbar t={t} toggleLang={toggleLang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Rooms t={t} />
        <Dining t={t} />
        <Gallery t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}