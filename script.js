/**
 * Aarav Sharma - Student Portfolio
 * script.js - Complete Clean Rewrite
 */

/* Signal CSS that JS is running */
document.documentElement.classList.add('js-ready');
document.addEventListener('DOMContentLoaded', function() {
  document.body.classList.add('js-ready');
});

/* === 1. LOADER === */
var loaderDone = false;
function dismissLoader() {
  if (loaderDone) return;
  loaderDone = true;
  var el = document.getElementById('loader');
  if (el) {
    el.style.transition = 'opacity 0.5s ease';
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
    setTimeout(function() { el.style.display = 'none'; }, 550);
  }
  try { observeElements(); } catch(e) {}
  try { initParticles(); } catch(e) {}
  try { setTimeout(startCounters, 600); } catch(e) {}
}
window.addEventListener('load', function() { setTimeout(dismissLoader, 400); });
setTimeout(dismissLoader, 3000);

/* === 2. SCROLL PROGRESS === */
try {
  var scrollBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', function() {
    if (!scrollBar) return;
    var pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollBar.style.width = pct + '%';
  }, { passive: true });
} catch(e) {}

/* === 3. NAVBAR === */
try {
  var navbar = document.getElementById('navbar');
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', function() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    var current = '';
    sections.forEach(function(sec) {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }, { passive: true });
} catch(e) {}

/* === 4. MOBILE MENU === */
try {
  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      var open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
} catch(e) {}

/* === 5. DARK MODE === */
try {
  var darkToggle = document.getElementById('darkModeToggle');
  var themeIcon  = document.getElementById('themeIcon');
  var html = document.documentElement;

  // Load saved theme or default to light
  var saved = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', saved);

  // Set correct icon on load
  function updateIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
      themeIcon.style.color = '#fbbf24';
    } else {
      themeIcon.className = 'fas fa-moon';
      themeIcon.style.color = '';
    }
  }
  updateIcon(saved);

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      var current = html.getAttribute('data-theme');
      var next    = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateIcon(next);

      // Smooth transition flash effect
      html.style.transition = 'background 0.4s ease, color 0.4s ease';
    });
  }
} catch(e) {}


/* === 6. SMOOTH SCROLL === */
try {
  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
} catch(e) {}

/* === 7. BACK TO TOP === */
try {
  var btt = document.getElementById('backToTop');
  window.addEventListener('scroll', function() {
    if (btt) btt.hidden = window.scrollY < 400;
  }, { passive: true });
  if (btt) btt.addEventListener('click', function() { window.scrollTo({ top: 0, behavior: 'smooth' }); });
} catch(e) {}

