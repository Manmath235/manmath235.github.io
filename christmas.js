/* Christmas theme: snowfall, string lights, Santa hat, sleigh, countdown, snow caps. */
(function(){
  // December only: theme.js sets the 'xmas' class on <html>. From 1 January nothing runs.
  if(!document.documentElement.classList.contains('xmas')) return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t,c,h){ var e=document.createElement(t); if(c)e.className=c; if(h)e.innerHTML=h; return e; }

  function init(){
    var body=document.body;

    // string lights
    var lights=el('div','xmas-lights'); lights.setAttribute('aria-hidden','true');
    var cols=['#ff3b5c','#ffd23f','#36d97b','#4aa8ff','#ff8a3d'];
    var n=Math.ceil(window.innerWidth/46);
    for(var i=0;i<n;i++){ var b=el('i'); b.style.setProperty('--c',cols[i%cols.length]); b.style.setProperty('--d',(i%5)*.35+'s'); lights.appendChild(b); }
    body.appendChild(lights);

    // santa hat on the logo
    var brand=document.querySelector('.brand');
    if(brand){
      brand.insertAdjacentHTML('afterbegin','<svg class="xmas-hat" viewBox="0 0 60 52" aria-hidden="true"><path d="M8 40C10 14 30 2 50 12c-6 3-9 9-9 16 2 4 3 8 3 12z" fill="#D91E3A"/><path d="M8 40C10 14 30 2 50 12c-3 1-5 3-7 5-12-6-27 2-31 23z" fill="#F0455B" opacity=".55"/><rect x="2" y="36" width="46" height="13" rx="6.5" fill="#fff"/><circle cx="50" cy="12" r="6.5" fill="#fff"/></svg>');
    }

    // hero greeting
    var hero=document.querySelector('.hero h1');
    if(hero&&!document.querySelector('.xmas-wish')){
      var w=el('div','xmas-wish','<span class="sp">🎅</span> <b>Merry Christmas</b> &amp; Happy New Year! <span class="sp">🎄</span>');
      hero.parentNode.insertBefore(w,hero);
    }

    // snow caps on cards
    document.querySelectorAll('.hdr-in,.proj,.metric-card,.step,.role,.value,.portrait-card,.chip-float,.hero-stats,.peek,.callout,.doc-video,.section.dark > .wrap').forEach(function(c){
      if(getComputedStyle(c).position==='static') c.style.position='relative';
      c.insertBefore(el('span','xmas-cap'),c.firstChild);
    });

    // footer drift
    var ftr=document.querySelector('.ftr');
    if(ftr) ftr.parentNode.insertBefore(el('div','xmas-drift'),ftr);

    // sleigh
    if(!reduce){
      var s=el('div','xmas-sleigh','<svg viewBox="0 0 390 112" aria-hidden="true"><defs><g id="xd"><g stroke-linecap="round" fill="none"><path d="M58 40L74 55M52 42L63 59" stroke="#7a4f2b" stroke-width="4.5"/><path d="M24 40L8 52L5 57M31 42L18 58L13 59" stroke="#7a4f2b" stroke-width="4.5"/><path d="M76 55h4M65 59h4M3 57h4M11 59h4" stroke="#2b1a0e" stroke-width="3.4"/></g><ellipse cx="42" cy="34" rx="28" ry="13" fill="#a8743f"/><ellipse cx="44" cy="40" rx="20" ry="6" fill="#d9b48a"/><path d="M56 26L68 8L80 14L68 38Z" fill="#a8743f"/><ellipse cx="80" cy="13" rx="10" ry="6.5" transform="rotate(22 80 13)" fill="#b78049"/><ellipse cx="89" cy="17" rx="5.5" ry="4.3" fill="#d9b48a"/><circle cx="93" cy="17.5" r="2.4" class="xn" fill="#2b1a0e"/><circle cx="81" cy="10.5" r="1.5" fill="#1a1006"/><path d="M73 7L69 -1L78 4Z" fill="#a8743f"/><g stroke="#5a3a1f" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M77 5L73 -9M74.5 -3L67 -6M75.5 1L70 -2"/><path d="M82 6L86 -9M85 -3L92 -5M84 1L90 -1"/></g><ellipse cx="13" cy="29" rx="4" ry="3" fill="#fff"/></g></defs><g class="bob"><g transform="translate(0,32)"><g stroke="#F5C542" stroke-width="4" stroke-linecap="round" fill="none"><path d="M0 68H100C114 68 118 54 109 48"/><path d="M22 68V58M80 68V58"/></g><path d="M6 22C2 30 5 40 9 42H104C109 42 111 46 109 50L101 62H18C9 62 5 50 6 22Z" fill="#C8102E"/><path d="M12 54H104" stroke="#F5C542" stroke-width="3"/><path d="M6 22C0 22-1 30 3 32" stroke="#F5C542" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="34" rx="17" ry="14" fill="#0B6B3A"/><path d="M14 24c4 3 8 3 12 0" stroke="#F5C542" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="40" y="38" width="14" height="10" rx="2" fill="#F5C542"/><path d="M47 38v10M40 43h14" stroke="#C8102E" stroke-width="2.4"/><path d="M58 44Q58 24 70 24Q82 24 84 44Z" fill="#C8102E"/><path d="M60 41H83" stroke="#2b1a0e" stroke-width="3"/><circle cx="70" cy="15" r="8.5" fill="#f2c9a3"/><path d="M61.5 15Q62 28 70 29Q78 28 78.5 15Q70 20 61.5 15Z" fill="#fff"/><circle cx="73.5" cy="13" r="1.3" fill="#1a1006"/><circle cx="76" cy="16" r="1.8" fill="#e98a8a"/><path d="M61 11L66 -2L79 10Z" fill="#C8102E"/><rect x="60.5" y="9" width="19" height="5" rx="2.5" fill="#fff"/><circle cx="66" cy="-3" r="3.4" fill="#fff"/><path d="M78 32L100 41" stroke="#C8102E" stroke-width="5.5" stroke-linecap="round"/><circle cx="101" cy="41.5" r="3.3" fill="#fff"/></g></g><path d="M102 74C150 66 200 70 252 60C290 56 310 58 330 56" stroke="#e8cf86" stroke-width="1.6" fill="none"/><g class="bob b2"><use href="#xd" transform="translate(160,36)"/></g><g class="bob"><use href="#xd" transform="translate(262,30)"/><circle cx="355" cy="47.5" r="3.2" fill="#ff2a3d"/><circle cx="355" cy="47.5" r="6.5" fill="#ff2a3d" opacity=".3"/></g></svg>');
      s.setAttribute('aria-hidden','true'); body.appendChild(s);
    }

    // snow: one canvas per section, behind the content, so flakes fall BEHIND text and cards
    var hosts=[], dpr=Math.min(window.devicePixelRatio||1,2), W=innerWidth, H=innerHeight, flakes=[], raf=null;
    function addHost(host,fixed){
      var cv=el('canvas','xmas-cv'+(fixed?' fixed':'')); cv.setAttribute('aria-hidden','true');
      if(!fixed) host.classList.add('xmas-host');
      host.insertBefore(cv,host.firstChild);
      hosts.push({host:host,cv:cv,ctx:cv.getContext('2d'),fixed:fixed,light:false});
    }
    var secs=document.querySelectorAll('main > section, .ftr');
    if(document.querySelector('.hdr')&&secs.length){ secs.forEach(function(x){ addHost(x,false); }); }
    else { document.documentElement.classList.add('xmas-fixed'); addHost(document.body,true); }

    function bgLight(node){
      while(node){ var c=getComputedStyle(node).backgroundColor, m=c.match(/[\d.]+/g);
        if(m&&(m.length<4||+m[3]>.5)){ return (.299*m[0]+.587*m[1]+.114*m[2])>150; } node=node.parentElement; }
      return true;
    }
    function size(){
      W=innerWidth;H=innerHeight;
      hosts.forEach(function(h){ h.cv.width=Math.round((h.fixed?W:h.host.clientWidth)*dpr); h.cv.height=Math.round(H*dpr); h.ctx.setTransform(dpr,0,0,dpr,0,0); });
      var n=Math.min(130,Math.round(W/9)); flakes=[];
      for(var i=0;i<n;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.8,v:Math.random()*.9+.4,s:Math.random()*6.28,sw:Math.random()*.02+.005,big:Math.random()<.08});
    }
    var tick=0;
    function frame(){
      for(var i=0;i<flakes.length;i++){ var f=flakes[i]; f.y+=f.v; f.s+=f.sw; f.x+=Math.sin(f.s)*.5;
        if(f.y>H+10){f.y=-10;f.x=Math.random()*W;} if(f.x>W+10)f.x=-10; if(f.x<-10)f.x=W+10; }
      var recolor=(tick++%90===0);
      hosts.forEach(function(h){
        var hr=h.fixed?{top:0,bottom:H}:h.host.getBoundingClientRect();
        if(hr.bottom<0||hr.top>H) return;
        if(recolor) h.light=bgLight(h.host);
        var top=h.fixed?0:h.cv.getBoundingClientRect().top, ctx=h.ctx;
        ctx.clearRect(0,0,W,H);
        ctx.fillStyle=h.light?'#8fb9ee':'#fff'; ctx.shadowColor=h.light?'rgba(60,110,190,.7)':'rgba(120,170,255,.8)'; ctx.shadowBlur=4;
        for(var j=0;j<flakes.length;j++){ var f=flakes[j], y=f.y-top; if(y<-12||y>H+12) continue;
          ctx.globalAlpha=h.light?.9:.55+f.r/6;
          if(f.big){ ctx.font=(f.r*5+8)+'px serif'; ctx.fillText('\u2744',f.x,y); }
          else { ctx.beginPath(); ctx.arc(f.x,y,f.r,0,6.283); ctx.fill(); } }
      });
      raf=requestAnimationFrame(frame);
    }
    function start(){ if(!raf&&!reduce) raf=requestAnimationFrame(frame); }
    size(); start();
    addEventListener('resize',function(){ size(); });
    document.addEventListener('visibilitychange',function(){ if(document.hidden){cancelAnimationFrame(raf);raf=null;} else start(); });

    // one-time Santa greeting
    var seen=false; try{ seen=sessionStorage.getItem('xmas-toast')==='1'; }catch(e){}
    if(!seen){
      setTimeout(function(){
        var t=el('div','xmas-toast','<span style="font-size:1.6rem;line-height:1">🎅</span><span><b>Ho ho ho!</b> Merry Christmas from Manmath. Thanks for visiting. Wishing you a happy holiday season!</span>');
        var x=el('button',null,'×'); x.setAttribute('aria-label','Close'); x.onclick=function(){t.remove();}; t.appendChild(x);
        body.appendChild(t); setTimeout(function(){ if(t.parentNode) t.remove(); },9000);
        try{ sessionStorage.setItem('xmas-toast','1'); }catch(e){}
      },1800);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
