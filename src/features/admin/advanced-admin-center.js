// VenuJEE Admin Operations & Monitoring Center (Clean Edition — Chapter/Test Adder Removed)
// Focuses on Live Telemetry, Security, Notifications, Site Control, Performance, Errors, Backup & Audit.
(function () {
  'use strict';
  var MODULES = [
    { id: 'overview', icon: '📊', title: '1. Live Telemetry', grp: 'Core' },
    { id: 'notifications', icon: '🔔', title: '2. Notifications', grp: 'Engage' },
    { id: 'security', icon: '🔐', title: '3. Security & Bans', grp: 'System' },
    { id: 'control', icon: '⚙️', title: '4. Site Control', grp: 'System' },
    { id: 'performance', icon: '⚡', title: '5. Performance', grp: 'Ops' },
    { id: 'errors', icon: '🚨', title: '6. Error Monitor', grp: 'Ops' },
    { id: 'backup', icon: '💾', title: '7. Backup / Export', grp: 'Ops' },
    { id: 'health', icon: '💚', title: '8. System Health', grp: 'Ops' },
    { id: 'audit', icon: '📜', title: '9. Audit Log', grp: 'System' }
  ];

  var STORE_KEY = 'venujee.admin.ops.v2';
  var defaultState = {
    site: {
      name: 'VenuJEE',
      maintenance: false,
      defaultLang: 'hi',
      features: { aiTutor: true, mockTests: true, models3d: true, diagrams2d: true, guestMode: true }
    },
    notifications: [],
    blockedUids: [],
    errors: [],
    audit: []
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      var parsed = JSON.parse(raw);
      return Object.assign({}, defaultState, parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }
  function saveState(st) { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderAdminCenter(container, opts) {
    if (!container) return;
    opts = opts || {};
    var db = opts.db || (window.VENU_FIREBASE && window.VENU_FIREBASE.db);
    var adminEmail = opts.adminEmail || 'Admin';
    var st = loadState();
    var activeMod = 'overview';

    function logAudit(action, target) {
      st.audit.unshift({ ts: new Date().toLocaleTimeString(), actor: adminEmail, action: action, target: target || 'System' });
      st.audit = st.audit.slice(0, 60);
      saveState(st);
    }

    container.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.06);font-family:system-ui,-apple-system,sans-serif">' +
        '<div style="background:#0f172a;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
          '<div><b style="font-size:15px">🛡️ VenuJEE Operations & Security Console</b><div style="font-size:11.5px;color:#94a3b8">Live Monitoring · Security · Site Controls · Audit</div></div>' +
          '<span style="font-size:11.5px;background:#1e293b;padding:4px 10px;border-radius:999px;color:#38bdf8">Admin: ' + esc(adminEmail) + '</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:210px 1fr;min-height:360px">' +
          '<aside id="vj-adm-nav" style="background:#f8fafc;border-right:1px solid #e2e8f0;padding:10px;display:grid;gap:4px;align-content:start"></aside>' +
          '<main id="vj-adm-main" style="padding:16px;overflow:auto"></main>' +
        '</div>' +
      '</div>';

    var nav = container.querySelector('#vj-adm-nav');
    var main = container.querySelector('#vj-adm-main');

    function renderNav() {
      nav.innerHTML = MODULES.map(function (m) {
        var on = m.id === activeMod;
        return '<button data-mod="' + m.id + '" style="text-align:left;padding:8px 10px;border-radius:8px;border:1px solid ' + (on ? '#2563eb' : 'transparent') + ';background:' + (on ? '#eff6ff' : 'transparent') + ';color:' + (on ? '#1d4ed8' : '#334155') + ';font:600 12.5px system-ui;cursor:pointer">' + m.icon + ' ' + m.title + '</button>';
      }).join('');
      nav.querySelectorAll('[data-mod]').forEach(function (b) {
        b.onclick = function () { activeMod = b.getAttribute('data-mod'); renderNav(); renderMod(); };
      });
    }

    function renderMod() {
      var live = window.VENU_ADMIN_LIVE || {};
      if (activeMod === 'overview') {
        main.innerHTML =
          '<h3 style="margin:0 0 12px">📊 Live Platform Telemetry</h3>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px">' +
            '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:12px"><small>Total Students (Reg + Guest)</small><div style="font-size:22px;font-weight:800">' + (live.totalAll || 0) + '</div></div>' +
            '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px"><small>Today Visitors / Active Now</small><div style="font-size:22px;font-weight:800">' + (live.todayVisitors || 0) + ' / ' + (live.activeNow || 0) + '</div></div>' +
            '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:12px"><small>Last 7 Days / Avg Time</small><div style="font-size:22px;font-weight:800">' + (live.weekVisitors || 0) + ' · ' + esc(live.avgTimeStr || '0m') + '</div></div>' +
            '<div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:12px"><small>Total Pages Read</small><div style="font-size:22px;font-weight:800">' + (live.totalPagesRead || 0) + '</div></div>' +
            '<div style="background:#fef3c7;border:1px solid #fde68a;border-radius:12px;padding:12px"><small>Total Tests Given</small><div style="font-size:22px;font-weight:800">' + (live.totalTests || 0) + '</div></div>' +
            '<div style="background:#f3e8ff;border:1px solid #d8b4fe;border-radius:12px;padding:12px"><small>Total Time Spent</small><div style="font-size:22px;font-weight:800">' + esc(live.totalTimeStr || '0m') + '</div></div>' +
          '</div>' +
          '<p style="margin:14px 0 0;font-size:12.5px;color:#475569">Use the User Inspector above to view per-user page history, session duration, test attempts, comments, and help requests.</p>';
      } else if (activeMod === 'notifications') {
        main.innerHTML =
          '<h3 style="margin:0 0 10px">🔔 Push Site Notification</h3>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
            '<input id="nt-txt" placeholder="Notification message..." style="flex:1;min-width:200px;padding:8px;border:1px solid #cbd5e1;border-radius:8px">' +
            '<button id="nt-send" class="btn pri" type="button">Send</button>' +
          '</div>' +
          (st.notifications.length ? st.notifications.map(function (n) {
            return '<div style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:13px"><b>' + esc(n.date) + '</b> · ' + esc(n.text) + '</div>';
          }).join('') : '<p style="color:#64748b;font-size:13px">No notifications sent in this session.</p>');
        main.querySelector('#nt-send').onclick = function () {
          var v = (main.querySelector('#nt-txt').value || '').trim();
          if (!v) return;
          st.notifications.unshift({ text: v, date: new Date().toLocaleString() });
          saveState(st);
          logAudit('Sent notification', v);
          if (db && window.firebase) {
            db.collection('settings').doc('announcement').set({ text: v, active: true, updatedAt: window.firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(function () {});
          }
          renderMod();
        };
      } else if (activeMod === 'security') {
        main.innerHTML =
          '<h3 style="margin:0 0 10px">🔐 Security & Blocked UIDs</h3>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
            '<input id="sec-uid" placeholder="Paste User UID to block/unblock..." style="flex:1;min-width:220px;padding:8px;border:1px solid #cbd5e1;border-radius:8px">' +
            '<button id="sec-ban" class="btn pri" type="button">Block UID</button>' +
          '</div>' +
          (st.blockedUids.length ? st.blockedUids.map(function (u, i) {
            return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid #fecaca;background:#fef2f2;border-radius:8px;margin-bottom:6px"><code>' + esc(u) + '</code><button data-unban="' + i + '" class="btn sm" type="button">Unblock</button></div>';
          }).join('') : '<p style="color:#64748b;font-size:13px">No blocked UIDs.</p>');
        main.querySelector('#sec-ban').onclick = function () {
          var u = (main.querySelector('#sec-uid').value || '').trim();
          if (!u) return;
          if (st.blockedUids.indexOf(u) === -1) st.blockedUids.push(u);
          saveState(st);
          logAudit('Blocked UID', u);
          if (db) db.collection('users').doc(u).set({ blocked: true }, { merge: true }).catch(function () {});
          renderMod();
        };
        main.querySelectorAll('[data-unban]').forEach(function (b) {
          b.onclick = function () {
            var idx = parseInt(b.getAttribute('data-unban'), 10);
            var u = st.blockedUids.splice(idx, 1)[0];
            saveState(st);
            logAudit('Unblocked UID', u);
            if (db && u) db.collection('users').doc(u).set({ blocked: false }, { merge: true }).catch(function () {});
            renderMod();
          };
        });
      } else if (activeMod === 'control') {
        var f = st.site.features || {};
        main.innerHTML =
          '<h3 style="margin:0 0 10px">⚙️ Site Feature Toggles</h3>' +
          '<div style="display:grid;gap:8px;max-width:420px">' +
            '<label style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px"><span>Maintenance Mode</span><input type="checkbox" data-feat="maintenance" ' + (st.site.maintenance ? 'checked' : '') + '></label>' +
            '<label style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px"><span>Guest Access Allowed</span><input type="checkbox" data-feat="guestMode" ' + (f.guestMode !== false ? 'checked' : '') + '></label>' +
            '<label style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px"><span>AI Tutor Enabled</span><input type="checkbox" data-feat="aiTutor" ' + (f.aiTutor !== false ? 'checked' : '') + '></label>' +
            '<label style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid #e2e8f0;border-radius:8px"><span>3D Models Enabled</span><input type="checkbox" data-feat="models3d" ' + (f.models3d !== false ? 'checked' : '') + '></label>' +
          '</div>';
        main.querySelectorAll('[data-feat]').forEach(function (cb) {
          cb.onchange = function () {
            var k = cb.getAttribute('data-feat');
            if (k === 'maintenance') st.site.maintenance = cb.checked;
            else st.site.features[k] = cb.checked;
            saveState(st);
            logAudit('Toggled ' + k + ' = ' + cb.checked, 'Site Control');
          };
        });
      } else if (activeMod === 'performance') {
        var mem = (performance && performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB' : 'N/A';
        var navT = (performance && performance.timing) ? Math.max(0, performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart) + ' ms' : 'N/A';
        main.innerHTML = '<h3 style="margin:0 0 10px">⚡ Runtime Performance</h3><ul style="line-height:1.8;font-size:13.5px"><li><b>JS Heap Used:</b> ' + mem + '</li><li><b>DOM Load Time:</b> ' + navT + '</li><li><b>Loaded Chapters:</b> ' + ((window.VENU_CHAPTERS_DATA || []).length) + '</li></ul>';
      } else if (activeMod === 'errors') {
        main.innerHTML = '<h3 style="margin:0 0 10px">🚨 Runtime Error Monitor</h3>' + (st.errors.length ? st.errors.map(function (e) { return '<div style="padding:8px;border:1px solid #fecaca;border-radius:8px;margin-bottom:6px;font-size:12.5px"><b>' + esc(e.ts) + '</b>: ' + esc(e.msg) + '</div>'; }).join('') : '<p style="color:#16a34a;font-weight:600">✓ Zero runtime errors captured.</p>');
      } else if (activeMod === 'backup') {
        main.innerHTML = '<h3 style="margin:0 0 10px">💾 Export Admin Ops Snapshot</h3><button id="bk-dl" class="btn pri" type="button">⬇ Download JSON Snapshot</button>';
        main.querySelector('#bk-dl').onclick = function () {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([JSON.stringify({ ops: st, live: live }, null, 2)], { type: 'application/json' }));
          a.download = 'venujee-admin-snapshot.json';
          a.click();
          logAudit('Exported admin snapshot', 'Backup');
        };
      } else if (activeMod === 'health') {
        main.innerHTML = '<h3 style="margin:0 0 10px">💚 System Health</h3><ul style="line-height:1.8;font-size:13.5px"><li><b>Firebase Firestore:</b> ' + (db ? 'Connected ✓' : 'Offline') + '</li><li><b>Tracking Engine (VENU_DATA):</b> ' + (window.VENU_DATA ? 'Active (30s heartbeat + Page Tracker) ✓' : 'Inactive') + '</li><li><b>Online Status:</b> ' + (navigator.onLine ? 'Online ✓' : 'Offline') + '</li></ul>';
      } else if (activeMod === 'audit') {
        main.innerHTML = '<h3 style="margin:0 0 10px">📜 Admin Audit Log</h3>' + (st.audit.length ? st.audit.map(function (a) { return '<div style="padding:6px 10px;border-bottom:1px solid #e2e8f0;font-size:12.5px"><b>' + esc(a.ts) + '</b> · ' + esc(a.action) + ' <small style="color:#64748b">(' + esc(a.target) + ')</small></div>'; }).join('') : '<p style="color:#64748b;font-size:13px">No actions recorded yet.</p>');
      }
    }

    renderNav();
    renderMod();
  }

  if (typeof window !== 'undefined') {
    window.VENU_ADMIN_CENTER = {
      render: renderAdminCenter,
      modules: MODULES
    };
  }
})();
