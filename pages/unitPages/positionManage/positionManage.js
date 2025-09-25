require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/positionManage/positionManage" ], {
    1828: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(1829));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1829: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(1830), o = n(1832);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(i);
        n(1834);
        var s = n(33), r = Object(s.default)(o.default, a.render, a.staticRenderFns, !1, null, null, null, !1, a.components, void 0);
        r.options.__file = "pages/unitPages/positionManage/positionManage.vue", e.default = r.exports;
    },
    1830: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(1831);
        n.d(e, "render", function() {
            return a.render;
        }), n.d(e, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(e, "components", function() {
            return a.components;
        });
    },
    1831: function(t, e, n) {
        "use strict";
        var a;
        n.r(e), n.d(e, "render", function() {
            return o;
        }), n.d(e, "staticRenderFns", function() {
            return s;
        }), n.d(e, "recyclableRender", function() {
            return i;
        }), n.d(e, "components", function() {
            return a;
        });
        try {
            a = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uTabsSwiper: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs-swiper/u-tabs-swiper") ]).then(n.bind(null, 3517));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                tabBarIndex: function() {
                    return n.e("components/tabBar-index/tabBar-index").then(n.bind(null, 3152));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__map(t.dataList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    g0: e.acc217 ? t.$utils.getLableByValue("ACC217", e.acc217) : null,
                    g1: t.$utils.getLableByValue("AAC011", e.aac011),
                    g2: 4 != t.current ? e.aae045.split(" ") : null,
                    g3: 4 != t.current ? 1 == e.acb211 && 0 == e.acb468 && 1 == e.aae100 && [ "99" ].includes(e.aae016) : null
                };
            }));
            t.$mp.data = Object.assign({}, {
                $root: {
                    l0: e
                }
            });
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    1832: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(1833), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = o.a;
    },
    1833: function(t, e, n) {
        "use strict";
        (function(t) {
            var a = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = a(n(11));
            function i(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? i(Object(n), !0).forEach(function(e) {
                        (0, o.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var r = {
                onShow: function() {
                    this.nowData = new Date(), this.PageCurrent = 1, this.company = t.getStorageSync("userInfo"), 
                    this.company.aab001 ? (this.dataList = [], this.showNone = !1, this.queryPosition()) : this.$utils.navigateTo("/pages/personPages/logins/loginAccount/loginAccount");
                },
                watch: {
                    dataList: {
                        handler: function(t) {
                            0 == t.length ? this.showNone = !0 : this.showNone = !1;
                        },
                        deep: !0
                    }
                },
                data: function() {
                    return {
                        navList: [ {
                            name: "本单位招聘"
                        }, {
                            name: "委托单位招聘"
                        } ],
                        navCur: 0,
                        acb466: "0",
                        acb468: "",
                        aae016: "",
                        queryFlag: "",
                        company: {},
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        list: [ {
                            name: "全部"
                        }, {
                            name: "招聘中"
                        }, {
                            name: "已下线"
                        }, {
                            name: "审核中"
                        }, {
                            name: "未通过"
                        } ],
                        current: 0,
                        swiperCurrent: 0,
                        barWidth: "120",
                        editBtn: {
                            background: "none",
                            width: "90rpx",
                            height: "48rpx",
                            fontFamily: "PingFangSC-Regular",
                            fontSize: "30rpx",
                            border: "1px solid #145EFF",
                            borderRadius: "2px",
                            color: "#145EFF",
                            "margin-left": "12rpx"
                        },
                        delBtn: {
                            height: "70rpx",
                            color: "#ffffff",
                            fontSize: "28rpx",
                            background: "#FF4D4F",
                            borderRadius: "35rpx",
                            boxShadow: "0 4rpx 8rpx rgba(255, 82, 82, 0.2)"
                        },
                        tmpBtn: {
                            height: "70rpx",
                            color: "#ffffff",
                            fontSize: "28rpx",
                            background: "#3D5AFE",
                            borderRadius: "35rpx",
                            boxShadow: "0 4rpx 8rpx rgba(255, 82, 82, 0.2)"
                        },
                        garyBtn: {
                            height: "70rpx",
                            color: "#666666",
                            fontSize: "28rpx",
                            background: "#F5F5F5",
                            borderRadius: "35rpx",
                            boxShadow: "0 4rpx 8rpx rgba(0, 0, 0, 0.05)"
                        },
                        operationtype: {
                            release: 0,
                            edit: 1
                        },
                        PageCurrent: 1,
                        PageSize: 4,
                        PageTotal: 0,
                        acb213: "",
                        dataList: [],
                        showNone: !1,
                        message: "我是有底线的~",
                        nowData: ""
                    };
                },
                methods: {
                    clickTab: function(t) {
                        this.navCur = t, this.dataList = [], 0 == this.navCur && (this.acb466 = "0"), 1 == this.navCur && (this.acb466 = "1"), 
                        this.PageCurrent = 1, this.queryPosition();
                    },
                    releaseJob: function() {
                        "1" != this.company.aab095 || 1 != this.navCur ? this.$utils.navigateTo("/pages/unitPages/positionManage/releaseJob") : this.$utils.navigateTo("/pages/unitPages/trustJobRelease/contractBind");
                    },
                    search: function() {
                        this.dataList = [], this.PageCurrent = 1, this.queryPosition();
                    },
                    queryPosition: function() {
                        var t = this, e = {
                            method: "jy201_hrm113_2"
                        };
                        "1" == this.acb466 ? (e.aaf001 = this.company.aab001, e.acb466 = this.acb466) : "0" == this.acb466 && (e.aab001 = this.company.aab001), 
                        e.pageSize = this.PageSize, e.pageNumber = this.PageCurrent, e.acb468 = this.acb468, 
                        e.queryFlag = this.queryFlag, e.aae016 = this.aae016, e.aae100 = "1", 0 == this.current && (e.selectAll = 1), 
                        e.keyWords = this.acb213, this.$appRequest.post({
                            data: s(s({}, e), {}, {
                                isJq: !0,
                                paginationModel: "mostCount"
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                if (e.pageBean.list && e.pageBean.list.length > 0) {
                                    t.PageTotal = e.pageBean.pages;
                                    var n = e.pageBean.list;
                                    n.forEach(function(e) {
                                        e.slary = t.$utils.formatSalary(e.acb21h, e.acb21j), new Date(e.aae045) >= t.nowData ? e.aae045_type = 1 : e.aae045_type = 0;
                                    }), t.dataList = t.dataList.concat(n);
                                }
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    onreachBottom: function() {
                        this.PageCurrent < this.PageTotal ? (this.PageCurrent++, this.queryPosition()) : this.$utils.showToast(this.message);
                    },
                    tabsChange: function(t) {
                        this.barWidth = "120", this.current = t, this.acb468 = "", this.aae016 = "", this.queryFlag = "", 
                        this.dataList = [], 1 == t && (this.acb468 = "1", this.queryFlag = "zzzp", this.aae016 = "1"), 
                        2 == t && (this.acb468 = "0", this.aae016 = "1"), 3 == t && (this.acb468 = "", this.aae016 = "99"), 
                        4 == t && (this.acb468 = "", this.aae016 = "0"), this.PageCurrent = 1, this.queryPosition();
                    },
                    transition: function(t) {
                        t.detail.dx;
                    },
                    changeAcb211: function(t) {
                        var e = this;
                        this.$utils.showModal("提示", "确定归档该职位吗？", !0, function(n) {
                            var a = {
                                method: "jy201_hrm126"
                            };
                            a.acb210 = t, e.$appRequest.post({
                                data: a
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("归档成功！").then(function() {
                                        e.search();
                                    });
                                } catch (t) {
                                    e.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        });
                    },
                    deletePosition: function(t, e) {
                        var n = this;
                        this.$utils.showModal("提示", "确定删除该职位吗？", !0, function(a) {
                            var o = {
                                method: "jy201_hrm115"
                            };
                            o.aab001 = n.company.aab001, o.acb210 = t, o.aca111 = e, o.actionFlag = "delete", 
                            n.$appRequest.post({
                                data: s(s({}, o), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void n.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    n.$utils.commonTipsModel("删除成功！").then(function() {
                                        n.search();
                                    });
                                } catch (t) {
                                    n.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        }, function(t) {
                            n.$utils.showToast("已取消");
                        });
                    },
                    downPosition: function(t, e) {
                        var n = this;
                        this.$utils.showModal("提示", "确定下线该职位信息吗？", !0, function(a) {
                            var o = {
                                method: "jy201_hrm115"
                            };
                            o.aab001 = n.company.aab001, o.acb210 = t, o.aca111 = e, o.actionFlag = "offline", 
                            n.$appRequest.post({
                                data: s(s({}, o), {}, {
                                    isJq: !0
                                })
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void n.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    n.$utils.commonTipsModel("下线成功！").then(function() {
                                        n.search();
                                    });
                                } catch (t) {
                                    n.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        }, function(t) {
                            n.$utils.showToast("已取消");
                        });
                    },
                    issuePosition: function(t, e) {
                        var n = this;
                        this.$utils.showModal("提示", "确定上线职位信息吗？", !0, function(a) {
                            var o = {
                                method: "jy201_hrm115"
                            };
                            o.aab001 = n.company.aab001, o.acb210 = t, o.aca111 = e, o.actionFlag = "online", 
                            n.$appRequest.post({
                                data: s(s({}, o), {}, {
                                    isJq: !0
                                })
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void n.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    n.$utils.commonTipsModel("上线成功！").then(function() {
                                        n.search();
                                    });
                                } catch (t) {
                                    n.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        }, function(t) {
                            n.$utils.showToast("已取消");
                        });
                    },
                    refreshTime: function(t, e) {
                        var n = this;
                        this.$utils.showModal("提示", "刷新后岗位截止日期将增加15天，确定要刷新该岗位?", !0, function(a) {
                            var o = {
                                method: "jy201_hrm115"
                            };
                            o.aab001 = n.company.aab001, o.acb210 = t, o.aca111 = e, o.actionFlag = "flush", 
                            n.$appRequest.post({
                                data: s(s({}, o), {}, {
                                    isJq: !0
                                })
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void n.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    n.$utils.commonTipsModel("刷新成功！").then(function() {
                                        n.search();
                                    });
                                } catch (t) {
                                    n.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        }, function(t) {
                            n.$utils.showToast("已取消");
                        });
                    },
                    eidtPosition: function(t) {
                        var e = this;
                        t.acb331s ? this.$utils.showModal("提示", "该岗位参加了以下招聘会：" + t.acb331s + ",修改岗位会让岗位和招聘会报名信息重新进入审核状态（不用重新报名），是否继续修改?", !0, function(n) {
                            e.$utils.navigateTo("/pages/unitPages/positionManage/releaseJob?jobInfo=" + encodeURIComponent(JSON.stringify(t).replace(/%/g, "%25")));
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        }) : this.$utils.navigateTo("/pages/unitPages/positionManage/releaseJob?jobInfo=" + encodeURIComponent(JSON.stringify(t).replace(/%/g, "%25")));
                    }
                }
            };
            e.default = r;
        }).call(this, n(2).default);
    },
    1834: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(1835), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = o.a;
    },
    1835: function(t, e, n) {}
}, [ [ 1828, "common/runtime", "common/vendor" ] ] ]);