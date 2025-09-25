(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/workSheetManage/gdManage" ], {
    2294: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2295));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2295: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2296), o = n(2298);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(2300);
        var r = n(33), c = Object(r.default)(o.default, a.render, a.staticRenderFns, !1, null, "565e994a", null, !1, a.components, void 0);
        c.options.__file = "pagesLhyg/pagesZh/workSheetManage/gdManage.vue", t.default = c.exports;
    },
    2296: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2297);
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
    2297: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uDropdown: function() {
                    return n.e("uview-ui/components/u-dropdown/u-dropdown").then(n.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return n.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(n.bind(null, 3460));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                tabBarLgindex: function() {
                    return n.e("components/tabBar-lgindex/tabBar-lgindex").then(n.bind(null, 3697));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.gdList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    f0: 0 == e.current ? e._f("textChange")(t.acb2b7, t.acb01c, e.isSign) : null,
                    g0: t.acb2a5 ? t.acb2a5.slice(0, 11) : null,
                    g1: t.acb2a6 ? t.acb2a6.slice(0, 11) : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, i = !1, r = [];
        o._withStripped = !0;
    },
    2298: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2299), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    2299: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        baseInfo: {},
                        tabsList: [ {
                            cate_name: "全部"
                        }, {
                            cate_name: "进行中"
                        }, {
                            cate_name: "已完成"
                        }, {
                            cate_name: "未完成"
                        } ],
                        current: 0,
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
                        moreBox: !1,
                        listItem: {},
                        aae707: "",
                        isSign: ""
                    };
                },
                onLoad: function(t) {
                    this.baseInfo = e.getStorageSync("userInfo");
                },
                onShow: function() {
                    this.getSign(), this.tabsChange(this.current);
                },
                filters: {
                    textChange: function(e, t, n) {
                        var a = "";
                        switch (e) {
                          case "0":
                            a = t || "1" != n ? "进行中" : "待招工方签字";
                            break;

                          case "1":
                            a = "已完成";
                            break;

                          case "2":
                            a = "未完成";
                            break;

                          default:
                            a = "暂无";
                        }
                        return a;
                    }
                },
                methods: {
                    getSign: function() {
                        var e = this;
                        this.$appRequest.post({
                            data: {
                                method: "jy217_flex102"
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            t.result && (e.isSign = t.result.isSign);
                        });
                    },
                    tabsChange: function(e) {
                        this.current = e, 0 == e ? this.acb2b7 = "" : 1 == e ? this.acb2b7 = "0" : 2 == e ? this.acb2b7 = "1" : 3 == e && (this.acb2b7 = "2"), 
                        this.handleSearchTd();
                    },
                    handleToDetail: function(t, n) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/empDetails/empDetails?gdDetail=" + JSON.stringify(r(r({}, t), {}, {
                                current: 3
                            }))
                        });
                    },
                    scrollList: function() {
                        this.handleSearchTd(!0);
                    },
                    handleSearchTd: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotal;
                        if (n <= (this.pageNumber - 1) * this.pageSize && t) this.$utils.showToast("无更多工单信息！"); else {
                            t || (this.pageSize = 10, this.pageNumber = 1, this.pageTotal = 0, this.gdList = []);
                            var a = {
                                method: "jy217_flex158",
                                aac001: this.baseInfo.aac001,
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acb2b7: this.acb2b7,
                                bcb01e: "0"
                            };
                            this.$appRequest.post({
                                data: r({}, a),
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    if (0 == t.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.showGdlist = !0);
                                    e.gdList = e.gdList.concat(t.pageBean.list), e.pageTotal = t.pageBean.total, e.pageNumber++, 
                                    e.gdList.length ? e.showGdlist = !1 : e.showGdlist = !0;
                                } else e.$utils.showToast(t.message);
                            });
                        }
                    },
                    handlecomplate: function(e, t) {
                        var n = {
                            acc3b0: e.acb2a0,
                            acc3z1: e.aac001 || e.aab001,
                            acc3z2: e.aac003 || e.aab004
                        };
                        this.$utils.navigateTo("/pagesLhyg/workSheet/problemFeedback/problemFeedback?gdDetail=" + JSON.stringify(n));
                    },
                    priPdf: function(t) {
                        var n = {
                            method: "jy217_flex233",
                            acb2b0: t.acb2b0
                        }, a = this;
                        e.showModal({
                            title: "下载提示",
                            content: "是否下载并打开灵活用工用户协议合同?",
                            success: function(t) {
                                t.confirm && (e.showLoading({
                                    title: "系统正在下载中"
                                }), a.$appRequest.post({
                                    data: n,
                                    loadStyle: !0
                                }).then(function(t) {
                                    t.result && t.result.aae707 ? (a.webSrc = a.$downloadUrl + t.result.aae707, a.aae707 = t.result.aae707, 
                                    e.downloadFile({
                                        url: a.webSrc,
                                        success: function(t) {
                                            var n = t.tempFilePath;
                                            e.showLoading({
                                                title: "正在打开..."
                                            }), e.openDocument({
                                                fileType: "pdf",
                                                filePath: n,
                                                showMenu: !0,
                                                success: function(e) {},
                                                fail: function(e) {},
                                                complete: function(t) {
                                                    e.hideLoading();
                                                }
                                            });
                                        },
                                        fail: function(e) {},
                                        complete: function(t) {
                                            e.hideLoading();
                                        }
                                    })) : -1 == t.code && a.$utils.commonTipsModel(t.message);
                                }));
                            }
                        });
                    },
                    htSign: function(e) {
                        var t = "/pagesLhyg/personPages/handwriting/handwriting?ygData=" + JSON.stringify(e) + "&type=2";
                        this.$utils.navigateTo(t);
                    },
                    openUimBox: function(e) {
                        var t = this.baseInfo, n = {
                            nowUser: {},
                            communicator: {}
                        };
                        t && "{}" != JSON.stringify(t) && t.realFlag ? (n.nowUser.aac001 = t.aac001, n.comInfo = e, 
                        n.certificatInfo = {
                            aac001: t.aac001,
                            aac002: t.aac002,
                            aac003: t.aac003,
                            acc05b: "2",
                            acc05c: "1"
                        }, e.aab001 && (n.communicator.aab001 = e.aab001), e.aac001 && (n.communicator.aac001 = e.aac001), 
                        this.$outerNeed.toOpenLgUimPage(this, n)) : this.$outerNeed.toLoginPage(this);
                    },
                    handleOn: function(t, n) {
                        this.current = 0, e.navigateTo({
                            url: "/pagesLhyg/pagesZh/evaluation/workSheetEvaluationZh?gdDetail=" + JSON.stringify(t)
                        });
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    2300: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2301), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    2301: function(e, t, n) {}
}, [ [ 2294, "common/runtime", "common/vendor" ] ] ]);