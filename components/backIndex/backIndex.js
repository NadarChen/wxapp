(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/backIndex/backIndex" ], {
    3397: function(n, e, t) {
        "use strict";
        t.r(e);
        var c = t(3398), o = t(3400);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(r);
        t(3402);
        var u = t(33), a = Object(u.default)(o.default, c.render, c.staticRenderFns, !1, null, "6c777648", null, !1, c.components, void 0);
        a.options.__file = "components/backIndex/backIndex.vue", e.default = a.exports;
    },
    3398: function(n, e, t) {
        "use strict";
        t.r(e);
        var c = t(3399);
        t.d(e, "render", function() {
            return c.render;
        }), t.d(e, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), t.d(e, "recyclableRender", function() {
            return c.recyclableRender;
        }), t.d(e, "components", function() {
            return c.components;
        });
    },
    3399: function(n, e, t) {
        "use strict";
        t.r(e), t.d(e, "render", function() {
            return c;
        }), t.d(e, "staticRenderFns", function() {
            return r;
        }), t.d(e, "recyclableRender", function() {
            return o;
        }), t.d(e, "components", function() {});
        var c = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, r = [];
        c._withStripped = !0;
    },
    3400: function(n, e, t) {
        "use strict";
        t.r(e);
        var c = t(3401), o = t.n(c);
        for (var r in c) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return c[n];
            });
        }(r);
        e.default = o.a;
    },
    3401: function(n, e, t) {
        "use strict";
        (function(n) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var t = {
                props: {
                    types: {
                        type: Boolean,
                        default: function() {
                            return !0;
                        }
                    }
                },
                data: function() {
                    return {
                        msg: "首页"
                    };
                },
                created: function() {
                    !0 !== this.types && (this.msg = "返回");
                },
                methods: {
                    backTop: function() {
                        n.pageScrollTo({
                            scrollTop: 0,
                            duration: 100,
                            fail: function(n) {},
                            success: function(n) {}
                        });
                    },
                    backIndex: function() {
                        n.reLaunch({
                            url: "/pages/index/index"
                        });
                    },
                    backLastpages: function() {
                        n.reLaunch({
                            url: "/pages/index/index",
                            success: function() {
                                console.log("成功跳转到首页");
                            },
                            fail: function(e) {
                                console.error("跳转失败:", e), setTimeout(function() {
                                    n.switchTab({
                                        url: "/pages/index/index"
                                    });
                                }, 300);
                            }
                        });
                    }
                }
            };
            e.default = t;
        }).call(this, t(2).default);
    },
    3402: function(n, e, t) {
        "use strict";
        t.r(e);
        var c = t(3403), o = t.n(c);
        for (var r in c) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return c[n];
            });
        }(r);
        e.default = o.a;
    },
    3403: function(n, e, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/backIndex/backIndex-create-component", {
    "components/backIndex/backIndex-create-component": function(n, e, t) {
        t("2").createComponent(t(3397));
    }
}, [ [ "components/backIndex/backIndex-create-component" ] ] ]);