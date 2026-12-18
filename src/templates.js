// Shared facility configuration, location-isolated storage helpers, and header/footer templates
(function () {
  const WCG_FACILITIES = {
    'newport-news': {
      key: 'newport-news',
      name: 'Newport News',
      shortName: 'Newport News',
      fullName: 'Newport News Facility — World Class Gymnastics',
      portalTitle: 'Newport News Owner Portal',
      address: '343 Bell King Road, Newport News, VA 23606',
      phone: '(757) 881-9920',
      ownerPage: 'owner-newport-news.html',
      passcode: 'newport news'
    },
    suffolk: {
      key: 'suffolk',
      name: 'Suffolk',
      shortName: 'Suffolk',
      fullName: 'Suffolk Facility — World Class Gymnastics',
      portalTitle: 'Suffolk Owner Portal',
      address: '5196 Nansemond Parkway, Suffolk, VA 23435',
      phone: '(757) 488-5050',
      ownerPage: 'owner-suffolk.html',
      passcode: 'suffolk'
    }
  };

  function normalizeLocation(value) {
    if (!value) return 'newport-news';
    const v = String(value).trim().toLowerCase();
    if (v === 'suffolk' || v.includes('suffolk') || v.includes('nansemond')) return 'suffolk';
    return 'newport-news';
  }

  function getMeta(loc) {
    return WCG_FACILITIES[normalizeLocation(loc)];
  }

  function getBookedSlotsKey(loc) {
    return `bookedLessonSlots:${normalizeLocation(loc)}`;
  }

  function getCustomLessonsKey(loc) {
    return `customLessons:${normalizeLocation(loc)}`;
  }

  function getSettingsKey(loc) {
    return `wcgSettings:${normalizeLocation(loc)}`;
  }

  function safeParseArray(raw) {
    try {
      const parsed = JSON.parse(raw || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function safeParseObject(raw) {
    try {
      const parsed = JSON.parse(raw || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  // One-time migration of legacy un-scoped storage into per-location buckets
  function migrateLegacyStorage() {
    try {
      const legacySlotsRaw = localStorage.getItem('bookedLessonSlots');
      if (legacySlotsRaw !== null) {
        const legacySlots = safeParseArray(legacySlotsRaw);
        const nn = safeParseArray(localStorage.getItem(getBookedSlotsKey('newport-news')));
        const suf = safeParseArray(localStorage.getItem(getBookedSlotsKey('suffolk')));
        legacySlots.forEach(slot => {
          const loc = normalizeLocation(slot && (slot.facilityKey || slot.location));
          const normalizedSlot = { ...slot, facilityKey: loc };
          if (loc === 'suffolk') suf.push(normalizedSlot);
          else nn.push(normalizedSlot);
        });
        localStorage.setItem(getBookedSlotsKey('newport-news'), JSON.stringify(nn));
        localStorage.setItem(getBookedSlotsKey('suffolk'), JSON.stringify(suf));
        localStorage.removeItem('bookedLessonSlots');
      }

      const legacyLessonsRaw = localStorage.getItem('customLessons');
      if (legacyLessonsRaw !== null) {
        const legacyLessons = safeParseArray(legacyLessonsRaw);
        const nnLessons = safeParseArray(localStorage.getItem(getCustomLessonsKey('newport-news')));
        const sufLessons = safeParseArray(localStorage.getItem(getCustomLessonsKey('suffolk')));
        legacyLessons.forEach(lesson => {
          const loc = normalizeLocation(lesson && (lesson.facilityKey || lesson.location));
          const normalizedLesson = { ...lesson, facilityKey: loc };
          if (loc === 'suffolk') sufLessons.push(normalizedLesson);
          else nnLessons.push(normalizedLesson);
        });
        localStorage.setItem(getCustomLessonsKey('newport-news'), JSON.stringify(nnLessons));
        localStorage.setItem(getCustomLessonsKey('suffolk'), JSON.stringify(sufLessons));
        localStorage.removeItem('customLessons');
      }
    } catch (e) {
      // ignore storage migration errors
    }
  }

  migrateLegacyStorage();

  function getBookedSlots(loc) {
    return safeParseArray(localStorage.getItem(getBookedSlotsKey(loc)));
  }

  function setBookedSlots(loc, slots) {
    const key = normalizeLocation(loc);
    const tagged = (slots || []).map(s => ({ ...s, facilityKey: key }));
    localStorage.setItem(getBookedSlotsKey(key), JSON.stringify(tagged));
  }

  function clearBookedSlots(loc) {
    localStorage.removeItem(getBookedSlotsKey(loc));
  }

  function getCustomLessons(loc) {
    return safeParseArray(localStorage.getItem(getCustomLessonsKey(loc)));
  }

  function setCustomLessons(loc, lessons) {
    const key = normalizeLocation(loc);
    const tagged = (lessons || []).map(l => ({ ...l, facilityKey: key }));
    localStorage.setItem(getCustomLessonsKey(key), JSON.stringify(tagged));
  }

  function getSettings(loc) {
    return safeParseObject(localStorage.getItem(getSettingsKey(loc)));
  }

  function setSettings(loc, settings) {
    localStorage.setItem(getSettingsKey(loc), JSON.stringify(settings || {}));
  }

  function clearSettings(loc) {
    localStorage.removeItem(getSettingsKey(loc));
  }

  function getUrlLocationParam() {
    try {
      const param = new URLSearchParams(window.location.search).get('location');
      if (param === 'newport-news' || param === 'suffolk') return param;
    } catch (e) {}
    return null;
  }

  function resolveOwnerLocation(preferredLoc) {
    const paramLoc = getUrlLocationParam();
    if (paramLoc) return paramLoc;
    if (preferredLoc === 'newport-news' || preferredLoc === 'suffolk') return preferredLoc;
    const sessionLoc = sessionStorage.getItem('ownerAuthorizedLocation');
    if (sessionLoc === 'newport-news' || sessionLoc === 'suffolk') return sessionLoc;
    return null;
  }

  function isOwnerAuthorized(loc) {
    if (!loc) return false;
    return sessionStorage.getItem('ownerAuthorizedLocation') === normalizeLocation(loc);
  }

  function verifyOwnerCode(loc, enteredCode) {
    const meta = getMeta(loc);
    const normalizedInput = String(enteredCode || '').trim().replace(/\s+/g, ' ').toLowerCase();
    return Boolean(normalizedInput && normalizedInput === meta.passcode);
  }

  function authorizeOwner(loc, enteredCode) {
    const key = normalizeLocation(loc);
    if (!verifyOwnerCode(key, enteredCode)) return false;
    sessionStorage.setItem('ownerAuthorizedLocation', key);
    return true;
  }

  function logoutOwner() {
    sessionStorage.removeItem('ownerAuthorizedLocation');
    sessionStorage.removeItem('ownerAuthorized');
  }

  window.WCGFacility = {
    FACILITIES: WCG_FACILITIES,
    normalizeLocation,
    getMeta,
    getBookedSlotsKey,
    getCustomLessonsKey,
    getSettingsKey,
    getBookedSlots,
    setBookedSlots,
    clearBookedSlots,
    getCustomLessons,
    setCustomLessons,
    getSettings,
    setSettings,
    clearSettings,
    getUrlLocationParam,
    resolveOwnerLocation,
    isOwnerAuthorized,
    verifyOwnerCode,
    authorizeOwner,
    logoutOwner
  };

  function escapeHtmlNav(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildLessonsSubmenuHTML() {
    const now = Date.now();
    const groups = [
      { key: 'newport-news', label: 'Newport News' },
      { key: 'suffolk', label: 'Suffolk' }
    ];
    let itemsHtml = '';
    let totalCount = 0;

    groups.forEach(g => {
      const list = getCustomLessons(g.key).filter(l => l && (!l.expiresAt || l.expiresAt > now));
      if (list.length > 0) {
        itemsHtml += `<li class="nav-subdropdown-header">${escapeHtmlNav(g.label)}</li>`;
        list.forEach(lesson => {
          totalCount += 1;
          const priceStr = `$${Number(lesson.price || 0).toFixed(2)}`;
          const href = `lessons.html?location=${g.key}&lesson=${encodeURIComponent(lesson.id || lesson.name || '')}`;
          itemsHtml += `<li><a href="${href}">${escapeHtmlNav(lesson.name)} (${priceStr})</a></li>`;
        });
      }
    });

    if (totalCount === 0) {
      itemsHtml += `<li class="nav-subdropdown-empty">No lessons posted yet</li>`;
    }
    itemsHtml += `<li style="border-top:1px solid #e2e6ed;margin-top:4px;padding-top:4px;"><a href="lessons.html" style="font-weight:800;color:#D02027 !important;">View All Lessons &rarr;</a></li>`;
    return itemsHtml;
  }

  const phoneSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>`;
  const pinSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/></svg>`;

  function buildHeaderHTML() {
    const lessonsSubmenu = buildLessonsSubmenuHTML();
    return `
  <div class="ddga-utility-bar">
    <div class="ddga-utility-left">
      <span>★ 2023 National Development Program of the Year</span>
      <span>&middot;</span>
      <a href="my-bookings.html">My Bookings</a>
      <span>&middot;</span>
      <a href="owner-login.html">Owner Portal</a>
    </div>
    <div class="ddga-utility-actions">
      <a href="login.html" id="nav-login-link" class="ddga-btn-outline-white">MEMBER PORTAL</a>
      <a href="tel:7578819920" class="ddga-btn-outline-white">${phoneSvg} NN: (757) 881-9920</a>
      <a href="tel:7574885050" class="ddga-btn-outline-white">${phoneSvg} SUF: (757) 488-5050</a>
    </div>
  </div>
  <header class="app-header ddga-navbar">
    <a href="index.html" class="nav-brand">
      <span class="ddga-brand-emblem" aria-hidden="true">WCG</span>
      <span class="ddga-brand-wordmark"><strong>WORLD CLASS</strong><span>GYMNASTICS ACADEMY</span></span>
    </a>
    <button id="mobile-nav-toggle" class="mobile-nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav aria-label="Primary navigation">
    <ul id="primary-navigation" class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li class="nav-item-dropdown">
        <a href="classes.html" class="nav-dropdown-trigger">Programs <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="Programs submenu">
          <li><a href="classes.html#recreational">Recreational Gymnastics</a></li>
          <li><a href="classes.html#junior">Preschool &amp; Junior Gymnastics</a></li>
          <li><a href="classes.html#ninja">Tumbling &amp; Ninja Agility</a></li>
          <li><a href="classes.html#homeschool">Homeschool &amp; Clinics</a></li>
          <li><a href="classes.html#competitive">USAG Competitive Team</a></li>
          <li class="nav-item-subdropdown">
            <a href="lessons.html" class="nav-subdropdown-trigger">Private Coaching &amp; Lessons <span aria-hidden="true">&#9656;</span></a>
            <ul class="nav-subdropdown-menu" data-lessons-menu aria-label="All Lessons submenu">${lessonsSubmenu}</ul>
          </li>
        </ul>
      </li>
      <li class="nav-item-dropdown">
        <a href="lessons.html" class="nav-dropdown-trigger">Coaching <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="Coaching submenu">
          <li><a href="lessons.html">Book Coaching &amp; Classes</a></li>
          <li class="nav-item-subdropdown">
            <a href="lessons.html" class="nav-subdropdown-trigger">All Lessons <span aria-hidden="true">&#9656;</span></a>
            <ul class="nav-subdropdown-menu" data-lessons-menu aria-label="All Lessons list">${lessonsSubmenu}</ul>
          </li>
          <li><a href="lessons.html?location=newport-news">Newport News Coaching</a></li>
          <li><a href="lessons.html?location=suffolk">Suffolk Coaching</a></li>
        </ul>
      </li>
      <li class="nav-item-dropdown">
        <a href="camps.html" class="nav-dropdown-trigger">Camps <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="Camps submenu">
          <li><a href="camps.html#summer">Summer Camp</a></li>
          <li><a href="camps.html#breaks">School Day Off &amp; Break Camps</a></li>
        </ul>
      </li>
      <li class="nav-item-dropdown">
        <a href="events.html" class="nav-dropdown-trigger">Events <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="Events submenu">
          <li><a href="events.html#parties">Birthday Parties</a></li>
          <li><a href="events.html#open-gym">Friday Open Gym</a></li>
          <li><a href="events.html#parents-night-out">Parents&rsquo; Night Out</a></li>
          <li><a href="events.html#meets">Hosted Invitationals</a></li>
        </ul>
      </li>
      <li class="nav-item-dropdown">
        <a href="about.html" class="nav-dropdown-trigger">About <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="About submenu">
          <li><a href="about.html">About World Class</a></li>
          <li><a href="team.html">Our Coaching Team</a></li>
          <li><a href="faqs.html">FAQs</a></li>
          <li><a href="about.html#policies">Gym Policies</a></li>
        </ul>
      </li>
      <li><a href="contact.html">Contact</a></li>
      <li class="nav-item-dropdown">
        <a href="locations.html" class="nav-dropdown-trigger">Locations <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
        <ul class="nav-dropdown-menu" aria-label="Locations submenu">
          <li><a href="locations.html?location=newport-news">Newport News, VA (NTC)</a></li>
          <li><a href="locations.html?location=suffolk">Suffolk, VA</a></li>
        </ul>
      </li>
    </ul>
    </nav>
    <div class="nav-actions">
      <a href="signup.html" id="nav-signup-link" class="ddga-nav-auth-link">Sign Up</a>

      <div id="nav-user" style="display:none; align-items:center; gap:0.5rem;">
        <img id="nav-avatar" src="" alt="User avatar" style="width:34px;height:34px;border-radius:999px;object-fit:cover;border:1px solid #fff;display:none;">
        <span id="nav-username" style="font-weight:700;color:#fff;"></span>
        <a href="#" id="nav-logout-link" style="color:#f2c94c;font-weight:700;">Logout</a>
      </div>

      <a class="ddga-btn-red ddga-free-trial-btn" href="get-started.html">FREE TRIAL</a>
    </div>
  </header>`;
  }

  function buildOwnerHeaderHTML(locKey) {
    const loc = resolveOwnerLocation(locKey) || 'newport-news';
    const meta = getMeta(loc);
    const authorized = isOwnerAuthorized(loc);
    return `
  <header class="app-header ddga-navbar">
    <a href="${meta.ownerPage}" class="nav-brand">
      <span class="ddga-brand-emblem" aria-hidden="true">WCG</span>
      <span class="ddga-brand-wordmark"><strong>WORLD CLASS</strong><span>${meta.portalTitle.toUpperCase()}</span></span>
    </a>
    <button id="mobile-nav-toggle" class="mobile-nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav aria-label="Owner portal navigation">
    <ul id="primary-navigation" class="nav-links">
      <li><a href="${meta.ownerPage}">${meta.shortName} Home</a></li>
      <li><a href="admin-bookings.html?location=${loc}">Bookings Calendar</a></li>
      <li><a href="admin-lessons.html?location=${loc}">Owner Lessons</a></li>
      <li><a href="admin-settings.html?location=${loc}">Custom Messages</a></li>
      <li><a href="admin-analytics.html?location=${loc}">Analytics</a></li>
      <li><a href="index.html?location=${loc}">Public Site</a></li>
    </ul>
    </nav>
    <div class="nav-actions">
      ${authorized ? '<button id="owner-logout-btn" class="ddga-btn-red" type="button" style="padding: 10px 18px; font-size: 0.82rem;">Log Out</button>' : ''}
    </div>
  </header>`;
  }

  const footerHTML = `
  <section class="ddga-footer-locations" aria-label="Visit one of our locations">
    <div class="ddga-container">
      <h2 class="ddga-h2">VISIT ONE OF OUR LOCATIONS</h2>
      <p>Help your child reach new heights. Find a Hampton Roads facility near you!</p>
      <div class="ddga-footer-pins">
        <a class="ddga-footer-pin-link" href="locations.html?location=newport-news">${pinSvg} Newport News, VA &mdash; 343 Bell King Rd</a>
        <a class="ddga-footer-pin-link" href="locations.html?location=suffolk">${pinSvg} Suffolk, VA &mdash; 5196 Nansemond Pkwy</a>
      </div>
      <a class="ddga-btn-red" href="locations.html">VIEW ALL LOCATIONS</a>
    </div>
  </section>
  <footer class="site-footer ddga-footer-main">
    <div class="ddga-footer-grid">
      <div class="ddga-footer-emblem-col">
        <div class="ddga-footer-circle-logo" aria-label="World Class Gymnastics Emblem">
          <strong>WCG</strong>
          <span>HAMPTON ROADS</span>
        </div>
        <div class="ddga-footer-socials" aria-label="Social Media">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">YT</a>
        </div>
      </div>
      <div class="ddga-footer-col">
        <h3>Company</h3>
        <ul>
          <li><a href="about.html">About</a></li>
          <li><a href="team.html">Our Team</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="locations.html">Locations</a></li>
          <li><a href="about.html#policies">Policies</a></li>
          <li><a href="faqs.html">Class FAQ&rsquo;s</a></li>
          <li><a href="my-bookings.html">Member Portal</a></li>
          <li><a href="owner-login.html">Owner Portal</a></li>
        </ul>
      </div>
      <div class="ddga-footer-col">
        <h3>Classes</h3>
        <ul>
          <li><a href="classes.html#recreational">Recreational</a></li>
          <li><a href="classes.html#junior">Preschool &amp; Junior</a></li>
          <li><a href="classes.html#ninja">Tumbling &amp; Ninja</a></li>
          <li><a href="classes.html#homeschool">Homeschool</a></li>
          <li><a href="classes.html#competitive">Competitive Team</a></li>
          <li><a href="lessons.html">Private Coaching</a></li>
        </ul>
      </div>
      <div class="ddga-footer-col">
        <h3>Camps</h3>
        <ul>
          <li><a href="camps.html#breaks">School Day Closure Camps</a></li>
          <li><a href="camps.html#summer">Summer Camp</a></li>
          <li><a href="events.html#meets">Hosted Invitationals</a></li>
        </ul>
      </div>
      <div class="ddga-footer-col">
        <h3>Events</h3>
        <ul>
          <li><a href="events.html#parties">Birthday Parties</a></li>
          <li><a href="events.html#open-gym">Open Gym</a></li>
          <li><a href="events.html#parents-night-out">Parents&rsquo; Night Out</a></li>
        </ul>
        <button type="button" class="ddga-newsletter-btn" data-open-modal="newsletter">JOIN OUR NEWSLETTER</button>
      </div>
    </div>
    <div class="ddga-footer-bottom">
      <div>&copy; 2026 | World Class Gymnastics | <a href="about.html#policies">Privacy Policy</a> | <a href="about.html#policies">Terms of Service</a></div>
      <div>Newport News (757) 881-9920 &middot; Suffolk (757) 488-5050 &middot; 2023 National Program of the Year</div>
    </div>
  </footer>`;

  function ensureGlobalUtilities() {
    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement('link');
      fav.rel = 'icon';
      fav.type = 'image/svg+xml';
      fav.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#292562"/><rect x="6" y="6" width="52" height="52" fill="#D02027" stroke="#ffffff" stroke-width="3"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="22" fill="#ffffff">WCG</text></svg>');
      document.head.appendChild(fav);
    }
    if (document.getElementById('ddga-global-utilities')) return;
    const wrapper = document.createElement('div');
    wrapper.id = 'ddga-global-utilities';
    wrapper.innerHTML = `
      <div class="ddga-a11y-widget" aria-label="Accessibility toolbar">
        <button type="button" class="ddga-a11y-toggle" id="ddga-a11y-toggle" aria-expanded="false" aria-label="Open accessibility toolbar">&#9855;</button>
        <div class="ddga-a11y-panel" id="ddga-a11y-panel">
          <h4>Accessibility Tools</h4>
          <button type="button" data-a11y="increase">Increase Text</button>
          <button type="button" data-a11y="decrease">Decrease Text</button>
          <button type="button" data-a11y="grayscale">Grayscale</button>
          <button type="button" data-a11y="contrast">High Contrast</button>
          <button type="button" data-a11y="underline">Underline Links</button>
          <button type="button" data-a11y="readable">Readable Font</button>
          <button type="button" data-a11y="reset">Reset Settings</button>
        </div>
      </div>
      <button type="button" class="ddga-scroll-top" id="ddga-scroll-top" aria-label="Scroll back to top">&#8593;</button>
      <div class="ddga-modal-backdrop" id="ddga-contact-modal" role="dialog" aria-modal="true" aria-labelledby="ddga-contact-modal-title">
        <div class="ddga-modal-dialog">
          <button type="button" class="ddga-modal-close" data-close-modal aria-label="Close modal">&times;</button>
          <h3 class="ddga-h3" id="ddga-contact-modal-title" style="margin-bottom:8px;">SEND US A MESSAGE</h3>
          <p style="margin-bottom:16px;font-size:0.92rem;">Questions about classes, birthday parties, or a free trial? Reach our Newport News or Suffolk desk.</p>
          <form id="ddga-contact-form">
            <label for="ddga-msg-location">Preferred Facility</label>
            <select id="ddga-msg-location" required>
              <option value="Newport News (343 Bell King Rd)">Newport News &mdash; 343 Bell King Rd</option>
              <option value="Suffolk (5196 Nansemond Pkwy)">Suffolk &mdash; 5196 Nansemond Pkwy</option>
            </select>
            <label for="ddga-msg-name">Parent / Guardian Name</label>
            <input id="ddga-msg-name" type="text" required placeholder="Your full name">
            <label for="ddga-msg-email">Email Address</label>
            <input id="ddga-msg-email" type="email" required placeholder="you@example.com">
            <label for="ddga-msg-text">Message</label>
            <textarea id="ddga-msg-text" rows="3" required placeholder="Tell us your child's age and program interest..."></textarea>
            <button type="submit" class="ddga-btn-red" style="width:100%;">SEND MESSAGE</button>
            <p id="ddga-contact-status" style="margin-top:10px;font-weight:700;color:#292562;"></p>
          </form>
        </div>
      </div>
      <div class="ddga-modal-backdrop" id="ddga-newsletter-modal" role="dialog" aria-modal="true" aria-labelledby="ddga-news-modal-title">
        <div class="ddga-modal-dialog">
          <button type="button" class="ddga-modal-close" data-close-modal aria-label="Close modal">&times;</button>
          <h3 class="ddga-h3" id="ddga-news-modal-title" style="margin-bottom:8px;">JOIN OUR NEWSLETTER</h3>
          <p style="margin-bottom:16px;font-size:0.92rem;">Get updates on camps, Friday Open Gym, Parents&rsquo; Night Out, and seasonal enrollment.</p>
          <form id="ddga-newsletter-form">
            <label for="ddga-news-email">Email Address</label>
            <input id="ddga-news-email" type="email" required placeholder="you@example.com">
            <label for="ddga-news-location">Primary Gym</label>
            <select id="ddga-news-location">
              <option value="newport-news">Newport News</option>
              <option value="suffolk">Suffolk</option>
            </select>
            <button type="submit" class="ddga-btn-red" style="width:100%;">SUBSCRIBE</button>
            <p id="ddga-news-status" style="margin-top:10px;font-weight:700;color:#292562;"></p>
          </form>
        </div>
      </div>`;
    document.body.appendChild(wrapper);

    // Accessibility toolbar logic
    let fontScale = 100;
    const toggleBtn = document.getElementById('ddga-a11y-toggle');
    const panel = document.getElementById('ddga-a11y-panel');
    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', () => {
        const open = panel.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      panel.querySelectorAll('[data-a11y]').forEach(btn => {
        btn.addEventListener('click', () => {
          const action = btn.dataset.a11y;
          if (action === 'increase') { fontScale = Math.min(130, fontScale + 10); document.documentElement.style.fontSize = `${fontScale}%`; }
          else if (action === 'decrease') { fontScale = Math.max(85, fontScale - 10); document.documentElement.style.fontSize = `${fontScale}%`; }
          else if (action === 'grayscale') document.body.classList.toggle('a11y-grayscale');
          else if (action === 'contrast') document.body.classList.toggle('a11y-high-contrast');
          else if (action === 'underline') document.body.classList.toggle('a11y-links-underline');
          else if (action === 'readable') document.body.classList.toggle('a11y-readable-font');
          else if (action === 'reset') {
            fontScale = 100;
            document.documentElement.style.fontSize = '';
            document.body.classList.remove('a11y-grayscale', 'a11y-high-contrast', 'a11y-links-underline', 'a11y-readable-font');
          }
        });
      });
    }

    // Scroll-to-top logic
    const scrollBtn = document.getElementById('ddga-scroll-top');
    if (scrollBtn) {
      window.addEventListener('scroll', () => {
        scrollBtn.classList.toggle('is-visible', window.scrollY > 360);
      }, { passive: true });
      scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Modal triggers
    const closeAllModals = () => {
      document.querySelectorAll('.ddga-modal-backdrop').forEach(m => m.classList.remove('is-open'));
    };
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-modal]');
      if (trigger) {
        e.preventDefault();
        const modal = document.getElementById(`ddga-${trigger.dataset.openModal}-modal`);
        if (modal) modal.classList.add('is-open');
      }
      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('ddga-modal-backdrop')) {
        closeAllModals();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    const contactForm = document.getElementById('ddga-contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('ddga-contact-status');
        if (status) status.textContent = 'Thank you! Your message has been received — our front desk will follow up shortly.';
        contactForm.reset();
      });
    }

    const newsForm = document.getElementById('ddga-newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('ddga-news-status');
        if (status) status.textContent = 'You are subscribed to World Class Gymnastics updates!';
        newsForm.reset();
      });
    }
  }

  window.refreshNavLessons = function () {
    const html = buildLessonsSubmenuHTML();
    document.querySelectorAll('[data-lessons-menu]').forEach(ul => {
      ul.innerHTML = html;
    });
  };

  window.renderHeader = function () {
    const root = document.getElementById('header-root');
    if (root) root.innerHTML = buildHeaderHTML();
    if (root) {
      setupMobileNav(root);
      setupDropdownMenus(root);
    }
  };

  window.addEventListener('storage', (e) => {
    if (!e.key || e.key.startsWith('customLessons:')) {
      window.refreshNavLessons();
    }
  });
  window.addEventListener('wcgLessonsUpdated', () => {
    window.refreshNavLessons();
  });

  window.renderOwnerHeader = function (locKey) {
    const root = document.getElementById('header-root');
    if (root) root.innerHTML = buildOwnerHeaderHTML(locKey);
    if (root) {
      setupMobileNav(root);
      const logoutBtn = root.querySelector('#owner-logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          logoutOwner();
          window.location.reload();
        });
      }
    }
  };

  window.renderFooter = function () {
    const root = document.getElementById('footer-root');
    if (root) root.innerHTML = footerHTML;
  };

  // Auto-run if placeholders exist early, but only render when the placeholder is empty.
  // This prevents pages that call `renderOwnerHeader()` before DOMContentLoaded from being overwritten.
  document.addEventListener('DOMContentLoaded', () => {
    const headerRoot = document.getElementById('header-root');
    if (headerRoot && headerRoot.innerHTML.trim() === '') {
      renderHeader();
    }
    const footerRoot = document.getElementById('footer-root');
    if (footerRoot && footerRoot.innerHTML.trim() === '') {
      renderFooter();
    }
    ensureGlobalUtilities();
  });
  
  // Mobile navigation accessibility helpers
  function setupMobileNav(root) {
    const toggle = root.querySelector('#mobile-nav-toggle');
    const nav = root.querySelector('.nav-links');
    if (!toggle || !nav || toggle.dataset.navBound) return;
    toggle.dataset.navBound = 'true';

    const navId = nav.id || 'primary-navigation';
    nav.id = navId;
    toggle.setAttribute('aria-controls', navId);

    function isOpen() { return nav.classList.contains('open'); }

    function openNav() {
      nav.classList.add('open');
      nav.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      // move focus into the nav
      const first = nav.querySelector('a, button');
      if (first) first.focus();
      document.addEventListener('keydown', onKeyDown);
      document.addEventListener('click', onDocClick);
    }

    function closeNav() {
      nav.classList.remove('open');
      if (window.innerWidth <= 1120) nav.setAttribute('aria-hidden', 'true');
      else nav.removeAttribute('aria-hidden');
      toggle.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
      toggle.focus();
    }

    function toggleNav() { if (isOpen()) closeNav(); else openNav(); }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        closeNav();
        return;
      }
      if (e.key === 'Tab') {
        // trap focus inside the nav
        const focusable = Array.from(nav.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')).filter(el => !el.hasAttribute('disabled'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function onDocClick(e) {
      if (!nav.contains(e.target) && e.target !== toggle) {
        closeNav();
      }
    }

    toggle.addEventListener('click', (e) => { e.stopPropagation(); toggleNav(); });
    toggle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleNav(); } });
  }

  // Keep desktop & touch dropdown menus reliably open while moving cursor or clicking
  function setupDropdownMenus(root) {
    const dropdowns = Array.from(root.querySelectorAll('.nav-item-dropdown'));
    if (!dropdowns.length) return;

    const closeAll = (exceptItem = null) => {
      dropdowns.forEach(item => {
        if (item !== exceptItem) {
          item.classList.remove('dropdown-open');
          const trigger = item.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    };

    dropdowns.forEach(item => {
      const trigger = item.querySelector('.nav-dropdown-trigger');
      const menu = item.querySelector('.nav-dropdown-menu');
      if (!trigger || !menu) return;

      let closeTimer = null;
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      const openItem = () => {
        clearTimeout(closeTimer);
        closeAll(item);
        item.classList.add('dropdown-open');
        trigger.setAttribute('aria-expanded', 'true');
      };

      const scheduleClose = () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          item.classList.remove('dropdown-open');
          trigger.setAttribute('aria-expanded', 'false');
        }, 180);
      };

      item.addEventListener('mouseenter', openItem);
      item.addEventListener('mouseleave', scheduleClose);
      menu.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      menu.addEventListener('mouseleave', scheduleClose);

      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) return;
        if (!item.classList.contains('dropdown-open')) {
          e.preventDefault();
          openItem();
        } else if (e.detail > 0 && window.matchMedia('(hover: none)').matches) {
          e.preventDefault();
          closeAll();
        }
      });

      menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
          if (link.classList.contains('nav-subdropdown-trigger') && window.innerWidth > 900) {
            const subItem = link.closest('.nav-item-subdropdown');
            if (subItem && !subItem.classList.contains('subdropdown-open')) {
              e.preventDefault();
              subItem.classList.add('subdropdown-open');
              return;
            }
          }
          closeAll();
        });
      });

      item.querySelectorAll('.nav-item-subdropdown').forEach(subItem => {
        let subTimer = null;
        subItem.addEventListener('mouseenter', () => {
          clearTimeout(subTimer);
          subItem.classList.add('subdropdown-open');
        });
        subItem.addEventListener('mouseleave', () => {
          clearTimeout(subTimer);
          subTimer = setTimeout(() => subItem.classList.remove('subdropdown-open'), 180);
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!root.contains(e.target)) closeAll();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });
  }
})();
