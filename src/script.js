// Always ensure light academy theme (no dark option)
(function() {
  document.documentElement.setAttribute('data-theme', 'light');
  try {
    localStorage.removeItem('theme');
    localStorage.removeItem('wcgAcademyTheme');
  } catch (e) {}
})();

// Facility Locations Database
const locationsData = {
  'newport-news': {
    id: 'newport-news',
    name: 'Newport News',
    title: 'Newport News Facility',
    subtitle: 'World Class Gymnastics · National Training Center',
    address: '343 Bell King Road, Newport News, VA 23606',
    phone: '(757) 881-9920',
    programsOverline: 'NEWPORT NEWS PROGRAMS',
    programsHeading: 'Explore Newport News',
    programs: {
      classes: [
        {
          name: 'Newport News Class Schedule',
          meta: 'Ages 2+ · Year-Round',
          desc: 'Recreational classes starting at age 2 — new students welcome anytime at 343 Bell King Road.',
          badge: 'Newport News',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'Book Coaching'
        },
        {
          name: 'USAG Competitive Team',
          meta: 'Levels 3–10 · TOPs · Elite',
          desc: '2023 National Development Program of the Year coaching for State, Regional, National, and Elite gymnasts.',
          badge: 'National Program',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'Book Coaching'
        },
        {
          name: 'Private Coaching — Newport News',
          meta: '1-on-1 & Small Group',
          desc: 'Focused strength, flexibility, tumbling, and event coaching at our Newport News facility.',
          badge: '1-on-1',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'Book Lesson'
        }
      ],
      events: [
        {
          name: 'Newport News Open Gym',
          meta: 'Fridays · 7:30 – 9:30 PM',
          desc: 'Supervised Friday night Open Gym at 343 Bell King Rd to practice skills and enjoy the gym.',
          badge: 'Fridays',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'View Schedule'
        },
        {
          name: "Parents' Night Out — Newport News",
          meta: 'Monthly · Ages 6+',
          desc: 'Monthly evening of games, gymnastics, and supervised fun for ages 6 and up.',
          badge: 'Ages 6+',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'Learn More'
        },
        {
          name: 'Newport News Birthday Parties',
          meta: '343 Bell King Rd, Newport News',
          desc: 'Celebrate with dedicated gym time, obstacle courses, and coach supervision.',
          badge: 'Parties',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'Inquire Now'
        }
      ],
      camps: [
        {
          name: 'Newport News Summer Training Camp',
          meta: 'Recreational & Skill Focus',
          desc: 'Summer camp options at our Newport News facility for recreational gymnasts to build new skills.',
          badge: 'Summer',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=newport-news',
          actionLabel: 'View Clinics'
        },
        {
          name: 'World Class Invitational',
          meta: 'Hosted Meet',
          desc: 'Annual World Class Gymnastics hosted invitational bringing competitive teams together.',
          badge: 'Hosted Meet',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'https://www.worldclassgym.com/newport-news-location',
          actionLabel: 'Event Details'
        },
        {
          name: 'Magical March Invitational',
          meta: 'Hosted Meet',
          desc: 'Signature spring invitational hosted by World Class Gymnastics in Hampton Roads.',
          badge: 'Hosted Meet',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'https://www.worldclassgym.com/newport-news-location',
          actionLabel: 'Event Details'
        }
      ]
    }
  },
  suffolk: {
    id: 'suffolk',
    name: 'Suffolk',
    title: 'Suffolk Facility',
    subtitle: 'World Class Gymnastics · Suffolk',
    address: '5196 Nansemond Parkway, Suffolk, VA 23435',
    phone: '(757) 488-5050',
    programsOverline: 'SUFFOLK PROGRAMS',
    programsHeading: 'Explore Suffolk',
    programs: {
      classes: [
        {
          name: 'Suffolk Class Schedule',
          meta: 'Ages 2+ · Year-Round',
          desc: 'Year-round recreational classes and beginner-to-team instruction at 5196 Nansemond Parkway.',
          badge: 'Suffolk',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'Book Coaching'
        },
        {
          name: 'Suffolk Online Registration',
          meta: 'Suffolk Facility',
          desc: 'Register online and complete your Suffolk Registration/Waiver before your first session.',
          badge: 'Registration',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'https://www.worldclassgym.com/suffolk-location',
          actionLabel: 'Facility Info'
        },
        {
          name: 'Private Coaching — Suffolk',
          meta: '1-on-1 & Small Group',
          desc: 'Personalized strength, flexibility, tumbling, and skill sessions at our Suffolk facility.',
          badge: '1-on-1',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'Book Lesson'
        }
      ],
      events: [
        {
          name: 'Suffolk Open Gym',
          meta: 'Fridays · 7:30 – 9:30 PM',
          desc: 'Friday night Open Gym at 5196 Nansemond Pkwy (next to Life Storage) for supervised skill play.',
          badge: 'Fridays',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'View Schedule'
        },
        {
          name: "Parents' Night Out — Suffolk",
          meta: 'Monthly · Ages 6+',
          desc: 'Monthly evening of games, gymnastics, and supervised gym fun for ages 6 and up.',
          badge: 'Ages 6+',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'Learn More'
        },
        {
          name: 'Suffolk Birthday & Team Parties',
          meta: '5196 Nansemond Pkwy, Suffolk',
          desc: 'Birthday, holiday, school-out, and sports team celebration parties in our Suffolk gym.',
          badge: 'Parties',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'Inquire Now'
        }
      ],
      camps: [
        {
          name: 'Suffolk Summer Training Programs',
          meta: 'Recreational & Skill Focus',
          desc: 'Summer training program options for recreational gymnasts at our Suffolk facility.',
          badge: 'Summer',
          img: 'public/images/hero.jpg',
          actionUrl: 'lessons.html?location=suffolk',
          actionLabel: 'View Clinics'
        },
        {
          name: 'World Class Invitational',
          meta: 'Hosted Meet',
          desc: 'Annual World Class Gymnastics hosted invitational supporting our Hampton Roads athletes.',
          badge: 'Hosted Meet',
          img: 'public/images/gym-rec.jpg',
          actionUrl: 'https://www.worldclassgym.com/suffolk-location',
          actionLabel: 'Event Details'
        },
        {
          name: 'Magical March Invitational',
          meta: 'Hosted Meet',
          desc: 'Signature spring invitational hosted by World Class Gymnastics.',
          badge: 'Hosted Meet',
          img: 'public/images/gym-tumbling.jpg',
          actionUrl: 'https://www.worldclassgym.com/suffolk-location',
          actionLabel: 'Event Details'
        }
      ]
    }
  }
};

