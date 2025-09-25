require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/trustJobRelease/releaseSuccess" ], {
    2059: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(2060));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2060: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2061), o = t(2063);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(u);
        t(2065);
        var c = t(33), a = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, "3b369a71", null, !1, r.components, void 0);
        a.options.__file = "pages/unitPages/trustJobRelease/releaseSuccess.vue", n.default = a.exports;
    },
    2061: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2062);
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
    2062: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return u;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, u = !1, c = [];
        o._withStripped = !0;
    },
    2063: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2064), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    2064: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        n.default = {
            data: function() {
                return {
                    releaseInfo: {
                        name: "高级技术工人",
                        addr: "赣州市",
                        experience: "1-3年",
                        record: "本科",
                        type: "技术工人",
                        money: "¥8K-12K",
                        company: "江西铜业集团有限公司"
                    }
                };
            },
            methods: {}
        };
    },
    2065: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2066), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    2066: function(e, n, t) {}
}, [ [ 2059, "common/runtime", "common/vendor" ] ] ]);