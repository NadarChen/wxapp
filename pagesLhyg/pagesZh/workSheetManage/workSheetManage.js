(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/workSheetManage/workSheetManage" ], {
    2286: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var n = t(4);
            t(26), n(t(25));
            var c = n(t(2287));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2287: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2288), c = t(2290);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return c[e];
            });
        }(o);
        t(2292);
        var r = t(33), i = Object(r.default)(c.default, n.render, n.staticRenderFns, !1, null, "02d853db", null, !1, n.components, void 0);
        i.options.__file = "pagesLhyg/pagesZh/workSheetManage/workSheetManage.vue", a.default = i.exports;
    },
    2288: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2289);
        t.d(a, "render", function() {
            return n.render;
        }), t.d(a, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), t.d(a, "recyclableRender", function() {
            return n.recyclableRender;
        }), t.d(a, "components", function() {
            return n.components;
        });
    },
    2289: function(e, a, t) {
        "use strict";
        var n;
        t.r(a), t.d(a, "render", function() {
            return c;
        }), t.d(a, "staticRenderFns", function() {
            return r;
        }), t.d(a, "recyclableRender", function() {
            return o;
        }), t.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                ytNone: function() {
                    return t.e("components/yt-none/yt-none").then(t.bind(null, 3355));
                },
                uDropdown: function() {
                    return t.e("uview-ui/components/u-dropdown/u-dropdown").then(t.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return t.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(t.bind(null, 3460));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var c = function() {
            var e = this, a = (e.$createElement, e._self._c, e.__map(e.gdList, function(a, t) {
                return {
                    $orig: e.__get_orig(a),
                    f0: e._f("textChange")(a.acc3a1, a.acb2b9),
                    g0: a.acb2a5 ? a.acb2a5.slice(0, 11) : null,
                    g1: a.acb2a6 ? a.acb2a6.slice(0, 11) : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: a
                }
            });
        }, o = !1, r = [];
        c._withStripped = !0;
    },
    2290: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2291), c = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = c.a;
    },
    2291: function(e, a, t) {
        "use strict";
        (function(e) {
            var n = t(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var c = n(t(11));
            function o(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    a && (n = n.filter(function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable;
                    })), t.push.apply(t, n);
                }
                return t;
            }
            function r(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? o(Object(t), !0).forEach(function(a) {
                        (0, c.default)(e, a, t[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        baseInfo: {},
                        current: 0,
                        TabsList: [ "已接单", "已完成", "已取消" ],
                        showGdlist: !0,
                        acb2b7: "",
                        gdList: [],
                        pageTotal: 0,
                        pageSize: 10,
                        pageNumber: 1,
                        customStyle: {
                            width: "168rpx",
                            height: "68rpx"
                        },
                        customStyleActive: {
                            width: "168rpx",
                            height: "68rpx",
                            background: "#ffffff",
                            color: "#0453F5"
                        },
                        moreBox: !1
                    };
                },
                onLoad: function(a) {
                    this.baseInfo = e.getStorageSync("userInfo"), this.handleSearchTd();
                },
                filters: {
                    textChange: function(e, a) {
                        var t = "";
                        switch (e) {
                          case "0":
                            t = "已撤回";
                            break;

                          case "1":
                            t = "抢单中";
                            break;

                          case "2":
                            t = "已签约";
                            break;

                          case "3":
                            t = 2 == a ? "待招工方确认取消" : "待取消";
                            break;

                          case "4":
                            t = "已取消";
                            break;

                          case "5":
                            t = 2 == a ? "待招工方确认完成" : "待完成";
                            break;

                          case "6":
                            t = "已完成";
                            break;

                          default:
                            t = "暂无";
                        }
                        return t;
                    }
                },
                methods: {
                    tabChange: function(e) {
                        this.current = e, this.acb2b7 = 0 != e ? e : "", this.handleSearchTd();
                    },
                    handleTo: function(a) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/workSheetManage/tdjl"
                        });
                    },
                    handleToDetail: function(a, t) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/empDetails/empDetails?gdDetail=" + JSON.stringify(r(r({}, a), {}, {
                                current: this.current
                            }))
                        });
                    },
                    scrollList: function() {
                        this.handleSearchTd(!0);
                    },
                    handleSearchTd: function() {
                        var e = this, a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], t = this.pageTotal;
                        if (t <= (this.pageNumber - 1) * this.pageSize && a) this.$utils.showToast("无更多工单信息！"); else {
                            a || (this.pageSize = 10, this.pageNumber = 1, this.pageTotal = 0, this.gdList = []);
                            var n = {
                                method: "jy217_flex158",
                                aac001: this.baseInfo.aac001,
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acb2b7: this.acb2b7
                            };
                            this.$appRequest.post({
                                data: r(r({}, n), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(a) {
                                if (1 == a.serviceSuccess) {
                                    if (0 == a.data.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.showGdlist = !0);
                                    e.gdList = e.gdList.concat(a.data.pageBean.list), e.pageTotal = a.data.pageBean.total, 
                                    e.pageNumber++, e.gdList.length ? e.showGdlist = !1 : e.showGdlist = !0;
                                } else e.$utils.showToast(a.errors[0].msg);
                            });
                        }
                    },
                    handlecomplate: function(e, a) {
                        var t = {
                            acc3b0: e.acb2a0,
                            acc3z1: e.aac001 || e.aab001,
                            acc3z2: e.aac003 || e.aab004
                        };
                        this.$utils.navigateTo("/pagesLhyg/workSheet/problemFeedback/problemFeedback?gdDetail=" + JSON.stringify(t));
                    },
                    handleApplyCancel: function(a, t) {
                        var n = "/pagesLhyg/pagesZh/cancelOrder/cancelOrder?acc3a0=" + a.acc3a0 + "&acc3a1=3&acb2b9=2";
                        e.navigateTo({
                            url: n
                        });
                    },
                    handleApplyCancelConfirm: function(a, t) {
                        var n = this;
                        a.acc3a1 && 3 == a.acc3a1 && a.acb2b9 && 1 == a.acb2b9 && e.showModal({
                            content: "对方发起了用工取消，取消原因：" + (a.acb2b8 ? a.acb2b8 : "") + "。与该人员解除合作关系,是否确认！",
                            success: function(e) {
                                e.confirm && n.cancelorConfirmDone(a, 4);
                            }
                        });
                    },
                    cancelorConfirmDone: function(e, a) {
                        var t = this, n = {
                            aac001: this.baseInfo.aac001,
                            method: "jy217_flex162",
                            acc3a0: e.acc3a0,
                            acc3a1: a,
                            acb2b8: e.acb2b8,
                            acb2b9: e.acb2b9,
                            acb2a0: e.acb2a0
                        };
                        this.$appRequest.post({
                            data: r(r({}, n), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            1 == e.serviceSuccess ? (t.$utils.showToast("确认成功"), t.handleSearchTd()) : t.$utils.showToast(e.errors[0].msg);
                        });
                    },
                    handleConfirmFinish: function(a, t) {
                        var n = this;
                        e.showModal({
                            content: "是否申请完成工单?",
                            showCancel: !0,
                            success: function(e) {
                                if (e.confirm) {
                                    var t = {
                                        method: "jy217_flex161",
                                        acc3a0: a.acc3a0,
                                        acc3a1: "5",
                                        aac001: n.baseInfo.aac001,
                                        acb2b7: a.acb2b7,
                                        acb2b9: 2
                                    };
                                    n.$appRequest.post({
                                        data: t,
                                        loadStyle: !0
                                    }).then(function(e) {
                                        1 == e.serviceSuccess ? (n.$utils.showToast("申请成功"), n.handleSearchTd()) : n.$utils.showToast(e.errors[0].msg);
                                    });
                                }
                            }
                        });
                    },
                    handleConfirm: function(a, t) {
                        var n = this;
                        a.acc3a1 && 5 == a.acc3a1 && 1 == a.acb2b9 && e.showModal({
                            content: "对方发起了用工完成，是否确认！",
                            success: function(e) {
                                e.confirm && n.cancelorConfirmDone(a, 6);
                            }
                        });
                    },
                    openUimBox: function(e) {
                        var a = this.baseInfo, t = {
                            nowUser: {},
                            communicator: {}
                        };
                        a && "{}" != JSON.stringify(a) && a.realFlag ? (t.nowUser.aac001 = a.aac001, t.comInfo = e, 
                        t.certificatInfo = {
                            aac001: a.aac001,
                            aac002: a.aac002,
                            aac003: a.aac003,
                            acc05b: "2",
                            acc05c: "1"
                        }, e.aab001 && (t.communicator.aab001 = e.aab001), e.aac001 && (t.communicator.aac001 = e.aac001), 
                        this.$outerNeed.toOpenLgUimPage(this, t)) : this.$outerNeed.toLoginPage(this);
                    },
                    handleOn: function(a, t) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/evaluation/workSheetEvaluationZh?gdDetail=" + JSON.stringify(a)
                        });
                    }
                }
            };
            a.default = i;
        }).call(this, t(2).default);
    },
    2292: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2293), c = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = c.a;
    },
    2293: function(e, a, t) {}
}, [ [ 2286, "common/runtime", "common/vendor" ] ] ]);