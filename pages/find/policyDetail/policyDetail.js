(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/policyDetail/policyDetail" ], {
    1129: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1130));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1130: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1131), o = t(1133);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        t(1135);
        var c = t(33), u = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        u.options.__file = "pages/find/policyDetail/policyDetail.vue", n.default = u.exports;
    },
    1131: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1132);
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
    1132: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uParse: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-parse/u-parse") ]).then(t.bind(null, 3488));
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
        }, i = !1, c = [];
        o._withStripped = !0;
    },
    1133: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1134), o = t.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        n.default = o.a;
    },
    1134: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        articleInfo: {},
                        content: ""
                    };
                },
                components: {},
                methods: {
                    fnQueryInfo: function(e) {},
                    navigateLink: function(n, t) {
                        e.setStorageSync("webHref", n.href), this.$utils.navigateTo("/pages/webHrefView/webHrefView");
                    }
                },
                onLoad: function(e) {
                    var n = e.article_id;
                    this.fnQueryInfo(n);
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    1135: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1136), o = t.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        n.default = o.a;
    },
    1136: function(e, n, t) {}
}, [ [ 1129, "common/runtime", "common/vendor" ] ] ]);