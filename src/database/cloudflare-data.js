/* VenuJEE activity and profile adapter. All registered-user writes use Cloudflare API. */
(function (w, d) {
  'use strict';
  var api = w.VENU_CLOUDFLARE_API;
  if (!api) { console.error('VenuJEE Cloudflare API client is unavailable'); return; }
  var lastRoute = '';
  function pageInfo() {
    var route = ((w.location && w.location.hash) || '#home').replace(/^#/, '') || 'home';
    var h = d.querySelector('h1, .topic-head h2, .bk-head h2');
    return { route: route.slice(0, 120), title: (h && h.textContent || route).trim().slice(0, 100) };
  }
  function recordEvent(type, details) {
    var allowed = { page_view: 1, profile_confirmed: 1, study_opened: 1, test_started: 1, test_submitted: 1 };
    if (!api.token() || !allowed[type]) return Promise.resolve(false);
    return api.recordActivity(type, details || {}).catch(function (e) { console.warn('Activity sync unavailable:', e.message); return false; });
  }
  function saveProfile(user, profile) {
    if (!user || user.isGuest) return Promise.resolve(profile);
    return api.updateProfile({ displayName: String(profile.name || '').trim(), classLevel: Number(profile.class) }).then(function (r) {
      return recordEvent('profile_confirmed', { classLevel: Number(profile.class) }).then(function () { return r.user; });
    });
  }
  function startSession(user) {
    if (!user || user.isGuest) return Promise.resolve(null);
    return recordEvent('study_opened', pageInfo()).then(function () { return 'cloudflare-session'; });
  }
  function endSession() { return Promise.resolve(true); }
  function trackPageView(route, title) {
    var r = String(route || pageInfo().route);
    if (r === lastRoute) return Promise.resolve(false);
    lastRoute = r;
    return recordEvent('page_view', { route: r.slice(0, 120), title: String(title || pageInfo().title).slice(0, 100) });
  }
  function recordAttempt(kind, payload) {
    if (!api.token()) return Promise.reject(new Error('Sign in to save test attempts.'));
    if (kind === 'pyq') return api.request('/api/v1/pyq/attempts', { method: 'POST', body: payload || {} });
    var body = Object.assign({}, payload || {}, { kind: String(kind || 'mock') });
    return api.request('/api/v1/attempts', { method: 'POST', body: body });
  }
  w.addEventListener('hashchange', function () { w.setTimeout(function () { var p = pageInfo(); trackPageView(p.route, p.title); }, 150); });
  w.VENU_DATA = { saveProfile: saveProfile, startSession: startSession, endSession: endSession, recordAttempt: recordAttempt, recordEvent: recordEvent, trackPageView: trackPageView };
})(window, document);
