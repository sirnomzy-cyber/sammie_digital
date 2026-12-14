/* Interaction effects: magnetic buttons, cursor spotlight, tilt cards, reveal variants.
   Desktop pointer only; disabled for touch and reduced motion. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* Scroll reveal variants (the observer in main.js adds .visible) */
  if(!reduce){
    $('.intro-split > *:first-child, .svc-grid > *:first-child, .split-note > *:first-child, .founder-split > *:first-child').forEach(function(e){e.classList.add('reveal','reveal-left')});
    $('.intro-split > *:last-child, .svc-grid > *:last-child, .split-note > *:last-child, .founder-split > *:last-child').forEach(function(e){e.classList.add('reveal','reveal-right')});
    $('.crm-mock, .price-card.featured, .ind-hero, .cta-band .container, .sol-diagram, .note-banner').forEach(function(e){e.classList.add('reveal','reveal-scale')});
    // late-added .reveal elements need observing too
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('visible');io.unobserve(x.target)}})},{threshold:.15});
      $('.reveal:not(.visible)').forEach(function(e){io.observe(e)});
    }
  }
  if(reduce||!fine) return;

  /* Magnetic buttons */
  $('.btn-primary, .btn-ghost, .nav-cta, .fab').forEach(function(b){
    var s=b.classList.contains('fab')?.25:.35;
    b.addEventListener('mousemove',function(e){
      var r=b.getBoundingClientRect();
      var x=(e.clientX-r.left-r.width/2)*s, y=(e.clientY-r.top-r.height/2)*s;
      b.style.transition='transform .15s ease-out';
      b.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
    });
    b.addEventListener('mouseleave',function(){
      b.style.transition='transform .5s cubic-bezier(.22,1,.36,1)';
      b.style.transform='';
      setTimeout(function(){b.style.transition=''},500);
    });
  });

  /* Tilt cards */
  $('.card, .pillar, .price-card, .post-card, .ind-tile, .value-item, .svc-box, .crm-mock, .mv-card, .eco-group').forEach(function(c){
    var max=c.classList.contains('crm-mock')?3:6;
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      c.style.transition='transform .12s ease-out';
      c.style.transform='perspective(900px) rotateX('+((.5-py)*max*2).toFixed(2)+'deg) rotateY('+((px-.5)*max*2).toFixed(2)+'deg) translateY(-4px)';
      c.style.setProperty('--sx',(px*100).toFixed(1)+'%');c.style.setProperty('--sy',(py*100).toFixed(1)+'%');
    });
    c.addEventListener('mouseleave',function(){
      c.style.transition='transform .6s cubic-bezier(.22,1,.36,1)';
      c.style.transform='';
      setTimeout(function(){c.style.transition=''},600);
    });
  });

  /* Cursor spotlight: soft glow that follows the pointer inside key surfaces */
  var targets=$('.hero, .page-header, .cta-band, footer, .ind-hero, .pillar-main, .price-card, .card, .svc-box, .ind-tile, .post-card');
  targets.forEach(function(t){
    var l=document.createElement('span');l.className='fx-spot';l.setAttribute('aria-hidden','true');
    if(getComputedStyle(t).position==='static')t.style.position='relative';
    t.insertBefore(l,t.firstChild);
    t.addEventListener('mousemove',function(e){
      var r=t.getBoundingClientRect();
      l.style.setProperty('--sx',(e.clientX-r.left)+'px');l.style.setProperty('--sy',(e.clientY-r.top)+'px');l.style.opacity='1';
    });
    t.addEventListener('mouseleave',function(){l.style.opacity='0'});
  });
})();
