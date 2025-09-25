(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/uim/chatList/index" ], {
    1000: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1001);
        t.d(e, "render", function() {
            return r.render;
        }), t.d(e, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(e, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(e, "components", function() {
            return r.components;
        });
    },
    1001: function(n, e, t) {
        "use strict";
        t.r(e), t.d(e, "render", function() {
            return r;
        }), t.d(e, "staticRenderFns", function() {
            return i;
        }), t.d(e, "recyclableRender", function() {
            return u;
        }), t.d(e, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, u = !1, i = [];
        r._withStripped = !0;
    },
    1002: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1003), u = t.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return r[n];
            });
        }(i);
        e.default = u.a;
    },
    1003: function(n, e, t) {
        "use strict";
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        e.default = {
            data: function() {
                return {
                    webSrc: ""
                };
            },
            onLoad: function(n) {
                var e = n.loginId;
                this.webSrc = this.$uimHost + "/#/home?loginId=" + e;
            }
        };
    },
    998: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var r = t(4);
            t(26), r(t(25));
            var u = r(t(999));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(u.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    999: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1e3), u = t(1002);
        for (var i in u) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return u[n];
            });
        }(i);
        var c = t(33), o = Object(c.default)(u.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        o.options.__file = "pages/uim/chatList/index.vue", e.default = o.exports;
    }
}, [ [ 998, "common/runtime", "common/vendor" ] ] ]);