function getSelectedLocation() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLoc = params.get('location');
    if (paramLoc && locationsData[paramLoc]) {
      localStorage.setItem('wcgSelectedLocation', paramLoc);
      return paramLoc;
    }
    const saved = localStorage.getItem('wcgSelectedLocation');
    if (saved && locationsData[saved]) return saved;
  } catch (e) {
    // ignore
  }
  return 'newport-news';
}

function setSelectedLocation(locationId) {
  const loc = locationsData[locationId] ? locationId : 'newport-news';
  localStorage.setItem('wcgSelectedLocation', loc);
  const data = locationsData[loc];

  // Update selector cards & quick pills
  document.querySelectorAll('[data-location-select]').forEach(btn => {
    const isActive = btn.dataset.locationSelect === loc;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    const badge = btn.querySelector('.location-choice-badge');
    if (badge) badge.textContent = isActive ? 'Selected' : 'Select Gym';
  });

  // Toggle dedicated location panels
  const nnPanel = document.getElementById('location-panel-newport-news');
  const sufPanel = document.getElementById('location-panel-suffolk');
  if (nnPanel) nnPanel.hidden = loc !== 'newport-news';
  if (sufPanel) sufPanel.hidden = loc !== 'suffolk';

  // Update hero CTA booking link
  const heroBookBtn = document.getElementById('hero-book-btn');
  if (heroBookBtn) {
    heroBookBtn.setAttribute('onclick', `window.location.href='lessons.html?location=${loc}'`);
  }

  // Update programs heading and cards for active location
  const progOverline = document.getElementById('programs-location-overline');
  const progHeading = document.getElementById('programs-location-heading');
  if (progOverline) progOverline.textContent = data.programsOverline;
  if (progHeading) progHeading.textContent = data.programsHeading;

  const activeTabBtn = document.querySelector('.collection-tab-btn.active');
  const activeCat = activeTabBtn ? activeTabBtn.dataset.category : 'classes';
  renderCollection(activeCat, loc);
  applyLocationHomeOverrides(loc);
}

