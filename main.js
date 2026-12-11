/* ==========================================================================
   Parwez Khan — Enchanted 3D Portfolio engine
   (classic script, no modules: works by double-clicking index.html)
   ========================================================================== */
(function () {
  'use strict';

  var D = PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = window.innerWidth, H = window.innerHeight;
  var isMobile = function () { return W < 760; };

  /* ------------------------------------------------------------------ *
   * 1. BUILD THE PAGE FROM data.js
   * ------------------------------------------------------------------ */
  // Hero
  $('#hero-kicker').textContent = D.kicker;
  $('#hero-sub').innerHTML = D.intro;
  $('#resume-link').href = D.resume;
  (function () {
    var t = $('#hero-title');
    D.name.split('').forEach(function (c, i) {
      var s = el('span', 'ch', c === ' ' ? '&nbsp;' : esc(c));
      s.style.animationDelay = (0.5 + i * 0.07) + 's';
      t.appendChild(s);
    });
  })();
  (function () {
    var box = $('#stats');
    D.stats.forEach(function (s) {
      var d = el('div', 'stat', '<b data-v="' + s.v + '" data-s="' + s.s + '">0' + s.s + '</b><span>' + esc(s.l) + '</span>');
      box.appendChild(d);
    });
    $$('b[data-v]', box).forEach(function (b, i) {
      var target = +b.dataset.v, suf = b.dataset.s, cur = 0;
      setTimeout(function () {
        var iv = setInterval(function () {
          cur += Math.max(1, Math.ceil(target / 30));
          if (cur >= target) { cur = target; clearInterval(iv); }
          b.textContent = cur + suf;
        }, 35);
      }, 1200 + i * 120);
    });
  })();
  (function () { // role typewriter
    var out = $('#role-text'), ri = 0, ci = 0, del = false;
    function tick() {
      var w = D.roles[ri];
      if (!del) {
        ci++; out.textContent = w.slice(0, ci);
        if (ci === w.length) { del = true; return setTimeout(tick, 1500); }
        setTimeout(tick, 65);
      } else {
        ci--; out.textContent = w.slice(0, ci);
        if (ci === 0) { del = false; ri = (ri + 1) % D.roles.length; return setTimeout(tick, 320); }
        setTimeout(tick, 32);
      }
    }
    tick();
  })();

  // Spell wheel tiles
  var ring = $('#ring'), tiles = [];
  D.skills.forEach(function (s, i) {
    var t = el('div', 'tile', '<span class="no">' + pad(i + 1) + '</span><span class="lbl">' + esc(s.label) + '</span><span class="nm">' + esc(s.name) + '</span>');
    t.addEventListener('click', function () { scrollToPin(pins.skills, i / (D.skills.length - 1)); });
    ring.appendChild(t); tiles.push(t);
  });

  // Journey cards
  D.experience.forEach(function (e) {
    var wrap = el('div', 'j-item fc-wrap');
    var body = e.bullets ? '<ul>' + e.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(e.text) + '</p>';
    wrap.appendChild(el('article', 'card fc', '<div class="exp-meta">' + esc(e.meta) + '</div><div class="j-role">' + esc(e.role) + '</div><h3>' + esc(e.title) + '</h3>' + body));
    $('#j-list').appendChild(wrap);
  });

  // Projects coverflow
  var cf = $('#cf'), pcards = [];
  D.projects.forEach(function (p, i) {
    var link = p.repo ? '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">GitHub &rarr;</a>' : '<span>In Progress</span>';
    var c = el('div', 'pcard',
      '<article class="card"><div><div class="exp-meta">' + pad(i + 1) + ' // SCROLL</div><h3>' + esc(p.title) + '</h3>' +
      '<span class="ptag">' + esc(p.tag) + '</span><p>' + esc(p.summary) + '</p></div>' +
      '<div class="pactions"><button type="button" data-open>Read the scroll</button>' + link + '</div></article>');
    c.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      if (c.classList.contains('is-active')) openProject(i);
      else scrollToPin(pins.projects, i / (D.projects.length - 1));
    });
    cf.appendChild(c); pcards.push(c);
  });

  // Certificates
  var slides = [], dots = [];
  D.certificates.forEach(function (src, i) {
    var im = el('img', 'cert-slide'); im.src = src; im.alt = 'Parwez Khan Certificate ' + (i + 1);
    im.addEventListener('click', function () { $('#cert-modal-img').src = src; openModal('#cert-modal'); });
    $('#cert-stage').appendChild(im); slides.push(im);
    var d = el('button', 'cert-dot'); d.type = 'button'; d.setAttribute('aria-label', 'Certificate ' + (i + 1));
    d.addEventListener('click', function () { showCert(i); restartCert(); });
    $('#cert-dots').appendChild(d); dots.push(d);
  });
  var certIdx = 0, certTimer = null;
  function showCert(n) {
    var prev = certIdx; certIdx = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === certIdx);
      s.classList.toggle('out', i === prev && i !== certIdx);
    });
    dots.forEach(function (d, i) { d.classList.toggle('active', i === certIdx); });
  }
  function restartCert() { clearInterval(certTimer); if (slides.length > 1) certTimer = setInterval(function () { showCert(certIdx + 1); }, 2000); }
  showCert(0); restartCert();

  // Contact
  $('#contact-blurb').textContent = D.contact.blurb;
  $('#contact-form').action = 'mailto:' + D.contact.email;
  (function () {
    var contactIcon = function (name) {
      var icons = {
        email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
        phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.3-1.27a2 2 0 0 1 2.11-.45c.88.34 1.82.57 2.78.7A2 2 0 0 1 22 16.92z"/></svg>',
        GitHub: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.82c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
        LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="5" r="2"/><path d="M11 21V9h4v1.7c.9-1.2 2.1-2.1 4.1-2.1 3.1 0 4.9 2 4.9 6V21h-4v-5.7c0-1.8-.7-3.1-2.3-3.1-1.5 0-2.7 1-2.7 3.1V21z"/></svg>',
        LeetCode: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.3 2.2a2 2 0 0 1 2.8 0l4.7 4.7a2 2 0 0 1 0 2.8l-9.7 9.7a3 3 0 0 1-4.2 0l-1.1-1.1a1 1 0 0 1 1.4-1.4l1.1 1.1a1 1 0 0 0 1.4 0l9.7-9.7a1 1 0 0 0 0-1.4l-4.7-4.7a1 1 0 0 0-1.4 0l-1.8 1.8a1 1 0 1 1-1.4-1.4z"/><path d="M10 12h6M8.4 15.6H3.8a2 2 0 0 1-1.4-.6l-1.1-1.1a2 2 0 0 1 0-2.8l6.3-6.3a2 2 0 0 1 2.8 0l1.2 1.2a1 1 0 1 1-1.4 1.4l-1.2-1.2a1 1 0 0 0-1.4 0l-6.3 6.3a1 1 0 0 0 0 1.4l1.1 1.1a1 1 0 0 0 .7.3h4.3a1 1 0 1 1 0 2z"/></svg>',
        HackerRank: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 17V7h2v4h6V7h2v10h-2v-4H9v4z"/></svg>',
        Discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 4.4A18 18 0 0 0 16 3l-.5 1a16 16 0 0 1 4.8 0l-.5-1a18 18 0 0 0-3.8 1.4A16 16 0 0 0 12 4a16 16 0 0 0-4 .4A18 18 0 0 0 4.2 3l-.5 1a16 16 0 0 1 4.8 0l-.5-1A18 18 0 0 0 3.7 4.4 17 17 0 0 0 1.1 18a17 17 0 0 0 5 2.5l1.2-1.7a10 10 0 0 1-1.9-.9l.5-.4c3.7 1.7 7.7 1.7 11.4 0l.5.4a10 10 0 0 1-1.9.9l1.2 1.7a17 17 0 0 0 5-2.5A17 17 0 0 0 20.3 4.4z"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/></svg>'
      };
      return icons[name] || '';
    };

    var addPill = function (href, label, iconName) {
      var a = el('a', 'pill', contactIcon(iconName) + '<span>' + esc(label) + '</span>');
      a.href = href;
      p.appendChild(a);
      return a;
    };

    var p = $('#pills');
    addPill('mailto:' + D.contact.email, D.contact.email, 'email');
    addPill('tel:' + D.contact.phone.replace(/\s/g, ''), D.contact.phone, 'phone');
    D.contact.links.forEach(function (l) {
      var a = addPill(l.url, l.label || l.name, l.name);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  })();

  // Side rails (GitHub / LinkedIn left, e-mail right)
  (function () {
    var find = function (n) { var l = D.contact.links.filter(function (x) { return x.name === n; })[0]; return l ? l.url : '#'; };
    $('#side-gh').href = find('GitHub');
    $('#side-li').href = find('LinkedIn');
    var mail = $('#side-mail'); mail.href = 'mailto:' + D.contact.email; mail.textContent = D.contact.email;
  })();

  /* ------------------------------------------------------------------ *
   * 2. MODALS + SPELL CONSOLE
   * ------------------------------------------------------------------ */
  function openModal(sel) { $(sel).classList.add('open'); }
  function closeModals() { $$('.modal.open').forEach(function (m) { m.classList.remove('open'); }); }
  $$('.modal').forEach(function (m) { m.addEventListener('click', function (e) { if (e.target === m) closeModals(); }); });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeModals); });

  function openProject(i) {
    var p = D.projects[i];
    $('#pm-title').textContent = p.title; $('#pm-tag').textContent = p.tag;
    $('#pm-desc').textContent = p.summary; $('#pm-arch').textContent = p.arch;
    var a = $('#pm-link');
    if (p.repo) { a.href = p.repo; a.style.display = 'inline-flex'; } else a.style.display = 'none';
    openModal('#project-modal');
  }

  var termLog = $('#term-log'), termIn = $('#term-input');
  function say(t, cls) { var d = el('div', cls || ''); d.textContent = t; termLog.appendChild(d); termLog.scrollTop = termLog.scrollHeight; }
  say('Welcome to the spell console. Type "help" to see what you can cast.', 'ok');
  var SECTIONS = { home: '#hero', hero: '#hero', skills: '#skills', spells: '#skills', journey: '#journey', experience: '#journey', projects: '#projects', scrolls: '#projects', credentials: '#certificates', certificates: '#certificates', contact: '#contact', owl: '#contact' };
  var COMMANDS = {
    help: function () { return 'whoami, skills, projects, experience, contact, accio <section>, lumos, nox, patronum, clear'; },
    whoami: function () { return 'Parwez Khan — BCA Honours | MCA @ KL University | AI/ML, Data Engineering & AWS Cloud.'; },
    skills: function () { return D.skills.length + ' skills: ' + D.skills.map(function (s) { return s.name; }).join(', ') + '.'; },
    projects: function () { return D.projects.map(function (p) { return p.title; }).join(', ') + '.'; },
    experience: function () { return D.experience.slice(0, 2).map(function (e) { return e.role + ' (' + e.meta.replace('Remote • ', '') + ')'; }).join(' | '); },
    contact: function () { return 'Email: ' + D.contact.email + ' | Phone: ' + D.contact.phone + ' | GitHub: github.com/pkhan0823'; }
  };
  termIn.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var raw = termIn.value.trim().toLowerCase(); termIn.value = '';
    if (!raw) return;
    say('$ ' + raw, 'cmd');
    var parts = raw.split(/\s+/), cmd = parts[0], arg = parts[1];
    if (cmd === 'clear') termLog.innerHTML = '';
    else if (cmd === 'lumos') { Magic.lumos(); say('Lumos! The night glows brighter.', 'ok'); }
    else if (cmd === 'nox') { Magic.nox(); say('Nox. The castle falls dim.', 'ok'); }
    else if (cmd === 'patronum' || cmd === 'expecto') { Magic.patronum(); say('A silver guardian bursts forth.', 'ok'); }
    else if (cmd === 'accio') {
      var t = SECTIONS[arg];
      if (t) { closeModals(); document.querySelector(t).scrollIntoView({ behavior: 'smooth' }); }
      else say('Accio what? Try: skills, journey, projects, credentials, contact.');
    }
    else if (COMMANDS[cmd]) say(COMMANDS[cmd](), 'ok');
    else say('Spell not found: "' + cmd + '". Type "help".');
  });
  function openCast() { openModal('#cast-modal'); setTimeout(function () { termIn.focus(); }, 60); }
  $('#cast-btn').addEventListener('click', openCast);
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCast(); }
    if (e.key === 'Escape') closeModals();
  });

  /* ------------------------------------------------------------------ *
   * 3. SCROLL ENGINE (floating cards, spell wheel, coverflow, tabs)
   * ------------------------------------------------------------------ */
  var fcs = $$('.fc-wrap').map(function (w, i) { return { wrap: w, card: w.querySelector('.fc'), i: i, side: i % 2 ? 1 : -1, top: 0, left: 0, h: 0, hidden: false }; });
  var pins = { skills: { el: $('#skills'), top: 0, h: 0 }, projects: { el: $('#projects'), top: 0, h: 0 } };
  var secs = $$('main > section').map(function (s) { return { el: s, id: s.id, top: 0, glow: s.dataset.glow }; });
  var tabsEl = $('#tabs'), tabLinks = $$('.tab', tabsEl), heroInner = $('#hero-inner'), wandDot = $('#wand i');
  var skillInfo = $('#skill-info'), docMax = 1, ringR = 500, cw = 360;

  function scrollToPin(p, frac) { window.scrollTo({ top: p.top + frac * (p.h - H) + 1, behavior: 'smooth' }); }

  function measure() {
    W = window.innerWidth; H = window.innerHeight;
    var sy = window.scrollY;
    fcs.forEach(function (o) { var r = o.wrap.getBoundingClientRect(); o.top = r.top + sy; o.left = r.left; o.h = r.height; });
    [pins.skills, pins.projects].forEach(function (p) { var r = p.el.getBoundingClientRect(); p.top = r.top + sy; p.h = r.height; });
    secs.forEach(function (s) { s.top = s.el.getBoundingClientRect().top + sy; });
    docMax = Math.max(1, document.documentElement.scrollHeight - H);

    var n = tiles.length, tw = isMobile() ? 104 : 148;
    ringR = Math.round(tw / 2 / Math.tan(Math.PI / n)) + 12;
    ring.style.setProperty('--tw', tw + 'px');
    tiles.forEach(function (t, i) { t.style.transform = 'rotateY(' + (i * 360 / n) + 'deg) translateZ(' + ringR + 'px)'; });
    cw = isMobile() ? Math.min(300, W * 0.78) : 360;
    cf.style.setProperty('--cw', cw + 'px');
  }

  var activeSkill = -1, activeProj = -1, activeSec = '';
  function updateSkills(p) {
    var n = tiles.length, a = 360 / n;
    ring.style.transform = 'translateZ(' + (-ringR) + 'px) rotateX(-6deg) rotateY(' + (-p * (n - 1) * a) + 'deg)';
    var idx = Math.round(p * (n - 1));
    if (idx !== activeSkill) {
      if (tiles[activeSkill]) tiles[activeSkill].classList.remove('on');
      tiles[idx].classList.add('on'); activeSkill = idx;
      $('#si-count').textContent = pad(idx + 1) + ' / ' + pad(n);
      $('#si-name').textContent = D.skills[idx].name;
      $('#si-desc').textContent = D.skills[idx].desc;
      skillInfo.classList.remove('swap'); void skillInfo.offsetWidth; skillInfo.classList.add('swap');
    }
  }
  function updateProjects(p) {
    var n = pcards.length, f = p * (n - 1), sp = cw * 0.86;
    pcards.forEach(function (c, i) {
      var o = i - f, a = Math.abs(o);
      var x = o * sp, z = -a * 170, ry = clamp(-o * 38, -62, 62), sc = 1 - Math.min(a, 3) * 0.05;
      c.style.transform = 'translate(-50%,-50%) translate3d(' + x + 'px,0,' + z + 'px) rotateY(' + ry + 'deg) scale(' + sc + ')';
      c.style.opacity = clamp(1.05 - a * 0.3, 0, 1);
      c.style.zIndex = 100 - Math.round(a * 10);
      c.style.pointerEvents = a > 2.6 ? 'none' : 'auto';
      c.classList.toggle('is-active', a < 0.5);
    });
    var idx = Math.round(f);
    if (idx !== activeProj) {
      activeProj = idx;
      $('#cf-info').textContent = pad(idx + 1) + ' / ' + pad(n) + '  —  ' + D.projects[idx].title.toUpperCase();
    }
  }

  var smooth = window.scrollY, vel = 0, last = 0, tabTilt = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    var t = now / 1000, dt = Math.min(0.05, last ? t - last : 0.016); last = t;
    var sy = window.scrollY, prev = smooth;
    smooth += (sy - smooth) * (1 - Math.exp(-dt * 9));
    vel = lerp(vel, smooth - prev, 0.25);
    var P = clamp(smooth / docMax, 0, 1);

    // floating "drum" cards
    var cx = W / 2, cyV = smooth + H / 2;
    for (var k = 0; k < fcs.length; k++) {
      var o = fcs[k], vTop = o.top - sy, vBot = vTop + o.h;
      if (vBot < -H * 0.7 || vTop > H * 1.7) { if (!o.hidden) { o.card.style.opacity = 0; o.hidden = true; } continue; }
      o.hidden = false;
      if (reduce) { o.card.style.opacity = 1; o.card.style.transform = 'none'; continue; }
      var d = ((o.top + o.h / 2) - cyV) / H, ad = Math.abs(d);
      o.wrap.style.perspective = '1100px';
      o.wrap.style.perspectiveOrigin = (cx - o.left) + 'px ' + (cyV - o.top) + 'px';
      var rx = clamp(-d * 40, -60, 60), tz = -Math.min(ad, 1.6) * 240;
      var ry = Math.sin(t * 0.6 + o.i) * 2.2 + o.side * clamp(d, -1, 1) * 14;
      var ty = Math.sin(t * 0.9 + o.i * 1.7) * 7, sc = 1 - Math.min(ad, 1.2) * 0.07;
      o.card.style.transform = 'translate3d(0,' + ty + 'px,' + tz + 'px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(' + sc + ')';
      o.card.style.opacity = clamp(1.3 - ad * 0.95, 0, 1);
    }

    // hero drifts back into the screen
    var hp = clamp(smooth / (H * 0.9), 0, 1);
    heroInner.style.transform = reduce ? 'none' : 'translate3d(0,' + (-hp * 40) + 'px,' + (-hp * 320) + 'px) rotateX(' + (hp * 14) + 'deg)';
    heroInner.style.opacity = clamp(1 - hp * 1.15, 0, 1);

    // pinned spell wheel + parchment coverflow
    updateSkills(clamp((smooth - pins.skills.top) / (pins.skills.h - H), 0, 1));
    updateProjects(clamp((smooth - pins.projects.top) / (pins.projects.h - H), 0, 1));

    // floating tabs
    tabTilt = lerp(tabTilt, clamp(vel * 0.35, -14, 14), 0.2);
    if (!reduce) {
      if (!isMobile()) tabsEl.style.transform = 'translateX(-50%) perspective(900px) rotateX(' + tabTilt + 'deg)';
      for (var j = 0; j < tabLinks.length; j++) {
        tabLinks[j].style.transform = 'translateY(' + (Math.sin(t * 1.3 + j * 0.9) * 3) + 'px)';
      }
    }

    // active section + glow
    var cur = secs[0];
    secs.forEach(function (s) { if (s.top <= sy + H * 0.35) cur = s; });
    if (cur.id !== activeSec) {
      var first = activeSec === '';
      activeSec = cur.id;
      tabLinks.forEach(function (a) { a.classList.toggle('active', a.dataset.sec === cur.id); });
      document.body.style.setProperty('--glow', cur.glow);
      if (!first) Magic.burst(W / 2, H * 0.5, 70);
    }
    wandDot.style.top = (P * 100) + '%';

    if (scene) scene.update(t, dt, P, vel);
  }

  /* ------------------------------------------------------------------ *
   * 4. THE MAGIC SCENE (three.js r128)
   * ------------------------------------------------------------------ */
  var scene = null;

  function createScene() {
    if (!window.THREE) { document.body.classList.add('no-webgl'); return null; }
    var canvas = $('#magic-canvas'), renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); }
    catch (err) { document.body.classList.add('no-webgl'); return null; }

    var PR = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
    renderer.setPixelRatio(PR);
    renderer.setSize(W, H, false);
    renderer.setClearColor(0x000000, 0);

    var sc = new THREE.Scene();
    sc.fog = new THREE.FogExp2(0x010504, 0.0105);
    var camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 500);

    var PATH_LEN = 290;
    var pathX = function (z) { return Math.sin(z * 0.043) * 9; };
    var pathY = function (z) { return Math.cos(z * 0.031) * 4.5; };

    var U = { uTime: { value: 0 }, uPR: { value: PR }, uBright: { value: 1 } };
    var VS = [
      'attribute float aSize; attribute vec3 aColor; attribute float aPhase;',
      'uniform float uTime; uniform float uPR; uniform float uBright;',
      'varying vec3 vColor;',
      'void main(){',
      '  float tw = 0.65 + 0.35 * sin(uTime * (0.8 + aPhase * 0.6) + aPhase * 40.0);',
      '  vColor = aColor * tw * uBright;',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  gl_PointSize = min(aSize * uPR * 190.0 / max(0.5, -mv.z), 34.0 * uPR);',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n');
    var FS = [
      'varying vec3 vColor;',
      'void main(){',
      '  float d = length(gl_PointCoord - 0.5);',
      '  float a = pow(smoothstep(0.5, 0.0, d), 2.0);',
      '  gl_FragColor = vec4(vColor * a, a);',
      '}'
    ].join('\n');
    var pointsMat = function () {
      return new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    };
    var makePoints = function (n, pos, col, size, ph) {
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
      g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
      g.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
      var p = new THREE.Points(g, pointsMat());
      p.frustumCulled = false;
      return p;
    };

    var vortices = [], runes = [];

    // ---- flying ball only (no candles / nebula / runes / stars)
    function radial(stops, size) {
      var c = document.createElement('canvas'); c.width = c.height = size || 128;
      var g = c.getContext('2d'), gr = g.createRadialGradient(c.width / 2, c.height / 2, 0, c.width / 2, c.height / 2, c.width / 2);
      stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
      g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); return new THREE.CanvasTexture(c);
    }
    var flameTex = radial([[0, 'rgba(235,255,248,1)'], [0.25, 'rgba(120,240,205,0.9)'], [0.6, 'rgba(40,190,150,0.25)'], [1, 'rgba(30,170,130,0)']]);
    var candles = [];

    // ---- sparks (wand bursts)
    var SN = 1100, sPos = new Float32Array(SN * 3), sCol = new Float32Array(SN * 3), sSize = new Float32Array(SN), sPh = new Float32Array(SN);
    var sVel = new Float32Array(SN * 3), sLife = new Float32Array(SN), sMax = new Float32Array(SN), sBase = new Float32Array(SN * 3), sBS = new Float32Array(SN), sCur = 0;
    var sparks = makePoints(SN, sPos, sCol, sSize, sPh);
    sc.add(sparks);
    var _v = new THREE.Vector3(), _d = new THREE.Vector3();
    function emit(center, count, speed, life, size, colors, shell) {
      for (var i = 0; i < count; i++) {
        var k = sCur; sCur = (sCur + 1) % SN;
        var th = Math.random() * 6.2832, ph = Math.acos(2 * Math.random() - 1);
        _d.set(Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph));
        var sp = shell ? speed : speed * (0.3 + Math.random() * 0.9);
        sPos[k * 3] = center.x; sPos[k * 3 + 1] = center.y; sPos[k * 3 + 2] = center.z;
        sVel[k * 3] = _d.x * sp; sVel[k * 3 + 1] = _d.y * sp; sVel[k * 3 + 2] = _d.z * sp;
        var c = colors[(Math.random() * colors.length) | 0];
        sBase[k * 3] = c[0]; sBase[k * 3 + 1] = c[1]; sBase[k * 3 + 2] = c[2];
        sMax[k] = sLife[k] = life * (0.6 + Math.random() * 0.6); sBS[k] = size * (0.6 + Math.random() * 0.8);
      }
    }
    var GOLD = [[0.35, 0.95, 0.75], [0.8, 1, 0.95], [0.25, 0.85, 0.65]], SILVER = [[0.6, 1, 0.9], [1, 1, 1], [0.5, 0.9, 0.8]];
    function aheadPoint(px, py, dist) {
      _v.set((px / W) * 2 - 1, -(py / H) * 2 + 1, 0.5).unproject(camera);
      _v.sub(camera.position).normalize().multiplyScalar(dist).add(camera.position);
      return _v.clone();
    }

    // ---- state
    var lum = 1, lumTarget = 1, lumTimer = 0, roll = 0, fov = 60, tgt = new THREE.Vector3(), prevSnitch = new THREE.Vector3(), tmpS = new THREE.Vector3();

    var api = {
      burst: function (px, py, n) { emit(aheadPoint(px, py, 13), n || 40, 7, 1.1, 1.3, GOLD, false); },
      lumos: function () { lumTarget = 2; lumTimer = 6; emit(aheadPoint(W / 2, H / 2, 10), 160, 9, 1.6, 1.4, GOLD, false); },
      nox: function () { lumTarget = 0.18; lumTimer = 8; },
      patronum: function () { emit(aheadPoint(W / 2, H * 0.5, 14), 420, 9, 2.6, 1.5, SILVER, true); emit(aheadPoint(W / 2, H * 0.5, 14), 160, 4, 3, 2, SILVER, false); lumTarget = 1.5; lumTimer = 4; },
      resize: function () {
        camera.aspect = W / H; camera.updateProjectionMatrix();
        PR = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
        renderer.setPixelRatio(PR); U.uPR.value = PR; renderer.setSize(W, H, false);
      },
      update: function (t, dt, P, vel) {
        U.uTime.value = t;
        if (lumTimer > 0) { lumTimer -= dt; if (lumTimer <= 0) lumTarget = 1; }
        lum = lerp(lum, lumTarget, 0.05);
        U.uBright.value = 0.35 + 0.65 * lum;

        // camera flight
        var z = -P * PATH_LEN;
        camera.position.set(pathX(z), pathY(z), z);
        var lz = z - 14; tgt.set(pathX(lz), pathY(lz), lz);
        camera.lookAt(tgt);
        var targetRoll = reduce ? 0 : Math.sin(P * Math.PI * 8) * 0.17 + clamp(vel * 0.008, -0.7, 0.7);
        roll = lerp(roll, targetRoll, 0.06);
        camera.rotateZ(roll);
        var tf = 60 + (reduce ? 0 : Math.min(Math.abs(vel) * 0.35, 14));
        fov = lerp(fov, tf, 0.08);
        if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }

        // vortices & runes
        vortices.forEach(function (v, i) { v.rotation.z += dt * (0.12 + i * 0.03) * (reduce ? 0.3 : 1); });
        runes.forEach(function (m) {
          m.rotation.z += dt * 0.25 * m.userData.dir;
          var dz = Math.abs(z - m.userData.z);
          m.material.opacity = clamp(1 - dz / 58, 0, 1) * clamp((dz - 1) / 5, 0, 1) * 0.6 * lum;
          m.visible = m.material.opacity > 0.01;
        });

       
    
        // sparks
        for (var s = 0; s < SN; s++) {
          if (sLife[s] > 0) {
            sLife[s] -= dt;
            var l = Math.max(0, sLife[s] / sMax[s]), dr = 1 - 1.1 * dt;
            sVel[s * 3] *= dr; sVel[s * 3 + 1] *= dr; sVel[s * 3 + 2] *= dr;
            sPos[s * 3] += sVel[s * 3] * dt; sPos[s * 3 + 1] += sVel[s * 3 + 1] * dt; sPos[s * 3 + 2] += sVel[s * 3 + 2] * dt;
            sCol[s * 3] = sBase[s * 3] * l; sCol[s * 3 + 1] = sBase[s * 3 + 1] * l; sCol[s * 3 + 2] = sBase[s * 3 + 2] * l;
            sSize[s] = sBS[s] * (0.4 + 0.6 * l);
          } else sSize[s] = 0;
        }
        var ga = sparks.geometry.attributes;
        ga.position.needsUpdate = ga.aColor.needsUpdate = ga.aSize.needsUpdate = true;

        renderer.render(sc, camera);
      }
    };
    return api;
  }

  // Safe wrapper so Magic.* works even if WebGL is unavailable
  var Magic = {
    burst: function (x, y, n) { if (scene) scene.burst(x, y, n); },
    lumos: function () { if (scene) scene.lumos(); },
    nox: function () { if (scene) scene.nox(); },
    patronum: function () { if (scene) scene.patronum(); }
  };
  window.Magic = Magic;

  try { scene = createScene(); } catch (err) { console.error('Scene failed:', err); scene = null; document.body.classList.add('no-webgl'); }

  // click = wand spark
  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest('input, textarea, .modal')) return;
    Magic.burst(e.clientX, e.clientY, 36);
  });

  /* ------------------------------------------------------------------ *
   * 5. BOOT
   * ------------------------------------------------------------------ */
  measure();
  window.addEventListener('resize', function () { measure(); if (scene) scene.resize(); });
  window.addEventListener('load', function () { measure(); setTimeout(function () { $('#loader').classList.add('done'); }, 700); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); }).observe(document.body);
  setTimeout(function () { $('#loader').classList.add('done'); }, 3500); // never trap the visitor behind the loader
  requestAnimationFrame(frame);
})();
