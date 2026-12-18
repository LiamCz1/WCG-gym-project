import { useEffect, useState } from 'react';

const stats = [
  ['2023', 'National Program of Year'],
  ['Ages 2+', 'Rec to Olympic Level'],
  ['30+ Yrs', 'Hampton Roads Excellence']
];

const corePrograms = [
  {
    title: 'Preschool & Junior Gym',
    age: 'Ages 2 – 5',
    img: 'public/images/hero.jpg',
    desc: 'Play-centered movement classes building early balance, coordination, listening skills, and confidence on kid-scaled equipment.',
    cta: 'Explore Preschool →',
    gold: false
  },
  {
    title: 'Recreational Gymnastics',
    age: 'Ages 6 – 14+',
    img: 'public/images/sample-1.jpg',
    desc: 'Structured, pressure-free progression across vault, uneven bars, balance beam, and floor for beginners through advanced levels.',
    cta: 'View Rec Classes →',
    gold: false
  },
  {
    title: 'Tumbling & Agility',
    age: 'Ages 5 – 16',
    img: 'public/images/sample-2.jpg',
    desc: 'High-energy floor tumbling, handsprings, trampoline awareness, and dynamic obstacle-style strength & agility training.',
    cta: 'Try Tumbling →',
    gold: false
  },
  {
    title: 'USAG Competitive Team',
    age: 'Levels 3 – Elite',
    img: 'public/images/hero.jpg',
    desc: 'Home of the 2023 National Development Program of the Year — coaching Xcel, Levels 3–10, TOPs, Hopes, and International Elite.',
    cta: 'Book Team Eval →',
    gold: true
  }
];

