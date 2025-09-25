(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZg/orderManage/orderManage" ], {
    2476: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var r = n(a(2477));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(r.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2477: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2478), r = a(2480);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(s);
        a(2482);
        var o = a(33), i = Object(o.default)(r.default, n.render, n.staticRenderFns, !1, null, "d0b1cb4c", null, !1, n.components, void 0);
        i.options.__file = "pagesLhyg/pagesZg/orderManage/orderManage.vue", t.default = i.exports;
    },
    2478: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2479);
        a.d(t, "render", function() {
            return n.render;
        }), a.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(t, "components", function() {
            return n.components;
        });
    },
    2479: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return r;
        }), a.d(t, "staticRenderFns", function() {
            return o;
        }), a.d(t, "recyclableRender", function() {
            return s;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                ytNone: function() {
                    return a.e("components/yt-none/yt-none").then(a.bind(null, 3355));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.gdList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    g0: e.$utils.dateFormat(t.acb2a5)
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, s = !1, o = [];
        r._withStripped = !0;
    },
    2480: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2481), r = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    2481: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = n(a(11));
            function s(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function o(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(a), !0).forEach(function(t) {
                        (0, r.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : s(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        showGdList: !0,
                        userInfo: {},
                        pageSize: 10,
                        pageNumber: 1,
                        pageTotal: 0,
                        current: 0,
                        tabList: [ {
                            name: "已发布"
                        }, {
                            name: "已完成"
                        }, {
                            name: "未发布"
                        } ],
                        gdList: [],
                        acb2a2: 1
                    };
                },
                onShow: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.handleSearchAll();
                },
                methods: {
                    tabsChange: function(e) {
                        this.showGdList = !0, this.current = e, this.pageSize = 10, this.pageNumber = 1, 
                        this.gdList = [], 0 == e ? this.acb2a2 = 1 : 1 == e ? this.acb2a2 = 2 : 2 == e && (this.acb2a2 = 0), 
                        this.handleSearchAll();
                    },
                    scrollList: function() {
                        this.handleSearchAll(!0);
                    },
                    handleSearchAll: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], a = this.userInfo, n = a.aac001, r = a.aab001;
                        if (n || r) {
                            var s = this.pageTotal;
                            if (s <= (this.pageNumber - 1) * this.pageSize && t) this.$utils.showToast("无更多工单信息！"); else {
                                t || (this.pageSize = 10, this.pageNumber = 1, this.pageTotal = 0, this.gdList = []);
                                var i = {
                                    method: "jy218_flex206",
                                    pageSize: this.pageSize,
                                    currentPage: this.pageNumber,
                                    acb2a2: this.acb2a2,
                                    aac001: this.userInfo.aac001 ? this.userInfo.aac001 : "",
                                    aab001: this.userInfo.aab001 ? this.userInfo.aab001 : ""
                                };
                                this.$appRequest.post({
                                    data: o({}, i),
                                    loadStyle: !0
                                }).then(function(t) {
                                    if (t.pageBean) {
                                        if (0 == t.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.showGdList = !0);
                                        1 == e.pageNumber && (e.pageTotal = t.pageBean.total), e.gdList = e.gdList.concat(t.pageBean.list), 
                                        e.pageNumber++, e.gdList.length ? e.showGdList = !1 : e.showGdList = !0;
                                    } else -1 == t.code && e.$utils.showToast(t.message);
                                });
                            }
                        }
                    },
                    handleDetail: function(t, a) {
                        "0" != t.timeStatus ? e.navigateTo({
                            url: "/pagesLhyg/pagesZg/orderManage/orderManageDetails?gdDetail=" + JSON.stringify(t)
                        }) : this.$utils.showToast("该工单已失效");
                    },
                    handleEdit: function(t, a) {
                        if (t.signNum && t.signNum > 0 && 1 == t.acb01h) this.$utils.showToast("已有人通过职位申请，不可编辑"); else {
                            var n = t;
                            n.methodName = "updateFlexibleJob";
                            var r = "/pagesLhyg/pagesZg/releaseWork/releaseWork?gdObj=" + JSON.stringify(n);
                            e.navigateTo({
                                url: r
                            });
                        }
                    },
                    handleOffline: function(e, t, a, n) {
                        var r = this, s = {
                            method: "jy217_flex104",
                            acb2a0: e.acb2a0,
                            acb2a2: a,
                            acb01h: n
                        };
                        this.$appRequest.post({
                            data: s,
                            loadStyle: !0
                        }).then(function(e) {
                            if (-1 == e.code) r.$utils.showToast(e.message); else {
                                r.handleSearchAll();
                                var t = 2 == a ? "已成功招满该工单" : 1 == a ? "已成功上线该工单" : "已成功下线该工单";
                                r.$utils.showToast(t);
                            }
                        });
                    },
                    handleDelete: function(t, a) {
                        var n = this;
                        e.showModal({
                            content: "是否确定删除该工单？",
                            success: function(e) {
                                if (e.confirm) {
                                    var a = {
                                        method: "jy217_flex155",
                                        acb2a0: t.acb2a0,
                                        aae100: 0
                                    };
                                    n.$appRequest.post({
                                        data: a,
                                        loadStyle: !0
                                    }).then(function(e) {
                                        -1 == e.code ? n.$utils.showToast(e.message) : (n.handleSearchAll(), n.$utils.showToast("已成功删除该工单"));
                                    });
                                }
                            }
                        });
                    }
                }
            };
            t.default = i;
        }).call(this, a(2).default);
    },
    2482: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2483), r = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    2483: function(e, t, a) {}
}, [ [ 2476, "common/runtime", "common/vendor" ] ] ]);