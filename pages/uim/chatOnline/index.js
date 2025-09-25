(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/uim/chatOnline/index" ], {
    992: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var r = t(4);
            t(26), r(t(25));
            var c = r(t(993));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    993: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(994), c = t(996);
        for (var u in c) [ "default" ].indexOf(u) < 0 && function(n) {
            t.d(e, n, function() {
                return c[n];
            });
        }(u);
        var i = t(33), o = Object(i.default)(c.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        o.options.__file = "pages/uim/chatOnline/index.vue", e.default = o.exports;
    },
    994: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(995);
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
    995: function(n, e, t) {
        "use strict";
        t.r(e), t.d(e, "render", function() {
            return r;
        }), t.d(e, "staticRenderFns", function() {
            return u;
        }), t.d(e, "recyclableRender", function() {
            return c;
        }), t.d(e, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, u = [];
        r._withStripped = !0;
    },
    996: function(n, e, t) {
        "use strict";
        t.r(e);
        var r = t(997), c = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(n) {
            t.d(e, n, function() {
                return r[n];
            });
        }(u);
        e.default = c.a;
    },
    997: function(n, e, t) {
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
                n.chatId, n.loginId, this.webSrc = this.$uimHost + "/#/?loginId=e705a14514c97206c5049194dbd1e70c&chatId=f855d54e2a8f56b700df1e78d7452e29";
            }
        };
    }
}, [ [ 992, "common/runtime", "common/vendor" ] ] ]);