(function () {
  'use strict';

  var USER_CACHE_KEY = '__MARINA_ACTIVE_USER_CACHE__';

  function safeParseJSON(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  var SLOT_BRANCHES = [
    { id: 1, name: 'MARINA CENTRAL OFFICE (MANILA)', address: 'A. Bonifacio Drive, Port Area, Manila' },
    { id: 2, name: 'MARINA REGIONAL OFFICE VII (CEBU)', address: 'Qimonda I.T. Center, North Reclamation Area, Cebu City' },
    { id: 3, name: 'MARINA REGIONAL OFFICE XI (DAVAO)', address: 'J.P. Laurel Ave., Bajada, Davao City' },
    { id: 4, name: 'MARINA REGIONAL OFFICE VI (ILOILO)', address: 'Delgado St., Iloilo City' },
    { id: 5, name: 'MARINA REGIONAL OFFICE X (CAGAYAN DE ORO)', address: '2nd St., Nazareth, Cagayan de Oro City' },
  ];

  var SLOT_TRANSACTIONS = [
    { id: 101, name: 'Certificate of Proficiency (COP) — Issuance / Revalidation' },
    { id: 102, name: 'Certificate of Competency (COC) — Issuance / Revalidation' },
    { id: 103, name: 'SIRB — Seafarer Identification & Record Book' },
    { id: 104, name: 'Theoretical Assessment Permit' },
  ];

  var cachedUser = null;

  function setActiveUserCache(user) {
    cachedUser = user || null;
    try {
      if (user) {
        window.localStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(USER_CACHE_KEY);
      }
    } catch (_) {}
  }

  function getActiveUserCache() {
    var tok = '';
    try {
      tok = window.localStorage.getItem('token') || '';
    } catch (_) {}
    if (!tok) {
      cachedUser = null;
      return null;
    }
    if (cachedUser) return cachedUser;
    try {
      var parsed = safeParseJSON(window.localStorage.getItem(USER_CACHE_KEY), null);
      if (parsed && typeof parsed === 'object') {
        cachedUser = parsed;
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function apiFetch(url, options) {
    var opts = Object.assign({}, options || {});
    var headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    var tok = '';
    try {
      tok = window.localStorage.getItem('token') || '';
    } catch (_) {}
    if (tok && !headers.Authorization) {
      headers.Authorization = 'Bearer ' + tok;
    }
    opts.headers = headers;

    return window.fetch(url, opts).then(function (resp) {
      return resp.text().then(function (txt) {
        var data = safeParseJSON(txt, {});
        if (resp.status === 403 || resp.status === 401) {
          if (url.indexOf('/api/portal/sync') === 0 || url.indexOf('/ste/profile') === 0) {
            setActiveUserCache(null);
          }
        }
        return { ok: resp.ok, status: resp.status, data: data };
      });
    });
  }

  var BrowserDB = {
    getActiveUser: function () {
      return getActiveUserCache();
    },

    setActiveUserCache: function (user) {
      setActiveUserCache(user);
    },

    clearActiveUserCache: function () {
      setActiveUserCache(null);
    },

    apiFetch: apiFetch,

    syncPortal: function () {
      return apiFetch('/api/portal/sync', { method: 'GET' }).then(function (res) {
        if (res.ok && res.data && res.data.user) {
          setActiveUserCache(res.data.user);
        }
        return res;
      });
    },

    getSlotBranches: function () {
      return SLOT_BRANCHES;
    },

    getSlotTransactions: function () {
      return SLOT_TRANSACTIONS;
    },

    getSlotAllocations: function (branchId, transactionId) {
      var b = SLOT_BRANCHES.filter(function (x) { return String(x.id) === String(branchId); })[0] || SLOT_BRANCHES[0];
      var t = SLOT_TRANSACTIONS.filter(function (x) { return String(x.id) === String(transactionId); })[0] || SLOT_TRANSACTIONS[0];
      var rows = [];
      var baseDate = new Date();
      for (var i = 1; i <= 7; i++) {
        var d = new Date(baseDate.getTime() + i * 86400000);
        if (d.getDay() === 0 || d.getDay() === 6) continue;
        var iso = d.toISOString().slice(0, 10);
        var seed = (Number(b.id) * 13 + Number(t.id) + i * 7) % 45;
        rows.push({
          id: b.id + '-' + t.id + '-' + iso,
          branch: b.name,
          transaction: t.name,
          date: iso,
          am_slots: 18 + (seed % 25),
          pm_slots: 12 + ((seed + 5) % 20),
          status: 'AVAILABLE',
        });
      }
      return rows;
    },
  };

  window.__MARINA_BROWSER_DB__ = BrowserDB;

  // Observe XHR auth/profile responses so synchronous redirect checks have immediate user metadata
  var OriginalXHR = window.XMLHttpRequest;
  if (OriginalXHR && OriginalXHR.prototype) {
    var origOpen = OriginalXHR.prototype.open;
    var origSend = OriginalXHR.prototype.send;

    function normalizeRoutePath(url) {
      if (!url) return '';
      try {
        var parsed = new URL(url, window.location.origin);
        if (parsed.origin !== window.location.origin) return '';
        return parsed.pathname.replace(/\/+$/, '') || '/';
      } catch (_) {
        return String(url).split('?')[0].replace(/\/+$/, '') || '/';
      }
    }

    OriginalXHR.prototype.open = function (method, url) {
      this.__marinaMethod = String(method || 'GET').toUpperCase();
      this.__marinaPath = normalizeRoutePath(String(url || ''));
      return origOpen.apply(this, arguments);
    };

    OriginalXHR.prototype.send = function () {
      var xhr = this;
      var method = xhr.__marinaMethod;
      var path = xhr.__marinaPath;

      if (
        path === '/auth' ||
        path === '/ste/register/new' ||
        path === '/ste/register/sirb' ||
        path === '/ste/profile' ||
        path === '/ste/profile/change_photo'
      ) {
        xhr.addEventListener('load', function () {
          try {
            if (path === '/auth' && method === 'PUT') {
              setActiveUserCache(null);
              return;
            }
            if (xhr.status >= 200 && xhr.status < 400 && xhr.responseText) {
              var body = safeParseJSON(xhr.responseText, null);
              if (body && typeof body === 'object') {
                if (body.user && typeof body.user === 'object') {
                  setActiveUserCache(body.user);
                } else if (body.data && typeof body.data === 'object' && body.data.email) {
                  setActiveUserCache(body.data);
                }
              }
            }
          } catch (_) {}
        });
      }

      return origSend.apply(this, arguments);
    };
  }
})();
