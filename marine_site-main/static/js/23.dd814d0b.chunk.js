(window.webpackJsonp = window.webpackJsonp || []).push([[23], {
  590: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    var connect = n(60).b;
    var withRouter = n(176).a;
    var history = n(62).a;
    var helpers = n(1);
    var LOGO = "/static/media/marina-logo.png";

    function ForgotPasswordPage(props) {
      React.Component.call(this, props);
      this.state = {
        email: "",
        verified: false,
        new_password: "",
        confirm_password: "",
        errorMsg: "",
        infoMsg: ""
      };
      var self = this;

      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          history.push(path);
        };
      };

      this.handleInput = function (ev) {
        var patch = {};
        patch[ev.target.name] = ev.target.value;
        patch.errorMsg = "";
        self.setState(patch);
      };

      this.handleCheckEmail = function (ev) {
        ev.preventDefault();
        var email = self.state.email.trim().toLowerCase();
        if (!email) {
          self.setState({ errorMsg: "Please enter your registered email address." });
          return;
        }
        window.fetch("/pub/forgot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email })
        }).then(function (resp) {
          return resp.json().then(function (data) {
            return { ok: resp.ok, status: resp.status, data: data || {} };
          });
        }).then(function (res) {
          if (res.ok && res.data.has_record) {
            self.setState({
              verified: true,
              infoMsg: "Account found for " + (res.data.name || email) + ". Enter your new password below."
            });
          } else {
            self.setState({ errorMsg: res.data.message || ('No account found with email "' + email + '".') });
          }
        }).catch(function () {
          self.setState({ errorMsg: "Unable to verify email address right now." });
        });
      };

      this.handleResetPassword = function (ev) {
        ev.preventDefault();
        var s = self.state;
        if (!s.new_password || s.new_password.length < 6) {
          self.setState({ errorMsg: "New password must be at least 6 characters." });
          return;
        }
        if (s.new_password !== s.confirm_password) {
          self.setState({ errorMsg: "Passwords do not match." });
          return;
        }
        window.fetch("/pub/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: s.email.trim().toLowerCase(), password: s.new_password })
        }).then(function (resp) {
          return resp.json().then(function (data) {
            return { ok: resp.ok, status: resp.status, data: data || {} };
          });
        }).then(function (res) {
          if (res.ok) {
            if (helpers && helpers.c && typeof helpers.c.success === "function") {
              helpers.c.success(res.data.message || "Password reset successfully.");
            }
            history.push("/signin");
            return;
          }
          self.setState({ errorMsg: (res.data && res.data.message) || "Failed to reset password." });
        }).catch(function () {
          self.setState({ errorMsg: "Failed to reset password." });
        });
      };
    }

    ForgotPasswordPage.prototype = Object.create(React.Component.prototype);
    ForgotPasswordPage.prototype.constructor = ForgotPasswordPage;

    ForgotPasswordPage.prototype.render = function () {
      var s = this.state;
      return React.createElement("div", { className: "index-wrapper" },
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
                    React.createElement("div", { className: "position p-4" },
                      React.createElement("div", { className: "form-wrapper" },
                        React.createElement("h1", { className: "font-weight-thin" }, "Forgot Password"),
                        React.createElement("hr", null),
                        s.errorMsg ? React.createElement("div", { className: "alert alert-danger py-2 px-3", style: { fontSize: "13px" } }, s.errorMsg) : null,
                        s.infoMsg ? React.createElement("div", { className: "alert alert-success py-2 px-3", style: { fontSize: "13px" } }, s.infoMsg) : null,
                        !s.verified
                          ? React.createElement("form", { onSubmit: this.handleCheckEmail },
                              React.createElement("div", { className: "form-group" },
                                React.createElement("label", null, "Registered Email Address"),
                                React.createElement("input", {
                                  type: "email",
                                  name: "email",
                                  value: s.email,
                                  onChange: this.handleInput,
                                  placeholder: "Enter your email address",
                                  className: "form-control",
                                  required: true
                                })
                              ),
                              React.createElement("button", { type: "submit", className: "btn btn-primary btn-block" }, "Find Account")
                            )
                          : React.createElement("form", { onSubmit: this.handleResetPassword },
                              React.createElement("div", { className: "form-group" },
                                React.createElement("label", null, "New Password"),
                                React.createElement("input", {
                                  type: "password",
                                  name: "new_password",
                                  value: s.new_password,
                                  onChange: this.handleInput,
                                  placeholder: "Minimum 6 characters",
                                  className: "form-control",
                                  required: true
                                })
                              ),
                              React.createElement("div", { className: "form-group" },
                                React.createElement("label", null, "Confirm New Password"),
                                React.createElement("input", {
                                  type: "password",
                                  name: "confirm_password",
                                  value: s.confirm_password,
                                  onChange: this.handleInput,
                                  placeholder: "Repeat new password",
                                  className: "form-control",
                                  required: true
                                })
                              ),
                              React.createElement("button", { type: "submit", className: "btn btn-primary btn-block" }, "Reset Password")
                            ),
                        React.createElement("hr", { className: "my-3" }),
                        React.createElement("p", { className: "mb-1" },
                          "Remembered your password? ",
                          React.createElement("a", { href: "/signin", onClick: this.goTo("/signin") }, "Sign In")
                        ),
                        React.createElement("p", { className: "mb-0" },
                          "Don't have an account? ",
                          React.createElement("a", { href: "/register-type", onClick: this.goTo("/register-type") }, "Sign Up")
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

    t.default = withRouter(connect()(ForgotPasswordPage));
  }
}]);
