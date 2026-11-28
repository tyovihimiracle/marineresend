(window.webpackJsonp = window.webpackJsonp || []).push([[66], {
  593: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    var connect = n(60).b;
    var Redirect = n(174).a;
    var withRouter = n(176).a;
    var history = n(62).a;
    var AUTH = n(9);
    var LOGO = "/static/media/marina-logo.png";

    var DATE_SLOTS = [0, 1, 3, 4, 6, 7, 8, 9];

    function maskFromDigits(digits) {
      var d = String(digits || "").replace(/\D/g, "").slice(0, 8);
      var arr = [" ", " ", "/", " ", " ", "/", " ", " ", " ", " "];
      for (var i = 0; i < d.length; i++) {
        arr[DATE_SLOTS[i]] = d.charAt(i);
      }
      return arr.join("");
    }

    function caretPosForDigits(len) {
      if (len >= 8) return 10;
      return DATE_SLOTS[Math.max(0, len)];
    }

    function isValidBirthDate(str) {
      var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(str || "").trim());
      if (!m) return false;
      var mo = Number(m[1]);
      var dy = Number(m[2]);
      var yr = Number(m[3]);
      if (mo < 1 || mo > 12 || dy < 1 || dy > 31 || yr < 1900 || yr > new Date().getFullYear()) {
        return false;
      }
      return true;
    }

    function renderTermsModal(onAgree, onCancel) {
      return React.createElement("div", {
        role: "dialog",
        "aria-modal": "true",
        style: {
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
          backgroundColor: "rgba(255, 255, 255, 0.62)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px"
        }
      },
        React.createElement("div", {
          style: {
            width: "100%",
            maxWidth: "485px",
            backgroundColor: "#ffffff",
            borderRadius: "4px",
            border: "1px solid #d9dee3",
            boxShadow: "0 8px 28px rgba(0, 0, 0, 0.14)",
            overflow: "hidden",
            textAlign: "left"
          }
        },
          React.createElement("div", {
            style: {
              padding: "16px 20px",
              borderBottom: "1px solid #dee2e6"
            }
          },
            React.createElement("h4", {
              style: {
                margin: 0,
                fontSize: "23px",
                fontWeight: "400",
                color: "#2c3e50"
              }
            }, "Terms And Conditions")
          ),
          React.createElement("div", {
            style: {
              padding: "16px 20px",
              maxHeight: "66vh",
              overflowY: "auto",
              fontSize: "13px",
              lineHeight: "1.55",
              color: "#34495e"
            }
          },
            React.createElement("p", null,
              "Welcome to the ",
              React.createElement("strong", null, "MARINA ONLINE APPOINTMENT SYSTEM"),
              ". In the interest of providing you better service, we are glad to announce the availability of Online Appointment System. Your use of this system means that you agree with the terms and conditions as defined below. We may update or modify the TERMS AND CONDITIONS in our sole discretion from time to time without notice to you and that your continued use of the Service after such modification will constitute your acceptance."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "DESCRIPTION OF SERVICE"),
            React.createElement("p", null,
              "The aim of this Service is to expedite the terms of payment of applicants who wants to avail MARINA-STCW related transactions."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "PRIVACY"),
            React.createElement("p", null,
              "The information that can be gathered in this site will be treated as highly confidential. MARINA may use your contact information in order to send e-mail or other communications regarding your applications or updates about this service. We may also use your data for statistics, summaries, research and studies for development of new markets and standards."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "SECURITY POLICY"),
            React.createElement("p", { style: { fontWeight: "600", marginBottom: "4px" } }, "Security Systems"),
            React.createElement("p", null,
              "MARINA Integrated Seafarers Management Online (MISMO) System deploys intrusion detection systems, firewalls, encryption systems such as 256-bit Secure Sockets Layer (SSL) and other internal controls which are meant to safeguard, physically and logically, all our servers and information systems, including the data stored in these systems. Furthermore, it has an in house Databank and Network Management Division that secures the maintenance of the whole facility."
            ),
            React.createElement("p", { style: { fontWeight: "600", marginBottom: "4px" } }, "Website Authentication"),
            React.createElement("p", null,
              "MARINA Integrated Seafarers Management Online (MISMO) System is secure, Digital Certificates is installed and running. The browser address bar is Green authenticates that surfing on this site is secured."
            ),
            React.createElement("p", { style: { fontWeight: "600", marginBottom: "4px" } }, "Email"),
            React.createElement("p", null,
              "Online appointment transactions will generate a corresponding email which will be sent to applicants personal email address. MARINA encourages applicants to continually check and verify their email to assure that all payment transactions are in order."
            ),
            React.createElement("p", { style: { fontWeight: "600", marginBottom: "4px" } }, "Password Protection"),
            React.createElement("p", null,
              "All applicants visiting the MARINA Integrated Seafarers Management Online (MISMO) System pass through the Log-in authentication process. It is advised to keep password confidential at all times by not writing or divulging it to anyone. Change password frequently, or change it immediately once password has been compromised. The system has a lock-out policy for accounts that reached the maximum failed attempts."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "AVAILABILITY OF SERVICE"),
            React.createElement("p", null,
              "While the MARINA Integrated Seafarers Management Online (MISMO) System is available twenty-four (24) hours a day, seven (7) days a week, service may not be available at certain times due to designated service periods, maintenance, computer, telecommunication, electrical or network failure and/or any other reasons beyond the control of MARINA."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "REGISTRATION OBLIGATIONS"),
            React.createElement("p", null,
              "In consideration of your use of the MARINA Integrated Seafarers Management Online (MISMO) System, you agree to provide true, accurate, current and complete information about yourself as prompted by the registration form, and maintain and promptly update your personal information to keep it true, accurate, current and complete."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "PASSWORD USAGE"),
            React.createElement("p", null,
              "You are responsible for maintaining the confidentiality of your password and account, and are fully responsible for all activities that occur under your password or account."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "DISCLAIMER OF WARRANTIES"),
            React.createElement("p", null,
              "Your use of the Service is at your sole risk. The Service is provided on an \"AS IS\" and \"AS AVAILABLE\" basis without warranties of any kind, whether express or implied."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "FORFEITURE OF FEES"),
            React.createElement("p", null,
              "All fees paid for confirmed online appointment transactions are subject to applicable MARINA rules and regulations. No-show on the scheduled appointment date or submission of invalid or fraudulent documents may result in forfeiture of fees."
            ),
            React.createElement("h6", { style: { fontWeight: "700", color: "#2c3e50", fontSize: "13px", marginTop: "14px", marginBottom: "6px" } }, "VIOLATIONS"),
            React.createElement("p", null,
              "Please report any violations of these Terms and Conditions to the MARINA-STCW Office or through the official Contact Us channels."
            ),
            React.createElement("p", { style: { fontWeight: "600", marginTop: "14px", marginBottom: 0 } },
              "I HEREBY AGREE AND ACCEPT THE TERMS AND CONDITIONS STATED ABOVE."
            )
          ),
          React.createElement("div", {
            style: {
              padding: "12px 20px",
              borderTop: "1px solid #dee2e6",
              display: "flex",
              justifyContent: "flex-end",
              gap: "6px",
              backgroundColor: "#ffffff"
            }
          },
            React.createElement("button", {
              type: "button",
              onClick: onAgree,
              className: "btn btn-primary",
              style: { boxShadow: "none", fontSize: "13.5px", padding: "7px 14px" }
            }, "Agree"),
            React.createElement("button", {
              type: "button",
              onClick: onCancel,
              className: "btn btn-light",
              style: {
                boxShadow: "none",
                fontSize: "13.5px",
                padding: "7px 14px",
                backgroundColor: "#f8f9fa",
                borderColor: "#e2e6ea",
                color: "#007bff"
              }
            }, "Cancel")
          )
        )
      );
    }

    function RegisterNewPage(props) {
      React.Component.call(this, props);
      var prefillEmail = (props.location && props.location.state && props.location.state.email) || "";
      this.state = {
        first_name: "",
        middle_name: "",
        last_name: "",
        email: prefillEmail,
        gender: "",
        birth_date: "",
        birthDigits: "",
        birthFocused: false,
        password: "",
        password_confirmation: "",
        term_condition: false,
        showTermsModal: false,
        captchaToken: "",
        recaptchaError: "",
        errorMsg: "",
        submitting: false
      };

      var self = this;
      this.birthInputRef = React.createRef ? React.createRef() : null;
      this.recaptchaRef = React.createRef ? React.createRef() : null;
      this.recaptchaWidgetId = null;
      this.recaptchaLoading = false;

      this.setBirthCaret = function (digitCount) {
        var pos = caretPosForDigits(digitCount);
        window.setTimeout(function () {
          var el = self.birthInputRef && self.birthInputRef.current;
          if (el && typeof el.setSelectionRange === "function" && document.activeElement === el) {
            try { el.setSelectionRange(pos, pos); } catch (_) {}
          }
        }, 0);
      };

      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          history.push(path);
        };
      };

      this.handleBirthFocus = function () {
        self.setState({ birthFocused: true });
        self.setBirthCaret(self.state.birthDigits.length);
      };

      this.handleBirthBlur = function () {
        self.setState({ birthFocused: false });
      };

      this.handleBirthKeyDown = function (ev) {
        if (ev.key === "Backspace") {
          ev.preventDefault();
          var nextDigits = self.state.birthDigits.slice(0, -1);
          self.setState({
            birthDigits: nextDigits,
            birth_date: nextDigits.length === 8 ? maskFromDigits(nextDigits) : "",
            errorMsg: ""
          });
          self.setBirthCaret(nextDigits.length);
        }
      };

      this.handleInput = function (ev) {
        var target = ev.target;
        var val = target.value;
        if (target.name === "birth_date") {
          var nextDigits = String(val || "").replace(/\D/g, "").slice(0, 8);
          self.setState({
            birthDigits: nextDigits,
            birth_date: nextDigits.length === 8 ? maskFromDigits(nextDigits) : maskFromDigits(nextDigits).trim(),
            errorMsg: ""
          });
          self.setBirthCaret(nextDigits.length);
          return;
        }
        var patch = {};
        patch[target.name] = val;
        patch.errorMsg = "";
        self.setState(patch);
      };

      this.resetRecaptchaWidget = function () {
        self.setState({ captchaToken: "" });
        if (self.recaptchaWidgetId !== null && window.grecaptcha && typeof window.grecaptcha.reset === "function") {
          try { window.grecaptcha.reset(self.recaptchaWidgetId); } catch (_) {}
        }
      };

      this.ensureRecaptchaScript = function () {
        if (document.querySelector('script[src*="recaptcha/api.js"]')) return;
        var sc = document.createElement("script");
        sc.src = "https://www.google.com/recaptcha/api.js?onload=initRecaptcha&render=explicit";
        sc.async = true;
        sc.defer = true;
        document.head.appendChild(sc);
      };

      this.renderRecaptchaWidget = function (siteKey) {
        var container = self.recaptchaRef && self.recaptchaRef.current;
        if (!container || !self.state.term_condition) return;
        if (self.recaptchaWidgetId !== null) return;
        if (!window.grecaptcha || typeof window.grecaptcha.render !== "function") return;
        try {
          container.innerHTML = "";
          self.recaptchaWidgetId = window.grecaptcha.render(container, {
            sitekey: siteKey,
            theme: "dark",
            callback: function (token) {
              self.setState({ captchaToken: token || "", recaptchaError: "", errorMsg: "" });
            },
            "expired-callback": function () {
              self.setState({ captchaToken: "" });
            },
            "error-callback": function () {
              self.setState({ captchaToken: "", recaptchaError: "reCAPTCHA failed to load. Please refresh and try again." });
            }
          });
        } catch (err) {
          self.setState({ recaptchaError: "Unable to initialize reCAPTCHA." });
        }
      };

      this.ensureRecaptchaRendered = function () {
        if (!self.state.term_condition || self.recaptchaWidgetId !== null || self.recaptchaLoading) return;
        self.recaptchaLoading = true;
        self.ensureRecaptchaScript();

        var getSiteKeyPromise = window.__MARINA_RECAPTCHA_SITE_KEY__
          ? Promise.resolve(window.__MARINA_RECAPTCHA_SITE_KEY__)
          : window.fetch("/api/recaptcha-config")
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) {
                var key = (d && d.siteKey) ? String(d.siteKey) : "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
                window.__MARINA_RECAPTCHA_SITE_KEY__ = key;
                return key;
              })
              .catch(function () {
                return "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
              });

        getSiteKeyPromise.then(function (siteKey) {
          var attempts = 0;
          var timer = window.setInterval(function () {
            attempts += 1;
            if (!self.state.term_condition) {
              window.clearInterval(timer);
              self.recaptchaLoading = false;
              return;
            }
            if (window.grecaptcha && typeof window.grecaptcha.render === "function") {
              window.clearInterval(timer);
              self.recaptchaLoading = false;
              self.renderRecaptchaWidget(siteKey);
            } else if (attempts >= 65) {
              window.clearInterval(timer);
              self.recaptchaLoading = false;
              self.setState({ recaptchaError: "reCAPTCHA could not load. Please check your connection and refresh." });
            }
          }, 150);
        });
      };

      this.handleTermsClick = function (ev) {
        if (ev) ev.preventDefault();
        if (self.state.term_condition) {
          self.recaptchaWidgetId = null;
          self.recaptchaLoading = false;
          self.setState({ term_condition: false, captchaToken: "", recaptchaError: "" });
        } else {
          self.setState({ showTermsModal: true, errorMsg: "" });
        }
      };

      this.openTermsModal = function (ev) {
        if (ev) ev.preventDefault();
        self.setState({ showTermsModal: true, errorMsg: "" });
      };

      this.handleAgreeTerms = function () {
        self.setState({ term_condition: true, showTermsModal: false, errorMsg: "", recaptchaError: "" });
      };

      this.handleCancelTerms = function () {
        self.recaptchaWidgetId = null;
        self.recaptchaLoading = false;
        self.setState({ term_condition: false, showTermsModal: false, captchaToken: "" });
      };

      this.handleSubmit = function (ev) {
        ev.preventDefault();
        var s = self.state;
        var formattedBirth = maskFromDigits(s.birthDigits);
        if (!s.first_name.trim() || !s.last_name.trim()) {
          self.setState({ errorMsg: "Please enter your first name and last name." });
          return;
        }
        if (!s.email.trim() || s.email.indexOf("@") === -1) {
          self.setState({ errorMsg: "Please enter a valid email address." });
          return;
        }
        if (!s.gender) {
          self.setState({ errorMsg: "Please select your gender." });
          return;
        }
        if (!isValidBirthDate(formattedBirth)) {
          self.setState({ errorMsg: "Please enter a valid birthdate (MM/DD/YYYY)." });
          return;
        }
        if (!s.password || s.password.length < 6) {
          self.setState({ errorMsg: "Password must be at least 6 characters." });
          return;
        }
        if (s.password !== s.password_confirmation) {
          self.setState({ errorMsg: "Passwords do not match." });
          return;
        }
        if (!s.term_condition) {
          self.setState({ errorMsg: "Please accept the Terms and Conditions." });
          return;
        }
        if (!s.captchaToken) {
          self.setState({ errorMsg: "Please complete the reCAPTCHA verification before proceeding." });
          return;
        }

        self.setState({ submitting: true, errorMsg: "" });
        props.dispatch({
          type: AUTH.q,
          isNew: 1,
          args: {
            first_name: s.first_name.trim(),
            middle_name: s.middle_name.trim(),
            last_name: s.last_name.trim(),
            gender: s.gender,
            birth_date: formattedBirth.trim(),
            email: s.email.trim(),
            password: s.password,
            password_confirmation: s.password_confirmation,
            term_condition: s.term_condition,
            captcha: s.captchaToken,
            "g-recaptcha-response": s.captchaToken
          },
          callbackFailed: function (errMsg) {
            self.resetRecaptchaWidget();
            if (!self._unmounted) {
              self.setState({
                submitting: false,
                errorMsg: (typeof errMsg === "string" && errMsg.trim())
                  ? errMsg.trim()
                  : "Registration could not be completed. Please try again."
              });
            }
          }
        });
      };
    }

    RegisterNewPage.prototype = Object.create(React.Component.prototype);
    RegisterNewPage.prototype.constructor = RegisterNewPage;

    RegisterNewPage.prototype.componentDidMount = function () {
      this._unmounted = false;
    };

    RegisterNewPage.prototype.componentWillUnmount = function () {
      this._unmounted = true;
    };

    RegisterNewPage.prototype.componentDidUpdate = function (_prevProps, prevState) {
      if (!prevState.term_condition && this.state.term_condition) {
        this.ensureRecaptchaRendered();
      }
    };

    RegisterNewPage.prototype.render = function () {
      if (this.props.isAuthenticated) {
        var db = window.__MARINA_BROWSER_DB__;
        var activeUser = db ? db.getActiveUser() : null;
        var dest = activeUser && Number(activeUser.is_first_login) === 1 ? "/main/profile/edit" : "/main";
        return React.createElement(Redirect, { to: dest });
      }
      var s = this.state;
      var busy = s.submitting || this.props.isLoading;

      return React.createElement("div", { className: "index-wrapper" },
        React.createElement("style", null,
          ".mismo-reg-card .form-control{background-color:#373737 !important;border:2px solid #868686 !important;color:#ffffff !important;height:38px !important;font-size:13.5px !important;border-radius:5px !important;}" +
          ".mismo-reg-card .form-control::placeholder{color:#8c9196 !important;opacity:1 !important;}" +
          ".mismo-reg-card .form-control:focus{border-color:#66afe9 !important;box-shadow:none !important;}" +
          ".mismo-reg-card select.form-control option{background:#373737;color:#ffffff;}"
        ),
        s.showTermsModal ? renderTermsModal(this.handleAgreeTerms, this.handleCancelTerms) : null,
        React.createElement("div", { className: "table-wrapper" },
          React.createElement("div", { className: "table-row" },
            React.createElement("div", { className: "table-cell" },
              React.createElement("div", { className: "inner-wrapper" },
                React.createElement("div", { className: "bg-wrapper" },
                  React.createElement("div", { className: "left" },
                    React.createElement("div", { className: "header mt-3" },
                      React.createElement("a", { href: "/", onClick: this.goTo("/") },
                        React.createElement("img", { src: LOGO, alt: "MARINA Logo" })
                      ),
                      React.createElement("h2", { className: "font-weight-thin" },
                        "Welcome to the MARINA Integrated Seafarers Management Online (MISMO) System"
                      )
                    )
                  ),
                  React.createElement("div", { className: "right" },
                    React.createElement("div", { className: "position p-4 mismo-reg-card" },
                      React.createElement("div", { className: "form-wrapper" },
                        React.createElement("h1", {
                          className: "font-weight-thin",
                          style: { fontSize: "2.15rem", fontWeight: "300", color: "#ffffff", marginBottom: "0.75rem" }
                        }, "Register New Account"),
                        React.createElement("hr", { style: { borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: 0, marginBottom: "1rem" } }),
                        s.errorMsg ? React.createElement("div", { className: "alert alert-danger py-2 px-3 mb-3", style: { fontSize: "12px" } }, s.errorMsg) : null,
                        React.createElement("form", { onSubmit: this.handleSubmit },
                          React.createElement("div", { className: "form-row mb-3" },
                            React.createElement("div", { className: "col-6" },
                              React.createElement("input", {
                                type: "text",
                                name: "first_name",
                                value: s.first_name,
                                onChange: this.handleInput,
                                placeholder: "First Name",
                                className: "form-control",
                                required: true
                              })
                            ),
                            React.createElement("div", { className: "col-6" },
                              React.createElement("input", {
                                type: "text",
                                name: "middle_name",
                                value: s.middle_name,
                                onChange: this.handleInput,
                                placeholder: "Middle Name",
                                className: "form-control"
                              })
                            )
                          ),
                          React.createElement("div", { className: "form-group mb-3" },
                            React.createElement("input", {
                              type: "text",
                              name: "last_name",
                              value: s.last_name,
                              onChange: this.handleInput,
                              placeholder: "Last Name",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("div", { className: "form-group mb-3" },
                            React.createElement("input", {
                              type: "email",
                              name: "email",
                              value: s.email,
                              onChange: this.handleInput,
                              placeholder: "Email",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("div", { className: "form-row mb-3" },
                            React.createElement("div", { className: "col-6" },
                              React.createElement("select", {
                                name: "gender",
                                value: s.gender,
                                onChange: this.handleInput,
                                className: "form-control",
                                required: true
                              },
                                React.createElement("option", { value: "" }, "Select Gender"),
                                React.createElement("option", { value: "MALE" }, "MALE"),
                                React.createElement("option", { value: "FEMALE" }, "FEMALE")
                              )
                            ),
                            React.createElement("div", { className: "col-6" },
                              React.createElement("input", {
                                ref: this.birthInputRef,
                                type: "text",
                                name: "birth_date",
                                value: s.birthFocused || s.birthDigits.length > 0 ? maskFromDigits(s.birthDigits) : "",
                                onFocus: this.handleBirthFocus,
                                onClick: this.handleBirthFocus,
                                onBlur: this.handleBirthBlur,
                                onKeyDown: this.handleBirthKeyDown,
                                onChange: this.handleInput,
                                placeholder: "Birthdate MM/DD/YYYY",
                                autoComplete: "bday",
                                className: "form-control",
                                style: {
                                  letterSpacing: s.birthFocused || s.birthDigits.length > 0 ? "0.08em" : "normal"
                                },
                                required: true
                              })
                            )
                          ),
                          React.createElement("div", { className: "form-row mb-3" },
                            React.createElement("div", { className: "col-6" },
                              React.createElement("input", {
                                type: "password",
                                name: "password",
                                value: s.password,
                                onChange: this.handleInput,
                                placeholder: "Password",
                                className: "form-control",
                                required: true
                              })
                            ),
                            React.createElement("div", { className: "col-6" },
                              React.createElement("input", {
                                type: "password",
                                name: "password_confirmation",
                                value: s.password_confirmation,
                                onChange: this.handleInput,
                                placeholder: "Confirm Password",
                                className: "form-control",
                                required: true
                              })
                            )
                          ),
                          React.createElement("div", { className: "d-flex align-items-center mb-3" },
                            React.createElement("input", {
                              id: "register_terms_cb",
                              type: "checkbox",
                              name: "term_condition",
                              checked: s.term_condition,
                              onChange: this.handleTermsClick,
                              style: {
                                width: "16px",
                                height: "16px",
                                marginRight: "8px",
                                cursor: "pointer",
                                accentColor: "#007bff",
                                flexShrink: 0
                              }
                            }),
                            React.createElement("span", {
                              style: { fontSize: "13px", color: "#ffffff", lineHeight: "1.35" }
                            },
                              React.createElement("span", {
                                onClick: this.handleTermsClick,
                                style: { cursor: "pointer" }
                              }, "I accept the "),
                              React.createElement("a", {
                                href: "#terms",
                                onClick: this.openTermsModal,
                                style: { color: "#007bff", textDecoration: "none" }
                              }, "Terms and Conditions")
                            )
                          ),
                          s.term_condition ? React.createElement("div", { className: "mb-3" },
                            React.createElement("div", {
                              ref: this.recaptchaRef,
                              style: { minHeight: "78px" }
                            }),
                            s.recaptchaError ? React.createElement("div", {
                              style: { color: "#ff8a8a", fontSize: "12px", marginTop: "6px" }
                            }, s.recaptchaError) : null
                          ) : null,
                          React.createElement("div", { className: "row align-items-center" },
                            React.createElement("div", { className: "col-6" },
                              React.createElement("button", {
                                type: "submit",
                                disabled: busy,
                                className: "btn btn-primary btn-block",
                                style: { padding: "8px 14px", fontSize: "14px" }
                              }, busy ? "Registering..." : "Register")
                            ),
                            React.createElement("div", { className: "col-6" },
                              React.createElement("div", {
                                style: { color: "#ffffff", fontSize: "13px", lineHeight: "1.35" }
                              }, "Already have an account?"),
                              React.createElement("a", {
                                href: "/signin",
                                onClick: this.goTo("/signin"),
                                style: { color: "#007bff", fontSize: "13px" }
                              }, "Sign In")
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      );
    };

    t.default = withRouter(connect(function (state) {
      return {
        isAuthenticated: state.auth.get("isAuthenticated"),
        isLoading: state.loading.loadingTypes.indexOf("REGISTER") > -1
      };
    })(RegisterNewPage));
  }
}]);
