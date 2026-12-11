/* FixIt — Authentication & Role Guard (classic script) */
(function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDashboardPath(role, root) {
    if (role === 'provider') return root + 'naveen/provider-dashboard.html';
    if (role === 'admin') return root + 'nitin/admin.html';
    return root + 'naveen/my-bookings.html';
  }

  window.FixItAuth = {
    escapeHtml: escapeHtml,

    getCurrentUser: function () {
      return window.FixItData.getSession();
    },

    login: function (email, password) {
      var user = window.FixItData.findUserByEmail(email);
      if (!user || user.password !== password) {
        return { ok: false, error: 'Invalid email or password.' };
      }
      window.FixItData.setSession(user);
      return { ok: true, user: window.FixItData.getSession() };
    },

    signup: function (payload) {
      var existing = window.FixItData.findUserByEmail(payload.email);
      if (existing) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      var role = payload.role === 'provider' ? 'provider' : 'customer';
      var user = window.FixItData.createUser({
        name: payload.name,
        email: payload.email,
        password: payload.password,
        role: role,
        area: payload.area || 'Indiranagar',
        phone: payload.phone || '+91 98450 00000'
      });

      // Provider accounts start unapproved until an admin verifies them
      if (role === 'provider') {
        var skills = (payload.skills || '')
          .split(',')
          .map(function (s) { return s.trim(); })
          .filter(Boolean);
        var pro = window.FixItData.addProvider({
          userId: user.id,
          name: user.name,
          category: payload.category || 'Electrician',
          area: user.area,
          price: payload.price || 299,
          experience: payload.experience || 2,
          skills: skills
        });
        window.FixItData.updateUser(user.id, { providerId: pro.id });
        user.providerId = pro.id;
      }

      window.FixItData.setSession(user);
      return { ok: true, user: window.FixItData.getSession() };
    },

    logout: function (root) {
      window.FixItData.clearSession();
      window.location.href = (root || '') + 'nikhith/index.html';
    },

    getDashboardPath: getDashboardPath,

    // Redirect unauthenticated users to login and block mismatched roles
    requireRole: function (allowedRoles, root, containerEl) {
      var user = window.FixItData.getSession();
      var prefix = root || '../';
      if (!user) {
        var nextUrl = encodeURIComponent(window.location.href);
        window.location.href = prefix + 'neetushree/login.html?next=' + nextUrl;
        return null;
      }
      if (allowedRoles && allowedRoles.indexOf(user.role) === -1) {
        if (containerEl) {
          containerEl.innerHTML =
            '<div class="surface-card" style="max-width:560px;margin:48px auto;text-align:center;">' +
              '<p class="eyebrow">Access restricted</p>' +
              '<h2 style="margin:8px 0 12px;font-size:28px;">This page is for ' + escapeHtml(allowedRoles.join(' or ')) + ' accounts</h2>' +
              '<p style="color:var(--muted);margin-bottom:24px;">You are signed in as <strong>' + escapeHtml(user.name) + '</strong> (' + escapeHtml(user.role) + ').</p>' +
              '<a class="btn-pill" href="' + getDashboardPath(user.role, prefix) + '">Go to your dashboard</a>' +
            '</div>';
        }
        return null;
      }
      return user;
    }
  };
})();
