/* Christmas theme: snowfall, string lights, Santa hat, sleigh, countdown, snow caps. */
(function(){
  var KEY='xmas-snow', reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function on(){ try{ return localStorage.getItem(KEY)!=='off'; }catch(e){ return true; } }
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
    document.querySelectorAll('.proj,.metric-card,.step,.role').forEach(function(c){
      if(getComputedStyle(c).position==='static') c.style.position='relative';
      c.insertBefore(el('span','xmas-cap'),c.firstChild);
    });

    // footer drift
    var ftr=document.querySelector('.ftr');
    if(ftr) ftr.parentNode.insertBefore(el('div','xmas-drift'),ftr);

    // sleigh
    if(!reduce){
      var s=el('div','xmas-sleigh','<svg viewBox="0 0 300 110" aria-hidden="true"><g fill="none" stroke="#6b4a2b" stroke-width="2"><path d="M168 54 L130 60"/><path d="M130 60 L96 62"/><path d="M96 62 L64 66"/></g><g><ellipse cx="62" cy="62" rx="14" ry="9" fill="#8a5a33"/><circle cx="48" cy="54" r="7" fill="#8a5a33"/><path d="M45 48l-3-9m8 8l2-9" stroke="#5a3a1f" stroke-width="2" stroke-linecap="round"/><circle cx="43" cy="53" r="3" fill="#e0213d"/><path d="M52 70l-3 12m18-12l2 12m-14-9l-3 10m17-10l3 10" stroke="#5a3a1f" stroke-width="2.4" stroke-linecap="round"/></g><g><ellipse cx="108" cy="64" rx="14" ry="9" fill="#8a5a33"/><circle cx="94" cy="56" r="7" fill="#8a5a33"/><path d="M91 50l-3-9m8 8l2-9" stroke="#5a3a1f" stroke-width="2" stroke-linecap="round"/><path d="M98 72l-3 12m18-12l2 12m-14-9l-3 10m17-10l3 10" stroke="#5a3a1f" stroke-width="2.4" stroke-linecap="round"/></g><path d="M170 36h70c8 0 14 8 10 18l-6 20c-2 6-8 10-14 10h-62c-8 0-12-8-8-14z" fill="#C8102E"/><path d="M164 90c14 3 90 3 100 0 8-2 10 4 4 6-10 4-92 4-106 1-6-2-4-8 2-7z" fill="#F5C542"/><rect x="172" y="30" width="34" height="14" rx="3" fill="#0B6B3A"/><rect x="214" y="22" width="22" height="22" rx="3" fill="#F5C542"/><path d="M225 22v22M214 33h22" stroke="#C8102E" stroke-width="3"/><circle cx="196" cy="24" r="10" fill="#f2c9a3"/><path d="M184 22c0-10 10-16 22-12-2 4-1 8 2 10z" fill="#D91E3A"/><circle cx="210" cy="10" r="4" fill="#fff"/><rect x="184" y="20" width="26" height="5" rx="2.5" fill="#fff"/><path d="M188 30c4 8 14 8 18 0" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>');
      s.setAttribute('aria-hidden','true'); body.appendChild(s);
    }

    // controls: snow toggle + countdown
    var ctl=el('div','xmas-ctl');
    var btn=el('button','xmas-btn'); btn.type='button';
    function label(){ btn.textContent=on()?'❄️ Snow: on':'❄️ Snow: off'; btn.setAttribute('aria-pressed',on()); }
    label(); ctl.appendChild(btn);
    var cd=el('span','xmas-count'); ctl.appendChild(cd);
    body.appendChild(ctl);
    function countdown(){
      var now=new Date(), y=now.getFullYear(), xm=new Date(y,11,25);
      var d=new Date(y,now.getMonth(),now.getDate());
      var days=Math.round((xm-d)/864e5);
      if(days<0){ cd.textContent='🎆 Happy New Year!'; }
      else if(days===0){ cd.textContent='🎁 It\'s Christmas Day!'; }
      else cd.textContent='🎄 '+days+' day'+(days>1?'s':'')+' to Christmas';
    }
    countdown();

    // snow canvas
    var cv=el('canvas'); cv.id='xmas-snow'; cv.setAttribute('aria-hidden','true'); body.appendChild(cv);
    var ctx=cv.getContext('2d'), W=0,H=0,flakes=[],raf=null,dpr=Math.min(window.devicePixelRatio||1,2);
    function size(){ W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0); }
    function make(){
      var count=Math.min(140,Math.round(W/9)); flakes=[];
      for(var i=0;i<count;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.8,v:Math.random()*.9+.4,s:Math.random()*Math.PI*2,sw:Math.random()*.02+.005,big:Math.random()<.08});
    }
    function frame(){
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<flakes.length;i++){
        var f=flakes[i]; f.y+=f.v; f.s+=f.sw; f.x+=Math.sin(f.s)*.5;
        if(f.y>H+10){f.y=-10;f.x=Math.random()*W;} if(f.x>W+10)f.x=-10; if(f.x<-10)f.x=W+10;
        var lt=document.documentElement.getAttribute('data-theme')==='light'; ctx.globalAlpha=lt?.9:.55+f.r/6; ctx.fillStyle=lt?'#9cc3f0':'#fff'; ctx.shadowColor=lt?'rgba(60,110,190,.7)':'rgba(120,170,255,.8)'; ctx.shadowBlur=4;
        if(f.big){ ctx.font=(f.r*5+8)+'px serif'; ctx.fillText('❄',f.x,f.y); }
        else { ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,6.283); ctx.fill(); }
      }
      raf=requestAnimationFrame(frame);
    }
    function start(){ cv.style.display=''; if(!raf&&!reduce) raf=requestAnimationFrame(frame); }
    function stop(){ cancelAnimationFrame(raf); raf=null; ctx.clearRect(0,0,W,H); cv.style.display='none'; }
    size(); make();
    addEventListener('resize',function(){ size(); make(); });
    document.addEventListener('visibilitychange',function(){ if(document.hidden){cancelAnimationFrame(raf);raf=null;} else if(on()) start(); });
    if(on()) start(); else stop();
    btn.addEventListener('click',function(){
      try{ localStorage.setItem(KEY,on()?'off':'on'); }catch(e){}
      label(); if(on()) start(); else stop();
    });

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
