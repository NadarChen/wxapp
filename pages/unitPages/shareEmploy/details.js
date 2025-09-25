require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/shareEmploy/details" ], {
    2149: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(2150));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2150: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2151), r = t(2153);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        t(2155);
        var c = t(33), a = Object(c.default)(r.default, o.render, o.staticRenderFns, !1, null, "257c0268", null, !1, o.components, void 0);
        a.options.__file = "pages/unitPages/shareEmploy/details.vue", n.default = a.exports;
    },
    2151: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2152);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    2152: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uSection: function() {
                    return t.e("uview-ui/components/u-section/u-section").then(t.bind(null, 3676));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, n = (e.$createElement, e._self._c, e.$utils.htmlDecode2(e.jobDescription));
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: n
                }
            });
        }, i = !1, c = [];
        r._withStripped = !0;
    },
    2153: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2154), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2154: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        company: "",
                        employInfo: "",
                        title: ""
                    };
                },
                computed: {
                    jobDescription: function() {
                        return this.employInfo && this.employInfo.acb608 ? this.employInfo.acb608 : "无用工描述";
                    }
                },
                onLoad: function(n) {
                    this.company = e.getStorageSync("userInfo"), n && (this.employInfo = JSON.parse(decodeURIComponent(n.employInfo)), 
                    0 == this.employInfo.acb604 ? this.title = "富余劳动力详情" : 1 == this.employInfo.acb604 && (this.title = "缺工信息详情"));
                },
                methods: {
                    toWebView: function() {
                        var e = {
                            isCompany: !0,
                            towCompany: !0,
                            aab001_1: this.employInfo.aab001,
                            aab001: this.company.aab001,
                            commInfo: {}
                        };
                        this.$outerNeed.toOpenUimPage(this, e);
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    2155: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2156), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2156: function(e, n, t) {}
}, [ [ 2149, "common/runtime", "common/vendor" ] ] ]);