const locations = {
  'newport-news': {
    title: 'Newport News Facility',
    subtitle: 'World Class Gymnastics · National Training Center',
    areaOverline: 'NEWPORT NEWS AREA',
    areaHeading: 'World Class Gymnastics — Newport News',
    summary: 'Our National Training Center in Newport News, home to year-round recreational classes (ages 2+), USAG competitive teams through Olympic level, and hosted invitationals.',
    address: '343 Bell King Road, Newport News, VA 23606',
    phone: '(757) 881-9920',
    phoneHref: 'tel:7578819920',
    programs: {
      classes: [
        ['Newport News Class Schedule', 'Recreational classes starting at age 2 — new students welcome anytime at 343 Bell King Road.', 'public/images/hero.jpg', 'Newport News'],
        ['USAG Competitive Team', '2023 National Development Program of the Year coaching for Levels 3–10, TOPs, Hopes & Elite.', 'public/images/sample-1.jpg', 'Team'],
        ['Private Coaching — Newport News', '1-on-1 strength, flexibility, tumbling, and event coaching.', 'public/images/sample-2.jpg', '1-on-1']
      ],
      events: [
        ['Newport News Open Gym', 'Friday night Open Gym (7:30–9:30 PM) at 343 Bell King Rd.', 'public/images/hero.jpg', 'Fridays'],
        ["Parents' Night Out — Newport News", 'Monthly evening of games, gymnastics, and supervised gym fun for ages 6+.', 'public/images/sample-1.jpg', 'Ages 6+'],
        ['Newport News Birthday Parties', 'Private gym party packages with coach-led obstacle courses and trampoline fun.', 'public/images/sample-2.jpg', 'Parties']
      ],
      camps: [
        ['Newport News Summer Training Camp', 'Summer camp options for recreational gymnasts to learn new skills.', 'public/images/hero.jpg', 'Summer'],
        ['World Class Invitational', 'Annual World Class Gymnastics hosted invitational meet.', 'public/images/sample-1.jpg', 'Hosted Meet'],
        ['Magical March Invitational', 'Signature spring invitational hosted in Hampton Roads.', 'public/images/sample-2.jpg', 'Hosted Meet']
      ]
    }
  },
  suffolk: {
    title: 'Suffolk Facility',
    subtitle: 'World Class Gymnastics · Suffolk',
    areaOverline: 'SUFFOLK AREA',
    areaHeading: 'World Class Gymnastics — Suffolk',
    summary: 'Our Suffolk facility (next to Life Storage) offering year-round recreational classes, online registration & waivers, Friday Open Gym, birthday parties, and summer training programs.',
    address: '5196 Nansemond Parkway, Suffolk, VA 23435',
    phone: '(757) 488-5050',
    phoneHref: 'tel:7574885050',
    programs: {
      classes: [
        ['Suffolk Class Schedule', 'Year-round recreational classes and beginner-to-team instruction at 5196 Nansemond Parkway.', 'public/images/hero.jpg', 'Suffolk'],
        ['Suffolk Online Registration', 'Convenient online enrollment and Suffolk Registration/Waiver completion.', 'public/images/sample-1.jpg', 'Registration'],
        ['Private Coaching — Suffolk', '1-on-1 strength, flexibility, tumbling, and skill sessions at our Suffolk facility.', 'public/images/sample-2.jpg', '1-on-1']
      ],
      events: [
        ['Suffolk Open Gym', 'Friday night Open Gym (7:30–9:30 PM) at 5196 Nansemond Pkwy (next to Life Storage).', 'public/images/hero.jpg', 'Fridays'],
        ["Parents' Night Out — Suffolk", 'Monthly evening of games, gymnastics, and supervised gym fun for ages 6+.', 'public/images/sample-1.jpg', 'Ages 6+'],
        ['Suffolk Birthday & Team Parties', 'Birthday, holiday, school-out, and sports team celebration parties.', 'public/images/sample-2.jpg', 'Parties']
      ],
      camps: [
        ['Suffolk Summer Training Programs', 'Summer training program options for recreational gymnasts at our Suffolk facility.', 'public/images/hero.jpg', 'Summer'],
        ['World Class Invitational', 'Annual World Class Gymnastics hosted invitational meet.', 'public/images/sample-1.jpg', 'Hosted Meet'],
        ['Magical March Invitational', 'Signature spring invitational hosted in Hampton Roads.', 'public/images/sample-2.jpg', 'Hosted Meet']
      ]
    }
  }
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationKey, setLocationKey] = useState(() => localStorage.getItem('wcgSelectedLocation') || 'newport-news');
  const [programTab, setProgramTab] = useState('classes');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    try {
      localStorage.removeItem('theme');
      localStorage.removeItem('wcgAcademyTheme');
    } catch (e) {}
  }, []);

  useEffect(() => {
    localStorage.setItem('wcgSelectedLocation', locationKey);
  }, [locationKey]);

  const activeLocation = locations[locationKey] || locations['newport-news'];

  return (
    <>
      <a href="#main-content" className="react-skip-link">Skip to main content</a>
      <div className="site-sticky-top">
        <div className="promo-banner">
          <div className="promo-inner">
            <div className="promo-links">
              <span className="utility-pill-gold">&#9733; 2023 National Program of the Year</span>
              <a href="tel:7578819920">Newport News: (757) 881-9920</a>
              <a href="tel:7574885050">Suffolk: (757) 488-5050</a>
            </div>
            <div className="promo-links">
              <a href="my-bookings.html">My Bookings</a>
              <a href="owner-login.html">Owner Portal</a>
            </div>
          </div>
        </div>
        <header className="app-header">
          <a href="index.html" className="nav-brand">
            <span className="nav-brand-crest" aria-hidden="true">★</span>
            <span className="nav-brand-text">WORLD CLASS<span>GYMNASTICS</span></span>
          </a>
          <button className="mobile-nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="react-primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'X' : '☰'}
          </button>
          <nav aria-label="Primary navigation">
            <ul id="react-primary-navigation" className={`nav-links${menuOpen ? ' open' : ''}`}>
              <li><a href="index.html">Home</a></li>
              <li><a href="#location-area">Locations</a></li>
              <li><a href="lessons.html">Classes</a></li>
              <li><a href="#events-camps-section">Camps &amp; Events</a></li>
              <li><a href="#why-world-class">About</a></li>
              <li><a href="my-bookings.html">My Bookings</a></li>
            </ul>
          </nav>
          <div className="nav-actions">
            <a href="login.html" className="nav-portal-pill">Member Portal</a>
            <a href={`lessons.html?location=${locationKey}`} className="btn nav-cta-pill">Try a Class</a>
          </div>
        </header>
      </div>

      <section className="academy-hero-band" aria-label="World Class Gymnastics Hero">
        <div className="academy-hero-inner">
          <div className="academy-hero-content">
            <span className="hero-overline academy-overline-pill">World Class Gymnastics &middot; Newport News &amp; Suffolk, VA</span>
            <h1 className="hero-title-main">Train Like<br />A Champion</h1>
            <p className="academy-hero-subtagline">A Gym for Every Athlete &mdash; From First Cartwheel to Olympic Dreams.</p>
            <p className="hero-description-text">
              Two Hampton Roads training facilities &mdash; Newport News National Training Center &amp; Suffolk &mdash; empowering kids from age 2 through Olympic level in a supportive, confidence-building gym.
            </p>
            <div className="academy-hero-selector-wrap">
              <span className="academy-selector-label">Choose your gym:</span>
              <div className="location-pill-bar" role="tablist" aria-label="Quick location selector">
                <button className={`location-pill-btn${locationKey === 'newport-news' ? ' active' : ''}`} type="button" role="tab" aria-selected={locationKey === 'newport-news'} onClick={() => setLocationKey('newport-news')}>Newport News</button>
                <button className={`location-pill-btn${locationKey === 'suffolk' ? ' active' : ''}`} type="button" role="tab" aria-selected={locationKey === 'suffolk'} onClick={() => setLocationKey('suffolk')}>Suffolk</button>
              </div>
            </div>
            <div className="hero-cta-group">
              <a className="btn academy-primary-cta" href={`lessons.html?location=${locationKey}`}>Try a Class / Book Coaching</a>
              <a className="btn btn-secondary academy-secondary-cta" href="#location-area">Find a Location</a>
            </div>
            <div className="hero-trust-strip">
              <span>&#10003; Ages 2+ Welcome</span>
              <span>&#10003; Positive Coaching Culture</span>
              <span>&#10003; 2023 National Program of the Year</span>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="ddga-main">
        <div className="ddga-band ddga-band-white">
          <div className="ddga-container">
            <section id="programs-grid-showcase" className="academy-section-clean" aria-label="Explore World Class Gymnastics programs">
              <div className="section-heading">
                <p className="hero-overline">OUR PROGRAMS</p>
                <h2>Classes for Every Age &amp; Skill Level</h2>
                <p className="section-subtitle">Whether your child is taking their very first leap at age 2 or chasing competitive excellence, our coaches meet every athlete where they are.</p>
              </div>
              <div className="academy-programs-grid">
                {corePrograms.map(prog => (
                  <article className="academy-program-card" key={prog.title}>
                    <div className="academy-program-media">
                      <img src={prog.img} alt={prog.title} loading="lazy" />
                      <span className={`academy-age-badge${prog.gold ? ' academy-age-badge-gold' : ''}`}>{prog.age}</span>
                    </div>
                    <div className="academy-program-body">
                      <h3>{prog.title}</h3>
                      <p>{prog.desc}</p>
                      <a className="academy-card-link" href={`lessons.html?location=${locationKey}`}>{prog.cta}</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="ddga-band ddga-band-soft">
          <div className="ddga-container">
            <section id="why-world-class" className="academy-why-section" aria-label="Why choose World Class Gymnastics">
              <div className="academy-why-grid">
                <div className="why-photo-frame">
                  <img src="public/images/sample-1.jpg" alt="Supportive gymnastics coaching at World Class Gymnastics" loading="lazy" />
                  <div className="why-photo-badge">
                    <strong>30+ Years in Hampton Roads</strong>
                    A safe, positive gym for every athlete
                  </div>
                </div>
                <div className="academy-why-story">
                  <span className="hero-overline">OUR STORY &amp; CULTURE</span>
                  <h2>Where Every Child Discovers Their World Class Moment</h2>
                  <p>We believe gymnastics is about helping every child feel safe, supported, and proud of what their body and mind can achieve.</p>
                  <div className="academy-pillars-grid" style={{ marginTop: '1.5rem' }}>
                    <article className="academy-pillar-card">
                      <span className="pillar-icon" aria-hidden="true">&#9733;</span>
                      <h3>Supportive Coaches</h3>
                      <p>Character-first instruction celebrating effort, grit, and confidence.</p>
                    </article>
                    <article className="academy-pillar-card">
                      <span className="pillar-icon" aria-hidden="true">&#127942;</span>
                      <h3>National Excellence</h3>
                      <p>2023 National Development Program of the Year with 30+ years in Hampton Roads.</p>
                    </article>
                  </div>
                  <div className="academy-why-actions">
                    <a className="btn" href={`lessons.html?location=${locationKey}`}>Book a Trial or Lesson</a>
                  </div>
                </div>
              </div>
              <div className="stats-grid-layout academy-stats-strip">
                <div className="stat-card"><div className="stat-num">1000+</div><div className="stat-desc">Athletes Coached</div></div>
                {stats.map(([value, label]) => (
                  <div className="stat-card" key={label}><div className="stat-num">{value}</div><div className="stat-desc">{label}</div></div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="ddga-band ddga-band-white">
          <div className="ddga-container">
            <section id="location-area" className="location-switcher-section" aria-label="Choose your gym location">
              <div className="location-switcher-header">
                <span className="hero-overline">FIND A GYM NEAR YOU</span>
                <h2>Two Premier Hampton Roads Facilities</h2>
                <p>Select Newport News or Suffolk below to view its dedicated address, phone number, and programs.</p>
              </div>
              <div className="location-selector-grid" role="tablist" aria-label="Facility locations">
                {Object.entries(locations).map(([key, loc]) => (
                  <button key={key} type="button" role="tab" aria-selected={locationKey === key} className={`location-choice-card${locationKey === key ? ' active' : ''}`} onClick={() => setLocationKey(key)}>
                    <div className="location-choice-top">
                      <span className="location-choice-sub">{loc.subtitle}</span>
                      <span className="location-choice-badge">{locationKey === key ? 'Selected' : 'Select Gym'}</span>
                    </div>
                    <h3>{loc.title}</h3>
                    <p className="location-choice-meta">{loc.address}<br />{loc.phone}</p>
                  </button>
                ))}
              </div>

              <div className="location-area-panel" role="tabpanel">
                <div className="location-area-header">
                  <div>
                    <span className="hero-overline">{activeLocation.areaOverline}</span>
                    <h3>{activeLocation.areaHeading}</h3>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '650px' }}>{activeLocation.summary}</p>
                  </div>
                  <div className="location-area-actions">
                    <a className="btn" href={`lessons.html?location=${locationKey}`}>Book {locationKey === 'suffolk' ? 'Suffolk' : 'Newport News'} Coaching</a>
                    <a className="btn btn-secondary" href={activeLocation.phoneHref}>Call {activeLocation.phone}</a>
                  </div>
                </div>
                <div className="location-details-grid">
                  <div className="location-detail-box"><h4>Address</h4><p>{activeLocation.address}</p></div>
                  <div className="location-detail-box"><h4>Phone</h4><p><a href={activeLocation.phoneHref}>{activeLocation.phone}</a></p></div>
                  <div className="location-detail-box"><h4>Open Gym &amp; Events</h4><p>Friday Open Gym: 7:30 – 9:30 PM &middot; Monthly Parents&apos; Night Out (Ages 6+)</p></div>
                </div>
              </div>
            </section>

            <section id="programs" className="collection-section" style={{ background: 'none', border: 'none', boxShadow: 'none', padding: 0 }} aria-labelledby="collection-title">
              <div className="collection-header-row">
                <div className="collection-titles"><p className="hero-overline">{activeLocation.title.toUpperCase()}</p><h2 id="collection-title">Explore {locationKey === 'suffolk' ? 'Suffolk' : 'Newport News'}</h2></div>
                <div className="collection-tabs" role="tablist" aria-label="Gym programs">
                  {[
                    ['classes', 'Classes & Teams'],
                    ['events', 'Open Gym & Parties'],
                    ['camps', 'Camps & Meets']
                  ].map(([key, label]) => (
                    <button className={`collection-tab-btn${programTab === key ? ' active' : ''}`} type="button" role="tab" aria-selected={programTab === key} key={key} onClick={() => setProgramTab(key)}>{label}</button>
                  ))}
                </div>
              </div>
              <div className="collection-grid">
                {(activeLocation.programs[programTab] || []).map(([title, desc, img, badge]) => (
                  <article className="collection-card" key={title}>
                    <span className="badge">{badge}</span>
                    <div className="collection-card-image"><img src={img} alt={title} loading="lazy" /></div>
                    <div className="collection-card-info"><h3>{title}</h3><p>{desc}</p><a className="btn collection-card-btn" href={`lessons.html?location=${locationKey}`}>Learn More</a></div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="ddga-band ddga-band-navy">
          <div className="ddga-container">
            <section id="events-camps-section" className="academy-events-section" aria-label="Birthday parties, Open Gym, and Camps">
              <div className="section-heading">
                <p className="hero-overline">PARTIES, CAMPS &amp; SPECIAL EVENTS</p>
                <h2>Celebrate, Flip &amp; Play All Year Long</h2>
              </div>
              <div className="academy-events-grid">
                <article className="academy-event-card">
                  <span className="event-tag">Stress-Free Celebrations</span>
                  <h3>World Class Birthday Parties</h3>
                  <p>Coach-led obstacle courses, trampoline time, and private gym party packages in Newport News &amp; Suffolk.</p>
                  <ul className="event-checklist">
                    <li>&#10003; Structured coach-led gym &amp; pit games</li>
                    <li>&#10003; Setup, celebration space &amp; cleanup</li>
                    <li>&#10003; Available at Newport News &amp; Suffolk</li>
                  </ul>
                  <a className="btn btn-secondary" href={`lessons.html?location=${locationKey}`}>Inquire About Parties</a>
                </article>
                <article className="academy-event-card academy-event-featured">
                  <span className="event-tag event-tag-gold">Every Friday &amp; Monthly</span>
                  <h3>Open Gym &amp; Parents&apos; Night Out</h3>
                  <p>Supervised Friday Open Gym (7:30–9:30 PM) and monthly Parents&apos; Night Out for ages 6+.</p>
                  <ul className="event-checklist">
                    <li>&#10003; Friday Open Gym: 7:30 &ndash; 9:30 PM</li>
                    <li>&#10003; Monthly Parents&apos; Night Out (Ages 6+)</li>
                    <li>&#10003; Coach-supervised skill practice</li>
                  </ul>
                  <a className="btn" href={`lessons.html?location=${locationKey}`}>See Event Dates</a>
                </article>
                <article className="academy-event-card">
                  <span className="event-tag">Seasonal &amp; School Breaks</span>
                  <h3>Summer Camps &amp; Meets</h3>
                  <p>Summer Training Camps, skill clinics, and hosted invitationals including World Class &amp; Magical March.</p>
                  <ul className="event-checklist">
                    <li>&#10003; Summer &amp; school-break skill camps</li>
                    <li>&#10003; Beginner-friendly &amp; team clinics</li>
                    <li>&#10003; Signature Hampton Roads invitationals</li>
                  </ul>
                  <a className="btn btn-secondary" href={`lessons.html?location=${locationKey}`}>Explore Camps</a>
                </article>
              </div>
            </section>
          </div>
        </div>

        <div className="ddga-band ddga-band-soft">
          <div className="ddga-container">
            <section id="inside-our-gyms" className="academy-facility-highlights" style={{ marginBottom: 0 }} aria-label="Inside our Hampton Roads gyms">
              <div>
                <span className="hero-overline">INSIDE OUR GYMS</span>
                <h2 style={{ fontSize: '2rem', lineHeight: 1.18, margin: '0.35rem 0 0.85rem' }}>Designed for Safety, Energy &amp; Peace of Mind</h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Both our Newport News National Training Center and Suffolk facilities are purpose-built for happy, confident athletes and comfortable parents.</p>
                <ul className="facility-feature-list">
                  <li>Climate-Controlled Gyms<span>Bright, clean, year-round training floors</span></li>
                  <li>Olympic-Grade Apparatus<span>Spring floors, foam pits, bars, beams &amp; trampolines</span></li>
                  <li>Parent Viewing Areas<span>Clear sightlines so families can watch every milestone</span></li>
                  <li>Easy Online Waivers &amp; Booking<span>Reserve coaching, camps, and Open Gym in minutes</span></li>
                </ul>
                <a className="btn" href={`lessons.html?location=${locationKey}`}>Schedule Your First Visit</a>
              </div>
              <div className="facility-photo-collage">
                <img src="public/images/sample-1.jpg" alt="Gymnastics training apparatus inside World Class Gymnastics" loading="lazy" />
                <img src="public/images/sample-2.jpg" alt="Athletes practicing tumbling and agility skills" loading="lazy" />
              </div>
            </section>
          </div>
        </div>

        <section className="contact-cta-section academy-final-cta" aria-labelledby="contact-title">
          <div className="ddga-container">
            <span className="hero-overline contact-section-label">GET STARTED TODAY</span>
            <h2 id="contact-title">Ready to Find Your World Class Moment?</h2>
            <p>Newport News: 343 Bell King Rd (757-881-9920) &middot; Suffolk: 5196 Nansemond Pkwy (757-488-5050)</p>
            <div className="hero-cta-group" style={{ justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <a className="btn contact-modal-btn" href={`lessons.html?location=${locationKey}`}>Book Coaching &amp; Classes</a>
              <a className="btn btn-secondary contact-modal-btn" href="tel:7578819920">Call Newport News: (757) 881-9920</a>
              <a className="btn btn-secondary contact-modal-btn" href="tel:7574885050">Call Suffolk: (757) 488-5050</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