const defaultHomeCopy = {
  promo: '★ 2023 National Program of the Year',
  overline: 'World Class Gymnastics &middot; Newport News &amp; Suffolk, VA',
  title: 'Train Like<br>A Champion',
  desc: 'Two Hampton Roads training facilities — Newport News National Training Center &amp; Suffolk — coaching athletes from age 2 through Olympic level.'
};

function applyLocationHomeOverrides(loc) {
  if (!window.WCGFacility) return;
  const promoEl = document.getElementById('home-promo-banner');
  const promoTextEl = document.getElementById('home-promo-text') || promoEl;
  const overlineEl = document.getElementById('home-hero-overline');
  const titleEl = document.getElementById('home-hero-title');
  const descEl = document.getElementById('home-hero-desc');
  if (!promoEl && !overlineEl && !titleEl && !descEl) return;

  const settings = window.WCGFacility.getSettings(loc);
  if (promoEl && promoTextEl) {
    const savedPromo = (settings.promo || '').trim();
    const savedPromoCode = (settings.promoCode || '').trim();
    const savedPromoPercent = Number(settings.promoPercent || 0);
    if (settings.hidePromoBanner || (!savedPromo && !(savedPromoCode && savedPromoPercent > 0))) {
      promoEl.style.display = 'none';
    } else {
      promoEl.style.display = '';
      const promoText = savedPromo
        ? savedPromo.replace(/\b\d+%\b/g, `${savedPromoPercent}%`)
        : `Save ${savedPromoPercent}% on ${window.WCGFacility.getMeta(loc).shortName} lessons with code`;
      promoTextEl.textContent = promoText;
      if (savedPromoCode) {
        const codeBadge = document.createElement('span');
        codeBadge.className = 'promo-code-badge';
        codeBadge.textContent = savedPromoCode;
        promoTextEl.append(document.createTextNode(savedPromo ? '  Use code ' : ' '), codeBadge);
      }
    }
  }
  if (overlineEl) overlineEl.innerHTML = (settings.overline || '').trim() || defaultHomeCopy.overline;
  if (titleEl) titleEl.innerHTML = (settings.title || '').trim() || defaultHomeCopy.title;
  if (descEl) descEl.innerHTML = (settings.desc || '').trim() || defaultHomeCopy.desc;
}

