/* Portfolio engine. All content comes from data.js. No libraries. */
(function () {
  'use strict';
  var D = PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ext = function (a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };

  /* ---------- hero ---------- */
  $('#hero-kicker').textContent = D.kicker;
  $('#hero-sub').innerHTML = D.intro;
  $('#resume-link').href = D.resume;
  $('#hero-title').setAttribute('aria-label', D.name);
  D.name.split(' ').forEach(function (w, i) {
    $('#hero-title').appendChild(el('span', 'word', '<span aria-hidden="true" style="animation-delay:' + (i * 0.14) + 's">' + esc(w) + '</span>'));
  });

  (function typeRoles() {
    var out = $('#role-text'), r = 0, c = 0, del = false;
    if (reduce) { out.textContent = D.roles[0]; return; }
    (function tick() {
      var w = D.roles[r]; c += del ? -1 : 1; out.textContent = w.slice(0, c);
      var wait = del ? 28 : 60;
      if (!del && c === w.length) { del = true; wait = 1600; }
      else if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; wait = 300; }
      setTimeout(tick, wait);
    })();
  })();

  (function deploy() {
    var lines = [
      ['cmd', '$ git push origin main'],
      ['', '==> Cloning portfolio…'],
      ['', '==> Loading ' + D.skills.length + ' skills'],
      ['hi', '    ' + D.skills.slice(0, 4).map(function (s) { return s.name; }).join(' · ')],
      ['', '==> Mounting ' + D.experience.length + ' internships'],
      ['', '==> Building ' + D.projects.length + ' featured projects']
    ].concat(D.projects.slice(0, 3).map(function (p) { return ['ok', '    ✓ ' + p.title]; }))
      .concat([['', '==> Running health checks'], ['ok', '==> Your service is live 🎉']]);
    var log = $('#deploy-log'), meter = $('#dep-meter'), state = $('#dep-state'), i = 0;
    function step() {
      if (i === 0) { log.innerHTML = ''; state.textContent = 'Building'; state.className = ''; }
      log.appendChild(el('div', lines[i][0], esc(lines[i][1])));
      meter.style.width = (++i / lines.length * 100) + '%';
      if (i === lines.length) { state.textContent = 'Live'; state.className = 'done'; if (reduce) return; i = 0; return setTimeout(step, 5000); }
      setTimeout(step, reduce ? 0 : 520);
    }
    step();
  })();

  /* pixel field: squares light up on the grid and trail the pointer */
  (function pixels() {
    var cv = $('#pixels'), g = cv.getContext('2d'), hero = $('#hero'), S = 48, cells = [], w, h, visible = true, last = 0;
    if (reduce || !g) return;
    function size() { var d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); }
    function add(x, y, a) { cells.push({ x: Math.floor(x / S) * S, y: Math.floor(y / S) * S, a: a, l: 1 }); }
    hero.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, c = cells[cells.length - 1];
      if (!c || c.x !== Math.floor(x / S) * S || c.y !== Math.floor(y / S) * S) add(x, y, 0.32);
    });
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(hero);
    addEventListener('resize', size); new ResizeObserver(size).observe(hero); size();
    (function draw(now) {
      requestAnimationFrame(draw);
      if (!visible) return;
      if (now - last > 160) { last = now; add(w * (0.35 + Math.random() * 0.65), Math.random() * h * 0.8, 0.26); }
      g.clearRect(0, 0, w, h);
      cells = cells.filter(function (c) {
        c.l -= 0.012; if (c.l <= 0) return false;
        g.fillStyle = 'rgba(229,229,229,' + (c.a * Math.sin(c.l * Math.PI)).toFixed(3) + ')';
        g.fillRect(c.x + 1, c.y + 1, S - 1, S - 1); return true;
      });
    })(0);
  })();

  D.stats.forEach(function (s) {
    var d = el('div', 'stat', '<b data-v="' + s.v + '" data-s="' + esc(s.s) + '">0</b><span>' + esc(s.l) + '</span>');
    $('#stats').appendChild(d);
  });

  /* ---------- marquee + skills ---------- */
  var names = D.skills.map(function (s) { return '<span>' + esc(s.name) + '</span>'; }).join('');
  $('#marquee').innerHTML = names + names;

  [['Git & CI', 'push'], ['Docker', 'build'], ['AWS Cloud', 'deploy'], ['EventBridge', 'events'], ['PostgreSQL', 'store']].forEach(function (n, i, all) {
    var node = el('div', 'node', esc(n[0]) + '<small>' + n[1] + '</small>'); node.style.setProperty('--i', i);
    $('#pipeline').appendChild(node);
    if (i < all.length - 1) $('#pipeline').appendChild(el('div', 'wire'));
  });

  D.skills.forEach(function (s, i) {
    var c = el('article', 'skill glow reveal', '<code>' + esc(s.label) + '</code><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p><small class="skill-hint">Click to view related GitHub projects ↗</small>');
    c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0');
    c.setAttribute('aria-label', 'View GitHub projects related to ' + s.name);
    c.style.setProperty('--d', (i % 5) * 0.06 + 's');
    function showSkillProjects() {
      var n = s.name.toLowerCase();
      var related = D.projects.filter(function (p) {
        var hay = (p.title + ' ' + p.tag + ' ' + p.summary + ' ' + p.arch).toLowerCase();
        var keys = {
          'python': ['python'], 'ai / llms': ['python'], 'pandas': ['python'], 'scikit-learn': ['python'],
          'power bi': ['retailsync'], 'sql': ['retailsync'], 'postgresql': ['retailsync'],
          'mongodb': ['retailsync'], 'aws cloud': ['eventbridge'], 'ec2 / iam': ['eventbridge'],
          'eventbridge': ['eventbridge'], 'docker': ['log guard', 'retailsync'],
          'azure': ['eventbridge'], 'linux': ['log guard'], 'git & ci': ['log guard', 'retailsync'],
          'flask / api': ['log guard'], 'java': ['retailsync'], 'javascript': ['retailsync'],
          'android studio': ['retailsync']
        };
        var wanted = keys[n] || [];
        return wanted.some(function (k) { return hay.indexOf(k) !== -1; });
      });
      if (!related.length) related = D.projects;
      $('#pm-title').textContent = 'Projects related to ' + s.name;
      $('#pm-tag').textContent = 'GITHUB PROJECTS';
      $('#pm-desc').innerHTML = related.map(function (p, idx) {
        return '<div style="padding:12px 0;border-bottom:1px solid var(--line)"><strong>' +
          (idx + 1) + '. ' + esc(p.title) + '</strong><p style="margin:6px 0;color:var(--muted)">' +
          esc(p.summary) + '</p><a href="' + esc(p.repo) +
          '" target="_blank" rel="noopener noreferrer">View GitHub repository ↗</a></div>';
      }).join('');
      $('.arch').hidden = true; $('#pm-link').hidden = true;
      openModal('#project-modal');
    }
    c.addEventListener('click', showSkillProjects);
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showSkillProjects(); } });
    $('#skill-grid').appendChild(c);
  });

  /* ---------- experience ---------- */
  D.experience.forEach(function (e) {
    $('#timeline').appendChild(el('article', 'job glow reveal',
      '<div class="meta">' + esc(e.meta) + '</div><div class="who">' + esc(e.role) + '</div><h3>' + esc(e.title) + '</h3><ul>' +
      e.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>'));
  });

  /* ---------- projects ---------- */
  var box = function (x, y, label) { return '<rect class="s" x="' + x + '" y="' + y + '" width="84" height="34"/><text x="' + (x + 42) + '" y="' + (y + 21) + '">' + label + '</text>'; };
  var wire = function (d) { return '<path class="dash" d="' + d + '"/>'; };
  var many = function (n, fn) { var s = ''; for (var i = 0; i < n; i++) s += fn(i); return s; };
  var VIZ = {
    'FleetMonitor': wire('M118 75H160V42H250M160 75V108H250') + box(34, 58, 'vehicles') + box(250, 25, 'Postgres') + box(250, 91, 'MongoDB'),
    'RetailSync': many(14, function (i) { return '<rect class="f grow" style="--d:' + (-i * 0.23) + 's" x="' + (60 + i * 21) + '" y="' + (40 + (i * 37) % 40) + '" width="12" height="' + (90 - (i * 37) % 40) + '"/>'; }),
    'EventBridge Archive & Replay': wire('M104 75H158M242 75H296M200 58C200 10 62 10 62 58') + box(20, 58, 'event bus') + box(158, 58, 'archive') + box(296, 58, 'Lambda'),
    'Binance Guard Agent': '<circle class="dash spin" cx="200" cy="75" r="52"/><path class="s" d="M200 42l28 11v22c0 18-12 28-28 34-16-6-28-16-28-34V53z"/><path class="dash" d="M188 75l9 9 17-19"/>',
    'B2B Marketplace Crawler': many(24, function (i) { return '<rect class="f fade" style="--d:' + (i * 0.1) + 's" x="' + (68 + (i % 8) * 34) + '" y="' + (30 + Math.floor(i / 8) * 34) + '" width="26" height="22"/>'; }),
    'Python AI Assistant': many(25, function (i) { var ht = 20 + 70 * Math.abs(Math.sin(i * 0.7)); return '<rect class="f grow" style="--d:' + (-i * 0.13) + 's;transform-origin:center" x="' + (52 + i * 12) + '" y="' + (75 - ht / 2) + '" width="5" height="' + ht + '"/>'; })
  };
  D.projects.forEach(function (p, i) {
    var link = p.repo ? '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' : '<span>In progress</span>';
    var viz = VIZ[p.title] || wire('M118 75H282') + box(34, 58, 'input') + box(282, 58, 'output');
    var c = el('article', 'project glow reveal',
      '<div class="viz" aria-hidden="true"><svg viewBox="0 0 400 150">' + viz + '</svg></div><div class="info"><span class="tag">' + esc(p.tag) + '</span><h3>' + esc(p.title) +
      '</h3><p>' + esc(p.summary) + '</p><div class="row"><button type="button">Read more →</button>' + link + '</div></div>');
    c.style.setProperty('--d', (i % 3) * 0.08 + 's');
    c.addEventListener('click', function (e) { if (!e.target.closest('a')) openProject(i); });
    $('#bento').appendChild(c);
  });

  /* ---------- certificates (list is doubled for a seamless loop) ---------- */
  [0, 1].forEach(function (copy) {
    D.certificates.forEach(function (src, i) {
      var b = el('button', 'cert'); b.type = 'button';
      var im = el('img'); im.src = src; im.alt = 'Certificate ' + (i + 1); b.appendChild(im);
      if (copy) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); }
      b.addEventListener('click', function () { $('#cert-modal-img').src = src; openModal('#cert-modal'); });
      $('#certs').appendChild(b);
    });
  });

  /* ---------- contact + footer ---------- */
  var C = D.contact;
  $('#contact-blurb').textContent = C.blurb;
  $('#contact-form').action = 'mailto:' + C.email;
  function link(parent, href, label, external) { var a = el('a', '', esc(label)); a.href = href; if (external) ext(a); $(parent).appendChild(a); }
  link('#pills', 'mailto:' + C.email, C.email);
  link('#pills', 'tel:' + C.phone.replace(/\s/g, ''), C.phone);
  C.links.forEach(function (l) { link('#pills', l.url, l.label || l.name, true); });
  C.links.filter(function (l) { return l.name !== 'Discord'; }).forEach(function (l) { link('#foot-links', l.url, l.name, true); });
  link('#foot-links', 'https://www.codechef.com/users/pk0816', 'CodeChef', true);
  link('#foot-links', 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage--homepage-frontend', 'Indeed', true);

  /* ---------- modals + shell ---------- */
  function openModal(s) { $(s).classList.add('open'); document.body.style.overflow = 'hidden'; var x = $(s + ' .x'); if (x) x.focus(); }
  function closeModals() { $$('.modal.open').forEach(function (m) { m.classList.remove('open'); }); document.body.style.overflow = ''; }
  $$('.modal').forEach(function (m) { m.addEventListener('click', function (e) { if (e.target === m) closeModals(); }); });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeModals); });
  function openProject(i) {
    var p = D.projects[i];
    $('#pm-title').textContent = p.title; $('#pm-tag').textContent = p.tag;
    $('#pm-desc').textContent = p.summary; $('#pm-arch').textContent = p.arch;
    $('.arch').hidden = false;
    var a = $('#pm-link'); a.hidden = !p.repo; if (p.repo) a.href = p.repo;
    openModal('#project-modal');
  }

  var log = $('#term-log'), input = $('#term-input');
  function say(t, cls) { var d = el('div', cls); d.textContent = t; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  say('Type "help" to see the commands.', 'ok');
  var CMDS = {
    help: function () { return 'whoami, skills, projects, experience, contact, open <section>, clear'; },
    whoami: function () { return D.name + ' — ' + D.roles.join(' | '); },
    skills: function () { return D.skills.map(function (s) { return s.name; }).join(', '); },
    projects: function () { return D.projects.map(function (p) { return p.title; }).join(', '); },
    experience: function () { return D.experience.map(function (e) { return e.role + ' (' + e.meta + ')'; }).join(' | '); },
    contact: function () { return C.email + ' | ' + C.phone + ' | ' + C.links[0].url; }
  };
  var SECTIONS = { home: '#hero', skills: '#skills', journey: '#journey', experience: '#journey', projects: '#projects', certificates: '#certificates', credentials: '#certificates', contact: '#contact' };
  input.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var raw = input.value.trim().toLowerCase(); input.value = '';
    if (!raw) return;
    say('$ ' + raw, 'cmd');
    var p = raw.split(/\s+/);
    if (p[0] === 'clear') log.innerHTML = '';
    else if (p[0] === 'open' && SECTIONS[p[1]]) { closeModals(); $(SECTIONS[p[1]]).scrollIntoView(); }
    else if (CMDS.hasOwnProperty(p[0])) say(CMDS[p[0]](), 'ok');
    else say('Command not found. Type "help".');
  });
  function openShell() { openModal('#cast-modal'); input.focus(); }
  $('#cast-btn').addEventListener('click', openShell);
  addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openShell(); }
    if (e.key === 'Escape') closeModals();
  });

  /* ---------- motion: reveals, counters, spotlight, scroll ---------- */
  function count(b) {
    var v = +b.dataset.v, suf = b.dataset.s, start = null;
    if (reduce) { b.textContent = v + suf; return; }
    requestAnimationFrame(function f(t) {
      start = start || t; var k = Math.min(1, (t - start) / 1400);
      b.textContent = Math.round(v * (1 - Math.pow(1 - k, 3))) + suf;
      if (k < 1) requestAnimationFrame(f);
    });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target; io.unobserve(t);
      if (t.id === 'stats') $$('b', t).forEach(count);
      else {
        t.classList.add('in');
        /* drop the reveal delay afterwards so hover stays instant */
        setTimeout(function () { t.style.setProperty('--d', '0s'); }, 1200);
      }
    });
  }, { threshold: 0.15 });
  $$('.reveal, #stats').forEach(function (n) { io.observe(n); });

  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.glow');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  });

  var nav = $('#nav'), tabs = $$('#tabs a'), lastY = 0;
  function onScroll() {
    var y = scrollY, H = innerHeight;
    $('#progress').style.transform = 'scaleX(' + Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - H)) + ')';
    nav.classList.toggle('solid', y > 20);
    nav.classList.toggle('hide', y > lastY && y > H && innerWidth > 920);
    lastY = y;
    var r = $('#timeline').getBoundingClientRect();
    $('#rail-fill').style.transform = 'scaleY(' + Math.max(0, Math.min(1, (H * 0.65 - r.top) / r.height)) + ')';
    var cur = '';
    $$('main > section').forEach(function (s) { if (s.getBoundingClientRect().top < H * 0.4) cur = s.id; });
    tabs.forEach(function (a) { a.classList.toggle('active', a.hash === '#' + cur); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