/* === 8. PARTICLES === */
function initParticles() {
  var canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var W, H, pts = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  for (var i = 0; i < 60; i++) {
    pts.push({ x: Math.random()*W, y: Math.random()*H, vx: (Math.random()-0.5)*0.4, vy: (Math.random()-0.5)*0.4, r: Math.random()*2+1 });
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    pts.forEach(function(p) {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(165,180,252,0.55)'; ctx.fill();
    });
    pts.forEach(function(a) {
      pts.forEach(function(b) {
        var d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<100) {
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle='rgba(165,180,252,'+(0.15*(1-d/100))+')';
          ctx.lineWidth=0.5; ctx.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* === 9. COUNTERS === */
var countersStarted = false;
function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  document.querySelectorAll('.stat-number,.score-num').forEach(function(el) {
    var target = parseInt(el.dataset.target || el.textContent, 10);
    if (isNaN(target)) return;
    var start=0, inc=target/(1800/16);
    var t = setInterval(function() {
      start+=inc;
      if(start>=target) { el.textContent=target; clearInterval(t); }
      else el.textContent=Math.floor(start);
    }, 16);
  });
}

/* === 10. INTERSECTION OBSERVER (AOS) === */
function observeElements() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-aos]').forEach(function(el) { el.classList.add('aos-animate'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var delay = parseInt(entry.target.dataset.aosDelay || 0, 10);
      setTimeout(function() { entry.target.classList.add('aos-animate'); }, delay);
      if (entry.target.classList.contains('stat-card') || entry.target.id === 'home') startCounters();
      if (entry.target.classList.contains('skill-fill')) {
        entry.target.style.width = entry.target.dataset.width || entry.target.style.width;
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('[data-aos]').forEach(function(el) { obs.observe(el); });
  document.querySelectorAll('.skill-fill').forEach(function(el) { obs.observe(el); });
}

/* === 11. TESTIMONIALS CAROUSEL === */
try {
  var slides = document.querySelectorAll('.testimonial-slide');
  var dots   = document.querySelectorAll('.carousel-dot');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');
  var cur = 0, autoPlay;
  function showSlide(n) {
    if (!slides.length) return;
    slides.forEach(function(s) { s.classList.remove('active'); });
    dots.forEach(function(d) { d.classList.remove('active'); });
    cur = ((n % slides.length) + slides.length) % slides.length;
    slides[cur].classList.add('active');
    if (dots[cur]) dots[cur].classList.add('active');
  }
  function startAuto() { clearInterval(autoPlay); autoPlay = setInterval(function() { showSlide(cur+1); }, 5000); }
  if (slides.length) {
    showSlide(0); startAuto();
    if (prevBtn) prevBtn.addEventListener('click', function() { showSlide(cur-1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { showSlide(cur+1); startAuto(); });
    dots.forEach(function(d, i) { d.addEventListener('click', function() { showSlide(i); startAuto(); }); });
    var track = document.querySelector('.testimonial-track');
    var tx = 0;
    if (track) {
      track.addEventListener('touchstart', function(e) { tx = e.changedTouches[0].clientX; }, { passive: true });
      track.addEventListener('touchend', function(e) {
        var diff = tx - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) { showSlide(diff > 0 ? cur+1 : cur-1); startAuto(); }
      }, { passive: true });
    }
  }
} catch(e) {}

/* === 12. LIGHTBOX === */
try {
  var galleryImages = [];
  var curLB = 0;
  var lb     = document.getElementById('lightbox');
  var lbImg  = document.getElementById('lightboxImg');
  var lbCap  = document.getElementById('lightboxCaption');
  document.querySelectorAll('.gallery-item img').forEach(function(img) {
    galleryImages.push({ src: img.src, caption: img.alt });
  });
  document.querySelectorAll('.gallery-item').forEach(function(item, i) {
    item.setAttribute('tabindex','0');
    item.addEventListener('click', function() { openLightbox(i); });
    item.addEventListener('keydown', function(e) { if (e.key==='Enter') openLightbox(i); });
  });
  window.openLightbox = function(i) {
    curLB = i; renderLB();
    if (lb) { lb.hidden = false; document.body.style.overflow = 'hidden'; }
  };
  window.closeLightbox = function() {
    if (lb) { lb.hidden = true; document.body.style.overflow = ''; }
  };
  window.lightboxPrev = function() { curLB = (curLB-1+galleryImages.length)%galleryImages.length; renderLB(); };
  window.lightboxNext = function() { curLB = (curLB+1)%galleryImages.length; renderLB(); };
  function renderLB() {
    var img = galleryImages[curLB];
    if (!img) return;
    if (lbImg) { lbImg.src = img.src; lbImg.alt = img.caption; }
    if (lbCap) lbCap.textContent = img.caption;
  }
  document.addEventListener('keydown', function(e) {
    if (!lb || lb.hidden) return;
    if (e.key==='Escape') window.closeLightbox();
    if (e.key==='ArrowLeft') window.lightboxPrev();
    if (e.key==='ArrowRight') window.lightboxNext();
  });
  galleryImages.forEach(function(img) { var i=new Image(); i.src=img.src; });
} catch(e) {}

/* === 13. GALLERY FILTER === */
try {
  var fBtns  = document.querySelectorAll('.filter-btn');
  var fItems = document.querySelectorAll('.gallery-item');
  fBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      fBtns.forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      fItems.forEach(function(item) {
        var m = f==='all' || item.dataset.category===f;
        item.style.opacity = m?'1':'0.2';
        item.style.transform = m?'scale(1)':'scale(0.92)';
        item.style.pointerEvents = m?'all':'none';
        item.style.transition = 'all 0.4s ease';
      });
    });
  });
} catch(e) {}

/* === 14. CONTACT FORM === */
try {
  var cForm = document.getElementById('contactForm');
  if (cForm) {
    cForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var fields = ['contactName','contactEmail','contactSubject','contactMessage'];
      var valid = true;
      fields.forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        if (!el.value.trim()) { valid=false; el.style.borderColor='#ef4444'; }
        else el.style.borderColor='';
      });
      var emailEl = document.getElementById('contactEmail');
      if (emailEl && emailEl.value && !/^\S+@\S+\.\S+$/.test(emailEl.value)) { valid=false; emailEl.style.borderColor='#ef4444'; }
      if (valid) {
        var btn = cForm.querySelector('button[type="submit"]');
        if (btn) {
          btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
          btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
          setTimeout(function() { btn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message'; btn.style.background=''; cForm.reset(); }, 3000);
        }
      }
    });
  }
} catch(e) {}

