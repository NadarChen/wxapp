require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/jobApplication/invitedRoom" ], {
    1973: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1974));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1974: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1975), o = t(1977);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(i);
        var u = t(33), c = Object(u.default)(o.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        c.options.__file = "pages/unitPages/jobApplication/invitedRoom.vue", e.default = c.exports;
    },
    1975: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1976);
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
    1976: function(n, e, t) {
        "use strict";
        t.r(e), t.d(e, "render", function() {
            return r;
        }), t.d(e, "staticRenderFns", function() {
            return i;
        }), t.d(e, "recyclableRender", function() {
            return o;
        }), t.d(e, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, i = [];
        r._withStripped = !0;
    },
    1977: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(1978), o = t.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return r[n];
            });
        }(i);
        e.default = o.a;
    },
    1978: function(n, e, t) {
        "use strict";
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        e.default = {
            data: function() {
                return {
                    webUrl: ""
                };
            },
            methods: {},
            onLoad: function(n) {
                var e = n.adz093;
                this.webUrl = "https://uimxx.gzrcrx.com/common/videoIndexController.do?adz093=" + e;
            }
        };
    }
}, [ [ 1973, "common/runtime", "common/vendor" ] ] ]);