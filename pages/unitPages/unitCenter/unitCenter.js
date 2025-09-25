require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitCenter" ], {
    1796: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(1797));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1797: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1798), i = n(1800);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        n(1802);
        var s = n(33), o = Object(s.default)(i.default, a.render, a.staticRenderFns, !1, null, null, null, !1, a.components, void 0);
        o.options.__file = "pages/unitPages/unitCenter/unitCenter.vue", t.default = o.exports;
    },
    1798: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1799);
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
    1799: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uBadge: function() {
                    return n.e("uview-ui/components/u-badge/u-badge").then(n.bind(null, 3552));
                },
                uNoticeBar: function() {
                    return n.e("uview-ui/components/u-notice-bar/u-notice-bar").then(n.bind(null, 3559));
                },
                tabBarIndex: function() {
                    return n.e("components/tabBar-index/tabBar-index").then(n.bind(null, 3152));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, s = [];
        i._withStripped = !0;
    },
    1800: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1801), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = i.a;
    },
    1801: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
            function r(e, t) {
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
                    t % 2 ? r(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var o = {
                onLoad: function() {
                    this.company = e.getStorageSync("userInfo"), this.$utils.checkH5Login("20") && (this.getUnitBaseInfo(), 
                    this.getUnreadNum());
                },
                data: function() {
                    return {
                        aab095: "",
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        headImg: "",
                        baseInfo: {},
                        notices: [],
                        needAdd: 0,
                        currentPage: 1,
                        pageSize: 5,
                        company: {},
                        navList: [ {
                            name: "完善公司信息",
                            imgUrl: "myContract.png",
                            pageUrl: "/pages/unitPages/unitCenter/unitInfoList"
                        }, {
                            name: "模板设置",
                            imgUrl: "myContract.png",
                            pageUrl: "/pages/unitPages/templateManage/templateManage"
                        }, {
                            name: "面试活动",
                            imgUrl: "ms_hd.png",
                            pageUrl: "/pages/unitPages/interviewActivity/interviewActivity"
                        }, {
                            name: "单位招聘信息分析",
                            imgUrl: "set_up.png",
                            pageUrl: "/pages/unitPages/statisticAnalysis/statisticAnalysis"
                        }, {
                            name: "我的足迹",
                            imgUrl: "ms_hd.png",
                            pageUrl: "/pages/unitPages/unitCenter/myFootSteps"
                        }, {
                            name: "屏蔽中心",
                            imgUrl: "set_up.png",
                            pageUrl: "/pages/unitPages/shieldPerson/shieldPerson"
                        }, {
                            name: "账号管理",
                            imgUrl: "ic_set.png",
                            pageUrl: "/pages/setting/setting"
                        }, {
                            name: "找人才",
                            imgUrl: "person_job_desire.png",
                            pageUrl: "/pages/unitPages/unitTalents/unitTalents"
                        }, {
                            name: "共享用工管理",
                            imgUrl: "person_job_desire.png",
                            pageUrl: "/pages/unitPages/shareEmployManage/shareEmployManage"
                        } ],
                        unreadNum: 0
                    };
                },
                methods: {
                    loginOut: function() {
                        e.removeStorageSync("userInfo"), this.$utils.showToast("退出成功!"), setTimeout(function() {
                            e.reLaunch({
                                url: "/pages/index/index"
                            });
                        }, 1e3);
                    },
                    handleChat: function() {
                        var e = s({}, this.baseInfo);
                        this.$outerNeed.toChatList(e);
                    },
                    toPage: function(e) {
                        if (this.$utils.checkLogin("20")) if ("wdxx" != e) if ("chatIM" != e) this.$utils.navigateTo(e); else {
                            var t = {
                                type: "2",
                                id: this.company.aab001,
                                name: this.company.aab004
                            };
                            this.$utils.toIM(t);
                        } else {
                            var n = s({}, this.baseInfo);
                            this.$outerNeed.toChatList(n);
                        }
                    },
                    getinterviewResumes: function() {},
                    getUnitBaseInfo: function() {
                        var t = this, n = {
                            method: "jy201_hrm500_3"
                        };
                        if (n.aab998 = this.company.aab998, this.company.appletIsCA) {
                            this.navList.splice(this.navList.length - 1, 0, {
                                name: "手机CA证书下载",
                                imgUrl: "wxqrcode.png",
                                pageUrl: "/pages/personPages/caManage/showcert"
                            });
                        }
                        this.$appRequest.post({
                            data: s(s({}, n), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(n) {
                            try {
                                if ("-1" == n.code) return void t.$utils.commonTipsModel(n.message ? n.message : "服务调用异常！");
                                var a = n.ab01HrmVO;
                                a.aae707 ? t.headImg = t.$previewUrl + a.aae707 : t.headImg = t.$baseImgSrc + "/static/images/unemployed.png", 
                                a.aab056 = a.aab056 ? t.$utils.getLableByValue("AAB056", a.aab056) : "--", a.aab022 = a.aab022Desc || "--", 
                                a.aab019 = a.aab019 ? t.$utils.getLableByValue("AAB019", a.aab019) : "--", t.baseInfo = a, 
                                t.aab095 = a.aab095;
                                var i = {};
                                Object.assign(i, t.company, a), e.removeStorageSync("userInfo"), e.setStorageSync("userInfo", i);
                            } catch (e) {
                                t.$utils.commonTipsModel("服务调用异常！");
                            }
                        });
                    },
                    toUnitBaseInfoPage: function() {
                        this.$utils.checkLogin("20") && this.$utils.navigateTo("/pages/unitPages/unitCenter/unitInfo");
                    },
                    getUnreadNum: function() {
                        var e = this, t = {
                            method: "queryUserSig"
                        };
                        t.aae557 = "UT01" == this.company.userType ? "1" : "2", t.aae558 = this.company.aab001, 
                        t.aae559 = this.company.aab004, this.$appRequest.post({
                            data: s({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (-1 == t.code) e.$utils.showToast(t.message); else {
                                var n = t.userNo;
                                e.$appRequest.post({
                                    data: {
                                        method: "getUnreadNum",
                                        userNo: n
                                    },
                                    loadStyle: !0
                                }).then(function(n) {
                                    -1 == n.code ? e.$utils.showToast(t.message) : e.unreadNum = n.unreadNum;
                                });
                            }
                        });
                    }
                }
            };
            t.default = o;
        }).call(this, n(2).default);
    },
    1802: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1803), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = i.a;
    },
    1803: function(e, t, n) {}
}, [ [ 1796, "common/runtime", "common/vendor" ] ] ]);