/* === 15. RESUME DOWNLOAD === */
try {
  var rBtn = document.getElementById('downloadResume');
  if (rBtn) {
    rBtn.addEventListener('click', function() {
      var w = window.open('','_blank');
      if (!w) return;
      w.document.write('<!DOCTYPE html><html><head><title>Aarav Sharma Resume</title><style>body{font-family:Segoe UI,sans-serif;max-width:800px;margin:40px auto;color:#1e1b4b}h1{color:#6366f1}h2{border-bottom:2px solid #6366f1;padding-bottom:4px;margin-top:24px}</style></head><body><h1>Aarav Sharma</h1><p>Grade 8, Sunrise International School, Delhi, India</p><h2>Career Goal</h2><p>Aerospace Engineer</p><h2>Academics</h2><ul><li>Mathematics - A+</li><li>Science - A</li><li>English - A</li><li>Computer Science - A+</li><li>Overall: 92%</li></ul><h2>Achievements</h2><ul><li>Gold Medal - International Abacus Olympiad 2023</li><li>Silver Medal - Essay Writing Competition 2023</li><li>Bronze Medal - International Speaker Competition 2024</li><li>Young Scientist Award Finalist 2024</li></ul><h2>Projects</h2><ul><li>Smart Irrigation System (Arduino, IoT)</li><li>Temple Adventure (Scratch Game)</li><li>Climate Change Website (HTML, CSS)</li></ul><script>window.print();window.close();<\/script></body></html>');
      w.document.close();
    });
  }
} catch(e) {}

