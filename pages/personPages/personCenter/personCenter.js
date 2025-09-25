require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/personCenter/personCenter" ], {
    1571: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var s = o(t(1572));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(s.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1572: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1573), s = t(1575);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return s[e];
            });
        }(a);
        t(1577);
        var r = t(33), i = Object(r.default)(s.default, o.render, o.staticRenderFns, !1, null, "c3494db4", null, !1, o.components, void 0);
        i.options.__file = "pages/personPages/personCenter/personCenter.vue", n.default = i.exports;
    },
    1573: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1574);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    1574: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return s;
        }), t.d(n, "staticRenderFns", function() {
            return r;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                },
                uBadge: function() {
                    return t.e("uview-ui/components/u-badge/u-badge").then(t.bind(null, 3552));
                },
                uNoticeBar: function() {
                    return t.e("uview-ui/components/u-notice-bar/u-notice-bar").then(t.bind(null, 3559));
                },
                uPopup: function() {
                    return t.e("uview-ui/components/u-popup/u-popup").then(t.bind(null, 3173));
                },
                uRadioGroup: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(t.bind(null, 3255));
                },
                uRadio: function() {
                    return t.e("uview-ui/components/u-radio/u-radio").then(t.bind(null, 3262));
                },
                tabBarIndex: function() {
                    return t.e("components/tabBar-index/tabBar-index").then(t.bind(null, 3152));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var s = function() {
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(n) {
                e.show = !1;
            });
        }, a = !1, r = [];
        s._withStripped = !0;
    },
    1575: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1576), s = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = s.a;
    },
    1576: function(e, n, t) {
        "use strict";
        (function(e, o) {
            var s = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var a = s(t(11));
            function r(e, n) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    n && (o = o.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })), t.push.apply(t, o);
                }
                return t;
            }
            function i(e) {
                for (var n = 1; n < arguments.length; n++) {
                    var t = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? r(Object(t), !0).forEach(function(n) {
                        (0, a.default)(e, n, t[n]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : r(Object(t)).forEach(function(n) {
                        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                    });
                }
                return e;
            }
            s(t(1159));
            var u = {
                data: function() {
                    return {
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        baseInfo: {},
                        headImg: this.$baseImgSrc + "/static/images/head1.png",
                        show: !1,
                        choose_aae008: "",
                        notices: [],
                        fileid: "",
                        userInfo: {},
                        userCAInfo: {},
                        navList: [ {
                            name: "个人基础信息",
                            imgUrl: "personCenter/icon_xinxi.png",
                            pageUrl: "/pages/personPages/personInfo/personInfo"
                        }, {
                            name: "我的简历",
                            imgUrl: "personCenter/icon_myResume.png",
                            pageUrl: "/pages/personPages/myResume/myResumeList"
                        }, {
                            name: "推荐职位/公司管理",
                            imgUrl: "personCenter/icon_myResume.png",
                            pageUrl: "/pages/find/jobRecruit/jobRecruit"
                        }, {
                            name: "账号管理",
                            imgUrl: "ic_set.png",
                            pageUrl: "/pages/setting/setting"
                        }, {
                            name: "在线聊天",
                            imgUrl: "myTrain.png",
                            pageUrl: "chatIM"
                        } ],
                        unreadNum: 0
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.userInfo && this.userInfo.aac001 ? (this.getPersonBaseInfo(), 
                    this.getUnreadNum()) : this.userInfo && this.userInfo.aab001 && this.$utils.navigateTo("/pages/unitPages/unitCenter/unitCenter"), 
                    this.checkCAInfo();
                },
                onShow: function() {
                    this.userInfo.aac001 && this.getPersonBaseInfo();
                },
                methods: (0, a.default)({
                    checkCAInfo: function() {
                        var n = e.getStorageSync("operatorCard"), t = e.getStorageSync("operatorPhone");
                        if (n && t && n.length > 0 && t.length > 0) {
                            var o = {
                                name: "手机CA证书下载",
                                imgUrl: "wxqrcode.png",
                                pageUrl: "/pages/personPages/caManage/showcert"
                            };
                            -1 == this.navList.findIndex(function(e) {
                                return e.name === o.name;
                            }) && this.navList.splice(this.navList.length - 1, 0, o);
                        } else {
                            var s = this.navList.findIndex(function(e) {
                                return "手机CA证书下载" === e.name;
                            });
                            -1 !== s && this.navList.splice(s, 1);
                        }
                    },
                    toPage: function(n) {
                        if ("/pages/setting/setting" != n) {
                            var t = e.getStorageSync("userInfo");
                            if (!t || !t.realFlag) return void e.showModal({
                                title: "温馨提示",
                                content: "您还未登录，请先登录！",
                                showCancel: !0,
                                success: function(n) {
                                    n.confirm && e.navigateTo({
                                        url: "/pages/personPages/logins/login/login"
                                    });
                                }
                            });
                        }
                        if ("news" != n) if ("chatIM" != n) this.$utils.navigateTo(n); else {
                            var o = {
                                type: "1",
                                id: this.userInfo.aac001,
                                name: this.userInfo.aac003
                            };
                            this.$utils.toIM(o);
                        } else this.$outerNeed.toChatList();
                    },
                    getOpenid: function() {
                        var n = this;
                        o.login({
                            success: function(t) {
                                if (t.code) {
                                    var o = {
                                        code: t.code
                                    };
                                    n.$appRequest.post({
                                        url: n.$host + "/frontRestService/frontLoginRestService/getOpenId",
                                        data: o,
                                        loadStyle: !0
                                    }).then(function(n) {
                                        if (n.data && n.data.resultData && n.data.resultData.data) {
                                            var t = n.data.resultData.data;
                                            e.setStorageSync("session_key", t.session_key), e.setStorageSync("openid", t.openid);
                                        } else e.showModal({
                                            title: "提示",
                                            showCancel: !1,
                                            content: "服务器出错，获取登录信息openid失败",
                                            success: function(e) {}
                                        });
                                    });
                                }
                            },
                            fail: function(e) {}
                        });
                    },
                    getPersonBaseInfo: function() {
                        var n = this, t = e.getStorageSync("userInfo");
                        if (t) {
                            var o = {
                                method: "jy202_hrm120_1"
                            };
                            o.aac001 = t.aac001, this.$appRequest.post({
                                data: i({}, o),
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    var o = t.ac01VO, s = o.aac006;
                                    o.age = n.$utils.getAge(s), o.acc217_dsc = n.$utils.getLableByValue("ACC217", o.acc217), 
                                    o.aac011_dsc = n.$utils.getLableByValue("AAC011", o.aac011), n.headImg = o.aae707 ? n.$previewUrl + o.aae707 : "2" == o.aac004 ? n.$baseImgSrc + "/static/images/head0.png" : n.$baseImgSrc + "/static/images/head1.png", 
                                    n.baseInfo = t.ac01VO;
                                    var a = {};
                                    Object.assign(a, n.userInfo, o), e.removeStorageSync("userInfo"), e.setStorageSync("userInfo", a), 
                                    n.handleNotices(o);
                                } catch (e) {
                                    n.$utils.commonTipsModel("查询个人基础信息出错，请求检查基础信息！");
                                }
                            });
                        }
                    },
                    getUnreadNum: function() {
                        var e = this, n = {
                            method: "queryUserSig"
                        };
                        n.aae557 = "UT01" == this.userInfo.userType ? "1" : "2", n.aae558 = this.userInfo.aac001, 
                        n.aae559 = this.userInfo.aac003, this.$appRequest.post({
                            data: i({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            if (-1 == n.code) e.$utils.showToast(n.message); else {
                                var t = n.userNo;
                                e.$appRequest.post({
                                    data: {
                                        method: "getUnreadNum",
                                        userNo: t
                                    },
                                    loadStyle: !0
                                }).then(function(t) {
                                    -1 == t.code ? e.$utils.showToast(n.message) : e.unreadNum = t.unreadNum;
                                });
                            }
                        });
                    },
                    radioGroupChange: function(e) {
                        this.choose_aae008 = e;
                    },
                    fnChoose: function() {
                        var e = this;
                        if (this.$utils.checkLogin("10")) {
                            var n = {
                                method: "jy202_hrm500"
                            };
                            n.aac001 = this.userInfo.aac001, n.aac016 = this.choose_aae008, this.$appRequest.post({
                                data: i({}, n)
                            }).then(function(n) {
                                -1 == n.code ? e.$utils.showToast(n.message) : (e.show = !1, e.$utils.showToast("状态修改成功！"), 
                                e.getPersonBaseInfo());
                            });
                        }
                    },
                    handleNotices: function(e) {
                        this.notices = [], e.apply && this.notices.push("当前收到了" + e.apply + "条面试邀请"), e.delivers && this.notices.push("当前投递了" + e.delivers + "条简历"), 
                        e.collections && this.notices.push("当前收藏了" + e.collections + "条职位");
                    },
                    showAae008: function() {
                        this.$utils.checkLogin("10") && (this.show = !0);
                    },
                    toPageBaseInfo: function() {
                        if (this.userInfo && this.userInfo.realFlag) {
                            var n = this.baseInfo;
                            n.prePage = "personCenter", n.portrait = "", this.$utils.navigateTo("/pages/personPages/personInfo/personInfo?params=" + JSON.stringify(n));
                        } else e.showModal({
                            title: "温馨提示",
                            content: "您还未登录，请先登录！",
                            showCancel: !0,
                            success: function(n) {
                                n.confirm && e.navigateTo({
                                    url: "/pages/personPages/logins/login/login"
                                });
                            }
                        });
                    }
                }, "showAae008", function() {
                    this.userInfo && this.userInfo.realFlag ? this.show = !0 : e.showModal({
                        title: "温馨提示",
                        content: "您还未登录，请先登录！",
                        showCancel: !0,
                        success: function(n) {
                            n.confirm && e.navigateTo({
                                url: "/pages/personPages/logins/login/login"
                            });
                        }
                    });
                })
            };
            n.default = u;
        }).call(this, t(2).default, t(1).default);
    },
    1577: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1578), s = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = s.a;
    },
    1578: function(e, n, t) {}
}, [ [ 1571, "common/runtime", "common/vendor" ] ] ]);