(function(){
  "use strict";
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ICONS (inline SVG, no external icon font) ---------- */
  var P = {
    'arrow-left':'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    'arrow-right':'<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right':'<path d="M7 17 17 7M8 7h9v9"/>',
    'download':'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    'phone':'<path d="M21 16.5v3a2 2 0 0 1-2.2 2A18.6 18.6 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.7a2 2 0 0 1-.5 2.1L8.4 10.8a15 15 0 0 0 4.8 4.8l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    'whatsapp':'<path d="M3.5 20.5l1.2-4.1A8.6 8.6 0 1 1 8 19.5z"/><path d="M9 8.6c.1 3.4 2.9 6.2 6.3 6.3l1.1-1.5-2.1-1.1-1 .9a5 5 0 0 1-2.6-2.6l.9-1-1.1-2.1z"/>',
    'home':'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'grid':'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    'briefcase':'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    'pen':'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    'layers':'<path d="m12 2.5 9.5 5-9.5 5-9.5-5z"/><path d="m2.5 16.5 9.5 5 9.5-5M2.5 12l9.5 5 9.5-5"/>',
    'sparkles':'<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    'check':'<path d="M20 6 9 17l-5-5"/>',
    'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    'file':'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    'lifebuoy':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="m5.7 5.7 3.7 3.7M14.6 14.6l3.7 3.7M18.3 5.7l-3.7 3.7M9.4 14.6l-3.7 3.7"/>',
    'wifi-off':'<path d="M3 3l18 18M5 12.6a10 10 0 0 1 5-2.6M19 12.6a10 10 0 0 0-3.2-2.1M1.8 9a15 15 0 0 1 4.6-2.9M22.2 9A15 15 0 0 0 11 5.1M8.5 16.1a5 5 0 0 1 7 0M12 20h.01"/>',
    'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    'users':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.6a6.5 6.5 0 0 1 3.5 5.4"/>',
    'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    'chart':'<path d="M3 3v18h18"/><path d="M7.5 16v-3M12 16V9M16.5 16v-5M21 6l-4.5 3"/>',
    'flow':'<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v4a2 2 0 0 0 2 2H14"/>',
    'card':'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    'shield':'<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    'globe':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    'pin':'<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    'award':'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    'cap':'<path d="M2 9.5 12 4.5l10 5-10 5z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9.5V15"/>',
    'external':'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    'x':'<path d="M6 6l12 12M18 6 6 18"/>',
    'message':'<path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3.5 21l1.4-4.8A8.5 8.5 0 1 1 21 12z"/>',
    'zap':'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    'list':'<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
    'cycle':'<path d="M20 11a8 8 0 0 0-14.7-4.4L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.7 4.4L21 15"/><path d="M21 20v-5h-5"/>',
    'check-square':'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
    'database':'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    'compass':'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    'alert':'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
    'box':'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    'cpu':'<rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9.5 2v3M14.5 2v3M9.5 19v3M14.5 19v3M2 9.5h3M2 14.5h3M19 9.5h3M19 14.5h3"/>',
    'calendar':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    'layout':'<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M9 21V9"/>',
    'bot':'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13v1M15 13v1M9.5 17h5"/><circle cx="12" cy="3.5" r="1"/>',
    'search':'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    'clipboard':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    'trend':'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'pause':'<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    'play':'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>'
  };
  var GH = '<svg class="ico" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
  function icon(name){
    if(name==='github') return GH;
    if(name==='linkedin') return '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>';
    var p = P[name]; if(!p) return '';
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
  }
  function paintIcons(root){
    (root||document).querySelectorAll('i[data-i]').forEach(function(el){
      if(el.firstChild) return;
      el.innerHTML = icon(el.getAttribute('data-i'));
      el.setAttribute('aria-hidden','true');
    });
  }
  paintIcons();
  window.paintIcons = paintIcons;

  /* ---------- YEARS OF EXPERIENCE (auto) ---------- */
  function calcExp(){
    var start = new Date(2023, 2, 1); // 1 March 2023
    var y = (Date.now() - start.getTime()) / (365.25*24*3600*1000);
    return Math.max(1, Math.floor(y)) + '+';
  }
  var exp = calcExp();
  document.querySelectorAll('[data-years]').forEach(function(el){ el.textContent = exp; });
  document.querySelectorAll('[data-year-now]').forEach(function(el){ el.textContent = new Date().getFullYear(); });

  /* ---------- HEADER ---------- */
  var hdr = document.querySelector('.hdr');
  function onScroll(){ if(hdr) hdr.classList.toggle('scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* ---------- PROJECT FILTER ---------- */
  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function(btn){
    btn.addEventListener('click', function(){
      var f = btn.getAttribute('data-filter');
      filters.forEach(function(b){ b.setAttribute('aria-pressed', b===btn ? 'true' : 'false'); });
      document.querySelectorAll('[data-group]').forEach(function(card){
        card.hidden = !(f==='all' || card.getAttribute('data-group')===f);
      });
    });
  });


  /* ---------- LIVE PROJECT COUNTS ---------- */
  (function(){
    var cards = document.querySelectorAll('[data-group]');
    if(!cards.length) return;
    document.querySelectorAll('[data-project-count]').forEach(function(el){
      var off = parseInt(el.getAttribute('data-project-count'), 10) || 0;
      el.textContent = Math.max(0, cards.length + off) + (el.hasAttribute('data-plain') ? '' : '+');
    });
    filters.forEach(function(btn){
      var f = btn.getAttribute('data-filter'), n = 0, span = btn.querySelector('span');
      cards.forEach(function(c){ if(f==='all' || c.getAttribute('data-group')===f) n++; });
      if(span) span.textContent = n;
    });
  })();

  /* ---------- EMPLOYER SEALS ---------- */
  var sealN = 0;
  function ym(v){ if(v === 'now'){ var d = new Date(); return d.getFullYear()*12 + d.getMonth(); } var a = v.split('-'); return (+a[0])*12 + (+a[1]-1); }
  function buildSeals(root){
    var start = ym(document.documentElement.getAttribute('data-career-start') || '2023-03'), now = ym('now'), total = Math.max(1, now - start);
    (root || document).querySelectorAll('.seal--tenure:not([data-built])').forEach(function(el){
      var gid = 'sealg' + (++sealN), from = ym(el.getAttribute('data-from')), to = ym(el.getAttribute('data-to') || 'now');
      var pct = 100; // full ring: a complete border in the company's colours, not a share of career
      el.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="' + gid +
        '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--sa)"/><stop offset="1" style="stop-color:var(--sb)"/></linearGradient></defs>' +
        '<circle class="trk" cx="50" cy="50" r="45"/><circle class="arc" cx="50" cy="50" r="45" pathLength="100" stroke="url(#' + gid + ')"/></svg>');
      el.setAttribute('data-built', '');
      el._pct = pct;
      if(RM || !('IntersectionObserver' in window)) el.style.setProperty('--p', pct);
      else sealIO.observe(el);
    });
  }
  var sealIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ var el = e.target; setTimeout(function(){ el.style.setProperty('--p', el._pct); }, 250); sealIO.unobserve(el); } });
  }, {threshold:.5}) : null;
  window.buildSeals = buildSeals;
  buildSeals();

  /* ---------- SCENES ----------
     Every scene ships in its final state. It is rewound before it is seen and plays once. */
  var watch = !RM && 'IntersectionObserver' in window;
  function whenSeen(el, share, fn){
    new IntersectionObserver(function(es, o){ if(es[0].isIntersecting){ o.disconnect(); fn(); } }, {threshold:share}).observe(el);
  }
  if(watch) document.querySelectorAll('.scene').forEach(function(s){
    s.classList.add('wait');
    whenSeen(s, .4, function(){ setTimeout(function(){ s.classList.remove('wait'); }, 150); });
  });

  /* the 34 stories are dealt from one pile into their sprints */
  var board = document.querySelector('.sprints');
  if(board && watch && board.animate){
    var stories = [].slice.call(board.querySelectorAll('.us'));
    stories.forEach(function(s){ s.style.opacity = 0; });
    whenSeen(board, .4, function(){
      var b = board.getBoundingClientRect();
      stories.forEach(function(s, i){
        var r = s.getBoundingClientRect(), dx = b.left + b.width/2 - r.left - r.width/2, dy = b.bottom - r.top - r.height/2;
        s.style.opacity = '';
        s.animate([{transform:'translate(' + dx + 'px,' + dy + 'px) rotate(' + ((i*37)%30 - 15) + 'deg)', opacity:0}, {opacity:1, offset:.25}, {transform:'none', opacity:1}],
          {duration:620, delay:i*42, easing:'cubic-bezier(.2,.7,.2,1)', fill:'backwards'});
      });
    });
  }

  /* the brief: the marks are drawn in once; the buttons switch between the two versions */
  var brief = document.querySelector('.brief');
  if(brief){
    var views = brief.querySelectorAll('[data-set]');
    var show = function(v, play){
      brief.classList.toggle('play', !!play);
      brief.setAttribute('data-view', v);
      views.forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-set') === v ? 'true' : 'false'); });
    };
    var touched = false;
    views.forEach(function(b){ b.addEventListener('click', function(){ touched = true; show(b.getAttribute('data-set'), b.getAttribute('data-set') === 'specified' && !RM); }); });
    if(watch){
      show('asked');
      whenSeen(brief.querySelector('.brief-text'), .5, function(){ setTimeout(function(){ if(!touched) show('specified', true); }, 900); });
    }
  }

  /* ---------- DETAIL PAGES ----------
     Requirements are <details> that share one name, so only one is open. On wide screens one always stays open. */
  var picker = document.querySelector('.picker');
  if(picker) picker.addEventListener('click', function(e){
    var s = e.target.closest('summary');
    if(s && s.parentNode.open && window.matchMedia('(min-width:861px)').matches) e.preventDefault();
  });
  var chapLinks = document.querySelectorAll('.chaps nav a');
  if(chapLinks.length){
    var chaps = [].slice.call(document.querySelectorAll('.chap'));
    var mark = function(){
      var line = window.innerHeight * .4, cur = 0;
      chaps.forEach(function(c, i){ if(c.getBoundingClientRect().top < line) cur = i; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = chaps.length - 1;
      chapLinks.forEach(function(a, i){ a.classList.toggle('on', i === cur); });
    };
    window.addEventListener('scroll', mark, {passive:true}); mark();
  }

  /* ---------- SKILL INDEX: a link opens its skill ---------- */
  function openSkill(){
    var h = location.hash.slice(1), el = h && document.getElementById(h);
    if(el && el.tagName === 'DETAILS'){ el.open = true; el.scrollIntoView({block:'start'}); }
  }
  window.addEventListener('hashchange', openSkill); openSkill();
  document.querySelectorAll('.sk-index a').forEach(function(a){
    a.addEventListener('click', function(){ if(a.getAttribute('href') === location.hash) setTimeout(openSkill, 0); });
  });

  /* ---------- CAREER CHART (keeps the current job's bar up to date) ---------- */
  document.querySelectorAll('.career').forEach(function(el){
    var a = ym('2023-03'), t = Math.max(1, ym('now') - a + 1), cur = el.querySelector('.job.now');
    el.style.setProperty('--t', t);
    if(cur) cur.style.setProperty('--n', t - (ym('2026-03') - a));
  });

  /* ---------- ASK AI ---------- */
  window.openAIBrief = function(){
      var p = "You are a recruiter's assistant. Give a sharp candidate brief on Manmathnath Mahanta, a Business Analyst / Product Owner (" + exp + " years, Kolkata, India) targeting MNC and product roles.\n\nFacts:\n- Bridges business and engineering: requirement gathering, customer discovery, PRD/BRD/FRD/SRS, user stories, UML, process mapping, UAT, Agile/Scrum, Product Owner.\n- Currently sole BA across multiple concurrent product builds at Tech Exactly, working directly with clients across multiple industries.\n- Uses AI-assisted tools to accelerate documentation, validation and productivity.\n- Client products: an AI mental-health support app (healthcare, crisis-safety design), a passive, privacy-first public-safety app, a multi-tenant industrial waste-management SaaS platform, an event communication app for a motorsport events group, with role-based access.\n- Self-initiated product concept: Conversation-to-Commerce, an AI that detects food-ordering intent in a social comment and completes the order in a private DM, with a product case study and a clickable prototype.\n- Flagship at Sai Paramount IT Solutions: a BBPS-integrated bill payment app with 24 bill payment categories (electricity, mobile, DTH, FASTag, LPG, insurance, loan repayments, rent) with full RBI/BBPS compliance, plus a RuPay prepaid card he took through to go-live (KYC, card issuance, loading money, limits, block/unblock). Also defined a real-time credit-card rent payment feature over IMPS.\n- At Tech Exactly: specified the AI mental-health app's four-tier subscription model (Guest, Free, Basic, Premium) with RevenueCat billing.\n- Analysis: wrote 34 user stories across 10 modules for a banking loan origination lifecycle; a 26.54% churn rate and identified retention drivers (analytics project).\n- Analytics: SQL (joins, CTEs, window functions), Power BI, Advanced Excel, KPI design.\n- Payments & compliance: RuPay prepaid card, BBPS, IMPS, RBI/BBPS compliance, API validation, payment gateway requirements.\n- Tools: JIRA, Confluence, Figma, MS Office Suite, Google Workspace.\n- Education: MBA - Business Analysis, Lovely Professional University (Online), Mar 2026-Present; B.Sc., North Odisha University, 2022.\n- Certifications: Business Analysis (Microsoft), Data Analytics Professional Certificate (Google), Power BI Data Analytics 2.0 (CodeBasics), SQL Beginner to Advanced (CodeBasics), Agile Requirements (LinkedIn Learning), Excel Beginner to Advanced (CodeBasics).\n- Experience: Tech Exactly (Mar 2026-Present), Sai Paramount IT Solutions (Jul 2024-Mar 2026), GEEMSCO (Mar 2023-Jul 2024).\n\nWrite: Why he stands out (3-4 bullets), What he brings (3-4 bullets), Proof of work (4-5 bullets), Bottom line (1 sentence). Every bullet has a specific fact. Under 200 words.";
      window.open('https://chatgpt.com/?q=' + encodeURIComponent(p), '_blank', 'noopener');
  };
  // "Ask AI" buttons open the on-page assistant when it exists, otherwise go straight to ChatGPT
  document.querySelectorAll('[data-askai]').forEach(function(btn){
    btn.addEventListener('click', function(){
      if(window.MBot) window.MBot.open(btn); else window.openAIBrief();
    });
  });
})();
