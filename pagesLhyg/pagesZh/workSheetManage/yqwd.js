(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/workSheetManage/yqwd" ], {
    2310: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2311));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2311: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2312), i = n(2314);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(s);
        n(2316);
        var o = n(33), c = Object(o.default)(i.default, a.render, a.staticRenderFns, !1, null, "f84b79e6", null, !1, a.components, void 0);
        c.options.__file = "pagesLhyg/pagesZh/workSheetManage/yqwd.vue", t.default = c.exports;
    },
    2312: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2313);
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
    2313: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return o;
        }), n.d(t, "recyclableRender", function() {
            return s;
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
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                employmentAgreement: function() {
                    return n.e("components/employment-agreement/employment-agreement").then(n.bind(null, 3704));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.zgList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    f0: 0 == e.current ? e._f("textChange")(t.acc3b2) : null
                };
            }));
            e._isMounted || (e.e0 = function(t) {
                e.showPop = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, s = !1, o = [];
        i._withStripped = !0;
    },
    2314: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2315), i = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = i.a;
    },
    2315: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
            function s(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function o(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        baseInfo: {},
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/index/pic_yaoq.png",
                        zgList: [],
                        showGdlist: !0,
                        pageSize: 5,
                        pageNumber: 1,
                        pageTotal: 0,
                        refuse: "",
                        listItem: {},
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
                        acc3b2: "",
                        showPop: !1,
                        info: {}
                    };
                },
                onLoad: function(t) {
                    this.baseInfo = e.getStorageSync("userInfo"), this.tabsChange(this.current);
                },
                filters: {
                    textChange: function(e) {
                        var t = "";
                        switch (e) {
                          case "0":
                            t = "待接单";
                            break;

                          case "1":
                            t = "已接单";
                            break;

                          case "2":
                            t = "已拒绝";
                            break;

                          case "3":
                            t = "已取消";
                            break;

                          default:
                            t = "暂无";
                        }
                        return t;
                    }
                },
                methods: {
                    tabsChange: function(e) {
                        this.current = e, 0 == e ? this.acc3b2 = "" : 1 == e ? this.acc3b2 = "0" : 2 == e ? this.acc3b2 = "1" : 3 == e ? this.acc3b2 = "2" : 4 == e && (this.acc3b2 = "3"), 
                        this.queryInvitiHos();
                    },
                    handleDetail: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/pagesZh/empDetails/empDetails?gdDetail=" + JSON.stringify(o(o({}, t), {}, {
                                current: 3,
                                acc3b2: t.acc3b2
                            }))
                        });
                    },
                    scrollList: function() {
                        this.queryInvitiHos(!0);
                    },
                    queryInvitiHos: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotal;
                        if (n <= (this.pageNumber - 1) * this.pageSize && t) this.$utils.showToast("无更多工单信息！"); else {
                            t || (this.pageSize = 5, this.pageNumber = 1, this.pageTotal = 0, this.zgList = []);
                            var a = {
                                method: "jy218_flex111",
                                aac001: this.baseInfo.aac001,
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acc3b2: this.acc3b2
                            };
                            this.$appRequest.post({
                                data: o(o({}, a), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(t) {
                                if (1 == t.serviceSuccess) {
                                    if (0 == t.data.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.showGdlist = !0);
                                    e.zgList = e.zgList.concat(t.data.pageBean.list), e.pageTotal = t.data.pageBean.total, 
                                    e.pageNumber++, e.zgList.length ? e.showGdlist = !1 : e.showGdlist = !0;
                                } else e.$utils.showToast(t.errors[0].msg);
                            });
                        }
                    },
                    handleInvited: function(e, t) {
                        if (this.refuse = "", this.listItem = {}, 1 == t && ("1" == this.baseInfo.isSign ? (this.showPop = !0, 
                        this.info.jia = e.aab004 || e.aac003, this.info.yi = this.baseInfo.aac003, this.info.acb2a3 = e.acb2a3, 
                        this.info.acb2a4_desc = e.acb2a4_desc, this.listItem = e) : this.handleSend112(e, 1)), 
                        2 == t) return this.refuse = "感谢邀请，但暂无工作意愿", this.$refs.popup.open(), void (this.listItem = e);
                    },
                    handleSureRefuse: function() {
                        "" != this.refuse ? (this.$refs.popup.close(), this.handleSend112(this.listItem, 2)) : this.$utils.showToast("请输入婉拒原因！");
                    },
                    fnApplyPop: function() {
                        this.showPop = !1, this.handleSend112(this.listItem, 1);
                    },
                    handleSend112: function(t, n) {
                        var a = this, i = {
                            method: "jy218_flex112",
                            acc3b2: n,
                            acc3b0: t.acc3b0,
                            acc3b3: this.refuse,
                            acb2b9: "1",
                            yae100: "10"
                        };
                        if (1 == n) {
                            var s = {
                                aac001: this.baseInfo.aac001,
                                aac003: this.baseInfo.aac003,
                                acc3b0: t.acc3b0,
                                acb213: t.acb213,
                                acb2a0: t.acb2a0,
                                acb2b3: t.aac001 ? t.aac001 : t.aab001,
                                acb2b4: t.aac003 ? t.aac003 : t.aab004
                            };
                            i = Object.assign(i, s);
                        }
                        this.$appRequest.post({
                            data: o(o({}, i), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            1 == t.serviceSuccess ? 1 == n ? "1" == a.userInfo.isSign ? a.generateContractPdf(t.data.data) : a.$utils.showModal("提示", "签约成功", !1, function(e) {
                                a.queryInvitiHos();
                            }, function(e) {}) : e.showModal({
                                content: "婉拒成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && a.queryInvitiHos();
                                }
                            }) : a.$utils.showToast(2 == n ? "婉拒失败，请重试！" : "接受失败，请重试！");
                        });
                    },
                    generateContractPdf: function(t) {
                        var n = this, a = {
                            method: "jy217_flex232",
                            raqFileName: "lhygyhxy",
                            acb2b0: t.acb2b0
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(a) {
                            if (a.serviceSuccess) {
                                var i = "1" == n.baseInfo.isSign ? "签约成功!是否前往签字" : "签约成功", s = "1" == n.baseInfo.isSign;
                                e.showModal({
                                    content: i,
                                    showCancel: s,
                                    success: function(e) {
                                        if (e.confirm) if ("1" == n.baseInfo.isSign) {
                                            var a = "/pagesLhyg/personPages/handwriting/handwriting?ygData=" + JSON.stringify(t) + "&type=2";
                                            n.$utils.navigateTo(a);
                                        } else n.queryInvitiHos(); else n.queryInvitiHos();
                                    }
                                });
                            } else n.$utils.commonTipsModel(a.errors[0].msg);
                        });
                    },
                    openUimBox: function(e) {
                        var t = this.baseInfo, n = {
                            nowUser: {},
                            communicator: {}
                        };
                        t && "{}" != JSON.stringify(t) ? (n.nowUser.aac001 = t.aac001, n.comInfo = e, n.certificatInfo = {
                            aac001: t.aac001,
                            aac002: t.aac002,
                            aac003: t.aac003,
                            acc05b: "2",
                            acc05c: "1"
                        }, e.aab001 && (n.communicator.aab001 = e.aab001), e.aac001 && (n.communicator.aac001 = e.aac001), 
                        this.$outerNeed.toOpenLgUimPage(this, n)) : this.$outerNeed.toLoginPage(this);
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    2316: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2317), i = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = i.a;
    },
    2317: function(e, t, n) {}
}, [ [ 2310, "common/runtime", "common/vendor" ] ] ]);