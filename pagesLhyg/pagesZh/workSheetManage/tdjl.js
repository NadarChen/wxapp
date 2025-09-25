(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/workSheetManage/tdjl" ], {
    2302: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var n = t(4);
            t(26), n(t(25));
            var c = n(t(2303));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2303: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2304), c = t(2306);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return c[e];
            });
        }(o);
        t(2308);
        var s = t(33), r = Object(s.default)(c.default, n.render, n.staticRenderFns, !1, null, "91f5c74c", null, !1, n.components, void 0);
        r.options.__file = "pagesLhyg/pagesZh/workSheetManage/tdjl.vue", a.default = r.exports;
    },
    2304: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2305);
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
    2305: function(e, a, t) {
        "use strict";
        var n;
        t.r(a), t.d(a, "render", function() {
            return c;
        }), t.d(a, "staticRenderFns", function() {
            return s;
        }), t.d(a, "recyclableRender", function() {
            return o;
        }), t.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                uTabs: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-tabs/u-tabs") ]).then(t.bind(null, 3404));
                },
                ytNone: function() {
                    return t.e("components/yt-none/yt-none").then(t.bind(null, 3355));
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
                    f0: 0 == e.current ? e._f("textChange")(a.acc3a1) : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: a
                }
            });
        }, o = !1, s = [];
        c._withStripped = !0;
    },
    2306: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2307), c = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = c.a;
    },
    2307: function(e, a, t) {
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
            function s(e) {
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
            var r = {
                data: function() {
                    return {
                        baseInfo: {},
                        gdList: [],
                        showGdlist: !0,
                        pageSize: 10,
                        pageNumber: 1,
                        pageTotal: 0,
                        tabsList: [ {
                            cate_name: "全部"
                        }, {
                            cate_name: "待接单"
                        }, {
                            cate_name: "已接单"
                        }, {
                            cate_name: "已拒绝"
                        }, {
                            cate_name: "已取消"
                        } ],
                        current: 0,
                        acc3a1: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01s: "51",
                            acz01x: "零工抢单",
                            acz01p: "1",
                            acz01t: "6"
                        }
                    };
                },
                mounted: function() {
                    this.baseInfo = e.getStorageSync("userInfo"), this.cz29Param.acz01q = this.baseInfo.aac001, 
                    this.cz29Param.acz01r = this.baseInfo.aac003, this.tabsChange(this.current), this.getUserDetail();
                },
                filters: {
                    textChange: function(e) {
                        var a = "";
                        switch (e) {
                          case "0":
                            a = "待接单";
                            break;

                          case "1":
                            a = "已接单";
                            break;

                          case "2":
                            a = "已拒绝";
                            break;

                          case "3":
                            a = "已取消";
                            break;

                          default:
                            a = "暂无";
                        }
                        return a;
                    }
                },
                methods: {
                    getUserDetail: function() {
                        var e = this, a = {
                            method: "jy202_hrm120",
                            aac001: this.baseInfo.aac001
                        };
                        this.$appRequest.post({
                            data: s({}, a),
                            loadStyle: !0
                        }).then(function(a) {
                            if (a.ac01VO && "{}" != JSON.stringify(a.ac01VO)) {
                                var t = a.ac01VO;
                                e.baseInfo.aac003 = t.aac003, e.baseInfo.aac004 = t.aac004, e.baseInfo.aae005 = t.aae005;
                            } else -1 == a.code && e.$utils.showToast(a.message);
                        });
                    },
                    tabsChange: function(e) {
                        this.current = e, 0 == e ? this.acc3a1 = "" : 1 == e ? this.acc3a1 = "0" : 2 == e ? this.acc3a1 = "1" : 3 == e ? this.acc3a1 = "2" : 4 == e && (this.acc3a1 = "3"), 
                        this.handleSearchTdjl();
                    },
                    handleToDetail: function(a, t) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/empDetails/empDetails?gdDetail=" + JSON.stringify(s(s({}, a), {}, {
                                current: 3
                            }))
                        });
                    },
                    handleRefuse: function(a) {
                        var t = this;
                        e.showModal({
                            content: "是否确定撤销投递？",
                            success: function(n) {
                                if (n.confirm) {
                                    var c = {
                                        method: "jy217_flex160",
                                        acc3a0: a.acc3a0,
                                        acc3a1: "3"
                                    };
                                    t.$appRequest.post({
                                        data: c,
                                        loadStyle: !0
                                    }).then(function(a) {
                                        -1 == a.code ? t.$utils.showToast(a.message) : e.showModal({
                                            content: "撤销申请成功",
                                            showCancel: !1,
                                            success: function(e) {
                                                e.confirm && t.handleSearchTdjl();
                                            }
                                        });
                                    });
                                }
                            }
                        });
                    },
                    applicationJob: function(a) {
                        var t = this, n = {
                            aac001: this.baseInfo.aac001,
                            aac003: this.baseInfo.aac003,
                            aac004: this.baseInfo.aac004,
                            acb501: this.baseInfo.aae005,
                            aab001: a.aab001,
                            acb2a0: a.acb2a0,
                            acb213: a.acb213,
                            method: "jy217_flex110",
                            acc3a0: a.acc3a0
                        };
                        this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            n.result ? (t.cz29Param.acz01u = a.acb2a0, t.cz29Param.acz01w = a.acb2a0, t.cz29Param.acz01v = a.acb213, 
                            t.cz29Param.method = "jy202_hrm109", t.$appStorage.addFootprint(t, t.cz29Param), 
                            e.showModal({
                                content: "投递成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && t.handleSearchTdjl();
                                }
                            })) : -1 == n.code && t.$utils.showToast(n.message);
                        });
                    },
                    scrollList: function() {
                        this.handleSearchTdjl(!0);
                    },
                    handleSearchTdjl: function() {
                        var e = this, a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], t = this.pageTotal;
                        if (t <= (this.pageNumber - 1) * this.pageSize && a) this.$utils.showToast("无更多工单信息！"); else {
                            a || (this.gdList = [], this.pageSize = 10, this.pageNumber = 1, this.pageTotal = 0);
                            var n = {
                                method: "jy217_flex113",
                                aac001: this.baseInfo.aac001,
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acc3a1: this.acc3a1
                            };
                            this.$appRequest.post({
                                data: s({}, n),
                                loadStyle: !0
                            }).then(function(a) {
                                if (console.log("我的投递", a), a.pageBean) {
                                    if (0 == a.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.showGdlist = !0);
                                    1 == e.pageNumber && (e.pageTotal = a.pageBean.total), e.gdList = e.gdList.concat(a.pageBean.list), 
                                    e.pageNumber++, e.gdList.length ? e.showGdlist = !1 : e.showGdlist = !0;
                                } else -1 == a.code && e.$utils.showToast(a.message);
                            });
                        }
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
                    }
                }
            };
            a.default = r;
        }).call(this, t(2).default);
    },
    2308: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2309), c = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = c.a;
    },
    2309: function(e, a, t) {}
}, [ [ 2302, "common/runtime", "common/vendor" ] ] ]);