// Renders the program items dynamically for the active location
function renderCollection(category, locationId) {
  const grid = document.getElementById('collection-items-grid');
  if (!grid) return;

  const loc = locationId || getSelectedLocation();
  const locPrograms = (locationsData[loc] && locationsData[loc].programs) || locationsData['newport-news'].programs;
  const items = locPrograms[category] || [];
  grid.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'collection-card';
    card.innerHTML = `
      <span class="badge">${item.badge}</span>
      <div class="collection-card-image">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <div class="collection-card-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <p class="collection-card-price">${item.meta}</p>
        <button class="btn collection-card-btn" type="button" onclick="window.location.href='${item.actionUrl}'">${item.actionLabel || 'Learn More'}</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLocationHomeOverrides(getSelectedLocation());
  
  const tickerEl = document.getElementById('home-ticker-wrapper');
  if (tickerEl) {
    const savedTicker = localStorage.getItem('homeTickerMsg');
    if (savedTicker !== null) {
      const items = savedTicker.split('\n').map(item => item.trim()).filter(item => item.length > 0);
      if (items.length > 0) {
        const duplicated = [...items, ...items];
        tickerEl.innerHTML = duplicated.map(item => `<span class="ticker-item">${item}</span>`).join('');
      }
    }
  }
  
  // Navigation active links highlighting
  const path = window.location.pathname;
  const page = path.split("/").pop();
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (page === href || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Wire up home/landing buttons if they exist
  const lessonsBtn = document.getElementById('shop-button1');
  if (lessonsBtn) {
    lessonsBtn.addEventListener('click', () => { window.location.href = 'lessons.html'; });
  }

  // Initialize active location selector and dedicated areas
  const initialLocation = getSelectedLocation();
  if (document.querySelector('[data-location-select]')) {
    setSelectedLocation(initialLocation);
    document.querySelectorAll('[data-location-select]').forEach(btn => {
      btn.addEventListener('click', () => {
        setSelectedLocation(btn.dataset.locationSelect);
      });
    });
  }

  // Program Tabs Switcher
  const tabs = document.querySelectorAll('.collection-tab-btn');
  if (tabs.length > 0) {
    // Initial render
    renderCollection('classes', initialLocation);

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active class
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Render category items
        const cat = tab.dataset.category;
        renderCollection(cat, getSelectedLocation());
      });
    });
  }

  updateAthletesCoachedStat();

  // DDGA Core Values 5-panel interactive image accordion
  const accordionPanels = Array.from(document.querySelectorAll('.ddga-accordion-panel'));
  if (accordionPanels.length > 0) {
    const activatePanel = (target) => {
      accordionPanels.forEach(p => {
        const active = p === target;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-expanded', active ? 'true' : 'false');
      });
    };
    accordionPanels.forEach(panel => {
      panel.addEventListener('mouseenter', () => activatePanel(panel));
      panel.addEventListener('click', () => activatePanel(panel));
      panel.addEventListener('focus', () => activatePanel(panel));
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activatePanel(panel);
        }
      });
    });
  }

  // DDGA Testimonial Playlist switcher
  const playlistTabs = Array.from(document.querySelectorAll('.ddga-playlist-tab'));
  const playlistQuoteEl = document.getElementById('ddga-playlist-quote');
  const playlistAuthorEl = document.getElementById('ddga-playlist-author');
  const playlistProgramEl = document.getElementById('ddga-playlist-program');
  if (playlistTabs.length > 0 && playlistQuoteEl && playlistAuthorEl) {
    playlistTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        playlistTabs.forEach(t => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        playlistQuoteEl.textContent = tab.dataset.quote || '';
        playlistAuthorEl.textContent = tab.dataset.author || '';
        if (playlistProgramEl) playlistProgramEl.textContent = tab.dataset.program || '';
      });
    });
  }

  const heroPhoto = document.querySelector('.hero-photo');
  if (heroPhoto) {
    const makeGymnastFlip = () => {
      const photoRect = heroPhoto.getBoundingClientRect();
      const flipPhoto = heroPhoto.cloneNode();
      flipPhoto.className = 'gymnast-flip';
      flipPhoto.removeAttribute('role');
      flipPhoto.removeAttribute('tabindex');
      flipPhoto.setAttribute('aria-hidden', 'true');
      const flipWidth = Math.min(window.innerWidth * 0.38, 280);
      const flipHeight = photoRect.height * (flipWidth / photoRect.width);
      const startX = window.innerWidth - flipWidth;
      const startY = window.innerHeight - flipHeight;
      const endX = 0;
      const endY = window.innerHeight - flipHeight * 0.65;
      const controlX = (startX + endX) / 2;
      const arcY = Math.max(20, window.innerHeight * 0.08);
      const controlY = 2 * arcY - (startY + endY) / 2;
      flipPhoto.style.width = `${flipWidth}px`;
      flipPhoto.style.setProperty('--flight-path', `path("M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}")`);
      document.body.appendChild(flipPhoto);
      flipPhoto.addEventListener('animationend', () => flipPhoto.remove(), { once: true });
    };

    heroPhoto.addEventListener('click', makeGymnastFlip);
    heroPhoto.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        makeGymnastFlip();
      }
    });
  }

  let thanosCode = '';
  let thanosCodeTimeout;
  document.addEventListener('keydown', (event) => {
    if (event.key.length !== 1) return;
    thanosCode = `${thanosCode}${event.key.toLowerCase()}`.slice(-6);
    clearTimeout(thanosCodeTimeout);
    thanosCodeTimeout = setTimeout(() => { thanosCode = ''; }, 1500);

    if (thanosCode !== 'thanos') return;
    thanosCode = '';

    const textElements = document.querySelectorAll('h1, h2, h3, h4, p, .nav-links a, .stat-desc, .ticker-item');
    const originalMarkup = [];
    const ashTargets = [];
    textElements.forEach(element => {
      originalMarkup.push({ element, html: element.innerHTML });
      const words = element.textContent.split(/(\s+)/);
      element.replaceChildren();
      words.forEach(word => {
        if (!word.trim()) {
          element.appendChild(document.createTextNode(word));
          return;
        }
        const ashWord = document.createElement('span');
        ashWord.className = 'thanos-ash-word';
        ashWord.textContent = word;
        ashWord.style.setProperty('--ash-x', `${Math.round((Math.random() - 0.5) * 80)}px`);
        ashWord.style.setProperty('--ash-y', `${Math.round((Math.random() - 0.5) * 70)}px`);
        ashWord.style.setProperty('--ash-rotate', `${Math.round((Math.random() - 0.5) * 50)}deg`);
        element.appendChild(ashWord);
        ashTargets.push(ashWord);
      });
    });
    for (let index = ashTargets.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [ashTargets[index], ashTargets[randomIndex]] = [ashTargets[randomIndex], ashTargets[index]];
    }
    const snapFlash = document.createElement('div');
    snapFlash.className = 'thanos-snap-flash';
    snapFlash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(snapFlash);
    const gauntlet = document.createElement('div');
    gauntlet.className = 'thanos-gauntlet';
    gauntlet.setAttribute('aria-hidden', 'true');
    gauntlet.innerHTML = '<span class="thanos-finger finger-pinky"></span><span class="thanos-finger finger-ring"></span><span class="thanos-finger finger-middle"></span><span class="thanos-finger finger-index"></span><span class="thanos-gem gem-red"></span><span class="thanos-gem gem-orange"></span><span class="thanos-gem gem-yellow"></span><span class="thanos-gem gem-green"></span><span class="thanos-gem gem-blue"></span><span class="thanos-gem gem-purple"></span>';
    document.body.appendChild(gauntlet);
    const releaseAsh = target => {
      const targetRect = target.getBoundingClientRect();
      const targetColor = getComputedStyle(target).color;
      for (let particleIndex = 0; particleIndex < 7; particleIndex += 1) {
        const particle = document.createElement('span');
        particle.className = 'thanos-ash-particle';
        particle.style.left = `${targetRect.left + Math.random() * targetRect.width}px`;
        particle.style.top = `${targetRect.top + Math.random() * targetRect.height}px`;
        particle.style.backgroundColor = targetColor;
        particle.style.setProperty('--particle-x', `${Math.round((Math.random() - 0.5) * 100)}px`);
        particle.style.setProperty('--particle-y', `${Math.round((Math.random() - 0.5) * 90)}px`);
        document.body.appendChild(particle);
        particle.addEventListener('animationend', () => particle.remove(), { once: true });
      }
      target.classList.add('thanos-dusted');
    };
    setTimeout(() => {
      gauntlet.remove();
      ashTargets.forEach((target, index) => {
        setTimeout(() => releaseAsh(target), index * 35);
      });
      setTimeout(() => {
        originalMarkup.forEach(({ element, html }) => { element.innerHTML = html; });
        snapFlash.remove();
      }, 20000);
    }, 1250);
  });

  // Mobile nav toggle handler (only bind if templates.js has not already bound it)
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navLinksEl = document.querySelector('.nav-links');
  if (mobileToggle && navLinksEl && !mobileToggle.dataset.navBound) {
    mobileToggle.dataset.navBound = 'true';
    // let CSS control visibility; ensure aria
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinksEl.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // close when a link is clicked
    navLinksEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }));
    // close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinksEl.contains(e.target) && e.target !== mobileToggle) {
        navLinksEl.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
});

function updateAthletesCoachedStat() {
  const statEl = document.getElementById('stat-athletes-coached');
  if (!statEl) return;

  const baseCount = 25000;
  try {
    const slots = window.WCGFacility
      ? [...window.WCGFacility.getBookedSlots('newport-news'), ...window.WCGFacility.getBookedSlots('suffolk')]
      : [];
    const uniqueBookers = new Set();
    slots.forEach(slot => {
      if (slot.bookerName) {
        const name = slot.bookerName.trim().toLowerCase();
        if (name) uniqueBookers.add(name);
      }
    });
    statEl.textContent = (baseCount + uniqueBookers.size).toLocaleString();
  } catch (e) {
    statEl.textContent = baseCount.toLocaleString();
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>\"]/g, function (m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]); });
}

// Location-isolated owner settings & analytics (admin-settings.html, admin-analytics.html)
function displayOwnerSettings(locKey) {
  const container = document.getElementById('owner-settings-container');
  const accessForm = document.getElementById('owner-access-form');
  if (!container || !window.WCGFacility) return;

  const loc = window.WCGFacility.normalizeLocation(locKey);
  const meta = window.WCGFacility.getMeta(loc);
  if (accessForm) accessForm.style.display = 'none';
  window.renderOwnerHeader(loc);
  container.innerHTML = '';

  const header = document.createElement('div');
  header.style.marginBottom = '1.25rem';
  header.innerHTML = `<h1 style="margin:0 0 0.25rem;">${escapeHtml(meta.shortName)} Custom Messages &amp; Promo</h1><p style="margin:0;color:var(--text-muted);">${escapeHtml(meta.fullName)}</p>`;
  container.appendChild(header);

  const form = document.createElement('form');
  form.className = 'owner-settings-form';
  form.innerHTML = `
    <label>Homepage Overline (small):<br><input id="owner-home-overline" type="text" placeholder="e.g. ${escapeHtml(meta.shortName)} Facility"/></label>
    <label>Homepage Title:<br><input id="owner-home-title" type="text" placeholder="Welcome to ${escapeHtml(meta.shortName)}"/></label>
    <label>Homepage Description:<br><textarea id="owner-home-desc" rows="3" placeholder="Short description"></textarea></label>
    <fieldset class="owner-promo-settings">
      <legend>${escapeHtml(meta.shortName)} Lesson Discount Code</legend>
      <p class="owner-settings-help">Create an optional discount code for ${escapeHtml(meta.shortName)} homepage &amp; lesson bookings.</p>
      <label for="owner-home-promo">Banner Message</label>
      <input id="owner-home-promo" type="text" placeholder="Now enrolling at ${escapeHtml(meta.shortName)}"/>
      <div class="owner-promo-fields">
        <label for="owner-home-promo-code">Code<input id="owner-home-promo-code" type="text" placeholder="${loc === 'suffolk' ? 'SUF10' : 'NN10'}"/></label>
        <label for="owner-home-promo-percent">Discount Percent<input id="owner-home-promo-percent" type="number" min="0" max="100" placeholder="10"/></label>
      </div>
    </fieldset>
    <div class="owner-settings-actions"><button id="owner-save-settings" type="button" class="btn">Save ${escapeHtml(meta.shortName)} Settings</button><button id="owner-reset-settings" type="button" class="btn btn-ghost">Reset</button><button id="owner-hide-banner" type="button" class="btn btn-ghost">Hide Homepage Banner</button></div>
  `;
  container.appendChild(form);

  const overline = document.getElementById('owner-home-overline');
  const title = document.getElementById('owner-home-title');
  const desc = document.getElementById('owner-home-desc');
  const promo = document.getElementById('owner-home-promo');
  const promoCode = document.getElementById('owner-home-promo-code');
  const promoPercent = document.getElementById('owner-home-promo-percent');
  const hideBannerButton = document.getElementById('owner-hide-banner');

  const current = window.WCGFacility.getSettings(loc);
  overline.value = current.overline || '';
  title.value = current.title || '';
  desc.value = current.desc || '';
  promo.value = current.promo || '';
  promoCode.value = current.promoCode || '';
  promoPercent.value = current.promoPercent || '';
  hideBannerButton.textContent = current.hidePromoBanner ? 'Show Homepage Banner' : 'Hide Homepage Banner';

  hideBannerButton.addEventListener('click', () => {
    const latest = window.WCGFacility.getSettings(loc);
    const shouldHide = !latest.hidePromoBanner;
    window.WCGFacility.setSettings(loc, { ...latest, hidePromoBanner: shouldHide });
    hideBannerButton.textContent = shouldHide ? 'Show Homepage Banner' : 'Hide Homepage Banner';
    alert(shouldHide ? `${meta.shortName} homepage banner hidden.` : `${meta.shortName} homepage banner enabled.`);
  });

  document.getElementById('owner-save-settings').addEventListener('click', () => {
    const latest = window.WCGFacility.getSettings(loc);
    const promoPercentValue = Math.min(100, Math.max(0, parseInt(promoPercent.value, 10) || 0));
    const promoCodeValue = promoCode.value.trim().toUpperCase();
    window.WCGFacility.setSettings(loc, {
      ...latest,
      overline: overline.value.trim(),
      title: title.value.trim(),
      desc: desc.value.trim(),
      promo: promo.value.trim(),
      promoCode: promoCodeValue,
      promoPercent: promoPercentValue
    });
    promoCode.value = promoCodeValue;
    promoPercent.value = promoPercentValue ? String(promoPercentValue) : '';
    alert(`${meta.shortName} settings saved locally.`);
  });

  document.getElementById('owner-reset-settings').addEventListener('click', () => {
    if (!confirm(`Reset all ${meta.shortName} messages and promo settings to defaults?`)) return;
    window.WCGFacility.clearSettings(loc);
    overline.value = title.value = desc.value = promo.value = promoCode.value = promoPercent.value = '';
    hideBannerButton.textContent = 'Hide Homepage Banner';
    alert(`${meta.shortName} settings reset.`);
  });
}

function displayOwnerAnalytics(locKey) {
  const container = document.getElementById('owner-stats-container');
  const accessForm = document.getElementById('owner-access-form');
  if (!container || !window.WCGFacility) return;

  const loc = window.WCGFacility.normalizeLocation(locKey);
  const meta = window.WCGFacility.getMeta(loc);
  if (accessForm) accessForm.style.display = 'none';
  window.renderOwnerHeader(loc);
  container.innerHTML = '';

  const bookings = window.WCGFacility.getBookedSlots(loc);
  const lessons = window.WCGFacility.getCustomLessons(loc);
  const lessonRevenue = bookings.reduce((sum, b) => sum + ((Number(b.price) || 0) * (Number(b.numPeople) || 1)), 0);
  const uniqueBookers = new Set((bookings || []).map(b => (b.bookerName || '').trim().toLowerCase()).filter(Boolean));

  container.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <h1 style="margin:0 0 0.25rem;">${escapeHtml(meta.shortName)} Analytics</h1>
      <p style="margin:0;color:var(--text-muted);">${escapeHtml(meta.fullName)} &middot; ${escapeHtml(meta.address)}</p>
    </div>
    <div class="stats-grid">
      <div class="stat"><h3>${escapeHtml(meta.shortName)} Bookings</h3><p>${bookings.length}</p></div>
      <div class="stat"><h3>Published Lessons</h3><p>${lessons.length}</p></div>
      <div class="stat"><h3>Lesson Revenue</h3><p>$${lessonRevenue.toFixed(2)}</p></div>
      <div class="stat"><h3>Unique Bookers</h3><p>${uniqueBookers.size}</p></div>
    </div>
  `;
}

