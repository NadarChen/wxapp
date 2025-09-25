(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/my/mySubsidy" ], {
    366: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var n = a(4);
            a(26), n(a(25));
            var o = n(a(367));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(o.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    367: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(368), o = a(370);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(t) {
            a.d(e, t, function() {
                return o[t];
            });
        }(s);
        a(372);
        var u = a(33), i = Object(u.default)(o.default, n.render, n.staticRenderFns, !1, null, "65bc2540", null, !1, n.components, void 0);
        i.options.__file = "pagesJs/student/my/mySubsidy.vue", e.default = i.exports;
    },
    368: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(369);
        a.d(e, "render", function() {
            return n.render;
        }), a.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(e, "components", function() {
            return n.components;
        });
    },
    369: function(t, e, a) {
        "use strict";
        var n;
        a.r(e), a.d(e, "render", function() {
            return o;
        }), a.d(e, "staticRenderFns", function() {
            return u;
        }), a.d(e, "recyclableRender", function() {
            return s;
        }), a.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uLoadmore: function() {
                    return a.e("uview-ui/components/u-loadmore/u-loadmore").then(a.bind(null, 3248));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.list.length), a = t.__map(t.list, function(a, n) {
                var o = t.__get_orig(a), s = e > 0 && a.status && "" !== a.status ? Number(a.auditStatus) : null;
                return {
                    $orig: o,
                    m0: s,
                    m1: e > 0 && a.status && "" !== a.status && 1 !== s ? 2 === Number(a.auditStatus) || 3 === Number(a.auditStatus) : null
                };
            });
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e,
                    l0: a
                }
            });
        }, s = !1, u = [];
        o._withStripped = !0;
    },
    370: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(371), o = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = o.a;
    },
    371: function(t, e, a) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var a = {
                data: function() {
                    return {
                        tabList: [ {
                            label: "全部",
                            value: ""
                        } ],
                        tabIndex: "",
                        paddingTop: 138,
                        queryPm: {
                            pageIndex: 1,
                            pageSize: 10,
                            auditStatus: null,
                            aac044: ""
                        },
                        list: [],
                        total: 0,
                        isNull: !1,
                        isLoad: !0,
                        status: "",
                        loadText: {
                            loadmore: "点击加载更多",
                            loading: "正在加载...",
                            nomore: "没有更多了"
                        },
                        nullSrc02: this.$baseImgTwoSrc + "/images/stu-null-icon02.png"
                    };
                },
                onReachBottom: function() {
                    console.log("触底啦"), this.loadMoreData();
                },
                onLoad: function() {
                    this.getDic();
                },
                mounted: function() {
                    this.getHeight();
                },
                methods: {
                    getDicLabel: function(t, e) {
                        return t.filter(function(t) {
                            return t.value === e;
                        }).length > 0 ? t.filter(function(t) {
                            return t.value === e;
                        })[0].label : "";
                    },
                    getDic: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/data/dictList",
                            data: {
                                dictType: [ "audit_status" ]
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(a) {
                            console.log(a, "res--getDic--------------------------------"), "0" === a.appcode && (a.data && a.data.length > 0 && (a.data.forEach(function(t) {
                                e.tabList.push(t);
                            }), console.log(e.tabList, "this.tabList")), e.queryPm.pageIndex = 1, e.queryPm.aac044 = t.getStorageSync("roleObj").userAccount, 
                            e.showListPgae());
                        });
                    },
                    lookDetailsPage: function(t) {
                        console.log(t, "item---------------"), this.$utils.navigateTo("/pagesJs/student/my/mySubsidyDetail?bae111=" + t.bae111 + "&auditStatus=" + t.auditStatus + "&bdf005=" + t.bdf005 + "&subType=" + t.type + "&status=" + t.status + "&bdf002=" + t.bdf002);
                    },
                    showListPgae: function() {
                        var t = this;
                        this.isNull = !1, this.isLoad = !0, this.status = "loading", console.log(this.queryPm, "this.queryPm群---------------"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/mySubsidyOfStudent/subsidyPage",
                            data: this.queryPm,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (e.data.data && null !== e.data.data && e.data.data.length > 0 && (e.data.data.forEach(function(e) {
                                e.money = "", e.unit = "元", e.bdf001 && null !== e.bdf001 && "" !== e.bdf001 && (Number(e.bdf001) >= 1e8 ? (e.unit = "亿元", 
                                e.money = (Number(e.bdf001) / 1e8).toFixed(2)) : Number(e.bdf001) >= 1e4 ? (e.unit = "万元", 
                                e.money = (Number(e.bdf001) / 1e4).toFixed(2)) : (e.unit = "元", e.money = Number(e.bdf001))), 
                                e.status = "", e.auditStatus && null !== e.auditStatus && "" !== e.auditStatus && (e.status = t.getDicLabel(t.tabList, e.auditStatus));
                            }), console.log(e.data.data, "res.data.data-----------")), t.queryPm.pageIndex < 2 ? (t.list = [], 
                            e.data.data && null !== e.data.data && e.data.data.length > 0 && (t.list = e.data.data)) : e.data.data && null !== e.data.data && e.data.data.length > 0 && t.list.push.apply(t.list, e.data.data), 
                            t.total = e.data.total, t.list.length < t.total ? (console.log(t.list, "loadmore"), 
                            t.status = "loadmore") : (console.log(t.list, "nomore"), t.status = "nomore"), 0 === t.list.length ? (t.isNull = !0, 
                            t.isLoad = !1) : t.isNull = !1, console.log(t.list, "List"), console.log(t.status, "status-------------------"));
                        });
                    },
                    loadMoreData: function() {
                        this.list.length < this.total && (this.queryPm.pageIndex++, this.showListPgae());
                    },
                    getHeight: function() {
                        var e = this;
                        t.createSelectorQuery().in(this).select(".top").boundingClientRect(function(t) {
                            t && (e.paddingTop = 2 * (t.height + 15), console.log(e.paddingTop, "this.paddingTop"));
                        }).exec();
                    },
                    tabChange: function(t) {
                        this.list = [], this.tabIndex = t.value, "" === t.value ? this.queryPm.auditStatus = null : this.queryPm.auditStatus = t.value, 
                        this.queryPm.pageIndex = 1, this.showListPgae();
                    }
                }
            };
            e.default = a;
        }).call(this, a(2).default);
    },
    372: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(373), o = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = o.a;
    },
    373: function(t, e, a) {}
}, [ [ 366, "common/runtime", "common/vendor" ] ] ]);