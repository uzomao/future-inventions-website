// Shared header, footer and helpers for every page.
// All content loading goes through FI.getEvents / FI.getEvent / FI.getPage,
// so moving to Sanity later only means rewriting those functions.
(function () {
  var EMAIL = 'futureinventions.lab@gmail.com';
  var MAILCHIMP = 'https://mailchi.mp/308351e614ad/sign-up-to-future-inventionss-mailing-list';
  var INSTAGRAM = 'https://www.instagram.com/futureinventions.lab/';
  var LINKEDIN = 'https://www.linkedin.com/company/future-inventions-cic/';
  var ICONS = {
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.4" fill="currentColor" stroke="none"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="5.5" cy="5.5" r="2.2"/><path d="M3.6 9.5h3.8V21H3.6zM10 9.5h3.6v1.6c.7-1.1 2-1.9 3.8-1.9 2.9 0 4 1.9 4 4.9V21h-3.8v-6.2c0-1.6-.4-2.6-1.8-2.6-1.6 0-2 1.2-2 2.7V21H10z"/></svg>'
  };
  // Use the smaller WebP copy when there is one (see tools/make-webp.py); new uploads fall back to the original.
  function img(src) {
    var map = window.FI_IMAGES || {};
    if (!src || /^https?:/.test(src)) return src;
    return map[src] || map['/' + src] || src;
  }
  function social(name, url) {
    return url ? '<a href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="' + name + '">' + ICONS[name] + '</a>'
      : '<span class="pending" role="img" aria-label="' + name + ' (link coming)" title="' + name + ' link to be added">' + ICONS[name] + '</span>';
  }
  // Each link is [address, label, optional class].
  var MAIN = [
    ['about.html', 'Who we are'], ['what-we-do.html', 'What we do'],
    ['events.html', 'Events'], ['work-with-us.html', 'Work with us']
  ];
  var SUBSCRIBE = [MAILCHIMP, 'Subscribe', 'subscribe'];
  var CONTACT = ['mailto:' + EMAIL, 'Contact'];
  var HIRING = ['hiring.html', 'Hiring'];
  var page = function (s) { return s.replace(/\.html$/, ''); };
  var here = page(location.pathname.split('/').pop() || 'index');

  function links(items) {
    return items.map(function (n) {
      var current = page(n[0]) === here ? ' aria-current="page"' : '';
      var external = /^https?:/.test(n[0]) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + n[0] + '"' + external + (n[2] ? ' class="' + n[2] + '"' : '') + current + '>' + n[1] + '</a>';
    }).join('');
  }

  var header = document.querySelector('[data-header]');
  if (header) header.outerHTML =
    '<header class="top"><a class="brand" href="index.html" aria-label="Future Inventions home">' +
    '<img class="logo" src="' + img('/images/logo-future-inventions.png') + '" alt="Future Inventions"></a>' +
    '<button type="button" class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span><span></span></button>' +
    '<nav class="main" id="menu">' + links(MAIN.concat([[CONTACT[0], CONTACT[1], 'small-only'], SUBSCRIBE])) + '</nav></header>';

  // Phones and tablets: the menu opens from the button.
  var burger = document.querySelector('.burger');
  if (burger) {
    var setMenu = function (open) { burger.setAttribute('aria-expanded', open); burger.parentNode.classList.toggle('open', open); };
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    document.getElementById('menu').addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('header.top')) setMenu(false); });
  }

  var footer = document.querySelector('[data-footer]');
  if (footer) footer.outerHTML =
    '<footer><div class="wrap"><div class="cols">' +
    '<div>' + links(MAIN.slice(0, 3)) + '</div>' +
    '<div>' + links([MAIN[3], HIRING, CONTACT]) + '</div>' +
    '<div class="social">' + social('Instagram', INSTAGRAM) + social('LinkedIn', LINKEDIN) + '</div>' +
    '</div>' +
    '<div class="tiny mono"><span>© 2026 Future Inventions · London · Abuja · Online</span><span>Design preview, not final</span></div>' +
    '<p class="credit mono">Adinkra symbols originate with the Akan peoples of Ghana and Côte d\'Ivoire. Icons by Kevin Kweku Hagan, <a href="https://www.adinkraicons.dev" target="_blank" rel="noopener">adinkraicons.dev</a> (Apache 2.0).</p>' +
    '</div></footer><div class="flag">PREVIEW · work in progress</div>';

  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  function reveal() {
    document.querySelectorAll('.rv:not([data-seen])').forEach(function (e, i) {
      e.setAttribute('data-seen', '');
      if (!io) return e.classList.add('in');
      e.style.transitionDelay = (i % 4) * 80 + 'ms';
      io.observe(e);
    });
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function md(text) {
    if (!window.marked || !window.DOMPurify) return '<p>' + esc(text) + '</p>';
    var box = document.createElement('div');
    box.innerHTML = DOMPurify.sanitize(marked.parse(text || '', { breaks: true }));
    box.querySelectorAll('a[href^="http"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    box.querySelectorAll('img').forEach(function (i) { i.loading = 'lazy'; i.setAttribute('src', img(i.getAttribute('src'))); });
    return box.innerHTML;
  }
  function json(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); });
  }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function shape(slug, d) {
    // Read the calendar date as written, so it doesn't shift with the visitor's time zone.
    var day = String(d.date || '').slice(0, 10), p = day.split('-');
    var venue = /^(venue|-)?$/i.test((d.venue || '').trim()) ? '' : d.venue.trim();
    var where = venue + ' ' + d.title;
    var city = /virtual|online/i.test(where) ? 'Online' : /abuja/i.test(where) ? 'Abuja'
      : /london|ustwo|newspeak|tate|southbank/i.test(where) ? 'London' : '';
    var booking = d.booking || (String(d.body).match(/https?:\/\/(?:www\.)?eventbrite\.[a-z.]+\/[^\s)\]]+/) || [])[0] || '';
    return {
      slug: slug, title: d.title.replace(/\s+/g, ' ').trim(), body: d.body, image: img(d.thumbnail),
      venue: venue, city: city, booking: booking, day: day, year: p[0],
      dateText: p.length === 3 ? Number(p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0] : ''
    };
  }
  function getEvent(slug) {
    if (!/^[a-z0-9-]+$/.test(slug || '')) return Promise.reject(new Error('bad slug'));
    return json('/_sessions/' + slug + '.json').then(function (d) { return shape(slug, d); });
  }
  // Newest first. Like the live site, only events listed in the index are shown.
  function getEvents() {
    return json('/_index/sessions-list.json').then(function (idx) {
      return Promise.all(idx.sessions.map(function (s) { return getEvent(s).catch(function () { return null; }); }));
    }).then(function (list) {
      return list.filter(Boolean).sort(function (a, b) { return b.day.localeCompare(a.day); });
    });
  }
  function eventCard(e) {
    return '<a class="ev rv" href="event.html?e=' + e.slug + '" data-city="' + e.city + '">' +
      '<div class="shot"><img src="' + esc(e.image) + '" alt="" loading="lazy"></div>' +
      '<div class="meta"><span class="tag mono">' + e.dateText + '</span><h3>' + esc(e.title) + '</h3>' +
      '<span class="mono">' + esc(e.venue === 'Virtual' ? 'Online' : e.venue) + '</span></div></a>';
  }

  // A role closes by itself once its closing time has passed.
  function getRoles() {
    return json('/data/roles.json').then(function (d) {
      return d.roles.map(function (r) { r.open = Date.now() < Date.parse(r.closes); return r; });
    });
  }
  function roleCard(r) {
    return '<a class="role" href="role.html?r=' + r.slug + '"><div><span class="tag mono' + (r.open ? ' y' : '') + '">' + (r.open ? 'Open' : 'Closed') + '</span>' +
      '<h3>' + esc(r.title) + '</h3><span class="mono">' + esc([r.type, r.place, r.dates].join(' · ')) + '</span></div><span class="btn">View role →</span></a>';
  }

  window.FI = {
    img: img, getRoles: getRoles, roleCard: roleCard,
    email: EMAIL, esc: esc, md: md, reveal: reveal, getEvent: getEvent, getEvents: getEvents, eventCard: eventCard,
    getPage: function (path) { return json('/' + path + '.json'); }
  };
  reveal();
})();
