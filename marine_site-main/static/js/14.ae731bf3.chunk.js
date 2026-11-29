(window.webpackJsonp = window.webpackJsonp || []).push([[14], {
  615: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    window.__MARINA_REACT__ = React;
    var connect = n(60).b;
    var Redirect = n(174).a;
    var withRouter = n(176).a;
    var history = n(62).a;
    var AUTH = n(9);
    var helpers = n(1);
    var LOGO = "/static/media/marina-logo.png";

    function formatDisplayDate(val) {
      if (!val) return "";
      var s = String(val).trim();
      var isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
      if (isoMatch) {
        return isoMatch[2] + "/" + isoMatch[3] + "/" + isoMatch[1];
      }
      return s;
    }

    function resolveSectionFromPath(pathname) {
      var p = String(pathname || "/main");
      if (p.indexOf("/main/admin") === 0) return { topTab: "admin", subTab: "admin" };
      if (p.indexOf("/main/slot-locator") === 0) return { topTab: "slot-locator", subTab: "profile" };
      if (p.indexOf("/main/exam-schedules") === 0) return { topTab: "exam-schedules", subTab: "profile" };
      if (p.indexOf("/main/contact-us") === 0) return { topTab: "contact-us", subTab: "profile" };
      if (p.indexOf("/main/select-transactions") === 0) return { topTab: "profile", subTab: "select-transactions" };
      if (p.indexOf("/main/change-password") === 0) return { topTab: "profile", subTab: "change-password" };
      if (p.indexOf("/main/profile/edit") === 0) return { topTab: "profile", subTab: "edit" };
      if (p.indexOf("/main/medical-records") === 0) return { topTab: "profile", subTab: "medical" };
      if (p.indexOf("/main/vaccination-record") === 0) return { topTab: "profile", subTab: "vaccination" };
      if (p.indexOf("/main/service-records") === 0) return { topTab: "profile", subTab: "service" };
      if (p.indexOf("/main/documents") === 0) return { topTab: "profile", subTab: "documents" };
      if (p.indexOf("/main/certificates") === 0) return { topTab: "profile", subTab: "certificates" };
      if (p.indexOf("/main/training") === 0) return { topTab: "profile", subTab: "training" };
      if (p.indexOf("/main/assessment") === 0) return { topTab: "profile", subTab: "assessment" };
      if (p.indexOf("/main/application") === 0 || p.indexOf("/main/appointment") === 0) return { topTab: "profile", subTab: "application" };
      return { topTab: "profile", subTab: "profile" };
    }

    var SUFFIX_OPTIONS = ["JR.", "SR.", "II", "III", "IV", "V"];
    var CIVIL_STATUS_OPTIONS = ["SINGLE", "MARRIED", "WIDOWED", "SEPARATED"];
    var GENDER_OPTIONS = ["MALE", "FEMALE"];
    var CITIZENSHIP_OPTIONS = ["FILIPINO", "FOREIGNER", "AMERICAN", "BRITISH", "CHINESE", "INDIAN", "INDONESIAN", "JAPANESE", "KOREAN", "NIGERIAN", "OTHERS"];
    var DEPARTMENT_OPTIONS = ["DECK", "ENGINE", "CATERING", "RADIO", "OTHERS"];
    var RANK_OPTIONS = [
      "MASTER MARINER",
      "CHIEF MATE",
      "SECOND MATE",
      "THIRD MATE",
      "3RD MATE",
      "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
      "ABLE SEAFARER DECK",
      "ORDINARY SEAMAN",
      "BOSUN",
      "CHIEF ENGINEER",
      "SECOND ENGINEER",
      "THIRD ENGINEER",
      "FOURTH ENGINEER",
      "OFFICER IN CHARGE OF AN ENGINEERING WATCH",
      "ELECTRO-TECHNICAL OFFICER",
      "ABLE SEAFARER ENGINE",
      "OILER",
      "WIPER",
      "CHIEF COOK",
      "STEWARD",
      "MESSMAN",
      "DECK CADET",
      "ENGINE CADET",
      "OTHERS"
    ];
    var VESSEL_TYPE_OPTIONS = [
      "BULK CARRIER",
      "CONTAINER SHIP",
      "OIL TANKER",
      "CHEMICAL TANKER",
      "LNG / LPG CARRIER",
      "GENERAL CARGO",
      "LANDING CRAFT TRANSPORT",
      "PASSENGER SHIP / RO-RO",
      "TUGBOAT",
      "OFFSHORE SUPPLY VESSEL",
      "FISHING VESSEL",
      "YACHT",
      "OTHERS"
    ];
    var HAIR_OPTIONS = ["BLACK", "BROWN", "BLONDE", "GRAY", "WHITE", "BALD", "OTHERS"];
    var EYES_OPTIONS = ["BLACK", "BROWN", "BLUE", "GREEN", "HAZEL", "GRAY"];
    var EDU_OPTIONS = ["ELEMENTARY", "HIGHSCHOOL", "COLLEGE", "MASTERAL", "DOCTORAL"];
    var PH_REGIONS = [
      "NCR (NATIONAL CAPITAL REGION)",
      "REGION I (ILOCOS REGION)",
      "REGION II (CAGAYAN VALLEY)",
      "REGION III (CENTRAL LUZON)",
      "REGION IV-A (CALABARZON)",
      "REGION IV-B (MIMAROPA)",
      "REGION V (BICOL REGION)",
      "REGION VI (WESTERN VISAYAS)",
      "REGION VII (CENTRAL VISAYAS)",
      "REGION VIII (EASTERN VISAYAS)",
      "REGION IX (ZAMBOANGA PENINSULA)",
      "REGION X (NORTHERN MINDANAO)",
      "REGION XI (DAVAO REGION)",
      "REGION XII (SOCCSKSARGEN)",
      "REGION XIII (CARAGA)",
      "CAR (CORDILLERA ADMINISTRATIVE REGION)",
      "BARMM",
      "FOREIGN / OUTSIDE PHILIPPINES"
    ];
    var PH_PROVINCES_BY_REGION = {
      "NCR (NATIONAL CAPITAL REGION)": ["METRO MANILA"],
      "REGION I (ILOCOS REGION)": ["ILOCOS NORTE", "ILOCOS SUR", "LA UNION", "PANGASINAN"],
      "REGION III (CENTRAL LUZON)": ["BATAAN", "BULACAN", "NUEVA ECIJA", "PAMPANGA", "TARLAC", "ZAMBALES"],
      "REGION IV-A (CALABARZON)": ["BATANGAS", "CAVITE", "LAGUNA", "QUEZON", "RIZAL"],
      "REGION VI (WESTERN VISAYAS)": ["AKLAN", "ANTIQUE", "CAPIZ", "GUIMARAS", "ILOILO", "NEGROS OCCIDENTAL"],
      "REGION VII (CENTRAL VISAYAS)": ["BOHOL", "CEBU", "NEGROS ORIENTAL", "SIQUIJOR"],
      "REGION XI (DAVAO REGION)": ["DAVAO DE ORO", "DAVAO DEL NORTE", "DAVAO DEL SUR", "DAVAO OCCIDENTAL", "DAVAO ORIENTAL"],
      "FOREIGN / OUTSIDE PHILIPPINES": ["FOREIGN / OUTSIDE PHILIPPINES"]
    };
    var ALL_PROVINCES = [
      "METRO MANILA", "ILOCOS NORTE", "ILOCOS SUR", "LA UNION", "PANGASINAN",
      "BULACAN", "PAMPANGA", "BATAAN", "CAVITE", "LAGUNA", "BATANGAS", "RIZAL", "QUEZON",
      "ILOILO", "CEBU", "BOHOL", "LEYTE", "ZAMBOANGA DEL SUR", "MISAMIS ORIENTAL", "DAVAO DEL SUR"
    ];
    var PH_CITIES_BY_PROVINCE = {
      "METRO MANILA": ["MANILA", "QUEZON CITY", "MAKATI", "PASAY", "PASIG", "TAGUIG", "PARANAQUE", "CALOOCAN", "LAS PINAS", "MANDALUYONG"],
      "ILOCOS NORTE": ["LAOAG CITY", "BATAC CITY", "MARCOS", "PAGUDPUD", "SAN NICOLAS"],
      "CEBU": ["CEBU CITY", "MANDAUE CITY", "LAPU-LAPU CITY", "TALISAY CITY", "TOLEDO CITY"],
      "ILOILO": ["ILOILO CITY", "OTON", "PAVIA", "SANTA BARBARA", "PASSI CITY"],
      "DAVAO DEL SUR": ["DAVAO CITY", "DIGOS CITY", "SANTA CRUZ", "BANSALAN"]
    };

    function toIsoDateString(val) {
      if (!val) return "";
      var s = String(val).trim();
      var mdy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
      if (mdy) {
        return mdy[3] + "-" + mdy[1].padStart(2, "0") + "-" + mdy[2].padStart(2, "0");
      }
      return s;
    }

    function buildEditForm(src) {
      var u = src || {};
      return {
        first_name: u.first_name || "",
        middle_name: u.middle_name || "",
        last_name: u.last_name || "",
        suffix: u.suffix || "",
        gender: u.gender || "",
        birth_date: formatDisplayDate(u.birth_date),
        civil_status: u.civil_status || "",
        citizenship: u.citizenship || "",
        passport_no: u.passport_no || "",
        rank_name: u.rank_name || "",
        department: u.department || "",
        manning_agency: u.manning_agency || "",
        current_rank_onboard_name: u.current_rank_onboard_name || "",
        rank_coc_name: u.rank_coc_name || "",
        current_type_vessel_name: u.current_type_vessel_name || "",
        height: u.height || "",
        weight: u.weight || "",
        hair: u.hair || "",
        eyes: u.eyes || "",
        distinguishing_mark: u.distinguishing_mark || "NONE",
        place_of_birth: u.place_of_birth || "",
        region_name: u.region_name || "",
        province_name: u.province_name || "",
        municipality_name: u.municipality_name || "",
        barangay_name: u.barangay_name || "",
        street: u.street || "",
        zip_code: u.zip_code || "",
        current_address: u.current_address || "",
        permanent_address: u.permanent_address || "",
        contact_number: u.contact_number || "",
        email: u.email || "",
        sirb_no: u.sirb_no || "",
        highest_educational_attainment: u.highest_educational_attainment || "COLLEGE",
        school_name: u.school_name || "",
        school_program: u.school_program || "",
        year_graduated: u.year_graduated || "",
        so_number: u.so_number || "",
        emergency_contact_name: u.emergency_contact_name || "",
        emergency_contact_number: u.emergency_contact_number || "",
        emergency_contact_address: u.emergency_contact_address || "",
        nbi_clearance_id: u.nbi_clearance_id || "",
        nbi_clearance_date_issued: formatDisplayDate(u.nbi_clearance_date_issued)
      };
    }

    var DEFAULT_EXAM_SCHEDULES_SEED = [
      { schedule_date: "2026-11-03", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "ILOILO", more_count: 7 },
      { schedule_date: "2026-11-04", period_time: "8 - 10 AM", available: 0, category: "REGULAR", department: "GMDSS", venue: "ILOILO", more_count: 9 },
      { schedule_date: "2026-11-05", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "ILOILO", more_count: 7 },
      { schedule_date: "2026-11-06", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "DECK", venue: "ILOILO", more_count: 3 },
      { schedule_date: "2026-11-09", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "DECK", venue: "MANILA", more_count: 3 },
      { schedule_date: "2026-11-10", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "MANILA", more_count: 3 },
      { schedule_date: "2026-11-11", period_time: "8 - 10 AM", available: 0, category: "REGULAR", department: "GMDSS", venue: "MANILA", more_count: 4 },
      { schedule_date: "2026-11-12", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "MANILA", more_count: 3 },
      { schedule_date: "2026-11-16", period_time: "8 - 12 AM", available: 1, category: "REGULAR", department: "DECK", venue: "DAVAO", more_count: 7 },
      { schedule_date: "2026-11-17", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "DAVAO", more_count: 3 },
      { schedule_date: "2026-11-18", period_time: "8 - 10 AM", available: 0, category: "REGULAR", department: "GMDSS", venue: "DAVAO", more_count: 4 },
      { schedule_date: "2026-11-19", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "DAVAO", more_count: 7 },
      { schedule_date: "2026-11-20", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "DECK", venue: "DAVAO", more_count: 7 },
      { schedule_date: "2026-11-23", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "DECK", venue: "CEBU", more_count: 6 },
      { schedule_date: "2026-11-24", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "CEBU", more_count: 6 },
      { schedule_date: "2026-11-25", period_time: "8 - 10 AM", available: 0, category: "REGULAR", department: "GMDSS", venue: "CEBU", more_count: 7 },
      { schedule_date: "2026-11-26", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "ENGINE", venue: "CEBU", more_count: 6 },
      { schedule_date: "2026-11-27", period_time: "8 - 12 AM", available: 0, category: "REGULAR", department: "DECK", venue: "CEBU", more_count: 6 },
      { schedule_date: "2026-12-01", period_time: "8 - 12 AM", available: 42, category: "REGULAR", department: "ENGINE", venue: "MANILA", more_count: 7 },
      { schedule_date: "2026-12-02", period_time: "8 - 10 AM", available: 46, category: "REGULAR", department: "GMDSS", venue: "MANILA", more_count: 9 },
      { schedule_date: "2026-12-03", period_time: "8 - 12 AM", available: 22, category: "REGULAR", department: "ENGINE", venue: "DAVAO", more_count: 7 },
      { schedule_date: "2026-12-04", period_time: "8 - 12 AM", available: 58, category: "REGULAR", department: "DECK", venue: "MANILA", more_count: 7 }
    ];
    var VACCINE_BRAND_OPTIONS = [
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
    var VACCINE_DOSE_OPTIONS = [
      "Fully vaccinated",
      "1st Dose",
      "2nd Dose",
      "Booster",
      "Not vaccinated"
    ];
    function normalizeVacForm(src) {
      var r = src || {};
      var rawVac = r.is_vaccinated;
      var isYes = rawVac === true || /^yes|true|1$/i.test(String(rawVac || "").trim());
      var rawDose = String(r.dose || "").trim();
      if (/^fully/i.test(rawDose)) rawDose = "Fully vaccinated";
      else if (/first/i.test(rawDose)) rawDose = "1st Dose";
      else if (/booster/i.test(rawDose)) rawDose = "Booster";
      else if (!rawDose) rawDose = "Fully vaccinated";
      return {
        is_vaccinated: isYes ? "Yes" : "No",
        vaccine: r.vaccine !== undefined ? String(r.vaccine || "").trim() : (r.vaccine_type !== undefined ? String(r.vaccine_type || "").trim() : "Oxford - AstraZeneca"),
        dose: rawDose,
        first_dose_date: formatDisplayDate(r.first_dose_date || ""),
        second_dose_date: formatDisplayDate(r.second_dose_date || "")
      };
    }
    function buildCalendarMatrix(year, monthIndex) {
      var firstDay = new Date(year, monthIndex, 1);
      var lastDay = new Date(year, monthIndex + 1, 0);
      var startOffset = firstDay.getDay();
      var totalCells = startOffset + lastDay.getDate();
      var weekCount = totalCells > 35 ? 6 : 5;
      var startDate = new Date(year, monthIndex, 1 - startOffset);
      var weeks = [];
      for (var w = 0; w < weekCount; w++) {
        var row = [];
        for (var d = 0; d < 7; d++) {
          var cellDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + w * 7 + d);
          row.push(cellDate);
        }
        weeks.push(row);
      }
      return weeks;
    }

    function toIsoDate(d) {
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    }

    function renderCameraSvg() {
      return React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "#ffffff" },
        React.createElement("path", { d: "M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3-1.35-3-3-3z" })
      );
    }

    function renderPencilSvg() {
      return React.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "#ffffff", style: { marginRight: "5px", verticalAlign: "-1px" } },
        React.createElement("path", { d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 000-1.42l-2.34-2.34a1.003 1.003 0 00-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" })
      );
    }

    function renderPlusListSvg() {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "#ffffff", style: { marginRight: "5px", verticalAlign: "-2px" } },
        React.createElement("path", { d: "M14 10H2v2h12v-2zm0-4H2v2h12V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 16h8v-2H2v2z" })
      );
    }

    function renderSearchSvg(color) {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: color || "#ffffff" },
        React.createElement("path", { d: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" })
      );
    }

    function renderRefreshSvg() {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "#495057" },
        React.createElement("path", { d: "M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" })
      );
    }

    function renderEmptyStateSvg() {
      return React.createElement("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "#8c98b0" },
        React.createElement("path", { d: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM13 9V3.5L18.5 9H13z" })
      );
    }

    function renderAvatarSvg() {
      return React.createElement("svg", { width: "76", height: "76", viewBox: "0 0 24 24", fill: "#9aa5b8" },
        React.createElement("path", { d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" })
      );
    }

    function renderCloudUploadSvg(size) {
      var dim = size || "13";
      return React.createElement("svg", { width: dim, height: dim, viewBox: "0 0 24 24", fill: "#ffffff", style: { marginRight: "5px", verticalAlign: "-2px" } },
        React.createElement("path", { d: "M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" })
      );
    }

    function renderCheckSvg() {
      return React.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "#ffffff", style: { marginRight: "4px", verticalAlign: "-1px" } },
        React.createElement("path", { d: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" })
      );
    }

    function renderArrowLeftSvg() {
      return React.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "#007bff", style: { marginRight: "4px", verticalAlign: "-1px" } },
        React.createElement("path", { d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" })
      );
    }

    function renderCalendarIconSvg() {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "#ffffff" },
        React.createElement("path", { d: "M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" })
      );
    }

    function renderCaretDownSvg() {
      return React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "#9aa5b8" },
        React.createElement("path", { d: "M7 10l5 5 5-5z" })
      );
    }

    function renderDocEyeSvg() {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "#ffffff" },
        React.createElement("path", { d: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" })
      );
    }

    function renderDocPencilSvg() {
      return React.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "#ffffff" },
        React.createElement("path", { d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 000-1.42l-2.34-2.34a1.003 1.003 0 00-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" })
      );
    }

    function renderDocTrashSvg() {
      return React.createElement("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "#ffffff" },
        React.createElement("path", { d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" })
      );
    }

    function renderDocFileSvg() {
      return React.createElement("svg", { width: "36", height: "36", viewBox: "0 0 24 24", fill: "#9aa5b8" },
        React.createElement("path", { d: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" })
      );
    }

    function renderMailSvg(color) {
      return React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: color || "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", style: { marginRight: "5px", verticalAlign: "-2px" } },
        React.createElement("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
        React.createElement("path", { d: "M22 6l-10 7L2 6" })
      );
    }

    var SELECT_TX_EXAM_CHECKS = [
      "THEORETICAL EXAM",
      "PRACTICAL ASSESSMENT",
      "RESIT WITH PAYMENT",
      "RESIT W/O PAYMENT",
      "RESCHEDULE WITH PAYMENT",
      "RESCHEDULE W/O PAYMENT"
    ];
    var SELECT_TX_EXAM_DOC_TYPES = [
      "MASTER MARINER",
      "CHIEF MATE",
      "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
      "CHIEF ENGINEER OFFICER",
      "SECOND ENGINEER OFFICER",
      "OFFICER IN CHARGE OF AN ENGINEERING WATCH",
      "ELECTRO-TECHNICAL OFFICER (ETO)",
      "GMDSS RADIO OPERATOR",
      "MAJOR PATRON",
      "MINOR PATRON",
      "BOAT CAPTAIN 1",
      "BOAT CAPTAIN 2",
      "BOAT CAPTAIN 3",
      "MARINE DIESEL MECHANIC 1",
      "MARINE DIESEL MECHANIC 2"
    ];
    var SELECT_TX_EXAM_RULES = {
      "MASTER MARINER": {
        qualifications: [
          "Approved seagoing service of at least 12 months as Chief Mate on ships of 3,000 GT or more",
          "Valid Certificate of Competency (COC) as Chief Mate",
          "Valid Medical Certificate (PEMC) from DOH/MARINA accredited clinic"
        ],
        requirements: [
          "MARINA MISMO Updated Profile & Photo",
          "Certificate of Sea Service / Company Sea Service Record",
          "Training Completion Certificates (Management Level Course)",
          "Valid NBI Clearance"
        ]
      },
      "CHIEF MATE": {
        qualifications: [
          "Approved seagoing service of at least 12 months as OIC-NW on ships of 500 GT or more",
          "Valid Certificate of Competency (COC) as OIC-NW",
          "Valid Medical Certificate (PEMC) from accredited clinic"
        ],
        requirements: [
          "MARINA MISMO Updated Profile & Photo",
          "Sea Service Record & SIRB",
          "Management Level Deck Course Completion",
          "Valid NBI Clearance"
        ]
      },
      "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH": {
        qualifications: [
          "Completed approved education & training (BS Marine Transportation)",
          "Approved seagoing service of not less than 12 months as Deck Cadet / Apprentice Mate",
          "Valid Medical Certificate (PEMC)"
        ],
        requirements: [
          "Transcript of Records / Diploma & SO Number",
          "SIRB / Seagoing Service Record",
          "Required STCW Basic & Advanced Training Certificates",
          "Valid NBI Clearance"
        ]
      },
      "CHIEF ENGINEER OFFICER": {
        qualifications: [
          "Approved seagoing service of at least 12 months as Second Engineer on ships powered by main propulsion machinery of 3,000 kW or more",
          "Valid Certificate of Competency (COC) as Second Engineer",
          "Valid Medical Certificate (PEMC)"
        ],
        requirements: [
          "MARINA MISMO Updated Profile & Photo",
          "Sea Service Record verified by Company",
          "Management Level Engine Course Certificate",
          "Valid NBI Clearance"
        ]
      }
    };
    var SELECT_TX_DEFAULT_RULES = {
      qualifications: [
        "Filipino or eligible seafarer with active MARINA SRN",
        "Required approved seagoing service for the selected capacity",
        "Valid Medical Certificate from DOH/MARINA accredited medical facility"
      ],
      requirements: [
        "Updated MISMO Profile & Verified Documents",
        "Approved Sea Service Record / SIRB",
        "Applicable STCW Training Certificates",
        "Valid NBI Clearance"
      ]
    };
    var SELECT_TX_LICENSE_CHECKS = [
      "ISSUANCE",
      "RENEWAL",
      "REPRINTING"
    ];
    var SELECT_TX_LICENSE_DOC_TYPES = [
      "MARINA PROFESSIONAL LICENSE ID - DECK",
      "MARINA PROFESSIONAL LICENSE ID - ENGINE",
      "MARINA PROFESSIONAL LICENSE ID - GMDSS",
      "MARINA PROFESSIONAL LICENSE ID - ETO",
      "MARINA PROFESSIONAL LICENSE ID - DOMESTIC"
    ];
    var SELECT_TX_CERT_CHECKS = [
      "ISSUANCE",
      "REVALIDATION",
      "REPLACEMENT",
      "CERTIFICATE OF AUTHENTICITY",
      "CERTIFIED TRUE COPY(CTC)"
    ];
    var SELECT_TX_CERT_CLASSES = [
      "CERTIFICATE OF COMPETENCY (COC)",
      "CERTIFICATE OF PROFICIENCY (COP)",
      "CERTIFICATE OF ENDORSEMENT (COE)",
      "BASIC TRAINING (BT)",
      "PROFICIENCY IN SURVIVAL CRAFT & RESCUE BOATS (PSCRB)",
      "ADVANCED FIRE FIGHTING (AFF)",
      "MEDICAL FIRST AID (MEFA)",
      "MEDICAL CARE (MECA)",
      "SHIP SECURITY OFFICER (SSO)",
      "SEAFARERS WITH DESIGNATED SECURITY DUTIES (SDSD)",
      "RATINGS FORMING PART OF A NAVIGATIONAL WATCH (RFPNW)",
      "RATINGS FORMING PART OF AN ENGINEERING WATCH (RFPEW)",
      "ABLE SEAFARER DECK (ASD)",
      "ABLE SEAFARER ENGINE (ASE)",
      "SEAFARER'S IDENTIFICATION AND RECORD BOOK (SIRB)"
    ];

    function createDefaultSelectTxData() {
      return {
        examMode: "REGULAR",
        examChecks: {},
        examDocType: "",
        licenseMode: "REGULAR",
        licenseChecks: {},
        licenseDocType: "",
        certMode: "REGULAR",
        certifications: [
          { id: 1, collapsed: false, checks: {}, docClass: "" }
        ],
        legalChecked: false,
        declared: false
      };
    }

    function renderStxExamIconSvg() {
      return React.createElement("img", {
        src: "/static/media/tx-examination.png",
        alt: "Examination",
        className: "mismo-stx-tab-img"
      });
    }

    function renderStxLicenseIconSvg() {
      return React.createElement("img", {
        src: "/static/media/tx-license.png",
        alt: "MARINA Professional License ID",
        className: "mismo-stx-tab-img"
      });
    }

    function renderStxCertIconSvg() {
      return React.createElement("img", {
        src: "/static/media/tx-certificate.png",
        alt: "Certification",
        className: "mismo-stx-tab-img"
      });
    }

    function renderStxLegalIconSvg() {
      return React.createElement("img", {
        src: "/static/media/tx-legal.png",
        alt: "Legal Clearance",
        className: "mismo-stx-tab-img"
      });
    }

    function MainPortalPage(props) {
      React.Component.call(this, props);
      var db = window.__MARINA_BROWSER_DB__;
      var initialUser = db ? db.getActiveUser() : null;
      var initialRoute = resolveSectionFromPath(props.location && props.location.pathname);
      var now = new Date();

      this.state = {
        topTab: initialRoute.topTab,
        subTab: initialRoute.subTab,
        menuOpen: false,
        user: initialUser,
        appointments: [],
        applications: [],
        serviceRecords: [],
        medicalRecords: [],
        documents: [],
        certificates: [],
        trainings: [],
        assessments: [],
        vaccinationRecord: null,
        vaccinationForm: {
          is_vaccinated: "Yes",
          vaccine: "Oxford - AstraZeneca",
          dose: "Fully vaccinated",
          first_dose_date: "",
          second_dose_date: ""
        },
        examSchedules: [],
        examModalDate: null,
        showVacForm: false,
        showVacNotFoundToast: false,
        showDocUpload: false,
        showSelectTxModal: initialRoute.subTab === "select-transactions",
        selectTxTab: "EXAMINATION",
        selectTxData: createDefaultSelectTxData(),
        stxSubmitting: false,
        expandedAppId: null,
        certStatusTab: "Valid",
        assessmentMode: "THEORETICAL",
        keywords: { medical: "", documents: "", certificates: "", training: "", assessment: "" },
        calYear: now.getFullYear(),
        calMonth: now.getMonth(),
        selectedSlotDate: "",
        selectedExamDate: "",
        slotBranchId: "",
        slotTransactionId: "",
        editForm: buildEditForm(initialUser),
        appForm: {
          transaction_name: "MARINA Professional License ID",
          transaction_type: "REGULAR",
          transaction_category: "ISSUANCE",
          transaction_document: "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH",
          branch: "MARINA CENTRAL OFFICE (MANILA)",
          amount: "250.00"
        },
        docForm: { label: "", description: "", file_name: "" },
        editingDocId: null,
        docPreviewItem: null,
        docDeleteConfirm: null,
        pwForm: { current_password: "", password: "", confirm_password: "" },
        openSelectKey: null,
        selectFilter: "",
        toast: null
      };

      var self = this;
      this.photoInputRef = React.createRef();
      this.photo2InputRef = React.createRef();
      this.photo3InputRef = React.createRef();
      this.nbiDateInputRef = React.createRef();
      this.docFileInputRef = React.createRef();
      this.firstVacPickerRef = React.createRef();
      this.secondVacPickerRef = React.createRef();

      this.showToast = function (type, text) {
        self.setState({ toast: { type: type, text: text } });
        setTimeout(function () {
          if (self.state.toast && self.state.toast.text === text) {
            self.setState({ toast: null });
          }
        }, 4000);
      };

      this.loadFromBrowserDB = function (preserveEditForm) {
        var browserDb = window.__MARINA_BROWSER_DB__;
        if (!browserDb || typeof browserDb.syncPortal !== "function") return;
        browserDb.syncPortal().then(function (res) {
          if (!res.ok || !res.data || !res.data.user) {
            if (res.status >= 500 && res.data && res.data.message) {
              self.showToast("error", res.data.message);
            }
            return;
          }
          var active = res.data.user;
          var reduxProfile = self.props.reduxProfile && typeof self.props.reduxProfile.toJS === "function"
            ? self.props.reduxProfile.toJS()
            : {};
          var mergedUser = Object.assign({}, reduxProfile, active);
          var routeState = resolveSectionFromPath(self.props.location && self.props.location.pathname);
          var vacRec = res.data.vaccinationRecord || null;

          var nextState = {
            topTab: routeState.topTab,
            subTab: routeState.subTab,
            user: mergedUser,
            appointments: res.data.appointments || [],
            applications: res.data.applications || [],
            serviceRecords: res.data.serviceRecords || [],
            medicalRecords: res.data.medicalRecords || [],
            documents: res.data.documents || [],
            certificates: res.data.certificates || [],
            trainings: res.data.trainings || [],
            assessments: res.data.assessments || [],
            vaccinationRecord: vacRec,
            vaccinationForm: vacRec ? normalizeVacForm(vacRec) : self.state.vaccinationForm,
            examSchedules: Array.isArray(res.data.examSchedules) ? res.data.examSchedules : self.state.examSchedules,
            showVacNotFoundToast: routeState.subTab === "vaccination" && !vacRec
          };
          if (!preserveEditForm) {
            nextState.editForm = buildEditForm(mergedUser);
          }
          self.setState(nextState);
        }).catch(function () {});
      };

      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          self.setState({ menuOpen: false });
          history.push(path);
        };
      };

      this.handleSignOut = function (ev) {
        if (ev) ev.preventDefault();
        self.setState({ menuOpen: false });
        props.dispatch({ type: AUTH.u });
      };

      this.triggerPhotoUpload = function (slot) {
        if (slot === "photo_2" && self.photo2InputRef.current) {
          self.photo2InputRef.current.click();
          return;
        }
        if (slot === "photo_3" && self.photo3InputRef.current) {
          self.photo3InputRef.current.click();
          return;
        }
        if (self.photoInputRef.current) {
          self.photoInputRef.current.click();
        }
      };

      this.handlePhotoFileChange = function (slotName) {
        return function (ev) {
          var file = ev.target.files && ev.target.files[0];
          if (!file) return;
          var savePhotoUrl = function (dataUrl) {
            var browserDb = window.__MARINA_BROWSER_DB__;
            if (!browserDb || typeof browserDb.apiFetch !== "function") return;
            browserDb.apiFetch("/ste/profile/change_photo", {
              method: "POST",
              body: JSON.stringify({ photo: dataUrl, slot: slotName || "photo" })
            }).then(function (res) {
              if (res.ok) {
                if (res.data && res.data.data) {
                  browserDb.setActiveUserCache(res.data.data);
                }
                self.showToast("success", "Profile photo updated.");
                var updatedPhoto = (res.data && res.data.data && res.data.data.photo) || dataUrl;
                if (!slotName || slotName === "photo" || slotName === "photo_2") {
                  props.dispatch({ type: "PROFILE/updated_photo", photo: updatedPhoto });
                }
                self.loadFromBrowserDB(true);
              } else {
                self.showToast("error", (res.data && res.data.message) || "Failed to update profile photo.");
              }
            }).catch(function () {
              self.showToast("error", "Failed to update profile photo.");
            });
          };
          var reader = new FileReader();
          reader.onload = function (loadEv) {
            var rawDataUrl = loadEv.target.result;
            try {
              var img = new Image();
              img.onload = function () {
                try {
                  var maxDim = 1400;
                  var w = img.width || maxDim;
                  var h = img.height || maxDim;
                  if (w <= maxDim && h <= maxDim && rawDataUrl && rawDataUrl.length <= 1800000) {
                    savePhotoUrl(rawDataUrl);
                    return;
                  }
                  if (w > maxDim || h > maxDim) {
                    if (w > h) {
                      h = Math.round((h * maxDim) / w);
                      w = maxDim;
                    } else {
                      w = Math.round((w * maxDim) / h);
                      h = maxDim;
                    }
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
                    savePhotoUrl(compressed || rawDataUrl);
                    return;
                  }
                } catch (_) {}
                savePhotoUrl(rawDataUrl);
              };
              img.onerror = function () {
                savePhotoUrl(rawDataUrl);
              };
              img.src = rawDataUrl;
            } catch (_) {
              savePhotoUrl(rawDataUrl);
            }
          };
          reader.readAsDataURL(file);
        };
      };

      this.setKeyword = function (key) {
        return function (ev) {
          var next = Object.assign({}, self.state.keywords);
          next[key] = ev.target.value;
          self.setState({ keywords: next });
        };
      };

      this.handleEditChange = function (ev) {
        var next = Object.assign({}, self.state.editForm);
        next[ev.target.name] = ev.target.value;
        self.setState({ editForm: next });
      };

      this.setEditField = function (fieldName, value) {
        var next = Object.assign({}, self.state.editForm);
        next[fieldName] = value;
        if (fieldName === "region_name") {
          next.province_name = "";
          next.municipality_name = "";
          next.barangay_name = "";
        } else if (fieldName === "province_name") {
          next.municipality_name = "";
          next.barangay_name = "";
        }
        self.setState({ editForm: next, openSelectKey: null, selectFilter: "" });
      };

      this.handleSameAsAbove = function () {
        var f = self.state.editForm;
        var built = [
          f.region_name,
          f.province_name,
          f.municipality_name,
          f.barangay_name,
          f.street,
          f.zip_code
        ].filter(Boolean).join(" ").trim();
        var next = Object.assign({}, f);
        if (built) {
          next.current_address = built;
          next.permanent_address = built;
        } else if (f.current_address) {
          next.permanent_address = f.current_address;
        }
        self.setState({ editForm: next });
      };

      this.handleSaveProfile = function (ev) {
        ev.preventDefault();
        var browserDb = window.__MARINA_BROWSER_DB__;
        if (!browserDb || typeof browserDb.apiFetch !== "function") return;
        var payload = Object.assign({}, self.state.editForm);
        var builtAddr = [
          payload.region_name,
          payload.province_name,
          payload.municipality_name,
          payload.barangay_name,
          payload.street,
          payload.zip_code
        ].filter(Boolean).join(" ").trim();
        if (builtAddr) {
          payload.current_address = builtAddr;
        }
        if (payload.birth_date) {
          payload.birth_date = toIsoDateString(payload.birth_date);
        }
        if (payload.nbi_clearance_date_issued) {
          payload.nbi_clearance_date_issued = toIsoDateString(payload.nbi_clearance_date_issued);
        }
        browserDb.apiFetch("/ste/profile", {
          method: "POST",
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (res.ok) {
            if (res.data && res.data.data) {
              browserDb.setActiveUserCache(res.data.data);
            }
            self.showToast("success", (res.data && res.data.message) || "Personal information updated successfully.");
            self.loadFromBrowserDB();
            props.dispatch({ type: AUTH.l });
            history.push("/main");
          } else {
            self.showToast("error", (res.data && res.data.message) || "Failed to save profile.");
          }
        }).catch(function () {
          self.showToast("error", "Failed to save profile.");
        });
      };

      this.shiftCalendarMonth = function (delta) {
        return function () {
          if (delta === 0) {
            var t = new Date();
            self.setState({ calYear: t.getFullYear(), calMonth: t.getMonth() });
            return;
          }
          var d = new Date(self.state.calYear, self.state.calMonth + delta, 1);
          self.setState({ calYear: d.getFullYear(), calMonth: d.getMonth() });
        };
      };

      this.handleBookSlotDate = function (isoDate, periodLabel) {
        return function () {
          var browserDb = window.__MARINA_BROWSER_DB__;
          var user = self.state.user;
          if (!browserDb || !user) return;
          var branches = browserDb.getSlotBranches();
          var txns = browserDb.getSlotTransactions();
          var b = branches.filter(function (x) { return String(x.id) === String(self.state.slotBranchId); })[0] || branches[0];
          var tItem = txns.filter(function (x) { return String(x.id) === String(self.state.slotTransactionId); })[0] || txns[0];
          browserDb.apiFetch("/ste/appointment", {
            method: "POST",
            body: JSON.stringify({
              branch: b.name,
              transaction_type: tItem.name,
              schedule_date: isoDate,
              slot_period: periodLabel
            })
          }).then(function (res) {
            if (res.ok && res.data) {
              var created = res.data.appointment || res.data.data;
              if (created) {
                self.showToast("success", "Reserved slot on " + isoDate + " (" + periodLabel + ") — Ref: " + (created.reference_no || ""));
                self.setState({
                  appointments: [created].concat(self.state.appointments || []),
                  selectedSlotDate: ""
                });
              }
            } else {
              self.showToast("error", (res.data && res.data.message) || "Failed to book slot.");
            }
          }).catch(function () {
            self.showToast("error", "Failed to book slot.");
          });
        };
      };

      this.handleAppChange = function (ev) {
        var next = Object.assign({}, self.state.appForm);
        next[ev.target.name] = ev.target.value;
        self.setState({ appForm: next });
      };

      this.handleCreateApplication = function (ev) {
        ev.preventDefault();
        var browserDb = window.__MARINA_BROWSER_DB__;
        var user = self.state.user;
        if (!browserDb || !user) return;
        browserDb.apiFetch("/ste/application", {
          method: "POST",
          body: JSON.stringify(self.state.appForm)
        }).then(function (res) {
          if (res.ok && res.data && res.data.data) {
            self.showToast("success", "Transaction created (" + (res.data.data.txn_no || "") + ").");
            self.setState({ applications: [res.data.data].concat(self.state.applications || []) });
            history.push("/main/application");
          } else {
            self.showToast("error", (res.data && res.data.message) || "Failed to create transaction.");
          }
        }).catch(function () {
          self.showToast("error", "Failed to create transaction.");
        });
      };

      this.openSelectTxModal = function (ev) {
        if (ev) ev.preventDefault();
        self.setState({
          menuOpen: false,
          showSelectTxModal: true,
          selectTxTab: "EXAMINATION",
          selectTxData: createDefaultSelectTxData(),
          stxSubmitting: false
        });
      };

      this.closeSelectTxModal = function () {
        self.setState({ showSelectTxModal: false, stxSubmitting: false });
        if (self.state.subTab === "select-transactions") {
          history.push("/main/application");
        }
      };

      this.handleProceedSelectTx = function () {
        var browserDb = window.__MARINA_BROWSER_DB__;
        var user = self.state.user;
        var stx = self.state.selectTxData || createDefaultSelectTxData();
        var activeTab = self.state.selectTxTab || "EXAMINATION";
        if (!browserDb || !user || self.state.stxSubmitting) return;
        if (!stx.declared) {
          self.showToast("error", "Please confirm the declaration checkbox before proceeding.");
          return;
        }

        var payloads = [];
        var branchName = (self.state.appForm && self.state.appForm.branch) || "MARINA CENTRAL OFFICE (MANILA)";
        var defaultRank = user.rank_coc_name || user.rank_name || "OFFICER IN CHARGE OF A NAVIGATIONAL WATCH";

        if (activeTab === "EXAMINATION") {
          var examPicked = SELECT_TX_EXAM_CHECKS.filter(function (k) { return !!stx.examChecks[k]; });
          if (examPicked.length === 0 && !stx.examDocType) {
            self.showToast("error", "Please select an examination option or Document Type.");
            return;
          }
          payloads.push({
            transaction_name: "EXAMINATION",
            transaction_type: stx.examMode || "REGULAR",
            transaction_category: examPicked.length > 0 ? examPicked.join(", ") : "THEORETICAL EXAM",
            transaction_document: stx.examDocType || defaultRank,
            branch: branchName,
            amount: "1000.00"
          });
        } else if (activeTab === "MARINA Professional License ID") {
          var licPicked = SELECT_TX_LICENSE_CHECKS.filter(function (k) { return !!stx.licenseChecks[k]; });
          if (licPicked.length === 0 && !stx.licenseDocType) {
            self.showToast("error", "Please select a license transaction option or Document Type.");
            return;
          }
          payloads.push({
            transaction_name: "MARINA Professional License ID",
            transaction_type: stx.licenseMode || "REGULAR",
            transaction_category: licPicked.length > 0 ? licPicked.join(", ") : "ISSUANCE",
            transaction_document: stx.licenseDocType || defaultRank,
            branch: branchName,
            amount: "250.00"
          });
        } else if (activeTab === "CERTIFICATION") {
          var certs = Array.isArray(stx.certifications) ? stx.certifications : [];
          certs.forEach(function (c) {
            var cChecks = SELECT_TX_CERT_CHECKS.filter(function (k) { return !!(c.checks && c.checks[k]); });
            if (cChecks.length > 0 || c.docClass) {
              payloads.push({
                transaction_name: "CERTIFICATION",
                transaction_type: stx.certMode || "REGULAR",
                transaction_category: cChecks.length > 0 ? cChecks.join(", ") : "ISSUANCE",
                transaction_document: c.docClass || "CERTIFICATE OF COMPETENCY (COC)",
                branch: branchName,
                amount: stx.certMode === "EXPEDITE" ? "1000.00" : "500.00"
              });
            }
          });
          if (payloads.length === 0) {
            self.showToast("error", "Please select at least one Certification option or Class.");
            return;
          }
        } else if (activeTab === "LEGAL CLEARANCE") {
          if (!stx.legalChecked) {
            self.showToast("error", "Please check LEGAL CLEARANCE to proceed.");
            return;
          }
          payloads.push({
            transaction_name: "LEGAL CLEARANCE",
            transaction_type: "REGULAR",
            transaction_category: "ISSUANCE",
            transaction_document: "LEGAL CLEARANCE",
            branch: branchName,
            amount: "150.00"
          });
        }

        self.setState({ stxSubmitting: true });
        var createdItems = [];
        var chain = Promise.resolve();
        payloads.forEach(function (bodyObj) {
          chain = chain.then(function () {
            return browserDb.apiFetch("/ste/application", {
              method: "POST",
              body: JSON.stringify(bodyObj)
            }).then(function (res) {
              if (res.ok && res.data && res.data.data) {
                createdItems.unshift(res.data.data);
              }
            });
          });
        });

        chain.then(function () {
          if (createdItems.length > 0) {
            self.showToast(
              "success",
              createdItems.length === 1
                ? "Transaction created (" + (createdItems[0].txn_no || "") + ")."
                : createdItems.length + " transactions created successfully."
            );
            self.setState({
              applications: createdItems.concat(self.state.applications || []),
              showSelectTxModal: false,
              stxSubmitting: false
            });
            history.push("/main/application");
          } else {
            self.setState({ stxSubmitting: false });
            self.showToast("error", "Failed to submit selected transaction.");
          }
        }).catch(function () {
          self.setState({ stxSubmitting: false });
          self.showToast("error", "Failed to submit selected transaction.");
        });
      };

      this.handleCancelApplication = function (id) {
        return function () {
          var browserDb = window.__MARINA_BROWSER_DB__;
          var user = self.state.user;
          if (!browserDb || !user) return;
          browserDb.apiFetch("/ste/application/" + encodeURIComponent(id), {
            method: "PUT",
            body: JSON.stringify({
              payment_status: "CANCELLED",
              status: "CANCELLED",
              remarks: "Application cancelled by seafarer. You may submit a new transaction anytime."
            })
          }).then(function (res) {
            if (res.ok && res.data && res.data.data) {
              var updated = res.data.data;
              self.setState({
                applications: (self.state.applications || []).map(function (a) { return a.id === id ? updated : a; })
              });
              self.showToast("success", "Application status updated to CANCELLED.");
            } else {
              self.showToast("error", (res.data && res.data.message) || "Failed to update application.");
            }
          });
        };
      };

      this.handleMarkPaidApplication = function (id) {
        return function () {
          var browserDb = window.__MARINA_BROWSER_DB__;
          var user = self.state.user;
          if (!browserDb || !user) return;
          browserDb.apiFetch("/ste/application/" + encodeURIComponent(id), {
            method: "PUT",
            body: JSON.stringify({
              payment_status: "PAID",
              payment_channel: "LANDBANK / EPAY",
              status: "FOR EVALUATION",
              remarks: "Payment verified via Supabase database. Proceed to Slot Locator to schedule your appointment."
            })
          }).then(function (res) {
            if (res.ok && res.data && res.data.data) {
              var updated = res.data.data;
              self.setState({
                applications: (self.state.applications || []).map(function (a) { return a.id === id ? updated : a; })
              });
              self.showToast("success", "Payment recorded successfully.");
            } else {
              self.showToast("error", (res.data && res.data.message) || "Failed to record payment.");
            }
          });
        };
      };

      this.handleVacChange = function (ev) {
        var next = Object.assign({}, self.state.vaccinationForm);
        next[ev.target.name] = ev.target.type === "checkbox" ? (ev.target.checked ? "Yes" : "No") : ev.target.value;
        self.setState({ vaccinationForm: next });
      };

      this.openVacModal = function () {
        var cur = self.state.vaccinationRecord;
        self.setState({
          showVacForm: true,
          showVacNotFoundToast: false,
          vaccinationForm: cur ? normalizeVacForm(cur) : {
            is_vaccinated: "No",
            vaccine: "Oxford - AstraZeneca",
            dose: "Fully vaccinated",
            first_dose_date: "",
            second_dose_date: ""
          }
        });
      };

      this.handleSaveVaccination = function (ev) {
        ev.preventDefault();
        var browserDb = window.__MARINA_BROWSER_DB__;
        var user = self.state.user;
        if (!browserDb || !user) return;
        var vf = self.state.vaccinationForm || {};
        var payload = {
          is_vaccinated: vf.is_vaccinated === "Yes" || vf.is_vaccinated === "YES" || vf.is_vaccinated === true ? "Yes" : "No",
          vaccine: vf.vaccine || "",
          dose: vf.dose || "",
          first_dose_date: toIsoDateString(vf.first_dose_date || ""),
          second_dose_date: toIsoDateString(vf.second_dose_date || "")
        };
        browserDb.apiFetch("/ste/vaccination_record", {
          method: "POST",
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (res.ok && res.data) {
            self.showToast("success", res.data.message || "Vaccination record saved.");
            self.setState({
              vaccinationRecord: res.data.data,
              vaccinationForm: normalizeVacForm(res.data.data),
              showVacForm: false,
              showVacNotFoundToast: false
            });
          } else {
            self.showToast("error", (res.data && res.data.message) || "Failed to save vaccination record.");
          }
        });
      };

      this.handleAddDoc = function (ev) {
        ev.preventDefault();
        var browserDb = window.__MARINA_BROWSER_DB__;
        var user = self.state.user;
        if (!browserDb || !user) return;
        var editId = self.state.editingDocId;
        var labelVal = (self.state.docForm.label || "").trim() || (self.state.docForm.file_name || "").trim();
        if (!labelVal) {
          self.showToast("error", "Please enter a document label or attach a file.");
          return;
        }
        var submitDocument = function (fileData, fileType) {
          var url = editId ? ("/ste/document/" + encodeURIComponent(editId)) : "/ste/document";
          var method = editId ? "PUT" : "POST";
          var bodyObj = {
            label: labelVal,
            description: self.state.docForm.description || ""
          };
          if (self.state.docForm.file_name) bodyObj.file_name = self.state.docForm.file_name;
          if (fileData) bodyObj.file_data = fileData;
          if (fileType) bodyObj.file_type = fileType;
          browserDb.apiFetch(url, {
            method: method,
            body: JSON.stringify(bodyObj)
          }).then(function (res) {
            if (res.ok && res.data && res.data.data) {
              if (self.docFileInputRef && self.docFileInputRef.current) {
                self.docFileInputRef.current.value = "";
              }
              self.showToast("success", res.data.message || (editId ? "Document updated." : "Document uploaded to Supabase."));
              var saved = res.data.data;
              var nextDocs = editId
                ? (self.state.documents || []).map(function (item) { return item.id === editId ? saved : item; })
                : [saved].concat(self.state.documents || []);
              self.setState({
                documents: nextDocs,
                docForm: { label: "", description: "", file_name: "" },
                editingDocId: null,
                showDocUpload: false
              });
            } else {
              self.showToast("error", (res.data && res.data.message) || "Failed to save document.");
            }
          }).catch(function () {
            self.showToast("error", "Failed to save document.");
          });
        };

        var fileInput = self.docFileInputRef && self.docFileInputRef.current;
        var selectedFile = fileInput && fileInput.files && fileInput.files[0];
        if (selectedFile) {
          if (selectedFile.size > 8 * 1024 * 1024) {
            self.showToast("error", "Please select a file under 8 MB.");
            return;
          }
          var reader = new FileReader();
          reader.onload = function (loadEv) {
            submitDocument((loadEv && loadEv.target && loadEv.target.result) || "", selectedFile.type || "");
          };
          reader.onerror = function () {
            submitDocument("", selectedFile.type || "");
          };
          reader.readAsDataURL(selectedFile);
        } else {
          submitDocument("", "");
        }
      };

      this.handleSavePassword = function (ev) {
        ev.preventDefault();
        var browserDb = window.__MARINA_BROWSER_DB__;
        var f = self.state.pwForm;
        if (!browserDb) return;
        if (f.password !== f.confirm_password) {
          self.showToast("error", "New password confirmation does not match.");
          return;
        }
        browserDb.apiFetch("/ste/profile/change_password", {
          method: "POST",
          body: JSON.stringify({ current_password: f.current_password, password: f.password })
        }).then(function (res) {
          if (!res.ok) {
            self.showToast("error", (res.data && res.data.message) || "Failed to update password.");
            return;
          }
          self.showToast("success", (res.data && res.data.message) || "Password updated successfully.");
          self.setState({ pwForm: { current_password: "", password: "", confirm_password: "" } });
        });
      };
    }

    MainPortalPage.prototype = Object.create(React.Component.prototype);
    MainPortalPage.prototype.constructor = MainPortalPage;

    MainPortalPage.prototype.componentDidMount = function () {
      var self = this;
      this.loadFromBrowserDB();
      if (window.fetch) {
        window.fetch("/api/exam-schedules").then(function (r) { return r.json(); }).then(function (payload) {
          if (payload && Array.isArray(payload.data)) {
            self.setState({ examSchedules: payload.data });
          }
        }).catch(function () {});
      }
      if (this.props.isAuthenticated) {
        this.props.dispatch({ type: AUTH.l });
      }
    };

    MainPortalPage.prototype.componentDidUpdate = function (prevProps) {
      var prevPath = prevProps.location && prevProps.location.pathname;
      var currPath = this.props.location && this.props.location.pathname;
      if (prevPath !== currPath) {
        var nextRoute = resolveSectionFromPath(currPath);
        this.setState({
          topTab: nextRoute.topTab,
          subTab: nextRoute.subTab,
          showSelectTxModal: nextRoute.subTab === "select-transactions" ? true : this.state.showSelectTxModal,
          showVacNotFoundToast: nextRoute.subTab === "vaccination" && !this.state.vaccinationRecord
        });
      }
    };

    MainPortalPage.prototype.renderEmptyBox = function (msg) {
      return React.createElement("div", { className: "mismo-empty-state" },
        React.createElement("div", { className: "mismo-empty-circle" }, renderEmptyStateSvg()),
        React.createElement("p", null, msg || "No Record Found")
      );
    };

    MainPortalPage.prototype.renderPagination = function () {
      return React.createElement("div", { className: "mismo-pager" },
        React.createElement("button", { type: "button", disabled: true }, "|<"),
        React.createElement("button", { type: "button", disabled: true }, "<"),
        React.createElement("button", { type: "button", className: "active" }, "1"),
        React.createElement("button", { type: "button", disabled: true }, ">"),
        React.createElement("button", { type: "button", disabled: true }, ">|")
      );
    };

    MainPortalPage.prototype.renderProfileRows = function (rows) {
      return React.createElement("table", { className: "table table-striped mismo-info-table" },
        React.createElement("tbody", null,
          rows.map(function (row, idx) {
            var preserveCase = row[2] === true;
            return React.createElement("tr", { key: idx },
              React.createElement("td", null, row[0]),
              React.createElement("td", { className: preserveCase ? "mismo-preserve-case" : undefined }, row[1] || "")
            );
          })
        )
      );
    };

    MainPortalPage.prototype.renderSearchWidget = function (key, placeholder, onRefreshToast) {
      var self = this;
      return React.createElement("div", { className: "mismo-search-group" },
        React.createElement("input", {
          type: "text",
          value: this.state.keywords[key] || "",
          onChange: this.setKeyword(key),
          placeholder: placeholder || "Keyword"
        }),
        React.createElement("button", {
          type: "button",
          className: "btn btn-primary btn-sm mismo-btn-search",
          title: "Search",
          onClick: function () { self.loadFromBrowserDB(); }
        }, renderSearchSvg("#ffffff")),
        React.createElement("button", {
          type: "button",
          className: "mismo-btn-refresh",
          title: "Refresh",
          onClick: function () {
            var next = Object.assign({}, self.state.keywords);
            next[key] = "";
            self.setState({ keywords: next });
            self.loadFromBrowserDB();
            if (onRefreshToast) self.showToast("success", onRefreshToast);
          }
        }, renderRefreshSvg())
      );
    };

    MainPortalPage.prototype.renderEditLabel = function (text, isRequired, hintText) {
      return React.createElement("label", { className: "mismo-edit-label" },
        React.createElement("span", null,
          text,
          hintText ? React.createElement("span", { className: "mismo-label-hint" }, hintText) : null
        ),
        isRequired ? React.createElement("span", { className: "mismo-required-badge" }, "Required") : null
      );
    };

    MainPortalPage.prototype.renderSearchSelect = function (fieldName, placeholder, optionsList, allowFreeText) {
      var self = this;
      var value = this.state.editForm[fieldName] || "";
      var isOpen = this.state.openSelectKey === fieldName;
      var query = isOpen && this.state.selectFilter ? this.state.selectFilter.toLowerCase() : "";
      var filtered = (optionsList || []).filter(function (opt) {
        if (!query) return true;
        return String(opt).toLowerCase().indexOf(query) > -1;
      });
      var displayText = isOpen && this.state.selectFilter !== null ? this.state.selectFilter : value;

      return React.createElement("div", {
        className: "mismo-rs-wrap",
        onMouseLeave: function () {
          if (self.state.openSelectKey === fieldName) {
            self.setState({ openSelectKey: null, selectFilter: "" });
          }
        }
      },
        React.createElement("div", {
          className: "mismo-rs-control",
          onClick: function () {
            self.setState({
              openSelectKey: isOpen ? null : fieldName,
              selectFilter: ""
            });
          }
        },
          React.createElement("input", {
            type: "text",
            className: "mismo-rs-input",
            value: isOpen ? (allowFreeText ? value : self.state.selectFilter) : value,
            placeholder: placeholder || "Select...",
            readOnly: !isOpen && !allowFreeText,
            onFocus: function () {
              self.setState({ openSelectKey: fieldName, selectFilter: "" });
            },
            onChange: function (ev) {
              var typed = ev.target.value;
              if (allowFreeText) {
                var next = Object.assign({}, self.state.editForm);
                next[fieldName] = typed;
                self.setState({ editForm: next, openSelectKey: fieldName, selectFilter: typed });
              } else {
                self.setState({ openSelectKey: fieldName, selectFilter: typed });
              }
            }
          }),
          value
            ? React.createElement("button", {
                type: "button",
                className: "mismo-rs-clear",
                title: "Clear",
                onClick: function (ev) {
                  ev.stopPropagation();
                  self.setEditField(fieldName, "");
                }
              }, "\u00d7")
            : React.createElement("span", { className: "mismo-rs-clear", style: { opacity: 0.45, pointerEvents: "none" } }, "\u00d7"),
          React.createElement("span", { className: "mismo-rs-sep" }),
          React.createElement("button", {
            type: "button",
            className: "mismo-rs-caret",
            tabIndex: -1,
            onClick: function (ev) {
              ev.stopPropagation();
              self.setState({ openSelectKey: isOpen ? null : fieldName, selectFilter: "" });
            }
          }, renderCaretDownSvg())
        ),
        isOpen && filtered.length > 0
          ? React.createElement("div", { className: "mismo-rs-menu" },
              filtered.map(function (opt) {
                return React.createElement("div", {
                  key: opt,
                  className: "mismo-rs-option" + (opt === value ? " active" : ""),
                  onMouseDown: function (ev) {
                    ev.preventDefault();
                    self.setEditField(fieldName, opt);
                  }
                }, opt);
              })
            )
          : null
      );
    };

    MainPortalPage.prototype.renderSelectTransactionModal = function () {
      var self = this;
      var stx = this.state.selectTxData || createDefaultSelectTxData();
      var activeTab = this.state.selectTxTab || "EXAMINATION";

      var updateStx = function (patch) {
        self.setState({
          selectTxData: Object.assign({}, self.state.selectTxData || createDefaultSelectTxData(), patch)
        });
      };

      var renderTabHeader = function (key, iconEl, labelLines) {
        var isActive = activeTab === key;
        return React.createElement("button", {
          key: key,
          type: "button",
          className: "mismo-stx-tab" + (isActive ? " active" : ""),
          onClick: function () { self.setState({ selectTxTab: key }); }
        },
          React.createElement("div", { className: "mismo-stx-tab-icon" }, iconEl),
          React.createElement("div", { className: "mismo-stx-tab-label" },
            labelLines.map(function (ln, idx) {
              return React.createElement(React.Fragment, { key: idx }, idx > 0 ? React.createElement("br") : null, ln);
            })
          )
        );
      };

      var renderClearableSelect = function (value, placeholder, optionsList, onChangeVal) {
        return React.createElement("div", { className: "mismo-vac-select-wrap" },
          React.createElement("select", {
            value: value || "",
            onChange: function (ev) { onChangeVal(ev.target.value); },
            className: "form-control mismo-vac-select"
          },
            React.createElement("option", { value: "" }, placeholder),
            (optionsList || []).map(function (opt) {
              return React.createElement("option", { key: opt, value: opt }, opt);
            })
          ),
          value
            ? React.createElement("button", {
                type: "button",
                className: "mismo-vac-select-clear",
                title: "Clear",
                onClick: function () { onChangeVal(""); }
              }, "\u00d7")
            : React.createElement("span", {
                className: "mismo-vac-select-clear",
                style: { opacity: 0.4, pointerEvents: "none" }
              }, "\u00d7"),
          React.createElement("span", { className: "mismo-vac-select-arrow" }, renderCaretDownSvg())
        );
      };

      var examRules = stx.examDocType ? (SELECT_TX_EXAM_RULES[stx.examDocType] || SELECT_TX_DEFAULT_RULES) : null;
      var certs = Array.isArray(stx.certifications) && stx.certifications.length > 0
        ? stx.certifications
        : [{ id: 1, collapsed: false, checks: {}, docClass: "" }];

      return React.createElement("div", {
        className: "mismo-stx-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "mismo-stx-modal-title",
        onClick: function (ev) {
          if (ev.target === ev.currentTarget) self.closeSelectTxModal();
        }
      },
        React.createElement("div", { className: "mismo-stx-dialog" },
          React.createElement("div", { className: "mismo-stx-header" },
            React.createElement("h5", { id: "mismo-stx-modal-title", className: "mismo-stx-title" }, "Select Transaction"),
            React.createElement("button", {
              type: "button",
              className: "mismo-stx-close",
              "aria-label": "Close",
              onClick: this.closeSelectTxModal
            }, "\u00d7")
          ),
          React.createElement("div", { className: "mismo-stx-body" },
            /* 4 Top Icon Tabs matching screenshots */
            React.createElement("div", { className: "mismo-stx-tabs" },
              renderTabHeader("EXAMINATION", renderStxExamIconSvg(), ["EXAMINATION"]),
              renderTabHeader("MARINA Professional License ID", renderStxLicenseIconSvg(), ["MARINA Professional License", "ID"]),
              renderTabHeader("CERTIFICATION", renderStxCertIconSvg(), ["CERTIFICATION"]),
              renderTabHeader("LEGAL CLEARANCE", renderStxLegalIconSvg(), ["LEGAL CLEARANCE"])
            ),

            /* Inner #007bff Bordered Container */
            React.createElement("div", { className: "mismo-stx-box" },
              activeTab === "EXAMINATION"
                ? React.createElement(React.Fragment, null,
                    React.createElement("h6", { className: "mismo-stx-sec-title" }, "EXAMINATION"),
                    React.createElement("div", { className: "mismo-stx-mode-wrap" },
                      React.createElement("button", {
                        type: "button",
                        className: "mismo-stx-single-mode",
                        onClick: function () { updateStx({ examMode: "REGULAR" }); }
                      }, "REGULAR")
                    ),
                    React.createElement("div", { className: "mismo-stx-split" },
                      React.createElement("div", { className: "mismo-stx-checks" },
                        SELECT_TX_EXAM_CHECKS.map(function (label) {
                          var isChecked = !!(stx.examChecks && stx.examChecks[label]);
                          return React.createElement("label", { key: label, className: "mismo-stx-check-item" },
                            React.createElement("input", {
                              type: "checkbox",
                              checked: isChecked,
                              onChange: function (ev) {
                                var nextChecks = Object.assign({}, stx.examChecks || {});
                                nextChecks[label] = ev.target.checked;
                                updateStx({ examChecks: nextChecks });
                              }
                            }),
                            React.createElement("span", null, label)
                          );
                        })
                      ),
                      React.createElement("div", null,
                        React.createElement("label", { className: "mismo-stx-field-lbl" }, "Select Document Type"),
                        renderClearableSelect(
                          stx.examDocType,
                          "Select Document Type",
                          SELECT_TX_EXAM_DOC_TYPES,
                          function (nextVal) { updateStx({ examDocType: nextVal }); }
                        )
                      )
                    ),
                    React.createElement("hr", { className: "mismo-stx-divider" }),
                    React.createElement("div", { className: "mismo-stx-qual-grid" },
                      React.createElement("div", null,
                        React.createElement("div", { className: "mismo-stx-qual-head" }, "QUALIFICATIONS"),
                        examRules
                          ? React.createElement("ul", { className: "mismo-stx-qual-list" },
                              examRules.qualifications.map(function (q, qIdx) {
                                return React.createElement("li", { key: qIdx }, q);
                              })
                            )
                          : null
                      ),
                      React.createElement("div", null,
                        React.createElement("div", { className: "mismo-stx-qual-head" }, "REQUIREMENTS"),
                        examRules
                          ? React.createElement("ul", { className: "mismo-stx-qual-list" },
                              examRules.requirements.map(function (r, rIdx) {
                                return React.createElement("li", { key: rIdx }, r);
                              })
                            )
                          : null
                      )
                    )
                  )
                : null,

              activeTab === "MARINA Professional License ID"
                ? React.createElement(React.Fragment, null,
                    React.createElement("h6", { className: "mismo-stx-sec-title" }, "MARINA Professional License ID"),
                    React.createElement("div", { className: "mismo-stx-mode-wrap" },
                      React.createElement("button", {
                        type: "button",
                        className: "mismo-stx-single-mode",
                        onClick: function () { updateStx({ licenseMode: "REGULAR" }); }
                      }, "REGULAR")
                    ),
                    React.createElement("div", { className: "mismo-stx-split" },
                      React.createElement("div", { className: "mismo-stx-checks" },
                        SELECT_TX_LICENSE_CHECKS.map(function (label) {
                          var isChecked = !!(stx.licenseChecks && stx.licenseChecks[label]);
                          return React.createElement("label", { key: label, className: "mismo-stx-check-item" },
                            React.createElement("input", {
                              type: "checkbox",
                              checked: isChecked,
                              onChange: function (ev) {
                                var nextChecks = Object.assign({}, stx.licenseChecks || {});
                                nextChecks[label] = ev.target.checked;
                                updateStx({ licenseChecks: nextChecks });
                              }
                            }),
                            React.createElement("span", null, label)
                          );
                        })
                      ),
                      React.createElement("div", null,
                        React.createElement("label", { className: "mismo-stx-field-lbl" }, "Select Document Type"),
                        renderClearableSelect(
                          stx.licenseDocType,
                          "Select Document Type",
                          SELECT_TX_LICENSE_DOC_TYPES,
                          function (nextVal) { updateStx({ licenseDocType: nextVal }); }
                        )
                      )
                    )
                  )
                : null,

              activeTab === "CERTIFICATION"
                ? React.createElement(React.Fragment, null,
                    React.createElement("h6", { className: "mismo-stx-sec-title" }, "CERTIFICATION"),
                    React.createElement("div", { className: "mismo-stx-mode-wrap" },
                      React.createElement("div", { className: "mismo-stx-mode-group" },
                        ["REGULAR", "EXPEDITE", "WALK - IN"].map(function (modeVal) {
                          return React.createElement("button", {
                            key: modeVal,
                            type: "button",
                            className: "mismo-stx-mode-btn" + (stx.certMode === modeVal ? " active" : ""),
                            onClick: function () { updateStx({ certMode: modeVal }); }
                          }, modeVal);
                        })
                      )
                    ),
                    certs.map(function (cItem, cIdx) {
                      return React.createElement("div", { key: cItem.id || cIdx, className: "mismo-stx-cert-card" },
                        React.createElement("div", { className: "mismo-stx-cert-head" },
                          React.createElement("button", {
                            type: "button",
                            className: "mismo-stx-cert-toggle",
                            onClick: function () {
                              var nextCerts = certs.map(function (x, xIdx) {
                                return xIdx === cIdx ? Object.assign({}, x, { collapsed: !x.collapsed }) : x;
                              });
                              updateStx({ certifications: nextCerts });
                            }
                          }, "Certification " + (cIdx + 1) + (cItem.collapsed ? " \u25B8" : " \u25BE")),
                          React.createElement("button", {
                            type: "button",
                            className: "mismo-stx-cert-del",
                            onClick: function () {
                              if (certs.length <= 1) {
                                updateStx({ certifications: [{ id: 1, collapsed: false, checks: {}, docClass: "" }] });
                              } else {
                                updateStx({
                                  certifications: certs.filter(function (_, xIdx) { return xIdx !== cIdx; })
                                });
                              }
                            }
                          }, "Delete")
                        ),
                        !cItem.collapsed
                          ? React.createElement("div", { className: "mismo-stx-cert-body" },
                              React.createElement("div", { className: "mismo-stx-split" },
                                React.createElement("div", { className: "mismo-stx-checks" },
                                  SELECT_TX_CERT_CHECKS.map(function (label) {
                                    var isChecked = !!(cItem.checks && cItem.checks[label]);
                                    return React.createElement("label", { key: label, className: "mismo-stx-check-item" },
                                      React.createElement("input", {
                                        type: "checkbox",
                                        checked: isChecked,
                                        onChange: function (ev) {
                                          var nextCerts = certs.map(function (x, xIdx) {
                                            if (xIdx !== cIdx) return x;
                                            var nc = Object.assign({}, x.checks || {});
                                            nc[label] = ev.target.checked;
                                            return Object.assign({}, x, { checks: nc });
                                          });
                                          updateStx({ certifications: nextCerts });
                                        }
                                      }),
                                      React.createElement("span", null, label)
                                    );
                                  })
                                ),
                                React.createElement("div", null,
                                  React.createElement("label", { className: "mismo-stx-field-lbl" }, "Select Class"),
                                  renderClearableSelect(
                                    cItem.docClass,
                                    "Select Class",
                                    SELECT_TX_CERT_CLASSES,
                                    function (nextVal) {
                                      var nextCerts = certs.map(function (x, xIdx) {
                                        return xIdx === cIdx ? Object.assign({}, x, { docClass: nextVal }) : x;
                                      });
                                      updateStx({ certifications: nextCerts });
                                    }
                                  )
                                )
                              )
                            )
                          : null
                      );
                    }),
                    React.createElement("button", {
                      type: "button",
                      className: "mismo-stx-add-cert",
                      onClick: function () {
                        var nextId = Date.now();
                        updateStx({
                          certifications: certs.concat([{ id: nextId, collapsed: false, checks: {}, docClass: "" }])
                        });
                      }
                    }, "Add Certification")
                  )
                : null,

              activeTab === "LEGAL CLEARANCE"
                ? React.createElement(React.Fragment, null,
                    React.createElement("h6", { className: "mismo-stx-sec-title" }, "LEGAL CLEARANCE"),
                    React.createElement("hr", { className: "mismo-stx-divider", style: { marginTop: "8px", marginBottom: "18px" } }),
                    React.createElement("div", { className: "mismo-stx-checks", style: { paddingLeft: "10px" } },
                      React.createElement("label", { className: "mismo-stx-check-item" },
                        React.createElement("input", {
                          type: "checkbox",
                          checked: !!stx.legalChecked,
                          onChange: function (ev) { updateStx({ legalChecked: ev.target.checked }); }
                        }),
                        React.createElement("span", null, "LEGAL CLEARANCE")
                      )
                    )
                  )
                : null
            ),

            /* Declaration Checkbox below blue box */
            React.createElement("div", { className: "mismo-stx-decl-row" },
              React.createElement("input", {
                id: "mismo-stx-declare",
                type: "checkbox",
                checked: !!stx.declared,
                onChange: function (ev) { updateStx({ declared: ev.target.checked }); }
              }),
              React.createElement("label", { htmlFor: "mismo-stx-declare" },
                React.createElement("div", null, "I hereby declare that my profile and service records is updated."),
                activeTab === "EXAMINATION"
                  ? React.createElement("div", null, "I have read the qualifications and requirements in application for examination.")
                  : null
              )
            )
          ),
          React.createElement("div", { className: "mismo-stx-footer" },
            React.createElement("button", {
              type: "button",
              className: "btn btn-primary mismo-stx-btn-proceed",
              disabled: !stx.declared || !!this.state.stxSubmitting,
              onClick: this.handleProceedSelectTx
            }, this.state.stxSubmitting ? "Processing..." : "Proceed"),
            React.createElement("button", {
              type: "button",
              className: "btn btn-light mismo-stx-btn-close",
              onClick: this.closeSelectTxModal
            }, "Close")
          )
        )
      );
    };

    MainPortalPage.prototype.render = function () {
      var self = this;
      if (!this.props.isAuthenticated && !window.localStorage.getItem("token")) {
        return React.createElement(Redirect, { to: "/signin" });
      }

      var db = window.__MARINA_BROWSER_DB__;
      var reduxProfile = this.props.reduxProfile && typeof this.props.reduxProfile.toJS === "function"
        ? this.props.reduxProfile.toJS()
        : {};
      var user = this.state.user || reduxProfile || {};
      var fullName = (user.name || [user.first_name, user.middle_name, user.last_name, user.suffix].filter(Boolean).join(" ") || "MARINA SEAFARER").toUpperCase();
      var shortName = (user.first_name || "USER").toUpperCase();
      var topTab = this.state.topTab;
      var subTab = this.state.subTab;

      var branches = db ? db.getSlotBranches() : [];
      var transactions = db ? db.getSlotTransactions() : [];

      var calWeeks = buildCalendarMatrix(this.state.calYear, this.state.calMonth);
      var calTitle = new Date(this.state.calYear, this.state.calMonth, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
      var todayIso = toIsoDate(new Date());

      var activeToast = this.state.toast || (this.state.showVacNotFoundToast ? { type: "error", text: "Vaccination records not found." } : null);

      var filterList = function (list, kw) {
        var q = String(kw || "").trim().toLowerCase();
        if (!q) return list || [];
        return (list || []).filter(function (item) {
          return JSON.stringify(item).toLowerCase().indexOf(q) > -1;
        });
      };

      var filteredMedical = filterList(this.state.medicalRecords, this.state.keywords.medical);
      var filteredDocs = filterList(this.state.documents, this.state.keywords.documents);
      var filteredTrainings = filterList(this.state.trainings, this.state.keywords.training);
      var filteredAssessments = filterList(this.state.assessments, this.state.keywords.assessment).filter(function (a) {
        return !a.assessment_type || a.assessment_type === self.state.assessmentMode;
      });
      var filteredCerts = filterList(this.state.certificates, this.state.keywords.certificates).filter(function (c) {
        return !c.bucket_status || c.bucket_status === self.state.certStatusTab;
      });

      var examList = (this.state.examSchedules && this.state.examSchedules.length > 0) ? this.state.examSchedules : DEFAULT_EXAM_SCHEDULES_SEED;
      var examByDate = {};
      examList.forEach(function (item) {
        var dt = String(item.schedule_date || "").slice(0, 10);
        if (!dt) return;
        if (!examByDate[dt]) examByDate[dt] = [];
        examByDate[dt].push(item);
      });

      return React.createElement("div", { className: "mismo-portal-bg" },
        /* Floating Notification Toast (Screenshot 7) */
        activeToast
          ? React.createElement("div", { className: "mismo-toast-floating " + (activeToast.type === "error" ? "mismo-toast-error" : "mismo-toast-success") },
              React.createElement("span", null, activeToast.text),
              React.createElement("button", {
                type: "button",
                onClick: function () { self.setState({ toast: null, showVacNotFoundToast: false }); },
                style: { background: "transparent", border: "none", color: "#fff", fontWeight: "700", cursor: "pointer", padding: 0, lineHeight: 1 }
              }, "\u00d7")
            )
          : null,

        /* Top Blue Header Navbar matching Screenshot 9 */
        React.createElement("div", { className: "top-header bg-primary text-white" },
          React.createElement("div", { className: "container" },
            React.createElement("nav", { className: "navbar navbar-expand navbar-dark px-0 py-1 d-flex justify-content-between align-items-center" },
              React.createElement("a", {
                href: "/main",
                onClick: this.goTo("/main"),
                className: "mismo-top-brand py-1"
              },
                React.createElement("img", {
                  src: LOGO,
                  alt: "MARINA",
                  onError: function (ev) {
                    if (window.__MARINA_LOGO__ && ev.currentTarget.src !== window.__MARINA_LOGO__) {
                      ev.currentTarget.src = window.__MARINA_LOGO__;
                    }
                  },
                  style: { height: "24px", width: "24px", maxWidth: "24px", objectFit: "contain" }
                }),
                React.createElement("span", null, "MARINA Maritime Industry Authority")
              ),
              React.createElement("div", { className: "mismo-user-dropdown" },
                React.createElement("button", {
                  type: "button",
                  className: "btn btn-link text-white btn-sm text-decoration-none mismo-top-user-btn",
                  onClick: function () { self.setState({ menuOpen: !self.state.menuOpen }); }
                }, shortName + " \u25BE"),
                this.state.menuOpen
                  ? React.createElement("div", { className: "mismo-user-dropdown-menu" },
                      user.profile_type === "Admin"
                        ? React.createElement("a", { href: "/main/admin", onClick: this.goTo("/main/admin") }, "Admin Panel")
                        : null,
                      React.createElement("a", { href: "/main/change-password", onClick: this.goTo("/main/change-password") }, "Change Password"),
                      React.createElement("button", { type: "button", onClick: this.handleSignOut }, "Logout")
                    )
                  : null
              )
            )
          )
        ),

        /* Main Portal Container */
        React.createElement("div", { className: "container pt-0 pb-4" + (topTab === "admin" ? " adm-portal-wide" : "") },
          /* ====== ADMIN CONSOLE WORKSPACE ====== */
          topTab === "admin"
            ? (window.MarinaAdminConsole
                ? React.createElement(window.MarinaAdminConsole, {
                    currentUser: user,
                    onToast: this.showToast,
                    onGoPortal: this.goTo("/main"),
                    onRefreshPortal: function () { self.loadFromBrowserDB(true); }
                  })
                : React.createElement("div", { className: "card border-0 shadow-sm mt-3" },
                    React.createElement("div", { className: "card-body p-4 text-center" }, "Loading Admin Console...")
                  ))
            : null,

          /* Profile Header Card + 4 Main Tabs */
          topTab !== "admin"
            ? React.createElement("div", { className: "profile-wrapper mb-3 shadow-sm" },
                React.createElement("div", { className: "p-3 p-md-4 bg-white d-flex justify-content-between align-items-start flex-wrap", style: { gap: "12px" } },
                  React.createElement("div", { className: "d-flex align-items-start", style: { gap: "22px" } },
                    React.createElement("div", { className: "profile-thumbnail mismo-avatar-wrap" },
                      user.photo
                        ? React.createElement("img", { src: user.photo, alt: fullName, className: "img-thumbnail" })
                        : React.createElement("div", { className: "mismo-avatar-placeholder" }, renderAvatarSvg()),
                      React.createElement("button", {
                        type: "button",
                        title: "Upload Profile Photo",
                        onClick: function () { self.triggerPhotoUpload("photo"); },
                        className: "btn btn-primary btn-sm mismo-camera-btn"
                      }, renderCameraSvg()),
                      React.createElement("input", {
                        ref: this.photoInputRef,
                        type: "file",
                        accept: "image/*",
                        style: { display: "none" },
                        onChange: this.handlePhotoFileChange("photo")
                      })
                    ),
                    React.createElement("div", { className: "pt-2" },
                      React.createElement("h4", { className: "mismo-profile-name mb-1 text-uppercase" }, fullName),
                      React.createElement("div", { className: "mismo-profile-meta" }, user.email || "-"),
                      React.createElement("div", { className: "mismo-profile-meta" }, "SRN : " + (user.srn || "-"))
                    )
                  ),
                  React.createElement("div", { className: "ml-auto align-self-center" },
                    React.createElement("button", {
                      type: "button",
                      onClick: this.openSelectTxModal,
                      className: "btn btn-success mismo-select-tx-btn"
                    }, renderPlusListSvg(), "Select Transactions")
                  )
                ),

                /* Main Tabs (+ Admin Panel tab visible only for Admin accounts) */
                React.createElement("ul", { className: "nav profile-head-nav" },
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main", onClick: this.goTo("/main"), className: "nav-link" + (topTab === "profile" ? " active" : "") }, "PROFILE")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/slot-locator", onClick: this.goTo("/main/slot-locator"), className: "nav-link" + (topTab === "slot-locator" ? " active" : "") }, "SLOT LOCATOR")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/exam-schedules", onClick: this.goTo("/main/exam-schedules"), className: "nav-link" + (topTab === "exam-schedules" ? " active" : "") }, "EXAM SCHEDULES")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/contact-us", onClick: this.goTo("/main/contact-us"), className: "nav-link" + (topTab === "contact-us" ? " active" : "") }, "CONTACT US")
                  ),
                  user.profile_type === "Admin"
                    ? React.createElement("li", { className: "nav-item" },
                        React.createElement("a", { href: "/main/admin", onClick: this.goTo("/main/admin"), className: "nav-link" + (topTab === "admin" ? " active" : "") }, "ADMIN PANEL")
                      )
                    : null
                )
              )
            : null,

          /* 9 Sub-Pills Strip (visible on PROFILE, SLOT LOCATOR, EXAM SCHEDULES matching Screenshots 1-8, 10, 11) */
          topTab !== "contact-us" && topTab !== "admin"
            ? React.createElement("div", { className: "mismo-subpills" },
                React.createElement("ul", { className: "nav nav-pills justify-content-center flex-wrap", style: { gap: "4px" } },
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main", onClick: this.goTo("/main"), className: "nav-link" + (topTab === "profile" && (subTab === "profile" || subTab === "edit") ? " active" : "") }, "Profile")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/medical-records", onClick: this.goTo("/main/medical-records"), className: "nav-link" + (topTab === "profile" && subTab === "medical" ? " active" : "") }, "Medical Records")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/vaccination-record", onClick: this.goTo("/main/vaccination-record"), className: "nav-link" + (topTab === "profile" && subTab === "vaccination" ? " active" : "") }, "Vaccination Record")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/service-records", onClick: this.goTo("/main/service-records"), className: "nav-link" + (topTab === "profile" && subTab === "service" ? " active" : "") }, "Service Records")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/documents", onClick: this.goTo("/main/documents"), className: "nav-link" + (topTab === "profile" && subTab === "documents" ? " active" : "") }, "Documents")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/certificates", onClick: this.goTo("/main/certificates"), className: "nav-link" + (topTab === "profile" && subTab === "certificates" ? " active" : "") }, "Certificates")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/training", onClick: this.goTo("/main/training"), className: "nav-link" + (topTab === "profile" && subTab === "training" ? " active" : "") }, "Training")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/assessment", onClick: this.goTo("/main/assessment"), className: "nav-link" + (topTab === "profile" && subTab === "assessment" ? " active" : "") }, "Assessment")
                  ),
                  React.createElement("li", { className: "nav-item" },
                    React.createElement("a", { href: "/main/application", onClick: this.goTo("/main/application"), className: "nav-link" + (topTab === "profile" && (subTab === "application" || subTab === "select-transactions") ? " active" : "") }, "Application")
                  )
                )
              )
            : null,

          /* ====== 1. PROFILE -> Profile View ====== */
          topTab === "profile" && subTab === "profile"
            ? React.createElement("div", { className: "card border-0 shadow-sm mismo-view-card" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center mb-4 flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "PERSONAL INFORMATION"),
                    React.createElement("a", { href: "/main/profile/edit", onClick: this.goTo("/main/profile/edit"), className: "btn btn-primary btn-sm mismo-edit-profile-btn" }, renderPencilSvg(), "Edit Personal Information")
                  ),
                  this.renderProfileRows([
                    ["Name", fullName],
                    ["Gender", user.gender || ""],
                    ["Birth Date", formatDisplayDate(user.birth_date)],
                    ["Civil Status", user.civil_status || ""],
                    ["Citizenship", user.citizenship || ""],
                    ["Passport No", user.passport_no || ""],
                    ["Rank", user.rank_name || user.current_rank_onboard_name || ""],
                    ["Department", user.department || ""],
                    ["Manning Agency", user.manning_agency || ""],
                    ["Current Rank Onboard", user.current_rank_onboard_name || ""],
                    ["Rank per COC", user.rank_coc_name || ""],
                    ["Current Type of Vessel", user.current_type_vessel_name || ""]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "Characteristics"),
                  this.renderProfileRows([
                    ["Height (CM)", user.height || ""],
                    ["Weight (KG)", user.weight || ""],
                    ["Hair Color", user.hair || ""],
                    ["Eyes Color", user.eyes || ""],
                    ["Distinguishing Mark", user.distinguishing_mark || "NONE"]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "Personal Address"),
                  this.renderProfileRows([
                    ["Place of Birth", user.place_of_birth || ""],
                    ["Current Address", user.current_address || ""],
                    ["Permanent Address", user.permanent_address || ""]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "Contact Information"),
                  this.renderProfileRows([
                    ["Email Address", user.email || "", true],
                    ["Contact Number", user.contact_number || ""]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "Educational Background"),
                  this.renderProfileRows([
                    ["Highest Educational Attainment", user.highest_educational_attainment || ""],
                    ["School", user.school_name || ""],
                    ["School Program", user.school_program || ""],
                    ["Year Graduated", user.year_graduated || ""],
                    ["SO Number", user.so_number || ""]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "In Case of Emergency"),
                  this.renderProfileRows([
                    ["Contact Person", user.emergency_contact_name || ""],
                    ["Contact Number", user.emergency_contact_number || ""],
                    ["Contact Address", user.emergency_contact_address || ""]
                  ]),
                  React.createElement("div", { className: "mismo-section-heading" }, "Government ID"),
                  this.renderProfileRows([
                    ["NBI Clearance ID", user.nbi_clearance_id || ""],
                    ["NBI Clearance Date Issued", user.nbi_clearance_date_issued || ""]
                  ])
                )
              )
            : null,

          /* ====== 2. PROFILE -> Edit Personal Information (Matched to Screenshots 3 & 4) ====== */
          topTab === "profile" && subTab === "edit"
            ? (function () {
                var ef = self.state.editForm;
                var provinceList = PH_PROVINCES_BY_REGION[ef.region_name] || ALL_PROVINCES;
                var cityList = PH_CITIES_BY_PROVINCE[ef.province_name] || [];
                var photoWithBars = user.photo_2 || user.photo || "";
                var photoWoutBars = user.photo_3 || "";

                return React.createElement("div", { className: "card border-0 shadow-sm mismo-edit-card" },
                  React.createElement("div", { className: "card-body p-4" },
                    React.createElement("form", { onSubmit: self.handleSaveProfile },
                      /* Header Row: Personal Information + Cancel / Save Changes */
                      React.createElement("div", { className: "d-flex justify-content-between align-items-center mb-3 flex-wrap", style: { gap: "8px" } },
                        React.createElement("h6", {
                          className: "mb-0 font-weight-bold",
                          style: { color: "#00a062", fontSize: "13px" }
                        }, "Personal Information"),
                        React.createElement("div", { className: "d-flex align-items-center", style: { gap: "8px" } },
                          React.createElement("a", {
                            href: "/main",
                            onClick: self.goTo("/main"),
                            className: "btn btn-light btn-sm mismo-cancel-btn"
                          }, renderArrowLeftSvg(), "Cancel"),
                          React.createElement("button", {
                            type: "submit",
                            className: "btn btn-primary btn-sm mismo-save-btn"
                          }, renderCheckSvg(), "Save Changes")
                        )
                      ),

                      /* Upper Block: 2 Photo Boxes on Left + Structured Form Grid on Right */
                      React.createElement("div", { className: "mismo-edit-layout" },
                        React.createElement("div", { className: "mismo-edit-photos" },
                          React.createElement("div", { className: "mb-3" },
                            React.createElement("div", { className: "mismo-portrait-box" },
                              React.createElement("div", { className: "mismo-portrait-box-inner" },
                                photoWithBars
                                  ? React.createElement("img", { src: photoWithBars, alt: "With Bars" })
                                  : renderAvatarSvg()
                              )
                            ),
                            React.createElement("button", {
                              type: "button",
                              className: "btn btn-primary btn-sm mt-2",
                              onClick: function () { self.triggerPhotoUpload("photo_2"); }
                            }, renderCloudUploadSvg(), "With Bars"),
                            React.createElement("input", {
                              ref: self.photo2InputRef,
                              type: "file",
                              accept: "image/*",
                              style: { display: "none" },
                              onChange: self.handlePhotoFileChange("photo_2")
                            })
                          ),
                          React.createElement("div", null,
                            React.createElement("div", { className: "mismo-portrait-box" },
                              React.createElement("div", { className: "mismo-portrait-box-inner" },
                                photoWoutBars
                                  ? React.createElement("img", { src: photoWoutBars, alt: "W/Out Bars" })
                                  : renderAvatarSvg()
                              )
                            ),
                            React.createElement("button", {
                              type: "button",
                              className: "btn btn-primary btn-sm mt-2",
                              onClick: function () { self.triggerPhotoUpload("photo_3"); }
                            }, renderCloudUploadSvg(), "W/Out Bars"),
                            React.createElement("input", {
                              ref: self.photo3InputRef,
                              type: "file",
                              accept: "image/*",
                              style: { display: "none" },
                              onChange: self.handlePhotoFileChange("photo_3")
                            })
                          )
                        ),

                        React.createElement("div", { className: "mismo-edit-fields" },
                          /* Row 1: First Name (readonly), Middle Name, Last Name (readonly) */
                          React.createElement("div", { className: "form-row" },
                            React.createElement("div", { className: "col-md-4 form-group mb-2" },
                              self.renderEditLabel("First Name", false),
                              React.createElement("input", {
                                type: "text",
                                name: "first_name",
                                value: ef.first_name,
                                readOnly: true,
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            ),
                            React.createElement("div", { className: "col-md-4 form-group mb-2" },
                              self.renderEditLabel("Middle Name", false),
                              React.createElement("input", {
                                type: "text",
                                name: "middle_name",
                                value: ef.middle_name,
                                onChange: self.handleEditChange,
                                placeholder: "Middle Name",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            ),
                            React.createElement("div", { className: "col-md-4 form-group mb-2" },
                              self.renderEditLabel("Last Name", false),
                              React.createElement("input", {
                                type: "text",
                                name: "last_name",
                                value: ef.last_name,
                                readOnly: true,
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            )
                          ),

                          /* Row 2: Suffix, Birth Date(MM/DD/YYYY), Civil Status [Required], Gender [Required] */
                          React.createElement("div", { className: "form-row" },
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Suffix", false),
                              self.renderSearchSelect("suffix", "- SELECT -", SUFFIX_OPTIONS, false)
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Birth Date", false, "(MM/DD/YYYY)"),
                              React.createElement("input", {
                                type: "text",
                                name: "birth_date",
                                value: ef.birth_date,
                                readOnly: true,
                                placeholder: "MM/DD/YYYY",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Civil Status", true),
                              self.renderSearchSelect("civil_status", "Select...", CIVIL_STATUS_OPTIONS, false)
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Gender", true),
                              self.renderSearchSelect("gender", "Select...", GENDER_OPTIONS, false)
                            )
                          ),

                          /* Row 3: Citizenship [Required], Contact Number [Required], Place of Birth [Required] */
                          React.createElement("div", { className: "form-row" },
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Citizenship", true),
                              self.renderSearchSelect("citizenship", "Select...", CITIZENSHIP_OPTIONS, true)
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Contact Number", true),
                              React.createElement("input", {
                                type: "text",
                                name: "contact_number",
                                value: ef.contact_number,
                                onChange: self.handleEditChange,
                                placeholder: "ex. 09123456789",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            ),
                            React.createElement("div", { className: "col-md-6 form-group mb-2" },
                              self.renderEditLabel("Place of Birth", true),
                              React.createElement("input", {
                                type: "text",
                                name: "place_of_birth",
                                value: ef.place_of_birth,
                                onChange: self.handleEditChange,
                                placeholder: "Place of Birth",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            )
                          ),

                          /* Row 4: Department [Required], Rank [Required], Manning Agency, Passport # */
                          React.createElement("div", { className: "form-row" },
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Department", true),
                              self.renderSearchSelect("department", "- SELECT -", DEPARTMENT_OPTIONS, false)
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Rank", true),
                              self.renderSearchSelect("rank_name", "Type to Search", RANK_OPTIONS, true)
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Manning Agency", false),
                              React.createElement("input", {
                                type: "text",
                                name: "manning_agency",
                                value: ef.manning_agency,
                                onChange: self.handleEditChange,
                                placeholder: "Manning Agency",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            ),
                            React.createElement("div", { className: "col-md-3 form-group mb-2" },
                              self.renderEditLabel("Passport #", false),
                              React.createElement("input", {
                                type: "text",
                                name: "passport_no",
                                value: ef.passport_no,
                                onChange: self.handleEditChange,
                                placeholder: "ex. P0000000A",
                                className: "form-control form-control-sm mismo-edit-input"
                              })
                            )
                          ),

                          /* Row 5: Current Rank Onboard, Rank per COC (If applicable) */
                          React.createElement("div", { className: "form-row" },
                            React.createElement("div", { className: "col-md-6 form-group mb-2" },
                              self.renderEditLabel("Current Rank Onboard", false),
                              self.renderSearchSelect("current_rank_onboard_name", "Type to Search", RANK_OPTIONS, true)
                            ),
                            React.createElement("div", { className: "col-md-6 form-group mb-2" },
                              self.renderEditLabel("Rank per COC (If applicable)", false),
                              self.renderSearchSelect("rank_coc_name", "Type to Search", RANK_OPTIONS, true)
                            )
                          ),

                          /* Row 6: Current Vessel Type */
                          React.createElement("div", { className: "form-group mb-2" },
                            self.renderEditLabel("Current Vessel Type", false),
                            self.renderSearchSelect("current_type_vessel_name", "Type to Search", VESSEL_TYPE_OPTIONS, true)
                          ),

                          /* Characteristics */
                      React.createElement("div", { className: "mismo-edit-section" }, "Characteristics"),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-3 form-group mb-2" },
                          self.renderEditLabel("Height (CM)", true),
                          React.createElement("input", {
                            type: "text",
                            name: "height",
                            value: ef.height,
                            onChange: self.handleEditChange,
                            placeholder: "ex. 00.00",
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-3 form-group mb-2" },
                          self.renderEditLabel("Weight (KG)", true),
                          React.createElement("input", {
                            type: "text",
                            name: "weight",
                            value: ef.weight,
                            onChange: self.handleEditChange,
                            placeholder: "ex. 00.00",
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-3 form-group mb-2" },
                          self.renderEditLabel("Hair Color", true),
                          React.createElement("select", {
                            name: "hair",
                            value: ef.hair,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          },
                            React.createElement("option", { value: "" }, "- SELECT -"),
                            HAIR_OPTIONS.map(function (opt) {
                              return React.createElement("option", { key: opt, value: opt }, opt);
                            })
                          )
                        ),
                        React.createElement("div", { className: "col-md-3 form-group mb-2" },
                          self.renderEditLabel("Eyes Color", true),
                          React.createElement("select", {
                            name: "eyes",
                            value: ef.eyes,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          },
                            React.createElement("option", { value: "" }, "- SELECT -"),
                            EYES_OPTIONS.map(function (opt) {
                              return React.createElement("option", { key: opt, value: opt }, opt);
                            })
                          )
                        )
                      ),
                      React.createElement("div", { className: "form-group mb-2" },
                        self.renderEditLabel("Distinguishing Mark", false),
                        React.createElement("input", {
                          type: "text",
                          name: "distinguishing_mark",
                          value: ef.distinguishing_mark,
                          onChange: self.handleEditChange,
                          placeholder: "NONE",
                          className: "form-control form-control-sm mismo-edit-input"
                        })
                      ),

                      /* Current Address */
                      React.createElement("div", { className: "mismo-edit-section" }, "Current Address"),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Region", false),
                          self.renderSearchSelect("region_name", "Select...", PH_REGIONS, true)
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Province", false),
                          self.renderSearchSelect("province_name", "Select...", provinceList, true)
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Municipality/City", false),
                          self.renderSearchSelect("municipality_name", "Select...", cityList, true)
                        )
                      ),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Barangay", false),
                          self.renderSearchSelect("barangay_name", "Select...", [], true)
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Street", false),
                          React.createElement("input", {
                            type: "text",
                            name: "street",
                            value: ef.street,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Zip code", false),
                          React.createElement("input", {
                            type: "text",
                            name: "zip_code",
                            value: ef.zip_code,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        )
                      ),

                      /* Permanent Address + SAME AS ABOVE */
                      React.createElement("div", { className: "mismo-edit-section" },
                        React.createElement("span", null, "Permanent Address"),
                        React.createElement("button", {
                          type: "button",
                          onClick: self.handleSameAsAbove,
                          className: "btn btn-primary btn-sm",
                          style: { fontSize: "10.5px", fontWeight: "700", padding: "3px 8px", boxShadow: "none" }
                        }, "SAME AS ABOVE")
                      ),
                      React.createElement("div", { className: "form-group mb-2" },
                        self.renderEditLabel("Permanent Address", true),
                        React.createElement("input", {
                          type: "text",
                          name: "permanent_address",
                          value: ef.permanent_address,
                          onChange: self.handleEditChange,
                          placeholder: "Permanent Address...",
                          className: "form-control form-control-sm mismo-edit-input"
                        })
                      ),

                      /* Contact Information */
                      React.createElement("div", { className: "mismo-edit-section" }, "Contact Information"),
                      React.createElement("div", { className: "form-group mb-2" },
                        self.renderEditLabel("Email", true),
                        React.createElement("input", {
                          type: "email",
                          name: "email",
                          value: ef.email,
                          onChange: self.handleEditChange,
                          className: "form-control form-control-sm mismo-edit-input"
                        })
                      ),

                      /* Educational Background */
                      React.createElement("div", { className: "mismo-edit-section" }, "Educational Background"),
                      React.createElement("div", { className: "form-group mb-2" },
                        self.renderEditLabel("Highest Educational Attainment", true),
                        self.renderSearchSelect("highest_educational_attainment", "Select...", EDU_OPTIONS, false)
                      ),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Schools", true),
                          React.createElement("input", {
                            type: "text",
                            name: "school_name",
                            value: ef.school_name,
                            onChange: self.handleEditChange,
                            placeholder: "School Name",
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Programs", true),
                          React.createElement("input", {
                            type: "text",
                            name: "school_program",
                            value: ef.school_program,
                            onChange: self.handleEditChange,
                            placeholder: "School Program",
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-4 form-group mb-2" },
                          self.renderEditLabel("Year Graduated", true),
                          React.createElement("input", {
                            type: "text",
                            name: "year_graduated",
                            value: ef.year_graduated,
                            onChange: self.handleEditChange,
                            placeholder: "YYYY",
                            maxLength: 4,
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        )
                      ),

                      /* In Case of Emergency */
                      React.createElement("div", { className: "mismo-edit-section" }, "In Case of Emergency"),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-7 form-group mb-2" },
                          self.renderEditLabel("Contact Name", true),
                          React.createElement("input", {
                            type: "text",
                            name: "emergency_contact_name",
                            value: ef.emergency_contact_name,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-5 form-group mb-2" },
                          self.renderEditLabel("Contact Number", true),
                          React.createElement("input", {
                            type: "text",
                            name: "emergency_contact_number",
                            value: ef.emergency_contact_number,
                            onChange: self.handleEditChange,
                            placeholder: "ex. 09123456789",
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        )
                      ),
                      React.createElement("div", { className: "form-group mb-2" },
                        self.renderEditLabel("Contact Address", true),
                        React.createElement("textarea", {
                          name: "emergency_contact_address",
                          rows: 3,
                          value: ef.emergency_contact_address,
                          onChange: self.handleEditChange,
                          className: "form-control form-control-sm",
                          style: { fontSize: "12.5px", borderColor: "#ced4da" }
                        })
                      ),

                      /* Government ID */
                      React.createElement("div", { className: "mismo-edit-section" }, "Government ID"),
                      React.createElement("div", { className: "form-row" },
                        React.createElement("div", { className: "col-md-7 form-group mb-2" },
                          self.renderEditLabel("NBI Clearance ID", false),
                          React.createElement("input", {
                            type: "text",
                            name: "nbi_clearance_id",
                            value: ef.nbi_clearance_id,
                            onChange: self.handleEditChange,
                            className: "form-control form-control-sm mismo-edit-input"
                          })
                        ),
                        React.createElement("div", { className: "col-md-5 form-group mb-2" },
                          self.renderEditLabel("NBI Clearance Date Issued", false),
                          React.createElement("div", { className: "input-group input-group-sm" },
                            React.createElement("div", { className: "input-group-prepend" },
                              React.createElement("button", {
                                type: "button",
                                className: "btn btn-primary",
                                title: "Pick Date",
                                onClick: function () {
                                  if (self.nbiDateInputRef.current && self.nbiDateInputRef.current.showPicker) {
                                    try { self.nbiDateInputRef.current.showPicker(); return; } catch (_) {}
                                  }
                                  if (self.nbiDateInputRef.current) {
                                    self.nbiDateInputRef.current.focus();
                                  }
                                },
                                style: { height: "36px", padding: "0 10px", boxShadow: "none" }
                              }, renderCalendarIconSvg())
                            ),
                            React.createElement("input", {
                              type: "text",
                              name: "nbi_clearance_date_issued",
                              value: ef.nbi_clearance_date_issued,
                              onChange: self.handleEditChange,
                              placeholder: "MM/DD/YYYY",
                              className: "form-control form-control-sm mismo-edit-input"
                            }),
                            React.createElement("input", {
                              ref: self.nbiDateInputRef,
                              type: "date",
                              style: { position: "absolute", opacity: 0, width: "1px", height: "1px", pointerEvents: "none" },
                              onChange: function (ev) {
                                self.setEditField("nbi_clearance_date_issued", formatDisplayDate(ev.target.value));
                              }
                            })
                          )
                        )
                      ),

                      /* Footer Buttons: Cancel + Save Changes */
                      React.createElement("div", { className: "d-flex justify-content-end align-items-center pt-3 mt-2", style: { gap: "8px" } },
                        React.createElement("a", {
                          href: "/main",
                          onClick: self.goTo("/main"),
                          className: "btn btn-light btn-sm mismo-cancel-btn"
                        }, renderArrowLeftSvg(), "Cancel"),
                        React.createElement("button", {
                          type: "submit",
                          className: "btn btn-primary btn-sm mismo-save-btn"
                        }, renderCheckSvg(), "Save Changes")
                      )
                        )
                      )
                    )
                  )
                );
              })()
            : null,

          /* ====== 3. SUB-PILL: Medical Records (Image 2) ====== */
          topTab === "profile" && subTab === "medical"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "MEDICAL RECORDS"),
                    this.renderSearchWidget("medical", "Keyword", "Medical records refreshed.")
                  ),
                  React.createElement("div", { className: "table-responsive" },
                    React.createElement("table", { className: "table table-sm mb-0 mismo-medical-table" },
                      React.createElement("thead", { className: "mismo-medical-thead" },
                        React.createElement("tr", null,
                          React.createElement("th", null, "CLINIC"),
                          React.createElement("th", null, "ADDRESS"),
                          React.createElement("th", null, "MEDICAL PRACTITIONER"),
                          React.createElement("th", null, "FINDINGS"),
                          React.createElement("th", null, "PRC ID NO."),
                          React.createElement("th", null, "DATE ISSUED"),
                          React.createElement("th", null, "DATE EXPIRY"),
                          React.createElement("th", null, "DATE ENTERED")
                        )
                      ),
                      filteredMedical.length > 0
                        ? React.createElement("tbody", null,
                            filteredMedical.map(function (m) {
                              return React.createElement("tr", { key: m.id },
                                React.createElement("td", null, m.clinic || "-"),
                                React.createElement("td", null, m.address || "-"),
                                React.createElement("td", null, m.medical_practitioner || m.practitioner || m.type || "-"),
                                React.createElement("td", null, m.findings || m.status || "-"),
                                React.createElement("td", null, m.prc_id_no || m.prc_id || "-"),
                                React.createElement("td", null, m.date_issued || m.date || "-"),
                                React.createElement("td", null, m.date_expiry || "-"),
                                React.createElement("td", null, m.date_entered || (m.created_at ? String(m.created_at).slice(0, 10) : "-"))
                              );
                            })
                          )
                        : null
                    )
                  ),
                  filteredMedical.length === 0 ? this.renderEmptyBox("No Record Found") : null
                )
              )
            : null,

          /* ====== 4. SUB-PILL: Vaccination Record (Images 3 & 4) ====== */
          topTab === "profile" && subTab === "vaccination"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-2 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "VACCINE RECORD"),
                    React.createElement("button", {
                      type: "button",
                      className: "btn btn-primary btn-sm",
                      style: { boxShadow: "0 2px 5px rgba(0, 123, 255, 0.28)", padding: "6px 14px", fontSize: "12.5px" },
                      onClick: this.openVacModal
                    }, "Update Record")
                  ),
                  !this.state.vaccinationRecord
                    ? this.renderEmptyBox("No Record Found")
                    : (function () {
                        var vr = self.state.vaccinationRecord;
                        var isVacYes = vr.is_vaccinated === true || /^yes|true|1$/i.test(String(vr.is_vaccinated || "").trim());
                        var normDose = /^fully/i.test(String(vr.dose || "")) ? "Fully vaccinated" : (vr.dose || "-");
                        return React.createElement("div", { className: "mismo-vac-card" },
                          React.createElement("div", { className: "mismo-vac-grid" },
                            React.createElement("div", { className: "mismo-vac-row" },
                              React.createElement("span", { className: "mismo-vac-label" }, "Name of Vaccine"),
                              React.createElement("span", { className: "mismo-vac-colon" }, ":"),
                              React.createElement("span", { className: "mismo-vac-val" }, vr.vaccine || "-")
                            ),
                            React.createElement("div", { className: "mismo-vac-spacer", "aria-hidden": "true" }),
                            React.createElement("div", { className: "mismo-vac-row" },
                              React.createElement("span", { className: "mismo-vac-label" }, "Vaccinated?"),
                              React.createElement("span", { className: "mismo-vac-colon" }, ":"),
                              React.createElement("span", { className: "mismo-vac-val" }, isVacYes ? "Yes" : "No")
                            ),
                            React.createElement("div", { className: "mismo-vac-row" },
                              React.createElement("span", { className: "mismo-vac-label" }, "Dose"),
                              React.createElement("span", { className: "mismo-vac-colon" }, ":"),
                              React.createElement("span", { className: "mismo-vac-val" }, normDose)
                            ),
                            React.createElement("div", { className: "mismo-vac-row" },
                              React.createElement("span", { className: "mismo-vac-label" }, "First Vaccine Date"),
                              React.createElement("span", { className: "mismo-vac-colon" }, ":"),
                              React.createElement("span", { className: "mismo-vac-val" }, toIsoDateString(vr.first_dose_date) || "-")
                            ),
                            React.createElement("div", { className: "mismo-vac-row" },
                              React.createElement("span", { className: "mismo-vac-label" }, "Second Vaccine Date"),
                              React.createElement("span", { className: "mismo-vac-colon" }, ":"),
                              React.createElement("span", { className: "mismo-vac-val" }, toIsoDateString(vr.second_dose_date) || "-")
                            )
                          )
                        );
                      })(),
                  this.state.showVacForm
                    ? (function () {
                        var isVacChecked = self.state.vaccinationForm.is_vaccinated === "Yes" || self.state.vaccinationForm.is_vaccinated === "YES" || self.state.vaccinationForm.is_vaccinated === true;
                        var vaccineVal = self.state.vaccinationForm.vaccine || "";
                        var doseVal = self.state.vaccinationForm.dose || "";
                        return React.createElement("div", {
                          className: "mismo-doc-modal-backdrop",
                          role: "dialog",
                          "aria-modal": "true",
                          "aria-labelledby": "mismo-vac-modal-title",
                          onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ showVacForm: false }); }
                        },
                          React.createElement("div", { className: "mismo-doc-modal-dialog" },
                            React.createElement("form", { onSubmit: self.handleSaveVaccination },
                              React.createElement("div", { className: "mismo-doc-modal-header" },
                                React.createElement("h5", { id: "mismo-vac-modal-title", className: "mismo-doc-modal-title" }, "Update Vaccination Record"),
                                React.createElement("button", { type: "button", className: "mismo-doc-modal-close", "aria-label": "Close", onClick: function () { self.setState({ showVacForm: false }); } }, "\u00d7")
                              ),
                              React.createElement("div", { className: "mismo-doc-modal-body" },
                                React.createElement("div", { className: "mismo-vac-check-row" },
                                  React.createElement("input", {
                                    id: "mismo-vac-is-checked",
                                    type: "checkbox",
                                    name: "is_vaccinated",
                                    checked: isVacChecked,
                                    onChange: self.handleVacChange
                                  }),
                                  React.createElement("label", { htmlFor: "mismo-vac-is-checked" }, "Vaccinated?")
                                ),
                                React.createElement("div", { className: "form-group mb-3" },
                                  React.createElement("label", null, "Type of Vaccine"),
                                  React.createElement("div", { className: "mismo-vac-select-wrap" },
                                    React.createElement("select", {
                                      name: "vaccine",
                                      value: vaccineVal,
                                      onChange: self.handleVacChange,
                                      className: "form-control mismo-vac-select"
                                    },
                                      React.createElement("option", { value: "" }, "-- Select Vaccine --"),
                                      (VACCINE_BRAND_OPTIONS.indexOf(vaccineVal) === -1 && vaccineVal
                                        ? [vaccineVal].concat(VACCINE_BRAND_OPTIONS)
                                        : VACCINE_BRAND_OPTIONS
                                      ).map(function (brand) {
                                        return React.createElement("option", { key: brand, value: brand }, brand);
                                      })
                                    ),
                                    vaccineVal
                                      ? React.createElement("button", {
                                          type: "button",
                                          className: "mismo-vac-select-clear",
                                          "aria-label": "Clear vaccine selection",
                                          onClick: function () {
                                            self.setState({ vaccinationForm: Object.assign({}, self.state.vaccinationForm, { vaccine: "" }) });
                                          }
                                        }, "\u00d7")
                                      : null,
                                    React.createElement("span", { className: "mismo-vac-select-arrow" }, renderCaretDownSvg())
                                  )
                                ),
                                React.createElement("div", { className: "form-group mb-3" },
                                  React.createElement("label", null, "Dose"),
                                  React.createElement("div", { className: "mismo-vac-select-wrap" },
                                    React.createElement("select", {
                                      name: "dose",
                                      value: doseVal,
                                      onChange: self.handleVacChange,
                                      className: "form-control mismo-vac-select"
                                    },
                                      React.createElement("option", { value: "" }, "-- Select Dose --"),
                                      (VACCINE_DOSE_OPTIONS.indexOf(doseVal) === -1 && doseVal
                                        ? [doseVal].concat(VACCINE_DOSE_OPTIONS)
                                        : VACCINE_DOSE_OPTIONS
                                      ).map(function (doseOpt) {
                                        return React.createElement("option", { key: doseOpt, value: doseOpt }, doseOpt);
                                      })
                                    ),
                                    doseVal
                                      ? React.createElement("button", {
                                          type: "button",
                                          className: "mismo-vac-select-clear",
                                          "aria-label": "Clear dose selection",
                                          onClick: function () {
                                            self.setState({ vaccinationForm: Object.assign({}, self.state.vaccinationForm, { dose: "" }) });
                                          }
                                        }, "\u00d7")
                                      : null,
                                    React.createElement("span", { className: "mismo-vac-select-arrow" }, renderCaretDownSvg())
                                  )
                                ),
                                React.createElement("div", { className: "form-group mb-3" },
                                  React.createElement("label", null, "First Vaccine Date"),
                                  React.createElement("div", { className: "mismo-vac-input-group" },
                                    React.createElement("button", {
                                      type: "button",
                                      disabled: !isVacChecked,
                                      className: "mismo-vac-input-addon" + (isVacChecked ? " is-active" : ""),
                                      "aria-label": "Pick first vaccine date",
                                      onClick: function () {
                                        if (!isVacChecked || !self.firstVacPickerRef.current) return;
                                        try {
                                          if (typeof self.firstVacPickerRef.current.showPicker === "function") self.firstVacPickerRef.current.showPicker();
                                          else self.firstVacPickerRef.current.click();
                                        } catch (_) {}
                                      }
                                    },
                                      React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor" },
                                        React.createElement("path", { d: "M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" })
                                      )
                                    ),
                                    React.createElement("input", {
                                      ref: self.firstVacPickerRef,
                                      type: "date",
                                      tabIndex: -1,
                                      "aria-hidden": "true",
                                      className: "mismo-vac-picker-hidden",
                                      value: toIsoDateString(self.state.vaccinationForm.first_dose_date),
                                      onChange: function (ev) {
                                        self.setState({
                                          vaccinationForm: Object.assign({}, self.state.vaccinationForm, {
                                            first_dose_date: formatDisplayDate(ev.target.value)
                                          })
                                        });
                                      }
                                    }),
                                    React.createElement("input", {
                                      type: "text",
                                      name: "first_dose_date",
                                      placeholder: "MM/DD/YYYY",
                                      disabled: !isVacChecked,
                                      value: self.state.vaccinationForm.first_dose_date || "",
                                      onChange: self.handleVacChange,
                                      className: "mismo-vac-date-input"
                                    })
                                  )
                                ),
                                React.createElement("div", { className: "form-group mb-2" },
                                  React.createElement("label", null, "Second Vaccine Date"),
                                  React.createElement("div", { className: "mismo-vac-input-group" },
                                    React.createElement("button", {
                                      type: "button",
                                      disabled: !isVacChecked,
                                      className: "mismo-vac-input-addon" + (isVacChecked ? " is-active" : ""),
                                      "aria-label": "Pick second vaccine date",
                                      onClick: function () {
                                        if (!isVacChecked || !self.secondVacPickerRef.current) return;
                                        try {
                                          if (typeof self.secondVacPickerRef.current.showPicker === "function") self.secondVacPickerRef.current.showPicker();
                                          else self.secondVacPickerRef.current.click();
                                        } catch (_) {}
                                      }
                                    },
                                      React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor" },
                                        React.createElement("path", { d: "M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" })
                                      )
                                    ),
                                    React.createElement("input", {
                                      ref: self.secondVacPickerRef,
                                      type: "date",
                                      tabIndex: -1,
                                      "aria-hidden": "true",
                                      className: "mismo-vac-picker-hidden",
                                      value: toIsoDateString(self.state.vaccinationForm.second_dose_date),
                                      onChange: function (ev) {
                                        self.setState({
                                          vaccinationForm: Object.assign({}, self.state.vaccinationForm, {
                                            second_dose_date: formatDisplayDate(ev.target.value)
                                          })
                                        });
                                      }
                                    }),
                                    React.createElement("input", {
                                      type: "text",
                                      name: "second_dose_date",
                                      placeholder: "MM/DD/YYYY",
                                      disabled: !isVacChecked,
                                      value: self.state.vaccinationForm.second_dose_date || "",
                                      onChange: self.handleVacChange,
                                      className: "mismo-vac-date-input"
                                    })
                                  )
                                )
                              ),
                              React.createElement("div", { className: "mismo-doc-modal-footer" },
                                React.createElement("button", { type: "submit", className: "btn btn-primary mismo-doc-modal-save-btn" }, "Submit"),
                                React.createElement("button", { type: "button", className: "btn btn-light mismo-doc-modal-close-btn", onClick: function () { self.setState({ showVacForm: false }); } }, "Close")
                              )
                            )
                          )
                        );
                      })()
                    : null
                )
              )
            : null,

          /* ====== 5. SUB-PILL: Service Records (10-Column Format, Admin Managed) ====== */
          topTab === "profile" && subTab === "service"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-2 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "SERVICE RECORDS")
                  ),
                  this.state.serviceRecords.length === 0
                    ? React.createElement("div", { style: { minHeight: "48px" } })
                    : React.createElement("div", { className: "table-responsive" },
                        React.createElement("table", { className: "table table-sm mb-2 mismo-srv-table" },
                          React.createElement("thead", { className: "mismo-srv-thead" },
                            React.createElement("tr", null,
                              React.createElement("th", null, "NAME OF VESSEL"),
                              React.createElement("th", null, "GROSS TONNAGE"),
                              React.createElement("th", null, "TYPE OF VESSEL"),
                              React.createElement("th", null, "IMO NO"),
                              React.createElement("th", null, "DATE AND PLACE OF ENGAGEMENT"),
                              React.createElement("th", null, "DATE AND PLACE OF DISCHARGE"),
                              React.createElement("th", null, "GRADE (RANK)"),
                              React.createElement("th", null, "VOYAGE DESCRIPTION"),
                              React.createElement("th", null, "NAME OF COMPANY"),
                              React.createElement("th", null, "REMARK")
                            )
                          ),
                          React.createElement("tbody", null,
                            this.state.serviceRecords.map(function (r) {
                              var engage = r.engagement_date_place || r.embarkation_date || "-";
                              var disch = r.discharge_date_place || r.disembarkation_date || "-";
                              return React.createElement("tr", { key: r.id },
                                React.createElement("td", null, r.vessel_name || "-"),
                                React.createElement("td", null, r.gross_tonnage || "-"),
                                React.createElement("td", null, r.vessel_type || "-"),
                                React.createElement("td", null, r.imo_no || "-"),
                                React.createElement("td", null, engage),
                                React.createElement("td", null, disch),
                                React.createElement("td", null, r.position || "-"),
                                React.createElement("td", null, r.voyage_description || "-"),
                                React.createElement("td", null, r.company_name || "-"),
                                React.createElement("td", null, r.remark || "-")
                              );
                            })
                          )
                        )
                      ),
                  this.renderPagination()
                )
              )
            : null,

          /* ====== 6. SUB-PILL: Documents (Screenshot 1) ====== */
          topTab === "profile" && subTab === "documents"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "DOCUMENTS"),
                    React.createElement("div", { className: "mismo-search-bar" },
                      this.renderSearchWidget("documents", "Search Document", "Documents list refreshed."),
                      React.createElement("button", {
                        type: "button",
                        className: "btn btn-info btn-sm text-white font-weight-bold",
                        style: { fontSize: "11px" },
                        onClick: function () {
                          self.setState({
                            editingDocId: null,
                            docForm: { label: "", description: "", file_name: "" },
                            showDocUpload: true
                          });
                        }
                      }, "UPLOAD DOCUMENT"),
                      React.createElement("button", {
                        type: "button",
                        className: "btn btn-primary btn-sm font-weight-bold",
                        style: { fontSize: "11px" },
                        onClick: function () {
                          self.loadFromBrowserDB();
                          self.showToast("success", "Documents synced with Supabase.");
                        }
                      }, "SYNC")
                    )
                  ),
                  this.state.showDocUpload
                    ? React.createElement("div", {
                        className: "mismo-doc-modal-backdrop",
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-labelledby": "mismo-attach-doc-title",
                        onClick: function (ev) {
                          if (ev.target === ev.currentTarget) {
                            self.setState({ showDocUpload: false, editingDocId: null });
                          }
                        }
                      },
                        React.createElement("div", { className: "mismo-doc-modal-dialog" },
                          React.createElement("form", { onSubmit: this.handleAddDoc },
                            React.createElement("div", { className: "mismo-doc-modal-header" },
                              React.createElement("h5", { id: "mismo-attach-doc-title", className: "mismo-doc-modal-title" }, self.state.editingDocId ? "Edit Document" : "Attach Document"),
                              React.createElement("button", {
                                type: "button",
                                className: "mismo-doc-modal-close",
                                "aria-label": "Close",
                                onClick: function () { self.setState({ showDocUpload: false, editingDocId: null }); }
                              }, "\u00d7")
                            ),
                            React.createElement("div", { className: "mismo-doc-modal-body" },
                              React.createElement("div", { className: "form-group mb-3" },
                                React.createElement("label", null, "Label"),
                                React.createElement("input", {
                                  type: "text",
                                  value: this.state.docForm.label,
                                  onChange: function (ev) { self.setState({ docForm: Object.assign({}, self.state.docForm, { label: ev.target.value }) }); },
                                  className: "form-control"
                                })
                              ),
                              React.createElement("div", { className: "form-group mb-3" },
                                React.createElement("label", null, "Description"),
                                React.createElement("textarea", {
                                  rows: 3,
                                  value: this.state.docForm.description,
                                  onChange: function (ev) { self.setState({ docForm: Object.assign({}, self.state.docForm, { description: ev.target.value }) }); },
                                  className: "form-control"
                                })
                              ),
                              React.createElement("div", { className: "d-flex align-items-center flex-wrap", style: { gap: "10px" } },
                                React.createElement("button", {
                                  type: "button",
                                  className: "btn btn-primary mismo-doc-modal-attach-btn",
                                  onClick: function () {
                                    if (self.docFileInputRef.current) {
                                      self.docFileInputRef.current.click();
                                    }
                                  }
                                }, renderCloudUploadSvg("15"), self.state.editingDocId ? "Replace File" : "Attach File"),
                                React.createElement("input", {
                                  ref: this.docFileInputRef,
                                  type: "file",
                                  style: { display: "none" },
                                  onChange: function (ev) {
                                    var f = ev.target.files && ev.target.files[0];
                                    if (f) {
                                      self.setState({ docForm: Object.assign({}, self.state.docForm, { file_name: f.name, label: self.state.docForm.label || f.name }) });
                                    }
                                  }
                                }),
                                this.state.docForm.file_name
                                  ? React.createElement("span", { style: { fontSize: "12px", color: "#495057" } }, this.state.docForm.file_name)
                                  : null
                              )
                            ),
                            React.createElement("div", { className: "mismo-doc-modal-footer" },
                              React.createElement("button", { type: "submit", className: "btn btn-primary mismo-doc-modal-save-btn" }, self.state.editingDocId ? "Update" : "Save"),
                              React.createElement("button", {
                                type: "button",
                                className: "btn btn-light mismo-doc-modal-close-btn",
                                onClick: function () { self.setState({ showDocUpload: false, editingDocId: null }); }
                              }, "Close")
                            )
                          )
                        )
                      )
                    : null,
                  this.state.docPreviewItem
                    ? React.createElement("div", {
                        className: "mismo-doc-modal-backdrop",
                        role: "dialog",
                        "aria-modal": "true",
                        onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ docPreviewItem: null }); }
                      },
                        React.createElement("div", { className: "mismo-doc-modal-dialog", style: { maxWidth: "620px" } },
                          React.createElement("div", { className: "mismo-doc-modal-header" },
                            React.createElement("h5", { className: "mismo-doc-modal-title" }, self.state.docPreviewItem.label || "Document Preview"),
                            React.createElement("button", { type: "button", className: "mismo-doc-modal-close", "aria-label": "Close", onClick: function () { self.setState({ docPreviewItem: null }); } }, "\u00d7")
                          ),
                          React.createElement("div", { className: "mismo-doc-modal-body" },
                            self.state.docPreviewItem.file_data && self.state.docPreviewItem.file_data.indexOf("data:image/") === 0
                              ? React.createElement("img", { src: self.state.docPreviewItem.file_data, alt: self.state.docPreviewItem.label, className: "mismo-doc-preview-img" })
                              : React.createElement("div", { className: "p-4 bg-light text-center rounded" },
                                  renderDocFileSvg(),
                                  React.createElement("div", { className: "mt-2 font-weight-bold", style: { fontSize: "13px" } }, self.state.docPreviewItem.file_name || self.state.docPreviewItem.label),
                                  React.createElement("div", { className: "text-muted", style: { fontSize: "12px" } }, self.state.docPreviewItem.file_data ? "File ready for download." : "No file attachment uploaded.")
                                ),
                            self.state.docPreviewItem.description
                              ? React.createElement("p", { className: "mt-3 mb-0 text-muted", style: { fontSize: "12.5px" } }, self.state.docPreviewItem.description)
                              : null
                          ),
                          React.createElement("div", { className: "mismo-doc-modal-footer" },
                            self.state.docPreviewItem.file_data
                              ? React.createElement("a", {
                                  href: self.state.docPreviewItem.file_data,
                                  download: self.state.docPreviewItem.file_name || self.state.docPreviewItem.label || "document",
                                  className: "btn btn-primary mismo-doc-modal-save-btn"
                                }, "Download")
                              : null,
                            React.createElement("button", { type: "button", className: "btn btn-light mismo-doc-modal-close-btn", onClick: function () { self.setState({ docPreviewItem: null }); } }, "Close")
                          )
                        )
                      )
                    : null,
                  this.state.docDeleteConfirm
                    ? React.createElement("div", {
                        className: "mismo-doc-modal-backdrop",
                        role: "dialog",
                        "aria-modal": "true",
                        onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ docDeleteConfirm: null }); }
                      },
                        React.createElement("div", { className: "mismo-doc-modal-dialog", style: { maxWidth: "400px" } },
                          React.createElement("div", { className: "mismo-doc-modal-header" },
                            React.createElement("h5", { className: "mismo-doc-modal-title" }, "Delete Document"),
                            React.createElement("button", { type: "button", className: "mismo-doc-modal-close", "aria-label": "Close", onClick: function () { self.setState({ docDeleteConfirm: null }); } }, "\u00d7")
                          ),
                          React.createElement("div", { className: "mismo-doc-modal-body" },
                            React.createElement("p", { className: "mb-0", style: { fontSize: "13px", color: "#495057" } },
                              "Are you sure you want to remove \"" + (self.state.docDeleteConfirm.label || "this document") + "\"?"
                            )
                          ),
                          React.createElement("div", { className: "mismo-doc-modal-footer" },
                            React.createElement("button", {
                              type: "button",
                              className: "btn btn-danger",
                              style: { fontSize: "13px", padding: "6px 16px" },
                              onClick: function () {
                                var target = self.state.docDeleteConfirm;
                                self.setState({ docDeleteConfirm: null });
                                if (!target || !db || !user || typeof db.apiFetch !== "function") return;
                                db.apiFetch("/ste/document/" + encodeURIComponent(target.id), { method: "DELETE" }).then(function (res) {
                                  if (res.ok) {
                                    self.showToast("success", "Document removed.");
                                    self.setState({
                                      documents: (self.state.documents || []).filter(function (x) { return x.id !== target.id; })
                                    });
                                  } else {
                                    self.showToast("error", (res.data && res.data.message) || "Failed to remove document.");
                                  }
                                });
                              }
                            }, "Delete"),
                            React.createElement("button", { type: "button", className: "btn btn-light mismo-doc-modal-close-btn", onClick: function () { self.setState({ docDeleteConfirm: null }); } }, "Cancel")
                          )
                        )
                      )
                    : null,
                  filteredDocs.length === 0
                    ? React.createElement("div", { style: { minHeight: "220px" } })
                    : React.createElement("div", { className: "mismo-docs-grid" },
                        filteredDocs.map(function (d) {
                          var hasImg = d.file_data && d.file_data.indexOf("data:image/") === 0;
                          return React.createElement("div", { key: d.id, className: "mismo-doc-card" },
                            React.createElement("div", { className: "mismo-doc-thumb-box" },
                              hasImg
                                ? React.createElement("img", { src: d.file_data, alt: d.label || "Document", className: "mismo-doc-thumb-img" })
                                : React.createElement("div", { className: "mismo-doc-thumb-placeholder" },
                                    renderDocFileSvg(),
                                    React.createElement("span", null, d.file_name || d.label || "Document")
                                  ),
                              React.createElement("div", { className: "mismo-doc-card-actions" },
                                React.createElement("button", {
                                  type: "button",
                                  title: "View Document",
                                  "aria-label": "View Document",
                                  className: "mismo-doc-act-btn mismo-doc-act-view",
                                  onClick: function () { self.setState({ docPreviewItem: d }); }
                                }, renderDocEyeSvg()),
                                React.createElement("button", {
                                  type: "button",
                                  title: "Edit Document",
                                  "aria-label": "Edit Document",
                                  className: "mismo-doc-act-btn mismo-doc-act-edit",
                                  onClick: function () {
                                    self.setState({
                                      editingDocId: d.id,
                                      docForm: { label: d.label || "", description: d.description || "", file_name: d.file_name || "" },
                                      showDocUpload: true
                                    });
                                  }
                                }, renderDocPencilSvg()),
                                React.createElement("button", {
                                  type: "button",
                                  title: "Delete Document",
                                  "aria-label": "Delete Document",
                                  className: "mismo-doc-act-btn mismo-doc-act-del",
                                  onClick: function () { self.setState({ docDeleteConfirm: d }); }
                                }, renderDocTrashSvg())
                              )
                            ),
                            React.createElement("div", { className: "mismo-doc-card-title" }, d.label || d.file_name || "Document"),
                            React.createElement("div", { className: "mismo-doc-card-desc" }, d.description || "")
                          );
                        })
                      )
                )
              )
            : null,

          /* ====== 7. SUB-PILL: Certificates (Screenshot 3) ====== */
          topTab === "profile" && subTab === "certificates"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "CERTIFICATE"),
                    this.renderSearchWidget("certificates", "Keyword", "Certificates refreshed.")
                  ),
                  React.createElement("div", { className: "mismo-status-pills" },
                    ["Valid", "On Hold", "Spoiled", "Expired"].map(function (st) {
                      return React.createElement("button", {
                        key: st,
                        type: "button",
                        className: self.state.certStatusTab === st ? "active" : "",
                        onClick: function () { self.setState({ certStatusTab: st }); }
                      }, st);
                    })
                  ),
                  React.createElement("div", { className: "table-responsive" },
                    React.createElement("table", { className: "table table-sm mb-2 mismo-cert-table" },
                      React.createElement("thead", { className: "mismo-compact-thead" },
                        React.createElement("tr", null,
                          React.createElement("th", null, "CERTIFICATE NO"),
                          React.createElement("th", null, "NAME"),
                          React.createElement("th", null, "LIMITATION"),
                          React.createElement("th", null, "SERIAL NO"),
                          React.createElement("th", null, "DATE ISSUED"),
                          React.createElement("th", null, "DATE EXPIRED"),
                          React.createElement("th", null, "TYPE"),
                          React.createElement("th", null, "STATUS"),
                          React.createElement("th", null, "ACTION"),
                          React.createElement("th", null, "SIGNED CERTIFICATE")
                        )
                      ),
                      React.createElement("tbody", null,
                        filteredCerts.length === 0
                          ? React.createElement("tr", { className: "mismo-cert-empty-row" }, React.createElement("td", { colSpan: 10 }))
                          : filteredCerts.map(function (c) {
                              return React.createElement("tr", { key: c.id },
                                React.createElement("td", null, c.certificate_no || "-"),
                                React.createElement("td", null, c.name || "-"),
                                React.createElement("td", null, c.limitation || "-"),
                                React.createElement("td", null, c.serial_no || "-"),
                                React.createElement("td", null, c.date_issued || "-"),
                                React.createElement("td", null, c.date_expired || "-"),
                                React.createElement("td", null, c.type || "-"),
                                React.createElement("td", null, c.status || self.state.certStatusTab),
                                React.createElement("td", null, c.action || "-"),
                                React.createElement("td", null,
                                  c.signed_certificate_data
                                    ? React.createElement("a", {
                                        href: c.signed_certificate_data,
                                        download: c.signed_certificate_name || (c.certificate_no ? c.certificate_no + ".pdf" : "signed-certificate"),
                                        className: "btn btn-link btn-sm p-0"
                                      }, c.signed_certificate || "Download")
                                    : (c.signed_certificate || "-")
                                )
                              );
                            })
                      )
                    )
                  ),
                  this.renderPagination()
                )
              )
            : null,

          /* ====== 8. SUB-PILL: Training (Image 4 Exact Bordered Mixed-Case Layout) ====== */
          topTab === "profile" && subTab === "training"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-2 flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "TRAINING INFORMATION"),
                    this.renderSearchWidget("training", "Institution Name...", "Training records refreshed.")
                  ),
                  React.createElement("div", { className: "mismo-bordered-table-wrap" },
                    React.createElement("div", { className: "table-responsive" },
                      React.createElement("table", { className: "table table-sm mb-0" },
                        React.createElement("thead", { className: "mismo-mixed-thead" },
                          React.createElement("tr", null,
                            React.createElement("th", null, "Training Center"),
                            React.createElement("th", null, "Training"),
                            React.createElement("th", null, "Batch Number"),
                            React.createElement("th", null, "Date Completed")
                          )
                        ),
                        filteredTrainings.length > 0
                          ? React.createElement("tbody", null,
                              filteredTrainings.map(function (tr) {
                                return React.createElement("tr", { key: tr.id },
                                  React.createElement("td", null, tr.center || "-"),
                                  React.createElement("td", null, tr.course || "-"),
                                  React.createElement("td", null, tr.batch_no || "-"),
                                  React.createElement("td", null, tr.date_completed || "-")
                                );
                              })
                            )
                          : null
                      )
                    ),
                    filteredTrainings.length === 0 ? this.renderEmptyBox("No Record Found") : null
                  )
                )
              )
            : null,

          /* ====== 9. SUB-PILL: Assessment (Image 5 Exact Single-Line Buttons & Bordered Mixed-Case Table) ====== */
          topTab === "profile" && subTab === "assessment"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-2 flex-wrap", style: { gap: "8px" } },
                    React.createElement("div", { className: "d-flex align-items-center flex-wrap", style: { gap: "6px" } },
                      React.createElement("button", {
                        type: "button",
                        className: "mismo-assess-btn " + (this.state.assessmentMode === "THEORETICAL" ? "active" : "inactive"),
                        onClick: function () { self.setState({ assessmentMode: "THEORETICAL" }); }
                      }, "THEORETICAL EXAMINATION"),
                      React.createElement("button", {
                        type: "button",
                        className: "mismo-assess-btn " + (this.state.assessmentMode === "PRACTICAL" ? "active" : "inactive"),
                        onClick: function () { self.setState({ assessmentMode: "PRACTICAL" }); }
                      }, "PRACTICAL ASSESSMENT")
                    ),
                    this.renderSearchWidget("assessment", "Institution Name...", "Assessment records refreshed.")
                  ),
                  React.createElement("div", { className: "mismo-bordered-table-wrap" },
                    React.createElement("div", { className: "table-responsive" },
                      React.createElement("table", { className: "table table-sm mb-0" },
                        React.createElement("thead", { className: "mismo-mixed-thead" },
                          this.state.assessmentMode === "THEORETICAL"
                            ? React.createElement("tr", null,
                                React.createElement("th", null, "Level of Examination"),
                                React.createElement("th", null, "Initial Date of Exam"),
                                React.createElement("th", null, "Date Passed"),
                                React.createElement("th", null, "File")
                              )
                            : React.createElement("tr", null,
                                React.createElement("th", null, "Assessment / Competency"),
                                React.createElement("th", null, "Assessment Center"),
                                React.createElement("th", null, "Date Assessed"),
                                React.createElement("th", null, "Result / File")
                              )
                        ),
                        filteredAssessments.length > 0
                          ? React.createElement("tbody", null,
                              filteredAssessments.map(function (a) {
                                return React.createElement("tr", { key: a.id },
                                  React.createElement("td", null, a.level || "-"),
                                  React.createElement("td", null, a.initial_date || "-"),
                                  React.createElement("td", null, a.date_passed || "-"),
                                  React.createElement("td", null, a.file || "-")
                                );
                              })
                            )
                          : null
                      )
                    ),
                    filteredAssessments.length === 0 ? this.renderEmptyBox("No Record Found") : null
                  )
                )
              )
            : null,

          /* ====== 10. SUB-PILL: Select Transactions Launch Card (Modal handles transaction selection) ====== */
          topTab === "profile" && subTab === "select-transactions"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4 text-center" },
                  React.createElement("h6", { className: "mismo-card-title mb-3" }, "SELECT TRANSACTIONS"),
                  React.createElement("p", { className: "text-muted mb-3", style: { fontSize: "13px" } },
                    "Choose Examination, MARINA Professional License ID, Certification, or Legal Clearance."
                  ),
                  React.createElement("div", { className: "d-flex justify-content-center flex-wrap", style: { gap: "10px" } },
                    React.createElement("button", {
                      type: "button",
                      onClick: this.openSelectTxModal,
                      className: "btn btn-success btn-sm"
                    }, renderPlusListSvg(), "Select Transactions"),
                    React.createElement("a", {
                      href: "/main/application",
                      onClick: this.goTo("/main/application"),
                      className: "btn btn-secondary btn-sm"
                    }, "View Application History")
                  )
                )
              )
            : null,

          /* ====== 11. SUB-PILL: Application History (Screenshot 4) ====== */
          topTab === "profile" && subTab === "application"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom" },
                    React.createElement("h6", { className: "mismo-card-title" }, "APPLICATION HISTORY")
                  ),
                  this.state.applications.length === 0
                    ? React.createElement("div", null,
                        this.renderEmptyBox("No Record Found"),
                        React.createElement("div", { className: "text-center pb-3" },
                          React.createElement("button", { type: "button", onClick: this.openSelectTxModal, className: "btn btn-success btn-sm" }, renderPlusListSvg(), "Select Transactions")
                        )
                      )
                    : React.createElement("div", null,
                        this.state.applications.map(function (item) {
                          var payStatus = item.payment_status || "UNPAID";
                          var badgeClass = payStatus === "PAID" ? "badge-success" : payStatus === "CANCELLED" ? "badge-primary" : "badge-warning";
                          var isExpanded = self.state.expandedAppId === item.id;
                          return React.createElement("div", { key: item.id, className: "mismo-app-card" },
                            React.createElement("button", {
                              type: "button",
                              className: "btn btn-primary btn-sm",
                              style: { fontSize: "11px" },
                              onClick: function () { self.setState({ expandedAppId: isExpanded ? null : item.id }); }
                            }, "View Details >"),
                            React.createElement("div", { className: "mismo-app-grid" },
                              React.createElement("div", null,
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Transaction Date:"), React.createElement("span", null, item.transaction_date || "-")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Transaction Name:"), React.createElement("span", null, item.transaction_name || item.certificate_type || "-")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Transaction Type:"), React.createElement("span", null, item.transaction_type || "REGULAR")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Transaction Category:"), React.createElement("span", null, item.transaction_category || item.application_type || "ISSUANCE")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Transaction Document:"), React.createElement("span", null, item.transaction_document || "-")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Appointment Date:"), React.createElement("span", null, item.appointment_date || "-"))
                              ),
                              React.createElement("div", null,
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Amount:"), React.createElement("span", null, item.amount || "250.00")),
                                React.createElement("div", { className: "mismo-app-kv" },
                                  React.createElement("span", null, "Payment Status:"),
                                  React.createElement("span", { className: "badge " + badgeClass, style: { fontSize: "10px", padding: "4px 8px" } }, payStatus)
                                ),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Payment Channel:"), React.createElement("span", null, item.payment_channel || "-")),
                                React.createElement("div", { className: "mismo-app-kv" }, React.createElement("span", null, "Branch:"), React.createElement("span", null, item.branch || "-"))
                              )
                            ),
                            isExpanded
                              ? React.createElement("div", { className: "mt-3 p-3 bg-light border rounded" },
                                  React.createElement("div", { className: "small mb-2" },
                                    React.createElement("strong", null, "Transaction Ref: "), item.txn_no, " | ",
                                    React.createElement("strong", null, "Status: "), item.status
                                  ),
                                  payStatus === "UNPAID"
                                    ? React.createElement("div", { className: "d-flex", style: { gap: "8px" } },
                                        React.createElement("button", { type: "button", className: "btn btn-success btn-sm", onClick: self.handleMarkPaidApplication(item.id) }, "Record Payment"),
                                        React.createElement("button", { type: "button", className: "btn btn-danger btn-sm", onClick: self.handleCancelApplication(item.id) }, "Cancel Application")
                                      )
                                    : null
                                )
                              : null,
                            React.createElement("div", { className: "mismo-app-notice" }, item.remarks || ("Application " + item.txn_no + " (" + payStatus + ")"))
                          );
                        }),
                        this.renderPagination()
                      )
                )
              )
            : null,

          /* ====== 12. Change Password (from User Dropdown Screenshot 9) ====== */
          topTab === "profile" && subTab === "change-password"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("h6", { className: "mismo-card-title mb-3" }, "CHANGE PASSWORD"),
                  React.createElement("form", { onSubmit: this.handleSavePassword, style: { maxWidth: "420px" } },
                    React.createElement("div", { className: "form-group" },
                      React.createElement("label", null, "Current Password"),
                      React.createElement("input", { type: "password", value: this.state.pwForm.current_password, onChange: function (ev) { self.setState({ pwForm: Object.assign({}, self.state.pwForm, { current_password: ev.target.value }) }); }, className: "form-control", required: true })
                    ),
                    React.createElement("div", { className: "form-group" },
                      React.createElement("label", null, "New Password"),
                      React.createElement("input", { type: "password", value: this.state.pwForm.password, onChange: function (ev) { self.setState({ pwForm: Object.assign({}, self.state.pwForm, { password: ev.target.value }) }); }, className: "form-control", required: true })
                    ),
                    React.createElement("div", { className: "form-group" },
                      React.createElement("label", null, "Confirm New Password"),
                      React.createElement("input", { type: "password", value: this.state.pwForm.confirm_password, onChange: function (ev) { self.setState({ pwForm: Object.assign({}, self.state.pwForm, { confirm_password: ev.target.value }) }); }, className: "form-control", required: true })
                    ),
                    React.createElement("button", { type: "submit", className: "btn btn-primary btn-sm" }, "Update Password")
                  )
                )
              )
            : null,

          /* ====== 13. MAIN TAB: SLOT LOCATOR (Screenshot 11) ====== */
          topTab === "slot-locator"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("h6", { className: "mismo-card-title pb-3 mb-3 border-bottom" }, "SLOT LOCATOR"),
                  React.createElement("div", { className: "row mb-3" },
                    React.createElement("div", { className: "col-md-6 form-group" },
                      React.createElement("label", { className: "small font-weight-bold text-muted" }, "Transaction Type"),
                      React.createElement("div", { className: "input-group input-group-sm" },
                        React.createElement("select", {
                          value: this.state.slotTransactionId,
                          onChange: function (ev) { self.setState({ slotTransactionId: ev.target.value, selectedSlotDate: "" }); },
                          className: "form-control"
                        },
                          React.createElement("option", { value: "" }, "Transaction Types"),
                          transactions.map(function (tItem) {
                            return React.createElement("option", { key: tItem.id, value: tItem.id }, tItem.name);
                          })
                        ),
                        this.state.slotTransactionId
                          ? React.createElement("div", { className: "input-group-append" },
                              React.createElement("button", { type: "button", className: "btn btn-outline-secondary", onClick: function () { self.setState({ slotTransactionId: "", selectedSlotDate: "" }); } }, "\u00d7")
                            )
                          : null
                      )
                    ),
                    React.createElement("div", { className: "col-md-6 form-group" },
                      React.createElement("label", { className: "small font-weight-bold text-muted" }, "Select Branch"),
                      React.createElement("div", { className: "input-group input-group-sm" },
                        React.createElement("select", {
                          value: this.state.slotBranchId,
                          onChange: function (ev) { self.setState({ slotBranchId: ev.target.value, selectedSlotDate: "" }); },
                          className: "form-control"
                        },
                          React.createElement("option", { value: "" }, "MARINA BRANCHES"),
                          branches.map(function (b) {
                            return React.createElement("option", { key: b.id, value: b.id }, b.name);
                          })
                        ),
                        this.state.slotBranchId
                          ? React.createElement("div", { className: "input-group-append" },
                              React.createElement("button", { type: "button", className: "btn btn-outline-secondary", onClick: function () { self.setState({ slotBranchId: "", selectedSlotDate: "" }); } }, "\u00d7")
                            )
                          : null
                      )
                    )
                  ),

                  React.createElement("div", { className: "mismo-cal-toolbar" },
                    React.createElement("div", { className: "mismo-cal-btn-group" },
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(0) }, "today"),
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(-1) }, "back"),
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(1) }, "next")
                    ),
                    React.createElement("div", { className: "small font-weight-bold text-secondary" }, calTitle)
                  ),

                  React.createElement("table", { className: "mismo-cal-table" },
                    React.createElement("thead", null,
                      React.createElement("tr", null, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(function (day) { return React.createElement("th", { key: day }, day); }))
                    ),
                    React.createElement("tbody", null,
                      calWeeks.map(function (week, wIdx) {
                        return React.createElement("tr", { key: wIdx },
                          week.map(function (cellDate, dIdx) {
                            var isCurrMonth = cellDate.getMonth() === self.state.calMonth;
                            var iso = toIsoDate(cellDate);
                            var isToday = iso === todayIso;
                            var isWeekday = cellDate.getDay() !== 0 && cellDate.getDay() !== 6;
                            var showSlots = isCurrMonth && isWeekday && self.state.slotBranchId && self.state.slotTransactionId;
                            var amSlots = showSlots ? (14 + ((cellDate.getDate() * 3 + Number(self.state.slotBranchId)) % 22)) : 0;
                            var pmSlots = showSlots ? (10 + ((cellDate.getDate() * 5 + Number(self.state.slotTransactionId)) % 18)) : 0;

                            return React.createElement("td", {
                              key: dIdx,
                              className: (!isCurrMonth ? "mismo-cal-off " : "") + (isToday ? "mismo-cal-today " : "") + (showSlots ? "mismo-cal-clickable" : ""),
                              onClick: showSlots ? function () { self.setState({ selectedSlotDate: iso }); } : undefined
                            },
                              String(cellDate.getDate()).padStart(2, "0"),
                              showSlots
                                ? React.createElement("span", { className: "mismo-cal-badge mismo-cal-badge-green" }, "AM:" + amSlots + " PM:" + pmSlots)
                                : null
                            );
                          })
                        );
                      })
                    )
                  ),

                  this.state.selectedSlotDate
                    ? React.createElement("div", { className: "mt-3 p-3 bg-light border rounded d-flex justify-content-between align-items-center flex-wrap", style: { gap: "8px" } },
                        React.createElement("span", { className: "small font-weight-bold" }, "Selected Date: " + this.state.selectedSlotDate),
                        React.createElement("div", { className: "d-flex", style: { gap: "8px" } },
                          React.createElement("button", { type: "button", className: "btn btn-primary btn-sm", onClick: this.handleBookSlotDate(this.state.selectedSlotDate, "08:00 AM - 12:00 PM") }, "Book AM Slot"),
                          React.createElement("button", { type: "button", className: "btn btn-success btn-sm", onClick: this.handleBookSlotDate(this.state.selectedSlotDate, "01:00 PM - 05:00 PM") }, "Book PM Slot")
                        )
                      )
                    : null,

                  this.state.appointments.length > 0
                    ? React.createElement("div", { className: "mt-4" },
                        React.createElement("div", { className: "mismo-section-heading" }, "Your Reserved Slots"),
                        React.createElement("table", { className: "table table-striped table-sm mb-0" },
                          React.createElement("thead", { className: "mismo-compact-thead" },
                            React.createElement("tr", null, React.createElement("th", null, "Ref No."), React.createElement("th", null, "Transaction"), React.createElement("th", null, "Branch"), React.createElement("th", null, "Date & Time"), React.createElement("th", null, "Status"))
                          ),
                          React.createElement("tbody", null,
                            this.state.appointments.map(function (a) {
                              return React.createElement("tr", { key: a.id },
                                React.createElement("td", null, React.createElement("strong", null, a.reference_no)),
                                React.createElement("td", null, a.transaction_type),
                                React.createElement("td", null, a.branch),
                                React.createElement("td", null, a.schedule_date + " (" + a.slot_period + ")"),
                                React.createElement("td", null, React.createElement("span", { className: "badge badge-success" }, a.status))
                              );
                            })
                          )
                        )
                      )
                    : null
                )
              )
            : null,

          /* ====== 14. MAIN TAB: EXAM SCHEDULES (Image 5) ====== */
          topTab === "exam-schedules"
            ? React.createElement("div", { className: "card border-0 shadow-sm" },
                React.createElement("div", { className: "card-body p-4" },
                  React.createElement("div", { className: "d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom flex-wrap", style: { gap: "8px" } },
                    React.createElement("h6", { className: "mismo-card-title" }, "EXAMINATION SCHEDULES"),
                    React.createElement("a", {
                      href: "/main",
                      onClick: this.goTo("/main"),
                      className: "btn btn-sm text-white font-weight-bold",
                      style: { fontSize: "11px", backgroundColor: "#fd7e14", borderColor: "#fd7e14", padding: "5px 12px" }
                    }, "Back")
                  ),
                  React.createElement("div", { className: "mismo-exam-toolbar" },
                    React.createElement("div", { className: "mismo-cal-btn-group" },
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(0) }, "today"),
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(-1) }, "back"),
                      React.createElement("button", { type: "button", onClick: this.shiftCalendarMonth(1) }, "next")
                    ),
                    React.createElement("div", { className: "mismo-exam-month-title" }, calTitle),
                    React.createElement("div", null)
                  ),
                  React.createElement("div", { className: "mismo-exam-cal-wrap" },
                    React.createElement("table", { className: "mismo-exam-cal-table" },
                      React.createElement("thead", null,
                        React.createElement("tr", null, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(function (day) { return React.createElement("th", { key: day }, day); }))
                      ),
                      React.createElement("tbody", null,
                        calWeeks.map(function (week, wIdx) {
                          return React.createElement("tr", { key: wIdx },
                            week.map(function (cellDate, dIdx) {
                              var isCurrMonth = cellDate.getMonth() === self.state.calMonth;
                              var iso = toIsoDate(cellDate);
                              var dayStr = String(cellDate.getDate()).padStart(2, "0");
                              var isToday = iso === todayIso;
                              var daySlots = examByDate[iso] || [];
                              var primarySlot = daySlots[0] || null;
                              var extraCount = primarySlot ? (Math.max(0, daySlots.length - 1) + (parseInt(primarySlot.more_count, 10) || 0)) : 0;
                              var venueKey = primarySlot ? String(primarySlot.venue || "MANILA").toUpperCase() : "";
                              var venueCls = venueKey.indexOf("MANILA") > -1
                                ? "mismo-exam-ev-manila"
                                : venueKey.indexOf("CEBU") > -1
                                  ? "mismo-exam-ev-cebu"
                                  : venueKey.indexOf("DAVAO") > -1
                                    ? "mismo-exam-ev-davao"
                                    : "mismo-exam-ev-iloilo";
                              return React.createElement("td", {
                                key: dIdx,
                                className: (!isCurrMonth ? "mismo-cal-off " : "") + (isToday ? "mismo-cal-today" : "")
                              },
                                React.createElement("div", { className: "mismo-exam-day-num" }, dayStr),
                                primarySlot
                                  ? React.createElement("button", {
                                      type: "button",
                                      className: "mismo-exam-ev " + venueCls,
                                      onClick: function () { self.setState({ examModalDate: iso }); }
                                    },
                                      React.createElement("div", null, primarySlot.period_time || "8 - 12 AM"),
                                      React.createElement("div", null, "Slot " + (primarySlot.available != null ? primarySlot.available : 0) + " " + (primarySlot.category || "REGULAR")),
                                      React.createElement("div", null, primarySlot.department || "ENGINE"),
                                      React.createElement("div", null, primarySlot.venue || "MANILA")
                                    )
                                  : null,
                                extraCount > 0
                                  ? React.createElement("button", {
                                      type: "button",
                                      className: "mismo-exam-more",
                                      onClick: function () { self.setState({ examModalDate: iso }); }
                                    }, "+" + extraCount + " more")
                                  : null
                              );
                            })
                          );
                        })
                      )
                    )
                  ),
                  this.state.examModalDate
                    ? (function () {
                        var modalSlots = examByDate[self.state.examModalDate] || [];
                        return React.createElement("div", {
                          className: "mismo-doc-modal-backdrop",
                          role: "dialog",
                          "aria-modal": "true",
                          onClick: function (ev) { if (ev.target === ev.currentTarget) self.setState({ examModalDate: null }); }
                        },
                          React.createElement("div", { className: "mismo-doc-modal-dialog" },
                            React.createElement("div", { className: "mismo-doc-modal-header" },
                              React.createElement("h5", { className: "mismo-doc-modal-title" }, "Examination Schedules — " + self.state.examModalDate),
                              React.createElement("button", { type: "button", className: "mismo-doc-modal-close", onClick: function () { self.setState({ examModalDate: null }); } }, "\u00d7")
                            ),
                            React.createElement("div", { className: "mismo-doc-modal-body" },
                              modalSlots.map(function (slot, sIdx) {
                                var vk = String(slot.venue || "").toUpperCase();
                                var badgeCls = vk.indexOf("MANILA") > -1 ? "adm-venue-manila" : vk.indexOf("CEBU") > -1 ? "adm-venue-cebu" : vk.indexOf("DAVAO") > -1 ? "adm-venue-davao" : "adm-venue-iloilo";
                                return React.createElement("div", { key: slot.id || sIdx, className: "p-3 mb-2 border rounded d-flex justify-content-between align-items-center flex-wrap", style: { gap: "8px", background: "#f8fafc" } },
                                  React.createElement("div", null,
                                    React.createElement("div", { className: "font-weight-bold text-dark", style: { fontSize: "13px" } }, (slot.department || "ENGINE") + " · " + (slot.period_time || "8 - 12 AM")),
                                    React.createElement("div", { className: "text-muted", style: { fontSize: "12px" } }, "Slot " + (slot.available != null ? slot.available : 0) + " " + (slot.category || "REGULAR"))
                                  ),
                                  React.createElement("span", { className: "adm-venue-pill " + badgeCls }, slot.venue || "MANILA")
                                );
                              })
                            ),
                            React.createElement("div", { className: "mismo-doc-modal-footer" },
                              React.createElement("button", { type: "button", className: "btn btn-light mismo-doc-modal-close-btn", onClick: function () { self.setState({ examModalDate: null }); } }, "Close")
                            )
                          )
                        );
                      })()
                    : null
                )
              )
            : null,

          /* ====== 15. MAIN TAB: CONTACT US (Screenshot 12) ====== */
          topTab === "contact-us"
            ? React.createElement("div", { className: "row" },
                React.createElement("div", { className: "col-md-4 col-lg-3 mb-3" },
                  React.createElement("div", { className: "mismo-contact-sidebar shadow-sm" },
                    React.createElement("h6", null, "Our Location"),
                    React.createElement("p", { className: "mb-3" },
                      React.createElement("strong", null, "\uD83D\uDCCD "),
                      "MARINA Building, Bonifacio Drive cor. 20th Street, Port Area, Manila"
                    ),
                    React.createElement("div", { className: "mismo-contact-item" },
                      React.createElement("div", { className: "mb-1 font-weight-bold" }, "For general concerns (MON TO FRI 8:00AM TO 5:00PM)"),
                      React.createElement("div", null, "\u2709 ", React.createElement("a", { href: "mailto:pid_stcw@marina.gov.ph" }, "pid_stcw@marina.gov.ph")),
                      React.createElement("div", { className: "mt-1 font-weight-bold" }, "\u260E (02)-8240-9950")
                    ),
                    React.createElement("div", { className: "mismo-contact-item" },
                      React.createElement("div", { className: "mb-1 font-weight-bold" }, "FOR EXAMINATION RELATED (MON TO FRI 8:00AM TO 5:00PM)"),
                      React.createElement("div", null, "\u2709 ", React.createElement("a", { href: "mailto:stcwo_ead@marina.gov.ph" }, "stcwo_ead@marina.gov.ph")),
                      React.createElement("div", { className: "mt-1 font-weight-bold" }, "\u260E 02 8526-1049")
                    ),
                    React.createElement("div", { className: "mismo-contact-item" },
                      React.createElement("div", { className: "mb-1 font-weight-bold" }, "FOR CERTIFICATION RELATED (MON TO FRI 8:00AM TO 5:00PM)"),
                      React.createElement("div", null, "\u2709 ", React.createElement("a", { href: "mailto:stcw_cert@marina.gov.ph" }, "stcw_cert@marina.gov.ph")),
                      React.createElement("div", { className: "mt-1 font-weight-bold" }, "\u260E 02 8536-5175")
                    ),
                    React.createElement("div", { className: "mismo-contact-item" },
                      React.createElement("div", { className: "mb-1 font-weight-bold" }, "For account retrieval and payment concerns (MON TO FRI 8:00AM TO 5:00PM)"),
                      React.createElement("div", null, "\u2709 ", React.createElement("a", { href: "mailto:srnconcerns@mail.marina.gov.ph" }, "srnconcerns@mail.marina.gov.ph"))
                    )
                  )
                ),
                React.createElement("div", { className: "col-md-8 col-lg-9 mb-3" },
                  React.createElement("div", { className: "card border-0 shadow-sm overflow-hidden" },
                    React.createElement("iframe", {
                      title: "Maritime Industry Authority (MARINA) - Central Office Map",
                      src: "https://maps.google.com/maps?q=Maritime%20Industry%20Authority%20MARINA%20Bonifacio%20Drive%20Port%20Area%20Manila&t=&z=15&ie=UTF8&iwloc=&output=embed",
                      style: { border: 0, width: "100%", height: "440px", display: "block" },
                      loading: "lazy"
                    })
                  )
                )
              )
            : null
        ),
        this.state.showSelectTxModal ? this.renderSelectTransactionModal() : null
      );
    };

    t.default = withRouter(connect(function (state) {
      return {
        isAuthenticated: state.auth.get("isAuthenticated"),
        reduxProfile: state.profile && state.profile.get("profile")
      };
    })(MainPortalPage));
  }
}]);
