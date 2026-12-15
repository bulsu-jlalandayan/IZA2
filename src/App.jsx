import React from 'react';
import portrait from '../images/profile image.jpeg';
import cat from '../images/image1.jpg';
import strawberries from '../images/image 2.jpg';
import flowers from '../images/image 3.jpg';
import SwipeRow from './components/SwipeRow.jsx';
import CardSwap from './components/CardSwap.jsx';
import { useReducedMotion } from 'motion/react';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/19xeBGJuUZ/',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/exquisite.nincompoop?avpt=eGZ2eDEwdG5nNnNnemxq',
  },
];

const experience = [
  {
    number: '01',
    title: 'Digital Customer Service',
    description: 'Inbound customer calls in digital customer service.',
  },
  {
    number: '02',
    title: 'Financial & Banking',
    description: 'Inbound customer calls across financial and banking services.',
  },
  {
    number: '03',
    title: 'Insurance',
    description: 'Inbound customer calls in the insurance sector.',
  },
];

const gallery = [
  { title: 'Ginger cat', image: cat, alt: 'A close-up portrait of a ginger cat' },
  {
    title: 'Fresh strawberries',
    image: strawberries,
    alt: 'Fresh strawberries gathered in a basket',
  },
  {
    title: 'Yellow daffodils',
    image: flowers,
    alt: 'Yellow daffodils blooming in a garden',
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 15.5 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M6.3 3.5H4.7c-.8 0-1.4.7-1.3 1.5.8 6.1 5.6 10.9 11.7 11.7.8.1 1.5-.5 1.5-1.3v-1.7c0-.6-.4-1.1-1-1.3l-2.2-.5c-.5-.1-1 .1-1.3.5l-.7.9a12.1 12.1 0 0 1-4.9-4.9l.9-.7c.4-.3.6-.8.5-1.3l-.5-2.2c-.1-.5-.6-.9-1.1-.9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M3 4.5h14v10H9l-4.5 3v-3H3z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M6.5 8h7m-7 3h4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none">
      <path
        d="M18 2c1.7 8.3 7.7 14.3 16 16-8.3 1.7-14.3 7.7-16 16C16.3 25.7 10.3 19.7 2 18 10.3 16.3 16.3 10.3 18 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const phoneActions = [
  { id: 'call', label: 'Call', icon: <PhoneIcon /> },
  {
    id: 'text',
    label: 'Text',
    icon: <MessageIcon />,
    onSelect: () => window.location.assign('sms:+639757744117'),
  },
];

function handlePhoneCommit(action) {
  if (action.id === 'call') window.location.assign('tel:+639757744117');
}

function App() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Flordeliza Agascon, home">
          <span className="brand-mark">FA</span>
          <span className="brand-caption">PERSONAL PORTFOLIO</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#moments">Moments</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="header-contact"
          href="tel:+639757744117"
          aria-label="Call Flordeliza Agascon"
        >
          <span>Let’s connect</span>
          <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow"><span /> PEOPLE FIRST, ALWAYS</p>
            <h1 id="hero-heading">
              Flordeliza
              <br />
              <em>Agascon</em>
            </h1>
            <p className="hero-role">BPO Process Associate</p>
            <p className="hero-description">
              Solid experience handling inbound calls across Digital Customer Service,
              Financial &amp; Banking, and Insurance.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">
                Explore my experience <ArrowIcon />
              </a>
              <a className="text-link" href="#contact">Get in touch</a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              Thoughtful conversations. Meaningful support.
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-orbit" aria-hidden="true"><Sparkle /></div>
            <div className="portrait-frame">
              <img src={portrait} alt="Flordeliza Agascon in professional attire" />
            </div>
            <div className="portrait-seal">
              <Sparkle />
              <span>WARMTH<br />IN EVERY<br />CONVERSATION</span>
            </div>
            <span className="portrait-index">01 — 03</span>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-icon" aria-hidden="true">↓</span>
            Scroll to discover
          </a>
        </section>

        <section className="about section-wrap" id="about" aria-labelledby="about-heading">
          <div className="section-kicker"><span /> A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2 id="about-heading">
              Every call is a chance to make someone feel <em>heard.</em>
            </h2>
            <div className="about-copy">
              <p>
                I’m Flordeliza, a Process Associate with solid experience handling inbound
                calls across Digital Customer Service, Financial &amp; Banking, and Insurance.
              </p>
              <p>
                I believe good customer service starts with listening, clear communication,
                and treating every person with care.
              </p>
              <a className="underlined-link" href="#contact">
                Let’s start a conversation <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="about-rule">
            <span>INBOUND CALL EXPERIENCE</span>
            <span>THREE SERVICE AREAS</span>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-heading">
          <div className="section-wrap">
            <div className="experience-heading">
              <div>
                <div className="section-kicker"><span /> AREAS OF EXPERIENCE</div>
                <h2 id="experience-heading">Here to help, <em>across industries.</em></h2>
              </div>
              <p>
                Experience handling inbound customer calls across three distinct service
                areas.
              </p>
            </div>
            <div className="experience-grid">
              {experience.map((item) => (
                <article className="experience-card" key={item.number}>
                  <span className="card-number">{item.number}</span>
                  <div className="card-mark" aria-hidden="true"><span /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-bottom">CUSTOMER CARE</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="moments section-wrap" id="moments" aria-labelledby="moments-heading">
          <div className="moments-heading">
            <div className="section-kicker"><span /> A FEW LITTLE DETAILS</div>
            <h2 id="moments-heading">Life in <em>full color.</em></h2>
            <p>A small gallery of the images I wanted to share.</p>
          </div>
          <div className="gallery-swap-wrap">
            <CardSwap
              items={gallery}
              width={280}
              height={300}
              cardDistance={30}
              verticalDistance={30}
              depth={70}
              skewAmount={4}
              visibleCards={3}
              delay={4000}
              speed={0.9}
              bounce={0.22}
              parallax={0.18}
              hoverSpread={0.07}
              dim={0.25}
              cardRadius={16}
              theme="light"
              autoplay={!prefersReducedMotion}
              pauseOnHover
              draggable
              label="Flordeliza's photo gallery"
            />
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div className="contact-inner">
            <div className="section-kicker section-kicker-light"><span /> LET’S CONNECT</div>
            <h2 id="contact-heading">Every good connection<br />starts <em>with hello.</em></h2>
            <p>
              For professional inquiries or a friendly conversation, I’d love to hear from you.
            </p>
            <SwipeRow
              className="contact-number-row"
              actions={phoneActions}
              actionColor="#642f37"
              drawerColor="#80613f"
              rowColor="#f8f3ec"
              textColor="#30251d"
              height={56}
              radius={5}
              actionWidth={76}
              fullSwipe={false}
              haptic={false}
              label="Call or text Flordeliza Agascon"
              onCommit={handlePhoneCommit}
            >
              <div className="contact-number-content">
                <span className="contact-number-icon"><PhoneIcon /></span>
                <span className="contact-number-copy">
                  <span className="contact-number-label">PHONE</span>
                  <span className="contact-number-value">+63 975 774 4117</span>
                </span>
                <span className="contact-swipe-prompt">SWIPE <ArrowIcon /></span>
              </div>
            </SwipeRow>
            <p className="phone-swipe-hint">Swipe left to reveal call and text options.</p>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                  {item.label} <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
          <div className="contact-ornament" aria-hidden="true"><Sparkle /></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">Flordeliza Agascon</a>
        <span>BPO PROCESS ASSOCIATE</span>
        <span>© {new Date().getFullYear()} · MADE WITH CARE</span>
      </footer>

    </>
  );
}

export default App;
