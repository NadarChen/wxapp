(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/uimPage/uimPage" ], {
    2358: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(2359));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2359: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2360), o = t(2362);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(c);
        var a = t(33), u = Object(a.default)(o.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        u.options.__file = "pagesLhyg/pagesZh/uimPage/uimPage.vue", n.default = u.exports;
    },
    2360: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2361);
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
    2361: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, c = [];
        r._withStripped = !0;
    },
    2362: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2363), o = t.n(r);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(c);
        n.default = o.a;
    },
    2363: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        outerUrl: ""
                    };
                },
                onLoad: function(n) {
                    if (n.commInfo) {
                        var t = JSON.parse(decodeURIComponent(n.commInfo));
                        e.getStorageSync("xas-token") && (t.token = e.getStorageSync("xas-token")), e.getStorageSync("channelCode") && (t.channelCode = e.getStorageSync("channelCode")), 
                        this.outerUrl = n.url + "?commInfo=" + encodeURIComponent(JSON.stringify(t)), e.setNavigationBarTitle({
                            title: t.comInfo.communicator.aac003 || t.comInfo.communicator.aab004
                        });
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    }
}, [ [ 2358, "common/runtime", "common/vendor" ] ] ]);