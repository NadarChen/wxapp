require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/templateManage/templateManage" ], {
    1900: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var a = o(n(1901));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1901: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1902), a = n(1904);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        n(1906);
        var i = n(33), s = Object(i.default)(a.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        s.options.__file = "pages/unitPages/templateManage/templateManage.vue", t.default = s.exports;
    },
    1902: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1903);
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
    1903: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uLoadmore: function() {
                    return n.e("uview-ui/components/u-loadmore/u-loadmore").then(n.bind(null, 3248));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var e = this, t = (e.$createElement, e._self._c, e.cb22List.length);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t
                }
            });
        }, r = !1, i = [];
        a._withStripped = !0;
    },
    1904: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1905), a = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = a.a;
    },
    1905: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = o(n(18)), r = o(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        status: "loadmore",
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        company: "",
                        cb22List: [],
                        total: 0,
                        pageNumber: 1
                    };
                },
                onShow: function() {
                    this.company = e.getStorageSync("userInfo"), this.company.aab001 ? (this.initParam(), 
                    this.getTemlpates()) : this.$utils.showToast("未获取到单位基本信息");
                },
                methods: {
                    initParam: function() {
                        this.cb22List = [], this.total = 0, this.status = "loadmore", this.pageNumber = 1;
                    },
                    onReachBottom: function() {
                        this.cb22List.length != this.total && (this.pageNumber++, this.getTemlpates());
                    },
                    getTemlpates: function() {
                        var e = this, t = {
                            method: "jy222_hrm101"
                        };
                        t.aab001 = this.company.aab001, t.acb228 = "", t.pageSize = 10, t.pageNumber = this.pageNumber, 
                        this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                var n;
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                (n = e.cb22List).push.apply(n, (0, a.default)(t.pageBean.list)), e.total = t.pageBean.total, 
                                e.cb22List.length == e.total && (e.status = "nomore");
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        }).catch(function(t) {
                            e.$utils.commonTipsModel("调用服务异常");
                        });
                    },
                    setDefaultEvent: function(e) {
                        var t = this;
                        if ("0" != e.acb229) if (e.acb220) {
                            var n = {
                                method: "defaultTemplate"
                            };
                            n.acb220 = e.acb220, n.acb229 = "0", n.aab001 = this.company.aab001, this.$utils.request(n, function(e) {
                                "-1" !== e.code ? (t.$utils.showToast("设置成功"), setTimeout(function() {
                                    t.getTemlpates();
                                }, 1e3)) : t.$utils.showToast("调用服务异常");
                            });
                        } else this.$utils.showToast("未获取到模板详细信息"); else this.$utils.showToast("已经是默认模板了~");
                    },
                    toTemplateEditPage: function(e) {
                        e || (e = ""), this.$utils.navigateTo("/pages/unitPages/templateManage/templateEdit?company=" + encodeURIComponent(JSON.stringify(this.company).replace(/%/g, "%25")) + "&cb22Info=" + encodeURIComponent(JSON.stringify(e).replace(/%/g, "%25")));
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    1906: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1907), a = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = a.a;
    },
    1907: function(e, t, n) {}
}, [ [ 1900, "common/runtime", "common/vendor" ] ] ]);