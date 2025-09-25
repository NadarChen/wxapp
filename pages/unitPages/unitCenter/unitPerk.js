require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitPerk" ], {
    1852: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(1853));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1853: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1854), r = n(1856);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(c);
        n(1858);
        var i = n(33), a = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        a.options.__file = "pages/unitPages/unitCenter/unitPerk.vue", t.default = a.exports;
    },
    1854: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1855);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    1855: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return c;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uTag: function() {
                    return n.e("uview-ui/components/u-tag/u-tag").then(n.bind(null, 3474));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.acb117Selected.length);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t
                }
            });
        }, c = !1, i = [];
        r._withStripped = !0;
    },
    1856: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1857), r = n.n(o);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(c);
        t.default = r.a;
    },
    1857: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = o(n(11));
            function c(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var a = {
                onLoad: function() {},
                data: function() {
                    return {
                        aab001: "",
                        customStyle: {
                            color: "#999999"
                        },
                        acb117: "",
                        acb117List: null,
                        acb117Selected: []
                    };
                },
                created: function() {
                    var t = e.getStorageSync("userInfo");
                    this.aab001 = t.aab001, this.acb117List = this.$utils.getCollection("ACB00S"), this.acb117List.forEach(function(e) {
                        e.mode = "plain";
                    }), this.queryCompany();
                },
                methods: {
                    queryCompany: function() {
                        var e = this, t = {
                            method: "jy201_hrm500_2"
                        };
                        t.aab001 = this.aab001, this.$appRequest.post({
                            data: i(i({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                var n = t.ab01HrmVO, o = n.acb00s ? n.acb00s.split(",") : [];
                                console.log(o, "arr"), o.length > 0 ? e.acb117List.forEach(function(t, n) {
                                    for (var r = 0; r < o.length; r++) t.value == o[r] && (e.acb117Selected.push(t), 
                                    e.acb117List[n].mode = "dark");
                                }) : e.acb117List.forEach(function(e) {
                                    e.mode = "plain";
                                });
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    fnSelectTag: function(e, t) {
                        var n = this.acb117Selected.findIndex(function(t) {
                            return t.label == e.label;
                        });
                        n > -1 ? (this.acb117Selected.splice(n, 1), this.acb117List[t].mode = "plain") : (this.acb117Selected.push(e), 
                        this.acb117List[t].mode = "dark");
                    },
                    updatePerk: function() {
                        var e = this;
                        if (0 != this.acb117Selected.length) {
                            var t = [];
                            this.acb117Selected.forEach(function(e) {
                                t.push(e.value);
                            });
                            var n = {
                                method: "jy201_hrm511"
                            };
                            n.aab001 = this.aab001, n.acb00s = t.join(","), this.$appRequest.post({
                                data: i(i({}, n), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("更新成功");
                                } catch (t) {
                                    e.$utils.commonTipsModel("调用服务器异常");
                                }
                            }).catch(function(t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            });
                        } else this.$utils.commonTipsModel("请选择福利！");
                    }
                }
            };
            t.default = a;
        }).call(this, n(2).default);
    },
    1858: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1859), r = n.n(o);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(c);
        t.default = r.a;
    },
    1859: function(e, t, n) {}
}, [ [ 1852, "common/runtime", "common/vendor" ] ] ]);