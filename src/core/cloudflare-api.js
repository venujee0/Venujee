/* VenuJEE Cloudflare API client. */
(function (w) {
  'use strict';
  var API_ORIGIN = 'https://venujee-api-dev.venujee0.workers.dev';
  var TOKEN_KEY = 'venujee.api.session.v1';
  function readToken() { try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch (_) { return ''; } }
  function writeToken(token) { try { if (token) sessionStorage.setItem(TOKEN_KEY, token); else sessionStorage.removeItem(TOKEN_KEY); } catch (_) {} }
  function request(path, options) {
    options = options || {};
    var headers = Object.assign({ Accept: 'application/json' }, options.headers || {});
    var token = readToken();
    if (token) headers.Authorization = 'Bearer ' + token;
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(API_ORIGIN + path, {
      method: options.method || 'GET', headers: headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      credentials: 'omit', cache: 'no-store'
    }).then(function (response) {
      return response.text().then(function (raw) {
        var data = {};
        try { data = raw ? JSON.parse(raw) : {}; } catch (_) { data = { message: 'Invalid API response' }; }
        if (!response.ok) {
          var error = new Error(data.message || data.error || ('API request failed (' + response.status + ')'));
          error.status = response.status; error.code = data.error || 'API_ERROR'; throw error;
        }
        return data;
      });
    });
  }
  var api = {
    origin: API_ORIGIN, request: request, token: readToken, clearSession: function () { writeToken(''); },
    register: function (input) { return request('/api/v1/auth/register', { method: 'POST', body: input }).then(function (r) { if (r.token) writeToken(r.token); return r; }); },
    login: function (email, password) { return request('/api/v1/auth/login', { method: 'POST', body: { email: email, password: password } }).then(function (r) { if (r.token) writeToken(r.token); return r; }); },
    loginWithGoogle: function (idToken) { return request('/api/v1/auth/google', { method: 'POST', body: { idToken: idToken } }).then(function (r) { if (r.token) writeToken(r.token); return r; }); },
    me: function () { return request('/api/v1/auth/me'); },
    logout: function () { return request('/api/v1/auth/logout', { method: 'POST', body: {} }).finally(function () { writeToken(''); }); },
    getProfile: function () { return request('/api/v1/profile'); },
    updateProfile: function (input) { return request('/api/v1/profile', { method: 'PATCH', body: input }); },
    recordActivity: function (eventType, details) { return request('/api/v1/activity', { method: 'POST', body: { eventType: eventType, details: details || {} } }); },
    getMyActivity: function () { return request('/api/v1/my/activity'); },
    getMyXp: function () { return request('/api/v1/my/xp'); },
    getMyDoubts: function () { return request('/api/v1/my/doubts'); },
    addDoubt: function (input) { return request('/api/v1/my/doubts', { method: 'POST', body: input }); },
    deleteDoubt: function (id) { return request('/api/v1/my/doubts/' + encodeURIComponent(id), { method: 'DELETE' }); },
    getNotifications: function () { return request('/api/v1/notifications'); },
    sendFeedback: function (category, message) { return request('/api/v1/feedback', { method: 'POST', body: { category: category, message: message } }); },
    sendHelpRequest: function (subject, message) { return request('/api/v1/help-requests', { method: 'POST', body: { subject: subject, message: message } }); },
    sendReport: function (reportType, details, targetType, targetId) { return request('/api/v1/reports', { method: 'POST', body: { reportType: reportType, details: details, targetType: targetType || null, targetId: targetId || null } }); },
    getMyAttempts: function (limit) { return request('/api/v1/my/attempts?limit=' + encodeURIComponent(limit || 50)); },
    getAdminOverview: function () { return request('/api/v1/admin/overview'); },
    getAdminUsers: function (limit, offset, query) {
      var u = '/api/v1/admin/users?limit=' + encodeURIComponent(limit || 100) + '&offset=' + encodeURIComponent(offset || 0);
      if (query) u += '&q=' + encodeURIComponent(query);
      return request(u);
    },
    updateAdminUser: function (id, patch) { return request('/api/v1/admin/users/' + encodeURIComponent(id), { method: 'PATCH', body: patch }); },
    getAdminQueues: function () { return request('/api/v1/admin/queues'); },
    getAdminActivity: function () { return request('/api/v1/admin/activity'); },
    updateAdminQueue: function (type, id, status) { return request('/api/v1/admin/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'PATCH', body: { status: status } }); },
    deleteAdminItem: function (type, id) { return request('/api/v1/admin/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'DELETE' }); },
    sendAdminNotification: function (title, body, userId) { return request('/api/v1/admin/notifications', { method: 'POST', body: { title: title, body: body, userId: userId || null } }); },
    setAdminBanner: function (text, active) { return request('/api/v1/admin/banner', { method: 'POST', body: { text: text, active: !!active } }); },
    getPublicCms: function () { return request('/api/v1/cms/public'); },
    getAdminAnalytics: function () { return request('/api/v1/admin/analytics'); },
    getAdminCmsAll: function () { return request('/api/v1/admin/cms/all'); },
    saveAdminPaper: function (payload) { return request('/api/v1/admin/cms/papers', { method: 'POST', body: payload }); },
    toggleAdminPaper: function (id, status) { return request('/api/v1/admin/cms/papers/' + encodeURIComponent(id), { method: 'PATCH', body: { status: status } }); },
    deleteAdminPaper: function (id) { return request('/api/v1/admin/cms/papers/' + encodeURIComponent(id), { method: 'DELETE' }); },
    deleteAdminQuestion: function (id) { return request('/api/v1/admin/cms/questions/' + encodeURIComponent(id), { method: 'DELETE' }); },
    saveAdminChapter: function (payload) { return request('/api/v1/admin/cms/chapters', { method: 'POST', body: payload }); },
    deleteAdminChapter: function (id) { return request('/api/v1/admin/cms/chapters/' + encodeURIComponent(id), { method: 'DELETE' }); },
    saveAdminSettings: function (payload) { return request('/api/v1/admin/settings', { method: 'POST', body: payload }); },
    adjustAdminUserXp: function (id, amount, reason) { return request('/api/v1/admin/users/' + encodeURIComponent(id) + '/xp', { method: 'POST', body: { amount: amount, reason: reason || 'Admin adjustment' } }); },
    health: function () { return request('/api/v1/health'); }
  };
  w.VENU_CLOUDFLARE_API = api;
})(window);
