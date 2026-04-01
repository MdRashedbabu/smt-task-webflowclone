

(function () {
  'use strict';


  document.documentElement.classList.add('nx-js-ready');


  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var delay = entry.target.getAttribute('data-nx-delay');
        if (delay) {
          entry.target.style.animationDelay = delay + 'ms';
        }
        entry.target.classList.add('nx-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-nx-anim]').forEach(function (el) {
    observer.observe(el);
  });


  var navbar = document.getElementById('nx-main-nav');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        navbar.classList.add('nx-scrolled');
      } else {
        navbar.classList.remove('nx-scrolled');
      }
    }, { passive: true });
  }


  document.querySelectorAll('.nx-faq-trigger').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.parentElement;
      var isActive = item.classList.contains('active');


      document.querySelectorAll('.nx-faq-item.active').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('active');
          var icon = openItem.querySelector('.nx-faq-plus');
          if (icon) icon.textContent = '+';
        }
      });


      item.classList.toggle('active', !isActive);
      var icon = button.querySelector('.nx-faq-plus');
      if (icon) icon.textContent = isActive ? '+' : '−';
    });
  });



  var floaters = document.querySelectorAll('.nx-ov-float');
  if (floaters.length > 0) {
    var targetX = 0, targetY = 0;
    var currentX = 0, currentY = 0;

    document.addEventListener('mousemove', function (e) {
      targetX = (window.innerWidth / 2 - e.clientX) / 55;
      targetY = (window.innerHeight / 2 - e.clientY) / 55;
    }, { passive: true });

    function loopParallax() {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;

      floaters.forEach(function (el, i) {
        var dir = i % 2 === 0 ? 1 : -1;
        el.style.marginLeft = (currentX * dir * 0.5) + 'px';
        el.style.marginTop = (currentY * dir * 0.35) + 'px';
      });

      requestAnimationFrame(loopParallax);
    }
    loopParallax();
  }


  var dash = document.querySelector('.nx-dash-wrapper');
  if (dash) {
    var dashSection = dash.closest('.nx-dashboard-section');
    var dashVisible = false;

    var dashObserver = new IntersectionObserver(function (entries) {
      dashVisible = entries[0].isIntersecting;
      if (!dashVisible) {
        dash.style.transform = '';
      }
    }, { threshold: 0.3 });

    dashObserver.observe(dash);

    if (dashSection) {
      dashSection.addEventListener('mousemove', function (e) {
        if (!dashVisible) return;
        var rect = dash.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var rotY = ((e.clientX - cx) / rect.width) * 5;
        var rotX = -((e.clientY - cy) / rect.height) * 2.5;
        dash.style.transform = 'perspective(1400px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.01)';
        dash.style.transition = 'transform 0.08s ease-out';
      }, { passive: true });

      dashSection.addEventListener('mouseleave', function () {
        dash.style.transform = '';
        dash.style.transition = 'transform 0.7s ease-out';
      });
    }
  }



  var heroTitle = document.querySelector('.nx-main-title');
  if (heroTitle) {
    var style = document.createElement('style');
    style.textContent = '@keyframes nxBlink{0%,100%{opacity:1}50%{opacity:0}}';
    document.head.appendChild(style);

    var cursor = document.createElement('span');
    cursor.style.cssText = [
      'display:inline-block',
      'width:3px',
      'height:0.75em',
      'background:#29c26f',
      'margin-left:6px',
      'vertical-align:middle',
      'border-radius:2px',
      'animation:nxBlink 1.1s step-end infinite'
    ].join(';');

    heroTitle.appendChild(cursor);

    // Fade out cursor after 2.8s
    setTimeout(function () {
      cursor.style.transition = 'opacity 0.5s ease';
      cursor.style.opacity = '0';
      setTimeout(function () { cursor.remove(); }, 500);
    }, 2800);
  }


  var form = document.querySelector('.nx-newsletter-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.nx-newsletter-btn');
      var input = form.querySelector('.nx-newsletter-input');
      if (!input || !input.value.trim()) return;

      var orig = btn.textContent;
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#29c26f';
      btn.style.color = '#fff';
      input.value = '';

      setTimeout(function () {
        btn.textContent = orig;
        btn.style.background = '';
        btn.style.color = '';
      }, 3000);
    });
  }



  var dashWrap = document.querySelector('.nx-dash-wrapper');
  if (dashWrap) {
    var scrollObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        dashWrap.classList.add('nx-visible');
        scrollObserver.unobserve(dashWrap);
      }
    }, { threshold: 0.2 });
    scrollObserver.observe(dashWrap);
  }

})();