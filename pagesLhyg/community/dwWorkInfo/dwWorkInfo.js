(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/dwWorkInfo/dwWorkInfo" ], {
    2860: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2861));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2861: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2862), i = n(2864);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        n(2866);
        var s = n(33), c = Object(s.default)(i.default, a.render, a.staticRenderFns, !1, null, "4a2dfc4a", null, !1, a.components, void 0);
        c.options.__file = "pagesLhyg/community/dwWorkInfo/dwWorkInfo.vue", t.default = c.exports;
    },
    2862: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2863);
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
    2863: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return o;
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
                },
                tabBarXflDwIndex: function() {
                    return n.e("components/tabBar-xflDwIndex/tabBar-xflDwIndex").then(n.bind(null, 3772));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.ygList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    f0: 0 == e.current ? e._f("textChange")(t.acc3a1) : null
                };
            }));
            e._isMounted || (e.e0 = function(t) {
                e.showPop = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2864: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2865), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2865: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
            function o(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? o(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        userInfo: {},
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/index/pic_yaoq.png",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        ygList: [],
                        pageNumber: 1,
                        pageSize: 10,
                        pageTotal: 0,
                        ygListShow: !0,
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
                        showPop: !1,
                        info: {},
                        listItem: {},
                        refuse: ""
                    };
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.tabsChange(this.current);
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
                        this.current = e, 0 == e ? this.acc3a1 = "" : 1 == e ? this.acc3a1 = "0" : 2 == e ? this.acc3a1 = "1" : 3 == e ? this.acc3a1 = "2" : 4 == e && (this.acc3a1 = "3"), 
                        this.handleSearchP();
                    },
                    handleRyDetails: function(e) {
                        this.$utils.navigateTo("/pagesLhyg/workSheet/personnelDetails/index?aac001=" + e.aac001 + "&disabledYQ=true");
                    },
                    handleSearchP: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotal;
                        if (n <= (this.pageNumber - 1) * this.pageSize && t) this.$utils.showToast("无更多投递人员信息！"); else {
                            t || (this.pageSize = 10, this.pageNumber = 1, this.pageTotal = 0, this.ygList = []);
                            var a = {
                                method: "jy217_flex112",
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acc3a1: this.acc3a1,
                                bcb01e: "1",
                                aab001: this.userInfo.aab001 ? this.userInfo.aab001 : "",
                                aac001: this.userInfo.aac001 ? this.userInfo.aac001 : ""
                            };
                            this.$appRequest.post({
                                data: s({}, a),
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    if (t.pageBean, 1 == e.pageNumber && (e.pageTotal = t.pageBean.total), 0 == t.pageBean.list.length) return void e.$utils.showToast("没有更多数据");
                                    e.ygList = e.ygList.concat(t.pageBean.list), e.pageNumber++, e.ygList.length ? e.ygListShow = !1 : e.ygListShow = !0;
                                } else -1 == t.code && e.$utils.commonTipsModel(t.message);
                            });
                        }
                    },
                    handleSure: function(e) {
                        "1" == this.userInfo.isSign ? (this.showPop = !0, this.info.jia = this.userInfo.aab004 || this.userInfo.aac003, 
                        this.info.yi = e.aac003, this.info.acb2a3 = e.acb2a3, this.info.acb2a4_desc = e.acb2a4_desc, 
                        this.listItem = e) : this.handleChange(e);
                    },
                    fnApplyPop: function() {
                        this.showPop = !1, this.handleChange(this.listItem);
                    },
                    handleChange: function(e) {
                        var t = this, n = {
                            method: "jy217_flex159",
                            aac001: e.aac001,
                            aac003: e.aac003,
                            acc3a0: e.acc3a0,
                            acb213: e.acb213,
                            acb2a0: e.acb2a0,
                            acb2b3: this.userInfo.aac001 ? this.userInfo.aac001 : this.userInfo.aab001,
                            acb2b4: this.userInfo.aac003 ? this.userInfo.aac003 : this.userInfo.aab004
                        };
                        this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? t.$utils.commonTipsModel(e.message) : t.$utils.showModal("提示", "签约成功", !1, function(e) {
                                t.handleSearchP();
                            }, function(e) {});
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
                            if (-1 == a.code) n.$utils.commonTipsModel(a.message); else {
                                var i = "1" == n.userInfo.isSign ? "签约成功!是否前往签字" : "签约成功", o = "1" == n.userInfo.isSign;
                                e.showModal({
                                    content: i,
                                    showCancel: o,
                                    success: function(e) {
                                        if (e.confirm) if ("1" == n.userInfo.isSign) {
                                            var a = "/pagesLhyg/personPages/handwriting/handwriting?ygData=" + JSON.stringify(t) + "&type=1";
                                            n.$utils.navigateTo(a);
                                        } else n.handleSearchP(); else n.handleSearchP();
                                    }
                                });
                            }
                        });
                    },
                    handleRefuse: function(e) {
                        this.refuse = "感谢投递，但您不符合招工标准", this.$refs.popup.open(), this.listItem = e;
                    },
                    handleSureRefuse: function() {
                        "" != this.refuse ? (this.$refs.popup.close(), this.handleChangeRefuse(this.listItem)) : this.$utils.showToast("请输入婉拒原因！");
                    },
                    handleChangeRefuse: function(t) {
                        var n = this, a = {
                            method: "jy217_flex160",
                            acc3a0: t.acc3a0,
                            acc3b3: this.refuse,
                            acc3a1: "2"
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(t) {
                            t.result ? e.showModal({
                                content: "拒绝成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && n.handleSearchP();
                                }
                            }) : -1 == t.code && n.$utils.showToast(t.message);
                        });
                    },
                    openUimBox: function(e) {
                        var t = this.userInfo, n = {
                            nowUser: {},
                            communicator: {}
                        };
                        t && "{}" != JSON.stringify(t) ? (n.nowUser.aab001 = t.aab001, n.comInfo = e, n.certificatInfo = {
                            aab001: t.aab001,
                            aab004: t.aab004,
                            aab998: t.aab998,
                            acc05b: "1",
                            acc05c: "2"
                        }, e.aac001 && (n.communicator.aac001 = e.aac001), this.$outerNeed.toOpenLgUimPage(this, n)) : this.$outerNeed.toLoginPage(this);
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    2866: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2867), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2867: function(e, t, n) {}
}, [ [ 2860, "common/runtime", "common/vendor" ] ] ]);