(window.webpackJsonp = window.webpackJsonp || []).push([[24], {
  594: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    var connect = n(60).b;
    var withRouter = n(176).a;
    var history = n(62).a;
    var AUTH = n(9);
    var LOGO = "/static/media/marina-logo.png";

    function ResendVerificationPage(props) {
      React.Component.call(this, props);
      this.state = { email: "", errorMsg: "" };
      var self = this;

      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          history.push(path);
        };
      };

      this.handleSubmit = function (ev) {
        ev.preventDefault();
        if (!self.state.email.trim()) {
          self.setState({ errorMsg: "Please enter your email address." });
          return;
        }
        props.dispatch({
          type: AUTH.r,
          args: { email: self.state.email.trim() }
        });
      };
    }

    ResendVerificationPage.prototype = Object.create(React.Component.prototype);
    ResendVerificationPage.prototype.constructor = ResendVerificationPage;

    ResendVerificationPage.prototype.render = function () {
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
                        React.createElement("h1", { className: "font-weight-thin" }, "Resend Verification"),
                        React.createElement("hr", null),
                        this.state.errorMsg ? React.createElement("div", { className: "alert alert-danger py-2 px-3", style: { fontSize: "13px" } }, this.state.errorMsg) : null,
                        React.createElement("form", { onSubmit: this.handleSubmit },
                          React.createElement("div", { className: "form-group" },
                            React.createElement("label", null, "Email Address"),
                            React.createElement("input", {
                              type: "email",
                              value: this.state.email,
                              onChange: function (ev) { self.setState({ email: ev.target.value, errorMsg: "" }); },
                              placeholder: "Enter your registered email",
                              className: "form-control",
                              required: true
                            })
                          ),
                          React.createElement("button", { type: "submit", className: "btn btn-primary btn-block" }, "Verify Account Status")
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

    t.default = withRouter(connect()(ResendVerificationPage));
  }
}]);