/* === 16. AI AVATAR VOICE === */
(function() {
  var SCRIPT = [
    { text: "Hello! My name is Aarav Sharma.", rate: 0.88, pitch: 1.08 },
    { text: "I am a Grade Eight student at Sunrise International School, in Delhi, India.", rate: 0.85, pitch: 1.05 },
    { text: "My dream is to become an Aerospace Engineer and contribute to real space missions.", rate: 0.82, pitch: 1.04 },
    { text: "I am deeply passionate about mathematics, coding, and scientific innovation.", rate: 0.86, pitch: 1.06 },
    { text: "Through the GEMMA Clubs, I have grown my skills and earned international recognition.", rate: 0.84, pitch: 1.05 },
    { text: "I won a Gold Medal at the International Abacus Olympiad.", rate: 0.80, pitch: 1.08 },
    { text: "I also earned a Bronze Medal at the International Student Speaker Competition.", rate: 0.83, pitch: 1.06 },
    { text: "My projects include a Smart Irrigation System and a Scratch game called Temple Adventure.", rate: 0.84, pitch: 1.04 },
    { text: "Outside school, I love chess, robotics, public speaking, and solving math problems.", rate: 0.86, pitch: 1.05 },
    { text: "Thank you so much for visiting my portfolio. I hope we can connect and collaborate!", rate: 0.80, pitch: 1.08 }
  ];
  var VOICES = ["UK English Male","US English Male","Australian Male","US English Female"];
  var aFrame=document.getElementById('aiAvatarFrame'), wave=document.getElementById('aiWaveform');
  var lDot=document.getElementById('aiLiveDot'), lLabel=document.getElementById('aiLiveLabel');
  var subText=document.getElementById('aiSubtitleText'), sLines=document.querySelectorAll('.script-line');
  var pBtn=document.getElementById('aiPlayBtn'), pIcon=document.getElementById('aiPlayIcon');
  var pLabel=document.getElementById('aiPlayLabel'), stBtn=document.getElementById('aiStopBtn');
  var pFill=document.getElementById('aiProgressFill'), pLab=document.getElementById('aiProgressLabel');
  var spd=document.getElementById('aiSpeed');
  if (!pBtn) return;
  var speaking=false, paused=false, curLine=0, voice=VOICES[0];
  function pickVoice() {
    if (typeof responsiveVoice==='undefined') return null;
    for (var i=0;i<VOICES.length;i++) { if (responsiveVoice.voiceSupport(VOICES[i])) return VOICES[i]; }
    return VOICES[0];
  }
  function sa() { if(aFrame)aFrame.classList.add('speaking'); if(wave)wave.classList.add('active'); if(lDot)lDot.classList.add('live'); if(lLabel)lLabel.textContent='AI Speaking...'; }
  function xa() { if(aFrame)aFrame.classList.remove('speaking'); if(wave)wave.classList.remove('active'); if(lDot)lDot.classList.remove('live'); }
  function ui(i) {
    if (subText) { subText.style.opacity='0'; setTimeout(function(){ subText.textContent=SCRIPT[i].text; subText.style.opacity='1'; },200); }
    if (pFill) pFill.style.width=Math.round(((i+1)/SCRIPT.length)*100)+'%';
    if (pLab) pLab.textContent=(i+1)+' / '+SCRIPT.length;
    sLines.forEach(function(el,j){ el.classList.remove('active','done'); if(j<i)el.classList.add('done'); if(j===i)el.classList.add('active'); });
    var a=document.querySelector('.script-line.active'); if(a)a.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  function speak(i) {
    if (i>=SCRIPT.length) { finish(); return; }
    curLine=i; ui(i);
    var line=SCRIPT[i], rate=line.rate*parseFloat((spd&&spd.value)||'1.0');
    if (typeof responsiveVoice!=='undefined') {
      responsiveVoice.speak(line.text, voice, { pitch:line.pitch, rate:rate, volume:1, onstart:sa, onend:function(){ setTimeout(function(){ if(speaking&&!paused)speak(i+1); },320); }, onerror:function(){ speak(i+1); } });
    } else if (window.speechSynthesis) {
      var u=new SpeechSynthesisUtterance(line.text); u.rate=rate; u.pitch=line.pitch; u.volume=1;
      var vs=speechSynthesis.getVoices(), best=vs.find(function(v){return v.name.includes('Google UK')&&v.lang.startsWith('en');})||vs.find(function(v){return v.lang.startsWith('en');});
      if(best)u.voice=best; u.onstart=sa; u.onend=function(){setTimeout(function(){if(speaking&&!paused)speak(i+1);},320);}; u.onerror=function(){speak(i+1);};
      speechSynthesis.speak(u);
    }
  }
  function cancel() { if(typeof responsiveVoice!=='undefined')responsiveVoice.cancel(); if(window.speechSynthesis)speechSynthesis.cancel(); }
  function finish() {
    xa(); speaking=false; paused=false;
    if(lLabel)lLabel.textContent='Complete!'; if(subText)subText.textContent='Thanks for listening!';
    if(pIcon)pIcon.className='fas fa-redo'; if(pLabel)pLabel.textContent='Play Again';
    if(pFill)pFill.style.width='100%'; if(pLab)pLab.textContent=SCRIPT.length+' / '+SCRIPT.length;
    sLines.forEach(function(el){el.classList.remove('active');el.classList.add('done');});
  }
  function reset() {
    cancel(); xa(); speaking=false; paused=false; curLine=0;
    if(pIcon)pIcon.className='fas fa-play'; if(pLabel)pLabel.textContent='Play Introduction';
    if(lLabel)lLabel.textContent='Ready to Play'; if(subText)subText.textContent='Click Play to hear Aarav introduce himself...';
    if(pFill)pFill.style.width='0%'; if(pLab)pLab.textContent='0 / '+SCRIPT.length;
    sLines.forEach(function(el){el.classList.remove('active','done');});
  }
  pBtn.addEventListener('click', function() {
    if (!speaking && !paused) {
      cancel(); voice=pickVoice()||VOICES[0]; speaking=true; paused=false;
      if(pIcon)pIcon.className='fas fa-pause'; if(pLabel)pLabel.textContent='Pause'; speak(0);
    } else if (speaking && !paused) {
      if(typeof responsiveVoice!=='undefined')responsiveVoice.cancel(); else if(window.speechSynthesis)speechSynthesis.pause();
      paused=true; xa(); if(pIcon)pIcon.className='fas fa-play'; if(pLabel)pLabel.textContent='Resume'; if(lLabel)lLabel.textContent='Paused';
    } else if (paused) {
      paused=false;
      if(typeof responsiveVoice!=='undefined')speak(curLine); else if(window.speechSynthesis){speechSynthesis.resume();sa();}
      if(pIcon)pIcon.className='fas fa-pause'; if(pLabel)pLabel.textContent='Pause'; if(lLabel)lLabel.textContent='AI Speaking...';
    }
  });
  if(stBtn)stBtn.addEventListener('click',reset);
  if(spd)spd.addEventListener('change',function(){if(speaking&&!paused){cancel();speak(curLine);}});
  window.addEventListener('beforeunload',cancel); window.addEventListener('pagehide',cancel);
})();

/* === 17. HERO PHOTO TILT === */
try {
  var ph=document.getElementById('heroPhoto');
  if(ph){
    ph.addEventListener('mousemove',function(e){var r=ph.getBoundingClientRect();var x=((e.clientX-r.left)/r.width-0.5)*20;var y=-((e.clientY-r.top)/r.height-0.5)*20;ph.style.transform='perspective(600px) rotateY('+x+'deg) rotateX('+y+'deg) scale(1.05)';});
    ph.addEventListener('mouseleave',function(){ph.style.transform='';});
  }
} catch(e) {}

/* === 18. TIMELINE ANIMATION === */
try {
  var tlItems=document.querySelectorAll('.timeline-item');
  if(tlItems.length&&'IntersectionObserver' in window){
    tlItems.forEach(function(item,i){item.style.opacity='0';item.style.transform=i%2===0?'translateX(-40px)':'translateX(40px)';item.style.transition='all 0.7s ease '+(i*0.15)+'s';});
    var tlObs=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateX(0)';tlObs.unobserve(entry.target);}});},{threshold:0.2});
    tlItems.forEach(function(item){tlObs.observe(item);});
  }
} catch(e) {}

/* === 19. CARD TILTS === */
try {
  ['club-card','project-card'].forEach(function(cls){
    document.querySelectorAll('.'+cls).forEach(function(card){
      card.addEventListener('mousemove',function(e){var r=card.getBoundingClientRect();var x=((e.clientX-r.left)/r.width-0.5)*10;var y=-((e.clientY-r.top)/r.height-0.5)*10;card.style.transform='translateY(-10px) perspective(700px) rotateY('+x+'deg) rotateX('+y+'deg)';});
      card.addEventListener('mouseleave',function(){card.style.transform='';});
    });
  });
} catch(e) {}

/* === 20. INIT === */
document.addEventListener('DOMContentLoaded', function() {
  window.openLightbox  = window.openLightbox  || function(){};
  window.closeLightbox = window.closeLightbox || function(){};
  window.lightboxPrev  = window.lightboxPrev  || function(){};
  window.lightboxNext  = window.lightboxNext  || function(){};
  console.log('Portfolio loaded OK');
});