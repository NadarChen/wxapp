(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZg/orderManage/wdyq" ], {
    2500: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2501));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2501: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2502), i = n(2504);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(o);
        n(2506);
        var s = n(33), r = Object(s.default)(i.default, a.render, a.staticRenderFns, !1, null, "5d3f2aa4", null, !1, a.components, void 0);
        r.options.__file = "pagesLhyg/pagesZg/orderManage/wdyq.vue", e.default = r.exports;
    },
    2502: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2503);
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
    2503: function(t, e, n) {
        "use strict";
        var a;
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return s;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {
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
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__map(t.zgList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    f0: 0 == t.current ? t._f("textChange")(e.acc3b2) : null
                };
            }));
            t.$mp.data = Object.assign({}, {
                $root: {
                    l0: e
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2504: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2505), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = i.a;
    },
    2505: function(t, e, n) {
        "use strict";
        (function(t) {
            var a = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = a(n(11));
            function o(t, e) {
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
                    e % 2 ? o(Object(n), !0).forEach(function(e) {
                        (0, i.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var r = {
                data: function() {
                    return {
                        userInfo: {},
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/index/pic_yaoq.png",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        showZglist: !0,
                        pageSize: 5,
                        pageNumber: 1,
                        zgList: [],
                        showGdlist: !0,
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
                        acc3b2: "",
                        invitation: "",
                        invitedInfo: {},
                        customStyle: {
                            width: "158rpx",
                            height: "68rpx"
                        },
                        customStyleActive: {
                            width: "158rpx",
                            height: "68rpx",
                            background: "#ffffff",
                            color: "#0453F5"
                        },
                        customStyleCancel: {
                            width: "158rpx",
                            height: "68rpx",
                            background: "#ffffff",
                            color: "#f71d3a"
                        }
                    };
                },
                onLoad: function(e) {
                    this.userInfo = t.getStorageSync("userInfo"), this.tabsChange(this.current);
                },
                filters: {
                    textChange: function(t) {
                        var e = "";
                        switch (t) {
                          case "0":
                            e = "待接单";
                            break;

                          case "1":
                            e = "已接单";
                            break;

                          case "2":
                            e = "已拒绝";
                            break;

                          case "3":
                            e = "已取消";
                            break;

                          default:
                            e = "暂无";
                        }
                        return e;
                    }
                },
                methods: {
                    tabsChange: function(t) {
                        this.current = t, 0 == t ? this.acc3b2 = "" : 1 == t ? this.acc3b2 = "0" : 2 == t ? this.acc3b2 = "1" : 3 == t ? this.acc3b2 = "2" : 4 == t && (this.acc3b2 = "3"), 
                        this.queryInvitiHos();
                    },
                    handleDetail: function(t) {
                        this.$utils.navigateTo("/pagesLhyg/workSheet/personnelDetails/index?aac001=" + t.aac001 + "&disabledYQ=true");
                    },
                    scrollList: function() {
                        this.queryInvitiHos(!0);
                    },
                    queryInvitiHos: function() {
                        var t = this, e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotal;
                        if (n <= (this.pageNumber - 1) * this.pageSize && e) this.$utils.showToast("无更多邀请信息！"); else {
                            e || (this.pageSize = 5, this.pageNumber = 1, this.pageTotal = 0, this.zgList = []);
                            var a = {
                                method: "jy217_flex209",
                                aab001: this.userInfo.aab001 ? this.userInfo.aab001 : "",
                                aac001: this.userInfo.aac001 ? this.userInfo.aac001 : "",
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                acc3b2: this.acc3b2
                            };
                            this.$appRequest.post({
                                data: s(s({}, a), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(e) {
                                if (1 == e.serviceSuccess) return 0 == e.data.pageBean.list.length ? (t.$utils.showToast("没有更多数据"), 
                                void (t.showGdlist = !0)) : (e.data.pageBean.list = e.data.pageBean.list.map(function(e) {
                                    var n = t.setPerInfo(e.aac002);
                                    return s(s({}, e), {}, {
                                        age: n
                                    });
                                }), t.zgList = t.zgList.concat(e.data.pageBean.list), t.pageTotal = e.data.pageBean.total, 
                                t.pageNumber++, void (t.zgList.length ? t.showGdlist = !1 : t.showGdlist = !0));
                                t.$utils.showToast(e.errors[0].msg);
                            });
                        }
                    },
                    setPerInfo: function(t) {
                        return this.$check.getIdCardMsg(t).age;
                    },
                    handleCancel: function(e) {
                        var n = this, a = {
                            method: "jy218_flex112",
                            acc3b2: "3",
                            acc3b0: e.acc3b0
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(e) {
                            1 == e.serviceSuccess ? t.showModal({
                                content: "成功取消邀请",
                                showCancel: !1,
                                success: function(t) {
                                    t.confirm && n.queryInvitiHos();
                                }
                            }) : n.$utils.showToast(e.errors[0].msg);
                        });
                    },
                    open: function(t, e) {
                        this.invitation = "您很符合此工单", this.invitedInfo = s({}, t), this.$refs.popup.open();
                    },
                    handleSureInvitation: function() {
                        "" != this.invitation ? (this.$refs.popup.close(), this.handleInvitation()) : this.$utils.showToast("请输入邀请信息！");
                    },
                    handleInvitation: function() {
                        var e = this, n = {
                            method: "jy218_flex151",
                            acc3b0: this.invitedInfo.acc3b0,
                            acb2a0: this.invitedInfo.acb2a0,
                            acb213: this.invitedInfo.acb213,
                            aac001: this.invitedInfo.aac001,
                            aac003: this.invitedInfo.aac003,
                            aac004: this.invitedInfo.aac004,
                            aae005: this.invitedInfo.aae005,
                            acc3b1: this.invitation,
                            yae100: "10"
                        };
                        this.$appRequest.post({
                            data: s(s({}, n), {}, {
                                jqFilterFlag: "1",
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(n) {
                            n.serviceSuccess ? t.showModal({
                                content: "邀请成功",
                                showCancel: !1,
                                success: function(t) {
                                    t.confirm && e.queryInvitiHos();
                                }
                            }) : e.$utils.showToast(n.errors[0].msg);
                        });
                    },
                    openUimBox: function(t) {
                        var e = this.userInfo, n = {
                            nowUser: {},
                            communicator: {}
                        };
                        e && "{}" != JSON.stringify(e) ? (n.nowUser.aab001 = e.aab001, n.comInfo = t, n.certificatInfo = {
                            aab001: e.aab001,
                            aab004: e.aab004,
                            aab998: e.aab998,
                            acc05b: "1",
                            acc05c: "2"
                        }, t.aac001 && (n.communicator.aac001 = t.aac001), this.$outerNeed.toOpenLgUimPage(this, n)) : this.$outerNeed.toLoginPage(this);
                    }
                }
            };
            e.default = r;
        }).call(this, n(2).default);
    },
    2506: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2507), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = i.a;
    },
    2507: function(t, e, n) {}
}, [ [ 2500, "common/runtime", "common/vendor" ] ] ]);