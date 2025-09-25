(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/policy/messageDetail/messageDetail" ], {
    2261: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var a = r(t(2262));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(a.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2262: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2263), a = t(2265);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        t(2267);
        var i = t(33), c = Object(i.default)(a.default, r.render, r.staticRenderFns, !1, null, "971e50da", null, !1, r.components, void 0);
        c.options.__file = "pagesLhyg/policy/messageDetail/messageDetail.vue", n.default = c.exports;
    },
    2263: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2264);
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
    2264: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return a;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                backIndex: function() {
                    return t.e("components/backIndex/backIndex").then(t.bind(null, 3397));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var e = this, n = (e.$createElement, e._self._c, e.messageDetail.publishDate ? e.messageDetail.publishDate.substr(0, 10) : null);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: n
                }
            });
        }, o = !1, i = [];
        a._withStripped = !0;
    },
    2265: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2266), a = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = a.a;
    },
    2266: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        messageDetail: ""
                    };
                },
                onLoad: function(n) {
                    e.setNavigationBarTitle({
                        title: n.title
                    }), this.getSingleDetail(n.contentId);
                },
                methods: {
                    getSingleDetail: function(e) {
                        var n = this, t = {
                            contentId: e
                        };
                        this.$appRequest.post({
                            url: "/api/content/queryContentSingle.do",
                            data: t,
                            loadStyle: !0
                        }).then(function(e) {
                            n.messageDetail = e;
                        }).catch(function(e) {});
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    2267: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2268), a = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = a.a;
    },
    2268: function(e, n, t) {}
}, [ [ 2261, "common/runtime", "common/vendor" ] ] ]);