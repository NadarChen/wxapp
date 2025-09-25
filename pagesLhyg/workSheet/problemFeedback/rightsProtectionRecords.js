(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/workSheet/problemFeedback/rightsProtectionRecords" ], {
    2604: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var r = n(4);
            n(26), r(n(25));
            var o = r(n(2605));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2605: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2606), o = n(2608);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        n(2610);
        var a = n(33), i = Object(a.default)(o.default, r.render, r.staticRenderFns, !1, null, "ebc951f2", null, !1, r.components, void 0);
        i.options.__file = "pagesLhyg/workSheet/problemFeedback/rightsProtectionRecords.vue", 
        t.default = i.exports;
    },
    2606: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2607);
        n.d(t, "render", function() {
            return r.render;
        }), n.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(t, "components", function() {
            return r.components;
        });
    },
    2607: function(e, t, n) {
        "use strict";
        var r;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return s;
        }), n.d(t, "components", function() {
            return r;
        });
        try {
            r = {
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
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
        }, s = !1, a = [];
        o._withStripped = !0;
    },
    2608: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2609), o = n.n(r);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(s);
        t.default = o.a;
    },
    2609: function(e, t, n) {
        "use strict";
        (function(e) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = r(n(11));
            function s(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, r);
                }
                return n;
            }
            function a(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        userInfo: {},
                        pageNumber: 1,
                        pageSize: 5,
                        pageTotal: 0,
                        tsList: [],
                        showTslist: !0,
                        current: 0,
                        tabList: [ {
                            name: "全部"
                        }, {
                            name: "未处理"
                        }, {
                            name: "已处理"
                        } ]
                    };
                },
                methods: {
                    tabsChange: function(e) {
                        this.current = e, this.getData();
                    },
                    getData: function() {
                        var t = this, n = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        if (this.userInfo = e.getStorageSync("userInfo"), !this.userInfo.aab001) {
                            var r = this.pageTotal;
                            if (r <= (this.pageNumber - 1) * this.pageSize && n) this.$utils.showToast("没有更多信息了！"); else {
                                n || (this.pageSize = 5, this.pageNumber = 1, this.pageTotal = 0, this.tsList = []);
                                var o = {
                                    method: "jy217_flex121",
                                    aac001: this.userInfo.aac001,
                                    acc3z4: this.current ? this.current - 1 : "",
                                    pageNumber: this.pageNumber,
                                    pageSize: this.pageSize
                                };
                                this.$appRequest.post({
                                    data: a({}, o),
                                    loadStyle: !0
                                }).then(function(e) {
                                    if (e.pageBean) {
                                        if (0 == e.pageBean.list.length) return t.$utils.showToast("没有更多数据"), void (t.showTslist = !0);
                                        1 == t.pageNumber && (t.pageTotal = e.pageBean.total), t.tsList = t.tsList.concat(e.pageBean.list), 
                                        t.pageNumber++, t.tsList.length ? t.showTslist = !1 : t.showTslist = !0;
                                    } else -1 == e.code && t.$utils.showToast(e.message);
                                });
                            }
                        }
                    }
                },
                onLoad: function() {
                    this.getData();
                }
            };
            t.default = i;
        }).call(this, n(2).default);
    },
    2610: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2611), o = n.n(r);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(s);
        t.default = o.a;
    },
    2611: function(e, t, n) {}
}, [ [ 2604, "common/runtime", "common/vendor" ] ] ]);