/* Home page only: the hero dots and the project stage. No libraries. */
(function(){
  "use strict";
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEEN = 'IntersectionObserver' in window;
  var icon = function(name){ return '<i data-i="' + name + '"></i>'; };

  /* ---------- HERO DOTS ----------
     Loose dots drift, then a sweep from left to right puts each one in its place: an unclear need becoming a product.
     Once in place they move together like one calm surface. The cursor scatters nearby dots and they return. */
  (function(){
    var cv = document.querySelector('.hero-dots');
    if(!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, dots = [], t0 = 0, last = 0, raf = 0, visible = true;
    var mouse = {x:-999, y:-999};
    var DRIFT = 1100, SWEEP = 2300;
    var INK = ['rgba(232,236,244,.15)', 'rgba(232,236,244,.55)', 'rgba(104,143,250,.95)', '#FF8A2B'];

    function build(settled){
      var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var gap = W < 700 ? 27 : 32, ox = (W % gap) / 2, oy = (H % gap) / 2, n = 0;
      var nums = document.querySelector('.ledger').getBoundingClientRect().top - r.top;
      dots = [];
      for(var y = oy; y <= H; y += gap) for(var x = ox; x <= W; x += gap){
        n++;
        var right = x > W * (W < 700 ? .72 : .6) && y > 76 && y < nums, k = (n * 7919) % 101;
        dots.push({ tx:x, ty:y, x: settled ? x : x + (Math.random() - .5) * 560, y: settled ? y : y + (Math.random() - .5) * 560,
          vx:(Math.random() - .5) * 2.4, vy:(Math.random() - .5) * 2.4,
          at: DRIFT + (x / W) * SWEEP + Math.random() * 500,
          c: !right ? 0 : k < 4 ? 3 : k < 24 ? 2 : 1 }); // orange and bright dots stay clear of the text
      }
    }
    function draw(){
      ctx.clearRect(0, 0, W, H);
      for(var c = 0; c < 4; c++){
        ctx.fillStyle = INK[c]; ctx.beginPath();
        for(var i = 0; i < dots.length; i++){
          var d = dots[i]; if(d.c !== c) continue;
          var r = 1.2 + (d.s || 0) + (c === 3 ? .8 : 0);
          ctx.moveTo(d.x + r, d.y); ctx.arc(d.x, d.y, r, 0, 6.2832);
        }
        ctx.fill();
      }
    }
    function frame(now){
      raf = 0;
      if(!t0) t0 = now;
      var t = now - t0, dt = Math.min(2, (now - last) / 16.7 || 1);
      last = now;
      for(var i = 0; i < dots.length; i++){
        var d = dots[i];
        if(t < d.at){ d.vx += (Math.random() - .5) * .12; d.vy += (Math.random() - .5) * .12; }
        else {
          var a = Math.sin(d.tx * .0105 + d.ty * .006 - t * .00085), b = Math.sin(d.tx * .004 - d.ty * .013 + t * .0006), up = Math.min(1, (t - d.at) / 1800);
          d.s = (a + b + 2) * .42 * up;
          d.vx += (d.tx + b * 5 * up - d.x) * .02 * dt; d.vy += (d.ty + a * 9 * up - d.y) * .02 * dt; d.vx *= .86; d.vy *= .86;
        }
        var mx = d.x - mouse.x, my = d.y - mouse.y, m2 = mx*mx + my*my;
        if(m2 < 14400 && m2 > 1){ var m = Math.sqrt(m2), f = (1 - m / 120) * 1.5 * dt; d.vx += mx / m * f; d.vy += my / m * f; }
        d.x += d.vx * dt; d.y += d.vy * dt;
      }
      draw();
      go(); // stops by itself when the hero is off screen or the tab is hidden
    }
    function go(){ if(!raf && visible && !document.hidden && !RM) raf = requestAnimationFrame(frame); }

    build(RM); draw();
    if(!RM){
      go();
      document.querySelector('.hero').addEventListener('pointermove', function(e){
        if(e.pointerType === 'touch') return;
        var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; go();
      }, {passive:true});
      document.querySelector('.hero').addEventListener('pointerleave', function(){ mouse.x = mouse.y = -999; });
      document.addEventListener('visibilitychange', go);
      if(SEEN) new IntersectionObserver(function(es){ visible = es[0].isIntersecting; go(); }).observe(cv);
    }
    var rs = 0, w0 = window.innerWidth;
    window.addEventListener('resize', function(){
      clearTimeout(rs);
      rs = setTimeout(function(){ if(window.innerWidth === w0 && Math.abs(cv.clientHeight - H) < 2) return; w0 = window.innerWidth; build(true); draw(); go(); }, 150);
    });
  })();

  /* ---------- PROJECT STAGE ----------
     Without this script the projects are a plain row that scrolls sideways. */
  (function(){
    var stage = document.querySelector('.stage');
    if(!stage) return;
    var cards = [].slice.call(stage.querySelectorAll('.show-card')), n = cards.length, at = 0, moveT = 0;
    var beam = document.createElement('div'); beam.className = 'beam'; beam.setAttribute('aria-hidden', 'true');
    stage.insertBefore(beam, stage.firstChild);
    var cap = document.createElement('div'); cap.className = 'show-cap cap';
    var ctl = document.createElement('div'); ctl.className = 'show-ctl';
    ctl.innerHTML = '<button type="button" data-go="-1" aria-label="Previous project">' + icon('arrow-left') + '</button>' +
      (RM ? '' : '<button type="button" data-play aria-label="Pause the slideshow">' + icon('pause') + '</button>') +
      '<div class="show-bar" aria-hidden="true">' + cards.map(function(){ return '<span></span>'; }).join('') + '</div>' +
      '<button type="button" data-go="1" aria-label="Next project">' + icon('arrow-right') + '</button>';
    stage.appendChild(cap); stage.appendChild(ctl);
    if(window.paintIcons) window.paintIcons(ctl);
    var bars = ctl.querySelectorAll('.show-bar span'), play = ctl.querySelector('[data-play]');

    function place(){
      cards.forEach(function(c, i){
        var p = ((i - at) % n + n) % n; if(p > n / 2) p -= n;
        var a = c.querySelector('a'), near = Math.abs(p) <= 2;
        if(near) c.setAttribute('data-pos', p); else c.removeAttribute('data-pos');
        c.setAttribute('aria-hidden', p === 0 ? 'false' : 'true');
        a.tabIndex = -1; // the link under the stage is the one keyboard users reach
      });
      bars.forEach(function(b, i){ b.classList.toggle('on', i === at); });
    }
    function caption(){ cap.innerHTML = cards[at].querySelector('.cap').innerHTML; }
    function go(i, byUser){
      i = (i % n + n) % n; if(i === at) return;
      at = i;
      cap.setAttribute('aria-live', byUser ? 'polite' : 'off');
      if(RM){ place(); caption(); return; }
      stage.classList.add('is-moving'); place();
      clearTimeout(moveT);
      moveT = setTimeout(function(){ caption(); stage.classList.remove('is-moving'); }, 480);
    }
    stage.classList.add('stage--on');
    place(); caption();

    ctl.addEventListener('click', function(e){ var b = e.target.closest('[data-go]'); if(b) go(at + (+b.getAttribute('data-go')), true); });
    stage.addEventListener('keydown', function(e){
      if(e.key === 'ArrowLeft') go(at - 1, true); else if(e.key === 'ArrowRight') go(at + 1, true);
    });

    /* swipe, and a tap on a side card brings it to the front */
    var list = stage.querySelector('.cards'), x0 = null, swiped = false;
    list.addEventListener('pointerdown', function(e){ x0 = e.clientX; swiped = false; hold('touch', e.pointerType === 'touch'); });
    window.addEventListener('pointerup', function(e){
      if(x0 === null) return;
      var dx = e.clientX - x0; x0 = null; hold('touch', false);
      if(Math.abs(dx) > 40){ swiped = true; go(at + (dx < 0 ? 1 : -1), true); }
    });
    window.addEventListener('pointercancel', function(){ x0 = null; hold('touch', false); });
    list.addEventListener('dragstart', function(e){ e.preventDefault(); });
    list.addEventListener('click', function(e){
      var c = e.target.closest('.show-card'); if(!c) return;
      if(swiped){ e.preventDefault(); swiped = false; return; }
      if(c.getAttribute('data-pos') !== '0'){ e.preventDefault(); go(cards.indexOf(c), true); }
    });

    /* moves by itself: the filling bar is the timer, so pausing the bar pauses the show */
    var why = {};
    function hold(reason, on){ why[reason] = on; stage.classList.toggle('is-held', Object.keys(why).some(function(k){ return why[k]; })); }
    if(RM) return;
    stage.classList.add('stage--auto');
    ctl.addEventListener('animationend', function(e){ if(e.animationName === 'showFill') go(at + 1); });
    play.addEventListener('click', function(){
      var p = !why.user; hold('user', p);
      play.innerHTML = icon(p ? 'play' : 'pause'); window.paintIcons(play);
      play.setAttribute('aria-label', p ? 'Play the slideshow' : 'Pause the slideshow');
    });
    /* pause for a mouse that really moves onto the front card or its caption, not for one that is simply left there while scrolling */
    var mx = null, my = null;
    window.addEventListener('pointermove', function(e){
      if(e.pointerType !== 'mouse') return;
      var moved = mx !== null && (e.clientX !== mx || e.clientY !== my); mx = e.clientX; my = e.clientY;
      var over = e.target.closest && e.target.closest('.show-card[data-pos="0"], .show-cap');
      if(!over) hold('hover', false); else if(moved) hold('hover', true);
    }, {passive:true});
    window.addEventListener('scroll', function(){ if(why.hover) hold('hover', false); }, {passive:true});
    stage.addEventListener('focusin', function(e){ if(e.target.matches(':focus-visible') && e.target !== play) hold('focus', true); });
    stage.addEventListener('focusout', function(){ hold('focus', false); });
    if(SEEN){ hold('away', true); new IntersectionObserver(function(es){ hold('away', !es[0].isIntersecting); }, {threshold:.35}).observe(stage); }
  })();
})();
