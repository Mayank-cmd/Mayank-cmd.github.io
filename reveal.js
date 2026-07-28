/* Reveal sections and animate charts as they scroll into view.
   Shared by every case study page. Fully disabled when the visitor
   has asked for reduced motion. */
(function(){
  'use strict';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.rv, figure');

  if (still || !('IntersectionObserver' in window)){
    targets.forEach(function(n){ n.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  targets.forEach(function(n){ io.observe(n); });
})();
