(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/404/404" ], {
    135: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var r = t(4);
            t(26), r(t(25));
            var u = r(t(136));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(u.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    136: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(137), u = t(139);
        for (var c in u) [ "default" ].indexOf(c) < 0 && function(n) {
            t.d(e, n, function() {
                return u[n];
            });
        }(c);
        var i = t(33), o = Object(i.default)(u.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        o.options.__file = "pages/404/404.vue", e.default = o.exports;
    },
    137: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(138);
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
    138: function(n, e, t) {
        "use strict";
        t.r(e), t.d(e, "render", function() {
            return r;
        }), t.d(e, "staticRenderFns", function() {
            return c;
        }), t.d(e, "recyclableRender", function() {
            return u;
        }), t.d(e, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, u = !1, c = [];
        r._withStripped = !0;
    },
    139: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(140), u = t.n(r);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(n) {
            t.d(e, n, function() {
                return r[n];
            });
        }(c);
        e.default = u.a;
    },
    140: function(n, e, t) {
        "use strict";
        (function(n) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var t = {
                data: function() {
                    return {};
                },
                onLoad: function() {
                    var e = setTimeout(function() {
                        clearTimeout(e), n.navigateTo({
                            url: "/pages/index/index"
                        });
                    }, 2e3);
                },
                methods: {}
            };
            e.default = t;
        }).call(this, t(2).default);
    }
}, [ [ 135, "common/runtime", "common/vendor" ] ] ]);