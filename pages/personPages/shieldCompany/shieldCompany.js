require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/shieldCompany/shieldCompany" ], {
    1716: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(1717));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1717: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1718), o = n(1720);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        n(1722);
        var u = n(33), i = Object(u.default)(o.default, a.render, a.staticRenderFns, !1, null, "6af7b150", null, !1, a.components, void 0);
        i.options.__file = "pages/personPages/shieldCompany/shieldCompany.vue", t.default = i.exports;
    },
    1718: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1719);
        n.d(t, "render", function() {
            return a.render;
        }), n.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(t, "components", function() {
            return a.components;
        });
    },
    1719: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return u;
        }), n.d(t, "recyclableRender", function() {
            return s;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, !e.companyList || 0 == e.companyList.length), n = !e.SearchcompanyList || 0 == e.SearchcompanyList.length, a = e.__map(e.SearchcompanyList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g2: t.aab019 ? e.$utils.getLableByValue("AAB019", t.aab019) : null,
                    g3: t.aab021 ? e.$utils.getLableByValue("AAB020", t.aab020) : null
                };
            });
            e._isMounted || (e.e0 = function(t) {
                e.show = !0;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n,
                    l0: a
                }
            });
        }, s = !1, u = [];
        o._withStripped = !0;
    },
    1720: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1721), o = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = o.a;
    },
    1721: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(18)), s = {
                data: function() {
                    return {
                        companyList: [],
                        userInfo: {},
                        pageNumber: 1,
                        pages: 0,
                        show: !1,
                        keyword: "",
                        SearchcompanyList: []
                    };
                },
                mounted: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.getcompanyList();
                },
                methods: {
                    getcompanyList: function() {
                        var e = this;
                        if (this.userInfo && this.userInfo.aac001) {
                            var t = {
                                method: "jy241_hrm100",
                                pageSize: 7,
                                ace813: this.userInfo.aac001,
                                ace811: "2",
                                aae100: "1",
                                pageNumber: this.pageNumber
                            };
                            this.$appRequest.post({
                                data: t,
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    var n = t.pageBean.list;
                                    e.pages = t.pageBean.pages, 1 === e.pageNumber ? e.companyList = n : e.companyList = [].concat((0, 
                                    o.default)(e.companyList), (0, o.default)(n)), e.pageNumber++;
                                } else -1 == t.code && e.$utils.showToast(t.message);
                            });
                        } else this.$utils.showToast("未获取到公司信息！");
                    },
                    searchCompany: function() {
                        var e = this, t = {
                            method: "jy201_hrm501",
                            aab004: this.keyword,
                            ace813: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            t.ab01List ? e.SearchcompanyList = t.ab01List : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    addMore: function() {
                        this.pageNumber > this.pages ? this.getcompanyList() : this.$utils.showToast("没有更多数据了！");
                    },
                    handleSureShield: function(e) {
                        var t = this, n = {
                            method: "jy241_hrm101",
                            ace811: "2",
                            ace813: this.userInfo.aac001,
                            aae100: "1",
                            ace814: "1",
                            ace816: e
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.showToast("屏蔽成功"), setTimeout(function() {
                                t.pageNumber = 1, t.show = !1, t.getcompanyList();
                            }, 1e3));
                        });
                    },
                    handleCancleShield: function(e) {
                        var t = this, n = {
                            method: "jy241_hrm102",
                            ace2d0: e,
                            aae100: "0"
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.showToast("取消屏蔽成功"), setTimeout(function() {
                                t.pageNumber = 1, t.getcompanyList();
                            }, 1e3));
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    1722: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1723), o = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = o.a;
    },
    1723: function(e, t, n) {}
}, [ [ 1716, "common/runtime", "common/vendor" ] ] ]);