(window.webpackJsonp = window.webpackJsonp || []).push([[25], {
  592: function (e, t, n) {
    "use strict";
    n.r(t);
    var React = n(5);
    var withRouter = n(176).a;
    var history = n(62).a;
    var LOGO = "/static/media/marina-logo.png";

    function VerifyAccountPage(props) {
      React.Component.call(this, props);
      this.goTo = function (path) {
        return function (ev) {
          if (ev) ev.preventDefault();
          history.push(path);
        };
      };
    }

    VerifyAccountPage.prototype = Object.create(React.Component.prototype);
    VerifyAccountPage.prototype.constructor = VerifyAccountPage;

    VerifyAccountPage.prototype.render = function () {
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
                        React.createElement("h1", { className: "font-weight-thin" }, "Account Verified"),
                        React.createElement("hr", null),
                        React.createElement("p", null, "Your browser database account is active and ready. You may now sign in."),
                        React.createElement("a", {
                          href: "/signin",
                          onClick: this.goTo("/signin"),
                          className: "btn btn-primary btn-block"
                        }, "Proceed to Sign In")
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

    t.default = withRouter(VerifyAccountPage);
  }
}]);
