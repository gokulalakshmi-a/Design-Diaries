/* ==========================================================================
   DESIGN DIARIES — MAIN.JS
   Sticky navbar, mobile menu, typing effect, scroll reveal, counters,
   gallery filter + lightbox, smooth scroll, ripple, back-to-top, lazy load
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR
     ------------------------------------------------------------------------ */
  var navbar = document.querySelector('.navbar');
  function handleNavScroll(){
    if (!navbar) return;
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ------------------------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  var hamburger = document.querySelector('.hamburger');
  var navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ACTIVE NAV LINK HIGHLIGHT (based on current page)
     ------------------------------------------------------------------------ */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ------------------------------------------------------------------------
     4. TYPING EFFECT (hero heading highlight word)
     ------------------------------------------------------------------------ */
  var typeTarget = document.querySelector('.typing-target');
  if (typeTarget) {
    var words = JSON.parse(typeTarget.getAttribute('data-words') || '["Businesses"]');
    var wordIndex = 0, charIndex = 0, deleting = false;

    function typeLoop() {
      var currentWord = words[wordIndex];
      if (!deleting) {
        charIndex++;
        typeTarget.textContent = currentWord.substring(0, charIndex);
        if (charIndex === currentWord.length) {
          deleting = true;
          setTimeout(typeLoop, 1600);
          return;
        }
      } else {
        charIndex--;
        typeTarget.textContent = currentWord.substring(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      setTimeout(typeLoop, deleting ? 45 : 85);
    }
    setTimeout(typeLoop, 900);
  }

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL (IntersectionObserver)
     ------------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale');
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* Ink underline reveal on headings */
  var underlines = document.querySelectorAll('.ink-underline');
  if ('IntersectionObserver' in window && underlines.length) {
    var underlineObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          underlineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    underlines.forEach(function (el) { underlineObserver.observe(el); });
  } else {
    underlines.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ------------------------------------------------------------------------
     6. COUNTER ANIMATION (project statistics)
     ------------------------------------------------------------------------ */
  var counters = document.querySelectorAll('.stat-number[data-count]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
        el.classList.add('counted');
      }
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ------------------------------------------------------------------------
     7. GALLERY FILTER
     ------------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var gallerySections = document.querySelectorAll('[data-gallery-section]');

  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        gallerySections.forEach(function (section) {
          var sectionType = section.getAttribute('data-gallery-section');
          var show = (filter === 'all' || filter === sectionType);
          section.style.display = show ? '' : 'none';
          if (show) {
            var items = section.querySelectorAll('.gallery-item');
            items.forEach(function (item, i) {
              item.style.animation = 'none';
              void item.offsetWidth;
              item.style.animation = 'slideUp 0.55s ' + (i * 0.06) + 's ' + 'cubic-bezier(0.22,1,0.36,1) backwards';
            });
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. IMAGE / GALLERY LIGHTBOX POPUP
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById('lightbox');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxDesc = document.getElementById('lightboxDesc');
  var lightboxIconWrap = document.getElementById('lightboxIconWrap');
  var lightboxClose = document.querySelector('.lightbox-close');

  document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (!lightbox) return;
      var title = trigger.getAttribute('data-title') || '';
      var desc = trigger.getAttribute('data-desc') || '';
      var iconHTML = trigger.querySelector('svg') ? trigger.querySelector('svg').outerHTML : '';

      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      if (lightboxIconWrap) lightboxIconWrap.innerHTML = iconHTML;

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ------------------------------------------------------------------------
     9. BUTTON RIPPLE EFFECT
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      var size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 650);
    });
  });

  /* ------------------------------------------------------------------------
     10. BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     11. SMOOTH SCROLL FOR ANCHOR LINKS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = target.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. LAZY LOADING (native + fallback observer for background SVGs)
     ------------------------------------------------------------------------ */
  var lazyImgs = document.querySelectorAll('img[loading="lazy"]');
  if ('loading' in HTMLImageElement.prototype) {
    lazyImgs.forEach(function (img) {
      if (img.dataset.src) img.src = img.dataset.src;
    });
  } else if ('IntersectionObserver' in window) {
    var lazyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          lazyObserver.unobserve(img);
        }
      });
    });
    lazyImgs.forEach(function (img) { lazyObserver.observe(img); });
  }

  /* ------------------------------------------------------------------------
     13. PAGE TRANSITION ON INTERNAL LINK CLICK
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      var isSameTab = link.target !== '_blank';
      if (isSameTab && href && !href.startsWith('http')) {
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(function () { window.location.href = href; }, 320);
      }
    });
  });

});
