require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/register/faceWeb/faceWeb" ], {
    1493: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var c = r(t(1494));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1494: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1495), c = t(1497);
        for (var u in c) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return c[e];
            });
        }(u);
        var a = t(33), i = Object(a.default)(c.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        i.options.__file = "pages/personPages/register/faceWeb/faceWeb.vue", n.default = i.exports;
    },
    1495: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1496);
        t.d(n, "render", function() {
            return r.render;
        }), t.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(n, "components", function() {
            return r.components;
        });
    },
    1496: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return c;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, u = [];
        r._withStripped = !0;
    },
    1497: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1498), c = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = c.a;
    },
    1498: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        n.default = {
            data: function() {
                return {
                    faceUrl: "https://192.168.2.103:8080/pages/personPages/register/faceAuthentication/faceAuthentication"
                };
            },
            handleMessage: function(e) {}
        };
    }
}, [ [ 1493, "common/runtime", "common/vendor" ] ] ]);