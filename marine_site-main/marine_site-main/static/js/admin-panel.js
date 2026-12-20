(function () {
  "use strict";

  function createIcon(paths, size, color) {
    var React = window.__MARINA_REACT__;
    if (!React) return null;
    var dim = size || 16;
    return React.createElement(
      "svg",
      {
        width: dim,
        height: dim,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color || "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { flexShrink: 0, display: "inline-block", verticalAlign: "middle" }
      },
      paths.map(function (d, idx) {
        return React.createElement("path", { key: idx, d: d });
      })
    );
  }

  var ICONS = {
    overview: function (s) { return createIcon(["M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"], s); },
    users: function (s) { return createIcon(["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M23 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"], s); },
    certs: function (s) { return createIcon(["M12 15l-3 5-1-3-3 1 2-5", "M12 15l3 5 1-3 3 1-2-5", "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"], s); },
    docs: function (s) { return createIcon(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"], s); },
    plus: function (s) { return createIcon(["M12 5v14", "M5 12h14"], s); },
    search: function (s) { return createIcon(["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.35-4.35"], s); },
    back: function (s) { return createIcon(["M19 12H5", "M12 19l-7-7 7-7"], s); },
    edit: function (s) { return createIcon(["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"], s); },
    trash: function (s) { return createIcon(["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"], s); },
    upload: function (s) { return createIcon(["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "M17 8l-5-5-5 5", "M12 3v12"], s); },
    check: function (s) { return createIcon(["M20 6L9 17l-5-5"], s); },
    eye: function (s) { return createIcon(["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"], s); },
    download: function (s) { return createIcon(["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "M7 10l5 5 5-5", "M12 15V3"], s); },
    shield: function (s) { return createIcon(["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], s); },
    refresh: function (s) { return createIcon(["M23 4v6h-6", "M1 20v-6h6", "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"], s); },
    calendar: function (s) { return createIcon(["M3 4h18v18H3z", "M16 2v4", "M8 2v4", "M3 10h18"], s); },
    mail: function (s) { return createIcon(["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", "M22 6l-10 7L2 6"], s); },
    qr: function (s) {
      var React = window.__MARINA_REACT__;
      if (!React) return null;
      var dim = s || 16;
      return React.createElement("svg", {
        width: dim,
        height: dim,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { flexShrink: 0, display: "inline-block", verticalAlign: "middle" }
      },
        React.createElement("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }),
        React.createElement("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }),
        React.createElement("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }),
        React.createElement("path", { d: "M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2" })
      );
    },
    printer: function (s) { return createIcon(["M6 9V2h12v7", "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2", "M6 14h12v8H6z"], s); },
    certdoc: function (s) { return createIcon(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M12 18v-5", "M9.5 14.5L12 12l2.5 2.5"], s); }
  };

  function buildSiteQrUrl(serial) {
    var clean = String(serial || "").trim();
    if (!clean) return "";
    return "https://online-appointmentmarinagov.ph/verify-id-certificate?https/serial_number=" + encodeURIComponent(clean);
  }

  var PHILIPPINES_CREST_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 215">',
    '<defs>',
    '<linearGradient id="goldRim" x1="0" y1="0" x2="1" y2="1">',
    '<stop offset="0%" stop-color="#eab308"/>',
    '<stop offset="100%" stop-color="#a16207"/>',
    '</linearGradient>',
    '</defs>',
    '<path d="M26 24 Q100 10 174 24 L174 106 Q174 162 100 186 Q26 162 26 106 Z" fill="#ffffff" stroke="#334155" stroke-width="5"/>',
    '<path d="M31 66 L100 66 L100 179 Q31 157 31 106 Z" fill="#0038a8"/>',
    '<path d="M100 66 L169 66 L169 106 Q169 157 100 179 Z" fill="#ce1126"/>',
    '<path d="M31 29 Q100 16 169 29 L169 66 L31 66 Z" fill="#f8fafc"/>',
    '<line x1="31" y1="66" x2="169" y2="66" stroke="#334155" stroke-width="3"/>',
    '<polygon points="56,36 59,44 67,44 61,49 63,57 56,52 49,57 51,49 45,44 53,44" fill="#eab308"/>',
    '<polygon points="100,28 103,36 111,36 105,41 107,49 100,44 93,49 95,41 89,36 97,36" fill="#eab308"/>',
    '<polygon points="144,36 147,44 155,44 149,49 151,57 144,52 137,57 139,49 133,44 141,44" fill="#eab308"/>',
    '<path d="M62 84 C54 92 54 114 66 130 C72 122 76 112 74 96 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>',
    '<path d="M138 84 C146 92 146 114 134 130 C128 122 124 112 126 96 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>',
    '<ellipse cx="100" cy="108" rx="28" ry="34" fill="#ffffff" stroke="#334155" stroke-width="3"/>',
    '<circle cx="100" cy="108" r="11" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>',
    '<g stroke="#eab308" stroke-width="3.2" stroke-linecap="round">',
    '<line x1="100" y1="84" x2="100" y2="93"/><line x1="100" y1="123" x2="100" y2="132"/>',
    '<line x1="76" y1="108" x2="85" y2="108"/><line x1="115" y1="108" x2="124" y2="108"/>',
    '<line x1="83" y1="91" x2="90" y2="98"/><line x1="110" y1="118" x2="117" y2="125"/>',
    '<line x1="117" y1="91" x2="110" y2="98"/><line x1="90" y1="118" x2="83" y2="125"/>',
    '</g>',
    '<path d="M16 154 Q100 198 184 154 L189 172 Q100 215 11 172 Z" fill="#f1f5f9" stroke="#334155" stroke-width="3"/>',
    '<text x="100" y="191" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#000000">REPUBLIKA NG PILIPINAS</text>',
    '</svg>'
  ].join("");

  var FABIA_SIGNATURE_SVG = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 130">',
    '<g fill="none" stroke="#163cd6" stroke-linecap="round" stroke-linejoin="round">',
    '<path d="M58 84 C68 62, 73 42, 74 14 L70 118 C72 86, 75 68, 82 72 C87 76, 92 64, 98 73 C103 79, 108 62, 114 71 C119 76, 125 65, 132 69 C139 72, 145 64, 152 69" stroke-width="4.2"/>',
    '<path d="M156 68 C160 50, 163 48, 164 68 C165 73, 170 61, 174 69" stroke-width="3.6"/>',
    '<circle cx="163" cy="41" r="2.6" fill="#163cd6"/>',
    '<path d="M185 32 L183 108" stroke-width="3.8"/>',
    '<path d="M190 73 C196 66, 201 66, 205 72" stroke-width="3.1"/>',
    '<path d="M218 12 L215 112" stroke-width="4.2"/>',
    '<path d="M217 69 C226 56, 232 54, 238 66 C242 74, 247 61, 253 68 C259 73, 266 61, 274 67" stroke-width="3.8"/>',
    '<circle cx="235" cy="41" r="2.6" fill="#163cd6"/>',
    '</g>',
    '</svg>'
  ].join("");

  function formatCertDisplayDate(val) {
    var raw = String(val || "").trim();
    if (!raw || raw === "--" || raw === "-") return raw || "--";
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var iso = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(raw);
    if (iso) {
      var mIdx = parseInt(iso[2], 10) - 1;
      var day = parseInt(iso[3], 10);
      if (mIdx >= 0 && mIdx < 12) return months[mIdx] + " " + day + ", " + iso[1];
    }
    var slash = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(raw);
    if (slash) {
      var smIdx = parseInt(slash[1], 10) - 1;
      var sDay = parseInt(slash[2], 10);
      if (smIdx >= 0 && smIdx < 12) return months[smIdx] + " " + sDay + ", " + slash[3];
    }
    var mdy = /^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/.exec(raw);
    if (mdy) {
      var mName = mdy[1].charAt(0).toUpperCase() + mdy[1].slice(1).toLowerCase();
      return mName + " " + parseInt(mdy[2], 10) + ", " + mdy[3];
    }
    var dmy = /^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/.exec(raw);
    if (dmy) {
      var dmName = dmy[2].charAt(0).toUpperCase() + dmy[2].slice(1).toLowerCase();
      return dmName + " " + parseInt(dmy[1], 10) + ", " + dmy[3];
    }
    return raw;
  }

  function formatCertFunctionLines(fnText) {
    if (Array.isArray(fnText)) {
      var arrItems = parseAdminListEntries(fnText, []);
      if (!arrItems.length) return ["Navigation", "Cargo handling and stowage", "Controlling the operation of the ship and care for persons on board"];
      if (arrItems.length > 1) return arrItems.map(function (x) { return "\u2022 " + x; });
      return [arrItems[0]];
    }
    var raw = String(fnText || "").trim();
    if (!raw || /^N\/?A$/i.test(raw) || raw === "-") return ["Navigation", "Cargo handling and stowage", "Controlling the operation of the ship and care for persons on board"];
    if (raw.indexOf("[") === 0 && raw.lastIndexOf("]") === raw.length - 1) {
      var parsedItems = parseAdminListEntries(raw, []);
      if (parsedItems.length > 1) return parsedItems.map(function (x) { return "\u2022 " + x; });
      if (parsedItems.length === 1) return [parsedItems[0]];
    }
    if (raw.indexOf("\n") > -1 || raw.indexOf(";") > -1) {
      var multiItems = parseAdminListEntries(raw, []);
      if (multiItems.length > 1) return multiItems.map(function (x) { return "\u2022 " + x; });
      if (multiItems.length === 1) return [multiItems[0]];
    }
    var normalized = raw
      .replace(/\s+(Cargo handling and stowage)/gi, "\n$1")
      .replace(/\s+(Controlling the operation of the ship)/gi, "\n$1")
      .replace(/\s+(Electrical,\s*electronic and control engineering)/gi, "\n$1")
      .replace(/\s+(Maintenance and repair)/gi, "\n$1");
    if (normalized.indexOf("\n") > -1) {
      var legacyLines = normalized.split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (legacyLines.length > 1) return legacyLines.map(function (x) { return "\u2022 " + x; });
      return legacyLines;
    }
    return [raw];
  }

  function parseAdminListEntries(raw, fallbackItems) {
    var list = [];
    if (Array.isArray(raw)) {
      list = raw.map(function (x) { return String(x == null ? "" : x).trim().replace(/^[•●▪]\s*/, ""); }).filter(Boolean);
    } else if (typeof raw === "string") {
      var trimmed = raw.trim();
      if (trimmed.indexOf("[") === 0 && trimmed.lastIndexOf("]") === trimmed.length - 1) {
        try {
          var parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) return parseAdminListEntries(parsed, fallbackItems);
        } catch (e) {}
      }
      if (trimmed.indexOf("\n") > -1) {
        list = trimmed.split(/\r?\n/).map(function (x) { return x.trim().replace(/^(?:[•●▪\-*]\s+)/, ""); }).filter(Boolean);
      } else if (trimmed.indexOf(";") > -1) {
        list = trimmed.split(";").map(function (x) { return x.trim().replace(/^(?:[•●▪\-*]\s+)/, ""); }).filter(Boolean);
      } else if (trimmed) {
        list = [trimmed];
      }
    }
    if (!list.length && Array.isArray(fallbackItems) && fallbackItems.length) {
      return fallbackItems.slice();
    }
    return list;
  }

  function formatCertCapacityLines(cap) {
    var items = parseAdminListEntries(cap, []);
    if (!items.length) return ["OFFICER IN CHARGE OF A NAVIGATIONAL WATCH"];
    if (items.length === 1) return [items[0]];
    return items.map(function (x) { return "\u2022 " + x; });
  }

  function formatCapSummary(obj) {
    var src = obj || {};
    var items = parseAdminListEntries(src.capacities != null && src.capacities.length ? src.capacities : src.capacity, []);
    if (!items.length) return src.title_of_certificate || "-";
    if (items.length === 1) return items[0];
    return items[0] + " (+" + (items.length - 1) + " more)";
  }

  function formatCertLimitationsLines(lims) {
    var list = Array.isArray(lims)
      ? lims
      : parseAdminListEntries(lims || "None", ["None"]);
    var cleaned = list
      .map(function (x) { return String(x || "").trim(); })
      .filter(function (x) { return Boolean(x) && x !== "-" && !/^N\/?A$/i.test(x); });
    if (!cleaned.length) return ["None", "None"];
    var normalized = cleaned.map(function (x) {
      return x.toUpperCase() === "NONE" ? "None" : x;
    });
    if (normalized.length === 1 && normalized[0] === "None") {
      return ["None", "None"];
    }
    if (normalized.length > 1) {
      return normalized.map(function (x) { return "\u2022 " + x; });
    }
    return normalized;
  }

  function cleanCertAttr(val) {
    var s = String(val || "").trim();
    if (!s || /^N\/?A$/i.test(s) || s === "-" || s === "--") return "";
    return s;
  }

  function resolveCertStcwInfo(rawInput) {
    var d = rawInput || {};
    var explicitFn = cleanCertAttr(d.functionText || (Array.isArray(d.functions) ? d.functions.join("\n") : "") || d.function_name || d.function);
    var explicitCap = cleanCertAttr(d.capacityText || (Array.isArray(d.capacities) ? d.capacities.join("\n") : "") || d.capacity);
    var explicitLvl = cleanCertAttr(d.levelText || d.level_of_responsibility);
    var explicitReg = cleanCertAttr(d.regulationNo || d.regulation_no);

    var title = cleanCertAttr(d.titleText || d.title_of_certificate || d.name);
    var typeHint = cleanCertAttr(d.certType || d.certificate_type || d.type);
    var certNo = cleanCertAttr(d.certificateNo || d.certificate_no);
    var combined = [title, typeHint, explicitCap, explicitFn, certNo, explicitReg].join(" ").toUpperCase();

    var fnOut = explicitFn;
    var capOut = explicitCap;
    var lvlOut = explicitLvl;
    var regOut = explicitReg;

    if (!fnOut || !capOut) {
      if (/\bGOC\b|GMDSS|RADIO\s*OPERATOR|RADIO\s*COMMUNICATION|\bIV\/2\b/.test(combined)) {
        if (!fnOut) fnOut = "Radio Communications";
        if (!capOut) capOut = "GMDSS Radio Operator";
        if (!lvlOut) lvlOut = "OPERATIONAL";
        if (!regOut) regOut = "IV/2";
      } else if (/MASTER\s+MARINER|MASTER\b|\bII\/2\b|CHIEF\s+MATE/.test(combined)) {
        if (!fnOut) fnOut = "Navigation\nCargo handling and stowage\nControlling the operation of the ship and care for persons on board";
        if (!capOut) capOut = /MASTER\b/.test(combined) && !/CHIEF\s+MATE/.test(combined) ? "MASTER" : "CHIEF MATE";
        if (!lvlOut) lvlOut = "MANAGEMENT";
        if (!regOut) regOut = "II/2";
      } else if (/ENGINEERING\s*WATCH|COICEW|\bIII\/1\b/.test(combined)) {
        if (!fnOut) fnOut = "Marine engineering\nElectrical, electronic and control engineering\nMaintenance and repair\nControlling the operation of the ship and care for persons on board";
        if (!capOut) capOut = "OFFICER IN CHARGE OF AN ENGINEERING WATCH";
        if (!lvlOut) lvlOut = "OPERATIONAL";
        if (!regOut) regOut = "III/1";
      } else if (/CHIEF\s+ENGINEER|SECOND\s+ENGINEER|\bIII\/2\b/.test(combined)) {
        if (!fnOut) fnOut = "Marine engineering\nElectrical, electronic and control engineering\nMaintenance and repair\nControlling the operation of the ship and care for persons on board";
        if (!capOut) capOut = /SECOND\s+ENGINEER/.test(combined) ? "SECOND ENGINEER OFFICER" : "CHIEF ENGINEER OFFICER";
        if (!lvlOut) lvlOut = "MANAGEMENT";
        if (!regOut) regOut = "III/2";
      } else if (/NAVIGATIONAL\s*WATCH|COICNW|DECK\s*OFFICER|\bII\/1\b|\bOIC\b/.test(combined)) {
        if (!fnOut) fnOut = "Navigation\nCargo handling and stowage\nControlling the operation of the ship and care for persons on board";
        if (!capOut) capOut = "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH";
        if (!lvlOut) lvlOut = "OPERATIONAL";
        if (!regOut) regOut = "II/1";
      } else if (/ELECTRO[-\s]*TECHNICAL|ETO\b|\bIII\/6\b/.test(combined)) {
        if (!fnOut) fnOut = "Electrical, electronic and control engineering\nMaintenance and repair\nControlling the operation of the ship and care for persons on board";
        if (!capOut) capOut = "ELECTRO-TECHNICAL OFFICER";
        if (!lvlOut) lvlOut = "OPERATIONAL";
        if (!regOut) regOut = "III/6";
      } else if (title) {
        if (!fnOut) fnOut = title;
        if (!capOut) capOut = title.toUpperCase();
        if (!lvlOut) lvlOut = "OPERATIONAL";
        if (!regOut) regOut = /\bCOP\b/i.test(typeHint) ? "VI/1" : "II/1";
      }
    }

    return {
      functionText: fnOut || "Navigation\nCargo handling and stowage\nControlling the operation of the ship and care for persons on board",
      capacityText: capOut || "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
      levelText: (lvlOut || "OPERATIONAL").toUpperCase(),
      regulationNo: regOut || "II/1"
    };
  }

  function drawParchmentPaper(ctx, W, H) {
    // Paint solid bright Concord cream first so backing store is never transparent or black
    ctx.fillStyle = "#f7ecc3";
    ctx.fillRect(0, 0, W, H);
    // Subtle luminous sheen matching reference Concord certificate paper
    var baseGrad = ctx.createLinearGradient(0, 0, W, H);
    baseGrad.addColorStop(0, "#faf2d4");
    baseGrad.addColorStop(0.5, "#f7ecc3");
    baseGrad.addColorStop(1, "#f3e6b8");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);
  }

  var INLINE_ASSET_CACHE = {};

  function srcToInlineDataUrl(src) {
    if (!src) return Promise.resolve("");
    var s = String(src).trim();
    if (/\/officer_image\/adamu\.png$/i.test(s)) return Promise.resolve("");
    if (s.indexOf("data:") === 0) {
      return Promise.resolve(s.indexOf("data:image/") === 0 ? s : "");
    }
    if (INLINE_ASSET_CACHE[s]) return Promise.resolve(INLINE_ASSET_CACHE[s]);
    if (!window.fetch || !window.FileReader) return Promise.resolve(s);
    return fetch(s, { credentials: "same-origin" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("fetch failed");
        var ctype = String((resp.headers && resp.headers.get && resp.headers.get("content-type")) || "").toLowerCase();
        if (ctype && ctype.indexOf("image/") !== 0 && ctype.indexOf("application/octet-stream") !== 0) {
          throw new Error("non-image response");
        }
        return resp.blob();
      })
      .then(function (blob) {
        var btype = String((blob && blob.type) || "").toLowerCase();
        if (btype && btype.indexOf("image/") !== 0 && btype.indexOf("application/octet-stream") !== 0) {
          return "";
        }
        return new Promise(function (resolve) {
          var fr = new FileReader();
          fr.onload = function () {
            var res = (fr && typeof fr.result === "string") ? fr.result : "";
            if (res.indexOf("data:image/") === 0) {
              INLINE_ASSET_CACHE[s] = res;
              resolve(res);
            } else {
              resolve("");
            }
          };
          fr.onerror = function () { resolve(""); };
          fr.readAsDataURL(blob);
        });
      })
      .catch(function () { return ""; });
  }

  function dataUrlToBlob(dataUrl) {
    if (!dataUrl || String(dataUrl).indexOf("data:") !== 0) return null;
    try {
      var parts = String(dataUrl).split(",");
      if (parts.length < 2) return null;
      var mimeMatch = /data:([^;]+)/.exec(parts[0]);
      var mime = (mimeMatch && mimeMatch[1]) || "image/png";
      var binStr = atob(parts[1]);
      var len = binStr.length;
      var bytes = new Uint8Array(len);
      for (var i = 0; i < len; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      return new Blob([bytes], { type: mime });
    } catch (_) {
      return null;
    }
  }

  function canvasToPngBlob(canvas) {
    return new Promise(function (resolve) {
      try {
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (blob && blob.size > 1024) {
              resolve(blob);
            } else {
              try {
                resolve(dataUrlToBlob(canvas.toDataURL("image/png")));
              } catch (_) {
                resolve(null);
              }
            }
          }, "image/png");
          return;
        }
      } catch (_) {}
      try {
        resolve(dataUrlToBlob(canvas.toDataURL("image/png")));
      } catch (_) {
        resolve(null);
      }
    });
  }

  function loadCanvasImage(src) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      var img = new Image();
      if (src.indexOf("data:") !== 0 && src.indexOf("blob:") !== 0) {
        img.crossOrigin = "anonymous";
      }
      var settled = false;
      var finish = function (val) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(val);
      };
      var timer = setTimeout(function () { finish(null); }, 7000);
      img.onload = function () {
        if (typeof img.decode === "function") {
          img.decode().then(function () { finish(img); }).catch(function () { finish(img); });
        } else {
          finish(img);
        }
      };
      img.onerror = function () { finish(null); };
      img.src = src;
    });
  }

  function rasterizeToPngDataUrl(src, targetW, targetH, transparentWhite) {
    if (!src) return Promise.resolve("");
    var cacheKey = "png:" + targetW + "x" + targetH + ":" + (transparentWhite ? "tw:" : "") + String(src).slice(0, 120) + ":" + String(src).length;
    if (INLINE_ASSET_CACHE[cacheKey]) return Promise.resolve(INLINE_ASSET_CACHE[cacheKey]);
    return srcToInlineDataUrl(src)
      .then(function (inlined) { return loadCanvasImage(inlined); })
      .then(function (img) {
        if (!img || !img.width || !img.height) return src;
        try {
          var w = targetW || img.width;
          var h = targetH || Math.round((img.height / img.width) * w);
          var c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          var cx = c.getContext("2d");
          if (!cx) return src;
          cx.imageSmoothingEnabled = !transparentWhite;
          if (!transparentWhite) cx.imageSmoothingQuality = "high";
          if (!transparentWhite && img.width > w * 2.2 && img.height > h * 2.2) {
            var stepW = Math.round(img.width * 0.5);
            var stepH = Math.round(img.height * 0.5);
            var stepCanvas = document.createElement("canvas");
            stepCanvas.width = stepW;
            stepCanvas.height = stepH;
            var stepCtx = stepCanvas.getContext("2d");
            if (stepCtx) {
              stepCtx.imageSmoothingEnabled = true;
              stepCtx.imageSmoothingQuality = "high";
              stepCtx.drawImage(img, 0, 0, stepW, stepH);
              while (stepW * 0.5 > w * 1.4 && stepH * 0.5 > h * 1.4) {
                var nextW = Math.round(stepW * 0.5);
                var nextH = Math.round(stepH * 0.5);
                var nextCanvas = document.createElement("canvas");
                nextCanvas.width = nextW;
                nextCanvas.height = nextH;
                var nextCtx = nextCanvas.getContext("2d");
                if (!nextCtx) break;
                nextCtx.imageSmoothingEnabled = true;
                nextCtx.imageSmoothingQuality = "high";
                nextCtx.drawImage(stepCanvas, 0, 0, stepW, stepH, 0, 0, nextW, nextH);
                stepCanvas = nextCanvas;
                stepW = nextW;
                stepH = nextH;
              }
              cx.drawImage(stepCanvas, 0, 0, stepW, stepH, 0, 0, w, h);
            } else {
              cx.drawImage(img, 0, 0, w, h);
            }
          } else {
            cx.drawImage(img, 0, 0, w, h);
          }
          if (transparentWhite) {
            var imgData = cx.getImageData(0, 0, w, h);
            var d = imgData.data;
            for (var i = 0; i < d.length; i += 4) {
              if (d[i] > 215 && d[i + 1] > 215 && d[i + 2] > 215) {
                d[i + 3] = 0;
              }
            }
            cx.putImageData(imgData, 0, 0);
          }
          var out = c.toDataURL("image/png");
          if (out && out.indexOf("data:image/png") === 0) {
            INLINE_ASSET_CACHE[cacheKey] = out;
            return out;
          }
        } catch (_) {}
        return src;
      });
  }

  var STRIPPED_PHOTO_SET = {};

  function getPhotoCacheTag(src) {
    var s = String(src || "");
    if (!s) return "";
    return s.length + ":" + s.slice(0, 72) + ":" + s.slice(-48);
  }

  function stripPassportPhotoBgToDataUrl(src, maxW) {
    if (!src) return Promise.resolve("");
    var rawStr = String(src).trim();
    if (!rawStr || /\/officer_image\/adamu\.png$/i.test(rawStr) || rawStr.indexOf("data:text/") === 0) {
      return Promise.resolve("");
    }
    var srcTag = getPhotoCacheTag(rawStr);
    if (STRIPPED_PHOTO_SET[srcTag]) return Promise.resolve(rawStr);
    var wLimit = maxW || 492;
    var cacheKey = "photobg4:" + wLimit + ":" + srcTag;
    if (INLINE_ASSET_CACHE[cacheKey]) return Promise.resolve(INLINE_ASSET_CACHE[cacheKey]);
    return srcToInlineDataUrl(rawStr)
      .then(function (inlined) {
        if (!inlined || inlined.indexOf("data:text/") === 0) return "";
        var inlinedTag = getPhotoCacheTag(inlined);
        if (STRIPPED_PHOTO_SET[inlinedTag]) {
          INLINE_ASSET_CACHE[cacheKey] = inlined;
          return inlined;
        }
        return loadCanvasImage(inlined).then(function (img) {
          if (!img || !img.width || !img.height) {
            return (inlined.indexOf("data:image/") === 0) ? inlined : "";
          }
          try {
            var w = Math.min(wLimit, img.width);
            var h = Math.max(1, Math.round((img.height / img.width) * w));
            var c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            var cx = c.getContext("2d");
            if (!cx) return inlined;
            cx.imageSmoothingEnabled = true;
            cx.imageSmoothingQuality = "high";
            cx.drawImage(img, 0, 0, w, h);

            var imgData = cx.getImageData(0, 0, w, h);
            var d = imgData.data;
            var total = w * h;

            var topSamplePts = [
              [Math.min(w - 1, 2), Math.min(h - 1, 2)],
              [Math.max(0, w - 3), Math.min(h - 1, 2)],
              [Math.floor(w * 0.14), Math.min(h - 1, 2)],
              [Math.floor(w * 0.86), Math.min(h - 1, 2)],
              [Math.min(w - 1, 2), Math.floor(h * 0.18)],
              [Math.max(0, w - 3), Math.floor(h * 0.18)],
              [Math.min(w - 1, 2), Math.floor(h * 0.34)],
              [Math.max(0, w - 3), Math.floor(h * 0.34)]
            ];

            var transparentCorners = 0;
            var sumR = 0, sumG = 0, sumB = 0, lightCount = 0;
            for (var si = 0; si < topSamplePts.length; si++) {
              var sx0 = topSamplePts[si][0];
              var sy0 = topSamplePts[si][1];
              var sp = (sy0 * w + sx0) * 4;
              var sa = d[sp + 3];
              if (sa < 128) {
                transparentCorners++;
              } else {
                var sr = d[sp], sg = d[sp + 1], sb = d[sp + 2];
                var sLuma = 0.299 * sr + 0.587 * sg + 0.114 * sb;
                if (sLuma >= 175) {
                  sumR += sr;
                  sumG += sg;
                  sumB += sb;
                  lightCount++;
                }
              }
            }

            var botMidAlpha = d[((h - 1) * w + Math.floor(w * 0.5)) * 4 + 3];
            if (transparentCorners >= 2 && botMidAlpha < 48) {
              STRIPPED_PHOTO_SET[inlinedTag] = true;
              INLINE_ASSET_CACHE[cacheKey] = inlined;
              return inlined;
            }

            var bgMask = new Uint8Array(total);
            if (transparentCorners >= 2) {
              for (var ap = 0; ap < total; ap++) {
                if (d[ap * 4 + 3] < 48) bgMask[ap] = 1;
              }
            } else if (lightCount >= 5) {
              var bgR = sumR / lightCount;
              var bgG = sumG / lightCount;
              var bgB = sumB / lightCount;

              var agreeCount = 0;
              for (var ai = 0; ai < topSamplePts.length; ai++) {
                var apOff = (topSamplePts[ai][1] * w + topSamplePts[ai][0]) * 4;
                var adr = d[apOff] - bgR;
                var adg = d[apOff + 1] - bgG;
                var adb = d[apOff + 2] - bgB;
                if (adr * adr + adg * adg + adb * adb <= 32 * 32) agreeCount++;
              }

              if (agreeCount >= 5) {
                var bgBlueShift = bgB - bgR;
                var bgSat = Math.max(bgR, bgG, bgB) - Math.min(bgR, bgG, bgB);
                var bgMin = Math.min(bgR, bgG, bgB);
                var upperY = Math.floor(h * 0.56);
                var maxDistSqUpper = 30 * 30;
                var maxDistSqLower = 12 * 12;
                var lowerMaxSat = Math.max(8, bgSat + 5);
                var lowerMinCh = Math.max(190, bgMin - 12);

                var isBgAt = function (pIdx, yPos) {
                  var o = pIdx * 4;
                  var r = d[o], g = d[o + 1], b = d[o + 2], a = d[o + 3];
                  if (a < 128) return true;
                  var dr = r - bgR, dg = g - bgG, db = b - bgB;
                  var distSq = dr * dr + dg * dg + db * db;
                  var mn = Math.min(r, g, b);
                  var mx = Math.max(r, g, b);
                  if (yPos < upperY) {
                    return distSq <= maxDistSqUpper && (mx - mn) <= 22 && mn >= 180;
                  }
                  return distSq <= maxDistSqLower && (mx - mn) <= lowerMaxSat && ((b - r) - bgBlueShift) <= 3 && mn >= lowerMinCh;
                };

                var queue = new Int32Array(total);
                var qHead = 0;
                var qTail = 0;

                for (var x = 0; x < w; x++) {
                  if (isBgAt(x, 0)) {
                    bgMask[x] = 1;
                    queue[qTail++] = x;
                  }
                }
                var sideXs = [0, w - 1];
                var sideLimitY = Math.floor(h * 0.80);
                for (var sx = 0; sx < sideXs.length; sx++) {
                  var ex = sideXs[sx];
                  for (var ey = 1; ey < sideLimitY; ey++) {
                    var eIdx = ey * w + ex;
                    if (!isBgAt(eIdx, ey)) break;
                    if (!bgMask[eIdx]) {
                      bgMask[eIdx] = 1;
                      queue[qTail++] = eIdx;
                    }
                  }
                }

                var shirtGuardY = Math.floor(h * 0.80);
                var shirtMinX = Math.floor(w * 0.12);
                var shirtMaxX = Math.floor(w * 0.88);

                while (qHead < qTail) {
                  var cur = queue[qHead++];
                  var cxp = cur % w;
                  var cyp = (cur - cxp) / w;

                  if (cxp > 0) {
                    var li = cur - 1;
                    if (!bgMask[li] && !(cyp >= shirtGuardY && (cxp - 1) >= shirtMinX && (cxp - 1) <= shirtMaxX) && isBgAt(li, cyp)) {
                      bgMask[li] = 1;
                      queue[qTail++] = li;
                    }
                  }
                  if (cxp + 1 < w) {
                    var ri = cur + 1;
                    if (!bgMask[ri] && !(cyp >= shirtGuardY && (cxp + 1) >= shirtMinX && (cxp + 1) <= shirtMaxX) && isBgAt(ri, cyp)) {
                      bgMask[ri] = 1;
                      queue[qTail++] = ri;
                    }
                  }
                  if (cyp > 0) {
                    var ui = cur - w;
                    if (!bgMask[ui] && !((cyp - 1) >= shirtGuardY && cxp >= shirtMinX && cxp <= shirtMaxX) && isBgAt(ui, cyp - 1)) {
                      bgMask[ui] = 1;
                      queue[qTail++] = ui;
                    }
                  }
                  if (cyp + 1 < h) {
                    var di = cur + w;
                    if (!bgMask[di] && !((cyp + 1) >= shirtGuardY && cxp >= shirtMinX && cxp <= shirtMaxX) && isBgAt(di, cyp + 1)) {
                      bgMask[di] = 1;
                      queue[qTail++] = di;
                    }
                  }
                }
              }
            }

            var distMap = new Uint8Array(total);
            for (var d1 = 0; d1 < total; d1++) {
              if (bgMask[d1]) continue;
              var dx1 = d1 % w;
              var dy1 = (d1 - dx1) / w;
              if ((dx1 > 0 && bgMask[d1 - 1]) ||
                  (dx1 + 1 < w && bgMask[d1 + 1]) ||
                  (dy1 > 0 && bgMask[d1 - w]) ||
                  (dy1 + 1 < h && bgMask[d1 + w])) {
                distMap[d1] = 1;
              }
            }
            for (var step = 2; step <= 4; step++) {
              var prev = step - 1;
              for (var dp = 0; dp < total; dp++) {
                if (bgMask[dp] || distMap[dp]) continue;
                var dpx = dp % w;
                var dpy = (dp - dpx) / w;
                if ((dpx > 0 && distMap[dp - 1] === prev) ||
                    (dpx + 1 < w && distMap[dp + 1] === prev) ||
                    (dpy > 0 && distMap[dp - w] === prev) ||
                    (dpy + 1 < h && distMap[dp + w] === prev)) {
                  distMap[dp] = step;
                }
              }
            }

            var botBand = Math.max(16, Math.round(h * 0.11));
            var sideBand = Math.max(8, Math.round(w * 0.065));
            var lowerFeatherY = Math.floor(h * 0.58);

            for (var p = 0; p < total; p++) {
              var off = p * 4;
              if (bgMask[p]) {
                d[off + 3] = 0;
                continue;
              }
              var alphaF = d[off + 3] / 255;
              if (alphaF <= 0) continue;

              var pxX = p % w;
              var pxY = (p - pxX) / w;
              var pr = d[off], pg = d[off + 1], pb = d[off + 2];
              var pMn = Math.min(pr, pg, pb);
              var pMx = Math.max(pr, pg, pb);
              var dm = distMap[p];

              if (dm > 0) {
                if (pxY >= lowerFeatherY) {
                  var lowerWeights = [1, 0.22, 0.50, 0.78, 0.94];
                  alphaF *= lowerWeights[dm] || 1;
                } else {
                  if (dm === 1) {
                    if (pMn >= 180 && (pMx - pMn) <= 22) {
                      alphaF *= 0.14;
                      d[off] = Math.round(pr * 0.45 + 247 * 0.55);
                      d[off + 1] = Math.round(pg * 0.45 + 236 * 0.55);
                      d[off + 2] = Math.round(pb * 0.45 + 195 * 0.55);
                    } else {
                      alphaF *= 0.38;
                    }
                  } else if (dm === 2) {
                    alphaF *= (pMn >= 205 && (pMx - pMn) <= 18) ? 0.54 : 0.76;
                  } else if (dm === 3) {
                    alphaF *= 0.94;
                  }
                }
              }

              var distBot = h - 1 - pxY;
              if (distBot < botBand) {
                var tb = Math.max(0, Math.min(1, distBot / botBand));
                alphaF *= 0.5 * (1 - Math.cos(Math.PI * tb));
              }
              var distSide = Math.min(pxX, w - 1 - pxX);
              if (distSide < sideBand) {
                var ts = Math.max(0, Math.min(1, distSide / sideBand));
                alphaF *= 0.5 * (1 - Math.cos(Math.PI * ts));
              }

              d[off + 3] = Math.max(0, Math.min(255, Math.round(alphaF * 255)));
            }

            cx.putImageData(imgData, 0, 0);
            var outPng = c.toDataURL("image/png");
            if (outPng && outPng.indexOf("data:image/png") === 0) {
              STRIPPED_PHOTO_SET[getPhotoCacheTag(outPng)] = true;
              INLINE_ASSET_CACHE[cacheKey] = outPng;
              return outPng;
            }
          } catch (_) {}
          return inlined;
        });
      });
  }

  function wrapCanvasLines(ctx, paragraphs, maxWidth) {
    var out = [];
    for (var p = 0; p < paragraphs.length; p++) {
      var words = String(paragraphs[p] || "").trim().split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      var line = words[0];
      for (var i = 1; i < words.length; i++) {
        var test = line + " " + words[i];
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          out.push(line);
          line = words[i];
        }
      }
      out.push(line);
    }
    return out;
  }

  function computeCertificateLayout(certData) {
    var W = 1654;
    var H = 2339;
    var MARGIN_X = 192;
    var CONTENT_W = W - MARGIN_X * 2;
    var INK = "#000000";
    var INK_DARK = "#000000";
    var BORDER = "#000000";
    var FONT_STACK = 'Arial, "Helvetica Neue", Helvetica, "Liberation Sans", sans-serif';
    var stcw = resolveCertStcwInfo(certData);

    var mCanvas = document.createElement("canvas");
    var mCtx = mCanvas.getContext("2d");

    var y = 84;
    var crestW = 192;
    var crestH = Math.round(crestW * 1.108);
    var crestY = y;
    y += crestH + 20;

    var repY = y;
    y += 52;
    var convY1 = y;
    var convY2 = y + 30;
    var convY3 = y + 60;
    y = convY3 + 66;

    var leadY1 = y;
    var leadY2 = y + 30;
    y = leadY2 + 72;

    var fullName = String(certData.fullName || "SEAFARER NAME").trim().toUpperCase();
    var nameSize = 48;
    mCtx.font = "700 " + nameSize + "px " + FONT_STACK;
    while (mCtx.measureText(fullName).width > (CONTENT_W - 12) && nameSize > 26) {
      nameSize -= 2;
      mCtx.font = "700 " + nameSize + "px " + FONT_STACK;
    }
    var nameW = mCtx.measureText(fullName).width;
    var nameY = y;
    y += 56;

    var regRaw = String(stcw.regulationNo || "II/1").trim();
    var regPhrase = /^regulation\s+/i.test(regRaw) ? regRaw : ("Regulation " + regRaw);
    var qualText = "has been duly qualified in accordance with the provisions of " + regPhrase + " of the STCW Convention, 1978, as amended, and has been found competent to perform the following functions, at the level specified, subject to any limitation indicated, as follows:";
    mCtx.font = "400 23.5px " + FONT_STACK;
    var qualLines = wrapCanvasLines(mCtx, [qualText], CONTENT_W - 16);
    var qualStartY = y;
    y += qualLines.length * 31 + 14;

    var t1Col1 = Math.round(CONTENT_W * 0.50);
    var t1Col2 = Math.round(CONTENT_W * 0.145);
    var t1Col3 = CONTENT_W - t1Col1 - t1Col2;
    var t1HeadH = 56;

    mCtx.font = "700 23.5px " + FONT_STACK;
    var fnLines = wrapCanvasLines(mCtx, formatCertFunctionLines(stcw.functionText), t1Col1 - 42);
    var lvlLines = wrapCanvasLines(mCtx, [String(stcw.levelText || "OPERATIONAL").toUpperCase()], t1Col2 - 20);
    var lim1Lines = wrapCanvasLines(mCtx, formatCertLimitationsLines(certData.limitations), t1Col3 - 34);
    var isDualNone1 = (lim1Lines.length === 2 && lim1Lines[0] === "None" && lim1Lines[1] === "None");
    var maxT1Lines = Math.max(fnLines.length, lvlLines.length, lim1Lines.length, 1);
    var t1BodyH = Math.max(255, maxT1Lines * 36 + 100);
    var t1Top = y;
    y += t1HeadH + t1BodyH + 40;

    mCtx.font = "400 23.5px " + FONT_STACK;
    var capLeadLines = wrapCanvasLines(mCtx, [
      "The lawful holder of this certificate may serve in the following capacity or capacities specified in the applicable safe manning requirements of the Administration:"
    ], CONTENT_W - 16);
    var capLeadStartY = y;
    y += capLeadLines.length * 31 + 14;

    var t2Col1 = Math.round(CONTENT_W * 0.44);
    var t2Col2 = CONTENT_W - t2Col1;
    var t2HeadH = 54;

    mCtx.font = "700 23.5px " + FONT_STACK;
    var capLines = wrapCanvasLines(mCtx, formatCertCapacityLines(stcw.capacityText || "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH"), t2Col1 - 42);
    var lim2Lines = wrapCanvasLines(mCtx, formatCertLimitationsLines(certData.limitations), t2Col2 - 42);
    var isDualNone2 = (lim2Lines.length === 2 && lim2Lines[0] === "None" && lim2Lines[1] === "None");
    var maxT2Lines = Math.max(capLines.length, lim2Lines.length, 1);
    var t2BodyH = Math.max(206, maxT2Lines * 36 + 88);
    var t2Top = y;
    y += t2HeadH + t2BodyH + 46;

    var sigRowTop = y;
    var logoCenterX = MARGIN_X + Math.round(CONTENT_W * 0.22);
    var sigCenterX = MARGIN_X + Math.round(CONTENT_W * 0.745);
    var sigY = sigRowTop + 84;
    y = Math.max(sigRowTop + 225, sigY + 162);

    mCtx.font = "400 22px " + FONT_STACK;
    var noticeLines = wrapCanvasLines(mCtx, [
      "This certificate must be kept available in its original form on board the ship on which the lawful holder is serving as required under regulation 1/2, paragraph 11 of the convention."
    ], CONTENT_W - 16);
    var noticeStartY = y;
    var urlY = noticeStartY + noticeLines.length * 32 + 4;
    y = noticeStartY + noticeLines.length * 32 + 64;

    var serialStr = String(certData.serialNumber || "").trim();
    var certNoStr = String(certData.certificateNo || serialStr || "--").trim();
    var issueStr = formatCertDisplayDate(certData.issueDate);
    var expiryStr = formatCertDisplayDate(certData.expiryDate);
    var dobStr = formatCertDisplayDate(certData.birthDate);

    var rowsTop = y;
    var rowStep = 46;
    var snCenterY = rowsTop + rowStep * 1.72;
    var labelX = MARGIN_X;
    var colonX = MARGIN_X + 196;
    var valX = MARGIN_X + 234;
    var maxValLimit = 315;

    var rawRows = [
      { label: "Certificate No.", val: certNoStr },
      { label: "Date of Issue", val: issueStr },
      { label: "Date of Expiry", val: expiryStr },
      { label: "Date of Birth", val: dobStr }
    ];
    var metaRows = [];
    var maxMeasuredValW = 0;
    for (var rIdx = 0; rIdx < rawRows.length; rIdx++) {
      var valSize = 24;
      var valTxt = String(rawRows[rIdx].val || "--");
      mCtx.font = "700 " + valSize + "px " + FONT_STACK;
      while (mCtx.measureText(valTxt).width > maxValLimit && valSize > 16) {
        valSize -= 1;
        mCtx.font = "700 " + valSize + "px " + FONT_STACK;
      }
      var measuredW = mCtx.measureText(valTxt).width;
      if (measuredW > maxMeasuredValW) maxMeasuredValW = measuredW;
      metaRows.push({
        label: rawRows[rIdx].label,
        val: valTxt,
        valSize: valSize,
        ry: rowsTop + rIdx * rowStep + 24
      });
    }
    var valLineEndX = valX + Math.min(326, Math.max(238, Math.round(maxMeasuredValW + 16)));

    var qrSize = 204;
    var qrX = MARGIN_X + 706;
    var qrY = rowsTop + 2;

    var photoW = 246;
    var photoH = 264;
    var photoX = MARGIN_X + CONTENT_W - photoW;
    var photoY = rowsTop - 10;

    var sigLineY = rowsTop + rowStep * 4 + 88;
    var sigLabel = "Signature of the holder of the certificate:";
    mCtx.font = "400 19.5px " + FONT_STACK;
    var sigLabelW = mCtx.measureText(sigLabel).width;

    return {
      W: W,
      H: H,
      MARGIN_X: MARGIN_X,
      CONTENT_W: CONTENT_W,
      INK: INK,
      INK_DARK: INK_DARK,
      BORDER: BORDER,
      FONT_STACK: FONT_STACK,
      stcw: stcw,
      crestW: crestW,
      crestH: crestH,
      crestY: crestY,
      repY: repY,
      convY1: convY1,
      convY2: convY2,
      convY3: convY3,
      leadY1: leadY1,
      leadY2: leadY2,
      fullName: fullName,
      nameSize: nameSize,
      nameW: nameW,
      nameY: nameY,
      qualLines: qualLines,
      qualStartY: qualStartY,
      t1Top: t1Top,
      t1Col1: t1Col1,
      t1Col2: t1Col2,
      t1Col3: t1Col3,
      t1HeadH: t1HeadH,
      t1BodyH: t1BodyH,
      fnLines: fnLines,
      lvlLines: lvlLines,
      lim1Lines: lim1Lines,
      isDualNone1: isDualNone1,
      capLeadLines: capLeadLines,
      capLeadStartY: capLeadStartY,
      t2Top: t2Top,
      t2Col1: t2Col1,
      t2Col2: t2Col2,
      t2HeadH: t2HeadH,
      t2BodyH: t2BodyH,
      capLines: capLines,
      lim2Lines: lim2Lines,
      isDualNone2: isDualNone2,
      sigRowTop: sigRowTop,
      logoCenterX: logoCenterX,
      sigCenterX: sigCenterX,
      sigY: sigY,
      noticeLines: noticeLines,
      noticeStartY: noticeStartY,
      urlY: urlY,
      serialStr: serialStr,
      rowsTop: rowsTop,
      rowStep: rowStep,
      snCenterY: snCenterY,
      labelX: labelX,
      colonX: colonX,
      valX: valX,
      valLineEndX: valLineEndX,
      metaRows: metaRows,
      qrSize: qrSize,
      qrX: qrX,
      qrY: qrY,
      photoW: photoW,
      photoH: photoH,
      photoX: photoX,
      photoY: photoY,
      sigLineY: sigLineY,
      sigLabel: sigLabel,
      sigLabelW: sigLabelW
    };
  }

  function renderCertificateVectorReactSvg(React, certData) {
    var L = computeCertificateLayout(certData);
    var crestUrl = "/static/media/ph-coat-of-arms.svg?v=20261130c";
    var sealUrl = "/static/media/marina-seal.svg?v=20261130c";
    var sigDataUri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(FABIA_SIGNATURE_SVG);

    var svgBlockLines = function (lines, cx, boxTop, boxH, lineH, keyPrefix) {
      var totalH = lines.length * lineH;
      var startY = boxTop + (boxH - totalH) / 2 + lineH * 0.72;
      return lines.map(function (ln, i) {
        return React.createElement("text", {
          key: keyPrefix + "-" + i,
          x: cx,
          y: startY + i * lineH,
          textAnchor: "middle",
          fontFamily: L.FONT_STACK,
          fontSize: "23.5",
          fontWeight: "700",
          fill: L.INK_DARK
        }, ln);
      });
    };

    return React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 " + L.W + " " + L.H,
      className: "adm-cert-sheet-svg",
      shapeRendering: "geometricPrecision",
      textRendering: "geometricPrecision",
      role: "img",
      "aria-label": "MARINA Certificate - " + L.fullName
    },
      React.createElement("rect", { x: "0", y: "0", width: L.W, height: L.H, fill: "#f7ecc3" }),

      React.createElement("image", {
        href: crestUrl,
        x: (L.W - L.crestW) / 2,
        y: L.crestY,
        width: L.crestW,
        height: L.crestH,
        preserveAspectRatio: "xMidYMid meet"
      }),

      React.createElement("text", {
        x: L.W / 2, y: L.repY, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "25.5", fontWeight: "700", fill: L.INK_DARK
      }, "REPUBLIC OF THE PHILIPPINES"),

      React.createElement("text", {
        x: L.W / 2, y: L.convY1, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "24.5", fontWeight: "700", fill: L.INK_DARK
      }, "CERTIFICATE ISSUED UNDER THE PROVISIONS OF THE INTERNATIONAL"),
      React.createElement("text", {
        x: L.W / 2, y: L.convY2, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "24.5", fontWeight: "700", fill: L.INK_DARK
      }, "CONVENTION ON STANDARDS OF TRAINING, CERTIFICATION AND WATCHKEEPING"),
      React.createElement("text", {
        x: L.W / 2, y: L.convY3, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "24.5", fontWeight: "700", fill: L.INK_DARK
      }, "FOR SEAFARERS, 1978, AS AMENDED"),

      React.createElement("text", {
        x: L.W / 2, y: L.leadY1, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "24", fontWeight: "500", fill: L.INK
      }, "The Government of the Republic of the Philippines,"),
      React.createElement("text", {
        x: L.W / 2, y: L.leadY2, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "24", fontWeight: "500", fill: L.INK
      }, "through the Maritime Industry Authority (MARINA), certifies that"),

      React.createElement("text", {
        x: L.W / 2, y: L.nameY, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: String(L.nameSize), fontWeight: "700", fill: L.INK_DARK
      }, L.fullName),
      React.createElement("line", {
        x1: (L.W - L.nameW) / 2, y1: L.nameY + 6,
        x2: (L.W + L.nameW) / 2, y2: L.nameY + 6,
        stroke: L.INK_DARK, strokeWidth: "3"
      }),

      L.qualLines.map(function (ln, idx) {
        return React.createElement("text", {
          key: "ql-" + idx,
          x: L.MARGIN_X, y: L.qualStartY + idx * 31,
          textAnchor: "start",
          fontFamily: L.FONT_STACK, fontSize: "23.5", fontWeight: "500", fill: L.INK
        }, ln);
      }),

      // Table 1
      React.createElement("rect", {
        x: L.MARGIN_X, y: L.t1Top, width: L.CONTENT_W, height: L.t1HeadH + L.t1BodyH,
        fill: "none", stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("line", {
        x1: L.MARGIN_X, y1: L.t1Top + L.t1HeadH,
        x2: L.MARGIN_X + L.CONTENT_W, y2: L.t1Top + L.t1HeadH,
        stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("line", {
        x1: L.MARGIN_X + L.t1Col1, y1: L.t1Top,
        x2: L.MARGIN_X + L.t1Col1, y2: L.t1Top + L.t1HeadH + L.t1BodyH,
        stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("line", {
        x1: L.MARGIN_X + L.t1Col1 + L.t1Col2, y1: L.t1Top,
        x2: L.MARGIN_X + L.t1Col1 + L.t1Col2, y2: L.t1Top + L.t1HeadH + L.t1BodyH,
        stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("text", {
        x: L.MARGIN_X + L.t1Col1 / 2, y: L.t1Top + 36, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22.5", fontWeight: "600", fill: L.INK_DARK
      }, "FUNCTION"),
      React.createElement("text", {
        x: L.MARGIN_X + L.t1Col1 + L.t1Col2 / 2, y: L.t1Top + 36, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22.5", fontWeight: "600", fill: L.INK_DARK
      }, "LEVEL"),
      React.createElement("text", {
        x: L.MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2, y: L.t1Top + 36, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22.5", fontWeight: "600", fill: L.INK_DARK
      }, "LIMITATIONS APPLYING (IF ANY)"),

      svgBlockLines(L.fnLines, L.MARGIN_X + L.t1Col1 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32, "fn"),
      svgBlockLines(L.lvlLines, L.MARGIN_X + L.t1Col1 + L.t1Col2 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32, "lvl"),
      svgBlockLines(L.lim1Lines, L.MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, L.isDualNone1 ? 46 : 36, "lim1"),

      L.capLeadLines.map(function (ln, idx) {
        return React.createElement("text", {
          key: "cl-" + idx,
          x: L.MARGIN_X, y: L.capLeadStartY + idx * 31,
          textAnchor: "start",
          fontFamily: L.FONT_STACK, fontSize: "23.5", fontWeight: "500", fill: L.INK
        }, ln);
      }),

      // Table 2
      React.createElement("rect", {
        x: L.MARGIN_X, y: L.t2Top, width: L.CONTENT_W, height: L.t2HeadH + L.t2BodyH,
        fill: "none", stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("line", {
        x1: L.MARGIN_X, y1: L.t2Top + L.t2HeadH,
        x2: L.MARGIN_X + L.CONTENT_W, y2: L.t2Top + L.t2HeadH,
        stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("line", {
        x1: L.MARGIN_X + L.t2Col1, y1: L.t2Top,
        x2: L.MARGIN_X + L.t2Col1, y2: L.t2Top + L.t2HeadH + L.t2BodyH,
        stroke: L.BORDER, strokeWidth: "2.4"
      }),
      React.createElement("text", {
        x: L.MARGIN_X + L.t2Col1 / 2, y: L.t2Top + 35, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22.5", fontWeight: "600", fill: L.INK_DARK
      }, "CAPACITY"),
      React.createElement("text", {
        x: L.MARGIN_X + L.t2Col1 + L.t2Col2 / 2, y: L.t2Top + 35, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22.5", fontWeight: "600", fill: L.INK_DARK
      }, "LIMITATIONS APPLYING (IF ANY)"),

      svgBlockLines(L.capLines, L.MARGIN_X + L.t2Col1 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, 32, "cap"),
      svgBlockLines(L.lim2Lines, L.MARGIN_X + L.t2Col1 + L.t2Col2 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, L.isDualNone2 ? 46 : 36, "lim2"),

      // MARINA Seal + Blue Signature Block
      React.createElement("image", {
        href: sealUrl,
        x: L.logoCenterX - 73,
        y: L.sigRowTop + 4,
        width: 146,
        height: 182,
        preserveAspectRatio: "xMidYMid meet"
      }),

      React.createElement("text", {
        x: L.sigCenterX, y: L.sigY, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "22", fontWeight: "700", fill: L.INK_DARK
      }, "Atty. HERNANI N. FABIA"),
      React.createElement("line", {
        x1: L.sigCenterX - 146, y1: L.sigY + 11,
        x2: L.sigCenterX + 146, y2: L.sigY + 11,
        stroke: L.INK_DARK, strokeWidth: "2"
      }),
      React.createElement("text", {
        x: L.sigCenterX, y: L.sigY + 38, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "20.5", fontWeight: "500", fill: L.INK
      }, "Administrator"),
      React.createElement("text", {
        x: L.sigCenterX, y: L.sigY + 66, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "21", fontWeight: "700", fill: L.INK_DARK
      }, "MARITIME INDUSTRY AUTHORITY"),
      React.createElement("text", {
        x: L.sigCenterX, y: L.sigY + 91, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "18.5", fontWeight: "500", fill: L.INK
      }, "Bonifacio Drive corner 20th Street,"),
      React.createElement("text", {
        x: L.sigCenterX, y: L.sigY + 114, textAnchor: "middle",
        fontFamily: L.FONT_STACK, fontSize: "18.5", fontWeight: "500", fill: L.INK
      }, "Port Area, Manila, 1018 Philippines"),
      React.createElement("image", {
        href: sigDataUri,
        x: L.sigCenterX - 158,
        y: L.sigRowTop - 22,
        width: 316,
        height: 148,
        preserveAspectRatio: "xMidYMid meet"
      }),

      L.noticeLines.map(function (ln, idx) {
        return React.createElement("text", {
          key: "nl-" + idx,
          x: L.MARGIN_X, y: L.noticeStartY + idx * 32,
          textAnchor: "start",
          fontFamily: L.FONT_STACK, fontSize: "22", fontWeight: "500", fill: L.INK
        }, ln);
      }),
      React.createElement("text", {
        x: L.MARGIN_X, y: L.urlY,
        textAnchor: "start",
        fontFamily: L.FONT_STACK, fontSize: "22", fontWeight: "500", fill: L.INK
      }, "https://online-appointmentmarinagov.ph/verify-id-certificate"),

      L.serialStr
        ? React.createElement("text", {
            x: 140,
            y: L.snCenterY,
            transform: "rotate(-90 140 " + L.snCenterY + ")",
            textAnchor: "middle",
            dominantBaseline: "central",
            fontFamily: L.FONT_STACK,
            fontSize: "32.5",
            fontWeight: "700",
            fill: L.INK_DARK
          }, "SN: " + L.serialStr)
        : null,

      L.metaRows.map(function (mr, idx) {
        return React.createElement("g", { key: "mr-" + idx },
          React.createElement("text", {
            x: L.labelX, y: mr.ry, textAnchor: "start",
            fontFamily: L.FONT_STACK, fontSize: "22", fontWeight: "500", fill: L.INK
          }, mr.label),
          React.createElement("text", {
            x: L.colonX, y: mr.ry, textAnchor: "start",
            fontFamily: L.FONT_STACK, fontSize: "22", fontWeight: "500", fill: L.INK
          }, ":"),
          React.createElement("text", {
            x: L.valX, y: mr.ry, textAnchor: "start",
            fontFamily: L.FONT_STACK, fontSize: String(mr.valSize), fontWeight: "700", fill: L.INK_DARK
          }, mr.val),
          React.createElement("line", {
            x1: L.valX, y1: mr.ry + 8,
            x2: L.valLineEndX, y2: mr.ry + 8,
            stroke: L.INK_DARK, strokeWidth: "2"
          })
        );
      }),

      certData.qrDataUrl
        ? React.createElement("image", {
            href: certData.qrDataUrl,
            xlinkHref: certData.qrDataUrl,
            x: L.qrX,
            y: L.qrY,
            width: L.qrSize,
            height: L.qrSize,
            style: { imageRendering: "pixelated" }
          })
        : React.createElement("rect", {
            x: L.qrX, y: L.qrY, width: L.qrSize, height: L.qrSize,
            fill: "none", stroke: "#64748b", strokeWidth: "1.8"
          }),

      certData.photo
        ? React.createElement("image", {
            href: certData.photo,
            xlinkHref: certData.photo,
            x: L.photoX,
            y: L.photoY,
            width: L.photoW,
            height: L.photoH,
            preserveAspectRatio: "xMidYMid meet"
          })
        : React.createElement("g", null,
            React.createElement("circle", { cx: L.photoX + L.photoW / 2, cy: L.photoY + 102, r: 40, fill: "#cbd5e1" }),
            React.createElement("path", {
              d: "M" + (L.photoX + L.photoW / 2 - 76) + " " + (L.photoY + 236) + " A 76 76 0 0 1 " + (L.photoX + L.photoW / 2 + 76) + " " + (L.photoY + 236) + " Z",
              fill: "#cbd5e1"
            })
          ),

      React.createElement("text", {
        x: L.MARGIN_X, y: L.sigLineY, textAnchor: "start",
        fontFamily: L.FONT_STACK, fontSize: "19.5", fontWeight: "500", fill: L.INK
      }, L.sigLabel),
      React.createElement("line", {
        x1: L.MARGIN_X + L.sigLabelW + 10, y1: L.sigLineY + 2,
        x2: L.MARGIN_X + L.sigLabelW + 306, y2: L.sigLineY + 2,
        stroke: L.INK_DARK, strokeWidth: "2"
      })
    );
  }

  function escapeSvgXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveOriginUrl(src) {
    if (!src) return "";
    var s = String(src);
    if (s.indexOf("data:") === 0 || s.indexOf("blob:") === 0 || /^https?:\/\//i.test(s)) return s;
    if (s.charAt(0) === "/") return window.location.origin + s;
    return window.location.origin + "/" + s;
  }

  function buildCertificatePrintVectorHtml(certData, titleText, inlined) {
    var L = computeCertificateLayout(certData);
    var opts = inlined || {};
    var crestUrl = opts.crestUrl || resolveOriginUrl("/static/media/ph-coat-of-arms.svg?v=20261130c");
    var sealUrl = opts.sealUrl || resolveOriginUrl("/static/media/marina-seal.svg?v=20261130c");
    var sigDataUri = opts.sigUrl || ("data:image/svg+xml;charset=utf-8," + encodeURIComponent(FABIA_SIGNATURE_SVG));
    var qrUrl = opts.qrUrl || (certData.qrDataUrl ? resolveOriginUrl(certData.qrDataUrl) : "");
    var photoUrl = opts.photoUrl || (certData.photo ? resolveOriginUrl(certData.photo) : "");

    var blockXml = function (lines, cx, boxTop, boxH, lineH) {
      var totalH = lines.length * lineH;
      var startY = boxTop + (boxH - totalH) / 2 + lineH * 0.72;
      return lines.map(function (ln, i) {
        return '<text x="' + cx + '" y="' + (startY + i * lineH) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="23.5" font-weight="700" fill="' + L.INK_DARK + '">' + escapeSvgXml(ln) + "</text>";
      }).join("");
    };

    var parts = [
      '<!DOCTYPE html><html><head><meta charset="utf-8">',
      '<base href="' + escapeSvgXml(window.location.origin + "/") + '">',
      "<title>" + escapeSvgXml(titleText || "MARINA Certificate") + "</title>",
      "<style>",
      "@page{size:A4 portrait;margin:4mm;}",
      "*{box-sizing:border-box;}",
      "html,body{margin:0;padding:0;width:100%;height:100%;background:#f7ecc3;-webkit-print-color-adjust:exact;print-color-adjust:exact;}",
      ".adm-print-page{width:100%;height:99%;display:flex;align-items:center;justify-content:center;overflow:hidden;page-break-inside:avoid;break-inside:avoid;}",
      ".adm-print-page svg{width:100%;height:100%;max-width:100%;max-height:100%;display:block;}",
      "@media print{html,body{width:100%;height:100%;overflow:hidden;}.adm-print-page{width:100%;height:99%;max-height:99%;}}",
      "</style>",
      '</head><body><div class="adm-print-page">',
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + L.W + " " + L.H + '" preserveAspectRatio="xMidYMid meet" shape-rendering="geometricPrecision" text-rendering="geometricPrecision">',
      '<rect x="0" y="0" width="' + L.W + '" height="' + L.H + '" fill="#f7ecc3"/>',
      '<image href="' + escapeSvgXml(crestUrl) + '" x="' + ((L.W - L.crestW) / 2) + '" y="' + L.crestY + '" width="' + L.crestW + '" height="' + L.crestH + '" preserveAspectRatio="xMidYMid meet"/>',
      '<text x="' + (L.W / 2) + '" y="' + L.repY + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="25.5" font-weight="700" fill="' + L.INK_DARK + '">REPUBLIC OF THE PHILIPPINES</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.convY1 + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="24.5" font-weight="700" fill="' + L.INK_DARK + '">CERTIFICATE ISSUED UNDER THE PROVISIONS OF THE INTERNATIONAL</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.convY2 + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="24.5" font-weight="700" fill="' + L.INK_DARK + '">CONVENTION ON STANDARDS OF TRAINING, CERTIFICATION AND WATCHKEEPING</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.convY3 + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="24.5" font-weight="700" fill="' + L.INK_DARK + '">FOR SEAFARERS, 1978, AS AMENDED</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.leadY1 + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="24" font-weight="500" fill="' + L.INK + '">The Government of the Republic of the Philippines,</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.leadY2 + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="24" font-weight="500" fill="' + L.INK + '">through the Maritime Industry Authority (MARINA), certifies that</text>',
      '<text x="' + (L.W / 2) + '" y="' + L.nameY + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="' + L.nameSize + '" font-weight="700" fill="' + L.INK_DARK + '">' + escapeSvgXml(L.fullName) + "</text>",
      '<line x1="' + ((L.W - L.nameW) / 2) + '" y1="' + (L.nameY + 6) + '" x2="' + ((L.W + L.nameW) / 2) + '" y2="' + (L.nameY + 6) + '" stroke="' + L.INK_DARK + '" stroke-width="3"/>',
      L.qualLines.map(function (ln, idx) {
        return '<text x="' + L.MARGIN_X + '" y="' + (L.qualStartY + idx * 31) + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="23.5" font-weight="500" fill="' + L.INK + '">' + escapeSvgXml(ln) + "</text>";
      }).join(""),
      '<rect x="' + L.MARGIN_X + '" y="' + L.t1Top + '" width="' + L.CONTENT_W + '" height="' + (L.t1HeadH + L.t1BodyH) + '" fill="none" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<line x1="' + L.MARGIN_X + '" y1="' + (L.t1Top + L.t1HeadH) + '" x2="' + (L.MARGIN_X + L.CONTENT_W) + '" y2="' + (L.t1Top + L.t1HeadH) + '" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<line x1="' + (L.MARGIN_X + L.t1Col1) + '" y1="' + L.t1Top + '" x2="' + (L.MARGIN_X + L.t1Col1) + '" y2="' + (L.t1Top + L.t1HeadH + L.t1BodyH) + '" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<line x1="' + (L.MARGIN_X + L.t1Col1 + L.t1Col2) + '" y1="' + L.t1Top + '" x2="' + (L.MARGIN_X + L.t1Col1 + L.t1Col2) + '" y2="' + (L.t1Top + L.t1HeadH + L.t1BodyH) + '" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<text x="' + (L.MARGIN_X + L.t1Col1 / 2) + '" y="' + (L.t1Top + 36) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22.5" font-weight="600" fill="' + L.INK_DARK + '">FUNCTION</text>',
      '<text x="' + (L.MARGIN_X + L.t1Col1 + L.t1Col2 / 2) + '" y="' + (L.t1Top + 36) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22.5" font-weight="600" fill="' + L.INK_DARK + '">LEVEL</text>',
      '<text x="' + (L.MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2) + '" y="' + (L.t1Top + 36) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22.5" font-weight="600" fill="' + L.INK_DARK + '">LIMITATIONS APPLYING (IF ANY)</text>',
      blockXml(L.fnLines, L.MARGIN_X + L.t1Col1 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32),
      blockXml(L.lvlLines, L.MARGIN_X + L.t1Col1 + L.t1Col2 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32),
      blockXml(L.lim1Lines, L.MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, L.isDualNone1 ? 46 : 36),
      L.capLeadLines.map(function (ln, idx) {
        return '<text x="' + L.MARGIN_X + '" y="' + (L.capLeadStartY + idx * 31) + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="23.5" font-weight="500" fill="' + L.INK + '">' + escapeSvgXml(ln) + "</text>";
      }).join(""),
      '<rect x="' + L.MARGIN_X + '" y="' + L.t2Top + '" width="' + L.CONTENT_W + '" height="' + (L.t2HeadH + L.t2BodyH) + '" fill="none" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<line x1="' + L.MARGIN_X + '" y1="' + (L.t2Top + L.t2HeadH) + '" x2="' + (L.MARGIN_X + L.CONTENT_W) + '" y2="' + (L.t2Top + L.t2HeadH) + '" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<line x1="' + (L.MARGIN_X + L.t2Col1) + '" y1="' + L.t2Top + '" x2="' + (L.MARGIN_X + L.t2Col1) + '" y2="' + (L.t2Top + L.t2HeadH + L.t2BodyH) + '" stroke="' + L.BORDER + '" stroke-width="2.4"/>',
      '<text x="' + (L.MARGIN_X + L.t2Col1 / 2) + '" y="' + (L.t2Top + 35) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22.5" font-weight="600" fill="' + L.INK_DARK + '">CAPACITY</text>',
      '<text x="' + (L.MARGIN_X + L.t2Col1 + L.t2Col2 / 2) + '" y="' + (L.t2Top + 35) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22.5" font-weight="600" fill="' + L.INK_DARK + '">LIMITATIONS APPLYING (IF ANY)</text>',
      blockXml(L.capLines, L.MARGIN_X + L.t2Col1 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, 32),
      blockXml(L.lim2Lines, L.MARGIN_X + L.t2Col1 + L.t2Col2 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, L.isDualNone2 ? 46 : 36),
      '<image href="' + escapeSvgXml(sealUrl) + '" x="' + (L.logoCenterX - 73) + '" y="' + (L.sigRowTop + 4) + '" width="146" height="182" preserveAspectRatio="xMidYMid meet"/>',
      '<text x="' + L.sigCenterX + '" y="' + L.sigY + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22" font-weight="700" fill="' + L.INK_DARK + '">Atty. HERNANI N. FABIA</text>',
      '<line x1="' + (L.sigCenterX - 146) + '" y1="' + (L.sigY + 11) + '" x2="' + (L.sigCenterX + 146) + '" y2="' + (L.sigY + 11) + '" stroke="' + L.INK_DARK + '" stroke-width="2"/>',
      '<text x="' + L.sigCenterX + '" y="' + (L.sigY + 38) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="20.5" font-weight="500" fill="' + L.INK + '">Administrator</text>',
      '<text x="' + L.sigCenterX + '" y="' + (L.sigY + 66) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="21" font-weight="700" fill="' + L.INK_DARK + '">MARITIME INDUSTRY AUTHORITY</text>',
      '<text x="' + L.sigCenterX + '" y="' + (L.sigY + 91) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="18.5" font-weight="500" fill="' + L.INK + '">Bonifacio Drive corner 20th Street,</text>',
      '<text x="' + L.sigCenterX + '" y="' + (L.sigY + 114) + '" text-anchor="middle" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="18.5" font-weight="500" fill="' + L.INK + '">Port Area, Manila, 1018 Philippines</text>',
      '<image href="' + escapeSvgXml(sigDataUri) + '" x="' + (L.sigCenterX - 158) + '" y="' + (L.sigRowTop - 22) + '" width="316" height="148" preserveAspectRatio="xMidYMid meet"/>',
      L.noticeLines.map(function (ln, idx) {
        return '<text x="' + L.MARGIN_X + '" y="' + (L.noticeStartY + idx * 32) + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22" font-weight="500" fill="' + L.INK + '">' + escapeSvgXml(ln) + "</text>";
      }).join(""),
      '<text x="' + L.MARGIN_X + '" y="' + L.urlY + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22" font-weight="500" fill="' + L.INK + '">https://online-appointmentmarinagov.ph/verify-id-certificate</text>',
      L.serialStr ? ('<text x="140" y="' + L.snCenterY + '" transform="rotate(-90 140 ' + L.snCenterY + ')" text-anchor="middle" dominant-baseline="central" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="32.5" font-weight="700" fill="' + L.INK_DARK + '">SN: ' + escapeSvgXml(L.serialStr) + "</text>") : "",
      L.metaRows.map(function (mr) {
        return '<text x="' + L.labelX + '" y="' + mr.ry + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22" font-weight="500" fill="' + L.INK + '">' + escapeSvgXml(mr.label) + "</text>" +
          '<text x="' + L.colonX + '" y="' + mr.ry + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="22" font-weight="500" fill="' + L.INK + '">:</text>' +
          '<text x="' + L.valX + '" y="' + mr.ry + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="' + mr.valSize + '" font-weight="700" fill="' + L.INK_DARK + '">' + escapeSvgXml(mr.val) + "</text>" +
          '<line x1="' + L.valX + '" y1="' + (mr.ry + 8) + '" x2="' + L.valLineEndX + '" y2="' + (mr.ry + 8) + '" stroke="' + L.INK_DARK + '" stroke-width="2"/>';
      }).join(""),
      qrUrl ? ('<image href="' + escapeSvgXml(qrUrl) + '" xlink:href="' + escapeSvgXml(qrUrl) + '" x="' + L.qrX + '" y="' + L.qrY + '" width="' + L.qrSize + '" height="' + L.qrSize + '" style="image-rendering:pixelated;"/>') : "",
      photoUrl ? ('<image href="' + escapeSvgXml(photoUrl) + '" xlink:href="' + escapeSvgXml(photoUrl) + '" x="' + L.photoX + '" y="' + L.photoY + '" width="' + L.photoW + '" height="' + L.photoH + '" preserveAspectRatio="xMidYMid meet"/>') : "",
      '<text x="' + L.MARGIN_X + '" y="' + L.sigLineY + '" text-anchor="start" font-family="' + escapeSvgXml(L.FONT_STACK) + '" font-size="19.5" font-weight="500" fill="' + L.INK + '">' + escapeSvgXml(L.sigLabel) + "</text>",
      '<line x1="' + (L.MARGIN_X + L.sigLabelW + 10) + '" y1="' + (L.sigLineY + 2) + '" x2="' + (L.MARGIN_X + L.sigLabelW + 306) + '" y2="' + (L.sigLineY + 2) + '" stroke="' + L.INK_DARK + '" stroke-width="2"/>',
      "</svg></div></body></html>"
    ];
    return parts.join("");
  }

  function renderCertificateCanvasAtScale(L, imgs, scaleFactor) {
    var crestImg = imgs[0];
    var logoImg = imgs[1];
    var sigImg = imgs[2];
    var qrImg = imgs[3];
    var photoImg = imgs[4];
    var W = L.W;
    var H = L.H;
    var MARGIN_X = L.MARGIN_X;
    var CONTENT_W = L.CONTENT_W;
    var INK = L.INK;
    var INK_DARK = L.INK_DARK;
    var BORDER = L.BORDER;
    var FONT_STACK = L.FONT_STACK;

    var canvas = document.createElement("canvas");
    canvas.width = Math.round(W * scaleFactor);
    canvas.height = Math.round(H * scaleFactor);
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.scale(scaleFactor, scaleFactor);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    drawParchmentPaper(ctx, W, H);

    if (crestImg) {
      var crestRatio = (crestImg.height && crestImg.width) ? (crestImg.height / crestImg.width) : 1.108;
      ctx.drawImage(crestImg, (W - L.crestW) / 2, L.crestY, L.crestW, Math.round(L.crestW * crestRatio));
    }

    ctx.fillStyle = INK_DARK;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = "700 25.5px " + FONT_STACK;
    ctx.fillText("REPUBLIC OF THE PHILIPPINES", W / 2, L.repY);

    ctx.font = "700 24.5px " + FONT_STACK;
    ctx.fillText("CERTIFICATE ISSUED UNDER THE PROVISIONS OF THE INTERNATIONAL", W / 2, L.convY1);
    ctx.fillText("CONVENTION ON STANDARDS OF TRAINING, CERTIFICATION AND WATCHKEEPING", W / 2, L.convY2);
    ctx.fillText("FOR SEAFARERS, 1978, AS AMENDED", W / 2, L.convY3);

    ctx.fillStyle = INK;
    ctx.font = "500 24px " + FONT_STACK;
    ctx.fillText("The Government of the Republic of the Philippines,", W / 2, L.leadY1);
    ctx.fillText("through the Maritime Industry Authority (MARINA), certifies that", W / 2, L.leadY2);

    ctx.fillStyle = INK_DARK;
    ctx.font = "700 " + L.nameSize + "px " + FONT_STACK;
    ctx.fillText(L.fullName, W / 2, L.nameY);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo((W - L.nameW) / 2, L.nameY + 6);
    ctx.lineTo((W + L.nameW) / 2, L.nameY + 6);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = INK;
    ctx.font = "500 23.5px " + FONT_STACK;
    for (var q = 0; q < L.qualLines.length; q++) {
      ctx.fillText(L.qualLines[q], MARGIN_X, L.qualStartY + q * 31);
    }

    ctx.strokeStyle = BORDER;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(MARGIN_X, L.t1Top, CONTENT_W, L.t1HeadH + L.t1BodyH);
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, L.t1Top + L.t1HeadH);
    ctx.lineTo(MARGIN_X + CONTENT_W, L.t1Top + L.t1HeadH);
    ctx.moveTo(MARGIN_X + L.t1Col1, L.t1Top);
    ctx.lineTo(MARGIN_X + L.t1Col1, L.t1Top + L.t1HeadH + L.t1BodyH);
    ctx.moveTo(MARGIN_X + L.t1Col1 + L.t1Col2, L.t1Top);
    ctx.lineTo(MARGIN_X + L.t1Col1 + L.t1Col2, L.t1Top + L.t1HeadH + L.t1BodyH);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = INK_DARK;
    ctx.font = "600 22.5px " + FONT_STACK;
    ctx.fillText("FUNCTION", MARGIN_X + L.t1Col1 / 2, L.t1Top + 36);
    ctx.fillText("LEVEL", MARGIN_X + L.t1Col1 + L.t1Col2 / 2, L.t1Top + 36);
    ctx.fillText("LIMITATIONS APPLYING (IF ANY)", MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2, L.t1Top + 36);

    var drawCenteredBlock = function (lines, cx, boxTop, boxH, lineH) {
      var totalH = lines.length * lineH;
      var startY = boxTop + (boxH - totalH) / 2 + lineH * 0.72;
      for (var i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], cx, startY + i * lineH);
      }
    };

    ctx.fillStyle = INK_DARK;
    ctx.font = "700 23.5px " + FONT_STACK;
    drawCenteredBlock(L.fnLines, MARGIN_X + L.t1Col1 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32);
    drawCenteredBlock(L.lvlLines, MARGIN_X + L.t1Col1 + L.t1Col2 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, 32);
    drawCenteredBlock(L.lim1Lines, MARGIN_X + L.t1Col1 + L.t1Col2 + L.t1Col3 / 2, L.t1Top + L.t1HeadH, L.t1BodyH, L.isDualNone1 ? 46 : 36);

    ctx.textAlign = "left";
    ctx.fillStyle = INK;
    ctx.font = "500 23.5px " + FONT_STACK;
    for (var cIdx = 0; cIdx < L.capLeadLines.length; cIdx++) {
      ctx.fillText(L.capLeadLines[cIdx], MARGIN_X, L.capLeadStartY + cIdx * 31);
    }

    ctx.strokeStyle = BORDER;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(MARGIN_X, L.t2Top, CONTENT_W, L.t2HeadH + L.t2BodyH);
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, L.t2Top + L.t2HeadH);
    ctx.lineTo(MARGIN_X + CONTENT_W, L.t2Top + L.t2HeadH);
    ctx.moveTo(MARGIN_X + L.t2Col1, L.t2Top);
    ctx.lineTo(MARGIN_X + L.t2Col1, L.t2Top + L.t2HeadH + L.t2BodyH);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = INK_DARK;
    ctx.font = "600 22.5px " + FONT_STACK;
    ctx.fillText("CAPACITY", MARGIN_X + L.t2Col1 / 2, L.t2Top + 35);
    ctx.fillText("LIMITATIONS APPLYING (IF ANY)", MARGIN_X + L.t2Col1 + L.t2Col2 / 2, L.t2Top + 35);

    ctx.fillStyle = INK_DARK;
    ctx.font = "700 23.5px " + FONT_STACK;
    drawCenteredBlock(L.capLines, MARGIN_X + L.t2Col1 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, 32);
    drawCenteredBlock(L.lim2Lines, MARGIN_X + L.t2Col1 + L.t2Col2 / 2, L.t2Top + L.t2HeadH, L.t2BodyH, L.isDualNone2 ? 46 : 36);

    if (logoImg) {
      var mW = 146;
      var mRatio = (logoImg.height && logoImg.width) ? (logoImg.height / logoImg.width) : 1.25;
      ctx.drawImage(logoImg, L.logoCenterX - mW / 2, L.sigRowTop + 4, mW, Math.round(mW * mRatio));
    }

    ctx.textAlign = "center";
    ctx.fillStyle = INK_DARK;
    ctx.font = "700 22px " + FONT_STACK;
    ctx.fillText("Atty. HERNANI N. FABIA", L.sigCenterX, L.sigY);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(L.sigCenterX - 146, L.sigY + 11);
    ctx.lineTo(L.sigCenterX + 146, L.sigY + 11);
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.font = "500 20.5px " + FONT_STACK;
    ctx.fillText("Administrator", L.sigCenterX, L.sigY + 38);
    ctx.font = "700 21px " + FONT_STACK;
    ctx.fillText("MARITIME INDUSTRY AUTHORITY", L.sigCenterX, L.sigY + 66);
    ctx.font = "500 18.5px " + FONT_STACK;
    ctx.fillText("Bonifacio Drive corner 20th Street,", L.sigCenterX, L.sigY + 91);
    ctx.fillText("Port Area, Manila, 1018 Philippines", L.sigCenterX, L.sigY + 114);

    if (sigImg) {
      ctx.drawImage(sigImg, L.sigCenterX - 158, L.sigRowTop - 22, 316, 148);
    }

    ctx.textAlign = "left";
    ctx.fillStyle = INK;
    ctx.font = "500 22px " + FONT_STACK;
    for (var nIdx = 0; nIdx < L.noticeLines.length; nIdx++) {
      ctx.fillText(L.noticeLines[nIdx], MARGIN_X, L.noticeStartY + nIdx * 32);
    }
    ctx.fillText("https://online-appointmentmarinagov.ph/verify-id-certificate", MARGIN_X, L.urlY);

    if (L.serialStr) {
      ctx.save();
      ctx.translate(140, L.snCenterY);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = INK_DARK;
      ctx.font = "700 32.5px " + FONT_STACK;
      ctx.fillText("SN: " + L.serialStr, 0, 0);
      ctx.restore();
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    for (var rIdx = 0; rIdx < L.metaRows.length; rIdx++) {
      var mr = L.metaRows[rIdx];
      ctx.fillStyle = INK;
      ctx.font = "500 22px " + FONT_STACK;
      ctx.fillText(mr.label, L.labelX, mr.ry);
      ctx.fillText(":", L.colonX, mr.ry);
      ctx.fillStyle = INK_DARK;
      ctx.font = "700 " + mr.valSize + "px " + FONT_STACK;
      ctx.fillText(mr.val, L.valX, mr.ry);
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(L.valX, mr.ry + 8);
      ctx.lineTo(L.valLineEndX, mr.ry + 8);
      ctx.stroke();
    }

    if (qrImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(qrImg, L.qrX, L.qrY, L.qrSize, L.qrSize);
      ctx.restore();
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(L.qrX, L.qrY, L.qrSize, L.qrSize);
    }

    if (photoImg && photoImg.width && photoImg.height) {
      var scale = Math.min(L.photoW / photoImg.width, L.photoH / photoImg.height);
      var dw = photoImg.width * scale;
      var dh = photoImg.height * scale;
      var dx = L.photoX + (L.photoW - dw) / 2;
      var dy = L.photoY + (L.photoH - dh) / 2;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(photoImg, dx, dy, dw, dh);
      ctx.restore();
    } else {
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.arc(L.photoX + L.photoW / 2, L.photoY + 102, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(L.photoX + L.photoW / 2, L.photoY + 236, 76, Math.PI, 0);
      ctx.fill();
    }

    ctx.textAlign = "left";
    ctx.fillStyle = INK;
    ctx.font = "500 19.5px " + FONT_STACK;
    ctx.fillText(L.sigLabel, MARGIN_X, L.sigLineY);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X + L.sigLabelW + 10, L.sigLineY + 2);
    ctx.lineTo(MARGIN_X + L.sigLabelW + 306, L.sigLineY + 2);
    ctx.stroke();

    return canvas;
  }

  function isCanvasRenderedHealthy(canvas) {
    if (!canvas || !canvas.width || !canvas.height) return false;
    try {
      var cx = canvas.getContext("2d");
      if (!cx) return false;
      var w = canvas.width;
      var h = canvas.height;
      var pts = [
        [12, 12],
        [Math.max(0, w - 12), 12],
        [12, Math.max(0, h - 12)],
        [Math.floor(w / 2), 20]
      ];
      for (var i = 0; i < pts.length; i++) {
        var px = cx.getImageData(pts[i][0], pts[i][1], 1, 1).data;
        if (!px || px[3] !== 255 || px[0] <= 180 || px[1] <= 170 || px[2] <= 120) {
          return false;
        }
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function renderMarinaCertificateCanvasPng(certData) {
    var L = computeCertificateLayout(certData);
    var crestPrimaryUrl = "/static/media/ph-coat-of-arms.svg?v=20261130c";
    var crestFallbackUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(PHILIPPINES_CREST_SVG);
    var sigUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(FABIA_SIGNATURE_SVG);
    var logoPrimaryUrl = "/static/media/marina-seal.svg?v=20261130c";
    var logoFallbackUrl = window.__MARINA_LOGO__ || "/static/media/marina-logo.png";

    return Promise.all([
      rasterizeToPngDataUrl(crestPrimaryUrl, 420, 466, false)
        .then(function (u) { return loadCanvasImage(u); })
        .then(function (img) { return img || loadCanvasImage(crestFallbackUrl); }),
      rasterizeToPngDataUrl(logoPrimaryUrl, 320, 400, false)
        .then(function (u) { return loadCanvasImage(u); })
        .then(function (img) { return img || loadCanvasImage(logoFallbackUrl); }),
      rasterizeToPngDataUrl(sigUrl, 632, 296, false).then(function (u) { return loadCanvasImage(u); }),
      rasterizeToPngDataUrl(certData.qrDataUrl || "", 540, 540, true).then(function (u) { return loadCanvasImage(u); }),
      stripPassportPhotoBgToDataUrl(certData.photo || "", 492).then(function (u) { return loadCanvasImage(u); })
    ]).then(function (imgs) {
      var tryScaleList = [1.2, 1.0, 0.75];
      var attemptAtIndex = function (idx) {
        if (idx >= tryScaleList.length) {
          var lastCanvas = renderCertificateCanvasAtScale(L, imgs, 0.75);
          return canvasToPngBlob(lastCanvas).then(function (fbBlob) {
            if (fbBlob && fbBlob.size > 1024 && isCanvasRenderedHealthy(lastCanvas)) {
              return { blob: fbBlob, blobUrl: URL.createObjectURL(fbBlob) };
            }
            var fallbackData = lastCanvas ? lastCanvas.toDataURL("image/jpeg", 0.94) : "";
            var jBlob = dataUrlToBlob(fallbackData);
            return {
              blob: jBlob,
              blobUrl: jBlob ? URL.createObjectURL(jBlob) : fallbackData
            };
          });
        }
        var canvas = renderCertificateCanvasAtScale(L, imgs, tryScaleList[idx]);
        if (!isCanvasRenderedHealthy(canvas)) {
          return attemptAtIndex(idx + 1);
        }
        return canvasToPngBlob(canvas).then(function (blob) {
          if (blob && blob.size > 4096) {
            return { blob: blob, blobUrl: URL.createObjectURL(blob) };
          }
          return attemptAtIndex(idx + 1);
        });
      };
      return attemptAtIndex(0);
    });
  }

  function fmtDate(val) {
    if (!val) return "-";
    var s = String(val).trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
    if (m) return m[1] + "-" + m[2] + "-" + m[3];
    return s;
  }

  function formatInitials(u) {
    var f = (u.first_name || "").trim()[0] || "";
    var l = (u.last_name || "").trim()[0] || "";
    var pair = (f + l).toUpperCase();
    return pair || ((u.email || "U")[0] || "U").toUpperCase();
  }

  function fullNameOf(u) {
    if (!u) return "-";
    return u.name || [u.first_name, u.middle_name, u.last_name, u.suffix].filter(Boolean).join(" ").trim() || u.email || "-";
  }

  function statusClass(status) {
    var s = String(status || "").toUpperCase();
    if (s === "VALID" || s === "ACTIVE" || s === "CONFIRMED" || s === "PAID" || s === "PASSED") return "adm-status-ok";
    if (s === "ON HOLD" || s === "FOR EVALUATION" || s === "PENDING" || s === "UNPAID") return "adm-status-warn";
    return "adm-status-err";
  }

  var RECORD_TYPE_LABELS = [
    { key: "medical_record", label: "Medical Record" },
    { key: "vaccination_record", label: "Vaccination Record" },
    { key: "service_record", label: "Service Record" },
    { key: "certificate", label: "Certificates" },
    { key: "training", label: "Training" },
    { key: "assessment", label: "Assessment" },
    { key: "application", label: "Application" },
    { key: "appointment", label: "Appointments" }
  ];

  var ADMIN_VACCINE_BRANDS = [
    "Oxford - AstraZeneca",
    "Pfizer-BioNTech",
    "Moderna",
    "Sinovac (CoronaVac)",
    "Janssen (Johnson & Johnson)",
    "Sputnik V",
    "Covaxin",
    "Sinopharm",
    "Novavax",
    "Other"
  ];

  var ADMIN_VACCINE_DOSES = [
    "Fully vaccinated",
    "1st Dose",
    "2nd Dose",
    "Booster",
    "Not vaccinated"
  ];

  function normalizeVacAdminPayload(p) {
    var src = p || {};
    var vRaw = String(src.is_vaccinated || "").trim().toLowerCase();
    var isVac = (vRaw === "no" || vRaw === "false" || vRaw === "0") ? "No" : "Yes";
    var dRaw = String(src.dose || "").trim();
    var dLow = dRaw.toLowerCase();
    var dose = dRaw || "Fully vaccinated";
    if (dLow === "fully vaccinated") dose = "Fully vaccinated";
    else if (dLow === "first dose only" || dLow === "1st dose") dose = "1st Dose";
    else if (dLow === "2nd dose" || dLow === "second dose") dose = "2nd Dose";
    else if (dLow === "with booster" || dLow === "booster") dose = "Booster";
    else if (dLow === "not vaccinated" || dLow === "none") dose = "Not vaccinated";
    return Object.assign({}, src, {
      is_vaccinated: isVac,
      vaccine: src.vaccine || src.vaccine_type || "Oxford - AstraZeneca",
      dose: dose,
      first_dose_date: src.first_dose_date || "",
      second_dose_date: src.second_dose_date || ""
    });
  }

  function normalizeMedicalAdminPayload(p) {
    var src = p || {};
    return Object.assign({}, src, {
      clinic: src.clinic || "",
      address: src.address || "",
      medical_practitioner: src.medical_practitioner || "",
      findings: src.findings || src.status || "FIT FOR SEA DUTY",
      prc_id_no: src.prc_id_no || "",
      date_issued: src.date_issued || src.date || "",
      date_expiry: src.date_expiry || "",
      date_entered: src.date_entered || new Date().toISOString().slice(0, 10)
    });
  }

  function normalizeServiceAdminPayload(p) {
    var src = p || {};
    return Object.assign({}, src, {
      vessel_name: src.vessel_name || "",
      gross_tonnage: src.gross_tonnage || "",
      vessel_type: src.vessel_type || src.type_of_vessel || "",
      imo_no: src.imo_no || "",
      engagement_date_place: src.engagement_date_place || src.embarkation_date || "",
      discharge_date_place: src.discharge_date_place || src.disembarkation_date || "",
      position: src.position || src.grade_rank || "",
      voyage_description: src.voyage_description || "",
      company_name: src.company_name || src.name_of_company || "",
      remark: src.remark || src.remarks || ""
    });
  }

  function defaultExamScheduleForm(item) {
    var src = item || {};
    return {
      id: src.id || "",
      schedule_date: src.schedule_date || "2026-11-26",
      period_time: src.period_time || "8 - 12 AM",
      available: (src.available === 0 || src.available) ? Number(src.available) : 0,
      category: src.category || "REGULAR",
      department: src.department || "DECK",
      venue: src.venue || "MANILA",
      more_count: (src.more_count === 0 || src.more_count) ? Number(src.more_count) : 6
    };
  }

  function defaultRecordPayload(type) {
    if (type === "certificate") {
      return {
        certificate_no: "",
        name: "",
        limitation: "NONE",
        limitations: ["NONE"],
        serial_no: "",
        date_issued: "",
        date_expired: "",
        type: "COC",
        function_name: "",
        functions: [""],
        level_of_responsibility: "OPERATIONAL",
        regulation_no: "II/1",
        capacity: "",
        capacities: [""],
        status: "VALID",
        bucket_status: "Valid",
        action: "",
        signed_certificate: "",
        signed_certificate_name: "",
        signed_certificate_data: ""
      };
    }
    if (type === "training") {
      return { center: "", course: "", batch_no: "", date_completed: "" };
    }
    if (type === "medical_record") {
      return {
        clinic: "",
        address: "",
        medical_practitioner: "",
        findings: "FIT FOR SEA DUTY",
        prc_id_no: "",
        date_issued: "",
        date_expiry: "",
        date_entered: new Date().toISOString().slice(0, 10)
      };
    }
    if (type === "service_record") {
      return {
        vessel_name: "",
        gross_tonnage: "",
        vessel_type: "",
        imo_no: "",
        engagement_date_place: "",
        discharge_date_place: "",
        position: "",
        voyage_description: "",
        company_name: "",
        remark: "OK"
      };
    }
    if (type === "assessment") {
      return { assessment_type: "THEORETICAL", level: "OPERATIONAL LEVEL", initial_date: "", date_passed: "", file: "PASSED" };
    }
    if (type === "vaccination_record") {
      return {
        is_vaccinated: "Yes",
        vaccine: "Oxford - AstraZeneca",
        dose: "Fully vaccinated",
        first_dose_date: "",
        second_dose_date: ""
      };
    }
    if (type === "application") {
      return {
        transaction_name: "Certificate of Competency (COC)",
        transaction_type: "REGULAR",
        transaction_category: "ISSUANCE",
        transaction_document: "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
        branch: "MARINA CENTRAL OFFICE (MANILA)",
        amount: "250.00",
        payment_status: "PAID",
        payment_channel: "LANDBANK / EPAY",
        status: "FOR EVALUATION",
        appointment_date: "",
        remarks: "Encoded by Administrator"
      };
    }
    return {
      branch: "MARINA CENTRAL OFFICE (MANILA)",
      transaction_type: "Certificate of Competency (COC) — Issuance / Revalidation",
      schedule_date: "",
      slot_period: "08:00 AM - 12:00 PM",
      status: "CONFIRMED"
    };
  }

  function defaultCertForm(c) {
    var src = c || {};
    var limList = parseAdminListEntries(src.limitations != null ? src.limitations : src.limitation, ["NONE"]);
    var capList = parseAdminListEntries(src.capacities != null && src.capacities.length ? src.capacities : src.capacity, [""]);
    var fnList = parseAdminListEntries(src.functions != null && src.functions.length ? src.functions : (src.function_name || src.function), [""]);
    if (!capList.length) capList = [""];
    if (!fnList.length) fnList = [""];
    if (!limList.length) limList = ["NONE"];
    return {
      id: src.id || "",
      serial_number: src.serial_number || "",
      certificate_no: src.certificate_no || src.certificate_number || "",
      full_name: src.full_name || "",
      certificate_type: src.certificate_type || "Certificate of Competency",
      title_of_certificate: src.title_of_certificate || "",
      function_name: fnList.filter(Boolean).join("\n"),
      functions: fnList,
      level_of_responsibility: src.level_of_responsibility || "Operational",
      regulation_no: src.regulation_no || "",
      capacity: capList.filter(Boolean).join("\n"),
      capacities: capList,
      status: src.status || "VALID",
      issue_date: src.issue_date || "",
      expiry_date: src.expiry_date || "",
      revalidation_date: src.revalidation_date || "--",
      birth_date: src.birth_date || "",
      limitations: limList,
      remarks: src.remarks || "Verified MARINA MISMO Record",
      photo: (src.photo && src.photo.indexOf("adamu.png") === -1) ? src.photo : (src.image_url || src.document_url || "")
    };
  }

  function defaultNewUserForm() {
    return {
      first_name: "",
      middle_name: "",
      last_name: "",
      suffix: "",
      email: "",
      password: "",
      srn: "",
      sirb_no: "",
      gender: "MALE",
      birth_date: "1995-01-01",
      civil_status: "SINGLE",
      citizenship: "FILIPINO",
      contact_number: "",
      department: "DECK",
      rank_name: "",
      manning_agency: "",
      current_address: "",
      profile_type: "SiteUser"
    };
  }

  function AdminConsole(props) {
    ensureReactBase();
    var React = window.__MARINA_REACT__;
    React.Component.call(this, props);

    this.state = {
      section: "overview",
      loading: true,
      saving: false,
      overview: { counts: { users: 0, certificates: 0, documents: 0, records: 0 }, recentUsers: [], recentCertificates: [] },
      users: [],
      usersQuery: "",
      usersRoleFilter: "ALL",
      selectedUserDetail: null,
      userEditForm: null,
      userInspectorTab: "profile",
      userRecordType: "certificate",
      userEditingRecordId: null,
      userRecordForm: defaultRecordPayload("certificate"),
      showAddUserModal: false,
      newUserForm: defaultNewUserForm(),
      showUserDocModal: false,
      userDocEditingId: null,
      userDocTargetId: "",
      userDocTargetName: "",
      userDocForm: { label: "", description: "", file_name: "", file_data: "", file_type: "" },
      certificates: [],
      certsQuery: "",
      certsStatusFilter: "ALL",
      showCertModal: false,
      certEditingId: null,
      certForm: defaultCertForm(),
      globalDocs: [],
      docsQuery: "",
      examSchedules: [],
      examQuery: "",
      examVenueFilter: "ALL",
      showExamModal: false,
      examEditingId: null,
      examForm: defaultExamScheduleForm(),
      previewDoc: null,
      confirmModal: null,
      qrModal: null,
      certImageModal: null,
      qrPreviewCache: {}
    };

    var self = this;

    this.api = function (url, opts) {
      var db = window.__MARINA_BROWSER_DB__;
      return db.apiFetch(url, opts);
    };

    this.notify = function (type, text) {
      if (props.onToast) props.onToast(type, text);
    };

    this.loadSectionData = function (targetSection) {
      var sec = targetSection || self.state.section;
      self.setState({ loading: true });

      if (sec === "overview") {
        self.api("/api/admin/overview", { method: "GET" }).then(function (res) {
          if (res.ok && res.data) {
            self.setState({ overview: res.data, loading: false });
          } else {
            self.setState({ loading: false });
            self.notify("error", (res.data && res.data.message) || "Failed to load admin overview.");
          }
        }).catch(function () { self.setState({ loading: false }); });
        return;
      }

      if (sec === "users") {
        self.api("/api/admin/users", { method: "GET" }).then(function (res) {
          if (res.ok && res.data) {
            self.setState({ users: res.data.data || [], loading: false });
          } else {
            self.setState({ loading: false });
            self.notify("error", (res.data && res.data.message) || "Failed to load users.");
          }
        }).catch(function () { self.setState({ loading: false }); });
        return;
      }

      if (sec === "certificates") {
        self.api("/api/admin/certificates", { method: "GET" }).then(function (res) {
          if (res.ok && res.data) {
            self.setState({ certificates: res.data.data || [], loading: false });
          } else {
            self.setState({ loading: false });
            self.notify("error", (res.data && res.data.message) || "Failed to load certificates.");
          }
        }).catch(function () { self.setState({ loading: false }); });
        return;
      }

      if (sec === "documents") {
        Promise.all([
          self.api("/api/admin/documents", { method: "GET" }),
          self.state.users.length ? Promise.resolve({ ok: true, data: { data: self.state.users } }) : self.api("/api/admin/users", { method: "GET" })
        ]).then(function (results) {
          var docsRes = results[0];
          var usersRes = results[1];
          self.setState({
            globalDocs: docsRes.ok && docsRes.data ? (docsRes.data.data || []) : [],
            users: usersRes.ok && usersRes.data ? (usersRes.data.data || self.state.users) : self.state.users,
            loading: false
          });
        }).catch(function () { self.setState({ loading: false }); });
        return;
      }

      if (sec === "schedules") {
        self.api("/api/admin/exam-schedules", { method: "GET" }).then(function (res) {
          if (res.ok && res.data) {
            self.setState({ examSchedules: res.data.data || [], loading: false });
          } else {
            self.setState({ loading: false });
            self.notify("error", (res.data && res.data.message) || "Failed to load examination schedules.");
          }
        }).catch(function () { self.setState({ loading: false }); });
      }
    };

    this.switchSection = function (sec) {
      self.setState({ section: sec, selectedUserDetail: null, userEditForm: null }, function () {
        self.loadSectionData(sec);
      });
    };

    this.openUserDetail = function (userId, preferredTab) {
      self.setState({ loading: true });
      self.api("/api/admin/users/" + encodeURIComponent(userId), { method: "GET" }).then(function (res) {
        if (res.ok && res.data && res.data.user) {
          var u = res.data.user;
          var nextTab = preferredTab || self.state.userInspectorTab || "profile";
          if (nextTab === "records") nextTab = self.state.userRecordType || "certificate";
          var isRecTab = RECORD_TYPE_LABELS.some(function (x) { return x.key === nextTab; });
          var nextRecType = isRecTab ? nextTab : (self.state.userRecordType || "certificate");
          var nextRecForm = defaultRecordPayload(nextRecType);
          var nextEditRecId = null;
          if (nextRecType === "vaccination_record") {
            var existingVac = (res.data.records || []).filter(function (r) { return r.record_type === "vaccination_record"; })[0];
            if (existingVac) {
              nextRecForm = normalizeVacAdminPayload(Object.assign({}, defaultRecordPayload("vaccination_record"), existingVac.payload || {}));
              nextEditRecId = existingVac.id;
            }
          }
          self.setState({
            section: "users",
            selectedUserDetail: res.data,
            userEditForm: Object.assign({}, u, { new_password: "" }),
            userInspectorTab: nextTab,
            userRecordType: nextRecType,
            userEditingRecordId: nextEditRecId,
            userRecordForm: nextRecForm,
            loading: false
          });
        } else {
          self.setState({ loading: false });
          self.notify("error", (res.data && res.data.message) || "Failed to load user details.");
        }
      }).catch(function () { self.setState({ loading: false }); });
    };

    this.selectUserInspectorTab = function (tabId) {
      var detail = self.state.selectedUserDetail || {};
      var allRecs = detail.records || [];
      var isRecTab = RECORD_TYPE_LABELS.some(function (x) { return x.key === tabId; });
      if (!isRecTab) {
        self.setState({ userInspectorTab: tabId, userEditingRecordId: null });
        return;
      }
      var nextForm = defaultRecordPayload(tabId);
      var nextEditId = null;
      if (tabId === "vaccination_record") {
        var existingVac = allRecs.filter(function (r) { return r.record_type === "vaccination_record"; })[0];
        if (existingVac) {
          nextForm = normalizeVacAdminPayload(Object.assign({}, defaultRecordPayload("vaccination_record"), existingVac.payload || {}));
          nextEditId = existingVac.id;
        }
      }
      self.setState({
        userInspectorTab: tabId,
        userRecordType: tabId,
        userEditingRecordId: nextEditId,
        userRecordForm: nextForm
      });
    };

    this.handleCreateUser = function (ev) {
      ev.preventDefault();
      self.setState({ saving: true });
      self.api("/api/admin/users", {
        method: "POST",
        body: JSON.stringify(self.state.newUserForm)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok && res.data && res.data.data) {
          self.notify("success", res.data.message || "User created.");
          var created = res.data.data;
          self.setState({
            showAddUserModal: false,
            newUserForm: defaultNewUserForm(),
            users: [created].concat(self.state.users || [])
          });
          if (self.state.section === "overview") self.loadSectionData("overview");
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to create user.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to create user.");
      });
    };

    this.handleSaveUserFull = function (ev) {
      ev.preventDefault();
      var detail = self.state.selectedUserDetail;
      var form = self.state.userEditForm;
      if (!detail || !detail.user || !form) return;
      self.setState({ saving: true });
      self.api("/api/admin/users/" + encodeURIComponent(detail.user.id), {
        method: "PUT",
        body: JSON.stringify(form)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok && res.data && res.data.data) {
          var updated = res.data.data;
          self.notify("success", res.data.message || "User updated.");
          var nextUsers = (self.state.users || []).map(function (u) {
            return u.id === updated.id ? Object.assign({}, u, updated) : u;
          });
          self.setState({
            users: nextUsers,
            selectedUserDetail: Object.assign({}, detail, { user: updated }),
            userEditForm: Object.assign({}, updated, { new_password: "" })
          });
          if (props.currentUser && props.currentUser.id === updated.id && props.onRefreshPortal) {
            props.onRefreshPortal();
          }
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to update user.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to update user.");
      });
    };

    this.handleUploadUserPhoto = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (loadEv) {
        var raw = loadEv.target.result;
        var img = new Image();
        img.onload = function () {
          try {
            var maxDim = 1400;
            var w = img.width || maxDim;
            var h = img.height || maxDim;
            if (w <= maxDim && h <= maxDim && raw && raw.length <= 1800000) {
              self.setState({ userEditForm: Object.assign({}, self.state.userEditForm, { photo: raw }) });
              return;
            }
            if (w > maxDim || h > maxDim) {
              if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
              else { w = Math.round((w * maxDim) / h); h = maxDim; }
            }
            var canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            var ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = "high";
              ctx.drawImage(img, 0, 0, w, h);
              var compressed = canvas.toDataURL("image/jpeg", 0.95);
              self.setState({ userEditForm: Object.assign({}, self.state.userEditForm, { photo: compressed || raw }) });
              return;
            }
          } catch (_) {}
          self.setState({ userEditForm: Object.assign({}, self.state.userEditForm, { photo: raw }) });
        };
        img.onerror = function () {
          self.setState({ userEditForm: Object.assign({}, self.state.userEditForm, { photo: raw }) });
        };
        img.src = raw;
      };
      reader.readAsDataURL(file);
    };

    this.handleUploadCertPhoto = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (loadEv) {
        var raw = loadEv.target.result;
        var img = new Image();
        img.onload = function () {
          try {
            var maxDim = 1400;
            var w = img.width || maxDim;
            var h = img.height || maxDim;
            if (w <= maxDim && h <= maxDim && raw && raw.length <= 1800000) {
              self.setState({ certForm: Object.assign({}, self.state.certForm, { photo: raw }) });
              return;
            }
            if (w > maxDim || h > maxDim) {
              if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
              else { w = Math.round((w * maxDim) / h); h = maxDim; }
            }
            var canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            var ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = "high";
              ctx.drawImage(img, 0, 0, w, h);
              var compressed = canvas.toDataURL("image/jpeg", 0.95);
              self.setState({ certForm: Object.assign({}, self.state.certForm, { photo: compressed || raw }) });
              return;
            }
          } catch (_) {}
          self.setState({ certForm: Object.assign({}, self.state.certForm, { photo: raw }) });
        };
        img.onerror = function () {
          self.setState({ certForm: Object.assign({}, self.state.certForm, { photo: raw }) });
        };
        img.src = raw;
      };
      reader.readAsDataURL(file);
    };

    this.handleAttachDocumentSubmit = function (ev) {
      ev.preventDefault();
      var uid = self.state.userDocTargetId;
      var editDocId = self.state.userDocEditingId;
      var df = self.state.userDocForm;
      if (!editDocId && !uid) {
        self.notify("error", "Please select a user.");
        return;
      }
      if (!df.label && !df.file_name) {
        self.notify("error", "Please enter a label or select a file.");
        return;
      }
      self.setState({ saving: true });
      var url = editDocId
        ? "/api/admin/documents/" + encodeURIComponent(editDocId)
        : "/api/admin/users/" + encodeURIComponent(uid) + "/documents";
      var method = editDocId ? "PUT" : "POST";
      var payload = {
        label: df.label || df.file_name,
        description: df.description || ""
      };
      if (df.file_name) payload.file_name = df.file_name;
      if (df.file_data) payload.file_data = df.file_data;
      if (df.file_type) payload.file_type = df.file_type;

      self.api(url, {
        method: method,
        body: JSON.stringify(payload)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok && res.data && res.data.data) {
          self.notify("success", res.data.message || (editDocId ? "Document updated." : "Document attached."));
          self.setState({
            showUserDocModal: false,
            userDocEditingId: null,
            userDocForm: { label: "", description: "", file_name: "", file_data: "", file_type: "" }
          });
          if (self.state.selectedUserDetail && self.state.selectedUserDetail.user && self.state.selectedUserDetail.user.id === uid) {
            self.openUserDetail(uid, "documents");
          } else if (self.state.section === "documents") {
            self.loadSectionData("documents");
          }
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to save document.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to save document.");
      });
    };

    this.handleUploadUserCertSignedFile = function (ev) {
      var f = ev.target.files && ev.target.files[0];
      if (!f) return;
      if (f.size > 6 * 1024 * 1024) {
        self.notify("error", "Please select a signed certificate file under 6 MB.");
        return;
      }
      var reader = new FileReader();
      reader.onload = function (loadEv) {
        self.setState({
          userRecordForm: Object.assign({}, self.state.userRecordForm, {
            signed_certificate: self.state.userRecordForm.signed_certificate || f.name,
            signed_certificate_name: f.name,
            signed_certificate_data: (loadEv && loadEv.target && loadEv.target.result) || ""
          })
        });
      };
      reader.readAsDataURL(f);
    };

    this.handleSaveUserRecord = function (ev) {
      ev.preventDefault();
      var detail = self.state.selectedUserDetail;
      if (!detail || !detail.user) return;
      var activeType = self.state.userRecordType;
      var editId = self.state.userEditingRecordId;
      var url = editId
        ? "/api/admin/records/" + encodeURIComponent(editId)
        : "/api/admin/users/" + encodeURIComponent(detail.user.id) + "/records";
      var method = editId ? "PUT" : "POST";
      var submittedRecForm = Object.assign({}, self.state.userRecordForm);
      if (activeType === "certificate") {
        var recFns = parseAdminListEntries(submittedRecForm.functions != null ? submittedRecForm.functions : (submittedRecForm.function_name || submittedRecForm.function), []);
        var recCaps = parseAdminListEntries(submittedRecForm.capacities != null ? submittedRecForm.capacities : submittedRecForm.capacity, []);
        var recLims = parseAdminListEntries(submittedRecForm.limitations != null ? submittedRecForm.limitations : submittedRecForm.limitation, ["NONE"]);
        submittedRecForm.functions = recFns;
        submittedRecForm.function_name = recFns.join("\n");
        submittedRecForm.capacities = recCaps;
        submittedRecForm.capacity = recCaps.join("\n");
        submittedRecForm.limitations = recLims;
        submittedRecForm.limitation = recLims.join("\n");
      }
      var body = editId
        ? { payload: submittedRecForm }
        : { record_type: activeType, payload: submittedRecForm };

      self.setState({ saving: true });
      self.api(url, {
        method: method,
        body: JSON.stringify(body)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok) {
          self.notify("success", (res.data && res.data.message) || (editId ? "Record updated." : "Record added under user."));
          self.setState({
            userEditingRecordId: null,
            userRecordForm: defaultRecordPayload(activeType)
          });
          self.openUserDetail(detail.user.id, activeType);
          if (activeType === "certificate" && !editId) {
            var savedRec = (res.data && res.data.data) || {};
            var savedPayload = savedRec.payload || submittedRecForm;
            self.openCertImageFromUserRecord(savedPayload, detail.user, savedRec.qr_data_url || "");
          }
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to save record.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to save record.");
      });
    };

    this.handleSaveCertificate = function (ev) {
      ev.preventDefault();
      var isEdit = Boolean(self.state.certEditingId);
      var url = isEdit ? "/api/admin/certificates/" + encodeURIComponent(self.state.certEditingId) : "/api/admin/certificates";
      var method = isEdit ? "PUT" : "POST";
      var submittedCertForm = Object.assign({}, self.state.certForm);
      var fnArr = parseAdminListEntries(submittedCertForm.functions != null ? submittedCertForm.functions : (submittedCertForm.function_name || submittedCertForm.function), []);
      var capArr = parseAdminListEntries(submittedCertForm.capacities != null ? submittedCertForm.capacities : submittedCertForm.capacity, []);
      var limArr = parseAdminListEntries(submittedCertForm.limitations != null ? submittedCertForm.limitations : submittedCertForm.limitation, ["NONE"]);
      submittedCertForm.functions = fnArr;
      submittedCertForm.function_name = fnArr.join("\n");
      submittedCertForm.capacities = capArr;
      submittedCertForm.capacity = capArr.join("\n");
      submittedCertForm.limitations = limArr;
      self.setState({ saving: true });
      self.api(url, {
        method: method,
        body: JSON.stringify(submittedCertForm)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok) {
          self.notify("success", (res.data && res.data.message) || "Verified certificate saved.");
          self.setState({ showCertModal: false, certEditingId: null });
          self.loadSectionData("certificates");
          if (!isEdit) {
            var savedCert = (res.data && res.data.data) || submittedCertForm;
            self.openCertImageFromVerifiedCert(savedCert);
          }
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to save certificate.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to save certificate.");
      });
    };

    this.renderMultiEntryEditor = function (label, rawItems, onUpdateList, addButtonLabel, placeholder, colClass) {
      var items = Array.isArray(rawItems) ? rawItems.slice() : parseAdminListEntries(rawItems, [""]);
      if (!items.length) items = [""];
      return React.createElement("div", { className: colClass || "adm-field adm-col-span-3" },
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginBottom: "6px", flexWrap: "wrap" } },
          React.createElement("label", { className: "adm-label", style: { marginBottom: 0 } }, label + (items.length > 1 ? " (" + items.length + " entries — displayed as bullet points)" : "")),
          React.createElement("button", {
            type: "button",
            className: "adm-btn adm-btn-ghost adm-btn-sm",
            onClick: function () {
              var next = items.slice();
              next.push("");
              onUpdateList(next);
            }
          }, ICONS.plus(13), React.createElement("span", null, addButtonLabel))
        ),
        React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } },
          items.map(function (val, idx) {
            return React.createElement("div", { key: idx, style: { display: "flex", alignItems: "center", gap: "6px" } },
              items.length > 1
                ? React.createElement("span", { style: { color: "#000", fontSize: "16px", lineHeight: 1, width: "12px", textAlign: "center", flexShrink: 0 } }, "\u2022")
                : null,
              React.createElement("input", {
                type: "text",
                className: "adm-input",
                style: { flex: 1 },
                value: val,
                placeholder: placeholder,
                onChange: function (ev) {
                  var next = items.slice();
                  next[idx] = ev.target.value;
                  onUpdateList(next);
                }
              }),
              items.length > 1
                ? React.createElement("button", {
                    type: "button",
                    title: "Remove entry",
                    className: "adm-btn adm-btn-danger-ghost adm-btn-sm",
                    onClick: function () {
                      var next = items.slice();
                      next.splice(idx, 1);
                      onUpdateList(next.length ? next : [""]);
                    }
                  }, ICONS.trash(13))
                : null
            );
          })
        )
      );
    };

    this.handleSaveExamSchedule = function (ev) {
      ev.preventDefault();
      var isEdit = Boolean(self.state.examEditingId);
      var url = isEdit ? "/api/admin/exam-schedules/" + encodeURIComponent(self.state.examEditingId) : "/api/admin/exam-schedules";
      var method = isEdit ? "PUT" : "POST";
      self.setState({ saving: true });
      self.api(url, {
        method: method,
        body: JSON.stringify(self.state.examForm)
      }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok) {
          self.notify("success", (res.data && res.data.message) || "Examination schedule saved.");
          self.setState({ showExamModal: false, examEditingId: null, examForm: defaultExamScheduleForm() });
          self.loadSectionData("schedules");
          if (props.onRefreshPortal) props.onRefreshPortal();
        } else {
          self.notify("error", (res.data && res.data.message) || "Failed to save examination schedule.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Failed to save examination schedule.");
      });
    };

    this.handlePreviewDocument = function (docId) {
      self.api("/api/admin/documents/" + encodeURIComponent(docId), { method: "GET" }).then(function (res) {
        if (res.ok && res.data && res.data.data) {
          self.setState({ previewDoc: res.data.data });
        } else {
          self.notify("error", "Could not load document preview.");
        }
      });
    };

    this.executeConfirmAction = function () {
      var cm = self.state.confirmModal;
      if (!cm) return;
      self.setState({ saving: true, confirmModal: null });
      self.api(cm.url, { method: "DELETE" }).then(function (res) {
        self.setState({ saving: false });
        if (res.ok) {
          self.notify("success", (res.data && res.data.message) || "Deleted successfully.");
          if (cm.onDone) cm.onDone();
        } else {
          self.notify("error", (res.data && res.data.message) || "Delete failed.");
        }
      }).catch(function () {
        self.setState({ saving: false });
        self.notify("error", "Delete failed.");
      });
    };

    this.ensureQrPreview = function (serial) {
      var clean = String(serial || "").trim();
      if (!clean) return;
      var cached = self.state.qrPreviewCache[clean];
      if (cached && (cached.loading || cached.dataUrl)) return;
      var nextCache = Object.assign({}, self.state.qrPreviewCache);
      nextCache[clean] = { loading: true, dataUrl: "", qrUrl: buildSiteQrUrl(clean) };
      self.setState({ qrPreviewCache: nextCache });
      self.api("/api/admin/qr-code?serial_number=" + encodeURIComponent(clean), { method: "GET" }).then(function (res) {
        var upd = Object.assign({}, self.state.qrPreviewCache);
        if (res.ok && res.data && res.data.data_url) {
          upd[clean] = { loading: false, dataUrl: res.data.data_url, qrUrl: res.data.qr_url || buildSiteQrUrl(clean) };
        } else {
          upd[clean] = { loading: false, dataUrl: "", qrUrl: buildSiteQrUrl(clean) };
        }
        self.setState({ qrPreviewCache: upd });
      }).catch(function () {
        var upd = Object.assign({}, self.state.qrPreviewCache);
        delete upd[clean];
        self.setState({ qrPreviewCache: upd });
      });
    };

    this.openQrModal = function (opts) {
      var o = opts || {};
      var serial = String(o.serialNumber || o.serialNo || o.certificateNo || "").trim();
      if (!serial) {
        self.notify("error", "Enter a certificate Serial Number first to generate its QR code.");
        return;
      }
      var qrUrl = o.qrUrl || buildSiteQrUrl(serial);
      var cached = self.state.qrPreviewCache[serial];
      var initialDataUrl = o.dataUrl || (cached && cached.dataUrl) || "";
      self.setState({
        qrModal: {
          serialNumber: serial,
          certificateNo: o.certificateNo || "",
          holderName: o.holderName || "",
          status: o.status || "VALID",
          subtitle: o.subtitle || "",
          qrUrl: qrUrl,
          dataUrl: initialDataUrl,
          loading: true,
          copied: false
        }
      });
      self.api("/api/admin/qr-code?serial_number=" + encodeURIComponent(serial), { method: "GET" }).then(function (res) {
        if (!self.state.qrModal || self.state.qrModal.serialNumber !== serial) return;
        if (res.ok && res.data && res.data.data_url) {
          var updCache = Object.assign({}, self.state.qrPreviewCache);
          updCache[serial] = { loading: false, dataUrl: res.data.data_url, qrUrl: res.data.qr_url || qrUrl };
          self.setState({
            qrPreviewCache: updCache,
            qrModal: Object.assign({}, self.state.qrModal, {
              qrUrl: res.data.qr_url || qrUrl,
              dataUrl: res.data.data_url,
              loading: false
            })
          });
        } else {
          self.setState({
            qrModal: Object.assign({}, self.state.qrModal, { loading: false })
          });
          self.notify("error", (res.data && res.data.message) || "Failed to generate QR code.");
        }
      }).catch(function () {
        if (self.state.qrModal && self.state.qrModal.serialNumber === serial) {
          self.setState({
            qrModal: Object.assign({}, self.state.qrModal, { loading: false })
          });
        }
        self.notify("error", "Failed to load QR code.");
      });
    };

    this.copyQrUrl = function (url) {
      if (!url) return;
      var done = function () {
        if (self.state.qrModal) {
          self.setState({ qrModal: Object.assign({}, self.state.qrModal, { copied: true }) });
          setTimeout(function () {
            if (self.state.qrModal) {
              self.setState({ qrModal: Object.assign({}, self.state.qrModal, { copied: false }) });
            }
          }, 2000);
        }
        self.notify("success", "QR verification URL copied.");
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(function () {
          try {
            var ta = document.createElement("textarea");
            ta.value = url;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            done();
          } catch (e) {}
        });
      } else {
        try {
          var ta2 = document.createElement("textarea");
          ta2.value = url;
          ta2.style.position = "fixed";
          ta2.style.opacity = "0";
          document.body.appendChild(ta2);
          ta2.select();
          document.execCommand("copy");
          document.body.removeChild(ta2);
          done();
        } catch (e) {}
      }
    };

    this.generateAndShowCertImage = function (certInput) {
      var info = Object.assign({}, certInput || {});
      var serial = String(info.serialNumber || info.certificateNo || "").trim();
      if (!serial) {
        self.notify("error", "Enter a certificate Serial Number first to generate the certificate image.");
        return;
      }
      var stcwResolved = resolveCertStcwInfo(info);
      var modalState = {
        serialNumber: serial,
        certificateNo: info.certificateNo || serial,
        fullName: info.fullName || "SEAFARER NAME",
        birthDate: info.birthDate || "--",
        issueDate: info.issueDate || "--",
        expiryDate: info.expiryDate || "--",
        functionText: stcwResolved.functionText,
        levelText: stcwResolved.levelText,
        regulationNo: stcwResolved.regulationNo,
        capacityText: stcwResolved.capacityText,
        limitations: info.limitations || "None",
        photo: info.photo || "",
        status: info.status || "VALID",
        qrUrl: info.qrUrl || buildSiteQrUrl(serial),
        qrDataUrl: info.qrDataUrl || "",
        dobDraft: (info.birthDate && info.birthDate !== "--") ? String(info.birthDate) : "",
        fnDraft: stcwResolved.functionText.replace(/\n+/g, "; "),
        capDraft: stcwResolved.capacityText,
        dataUrl: "",
        blob: null,
        blobUrl: "",
        loading: true
      };
      self.setState({ certImageModal: modalState });

      var cachedQr = self.state.qrPreviewCache[serial];
      var qrPromise = modalState.qrDataUrl
        ? Promise.resolve(modalState.qrDataUrl)
        : (cachedQr && cachedQr.dataUrl)
          ? Promise.resolve(cachedQr.dataUrl)
          : self.api("/api/admin/qr-code?serial_number=" + encodeURIComponent(serial), { method: "GET" })
              .then(function (res) {
                if (res && res.ok && res.data && res.data.data_url) {
                  var updCache = Object.assign({}, self.state.qrPreviewCache);
                  updCache[serial] = { loading: false, dataUrl: res.data.data_url, qrUrl: res.data.qr_url || modalState.qrUrl };
                  self.setState({ qrPreviewCache: updCache });
                  return res.data.data_url;
                }
                return "";
              })
              .catch(function () { return ""; });

      var initialPhoto = String(modalState.photo || "").trim();
      if (/\/officer_image\/adamu\.png$/i.test(initialPhoto)) initialPhoto = "";
      var resolvedPhotoPromise = initialPhoto
        ? stripPassportPhotoBgToDataUrl(initialPhoto, 492)
        : Promise.resolve("");
      resolvedPhotoPromise = resolvedPhotoPromise.then(function (stripped) {
        if (stripped) return stripped;
        if (/^\d+$/.test(serial)) {
          return stripPassportPhotoBgToDataUrl("/officer_image/" + encodeURIComponent(serial) + ".jpg", 492);
        }
        return "";
      });

      Promise.all([
        qrPromise.then(function (resolvedQr) {
          if (!resolvedQr) return "";
          return rasterizeToPngDataUrl(resolvedQr, 540, 540, true);
        }),
        resolvedPhotoPromise
      ]).then(function (assets) {
        modalState.qrDataUrl = assets[0] || "";
        modalState.photo = assets[1] || (initialPhoto && initialPhoto.indexOf("data:text/") !== 0 ? initialPhoto : "") || "";
        return renderMarinaCertificateCanvasPng(modalState);
      }).then(function (rendered) {
        if (!self.state.certImageModal || self.state.certImageModal.serialNumber !== serial) return;
        self.setState({
          certImageModal: Object.assign({}, self.state.certImageModal, {
            qrDataUrl: modalState.qrDataUrl,
            photo: modalState.photo,
            blob: (rendered && rendered.blob) || null,
            blobUrl: (rendered && rendered.blobUrl) || "",
            dataUrl: (rendered && rendered.blobUrl) || "",
            loading: false
          })
        });
      }).catch(function () {
        if (!self.state.certImageModal || self.state.certImageModal.serialNumber !== serial) return;
        self.setState({
          certImageModal: Object.assign({}, self.state.certImageModal, { loading: false })
        });
        self.notify("error", "Failed to render printable certificate image.");
      });
    };

    this.handleUploadCertModalPhoto = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file || !self.state.certImageModal) return;
      var reader = new FileReader();
      reader.onload = function (loadEv) {
        var raw = loadEv.target.result;
        var img = new Image();
        var applyPhoto = function (photoUrl) {
          if (!self.state.certImageModal) return;
          var nextDob = String(self.state.certImageModal.dobDraft || "").trim() || self.state.certImageModal.birthDate || "--";
          var nextFn = String(self.state.certImageModal.fnDraft || "").trim().replace(/\s*;\s*/g, "\n") || self.state.certImageModal.functionText;
          var nextCap = String(self.state.certImageModal.capDraft || "").trim() || self.state.certImageModal.capacityText;
          self.generateAndShowCertImage(Object.assign({}, self.state.certImageModal, {
            photo: photoUrl,
            birthDate: nextDob,
            functionText: nextFn,
            capacityText: nextCap
          }));
        };
        img.onload = function () {
          try {
            var maxDim = 1400;
            var w = img.width || maxDim;
            var h = img.height || maxDim;
            if (w <= maxDim && h <= maxDim && raw && raw.length <= 1800000) {
              applyPhoto(raw);
              return;
            }
            if (w > maxDim || h > maxDim) {
              if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
              else { w = Math.round((w * maxDim) / h); h = maxDim; }
            }
            var canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            var ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = "high";
              ctx.drawImage(img, 0, 0, w, h);
              applyPhoto(canvas.toDataURL("image/jpeg", 0.95) || raw);
              return;
            }
          } catch (_) {}
          applyPhoto(raw);
        };
        img.onerror = function () { applyPhoto(raw); };
        img.src = raw;
      };
      reader.readAsDataURL(file);
    };

    this.openCertImageFromVerifiedCert = function (c) {
      if (!c) return;
      var serial = String(c.serial_number || c.certificate_no || c.certificate_number || "").trim();
      var cachedQr = serial ? self.state.qrPreviewCache[serial] : null;
      var certPhoto = c.photo || c.image_url || c.document_url || "";
      if ((!certPhoto || certPhoto.indexOf("adamu.png") > -1) && self.state.users && self.state.users.length) {
        var matchedUser = self.state.users.find(function (usr) {
          return (c.user_id && usr.id === c.user_id) ||
            (c.full_name && fullNameOf(usr).toUpperCase() === String(c.full_name).trim().toUpperCase());
        });
        if (matchedUser && matchedUser.photo) certPhoto = matchedUser.photo;
      }
      var resolved = resolveCertStcwInfo({
        function_name: c.function_name,
        capacity: c.capacity,
        level_of_responsibility: c.level_of_responsibility,
        regulation_no: c.regulation_no,
        title_of_certificate: c.title_of_certificate,
        certificate_type: c.certificate_type,
        certificate_no: c.certificate_no || c.certificate_number || serial
      });
      self.generateAndShowCertImage({
        serialNumber: serial,
        certificateNo: c.certificate_no || c.certificate_number || serial,
        fullName: c.full_name || "SEAFARER NAME",
        birthDate: c.birth_date || "--",
        issueDate: c.issue_date || "--",
        expiryDate: c.expiry_date || "--",
        functionText: resolved.functionText,
        levelText: resolved.levelText,
        regulationNo: resolved.regulationNo,
        capacityText: resolved.capacityText,
        limitations: c.limitations || "None",
        photo: certPhoto,
        status: c.status || "VALID",
        qrUrl: c.qr_url || buildSiteQrUrl(serial),
        qrDataUrl: c.qr_data_url || (cachedQr && cachedQr.dataUrl) || ""
      });
    };

    this.openCertImageFromUserRecord = function (p, userObj, qrDataUrl) {
      var rec = p || {};
      var u = userObj || {};
      var serial = String(rec.serial_no || rec.serial_number || rec.certificate_no || "").trim();
      var cachedQr = serial ? self.state.qrPreviewCache[serial] : null;
      var recPhoto = u.photo || rec.photo || "";
      if ((!recPhoto || recPhoto.indexOf("adamu.png") > -1) && serial && self.state.certificates && self.state.certificates.length) {
        var matchedCert = self.state.certificates.find(function (mc) {
          return String(mc.serial_number || "").trim() === serial ||
            String(mc.certificate_no || "").trim() === String(rec.certificate_no || "").trim();
        });
        if (matchedCert && (matchedCert.photo || matchedCert.image_url)) {
          var mcPhoto = matchedCert.photo || matchedCert.image_url;
          if (mcPhoto.indexOf("adamu.png") === -1) recPhoto = mcPhoto;
        }
      }
      var resolved = resolveCertStcwInfo({
        function_name: rec.function_name,
        capacity: rec.capacity,
        level_of_responsibility: rec.level_of_responsibility,
        regulation_no: rec.regulation_no,
        name: rec.name,
        type: rec.type,
        certificate_no: rec.certificate_no || serial
      });
      self.generateAndShowCertImage({
        serialNumber: serial,
        certificateNo: rec.certificate_no || serial,
        fullName: fullNameOf(u),
        birthDate: rec.birth_date || u.birth_date || "--",
        issueDate: rec.date_issued || rec.issue_date || "--",
        expiryDate: rec.date_expired || rec.expiry_date || "--",
        functionText: resolved.functionText,
        levelText: resolved.levelText,
        regulationNo: resolved.regulationNo,
        capacityText: resolved.capacityText,
        limitations: rec.limitation || rec.limitations || "None",
        photo: recPhoto,
        status: rec.status || rec.bucket_status || "VALID",
        qrUrl: rec.qr_code || buildSiteQrUrl(serial),
        qrDataUrl: qrDataUrl || (cachedQr && cachedQr.dataUrl) || ""
      });
    };

    this.downloadCertPng = function (certModal) {
      if (!certModal) return;
      var filename = "MARINA-Certificate-" + String(certModal.serialNumber || "certificate") + ".png";
      var triggerDownload = function (blob) {
        if (!blob) {
          self.notify("error", "Certificate image could not be prepared.");
          return;
        }
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          if (a.parentNode) a.parentNode.removeChild(a);
          try { URL.revokeObjectURL(url); } catch (_) {}
        }, 60000);
      };
      if (certModal.blob && certModal.blob.size > 1024) {
        triggerDownload(certModal.blob);
        return;
      }
      renderMarinaCertificateCanvasPng(certModal).then(function (rendered) {
        if (rendered && rendered.blob) {
          triggerDownload(rendered.blob);
        } else {
          self.notify("error", "Certificate image could not be prepared.");
        }
      }).catch(function () {
        self.notify("error", "Certificate image could not be prepared.");
      });
    };

    this.printCertVector = function (certModal) {
      if (!certModal) return;
      var titleText = "MARINA Certificate - " + (certModal.fullName || "Seafarer");
      var sigSrc = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(FABIA_SIGNATURE_SVG);
      Promise.all([
        srcToInlineDataUrl("/static/media/ph-coat-of-arms.svg?v=20261130c"),
        srcToInlineDataUrl("/static/media/marina-seal.svg?v=20261130c"),
        Promise.resolve(sigSrc),
        rasterizeToPngDataUrl(certModal.qrDataUrl || "", 540, 540, true),
        stripPassportPhotoBgToDataUrl(certModal.photo || "", 492)
      ]).then(function (inlinedAssets) {
        try {
          var html = buildCertificatePrintVectorHtml(certModal, titleText, {
            crestUrl: inlinedAssets[0],
            sealUrl: inlinedAssets[1],
            sigUrl: inlinedAssets[2],
            qrUrl: inlinedAssets[3],
            photoUrl: inlinedAssets[4]
          });
          var iframe = document.createElement("iframe");
          iframe.style.position = "fixed";
          iframe.style.left = "-9999px";
          iframe.style.top = "0";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          iframe.style.border = "0";
          iframe.style.opacity = "0";
          iframe.style.pointerEvents = "none";
          iframe.setAttribute("aria-hidden", "true");
          document.body.appendChild(iframe);
          var doc = iframe.contentWindow && iframe.contentWindow.document;
          if (!doc) {
            document.body.removeChild(iframe);
            self.notify("error", "Print frame could not be initialized.");
            return;
          }
          doc.open();
          doc.write(html);
          doc.close();
          var runPrint = function () {
            setTimeout(function () {
              try {
                iframe.contentWindow.focus();
                iframe.contentWindow.print();
              } catch (e) {}
              setTimeout(function () {
                if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
              }, 3000);
            }, 350);
          };
          if (doc.fonts && doc.fonts.ready) {
            doc.fonts.ready.then(runPrint).catch(runPrint);
          } else {
            runPrint();
          }
        } catch (e) {
          if (certModal.dataUrl) {
            self.printCertImage(certModal.dataUrl, titleText);
          } else {
            self.notify("error", "Unable to open print preview.");
          }
        }
      });
    };

    this.printCertImage = function (dataUrl, titleText) {
      if (!dataUrl) return;
      try {
        var iframe = document.createElement("iframe");
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "0";
        iframe.setAttribute("aria-hidden", "true");
        document.body.appendChild(iframe);
        var doc = iframe.contentWindow && iframe.contentWindow.document;
        if (!doc) {
          document.body.removeChild(iframe);
          self.notify("error", "Print frame could not be initialized.");
          return;
        }
        doc.open();
        doc.write('<!DOCTYPE html><html><head><title></title><style>@page{size:A4 portrait;margin:0;}html,body{margin:0;padding:0;background:#f7ecc3;-webkit-print-color-adjust:exact;print-color-adjust:exact;text-align:center;}img{width:100%;max-width:210mm;height:auto;display:block;margin:0 auto;-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style></head><body></body></html>');
        doc.close();
        doc.title = String(titleText || "MARINA Certificate");
        var imgEl = doc.createElement("img");
        imgEl.alt = String(titleText || "MARINA Certificate");
        imgEl.onload = function () {
          setTimeout(function () {
            try {
              iframe.contentWindow.focus();
              iframe.contentWindow.print();
            } catch (e) {}
            setTimeout(function () {
              if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
            }, 1500);
          }, 120);
        };
        imgEl.src = dataUrl;
        doc.body.appendChild(imgEl);
      } catch (e) {
        self.notify("error", "Unable to open print preview.");
      }
    };
  }

  function ensureReactBase() {
    var R = window.__MARINA_REACT__;
    if (R && R.Component && !AdminConsole._reactBound) {
      Object.setPrototypeOf(AdminConsole.prototype, R.Component.prototype);
      AdminConsole._reactBound = true;
    }
  }

  AdminConsole.prototype.constructor = AdminConsole;

  AdminConsole.prototype.componentDidMount = function () {
    this.loadSectionData("overview");
  };

  AdminConsole.prototype.renderField = function (label, name, value, onChange, opts) {
    var React = window.__MARINA_REACT__;
    var o = opts || {};
    return React.createElement("div", { className: o.colClass || "adm-field" },
      React.createElement("label", { className: "adm-label" }, label, o.required ? React.createElement("span", { className: "adm-req" }, "*") : null),
      o.options
        ? React.createElement("select", {
            name: name,
            value: value || "",
            onChange: onChange,
            className: "adm-input",
            required: !!o.required
          },
            o.options.map(function (opt) {
              var val = typeof opt === "object" ? opt.value : opt;
              var lbl = typeof opt === "object" ? opt.label : opt;
              return React.createElement("option", { key: val, value: val }, lbl);
            })
          )
        : o.textarea
          ? React.createElement("textarea", {
              name: name,
              rows: o.rows || 2,
              value: value || "",
              onChange: onChange,
              placeholder: o.placeholder || "",
              className: "adm-input adm-textarea",
              required: !!o.required
            })
          : React.createElement("input", {
              type: o.type || "text",
              name: name,
              value: value || "",
              onChange: onChange,
              placeholder: o.placeholder || "",
              className: "adm-input",
              required: !!o.required
            })
    );
  };

  AdminConsole.prototype.render = function () {
    var React = window.__MARINA_REACT__;
    var self = this;
    var st = this.state;
    var currentUser = this.props.currentUser || {};
    var storedRole = "";
    try { storedRole = localStorage.getItem("profile_type") || ""; } catch (e) {}
    var isAdmin = currentUser.profile_type === "Admin" || (!currentUser.profile_type && storedRole === "Admin");

    if (!isAdmin) {
      return React.createElement("div", { className: "adm-shell adm-forbidden" },
        React.createElement("div", { className: "adm-empty" },
          ICONS.shield(32),
          React.createElement("h5", null, "Administrator Access Required"),
          React.createElement("p", null, "Sign in with an Administrator account to access database and user management."),
          React.createElement("button", {
            type: "button",
            className: "adm-btn adm-btn-primary",
            onClick: this.props.onGoPortal
          }, "Return to Seafarer Portal")
        )
      );
    }

    var filteredUsers = (st.users || []).filter(function (u) {
      if (st.usersRoleFilter !== "ALL" && (u.profile_type || "SiteUser") !== st.usersRoleFilter) return false;
      var q = (st.usersQuery || "").trim().toLowerCase();
      if (!q) return true;
      return (fullNameOf(u) + " " + (u.email || "") + " " + (u.srn || "") + " " + (u.sirb_no || "") + " " + (u.rank_name || "")).toLowerCase().indexOf(q) > -1;
    });

    var filteredCerts = (st.certificates || []).filter(function (c) {
      if (st.certsStatusFilter !== "ALL" && String(c.status || "").toUpperCase() !== st.certsStatusFilter) return false;
      var q = (st.certsQuery || "").trim().toLowerCase();
      if (!q) return true;
      return (String(c.serial_number || "") + " " + String(c.certificate_no || "") + " " + String(c.full_name || "") + " " + String(c.capacity || "") + " " + String(c.title_of_certificate || "")).toLowerCase().indexOf(q) > -1;
    });

    var filteredGlobalDocs = (st.globalDocs || []).filter(function (d) {
      var q = (st.docsQuery || "").trim().toLowerCase();
      if (!q) return true;
      return (String(d.label || "") + " " + String(d.file_name || "") + " " + String(d.description || "") + " " + String(d.user_name || "") + " " + String(d.user_email || "") + " " + String(d.user_srn || "")).toLowerCase().indexOf(q) > -1;
    });

    var filteredSchedules = (st.examSchedules || []).filter(function (s) {
      if (st.examVenueFilter !== "ALL" && String(s.venue || "").toUpperCase() !== st.examVenueFilter) return false;
      var q = (st.examQuery || "").trim().toLowerCase();
      if (!q) return true;
      return (String(s.venue || "") + " " + String(s.department || "") + " " + String(s.category || "") + " " + String(s.period_time || "") + " " + String(s.schedule_date || "")).toLowerCase().indexOf(q) > -1;
    });

    var navItems = [
      { id: "overview", label: "Overview", icon: ICONS.overview(16) },
      { id: "users", label: "Users Directory", icon: ICONS.users(16) },
      { id: "certificates", label: "Verified Certificates", icon: ICONS.certs(16) },
      { id: "documents", label: "Documents Vault", icon: ICONS.docs(16) },
      { id: "schedules", label: "Exam Schedules", icon: ICONS.calendar(16) }
    ];

    var sectionTitleMap = {
      overview: "Executive Overview",
      users: st.selectedUserDetail ? ("User Inspector · " + fullNameOf(st.selectedUserDetail.user)) : "Users Directory",
      certificates: "Verified Certificates Database",
      documents: "Uploaded Documents Vault",
      schedules: "Examination Schedules Calendar"
    };

    return React.createElement("div", { className: "adm-shell" },
      /* Left Sidebar */
      React.createElement("aside", { className: "adm-sidebar" },
        React.createElement("div", { className: "adm-sidebar-head" },
          React.createElement("div", { className: "adm-sidebar-badge" }, ICONS.shield(15), React.createElement("span", null, "MISMO Admin Console")),
          React.createElement("div", { className: "adm-sidebar-sub" }, currentUser.email || "Administrator")
        ),
        React.createElement("nav", { className: "adm-nav" },
          navItems.map(function (item) {
            return React.createElement("button", {
              key: item.id,
              type: "button",
              className: "adm-nav-item" + (st.section === item.id ? " active" : ""),
              onClick: function () { self.switchSection(item.id); }
            }, item.icon, React.createElement("span", null, item.label));
          })
        ),
        React.createElement("div", { className: "adm-sidebar-foot" },
          React.createElement("button", {
            type: "button",
            className: "adm-nav-item adm-nav-portal",
            onClick: this.props.onGoPortal
          }, ICONS.back(15), React.createElement("span", null, "Seafarer Portal View"))
        )
      ),

      /* Main Workspace */
      React.createElement("main", { className: "adm-main" },
        /* Top Workspace Header */
        React.createElement("div", { className: "adm-topbar" },
          React.createElement("div", null,
            React.createElement("div", { className: "adm-breadcrumb" }, "Supabase Live Database · MARINA Registry"),
            React.createElement("h2", { className: "adm-title" }, sectionTitleMap[st.section] || "Admin Console")
          ),
          React.createElement("div", { className: "adm-topbar-actions" },
            React.createElement("button", {
              type: "button",
              className: "adm-btn adm-btn-ghost",
              onClick: function () {
                if (st.selectedUserDetail && st.selectedUserDetail.user) {
                  self.openUserDetail(st.selectedUserDetail.user.id);
                } else {
                  self.loadSectionData(st.section);
                }
              }
            }, ICONS.refresh(14), React.createElement("span", null, "Refresh")),
            st.section === "certificates"
              ? React.createElement("button", {
                  type: "button",
                  className: "adm-btn adm-btn-primary",
                  onClick: function () { self.setState({ showCertModal: true, certEditingId: null, certForm: defaultCertForm() }); }
                }, ICONS.plus(14), React.createElement("span", null, "Add Verified Certificate"))
              : st.section === "documents"
                ? React.createElement("button", {
                    type: "button",
                    className: "adm-btn adm-btn-primary",
                    onClick: function () {
                      var firstU = (st.users || [])[0];
                      self.setState({
                        showUserDocModal: true,
                        userDocTargetId: firstU ? firstU.id : "",
                        userDocTargetName: firstU ? fullNameOf(firstU) : "",
                        userDocForm: { label: "", description: "", file_name: "", file_data: "", file_type: "" }
                      });
                    }
                  }, ICONS.upload(14), React.createElement("span", null, "Attach Document"))
                : st.section === "schedules"
                  ? React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-primary",
                      onClick: function () { self.setState({ showExamModal: true, examEditingId: null, examForm: defaultExamScheduleForm() }); }
                    }, ICONS.plus(14), React.createElement("span", null, "Add Exam Schedule"))
                  : React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-primary",
                      onClick: function () { self.setState({ showAddUserModal: true, newUserForm: defaultNewUserForm() }); }
                    }, ICONS.plus(14), React.createElement("span", null, "Add User"))
          )
        ),

        /* ====== VIEW 1: OVERVIEW ====== */
        st.section === "overview"
          ? React.createElement("div", { className: "adm-content" },
              React.createElement("div", { className: "adm-kpi-grid" },
                [
                  { label: "Registered Users", val: st.overview.counts.users, sub: "Accounts in Supabase", target: "users" },
                  { label: "Verified Certificates", val: st.overview.counts.certificates, sub: "Public STCW verification", target: "certificates" },
                  { label: "Uploaded Documents", val: st.overview.counts.documents, sub: "User vault attachments", target: "documents" },
                  { label: "Portal Records", val: st.overview.counts.records, sub: "Training, sea service & apps", target: "users" }
                ].map(function (k, idx) {
                  return React.createElement("div", {
                    key: idx,
                    className: "adm-kpi-card",
                    onClick: function () { self.switchSection(k.target); }
                  },
                    React.createElement("div", { className: "adm-kpi-label" }, k.label),
                    React.createElement("div", { className: "adm-kpi-val" }, k.val),
                    React.createElement("div", { className: "adm-kpi-sub" }, k.sub)
                  );
                })
              ),

              React.createElement("div", { className: "adm-split-grid" },
                /* Recent Users */
                React.createElement("div", { className: "adm-panel" },
                  React.createElement("div", { className: "adm-panel-head" },
                    React.createElement("h3", null, "Recent Accounts"),
                    React.createElement("button", { type: "button", className: "adm-link-btn", onClick: function () { self.switchSection("users"); } }, "View All →")
                  ),
                  React.createElement("div", { className: "adm-table-wrap" },
                    React.createElement("table", { className: "adm-table" },
                      React.createElement("thead", null,
                        React.createElement("tr", null, React.createElement("th", null, "Seafarer"), React.createElement("th", null, "SRN"), React.createElement("th", null, "Role"), React.createElement("th", null, ""))
                      ),
                      React.createElement("tbody", null,
                        (st.overview.recentUsers || []).map(function (u) {
                          return React.createElement("tr", { key: u.id },
                            React.createElement("td", null,
                              React.createElement("div", { className: "adm-cell-strong" }, fullNameOf(u)),
                              React.createElement("div", { className: "adm-cell-muted" }, u.email)
                            ),
                            React.createElement("td", { className: "adm-mono" }, u.srn),
                            React.createElement("td", null, React.createElement("span", { className: u.profile_type === "Admin" ? "adm-status-ok" : "adm-cell-muted" }, u.profile_type || "SiteUser")),
                            React.createElement("td", { className: "adm-ta-r" },
                              React.createElement("button", { type: "button", className: "adm-btn adm-btn-sm adm-btn-ghost", onClick: function () { self.openUserDetail(u.id, "profile"); } }, "Manage")
                            )
                          );
                        })
                      )
                    )
                  )
                ),

                /* Recent Verified Certificates */
                React.createElement("div", { className: "adm-panel" },
                  React.createElement("div", { className: "adm-panel-head" },
                    React.createElement("h3", null, "Verified STCW Certificates"),
                    React.createElement("button", { type: "button", className: "adm-link-btn", onClick: function () { self.switchSection("certificates"); } }, "Manage Registry →")
                  ),
                  React.createElement("div", { className: "adm-table-wrap" },
                    React.createElement("table", { className: "adm-table" },
                      React.createElement("thead", null,
                        React.createElement("tr", null, React.createElement("th", null, "Serial No."), React.createElement("th", null, "Holder"), React.createElement("th", null, "Status"))
                      ),
                      React.createElement("tbody", null,
                        (st.overview.recentCertificates || []).map(function (c) {
                          return React.createElement("tr", { key: c.id },
                            React.createElement("td", { className: "adm-mono adm-cell-strong" }, c.serial_number),
                            React.createElement("td", null,
                              React.createElement("div", { className: "adm-cell-strong" }, c.full_name),
                              React.createElement("div", { className: "adm-cell-muted" }, c.capacity || c.title_of_certificate || "-")
                            ),
                            React.createElement("td", null, React.createElement("span", { className: statusClass(c.status) }, c.status || "VALID"))
                          );
                        })
                      )
                    )
                  )
                )
              )
            )
          : null,

        /* ====== VIEW 2: USERS DIRECTORY OR USER INSPECTOR ====== */
        st.section === "users" && !st.selectedUserDetail
          ? React.createElement("div", { className: "adm-content" },
              React.createElement("div", { className: "adm-panel" },
                React.createElement("div", { className: "adm-toolbar" },
                  React.createElement("div", { className: "adm-searchbox" },
                    ICONS.search(15),
                    React.createElement("input", {
                      type: "text",
                      value: st.usersQuery,
                      placeholder: "Search by name, email, SRN, SIRB, or rank...",
                      onChange: function (ev) { self.setState({ usersQuery: ev.target.value }); }
                    })
                  ),
                  React.createElement("div", { className: "adm-seg" },
                    [
                      { k: "ALL", l: "All Accounts" },
                      { k: "SiteUser", l: "Seafarers" },
                      { k: "Admin", l: "Admins" }
                    ].map(function (seg) {
                      return React.createElement("button", {
                        key: seg.k,
                        type: "button",
                        className: st.usersRoleFilter === seg.k ? "active" : "",
                        onClick: function () { self.setState({ usersRoleFilter: seg.k }); }
                      }, seg.l);
                    })
                  )
                ),
                st.loading
                  ? React.createElement("div", { className: "adm-loading" }, "Loading users from Supabase...")
                  : filteredUsers.length === 0
                    ? React.createElement("div", { className: "adm-empty" }, ICONS.users(28), React.createElement("p", null, "No matching user accounts found."))
                    : React.createElement("div", { className: "adm-table-wrap" },
                        React.createElement("table", { className: "adm-table" },
                          React.createElement("thead", null,
                            React.createElement("tr", null,
                              React.createElement("th", null, "User"),
                              React.createElement("th", null, "SRN / SIRB"),
                              React.createElement("th", null, "Rank & Agency"),
                              React.createElement("th", null, "Docs · Records"),
                              React.createElement("th", null, "Role"),
                              React.createElement("th", { className: "adm-ta-r" }, "Actions")
                            )
                          ),
                          React.createElement("tbody", null,
                            filteredUsers.map(function (u) {
                              return React.createElement("tr", { key: u.id },
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-user-cell" },
                                    u.photo
                                      ? React.createElement("img", { src: u.photo, alt: fullNameOf(u), className: "adm-avatar-sm", referrerPolicy: "no-referrer" })
                                      : React.createElement("div", { className: "adm-avatar-init" }, formatInitials(u)),
                                    React.createElement("div", null,
                                      React.createElement("div", { className: "adm-cell-strong" }, fullNameOf(u)),
                                      React.createElement("div", { className: "adm-cell-muted" }, u.email)
                                    )
                                  )
                                ),
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-mono adm-cell-strong" }, u.srn),
                                  React.createElement("div", { className: "adm-cell-muted" }, u.sirb_no ? "SIRB " + u.sirb_no : "No SIRB")
                                ),
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-cell-strong" }, u.rank_name || u.current_rank_onboard_name || "-"),
                                  React.createElement("div", { className: "adm-cell-muted" }, u.manning_agency || u.department || "-")
                                ),
                                React.createElement("td", { className: "adm-mono" }, (u.documents_count || 0) + " docs · " + (u.records_count || 0) + " recs"),
                                React.createElement("td", null,
                                  React.createElement("span", { className: u.profile_type === "Admin" ? "adm-status-ok" : "adm-cell-muted" }, u.profile_type || "SiteUser")
                                ),
                                React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-primary",
                                    onClick: function () { self.openUserDetail(u.id, "profile"); }
                                  }, "Inspect & Edit"),
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-ghost",
                                    onClick: function () { self.openUserDetail(u.id, "certificate"); }
                                  }, ICONS.qr(13), React.createElement("span", null, "Certs & QR")),
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-ghost",
                                    onClick: function () { self.openUserDetail(u.id, "documents"); }
                                  }, "Docs"),
                                  u.id !== currentUser.id
                                    ? React.createElement("button", {
                                        type: "button",
                                        className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                        title: "Delete User",
                                        onClick: function () {
                                          self.setState({
                                            confirmModal: {
                                              title: "Delete User Account",
                                              body: "Permanently delete " + fullNameOf(u) + " (" + u.email + ") and all their uploaded documents and records?",
                                              url: "/api/admin/users/" + encodeURIComponent(u.id),
                                              onDone: function () { self.loadSectionData("users"); }
                                            }
                                          });
                                        }
                                      }, ICONS.trash(14))
                                    : null
                                )
                              );
                            })
                          )
                        )
                      )
              )
            )
          : null,

        /* ====== VIEW 2B: SELECTED USER DEEP INSPECTOR ====== */
        st.section === "users" && st.selectedUserDetail
          ? (function () {
              var detail = st.selectedUserDetail;
              var du = detail.user || {};
              var ef = st.userEditForm || du;
              var docs = detail.documents || [];
              var allRecs = detail.records || [];
              var isRecordSection = RECORD_TYPE_LABELS.some(function (x) { return x.key === st.userInspectorTab; });
              var activeRecType = isRecordSection ? st.userInspectorTab : st.userRecordType;
              var recsForActiveType = allRecs.filter(function (r) { return r.record_type === activeRecType; });
              var activeRecMeta = RECORD_TYPE_LABELS.filter(function (x) { return x.key === activeRecType; })[0] || { label: "Record" };

              var setEf = function (ev) {
                var n = Object.assign({}, ef);
                n[ev.target.name] = ev.target.value;
                self.setState({ userEditForm: n });
              };
              var setRf = function (ev) {
                var n = Object.assign({}, st.userRecordForm);
                n[ev.target.name] = ev.target.value;
                self.setState({ userRecordForm: n });
              };

              var countByType = function (k) {
                return allRecs.filter(function (r) { return r.record_type === k; }).length;
              };

              var inspectorTabs = [
                { id: "profile", label: "Full Information" },
                { id: "medical_record", label: "Medical Record (" + countByType("medical_record") + ")" },
                { id: "vaccination_record", label: "Vaccination Record (" + countByType("vaccination_record") + ")" },
                { id: "service_record", label: "Service Record (" + countByType("service_record") + ")" },
                { id: "documents", label: "Documents (" + docs.length + ")" },
                { id: "certificate", label: "Certificates (" + countByType("certificate") + ")" },
                { id: "training", label: "Training (" + countByType("training") + ")" },
                { id: "assessment", label: "Assessment (" + countByType("assessment") + ")" },
                { id: "application", label: "Application (" + countByType("application") + ")" },
                { id: "appointment", label: "Appointments (" + countByType("appointment") + ")" }
              ];

              return React.createElement("div", { className: "adm-content" },
                React.createElement("div", { className: "adm-inspector-top" },
                  React.createElement("button", {
                    type: "button",
                    className: "adm-btn adm-btn-ghost",
                    onClick: function () { self.setState({ selectedUserDetail: null, userEditForm: null, userEditingRecordId: null }); self.loadSectionData("users"); }
                  }, ICONS.back(14), React.createElement("span", null, "Back to Directory")),
                  React.createElement("div", { className: "adm-inspector-tabs" },
                    inspectorTabs.map(function (t) {
                      return React.createElement("button", {
                        key: t.id,
                        type: "button",
                        className: st.userInspectorTab === t.id ? "active" : "",
                        onClick: function () { self.selectUserInspectorTab(t.id); }
                      }, t.label);
                    })
                  )
                ),

                /* User Summary Strip */
                React.createElement("div", { className: "adm-panel adm-user-banner" },
                  React.createElement("div", { className: "adm-user-banner-left" },
                    ef.photo
                      ? React.createElement("img", { src: ef.photo, alt: fullNameOf(du), className: "adm-avatar-lg", referrerPolicy: "no-referrer" })
                      : React.createElement("div", { className: "adm-avatar-lg-init" }, formatInitials(du)),
                    React.createElement("div", null,
                      React.createElement("h3", { className: "adm-banner-name" }, fullNameOf(du)),
                      React.createElement("div", { className: "adm-banner-meta" },
                        du.email, " · SRN ", React.createElement("span", { className: "adm-mono" }, du.srn),
                        du.sirb_no ? (" · SIRB " + du.sirb_no) : "",
                        " · ", React.createElement("span", { className: du.profile_type === "Admin" ? "adm-status-ok" : "" }, du.profile_type || "SiteUser")
                      )
                    )
                  ),
                  React.createElement("div", { className: "adm-user-banner-actions" },
                    React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-ghost adm-btn-sm",
                      onClick: function () {
                        self.setState({
                          showUserDocModal: true,
                          userDocEditingId: null,
                          userDocTargetId: du.id,
                          userDocTargetName: fullNameOf(du),
                          userDocForm: { label: "", description: "", file_name: "", file_data: "", file_type: "" }
                        });
                      }
                    }, ICONS.upload(14), React.createElement("span", null, "Attach Document")),
                    du.id !== currentUser.id
                      ? React.createElement("button", {
                          type: "button",
                          className: "adm-btn adm-btn-danger-ghost adm-btn-sm",
                          onClick: function () {
                            self.setState({
                              confirmModal: {
                                title: "Delete User Account",
                                body: "Permanently delete " + fullNameOf(du) + " and all their documents & records?",
                                url: "/api/admin/users/" + encodeURIComponent(du.id),
                                onDone: function () {
                                  self.setState({ selectedUserDetail: null, userEditForm: null });
                                  self.loadSectionData("users");
                                }
                              }
                            });
                          }
                        }, ICONS.trash(14), React.createElement("span", null, "Delete User"))
                      : null
                  )
                ),

                /* SUB-TAB 1: FULL PROFILE EDITOR */
                st.userInspectorTab === "profile"
                  ? React.createElement("form", { className: "adm-panel adm-form-panel", onSubmit: self.handleSaveUserFull },
                      React.createElement("div", { className: "adm-panel-head" },
                        React.createElement("h3", null, "Complete User Information & Credentials"),
                        React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" },
                          ICONS.check(14), React.createElement("span", null, st.saving ? "Saving..." : "Save All Changes")
                        )
                      ),

                      React.createElement("div", { className: "adm-form-sec-title" }, "Identity, Account & Photo"),
                      React.createElement("div", { className: "adm-grid-4" },
                        self.renderField("First Name", "first_name", ef.first_name, setEf, { required: true }),
                        self.renderField("Middle Name", "middle_name", ef.middle_name, setEf),
                        self.renderField("Last Name", "last_name", ef.last_name, setEf, { required: true }),
                        self.renderField("Suffix", "suffix", ef.suffix, setEf, { placeholder: "JR., II..." }),
                        self.renderField("Email Address", "email", ef.email, setEf, { type: "email", required: true }),
                        self.renderField("SRN Number", "srn", ef.srn, setEf, { required: true }),
                        self.renderField("SIRB Number", "sirb_no", ef.sirb_no, setEf),
                        self.renderField("Role", "profile_type", ef.profile_type || "SiteUser", setEf, { options: [{ value: "SiteUser", label: "SiteUser (Seafarer)" }, { value: "Admin", label: "Admin" }] }),
                        self.renderField("Reset Password (Optional)", "new_password", ef.new_password || "", setEf, { type: "password", placeholder: "Leave blank to keep current" }),
                        self.renderField("Contact Number", "contact_number", ef.contact_number, setEf),
                        React.createElement("div", { className: "adm-field adm-col-span-2" },
                          React.createElement("label", { className: "adm-label" }, "Profile Photo (Upload Image or URL)"),
                          React.createElement("div", { className: "adm-inline-file" },
                            React.createElement("input", { type: "text", name: "photo", value: ef.photo || "", onChange: setEf, placeholder: "https://... or upload image", className: "adm-input" }),
                            React.createElement("label", { className: "adm-btn adm-btn-ghost adm-btn-sm adm-file-lbl" },
                              ICONS.upload(13), React.createElement("span", null, "Upload"),
                              React.createElement("input", { type: "file", accept: "image/*", style: { display: "none" }, onChange: self.handleUploadUserPhoto })
                            )
                          )
                        )
                      ),

                      React.createElement("div", { className: "adm-form-sec-title" }, "Personal & Maritime Credentials"),
                      React.createElement("div", { className: "adm-grid-4" },
                        self.renderField("Gender", "gender", ef.gender, setEf, { options: ["MALE", "FEMALE"] }),
                        self.renderField("Birth Date (YYYY-MM-DD)", "birth_date", ef.birth_date, setEf, { type: "date" }),
                        self.renderField("Place of Birth", "place_of_birth", ef.place_of_birth, setEf),
                        self.renderField("Civil Status", "civil_status", ef.civil_status, setEf, { options: ["", "SINGLE", "MARRIED", "WIDOWED", "SEPARATED"] }),
                        self.renderField("Citizenship", "citizenship", ef.citizenship, setEf),
                        self.renderField("Passport No.", "passport_no", ef.passport_no, setEf),
                        self.renderField("Department", "department", ef.department, setEf),
                        self.renderField("Rank", "rank_name", ef.rank_name, setEf),
                        self.renderField("Current Rank Onboard", "current_rank_onboard_name", ef.current_rank_onboard_name, setEf),
                        self.renderField("Rank per COC", "rank_coc_name", ef.rank_coc_name, setEf),
                        self.renderField("Current Vessel Type", "current_type_vessel_name", ef.current_type_vessel_name, setEf),
                        self.renderField("Manning Agency", "manning_agency", ef.manning_agency, setEf)
                      ),

                      React.createElement("div", { className: "adm-form-sec-title" }, "Physical Attributes & Address"),
                      React.createElement("div", { className: "adm-grid-4" },
                        self.renderField("Height (CM)", "height", ef.height, setEf),
                        self.renderField("Weight (KG)", "weight", ef.weight, setEf),
                        self.renderField("Hair Color", "hair", ef.hair, setEf),
                        self.renderField("Eyes Color", "eyes", ef.eyes, setEf),
                        self.renderField("Distinguishing Mark", "distinguishing_mark", ef.distinguishing_mark, setEf),
                        self.renderField("Region", "region_name", ef.region_name, setEf),
                        self.renderField("Province", "province_name", ef.province_name, setEf),
                        self.renderField("City / Municipality", "municipality_name", ef.municipality_name, setEf),
                        self.renderField("Barangay", "barangay_name", ef.barangay_name, setEf),
                        self.renderField("Street", "street", ef.street, setEf),
                        self.renderField("Zip Code", "zip_code", ef.zip_code, setEf),
                        self.renderField("Current Address", "current_address", ef.current_address, setEf, { colClass: "adm-field adm-col-span-2" }),
                        self.renderField("Permanent Address", "permanent_address", ef.permanent_address, setEf, { colClass: "adm-field adm-col-span-2" })
                      ),

                      React.createElement("div", { className: "adm-form-sec-title" }, "Education, NBI & Emergency Contact"),
                      React.createElement("div", { className: "adm-grid-4" },
                        self.renderField("Highest Education", "highest_educational_attainment", ef.highest_educational_attainment, setEf),
                        self.renderField("School Name", "school_name", ef.school_name, setEf),
                        self.renderField("Program / Course", "school_program", ef.school_program, setEf),
                        self.renderField("Year Graduated", "year_graduated", ef.year_graduated, setEf),
                        self.renderField("SO Number", "so_number", ef.so_number, setEf),
                        self.renderField("NBI Clearance ID", "nbi_clearance_id", ef.nbi_clearance_id, setEf),
                        self.renderField("NBI Date Issued", "nbi_clearance_date_issued", ef.nbi_clearance_date_issued, setEf),
                        self.renderField("Emergency Contact Name", "emergency_contact_name", ef.emergency_contact_name, setEf),
                        self.renderField("Emergency Number", "emergency_contact_number", ef.emergency_contact_number, setEf),
                        self.renderField("Emergency Address", "emergency_contact_address", ef.emergency_contact_address, setEf, { colClass: "adm-field adm-col-span-3" })
                      ),

                      React.createElement("div", { className: "adm-form-footer" },
                        React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" },
                          ICONS.check(14), React.createElement("span", null, st.saving ? "Saving..." : "Save All User Information")
                        )
                      )
                    )
                  : null,

                /* SUB-TAB 2: USER DOCUMENTS */
                st.userInspectorTab === "documents"
                  ? React.createElement("div", { className: "adm-panel" },
                      React.createElement("div", { className: "adm-panel-head" },
                        React.createElement("h3", null, "Documents Attached to " + fullNameOf(du)),
                        React.createElement("button", {
                          type: "button",
                          className: "adm-btn adm-btn-primary adm-btn-sm",
                          onClick: function () {
                            self.setState({
                              showUserDocModal: true,
                              userDocEditingId: null,
                              userDocTargetId: du.id,
                              userDocTargetName: fullNameOf(du),
                              userDocForm: { label: "", description: "", file_name: "", file_data: "", file_type: "" }
                            });
                          }
                        }, ICONS.upload(14), React.createElement("span", null, "Add Document for User"))
                      ),
                      docs.length === 0
                        ? React.createElement("div", { className: "adm-empty" }, ICONS.docs(28), React.createElement("p", null, "No documents uploaded for this user yet."))
                        : React.createElement("div", { className: "adm-table-wrap" },
                            React.createElement("table", { className: "adm-table" },
                              React.createElement("thead", null,
                                React.createElement("tr", null, React.createElement("th", null, "Label"), React.createElement("th", null, "File"), React.createElement("th", null, "Description"), React.createElement("th", null, "Uploaded"), React.createElement("th", { className: "adm-ta-r" }, "Actions"))
                              ),
                              React.createElement("tbody", null,
                                docs.map(function (d) {
                                  return React.createElement("tr", { key: d.id },
                                    React.createElement("td", { className: "adm-cell-strong" }, d.label),
                                    React.createElement("td", { className: "adm-mono" }, d.file_name || "-"),
                                    React.createElement("td", null, d.description || "-"),
                                    React.createElement("td", { className: "adm-mono" }, fmtDate(d.created_at)),
                                    React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                      React.createElement("button", { type: "button", title: "Preview Document", className: "adm-btn adm-btn-sm adm-btn-ghost", onClick: function () { self.handlePreviewDocument(d.id); } }, ICONS.eye(14)),
                                      React.createElement("button", {
                                        type: "button",
                                        title: "Edit Document",
                                        className: "adm-btn adm-btn-sm adm-btn-ghost",
                                        onClick: function () {
                                          self.setState({
                                            showUserDocModal: true,
                                            userDocEditingId: d.id,
                                            userDocTargetId: du.id,
                                            userDocTargetName: fullNameOf(du),
                                            userDocForm: {
                                              label: d.label || "",
                                              description: d.description || "",
                                              file_name: d.file_name || "",
                                              file_data: "",
                                              file_type: d.file_type || ""
                                            }
                                          });
                                        }
                                      }, ICONS.edit(14)),
                                      React.createElement("button", {
                                        type: "button",
                                        title: "Delete Document",
                                        className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                        onClick: function () {
                                          self.setState({
                                            confirmModal: {
                                              title: "Delete Document",
                                              body: "Remove \"" + d.label + "\" from " + fullNameOf(du) + "'s documents?",
                                              url: "/api/admin/documents/" + encodeURIComponent(d.id),
                                              onDone: function () { self.openUserDetail(du.id, "documents"); }
                                            }
                                          });
                                        }
                                      }, ICONS.trash(14))
                                    )
                                  );
                                })
                              )
                            )
                          )
                    )
                  : null,

                /* SUB-TAB 3+: ALL 8 PORTAL RECORD TYPES UNDER USER (ADD & EDIT) */
                isRecordSection
                  ? React.createElement("div", { className: "adm-panel adm-form-panel" },
                      React.createElement("div", { className: "adm-panel-head" },
                        React.createElement("h3", null, (st.userEditingRecordId ? "Edit " : "Add ") + activeRecMeta.label + " — " + fullNameOf(du)),
                        st.userEditingRecordId
                          ? React.createElement("button", {
                              type: "button",
                              className: "adm-btn adm-btn-ghost adm-btn-sm",
                              onClick: function () {
                                self.setState({
                                  userEditingRecordId: null,
                                  userRecordForm: defaultRecordPayload(activeRecType)
                                });
                              }
                            }, "Cancel Edit / Add New")
                          : null
                      ),
                      React.createElement("form", { onSubmit: self.handleSaveUserRecord, className: "adm-subform" },
                        activeRecType === "certificate"
                          ? React.createElement("div", { className: "adm-grid-4" },
                              self.renderField("Certificate No.", "certificate_no", st.userRecordForm.certificate_no, setRf, { required: true }),
                              self.renderField("Certificate Name", "name", st.userRecordForm.name, setRf, { required: true }),
                              self.renderField("Serial No.", "serial_no", st.userRecordForm.serial_no, setRf, { required: true }),
                              self.renderField("Type", "type", st.userRecordForm.type, setRf, { options: ["COC", "COP", "COE", "GOC"] }),
                              self.renderField("Date Issued", "date_issued", st.userRecordForm.date_issued, setRf, { placeholder: "MM/DD/YYYY" }),
                              self.renderField("Date Expired", "date_expired", st.userRecordForm.date_expired, setRf, { placeholder: "MM/DD/YYYY" }),
                              self.renderField("Regulation No.", "regulation_no", st.userRecordForm.regulation_no, setRf, { placeholder: "e.g., II/1" }),
                              self.renderField("Level of Responsibility", "level_of_responsibility", st.userRecordForm.level_of_responsibility, setRf, { options: ["OPERATIONAL", "MANAGEMENT", "SUPPORT"] }),
                              self.renderMultiEntryEditor(
                                "Functions",
                                Array.isArray(st.userRecordForm.functions) ? st.userRecordForm.functions : parseAdminListEntries(st.userRecordForm.function_name || st.userRecordForm.function, [""]),
                                function (nextFns) {
                                  self.setState({
                                    userRecordForm: Object.assign({}, st.userRecordForm, {
                                      functions: nextFns,
                                      function_name: nextFns.filter(Boolean).join("\n")
                                    })
                                  });
                                },
                                "Add Another Function",
                                "e.g., Navigation",
                                "adm-field adm-col-span-4"
                              ),
                              self.renderMultiEntryEditor(
                                "Capacities",
                                Array.isArray(st.userRecordForm.capacities) ? st.userRecordForm.capacities : parseAdminListEntries(st.userRecordForm.capacity, [""]),
                                function (nextCaps) {
                                  self.setState({
                                    userRecordForm: Object.assign({}, st.userRecordForm, {
                                      capacities: nextCaps,
                                      capacity: nextCaps.filter(Boolean).join("\n")
                                    })
                                  });
                                },
                                "Add Another Capacity",
                                "e.g., OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
                                "adm-field adm-col-span-2"
                              ),
                              self.renderMultiEntryEditor(
                                "Limitations",
                                Array.isArray(st.userRecordForm.limitations) ? st.userRecordForm.limitations : parseAdminListEntries(st.userRecordForm.limitation, ["NONE"]),
                                function (nextLims) {
                                  self.setState({
                                    userRecordForm: Object.assign({}, st.userRecordForm, {
                                      limitations: nextLims,
                                      limitation: nextLims.filter(Boolean).join("\n")
                                    })
                                  });
                                },
                                "Add Another Limitation",
                                "e.g., NONE",
                                "adm-field adm-col-span-2"
                              ),
                              self.renderField("Status Tab", "bucket_status", st.userRecordForm.bucket_status, function (ev) {
                                var bVal = ev.target.value;
                                var n = Object.assign({}, st.userRecordForm, { bucket_status: bVal, status: bVal.toUpperCase() });
                                self.setState({ userRecordForm: n });
                              }, { options: ["Valid", "On Hold", "Spoiled", "Expired"] }),
                              self.renderField("Status Text", "status", st.userRecordForm.status, setRf, { options: ["VALID", "ON HOLD", "SPOILED", "EXPIRED"] }),
                              self.renderField("Action / Remarks", "action", st.userRecordForm.action, setRf, { placeholder: "e.g., Issued / View" }),
                              React.createElement("div", { className: "adm-field adm-col-span-2" },
                                React.createElement("label", { className: "adm-label" }, "Signed Certificate (Label or Upload File)"),
                                React.createElement("div", { className: "adm-inline-file" },
                                  React.createElement("input", {
                                    type: "text",
                                    name: "signed_certificate",
                                    value: st.userRecordForm.signed_certificate || "",
                                    onChange: setRf,
                                    placeholder: "e.g., Download Signed Copy",
                                    className: "adm-input"
                                  }),
                                  React.createElement("label", { className: "adm-btn adm-btn-ghost adm-btn-sm adm-file-lbl" },
                                    ICONS.upload(13), React.createElement("span", null, st.userRecordForm.signed_certificate_name ? "Replace" : "Attach"),
                                    React.createElement("input", { type: "file", style: { display: "none" }, onChange: self.handleUploadUserCertSignedFile })
                                  )
                                ),
                                st.userRecordForm.signed_certificate_name
                                  ? React.createElement("span", { className: "adm-cell-muted" }, "Attached: " + st.userRecordForm.signed_certificate_name)
                                  : null
                              ),
                              (function () {
                                var formSerial = String(st.userRecordForm.serial_no || st.userRecordForm.certificate_no || "").trim();
                                if (!formSerial) return null;
                                var formQrUrl = buildSiteQrUrl(formSerial);
                                var cachedPreview = st.qrPreviewCache[formSerial];
                                return React.createElement("div", { className: "adm-qr-form-strip adm-col-span-4" },
                                  cachedPreview && cachedPreview.dataUrl
                                    ? React.createElement("img", { src: cachedPreview.dataUrl, alt: "QR " + formSerial, className: "adm-qr-thumb" })
                                    : null,
                                  React.createElement("div", { className: "adm-qr-form-info" },
                                    React.createElement("div", { className: "adm-cell-strong" }, "Site Verification QR Code & Printable Certificate"),
                                    React.createElement("div", { className: "adm-mono adm-cell-muted adm-qr-url-preview" }, formQrUrl)
                                  ),
                                  React.createElement("div", { className: "adm-qr-strip-actions" },
                                    React.createElement("button", {
                                      type: "button",
                                      className: "adm-btn adm-btn-sm adm-btn-ghost",
                                      onClick: function () {
                                        self.openCertImageFromUserRecord(st.userRecordForm, du, (cachedPreview && cachedPreview.dataUrl) || "");
                                      }
                                    }, ICONS.certdoc(14), React.createElement("span", null, "View Certificate Image")),
                                    React.createElement("button", {
                                      type: "button",
                                      className: "adm-btn adm-btn-sm adm-btn-ghost",
                                      onClick: function () {
                                        self.openQrModal({
                                          serialNumber: formSerial,
                                          certificateNo: st.userRecordForm.certificate_no,
                                          holderName: fullNameOf(du),
                                          status: st.userRecordForm.status || "VALID",
                                          subtitle: st.userRecordForm.name || st.userRecordForm.type,
                                          qrUrl: formQrUrl,
                                          dataUrl: (cachedPreview && cachedPreview.dataUrl) || ""
                                        });
                                      }
                                    }, ICONS.qr(14), React.createElement("span", null, "View QR"))
                                  )
                                );
                              })()
                            )
                          : activeRecType === "training"
                            ? React.createElement("div", { className: "adm-grid-4" },
                                self.renderField("Training Center", "center", st.userRecordForm.center, setRf, { required: true }),
                                self.renderField("Training Course", "course", st.userRecordForm.course, setRf, { required: true }),
                                self.renderField("Batch Number", "batch_no", st.userRecordForm.batch_no, setRf),
                                self.renderField("Date Completed", "date_completed", st.userRecordForm.date_completed, setRf, { type: "date" })
                              )
                            : activeRecType === "medical_record"
                              ? React.createElement("div", { className: "adm-grid-4" },
                                  self.renderField("Clinic", "clinic", st.userRecordForm.clinic, setRf, { required: true }),
                                  self.renderField("Address", "address", st.userRecordForm.address, setRf),
                                  self.renderField("Medical Practitioner", "medical_practitioner", st.userRecordForm.medical_practitioner, setRf),
                                  self.renderField("Findings", "findings", st.userRecordForm.findings, setRf, { options: ["FIT FOR SEA DUTY", "UNFIT", "PENDING", "FIT WITH RESTRICTION"] }),
                                  self.renderField("PRC ID No.", "prc_id_no", st.userRecordForm.prc_id_no, setRf),
                                  self.renderField("Date Issued", "date_issued", st.userRecordForm.date_issued, setRf, { type: "date" }),
                                  self.renderField("Date Expiry", "date_expiry", st.userRecordForm.date_expiry, setRf, { type: "date" }),
                                  self.renderField("Date Entered", "date_entered", st.userRecordForm.date_entered, setRf, { type: "date" })
                                )
                              : activeRecType === "service_record"
                                ? React.createElement("div", { className: "adm-grid-4" },
                                    self.renderField("Name of Vessel", "vessel_name", st.userRecordForm.vessel_name, setRf, { required: true }),
                                    self.renderField("Gross Tonnage", "gross_tonnage", st.userRecordForm.gross_tonnage, setRf),
                                    self.renderField("Type of Vessel", "vessel_type", st.userRecordForm.vessel_type, setRf, { placeholder: "e.g., BULK CARRIER / TANKER" }),
                                    self.renderField("IMO No", "imo_no", st.userRecordForm.imo_no, setRf),
                                    self.renderField("Date and Place of Engagement", "engagement_date_place", st.userRecordForm.engagement_date_place, setRf, { placeholder: "e.g., 2024-01-15 / Manila" }),
                                    self.renderField("Date and Place of Discharge", "discharge_date_place", st.userRecordForm.discharge_date_place, setRf, { placeholder: "e.g., 2024-11-20 / Cebu" }),
                                    self.renderField("Grade (Rank)", "position", st.userRecordForm.position, setRf, { required: true }),
                                    self.renderField("Voyage Description", "voyage_description", st.userRecordForm.voyage_description, setRf, { placeholder: "e.g., International / Domestic" }),
                                    self.renderField("Name of Company", "company_name", st.userRecordForm.company_name, setRf, { colClass: "adm-field adm-col-span-2" }),
                                    self.renderField("Remark", "remark", st.userRecordForm.remark, setRf, { placeholder: "e.g., OK" })
                                  )
                                : activeRecType === "assessment"
                                  ? React.createElement("div", { className: "adm-grid-4" },
                                      self.renderField("Assessment Type", "assessment_type", st.userRecordForm.assessment_type, setRf, { options: ["THEORETICAL", "PRACTICAL"] }),
                                      self.renderField("Level / Competency", "level", st.userRecordForm.level, setRf, { required: true }),
                                      self.renderField("Initial Date / Center", "initial_date", st.userRecordForm.initial_date, setRf),
                                      self.renderField("Date Passed / Assessed", "date_passed", st.userRecordForm.date_passed, setRf, { type: "date" }),
                                      self.renderField("Result / File", "file", st.userRecordForm.file, setRf)
                                    )
                                  : activeRecType === "vaccination_record"
                                    ? React.createElement("div", { className: "adm-grid-4" },
                                        self.renderField("Vaccinated?", "is_vaccinated", st.userRecordForm.is_vaccinated, setRf, { options: ["Yes", "No"] }),
                                        self.renderField("Type of Vaccine", "vaccine", st.userRecordForm.vaccine, setRf, {
                                          required: true,
                                          options: (function () {
                                            var cur = String(st.userRecordForm.vaccine || "");
                                            if (cur && ADMIN_VACCINE_BRANDS.indexOf(cur) === -1) return [cur].concat(ADMIN_VACCINE_BRANDS);
                                            return ADMIN_VACCINE_BRANDS;
                                          })()
                                        }),
                                        self.renderField("Dose", "dose", st.userRecordForm.dose, setRf, {
                                          options: (function () {
                                            var curD = String(st.userRecordForm.dose || "");
                                            if (curD && ADMIN_VACCINE_DOSES.indexOf(curD) === -1) return [curD].concat(ADMIN_VACCINE_DOSES);
                                            return ADMIN_VACCINE_DOSES;
                                          })()
                                        }),
                                        self.renderField("First Vaccine Date", "first_dose_date", st.userRecordForm.first_dose_date, setRf, { type: "date" }),
                                        self.renderField("Second Vaccine Date", "second_dose_date", st.userRecordForm.second_dose_date, setRf, { type: "date" })
                                      )
                                    : activeRecType === "application"
                                      ? React.createElement("div", { className: "adm-grid-4" },
                                          self.renderField("Transaction Name", "transaction_name", st.userRecordForm.transaction_name, setRf, {
                                            options: (function () {
                                              var opts = [
                                                "EXAMINATION",
                                                "MARINA Professional License ID",
                                                "CERTIFICATION",
                                                "LEGAL CLEARANCE",
                                                "Certificate of Competency (COC)",
                                                "Certificate of Proficiency (COP)",
                                                "Seafarer's Identification and Record Book (SIRB)"
                                              ];
                                              var cur = String(st.userRecordForm.transaction_name || "");
                                              if (cur && opts.indexOf(cur) === -1) return [cur].concat(opts);
                                              return opts;
                                            })()
                                          }),
                                          self.renderField("Transaction Type", "transaction_type", st.userRecordForm.transaction_type, setRf, { options: ["REGULAR", "EXPEDITE", "WALK - IN"] }),
                                          self.renderField("Transaction Category", "transaction_category", st.userRecordForm.transaction_category, setRf),
                                          self.renderField("Document / Class / Capacity", "transaction_document", st.userRecordForm.transaction_document, setRf, { required: true }),
                                          self.renderField("MARINA Branch", "branch", st.userRecordForm.branch, setRf),
                                          self.renderField("Amount (PHP)", "amount", st.userRecordForm.amount, setRf),
                                          self.renderField("Payment Status", "payment_status", st.userRecordForm.payment_status, setRf, { options: ["PAID", "UNPAID", "CANCELLED"] }),
                                          self.renderField("Payment Channel", "payment_channel", st.userRecordForm.payment_channel, setRf),
                                          self.renderField("Application Status", "status", st.userRecordForm.status, setRf, { options: ["FOR EVALUATION", "APPROVED", "RELEASED", "CANCELLED"] }),
                                          self.renderField("Appointment Date", "appointment_date", st.userRecordForm.appointment_date, setRf, { type: "date" }),
                                          self.renderField("Remarks", "remarks", st.userRecordForm.remarks, setRf, { colClass: "adm-field adm-col-span-2" })
                                        )
                                      : React.createElement("div", { className: "adm-grid-4" },
                                          self.renderField("Branch", "branch", st.userRecordForm.branch, setRf, { required: true }),
                                          self.renderField("Transaction Type", "transaction_type", st.userRecordForm.transaction_type, setRf, { required: true }),
                                          self.renderField("Schedule Date", "schedule_date", st.userRecordForm.schedule_date, setRf, { type: "date", required: true }),
                                          self.renderField("Time Slot", "slot_period", st.userRecordForm.slot_period, setRf, { options: ["08:00 AM - 12:00 PM", "01:00 PM - 05:00 PM"] }),
                                          self.renderField("Status", "status", st.userRecordForm.status, setRf, { options: ["CONFIRMED", "COMPLETED", "CANCELLED"] })
                                        ),
                        React.createElement("div", { className: "adm-subform-actions" },
                          st.userEditingRecordId
                            ? React.createElement("button", {
                                type: "button",
                                className: "adm-btn adm-btn-ghost adm-btn-sm",
                                style: { marginRight: "8px" },
                                onClick: function () {
                                  self.setState({ userEditingRecordId: null, userRecordForm: defaultRecordPayload(activeRecType) });
                                }
                              }, "Cancel")
                            : null,
                          React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary adm-btn-sm" },
                            st.userEditingRecordId ? ICONS.check(14) : ICONS.plus(14),
                            React.createElement("span", null, st.saving ? "Saving..." : (st.userEditingRecordId ? ("Save Changes to " + activeRecMeta.label) : ("Add " + activeRecMeta.label + " Under User")))
                          )
                        )
                      ),

                      React.createElement("div", { className: "adm-form-sec-title" }, "Existing " + activeRecMeta.label + " (" + recsForActiveType.length + ")"),
                      recsForActiveType.length === 0
                        ? React.createElement("div", { className: "adm-empty" }, React.createElement("p", null, "No " + activeRecMeta.label.toLowerCase() + " records under this user yet."))
                        : activeRecType === "service_record"
                          ? React.createElement("div", { className: "adm-table-wrap" },
                              React.createElement("table", { className: "adm-table" },
                                React.createElement("thead", null,
                                  React.createElement("tr", null,
                                    React.createElement("th", null, "Name of Vessel"),
                                    React.createElement("th", null, "Gross Tonnage"),
                                    React.createElement("th", null, "Type of Vessel"),
                                    React.createElement("th", null, "IMO No"),
                                    React.createElement("th", null, "Date & Place of Engagement"),
                                    React.createElement("th", null, "Date & Place of Discharge"),
                                    React.createElement("th", null, "Grade (Rank)"),
                                    React.createElement("th", null, "Voyage Description"),
                                    React.createElement("th", null, "Name of Company"),
                                    React.createElement("th", null, "Remark"),
                                    React.createElement("th", { className: "adm-ta-r" }, "Actions")
                                  )
                                ),
                                React.createElement("tbody", null,
                                  recsForActiveType.map(function (r) {
                                    var s = normalizeServiceAdminPayload(r.payload || {});
                                    return React.createElement("tr", { key: r.id, className: st.userEditingRecordId === r.id ? "adm-row-editing" : "" },
                                      React.createElement("td", { className: "adm-cell-strong" }, s.vessel_name || "-"),
                                      React.createElement("td", { className: "adm-mono" }, s.gross_tonnage || "-"),
                                      React.createElement("td", null, s.vessel_type || "-"),
                                      React.createElement("td", { className: "adm-mono" }, s.imo_no || "-"),
                                      React.createElement("td", null, s.engagement_date_place || "-"),
                                      React.createElement("td", null, s.discharge_date_place || "-"),
                                      React.createElement("td", null, s.position || "-"),
                                      React.createElement("td", null, s.voyage_description || "-"),
                                      React.createElement("td", null, s.company_name || "-"),
                                      React.createElement("td", null, s.remark || "-"),
                                      React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                        React.createElement("button", {
                                          type: "button",
                                          title: "Edit Record",
                                          className: "adm-btn adm-btn-sm adm-btn-ghost",
                                          onClick: function () {
                                            self.setState({
                                              userEditingRecordId: r.id,
                                              userRecordType: r.record_type,
                                              userRecordForm: normalizeServiceAdminPayload(Object.assign({}, defaultRecordPayload("service_record"), r.payload || {}))
                                            });
                                          }
                                        }, ICONS.edit(14), React.createElement("span", null, "Edit")),
                                        React.createElement("button", {
                                          type: "button",
                                          title: "Remove Record",
                                          className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                          onClick: function () {
                                            self.setState({
                                              confirmModal: {
                                                title: "Remove User Record",
                                                body: "Delete this service record from " + fullNameOf(du) + "?",
                                                url: "/api/admin/records/" + encodeURIComponent(r.id),
                                                onDone: function () { self.openUserDetail(du.id, activeRecType); }
                                              }
                                            });
                                          }
                                        }, ICONS.trash(14))
                                      )
                                    );
                                  })
                                )
                              )
                            )
                          : activeRecType === "certificate"
                            ? React.createElement("div", { className: "adm-table-wrap" },
                                React.createElement("table", { className: "adm-table" },
                                  React.createElement("thead", null,
                                    React.createElement("tr", null,
                                      React.createElement("th", null, "QR Code"),
                                      React.createElement("th", null, "Cert / Serial No."),
                                      React.createElement("th", null, "Certificate Name & Type"),
                                      React.createElement("th", null, "Issued · Expiry"),
                                      React.createElement("th", null, "Status"),
                                      React.createElement("th", { className: "adm-ta-r" }, "Actions")
                                    )
                                  ),
                                  React.createElement("tbody", null,
                                    recsForActiveType.map(function (r) {
                                      var p = r.payload || {};
                                      var serialVal = String(p.serial_no || p.serial_number || p.certificate_no || "").trim();
                                      var qrUrl = r.qr_url || p.qr_code || buildSiteQrUrl(serialVal);
                                      var qrDataUrl = r.qr_data_url || "";
                                      return React.createElement("tr", { key: r.id, className: st.userEditingRecordId === r.id ? "adm-row-editing" : "" },
                                        React.createElement("td", null,
                                          serialVal
                                            ? React.createElement("button", {
                                                type: "button",
                                                className: "adm-qr-thumb-btn",
                                                title: "View & Download Certificate QR Code",
                                                onClick: function () {
                                                  self.openQrModal({
                                                    serialNumber: serialVal,
                                                    certificateNo: p.certificate_no,
                                                    holderName: fullNameOf(du),
                                                    status: p.status || "VALID",
                                                    subtitle: p.name || p.type || "Certificate",
                                                    qrUrl: qrUrl,
                                                    dataUrl: qrDataUrl
                                                  });
                                                }
                                              },
                                                qrDataUrl
                                                  ? React.createElement("img", { src: qrDataUrl, alt: "QR " + serialVal, className: "adm-qr-thumb" })
                                                  : ICONS.qr(18),
                                                React.createElement("span", null, "View QR")
                                              )
                                            : React.createElement("span", { className: "adm-cell-muted" }, "No Serial")
                                        ),
                                        React.createElement("td", null,
                                          React.createElement("div", { className: "adm-mono adm-cell-strong" }, p.serial_no || "-"),
                                          React.createElement("div", { className: "adm-mono adm-cell-muted" }, p.certificate_no || "-")
                                        ),
                                        React.createElement("td", null,
                                          React.createElement("div", { className: "adm-cell-strong" }, p.name || "-"),
                                          React.createElement("div", { className: "adm-cell-muted" }, (p.type || "COC") + (p.limitation ? " · " + p.limitation : ""))
                                        ),
                                        React.createElement("td", { className: "adm-mono" }, (p.date_issued || "-") + " · " + (p.date_expired || "-")),
                                        React.createElement("td", null, React.createElement("span", { className: statusClass(p.status || p.bucket_status) }, p.status || p.bucket_status || "VALID")),
                                        React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                          serialVal
                                            ? React.createElement("button", {
                                                type: "button",
                                                title: "View & Print Certificate Image",
                                                className: "adm-btn adm-btn-sm adm-btn-ghost",
                                                onClick: function () {
                                                  self.openCertImageFromUserRecord(p, du, qrDataUrl);
                                                }
                                              }, ICONS.certdoc(14), React.createElement("span", null, "Cert"))
                                            : null,
                                          serialVal
                                            ? React.createElement("button", {
                                                type: "button",
                                                title: "Open QR Code Modal",
                                                className: "adm-btn adm-btn-sm adm-btn-ghost",
                                                onClick: function () {
                                                  self.openQrModal({
                                                    serialNumber: serialVal,
                                                    certificateNo: p.certificate_no,
                                                    holderName: fullNameOf(du),
                                                    status: p.status || "VALID",
                                                    subtitle: p.name || p.type || "Certificate",
                                                    qrUrl: qrUrl,
                                                    dataUrl: qrDataUrl
                                                  });
                                                }
                                              }, ICONS.qr(14), React.createElement("span", null, "QR"))
                                            : null,
                                          p.signed_certificate_data
                                            ? React.createElement("a", {
                                                href: p.signed_certificate_data,
                                                download: p.signed_certificate_name || "signed-certificate",
                                                title: "Download Signed Certificate",
                                                className: "adm-btn adm-btn-sm adm-btn-ghost",
                                                style: { marginRight: "6px" }
                                              }, ICONS.download(14))
                                            : null,
                                          React.createElement("button", {
                                            type: "button",
                                            title: "Edit Record",
                                            className: "adm-btn adm-btn-sm adm-btn-ghost",
                                            onClick: function () {
                                              var merged = Object.assign({}, defaultRecordPayload(r.record_type), p);
                                              if (r.record_type === "certificate") {
                                                var editFns = parseAdminListEntries(p.functions != null && p.functions.length ? p.functions : (p.function_name || p.function), [""]);
                                                var editCaps = parseAdminListEntries(p.capacities != null ? p.capacities : p.capacity, [""]);
                                                var editLims = parseAdminListEntries(p.limitations != null ? p.limitations : p.limitation, ["NONE"]);
                                                merged.functions = editFns.length ? editFns : [""];
                                                merged.function_name = editFns.join("\n");
                                                merged.capacities = editCaps.length ? editCaps : [""];
                                                merged.capacity = editCaps.join("\n");
                                                merged.limitations = editLims.length ? editLims : ["NONE"];
                                                merged.limitation = editLims.join("\n");
                                              }
                                              self.setState({
                                                userEditingRecordId: r.id,
                                                userRecordType: r.record_type,
                                                userRecordForm: merged
                                              });
                                              if (serialVal) self.ensureQrPreview(serialVal);
                                            }
                                          }, ICONS.edit(14), React.createElement("span", null, "Edit")),
                                          React.createElement("button", {
                                            type: "button",
                                            title: "Remove Record",
                                            className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                            onClick: function () {
                                              self.setState({
                                                confirmModal: {
                                                  title: "Remove User Record",
                                                  body: "Delete this certificate record from " + fullNameOf(du) + "?",
                                                  url: "/api/admin/records/" + encodeURIComponent(r.id),
                                                  onDone: function () { self.openUserDetail(du.id, activeRecType); }
                                                }
                                              });
                                            }
                                          }, ICONS.trash(14))
                                        )
                                      );
                                    })
                                  )
                                )
                              )
                            : React.createElement("div", { className: "adm-table-wrap" },
                                React.createElement("table", { className: "adm-table" },
                                  React.createElement("thead", null,
                                    React.createElement("tr", null, React.createElement("th", null, "Record Summary"), React.createElement("th", null, "Details"), React.createElement("th", null, "Added"), React.createElement("th", { className: "adm-ta-r" }, "Actions"))
                                  ),
                                  React.createElement("tbody", null,
                                    recsForActiveType.map(function (r) {
                                      var p = r.payload || {};
                                      var summary = p.name || p.course || p.vessel_name || p.clinic || p.transaction_name || p.vaccine || p.level || p.reference_no || r.record_type;
                                      var meta = Object.keys(p).filter(function (k) {
                                        return p[k] && k !== "updated_at" && k !== "signed_certificate_data";
                                      }).slice(0, 5).map(function (k) { return k + ": " + p[k]; }).join(" · ");
                                      return React.createElement("tr", { key: r.id, className: st.userEditingRecordId === r.id ? "adm-row-editing" : "" },
                                        React.createElement("td", { className: "adm-cell-strong" }, summary),
                                        React.createElement("td", { className: "adm-cell-muted" }, meta),
                                        React.createElement("td", { className: "adm-mono" }, fmtDate(r.created_at)),
                                        React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                          p.signed_certificate_data
                                            ? React.createElement("a", {
                                                href: p.signed_certificate_data,
                                                download: p.signed_certificate_name || "signed-certificate",
                                                title: "Download Signed Certificate",
                                                className: "adm-btn adm-btn-sm adm-btn-ghost",
                                                style: { marginRight: "6px" }
                                              }, ICONS.download(14))
                                            : null,
                                          React.createElement("button", {
                                            type: "button",
                                            title: "Edit Record",
                                            className: "adm-btn adm-btn-sm adm-btn-ghost",
                                            onClick: function () {
                                              var merged = Object.assign({}, defaultRecordPayload(r.record_type), p);
                                              if (r.record_type === "vaccination_record") merged = normalizeVacAdminPayload(merged);
                                              if (r.record_type === "medical_record") merged = normalizeMedicalAdminPayload(merged);
                                              if (r.record_type === "service_record") merged = normalizeServiceAdminPayload(merged);
                                              self.setState({
                                                userEditingRecordId: r.id,
                                                userRecordType: r.record_type,
                                                userRecordForm: merged
                                              });
                                            }
                                          }, ICONS.edit(14), React.createElement("span", null, "Edit")),
                                          React.createElement("button", {
                                            type: "button",
                                            title: "Remove Record",
                                            className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                            onClick: function () {
                                              self.setState({
                                                confirmModal: {
                                                  title: "Remove User Record",
                                                  body: "Delete this " + r.record_type + " record from " + fullNameOf(du) + "?",
                                                  url: "/api/admin/records/" + encodeURIComponent(r.id),
                                                  onDone: function () { self.openUserDetail(du.id, activeRecType); }
                                                }
                                              });
                                            }
                                          }, ICONS.trash(14))
                                        )
                                      );
                                    })
                                  )
                                )
                              )
                      )
                  : null
              );
            })()
          : null,

        /* ====== VIEW 3: VERIFIED CERTIFICATES DATABASE ====== */
        st.section === "certificates"
          ? React.createElement("div", { className: "adm-content" },
              React.createElement("div", { className: "adm-panel" },
                React.createElement("div", { className: "adm-toolbar" },
                  React.createElement("div", { className: "adm-searchbox" },
                    ICONS.search(15),
                    React.createElement("input", {
                      type: "text",
                      value: st.certsQuery,
                      placeholder: "Search serial number, certificate no., seafarer name, capacity...",
                      onChange: function (ev) { self.setState({ certsQuery: ev.target.value }); }
                    })
                  ),
                  React.createElement("div", { className: "adm-seg" },
                    ["ALL", "VALID", "ON HOLD", "EXPIRED"].map(function (s) {
                      return React.createElement("button", {
                        key: s,
                        type: "button",
                        className: st.certsStatusFilter === s ? "active" : "",
                        onClick: function () { self.setState({ certsStatusFilter: s }); }
                      }, s);
                    })
                  )
                ),
                st.loading
                  ? React.createElement("div", { className: "adm-loading" }, "Loading verified certificates...")
                  : filteredCerts.length === 0
                    ? React.createElement("div", { className: "adm-empty" }, ICONS.certs(28), React.createElement("p", null, "No certificates match your search."))
                    : React.createElement("div", { className: "adm-table-wrap" },
                        React.createElement("table", { className: "adm-table" },
                          React.createElement("thead", null,
                            React.createElement("tr", null,
                              React.createElement("th", null, "Holder"),
                              React.createElement("th", null, "QR Code"),
                              React.createElement("th", null, "Serial / Cert No."),
                              React.createElement("th", null, "Capacity & Regulation"),
                              React.createElement("th", null, "Issue · Expiry"),
                              React.createElement("th", null, "Status"),
                              React.createElement("th", { className: "adm-ta-r" }, "Actions")
                            )
                          ),
                          React.createElement("tbody", null,
                            filteredCerts.map(function (c) {
                              var rawPhoto = c.photo || c.image_url || c.document_url || "";
                              var imgSrc = (rawPhoto && rawPhoto.indexOf("adamu.png") === -1) ? rawPhoto : "";
                              var serialVal = String(c.serial_number || "").trim();
                              var qrUrl = c.qr_url || buildSiteQrUrl(serialVal);
                              var qrDataUrl = c.qr_data_url || "";
                              return React.createElement("tr", { key: c.id },
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-user-cell" },
                                    imgSrc
                                      ? React.createElement("img", { src: imgSrc, alt: c.full_name, className: "adm-avatar-sm", referrerPolicy: "no-referrer" })
                                      : React.createElement("div", { className: "adm-avatar-sm adm-avatar-initials" }, ((c.full_name || "S").trim()[0] || "S").toUpperCase()),
                                    React.createElement("div", null,
                                      React.createElement("div", { className: "adm-cell-strong" }, c.full_name),
                                      React.createElement("div", { className: "adm-cell-muted" }, c.level_of_responsibility || "Operational")
                                    )
                                  )
                                ),
                                React.createElement("td", null,
                                  serialVal
                                    ? React.createElement("button", {
                                        type: "button",
                                        className: "adm-qr-thumb-btn",
                                        title: "View & Download Certificate QR Code",
                                        onClick: function () {
                                          self.openQrModal({
                                            serialNumber: serialVal,
                                            certificateNo: c.certificate_no || c.certificate_number,
                                            holderName: c.full_name,
                                            status: c.status || "VALID",
                                            subtitle: c.capacity || c.title_of_certificate,
                                            qrUrl: qrUrl,
                                            dataUrl: qrDataUrl
                                          });
                                        }
                                      },
                                        qrDataUrl
                                          ? React.createElement("img", { src: qrDataUrl, alt: "QR " + serialVal, className: "adm-qr-thumb" })
                                          : ICONS.qr(18),
                                        React.createElement("span", null, "QR Code")
                                      )
                                    : React.createElement("span", { className: "adm-cell-muted" }, "-")
                                ),
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-mono adm-cell-strong" }, c.serial_number),
                                  React.createElement("div", { className: "adm-mono adm-cell-muted" }, c.certificate_no || c.certificate_number || "-")
                                ),
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-cell-strong" }, formatCapSummary(c)),
                                  React.createElement("div", { className: "adm-cell-muted" }, c.regulation_no || c.certificate_type || "-")
                                ),
                                React.createElement("td", { className: "adm-mono" }, (c.issue_date || "-") + " · " + (c.expiry_date || "-")),
                                React.createElement("td", null, React.createElement("span", { className: statusClass(c.status) }, c.status || "VALID")),
                                React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                  serialVal
                                    ? React.createElement("button", {
                                        type: "button",
                                        className: "adm-btn adm-btn-sm adm-btn-ghost",
                                        title: "View & Print Certificate Image",
                                        onClick: function () {
                                          self.openCertImageFromVerifiedCert(c);
                                        }
                                      }, ICONS.certdoc(14), React.createElement("span", null, "Cert"))
                                    : null,
                                  serialVal
                                    ? React.createElement("button", {
                                        type: "button",
                                        className: "adm-btn adm-btn-sm adm-btn-ghost",
                                        title: "View & Download QR Code",
                                        onClick: function () {
                                          self.openQrModal({
                                            serialNumber: serialVal,
                                            certificateNo: c.certificate_no || c.certificate_number,
                                            holderName: c.full_name,
                                            status: c.status || "VALID",
                                            subtitle: c.capacity || c.title_of_certificate,
                                            qrUrl: qrUrl,
                                            dataUrl: qrDataUrl
                                          });
                                        }
                                      }, ICONS.qr(14), React.createElement("span", null, "QR"))
                                    : null,
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-ghost",
                                    onClick: function () {
                                      self.setState({ showCertModal: true, certEditingId: c.id, certForm: defaultCertForm(c) });
                                      if (serialVal) self.ensureQrPreview(serialVal);
                                    }
                                  }, ICONS.edit(14), React.createElement("span", null, "Edit")),
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                    onClick: function () {
                                      self.setState({
                                        confirmModal: {
                                          title: "Delete Verified Certificate",
                                          body: "Remove certificate " + c.serial_number + " (" + c.full_name + ") from the public verification database?",
                                          url: "/api/admin/certificates/" + encodeURIComponent(c.id),
                                          onDone: function () { self.loadSectionData("certificates"); }
                                        }
                                      });
                                    }
                                  }, ICONS.trash(14))
                                )
                              );
                            })
                          )
                        )
                      )
              )
            )
          : null,

        /* ====== VIEW 4: GLOBAL DOCUMENTS VAULT ====== */
        st.section === "documents"
          ? React.createElement("div", { className: "adm-content" },
              React.createElement("div", { className: "adm-panel" },
                React.createElement("div", { className: "adm-toolbar" },
                  React.createElement("div", { className: "adm-searchbox" },
                    ICONS.search(15),
                    React.createElement("input", {
                      type: "text",
                      value: st.docsQuery,
                      placeholder: "Search documents by label, file name, user name, email, or SRN...",
                      onChange: function (ev) { self.setState({ docsQuery: ev.target.value }); }
                    })
                  )
                ),
                st.loading
                  ? React.createElement("div", { className: "adm-loading" }, "Loading documents vault...")
                  : filteredGlobalDocs.length === 0
                    ? React.createElement("div", { className: "adm-empty" }, ICONS.docs(28), React.createElement("p", null, "No documents uploaded yet."))
                    : React.createElement("div", { className: "adm-table-wrap" },
                        React.createElement("table", { className: "adm-table" },
                          React.createElement("thead", null,
                            React.createElement("tr", null, React.createElement("th", null, "Document Label"), React.createElement("th", null, "Owner"), React.createElement("th", null, "File"), React.createElement("th", null, "Uploaded"), React.createElement("th", { className: "adm-ta-r" }, "Actions"))
                          ),
                          React.createElement("tbody", null,
                            filteredGlobalDocs.map(function (d) {
                              return React.createElement("tr", { key: d.id },
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-cell-strong" }, d.label),
                                  React.createElement("div", { className: "adm-cell-muted" }, d.description || "-")
                                ),
                                React.createElement("td", null,
                                  React.createElement("div", { className: "adm-cell-strong" }, d.user_name || d.user_email),
                                  React.createElement("div", { className: "adm-cell-muted adm-mono" }, d.user_email + (d.user_srn ? " · SRN " + d.user_srn : ""))
                                ),
                                React.createElement("td", { className: "adm-mono" }, d.file_name || "-"),
                                React.createElement("td", { className: "adm-mono" }, fmtDate(d.created_at)),
                                React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                  React.createElement("button", { type: "button", title: "Preview Document", className: "adm-btn adm-btn-sm adm-btn-ghost", onClick: function () { self.handlePreviewDocument(d.id); } }, ICONS.eye(14)),
                                  React.createElement("button", {
                                    type: "button",
                                    title: "Edit Document",
                                    className: "adm-btn adm-btn-sm adm-btn-ghost",
                                    onClick: function () {
                                      self.setState({
                                        showUserDocModal: true,
                                        userDocEditingId: d.id,
                                        userDocTargetId: d.user_id,
                                        userDocTargetName: d.user_name || d.user_email,
                                        userDocForm: {
                                          label: d.label || "",
                                          description: d.description || "",
                                          file_name: d.file_name || "",
                                          file_data: "",
                                          file_type: d.file_type || ""
                                        }
                                      });
                                    }
                                  }, ICONS.edit(14)),
                                  React.createElement("button", { type: "button", className: "adm-btn adm-btn-sm adm-btn-ghost", onClick: function () { self.openUserDetail(d.user_id, "documents"); } }, "User"),
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                    onClick: function () {
                                      self.setState({
                                        confirmModal: {
                                          title: "Delete Document",
                                          body: "Remove \"" + d.label + "\" permanently from Supabase?",
                                          url: "/api/admin/documents/" + encodeURIComponent(d.id),
                                          onDone: function () { self.loadSectionData("documents"); }
                                        }
                                      });
                                    }
                                  }, ICONS.trash(14))
                                )
                              );
                            })
                          )
                        )
                      )
              )
            )
          : null,

        /* ====== VIEW 5: EXAMINATION SCHEDULES CALENDAR ====== */
        st.section === "schedules"
          ? React.createElement("div", { className: "adm-content" },
              React.createElement("div", { className: "adm-panel" },
                React.createElement("div", { className: "adm-toolbar" },
                  React.createElement("div", { className: "adm-searchbox" },
                    ICONS.search(15),
                    React.createElement("input", {
                      type: "text",
                      value: st.examQuery,
                      placeholder: "Search by date, venue, department, category, or time...",
                      onChange: function (ev) { self.setState({ examQuery: ev.target.value }); }
                    })
                  ),
                  React.createElement("div", { className: "adm-seg" },
                    ["ALL", "MANILA", "CEBU", "ILOILO", "DAVAO"].map(function (v) {
                      return React.createElement("button", {
                        key: v,
                        type: "button",
                        className: st.examVenueFilter === v ? "active" : "",
                        onClick: function () { self.setState({ examVenueFilter: v }); }
                      }, v);
                    })
                  )
                ),
                st.loading
                  ? React.createElement("div", { className: "adm-loading" }, "Loading examination schedules from Supabase...")
                  : filteredSchedules.length === 0
                    ? React.createElement("div", { className: "adm-empty" }, ICONS.calendar(28), React.createElement("p", null, "No matching examination schedules found."))
                    : React.createElement("div", { className: "adm-table-wrap" },
                        React.createElement("table", { className: "adm-table" },
                          React.createElement("thead", null,
                            React.createElement("tr", null,
                              React.createElement("th", null, "Date"),
                              React.createElement("th", null, "Venue"),
                              React.createElement("th", null, "Time Window"),
                              React.createElement("th", null, "Slots & Category"),
                              React.createElement("th", null, "Program / Dept"),
                              React.createElement("th", null, "+More Badge"),
                              React.createElement("th", { className: "adm-ta-r" }, "Actions")
                            )
                          ),
                          React.createElement("tbody", null,
                            filteredSchedules.map(function (s) {
                              var vKey = String(s.venue || "MANILA").trim().toLowerCase();
                              return React.createElement("tr", { key: s.id },
                                React.createElement("td", { className: "adm-mono adm-cell-strong" }, fmtDate(s.schedule_date)),
                                React.createElement("td", null,
                                  React.createElement("span", { className: "adm-venue-pill adm-venue-" + vKey }, String(s.venue || "MANILA").toUpperCase())
                                ),
                                React.createElement("td", { className: "adm-mono" }, s.period_time || "8 - 12 AM"),
                                React.createElement("td", null, "Slot " + Number(s.available || 0) + " " + String(s.category || "REGULAR").toUpperCase()),
                                React.createElement("td", { className: "adm-cell-strong" }, String(s.department || "DECK").toUpperCase()),
                                React.createElement("td", { className: "adm-mono" }, Number(s.more_count || 0) > 0 ? ("+" + Number(s.more_count) + " more") : "-"),
                                React.createElement("td", { className: "adm-ta-r adm-actions-cell" },
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-ghost",
                                    onClick: function () {
                                      self.setState({ showExamModal: true, examEditingId: s.id, examForm: defaultExamScheduleForm(s) });
                                    }
                                  }, ICONS.edit(14), React.createElement("span", null, "Edit")),
                                  React.createElement("button", {
                                    type: "button",
                                    className: "adm-btn adm-btn-sm adm-btn-danger-ghost",
                                    onClick: function () {
                                      self.setState({
                                        confirmModal: {
                                          title: "Delete Exam Schedule",
                                          body: "Remove " + String(s.venue || "") + " (" + fmtDate(s.schedule_date) + " · " + (s.department || "") + ") from the portal calendar?",
                                          url: "/api/admin/exam-schedules/" + encodeURIComponent(s.id),
                                          onDone: function () {
                                            self.loadSectionData("schedules");
                                            if (props.onRefreshPortal) props.onRefreshPortal();
                                          }
                                        }
                                      });
                                    }
                                  }, ICONS.trash(14))
                                )
                              );
                            })
                          )
                        )
                      )
              )
            )
          : null
      ),

      /* ====== MODAL: ADD NEW USER ====== */
      st.showAddUserModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ showAddUserModal: false }); } },
            React.createElement("div", { className: "adm-modal-dialog adm-modal-lg" },
              React.createElement("form", { onSubmit: self.handleCreateUser },
                React.createElement("div", { className: "adm-modal-head" },
                  React.createElement("h4", null, "Add New User Account"),
                  React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ showAddUserModal: false }); } }, "\u00d7")
                ),
                React.createElement("div", { className: "adm-modal-body" },
                  (function () {
                    var nf = st.newUserForm;
                    var setNf = function (ev) {
                      var c = Object.assign({}, nf);
                      c[ev.target.name] = ev.target.value;
                      self.setState({ newUserForm: c });
                    };
                    return React.createElement("div", { className: "adm-grid-3" },
                      self.renderField("First Name", "first_name", nf.first_name, setNf, { required: true }),
                      self.renderField("Middle Name", "middle_name", nf.middle_name, setNf),
                      self.renderField("Last Name", "last_name", nf.last_name, setNf, { required: true }),
                      self.renderField("Email Address", "email", nf.email, setNf, { type: "email", required: true }),
                      self.renderField("Password", "password", nf.password, setNf, { type: "password", required: true, placeholder: "Min 6 characters" }),
                      self.renderField("Role", "profile_type", nf.profile_type, setNf, { options: [{ value: "SiteUser", label: "SiteUser (Seafarer)" }, { value: "Admin", label: "Admin" }] }),
                      self.renderField("SRN (Optional)", "srn", nf.srn, setNf, { placeholder: "Auto-generated if blank" }),
                      self.renderField("SIRB No.", "sirb_no", nf.sirb_no, setNf),
                      self.renderField("Gender", "gender", nf.gender, setNf, { options: ["MALE", "FEMALE"] }),
                      self.renderField("Birth Date", "birth_date", nf.birth_date, setNf, { type: "date" }),
                      self.renderField("Citizenship", "citizenship", nf.citizenship, setNf),
                      self.renderField("Contact Number", "contact_number", nf.contact_number, setNf),
                      self.renderField("Department", "department", nf.department, setNf),
                      self.renderField("Rank", "rank_name", nf.rank_name, setNf),
                      self.renderField("Manning Agency", "manning_agency", nf.manning_agency, setNf),
                      self.renderField("Current Address", "current_address", nf.current_address, setNf, { colClass: "adm-field adm-col-span-3" })
                    );
                  })()
                ),
                React.createElement("div", { className: "adm-modal-foot" },
                  React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ showAddUserModal: false }); } }, "Cancel"),
                  React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" }, st.saving ? "Creating..." : "Create User Account")
                )
              )
            )
          )
        : null,

      /* ====== MODAL: ATTACH / EDIT DOCUMENT FOR USER ====== */
      st.showUserDocModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ showUserDocModal: false, userDocEditingId: null }); } },
            React.createElement("div", { className: "adm-modal-dialog" },
              React.createElement("form", { onSubmit: self.handleAttachDocumentSubmit },
                React.createElement("div", { className: "adm-modal-head" },
                  React.createElement("h4", null, st.userDocEditingId ? "Edit Uploaded Document" : "Attach Document"),
                  React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ showUserDocModal: false, userDocEditingId: null }); } }, "\u00d7")
                ),
                React.createElement("div", { className: "adm-modal-body" },
                  st.section === "documents" && !st.userDocEditingId && st.users.length > 0
                    ? React.createElement("div", { className: "adm-field" },
                        React.createElement("label", { className: "adm-label" }, "Target User"),
                        React.createElement("select", {
                          value: st.userDocTargetId,
                          className: "adm-input",
                          onChange: function (ev) {
                            var found = st.users.filter(function (x) { return x.id === ev.target.value; })[0];
                            self.setState({ userDocTargetId: ev.target.value, userDocTargetName: found ? fullNameOf(found) : "" });
                          }
                        }, st.users.map(function (u) {
                          return React.createElement("option", { key: u.id, value: u.id }, fullNameOf(u) + " (" + u.email + ")");
                        }))
                      )
                    : React.createElement("div", { className: "adm-target-note" }, "Uploading under user: ", React.createElement("strong", null, st.userDocTargetName)),
                  React.createElement("div", { className: "adm-field" },
                    React.createElement("label", { className: "adm-label" }, "Label"),
                    React.createElement("input", {
                      type: "text",
                      className: "adm-input",
                      value: st.userDocForm.label,
                      onChange: function (ev) { self.setState({ userDocForm: Object.assign({}, st.userDocForm, { label: ev.target.value }) }); },
                      placeholder: "e.g., Passport, COC Certificate, SIRB Copy"
                    })
                  ),
                  React.createElement("div", { className: "adm-field" },
                    React.createElement("label", { className: "adm-label" }, "Description"),
                    React.createElement("textarea", {
                      rows: 3,
                      className: "adm-input adm-textarea",
                      value: st.userDocForm.description,
                      onChange: function (ev) { self.setState({ userDocForm: Object.assign({}, st.userDocForm, { description: ev.target.value }) }); }
                    })
                  ),
                  React.createElement("div", { className: "adm-inline-file" },
                    React.createElement("label", { className: "adm-btn adm-btn-primary adm-btn-sm adm-file-lbl" },
                      ICONS.upload(14), React.createElement("span", null, "Select File"),
                      React.createElement("input", {
                        type: "file",
                        style: { display: "none" },
                        onChange: function (ev) {
                          var f = ev.target.files && ev.target.files[0];
                          if (!f) return;
                          if (f.size > 8 * 1024 * 1024) {
                            self.notify("error", "Please select a file under 8 MB.");
                            return;
                          }
                          var reader = new FileReader();
                          reader.onload = function (loadEv) {
                            self.setState({
                              userDocForm: Object.assign({}, st.userDocForm, {
                                file_name: f.name,
                                label: st.userDocForm.label || f.name,
                                file_data: (loadEv && loadEv.target && loadEv.target.result) || "",
                                file_type: f.type || ""
                              })
                            });
                          };
                          reader.readAsDataURL(f);
                        }
                      })
                    ),
                    React.createElement("span", { className: "adm-cell-muted" }, st.userDocForm.file_name || "No file selected")
                  )
                ),
                React.createElement("div", { className: "adm-modal-foot" },
                  React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ showUserDocModal: false, userDocEditingId: null }); } }, "Close"),
                  React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" }, st.saving ? "Saving..." : (st.userDocEditingId ? "Update Document" : "Save Document"))
                )
              )
            )
          )
        : null,

      /* ====== MODAL: ADD / EDIT VERIFIED CERTIFICATE ====== */
      st.showCertModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ showCertModal: false }); } },
            React.createElement("div", { className: "adm-modal-dialog adm-modal-lg" },
              React.createElement("form", { onSubmit: self.handleSaveCertificate },
                React.createElement("div", { className: "adm-modal-head" },
                  React.createElement("h4", null, st.certEditingId ? "Edit Verified Certificate" : "Add Verified Certificate"),
                  React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ showCertModal: false }); } }, "\u00d7")
                ),
                React.createElement("div", { className: "adm-modal-body" },
                  (function () {
                    var cf = st.certForm;
                    var setCf = function (ev) {
                      var c = Object.assign({}, cf);
                      c[ev.target.name] = ev.target.value;
                      self.setState({ certForm: c });
                    };
                    return React.createElement("div", { className: "adm-grid-3" },
                      self.renderField("Serial Number", "serial_number", cf.serial_number, setCf, { required: true }),
                      self.renderField("Certificate Number", "certificate_no", cf.certificate_no, setCf),
                      self.renderField("Full Name (Holder)", "full_name", cf.full_name, setCf, { required: true }),
                      self.renderField("Certificate Type", "certificate_type", cf.certificate_type, setCf),
                      self.renderField("Title of Certificate", "title_of_certificate", cf.title_of_certificate, setCf, { colClass: "adm-field adm-col-span-2" }),
                      self.renderMultiEntryEditor(
                        "Functions",
                        Array.isArray(cf.functions) ? cf.functions : parseAdminListEntries(cf.function_name || cf.function, [""]),
                        function (nextFns) {
                          var c = Object.assign({}, cf, {
                            functions: nextFns,
                            function_name: nextFns.filter(Boolean).join("\n")
                          });
                          self.setState({ certForm: c });
                        },
                        "Add Another Function",
                        "e.g. Authorized to perform designated duties.",
                        "adm-field adm-col-span-3"
                      ),
                      self.renderField("Level of Responsibility", "level_of_responsibility", cf.level_of_responsibility, setCf),
                      self.renderField("Regulation No.", "regulation_no", cf.regulation_no, setCf),
                      self.renderField("Status", "status", cf.status, setCf, { options: ["VALID", "ON HOLD", "EXPIRED", "REVOKED"] }),
                      self.renderField("Issue Date", "issue_date", cf.issue_date, setCf, { placeholder: "e.g. June 19, 2024" }),
                      self.renderField("Expiry Date", "expiry_date", cf.expiry_date, setCf, { placeholder: "e.g. June 19, 2029" }),
                      self.renderField("Date of Birth", "birth_date", cf.birth_date, setCf, { placeholder: "e.g. August 15, 1994" }),
                      self.renderField("Revalidation Date", "revalidation_date", cf.revalidation_date, setCf),
                      self.renderMultiEntryEditor(
                        "Capacities",
                        Array.isArray(cf.capacities) ? cf.capacities : parseAdminListEntries(cf.capacity, [""]),
                        function (nextCaps) {
                          var c = Object.assign({}, cf, {
                            capacities: nextCaps,
                            capacity: nextCaps.filter(Boolean).join("\n")
                          });
                          self.setState({ certForm: c });
                        },
                        "Add Another Capacity",
                        "e.g. Authorized to supervise institutional operations.",
                        "adm-field adm-col-span-3"
                      ),
                      self.renderMultiEntryEditor(
                        "Limitations",
                        Array.isArray(cf.limitations) ? cf.limitations : parseAdminListEntries(cf.limitations, ["NONE"]),
                        function (nextLims) {
                          var c = Object.assign({}, cf, { limitations: nextLims });
                          self.setState({ certForm: c });
                        },
                        "Add Another Limitation",
                        "e.g. NONE",
                        "adm-field adm-col-span-3"
                      ),
                      self.renderField("Remarks", "remarks", cf.remarks, setCf, { colClass: "adm-field adm-col-span-3" }),
                      React.createElement("div", { className: "adm-field adm-col-span-3" },
                        React.createElement("label", { className: "adm-label" }, "Officer Portrait (URL or Upload Image)"),
                        React.createElement("div", { className: "adm-inline-file" },
                          cf.photo ? React.createElement("img", { src: cf.photo, alt: "Officer", className: "adm-avatar-sm", referrerPolicy: "no-referrer" }) : null,
                          React.createElement("input", { type: "text", name: "photo", value: cf.photo, onChange: setCf, className: "adm-input" }),
                          React.createElement("label", { className: "adm-btn adm-btn-ghost adm-btn-sm adm-file-lbl" },
                            ICONS.upload(13), React.createElement("span", null, "Upload"),
                            React.createElement("input", { type: "file", accept: "image/*", style: { display: "none" }, onChange: self.handleUploadCertPhoto })
                          )
                        )
                      ),
                      (function () {
                        var cfSerial = String(cf.serial_number || "").trim();
                        if (!cfSerial) return null;
                        var cfQrUrl = buildSiteQrUrl(cfSerial);
                        var cachedCf = st.qrPreviewCache[cfSerial];
                        return React.createElement("div", { className: "adm-qr-form-strip adm-col-span-3" },
                          cachedCf && cachedCf.dataUrl
                            ? React.createElement("img", { src: cachedCf.dataUrl, alt: "QR " + cfSerial, className: "adm-qr-thumb" })
                            : null,
                          React.createElement("div", { className: "adm-qr-form-info" },
                            React.createElement("div", { className: "adm-cell-strong" }, "Site Verification QR Code & Printable Certificate"),
                            React.createElement("div", { className: "adm-mono adm-cell-muted adm-qr-url-preview" }, cfQrUrl)
                          ),
                          React.createElement("div", { className: "adm-qr-strip-actions" },
                            React.createElement("button", {
                              type: "button",
                              className: "adm-btn adm-btn-sm adm-btn-ghost",
                              onClick: function () {
                                self.openCertImageFromVerifiedCert(cf);
                              }
                            }, ICONS.certdoc(14), React.createElement("span", null, "View Certificate Image")),
                            React.createElement("button", {
                              type: "button",
                              className: "adm-btn adm-btn-sm adm-btn-ghost",
                              onClick: function () {
                                self.openQrModal({
                                  serialNumber: cfSerial,
                                  certificateNo: cf.certificate_no,
                                  holderName: cf.full_name,
                                  status: cf.status || "VALID",
                                  subtitle: cf.capacity || cf.title_of_certificate,
                                  qrUrl: cfQrUrl,
                                  dataUrl: (cachedCf && cachedCf.dataUrl) || ""
                                });
                              }
                            }, ICONS.qr(14), React.createElement("span", null, "View QR"))
                          )
                        );
                      })()
                    );
                  })()
                ),
                React.createElement("div", { className: "adm-modal-foot" },
                  React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ showCertModal: false }); } }, "Cancel"),
                  React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" }, st.saving ? "Saving..." : (st.certEditingId ? "Update Certificate" : "Add Certificate"))
                )
              )
            )
          )
        : null,

      /* ====== MODAL: DOCUMENT PREVIEW ====== */
      st.previewDoc
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ previewDoc: null }); } },
            React.createElement("div", { className: "adm-modal-dialog" },
              React.createElement("div", { className: "adm-modal-head" },
                React.createElement("h4", null, st.previewDoc.label || "Document Preview"),
                React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ previewDoc: null }); } }, "\u00d7")
              ),
              React.createElement("div", { className: "adm-modal-body" },
                React.createElement("p", { className: "adm-cell-muted" }, "File: ", st.previewDoc.file_name || "No attachment", " · ", st.previewDoc.description || "No remarks"),
                st.previewDoc.file_data
                  ? (st.previewDoc.file_data.indexOf("data:image/") === 0
                      ? React.createElement("img", { src: st.previewDoc.file_data, alt: st.previewDoc.label, className: "adm-preview-img" })
                      : React.createElement("div", { className: "adm-preview-box" },
                          React.createElement("p", null, "Binary file ready for download (" + (st.previewDoc.file_type || "document") + ")."),
                          React.createElement("a", { href: st.previewDoc.file_data, download: st.previewDoc.file_name || "document", className: "adm-btn adm-btn-primary adm-btn-sm" },
                            ICONS.download(14), React.createElement("span", null, "Download File")
                          )
                        ))
                  : React.createElement("div", { className: "adm-preview-box" }, "Metadata-only record (no file payload attached).")
              ),
              React.createElement("div", { className: "adm-modal-foot" },
                st.previewDoc.file_data
                  ? React.createElement("a", { href: st.previewDoc.file_data, download: st.previewDoc.file_name || "document", className: "adm-btn adm-btn-primary adm-btn-sm" }, ICONS.download(14), React.createElement("span", null, "Download"))
                  : null,
                React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ previewDoc: null }); } }, "Close")
              )
            )
          )
        : null,

      /* ====== MODAL: ADD / EDIT EXAM SCHEDULE ====== */
      st.showExamModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ showExamModal: false }); } },
            React.createElement("div", { className: "adm-modal-dialog" },
              React.createElement("form", { onSubmit: self.handleSaveExamSchedule },
                React.createElement("div", { className: "adm-modal-head" },
                  React.createElement("h4", null, st.examEditingId ? "Edit Examination Schedule" : "Add Examination Schedule"),
                  React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ showExamModal: false }); } }, "\u00d7")
                ),
                React.createElement("div", { className: "adm-modal-body" },
                  (function () {
                    var ef = st.examForm;
                    var setEf = function (ev) {
                      var c = Object.assign({}, ef);
                      c[ev.target.name] = ev.target.value;
                      self.setState({ examForm: c });
                    };
                    return React.createElement("div", { className: "adm-grid-2" },
                      self.renderField("Schedule Date", "schedule_date", ef.schedule_date, setEf, { type: "date", required: true }),
                      self.renderField("Venue", "venue", ef.venue, setEf, { options: ["MANILA", "CEBU", "ILOILO", "DAVAO"] }),
                      self.renderField("Time Period", "period_time", ef.period_time, setEf, { placeholder: "e.g., 8 - 12 AM", required: true }),
                      self.renderField("Department / Program", "department", ef.department, setEf, { options: ["DECK", "ENGINE", "GMDSS", "RATING"] }),
                      self.renderField("Available Slots", "available", String(ef.available), setEf, { type: "number" }),
                      self.renderField("Category", "category", ef.category, setEf, { options: ["REGULAR", "SPECIAL", "RETAKE"] }),
                      self.renderField("+More Badge Count", "more_count", String(ef.more_count), setEf, { type: "number", colClass: "adm-field adm-col-span-2" })
                    );
                  })()
                ),
                React.createElement("div", { className: "adm-modal-foot" },
                  React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ showExamModal: false }); } }, "Cancel"),
                  React.createElement("button", { type: "submit", disabled: st.saving, className: "adm-btn adm-btn-primary" }, st.saving ? "Saving..." : (st.examEditingId ? "Update Schedule" : "Add Schedule"))
                )
              )
            )
          )
        : null,

      /* ====== MODAL: DELETE CONFIRMATION ====== */
      st.confirmModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ confirmModal: null }); } },
            React.createElement("div", { className: "adm-modal-dialog adm-modal-sm" },
              React.createElement("div", { className: "adm-modal-head" },
                React.createElement("h4", null, st.confirmModal.title),
                React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ confirmModal: null }); } }, "\u00d7")
              ),
              React.createElement("div", { className: "adm-modal-body" },
                React.createElement("p", { className: "adm-confirm-text" }, st.confirmModal.body)
              ),
              React.createElement("div", { className: "adm-modal-foot" },
                React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ confirmModal: null }); } }, "Cancel"),
                React.createElement("button", { type: "button", className: "adm-btn adm-btn-danger", onClick: self.executeConfirmAction }, "Confirm Delete")
              )
            )
          )
        : null,

      /* ====== MODAL: CERTIFICATE QR CODE ====== */
      st.qrModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ qrModal: null }); } },
            React.createElement("div", { className: "adm-modal-dialog adm-modal-sm adm-qr-modal-box" },
              React.createElement("div", { className: "adm-modal-head" },
                React.createElement("h4", null, "Certificate QR Code"),
                React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ qrModal: null }); } }, "\u00d7")
              ),
              React.createElement("div", { className: "adm-modal-body" },
                React.createElement("div", { className: "adm-qr-meta" },
                  React.createElement("div", { className: "adm-cell-strong" }, st.qrModal.holderName || "Seafarer Certificate"),
                  st.qrModal.subtitle ? React.createElement("div", { className: "adm-cell-muted" }, st.qrModal.subtitle) : null,
                  React.createElement("div", { className: "adm-qr-badges" },
                    React.createElement("span", { className: "adm-mono" }, "Serial: " + st.qrModal.serialNumber),
                    st.qrModal.certificateNo ? React.createElement("span", { className: "adm-mono" }, "Cert No: " + st.qrModal.certificateNo) : null,
                    React.createElement("span", { className: statusClass(st.qrModal.status) }, st.qrModal.status || "VALID")
                  )
                ),
                React.createElement("div", { className: "adm-qr-stage" },
                  st.qrModal.dataUrl
                    ? React.createElement("img", { src: st.qrModal.dataUrl, alt: "QR Code for " + st.qrModal.serialNumber, className: "adm-qr-img" })
                    : React.createElement("div", { className: "adm-loading" }, st.qrModal.loading ? "Generating QR code..." : "QR code preview unavailable.")
                ),
                React.createElement("div", { className: "adm-field" },
                  React.createElement("label", { className: "adm-label" }, "Encoded Site Verification URL"),
                  React.createElement("div", { className: "adm-qr-url-row" },
                    React.createElement("input", {
                      type: "text",
                      readOnly: true,
                      value: st.qrModal.qrUrl || "",
                      className: "adm-input adm-mono",
                      onFocus: function (ev) { ev.target.select(); }
                    }),
                    React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-sm adm-btn-ghost",
                      onClick: function () { self.copyQrUrl(st.qrModal.qrUrl); }
                    }, st.qrModal.copied ? "Copied!" : "Copy URL")
                  )
                )
              ),
              React.createElement("div", { className: "adm-modal-foot" },
                st.qrModal.dataUrl
                  ? React.createElement("a", {
                      href: st.qrModal.dataUrl,
                      download: "MARINA-QR-" + st.qrModal.serialNumber + ".png",
                      className: "adm-btn adm-btn-primary"
                    }, ICONS.download(14), React.createElement("span", null, "Download QR (PNG)"))
                  : null,
                React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ qrModal: null }); } }, "Close")
              )
            )
          )
        : null,

      /* ====== MODAL: PRINTABLE CERTIFICATE IMAGE (ADMIN ONLY) ====== */
      st.certImageModal
        ? React.createElement("div", { className: "adm-modal-backdrop", onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ certImageModal: null }); } },
            React.createElement("div", { className: "adm-modal-dialog adm-cert-modal-box" },
              React.createElement("div", { className: "adm-modal-head" },
                React.createElement("h4", null, "Printable MARINA Certificate Image"),
                React.createElement("button", { type: "button", className: "adm-modal-x", onClick: function () { self.setState({ certImageModal: null }); } }, "\u00d7")
              ),
              React.createElement("div", { className: "adm-modal-body" },
                React.createElement("div", { className: "adm-cert-toolbar" },
                  React.createElement("div", { className: "adm-cert-meta-block" },
                    React.createElement("div", { className: "adm-cell-strong" }, st.certImageModal.fullName),
                    React.createElement("div", { className: "adm-qr-badges" },
                      React.createElement("span", { className: "adm-mono" }, "SN: " + st.certImageModal.serialNumber),
                      React.createElement("span", { className: "adm-mono" }, "Cert No: " + st.certImageModal.certificateNo),
                      React.createElement("span", { className: statusClass(st.certImageModal.status) }, st.certImageModal.status || "VALID")
                    )
                  ),
                  React.createElement("form", {
                    className: "adm-cert-dob-form",
                    onSubmit: function (ev) {
                      ev.preventDefault();
                      var nextDob = String(st.certImageModal.dobDraft || "").trim() || "--";
                      var nextFn = String(st.certImageModal.fnDraft || "").trim().replace(/\s*;\s*/g, "\n");
                      var nextCap = String(st.certImageModal.capDraft || "").trim();
                      self.generateAndShowCertImage(Object.assign({}, st.certImageModal, {
                        birthDate: nextDob,
                        functionText: nextFn || st.certImageModal.functionText,
                        capacityText: nextCap || st.certImageModal.capacityText
                      }));
                    }
                  },
                    React.createElement("input", {
                      type: "text",
                      className: "adm-input adm-cert-edit-input",
                      title: "Function",
                      placeholder: "Function (e.g. Radio Communications)",
                      value: st.certImageModal.fnDraft || "",
                      onChange: function (ev) {
                        var v = ev.target.value;
                        self.setState({ certImageModal: Object.assign({}, st.certImageModal, { fnDraft: v }) });
                      }
                    }),
                    React.createElement("input", {
                      type: "text",
                      className: "adm-input adm-cert-edit-input",
                      title: "Capacity",
                      placeholder: "Capacity (e.g. GMDSS Radio Operator)",
                      value: st.certImageModal.capDraft || "",
                      onChange: function (ev) {
                        var v = ev.target.value;
                        self.setState({ certImageModal: Object.assign({}, st.certImageModal, { capDraft: v }) });
                      }
                    }),
                    React.createElement("input", {
                      type: "text",
                      className: "adm-input adm-cert-dob-input",
                      title: "Date of Birth",
                      placeholder: "DOB (e.g. Feb 18, 1983)",
                      value: st.certImageModal.dobDraft || "",
                      onChange: function (ev) {
                        var v = ev.target.value;
                        self.setState({ certImageModal: Object.assign({}, st.certImageModal, { dobDraft: v }) });
                      }
                    }),
                    React.createElement("button", { type: "submit", className: "adm-btn adm-btn-sm adm-btn-ghost" }, ICONS.refresh(13), React.createElement("span", null, "Apply")),
                    React.createElement("label", { className: "adm-btn adm-btn-sm adm-btn-ghost", style: { cursor: "pointer", marginBottom: 0 } },
                      ICONS.upload(13),
                      React.createElement("span", null, "Passport"),
                      React.createElement("input", {
                        type: "file",
                        accept: "image/*",
                        style: { display: "none" },
                        onChange: self.handleUploadCertModalPhoto
                      })
                    )
                  )
                ),
                React.createElement("div", { className: "adm-cert-stage" },
                  st.certImageModal.loading
                    ? React.createElement("div", { className: "adm-loading" }, "Rendering MARINA STCW certificate image...")
                    : renderCertificateVectorReactSvg(React, st.certImageModal)
                )
              ),
              React.createElement("div", { className: "adm-modal-foot" },
                !st.certImageModal.loading
                  ? React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-ghost",
                      onClick: function () {
                        self.printCertVector(st.certImageModal);
                      }
                    }, ICONS.printer(14), React.createElement("span", null, "Print Certificate"))
                  : null,
                !st.certImageModal.loading
                  ? React.createElement("button", {
                      type: "button",
                      className: "adm-btn adm-btn-primary",
                      onClick: function () {
                        self.downloadCertPng(st.certImageModal);
                      }
                    }, ICONS.download(14), React.createElement("span", null, "Download Certificate (PNG)"))
                  : null,
                React.createElement("button", { type: "button", className: "adm-btn adm-btn-ghost", onClick: function () { self.setState({ certImageModal: null }); } }, "Close")
              )
            )
          )
        : null
    );
  };

  Object.defineProperty(window, "MarinaAdminConsole", {
    configurable: true,
    enumerable: true,
    get: function () {
      if (!window.__MARINA_REACT__ || !window.__MARINA_REACT__.Component) return null;
      ensureReactBase();
      return AdminConsole;
    }
  });
})();
