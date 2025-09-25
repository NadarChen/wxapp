require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/positionInfo/positionInfo" ], {
    2075: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(2076));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2076: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(2077), i = n(2079);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(s);
        n(2081);
        var a = n(33), r = Object(a.default)(i.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        r.options.__file = "pages/unitPages/positionInfo/positionInfo.vue", e.default = r.exports;
    },
    2077: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(2078);
        n.d(e, "render", function() {
            return o.render;
        }), n.d(e, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(e, "components", function() {
            return o.components;
        });
    },
    2078: function(t, e, n) {
        "use strict";
        var o;
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return a;
        }), n.d(e, "recyclableRender", function() {
            return s;
        }), n.d(e, "components", function() {
            return o;
        });
        try {
            o = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__map(t.positionData, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    g0: t.$utils.queryCodeDesc("acc217", e.acc217),
                    g1: t.$utils.queryCodeDesc("aac011", e.aac011),
                    m0: Number(e.acb21l),
                    m1: Number(e.acb21h)
                };
            })), n = t.__map(t.positionData, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    g2: t.$utils.queryCodeDesc("acc217", e.acc217),
                    g3: t.$utils.queryCodeDesc("aac011", e.aac011),
                    m2: Number(e.acb21l),
                    m3: Number(e.acb21h)
                };
            }), o = t.__map(t.positionData, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    g4: t.$utils.queryCodeDesc("acc217", e.acc217),
                    g5: t.$utils.queryCodeDesc("aac011", e.aac011),
                    m4: Number(e.acb21l),
                    m5: Number(e.acb21h)
                };
            });
            t.$mp.data = Object.assign({}, {
                $root: {
                    l0: e,
                    l1: n,
                    l2: o
                }
            });
        }, s = !1, a = [];
        i._withStripped = !0;
    },
    2079: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(2080), i = n.n(o);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(s);
        e.default = i.a;
    },
    2080: function(t, e, n) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                onShow: function() {
                    this.PageCurrent = 1, this.company = t.getStorageSync("userInfo"), this.queryPosition();
                },
                data: function() {
                    return {
                        company: {
                            aab001: ""
                        },
                        barWidth: "60",
                        showNone: !1,
                        list: [ {
                            name: "审核通过"
                        }, {
                            name: "审核不通过"
                        }, {
                            name: "待审核"
                        } ],
                        editBtn: {
                            background: "none",
                            width: "120rpx",
                            height: "60rpx",
                            fontFamily: "PingFangSC-Regular",
                            fontSize: "30rpx",
                            border: "1px solid #145EFF",
                            borderRadius: "2px",
                            color: "#145EFF"
                        },
                        delBtn: {
                            height: "40rpx",
                            color: "#333333",
                            fontSize: "30rpx"
                        },
                        garyBtn: {
                            height: "40rpx",
                            color: "#6666666",
                            fontSize: "30rpx"
                        },
                        current: 0,
                        swiperCurrent: 0,
                        currentPage: "1",
                        pageSize: "8",
                        pageTotal: 0,
                        audit_status: "0",
                        positionData: []
                    };
                },
                methods: {
                    tabsChange: function(t) {
                        this.barWidth = 0 == t ? "60" : "150", this.current = t, this.audit_status = t, 
                        this.currentPage = "1", this.pageTotal = "0", this.swiperCurrent = t, this.positionData = [], 
                        this.queryPosition();
                    },
                    animationfinish: function(t) {
                        var e = t.detail.current;
                        this.current = e, this.swiperCurrent = e, this.barWidth = 0 == e ? "60" : "150";
                    },
                    onreachBottom: function() {
                        this.positionData.length < this.PageTotal ? (this.currentPage++, this.queryOther()) : this.$utils.showToast("没有更多数据了");
                    },
                    queryPosition: function() {
                        var t = this, e = {
                            method: "getJobInfo"
                        };
                        e.aab001 = this.company.aab001, e.start = this.currentPage, e.rows = this.pageSize, 
                        e.audit_status = this.audit_status, this.positionData = [], this.showNone = !1, 
                        this.$utils.request(e, function(e) {
                            if ("-1" != e.code) {
                                var n = JSON.parse(e.data.jobList);
                                n && n.list.length > 0 ? (t.pageTotal = n.total, t.positionData = n.list) : t.showNone = !0;
                            } else t.$utils.showToast("调用服务器异常");
                        });
                    },
                    queryOther: function() {
                        var t = this, e = {
                            method: "getJobInfo"
                        };
                        e.aab001 = this.company.aab001, e.start = this.currentPage, e.rows = this.pageSize, 
                        e.audit_status = this.audit_status, this.showNone = !1, this.$utils.request(e, function(e) {
                            if ("-1" != e.code) {
                                var n = JSON.parse(e.data.jobList);
                                n && n.list.length > 0 && (t.positionData = t.positionData.concat(n.list));
                            } else t.$utils.showToast("调用服务器异常");
                        });
                    },
                    deletePosition: function(t) {
                        var e = this;
                        this.$utils.showModal("提示", "确定删除该职位信息吗？", !0, function(n) {
                            var o = {
                                method: "saveJob",
                                yae100: "10"
                            };
                            o.acb210 = t, o.aae100 = "1", e.$utils.request(o, function(t) {
                                "-1" != t.code ? (e.PageCurrent = 1, e.queryPosition()) : t.message ? e.$utils.showToast(t.message) : e.$utils.showToast("调用服务器异常");
                            });
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        });
                    },
                    downPosition: function(t) {
                        var e = this;
                        this.$utils.showModal("提示", "确定下架该职位信息吗？", !0, function(n) {
                            var o = {
                                method: "saveJob"
                            };
                            o.acb210 = t, o.ycb211 = "1", e.$utils.request(o, function(t) {
                                "-1" != t.code ? e.queryPosition() : t.message ? e.$utils.showToast(t.message) : e.$utils.showToast("调用服务器异常");
                            });
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        });
                    },
                    issuePosition: function(t) {
                        var e = this;
                        this.$utils.showModal("提示", "确定上架职位信息吗？", !0, function(n) {
                            var o = {
                                method: "saveJob"
                            };
                            o.acb210 = t, o.ycb211 = "0", e.$utils.request(o, function(t) {
                                "-1" != t.code ? e.queryPosition() : e.$utils.showToast("调用服务器异常");
                            });
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        });
                    },
                    refreshTime: function(t) {
                        var e = this;
                        this.$utils.showModal("提示", "刷新后岗位截止日期为刷新后的15天,确定要刷新该岗位?", !0, function(n) {
                            var o = {
                                method: "saveJob"
                            };
                            o.acb210 = t, o.flushJob = "true", e.$utils.request(o, function(t) {
                                "-1" != t.code ? (e.$utils.showToast("刷新成功"), setTimeout(function() {
                                    e.queryPosition();
                                }, 1e3)) : e.$utils.showToast("调用服务器异常");
                            });
                        }, function(t) {
                            e.$utils.showToast("已取消");
                        });
                    },
                    showTip: function() {
                        this.$utils.showToast("岗位处于待审核状态，不能进行该操作！");
                    },
                    eidtPosition: function(t) {
                        this.$utils.navigateTo("/pages/unitPages/positionManage/releaseJob?jobInfo=" + encodeURIComponent(JSON.stringify(t)));
                    }
                }
            };
            e.default = n;
        }).call(this, n(2).default);
    },
    2081: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(2082), i = n.n(o);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(s);
        e.default = i.a;
    },
    2082: function(t, e, n) {}
}, [ [ 2075, "common/runtime", "common/vendor" ] ] ]);