// Wire settings and analytics owner buttons with strict per-location isolation
document.addEventListener('DOMContentLoaded', () => {
  const settingsBtn = document.getElementById('load-owner-settings-btn');
  const settingsContainer = document.getElementById('owner-settings-container');
  const statsBtn = document.getElementById('load-owner-stats-btn');
  const statsContainer = document.getElementById('owner-stats-container');
  if (!settingsContainer && !statsContainer) return;
  if (!window.WCGFacility) return;

  let activeOwnerLocation = window.WCGFacility.resolveOwnerLocation() || 'newport-news';
  const locationSelect = document.getElementById('owner-location-select');
  const locationPicker = document.getElementById('owner-location-picker');
  const urlLoc = window.WCGFacility.getUrlLocationParam();

  if (urlLoc && locationPicker) {
    locationPicker.style.display = 'none';
    const meta = window.WCGFacility.getMeta(urlLoc);
    const sTitle = document.getElementById('owner-settings-login-title');
    const aTitle = document.getElementById('owner-analytics-login-title');
    if (sTitle) sTitle.textContent = `${meta.shortName} Custom Messages`;
    if (aTitle) aTitle.textContent = `${meta.shortName} Analytics`;
  } else if (locationSelect) {
    locationSelect.value = activeOwnerLocation;
    locationSelect.addEventListener('change', () => {
      activeOwnerLocation = locationSelect.value;
      window.renderOwnerHeader(activeOwnerLocation);
    });
  }

  if (window.WCGFacility.isOwnerAuthorized(activeOwnerLocation)) {
    if (settingsContainer) {
      settingsContainer.style.display = 'block';
      displayOwnerSettings(activeOwnerLocation);
    }
    if (statsContainer) {
      statsContainer.style.display = 'block';
      displayOwnerAnalytics(activeOwnerLocation);
    }
  }

  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      const entered = document.getElementById('owner-code').value.trim();
      if (!window.WCGFacility.authorizeOwner(activeOwnerLocation, entered)) {
        return alert(`Invalid owner code for ${window.WCGFacility.getMeta(activeOwnerLocation).shortName}.`);
      }
      if (settingsContainer) { settingsContainer.style.display = 'block'; displayOwnerSettings(activeOwnerLocation); }
    });
  }

  if (statsBtn) {
    statsBtn.addEventListener('click', () => {
      const entered = document.getElementById('owner-code').value.trim();
      if (!window.WCGFacility.authorizeOwner(activeOwnerLocation, entered)) {
        return alert(`Invalid owner code for ${window.WCGFacility.getMeta(activeOwnerLocation).shortName}.`);
      }
      if (statsContainer) { statsContainer.style.display = 'block'; displayOwnerAnalytics(activeOwnerLocation); }
    });
  }
});
