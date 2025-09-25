(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/my/index" ], {
    165: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var s = t(4);
            t(26), s(t(25));
            var o = s(t(166));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    166: function(e, n, t) {
        "use strict";
        t.r(n);
        var s = t(167), o = t(169);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(171);
        var u = t(33), i = Object(u.default)(o.default, s.render, s.staticRenderFns, !1, null, "7dad9cb3", null, !1, s.components, void 0);
        i.options.__file = "pagesJs/student/my/index.vue", n.default = i.exports;
    },
    167: function(e, n, t) {
        "use strict";
        t.r(n);
        var s = t(168);
        t.d(n, "render", function() {
            return s.render;
        }), t.d(n, "staticRenderFns", function() {
            return s.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return s.recyclableRender;
        }), t.d(n, "components", function() {
            return s.components;
        });
    },
    168: function(e, n, t) {
        "use strict";
        var s;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return s;
        });
        try {
            s = {
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, u = [];
        o._withStripped = !0;
    },
    169: function(e, n, t) {
        "use strict";
        t.r(n);
        var s = t(170), o = t.n(s);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return s[e];
            });
        }(a);
        n.default = o.a;
    },
    170: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var s = {
                components: {
                    StudentBarIndex: function() {
                        t.e("pagesJs/student/components/studentBar-index/studentBar-index").then(function() {
                            return resolve(t(3187));
                        }.bind(null, t)).catch(t.oe);
                    }
                },
                data: function() {
                    return {
                        statusBarHeight: 0,
                        navHeight: 44,
                        isNavChange: 0,
                        navIcon: this.$baseImgTwoSrc + "/images/stu-cloud-house.png",
                        bgScr: this.$baseImgTwoSrc + "/images/stu-mine-bg01.png",
                        tagIcon: this.$baseImgTwoSrc + "/images/stu-mine-tag01.png",
                        headIcon01: this.$baseImgTwoSrc + "/images/stu-mine-head01.png",
                        headIcon02: this.$baseImgTwoSrc + "/images/stu-famousTeacher-icon01.png",
                        funBg01: this.$baseImgTwoSrc + "/images/stu-mine-bg02.png",
                        funBg02: this.$baseImgTwoSrc + "/images/stu-mine-bg03.png",
                        funIcon01: this.$baseImgTwoSrc + "/images/stu-mine-fun01.png",
                        funIcon02: this.$baseImgTwoSrc + "/images/stu-mine-fun02.png",
                        funList: [ {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun03.png",
                            name: "我的班级",
                            url: "/pagesJs/student/home/myClass"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun04.png",
                            name: "我的课程",
                            url: "/pagesJs/student/my/myCourses"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun05.png",
                            name: "我的证书",
                            url: "/pagesJs/student/my/myCertificate"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun06.png",
                            name: "我的补贴",
                            url: "/pagesJs/student/my/mySubsidy"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun07.png",
                            name: "我的培训券",
                            url: "/pagesJs/student/home/trainingVoucher"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun08.png",
                            name: "我的订单",
                            url: "/pagesJs/student/my/myOrder"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-mine-fun09.png",
                            name: "我的收藏",
                            url: "/pagesJs/student/my/myCollection"
                        } ],
                        userToken: "",
                        roleObj: {},
                        newNum: 0
                    };
                },
                created: function() {
                    this.statusBarHeight = e.getSystemInfoSync().statusBarHeight, this.navHeight = 44 + this.statusBarHeight;
                },
                onPageScroll: function(e) {
                    e.scrollTop > 20 ? this.isNavChange = 1 : this.isNavChange = 0;
                },
                onLoad: function(e) {},
                onShow: function() {
                    console.log("测试哈哈哈哈哈哈哈哈---------"), this.isRegisterPage("", 0);
                },
                mounted: function() {},
                methods: {
                    showListPgae: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/message/List",
                            data: {
                                bdc067: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            console.log(n, "res----------------------------------"), "0" === n.appcode && (n.data && null !== n.data && n.data.length > 0 ? e.newNum = n.data.filter(function(e) {
                                return e.bac088 && "" !== e.bac088 && null !== e.bac088 && 0 === Number(e.bac088);
                            }).length : e.newNum = 0, console.log(e.newNum, "this.newNum--------------------"));
                        });
                    },
                    isRegisterPage: function(n, t) {
                        console.log(n, t, "isRegisterPage------------");
                        var s = e.getStorageSync("xas-token"), o = e.getStorageSync("userInfo");
                        if (this.userToken = s, this.roleObj = e.getStorageSync("roleObj"), console.log(this.userToken, "this.userToken------------"), 
                        console.log(this.roleObj, "this.roleObj------------"), s && o) this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? (this.roleObj.userAccountPlus = this.roleObj.userAccount.substring(0, 6) + "********" + this.roleObj.userAccount.slice(-2), 
                        1 === t ? this.$utils.navigateTo("/pagesJs/student/home/attendanceClock") : 2 === t ? this.$utils.navigateTo("/pagesJs/student/my/message") : 3 === t ? this.$utils.navigateTo(n.url) : 0 === t && this.showListPgae()) : this.getPersonSign(n, t); else {
                            var a = this;
                            e.showModal({
                                title: "提示",
                                content: "无登录信息，请重新登录",
                                success: function(n) {
                                    n.confirm ? (console.log("用户点击确定"), e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                    e.removeStorageSync("roleObj"), a.$utils.navigateTo("/pages/personPages/logins/login/login")) : n.cancel && console.log("用户点击取消");
                                }
                            });
                        }
                    },
                    getPersonSign: function(n, t) {
                        var s = this;
                        console.log(this.userToken, "this.userToken-----------------"), this.$appRequest.post({
                            url: "/app-api/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656897581466632194"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(o) {
                            "0" === o.appcode ? o.data.userAccount && null !== o.data.userAccount && "" !== o.data.userAccount ? (e.setStorageSync("roleObj", {
                                userAccount: o.data.userAccount,
                                userName: o.data.userName,
                                userCode: o.data.userCode,
                                accessToken: o.data.accessToken,
                                refreshToken: o.data.refreshToken,
                                isIn: o.data.isIn,
                                bdc026: o.data.bdc026,
                                bdc002: o.data.bdc002
                            }), s.roleObj = o.data, s.roleObj.userAccount && null !== s.roleObj.userAccount && "" !== s.roleObj.userAccount && (s.roleObj.userAccountPlus = s.roleObj.userAccount.substring(0, 6) + "********" + s.roleObj.userAccount.slice(-2)), 
                            1 === t ? s.$utils.navigateTo("/pagesJs/student/home/attendanceClock") : 2 === t ? s.$utils.navigateTo("/pagesJs/student/my/message") : 3 === t ? s.$utils.navigateTo(n.url) : 0 === t && s.showListPgae()) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === o.appcode && s.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(n) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                s.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    personDate: function(e) {
                        this.$utils.navigateTo("/pagesJs/student/my/personalData");
                    },
                    homePage: function() {
                        e.reLaunch({
                            url: "/pages/index/index"
                        });
                    }
                }
            };
            n.default = s;
        }).call(this, t(2).default);
    },
    171: function(e, n, t) {
        "use strict";
        t.r(n);
        var s = t(172), o = t.n(s);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return s[e];
            });
        }(a);
        n.default = o.a;
    },
    172: function(e, n, t) {}
}, [ [ 165, "common/runtime", "common/vendor" ] ] ]);