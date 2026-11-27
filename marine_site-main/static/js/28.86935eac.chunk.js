(window.webpackJsonp = window.webpackJsonp || []).push([[28], {
  591: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    var connect = n(60).b;
    var withRouter = n(176).a;
    var history = n(62).a;
    var AUTH = n(9);
    var LOGO = "/static/media/marina-logo.png";

    function ResetPasswordPage(props) {
      React.Component.call(this, props);
      this.state = { email: "", password: "", confirm_password: "", errorMsg: "" };
      var self = this;

      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          history.push(path);
        };
      };

      this.handleSubmit = function (ev) {
        ev.preventDefault();
        var s = self.state;
        if (!s.email.trim()) {
          self.setState({ errorMsg: "Email address is required." });
          return;
        }
        if (!s.password || s.password.length < 6) {
          self.setState({ errorMsg: "Password must be at least 6 characters." });
          return;
        }
        if (s.password !== s.confirm_password) {
          self.setState({ errorMsg: "Passwords do not match." });
          return;
        }
        props.dispatch({
          type: AUTH.s,
          args: {
            email: s.email.trim(),
            password: s.password,
            token: (props.match && props.match.params && props.match.params.token) || ""
          }
        });
      };
    }

    ResetPasswordPage.prototype = Object.create(React.Component.prototype);
    ResetPasswordPage.prototype.constructor = ResetPasswordPage;

    ResetPasswordPage.prototype.render = function () {
      var self = this;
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
                        React.createElement("h1", { className: "font-weight-thin" }, "Reset Password"),
                        React.createElement("hr", null),
                        this.state.errorMsg ? React.createElement("div", { className: "alert alert-danger py-2 px-3", style: { fontSize: "13px" } }, this.state.errorMsg) : null,
                        React.createElement("form", { onSubmit: this.handleSubmit },
                          React.createElement("div", { className: "form-group" },
                            React.createElement("label", null, "Email Address"),
                            React.createElement("input", {
                              type: "email",
                              value: this.state.email,
                              onChange: function (ev) { self.setState({ email: ev.target.value, errorMsg: "" }); },
                              placeholder: "Registered email",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("div", { className: "form-group" },
                            React.createElement("label", null, "New Password"),
                            React.createElement("input", {
                              type: "password",
                              value: this.state.password,
                              onChange: function (ev) { self.setState({ password: ev.target.value, errorMsg: "" }); },
                              placeholder: "Minimum 6 characters",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("div", { className: "form-group" },
                            React.createElement("label", null, "Confirm Password"),
                            React.createElement("input", {
                              type: "password",
                              value: this.state.confirm_password,
                              onChange: function (ev) { self.setState({ confirm_password: ev.target.value, errorMsg: "" }); },
                              placeholder: "Repeat password",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("button", { type: "submit", className: "btn btn-primary btn-block" }, "Update Password")
                        ),
                        React.createElement("hr", { className: "my-3" }),
                        React.createElement("a", { href: "/signin", onClick: this.goTo("/signin") }, "Back to Sign In")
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

    t.default = withRouter(connect()(ResetPasswordPage));
  }
}]);
