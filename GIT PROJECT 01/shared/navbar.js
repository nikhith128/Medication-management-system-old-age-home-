/* FixIt — Shared Floating Pill Navbar & Black Footer (classic script) */
(function () {
  function initNavAndFooter(opts) {
    var root = (opts && opts.root) || '';
    var active = (opts && opts.active) || '';
    var user = window.FixItData ? window.FixItData.getSession() : null;
    var esc = window.FixItAuth ? window.FixItAuth.escapeHtml : function (s) { return String(s || ''); };

    var navTarget = document.getElementById('site-navbar');
    var footerTarget = document.getElementById('site-footer');

    var roleLinks = '';
    if (user) {
      if (user.role === 'customer') {
        roleLinks = '<a href="' + root + 'naveen/my-bookings.html" class="' + (active === 'bookings' ? 'active' : '') + '">My Bookings</a>';
      } else if (user.role === 'provider') {
        roleLinks =
          '<a href="' + root + 'naveen/provider-dashboard.html" class="' + (active === 'dashboard' ? 'active' : '') + '">Dashboard</a>' +
          '<a href="' + root + 'nitin/edit-profile.html" class="' + (active === 'edit-profile' ? 'active' : '') + '">Edit Profile</a>';
      } else if (user.role === 'admin') {
        roleLinks = '<a href="' + root + 'nitin/admin.html" class="' + (active === 'admin' ? 'active' : '') + '">Admin</a>';
      }
    }

    var desktopLinks =
      '<a href="' + root + 'neetushree/services.html" class="' + (active === 'services' ? 'active' : '') + '">Services</a>' +
      '<a href="' + root + 'nikhith/index.html#how-it-works">How it works</a>' +
      '<a href="' + root + 'naveen/about.html" class="' + (active === 'about' ? 'active' : '') + '">About</a>' +
      '<a href="' + root + 'naveen/contact.html" class="' + (active === 'contact' ? 'active' : '') + '">Contact</a>' +
      roleLinks;

    var desktopActions = '';
    if (user) {
      var firstName = esc(user.name.split(' ')[0]);
      var ctaHref = window.FixItAuth.getDashboardPath(user.role, root);
      var ctaLabel = user.role === 'customer' ? 'My bookings' : (user.role === 'provider' ? 'Dashboard' : 'Admin');
      desktopActions =
        '<span class="nav-user-pill"><span class="nav-role-dot" aria-hidden="true"></span>' + firstName + ' (' + esc(user.role) + ')</span>' +
        '<button type="button" class="nav-logout-btn js-nav-logout">Log out</button>' +
        '<a href="' + ctaHref + '" class="btn-pill btn-pill-sm">' + ctaLabel + ' &rarr;</a>';
    } else {
      desktopActions =
        '<a href="' + root + 'neetushree/login.html" class="nav-signin-link">Sign in</a>' +
        '<a href="' + root + 'neetushree/services.html" class="btn-pill btn-pill-sm">Book a service &rarr;</a>';
    }

    if (navTarget) {
      navTarget.innerHTML =
        '<header class="site-nav-wrap">' +
          '<nav class="site-nav-pill" aria-label="Primary navigation">' +
            '<a href="' + root + 'nikhith/index.html" class="nav-brand">' +
              '<span class="nav-brand-mark" aria-hidden="true">' +
                '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                  '<rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor"/>' +
                  '<rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" opacity="0.6"/>' +
                  '<rect x="2" y="9" width="12" height="5" rx="1" fill="currentColor"/>' +
                '</svg>' +
              '</span>' +
              '<span>fixit</span>' +
            '</a>' +
            '<div class="nav-links">' + desktopLinks + '</div>' +
            '<div class="nav-actions">' + desktopActions + '</div>' +
            '<button type="button" class="nav-mobile-toggle" id="nav-mobile-toggle" aria-expanded="false" aria-controls="mobile-menu-drawer" aria-label="Toggle navigation menu">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
                '<line x1="4" y1="7" x2="20" y2="7"></line>' +
                '<line x1="4" y1="12" x2="20" y2="12"></line>' +
                '<line x1="4" y1="17" x2="20" y2="17"></line>' +
              '</svg>' +
            '</button>' +
          '</nav>' +
          '<div class="mobile-menu-drawer" id="mobile-menu-drawer">' +
            '<div class="mobile-menu-links">' + desktopLinks + '</div>' +
            '<div class="mobile-menu-actions">' + desktopActions + '</div>' +
          '</div>' +
        '</header>';

      var toggleBtn = document.getElementById('nav-mobile-toggle');
      var drawer = document.getElementById('mobile-menu-drawer');
      if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', function () {
          var isOpen = drawer.classList.toggle('open');
          toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      }

      var logoutButtons = navTarget.querySelectorAll('.js-nav-logout');
      for (var i = 0; i < logoutButtons.length; i++) {
        logoutButtons[i].addEventListener('click', function () {
          window.FixItAuth.logout(root);
        });
      }
    }

    if (footerTarget) {
      footerTarget.innerHTML =
        '<footer class="site-footer">' +
          '<div class="container">' +
            '<div class="footer-grid">' +
              '<div class="footer-brand-col">' +
                '<a href="' + root + 'nikhith/index.html" class="footer-brand">fixit</a>' +
                '<p style="color:#8E8E96;font-size:13px;margin-top:12px;max-width:24ch;">Local electricians, plumbers and technicians across Bengaluru.</p>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Services</h4>' +
                '<ul>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=Electrician">Electrician</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=Plumber">Plumber</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=AC%20Repair">AC Repair</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=Carpenter">Carpenter</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=Painter">Painter</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?category=Appliance%20Repair">Appliance Repair</a></li>' +
                '</ul>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Platform</h4>' +
                '<ul>' +
                  '<li><a href="' + root + 'nikhith/index.html#how-it-works">How it works</a></li>' +
                  '<li><a href="' + root + 'neetushree/signup.html?role=provider">Join as a pro</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html">Browse pros</a></li>' +
                  '<li><a href="' + root + 'naveen/my-bookings.html">My bookings</a></li>' +
                '</ul>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Company</h4>' +
                '<ul>' +
                  '<li><a href="' + root + 'naveen/about.html">About us</a></li>' +
                  '<li><a href="' + root + 'naveen/contact.html">Contact</a></li>' +
                  '<li><a href="' + root + 'neetushree/login.html">Sign in</a></li>' +
                  '<li><a href="' + root + 'neetushree/signup.html">Create account</a></li>' +
                '</ul>' +
              '</div>' +
              '<div class="footer-col">' +
                '<h4>Bengaluru</h4>' +
                '<ul>' +
                  '<li><a href="' + root + 'neetushree/services.html?area=Indiranagar">Indiranagar</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?area=Koramangala">Koramangala</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?area=HSR%20Layout">HSR Layout</a></li>' +
                  '<li><a href="' + root + 'neetushree/services.html?area=Jayanagar">Jayanagar</a></li>' +
                '</ul>' +
              '</div>' +
            '</div>' +
            '<div class="footer-bottom">' +
              '<span>&copy; 2026 FixIt Bengaluru. College project by 5 students.</span>' +
              '<span>Pay technician directly after job completion.</span>' +
            '</div>' +
          '</div>' +
        '</footer>';
    }
  }

  window.FixItNav = {
    init: initNavAndFooter
  };
})();
