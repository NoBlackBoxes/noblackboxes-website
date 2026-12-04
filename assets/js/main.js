/* Shared scripts for every page of noblackboxes.org
   1. Mobile menu (hamburger button)
   2. Scroll fade-in for elements with class="reveal"
   Page-specific scripts stay in each page's own <script> block. */
(function () {
  // 1. Mobile menu
  var btn = document.querySelector('.hamburger');
  var menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    var setOpen = function (open) {
      btn.classList.toggle('open', open);
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', function () {
      setOpen(!menu.classList.contains('open'));
    });
    // close the menu when a link is clicked
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
  }

  // 2. Scroll fade-in
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('vis'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('vis');
    });
  }, { threshold: 0.08 });
  items.forEach(function (el) { observer.observe(el); });
})();
