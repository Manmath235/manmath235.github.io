/* Theme: light by day, dark by night (visitor's local time), with a manual override.
   Loaded in <head> without defer so the theme is set before the page paints. */
(function(){
  var KEY = 'theme-mode', root = document.documentElement;
  // Christmas theme runs through December only; it switches itself off on 1 January.
  if(new Date().getMonth() === 11) root.classList.add('xmas');
  function stored(){ try { var m = localStorage.getItem(KEY); return (m === 'light' || m === 'dark') ? m : 'auto'; } catch(e){ return 'auto'; } }
  function byClock(){ var h = new Date().getHours(); return (h >= 7 && h < 19) ? 'light' : 'dark'; }
  function apply(){
    var mode = stored(), theme = mode === 'auto' ? byClock() : mode;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-theme-mode', mode);
    var btn = document.querySelector('.theme-btn');
    if(btn){
      var label = mode === 'auto' ? 'Theme: auto (' + theme + ' now, follows your local time)' : 'Theme: ' + mode;
      btn.setAttribute('aria-label', label + '. Click to change.');
      btn.setAttribute('title', label);
      btn.innerHTML = ICONS[mode] + '<span class="theme-btn-txt">' + (mode === 'auto' ? 'Auto' : mode === 'light' ? 'Light' : 'Dark') + '</span>';
    }
  }
  var S = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {
    light: S + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: S + '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    auto: S + '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>'
  };
  apply();

  function mount(){
    if(document.querySelector('.theme-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'theme-btn';
    var cta = document.querySelector('.hdr-in .btn--primary');
    var mq = window.matchMedia('(max-width:860px)');
    function place(){
      // On phones the header is too narrow, and its glass effect traps fixed elements,
      // so the button floats on its own above the tab bar.
      if(cta && !mq.matches){ btn.classList.remove('theme-btn--float','theme-btn--m'); cta.parentNode.insertBefore(btn, cta); }
      else { btn.classList.add('theme-btn--float'); btn.classList.toggle('theme-btn--m', !!cta); document.body.appendChild(btn); }
    }
    place();
    if(mq.addEventListener) mq.addEventListener('change', place); else if(mq.addListener) mq.addListener(place);
    btn.addEventListener('click', function(){
      var next = { auto: 'light', light: 'dark', dark: 'auto' }[stored()];
      try { if(next === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch(e){}
      root.classList.add('theme-anim'); apply();
      setTimeout(function(){ root.classList.remove('theme-anim'); }, 450);
    });
    var css = document.createElement('style');
    css.textContent =
      '.theme-btn{display:inline-flex;align-items:center;gap:7px;height:42px;padding:0 13px;border-radius:999px;flex:none;cursor:pointer;' +
      'font:600 .82rem/1 inherit;font-family:inherit;color:#E8ECF4;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);transition:background .2s}' +
      '.theme-btn:hover{background:rgba(255,255,255,.16)}.theme-btn svg{flex:none}' +
      '.hdr-in .theme-btn{margin-left:auto;margin-right:-16px}' +
      '.theme-btn--float{position:fixed;right:16px;bottom:16px;z-index:150;background:rgba(10,19,36,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 10px 30px -12px rgba(0,0,0,.5)}' +
      '.theme-anim,.theme-anim *{transition:background-color .4s,border-color .4s,color .4s!important}' +
      '.theme-btn--m{right:auto;left:12px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:85;width:46px;height:46px;padding:0;justify-content:center}.theme-btn--m .theme-btn-txt{display:none}';
    document.head.appendChild(css);
    apply();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  setInterval(function(){ if(stored() === 'auto') apply(); }, 5 * 60 * 1000);
})();
