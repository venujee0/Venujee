/* VenuJEE Cloudflare API client.
 * API origin is the stable workers.dev hostname; secrets never belong here.
 * Auth migration must use this client before Firebase SDKs can be removed.
 */
(function (w) {
  'use strict';
  var API_ORIGIN = 'https://venujee-api-dev.venujee0.workers.dev';
  var TOKEN_KEY = 'venujee.api.session.v1';

  function readToken() {
    try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch (_) { return ''; }
  }
  function writeToken(token) {
    try {
      if (token) sessionStorage.setItem(TOKEN_KEY, token);
      else sessionStorage.removeItem(TOKEN_KEY);
    } catch (_) {}
  }
  function request(path, options) {
    options = options || {};
    var headers = Object.assign({ 'Accept': 'application/json' }, options.headers || {});
    var token = readToken();
    if (token) headers.Authorization = 'Bearer ' + token;
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    return fetch(API_ORIGIN + path, {
      method: options.method || 'GET',
      headers: headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      credentials: 'omit',
      cache: 'no-store'
    }).then(function (response) {
      return response.text().then(function (raw) {
        var data = {};
        try { data = raw ? JSON.parse(raw) : {}; } catch (_) { data = { message: 'Invalid API response' }; }
        if (!response.ok) {
          var error = new Error(data.message || data.error || ('API request failed (' + response.status + ')'));
          error.status = response.status;
          error.code = data.error || 'API_ERROR';
          throw error;
        }
        return data;
      });
    });
  }
  var api = {
    origin: API_ORIGIN,
    request: request,
    token: readToken,
    clearSession: function () { writeToken(''); },
    setSession: function (token) { writeToken(token); },
    register: function (input) {
      return request('/api/v1/auth/register', { method: 'POST', body: input }).then(function (result) {
        if (result.token) writeToken(result.token);
        return result;
      });
    },
    login: function (email, password) {
      return request('/api/v1/auth/login', { method: 'POST', body: { email: email, password: password } }).then(function (result) {
        if (result.token) writeToken(result.token);
        return result;
      });
    },
    me: function () { return request('/api/v1/auth/me'); },
    logout: function () {
      return request('/api/v1/auth/logout', { method: 'POST', body: {} }).finally(function () { writeToken(''); });
    },
    getProfile: function () { return request('/api/v1/profile'); },
    updateProfile: function (input) { return request('/api/v1/profile', { method: 'PATCH', body: input }); },
    recordActivity: function (eventType, details) {
      return request('/api/v1/activity', { method: 'POST', body: { eventType: eventType, details: details || {} } });
    },
    sendFeedback: function (category, message) {
      return request('/api/v1/feedback', { method: 'POST', body: { category: category, message: message } });
    },
    sendHelpRequest: function (subject, message) {
      return request('/api/v1/help-requests', { method: 'POST', body: { subject: subject, message: message } });
    },
    sendReport: function (reportType, details, targetType, targetId) {
      return request('/api/v1/reports', { method: 'POST', body: {
        reportType: reportType, details: details, targetType: targetType || null, targetId: targetId || null
      } });
    },
    getMyAttempts: function (limit) {
      return request('/api/v1/my/attempts?limit=' + encodeURIComponent(limit || 30));
    },
    health: function () { return request('/api/v1/health'); }
  };
  w.VENU_CLOUDFLARE_API = api;
})(window);
