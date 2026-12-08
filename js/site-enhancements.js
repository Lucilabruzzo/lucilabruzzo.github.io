/* Shared UI enhancement: no editorial copy or link changes. */
(function () {
  function init() {
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a[href]').forEach(function(link) {
      var target = (link.getAttribute('href') || '').split('#')[0];
      if (target === page || (page === '' && target === 'index.html')) {
        link.setAttribute('aria-current','page');
      }
    });
    var targets = document.querySelectorAll(
      '.home-main .home-section, .home-main .area-card, main:not(.home-main) > section, main:not(.home-main) .card, main:not(.home-main) .blog-card'
    );
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08, rootMargin:'0px 0px 45px 0px'});
    targets.forEach(function(el) {
      // No disappearing content if scripts are blocked or unsupported.
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
