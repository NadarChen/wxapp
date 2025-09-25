(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/cloud/index" ], {
    149: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var s = n(4);
            n(26), s(n(25));
            var o = s(n(150));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    150: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(151), o = n(153);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        n(155);
        var r = n(33), i = Object(r.default)(o.default, s.render, s.staticRenderFns, !1, null, "3a7200a4", null, !1, s.components, void 0);
        i.options.__file = "pagesJs/student/cloud/index.vue", t.default = i.exports;
    },
    151: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(152);
        n.d(t, "render", function() {
            return s.render;
        }), n.d(t, "staticRenderFns", function() {
            return s.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return s.recyclableRender;
        }), n.d(t, "components", function() {
            return s.components;
        });
    },
    152: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return s;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {});
        var s = function() {
            var e = this, t = (e.$createElement, e._self._c, e.classList.length), n = e.classList.length, s = e.recommendList.length, o = e.recommendList.length, a = e.resourcesList.length, r = e.resourcesList.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n,
                    g2: s,
                    g3: o,
                    g4: a,
                    g5: r
                }
            });
        }, o = !1, a = [];
        s._withStripped = !0;
    },
    153: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(154), o = n.n(s);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(a);
        t.default = o.a;
    },
    154: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var s = {
                components: {
                    StudentBarIndex: function() {
                        n.e("pagesJs/student/components/studentBar-index/studentBar-index").then(function() {
                            return resolve(n(3187));
                        }.bind(null, n)).catch(n.oe);
                    }
                },
                data: function() {
                    return {
                        statusBarHeight: 0,
                        navHeight: 44,
                        isNavChange: 0,
                        navIcon: this.$baseImgTwoSrc + "/images/stu-cloud-house.png",
                        classBgIcon01: this.$baseImgTwoSrc + "/images/stu-famousTeacher-icon02.png",
                        classBgIcon02: this.$baseImgTwoSrc + "/images/stu-famousTeacher-icon04.png",
                        phoneIcon: this.$baseImgTwoSrc + "/images/stu-cloud-phone.png",
                        classList: [],
                        recommendList: [],
                        resourcesList: [],
                        nullSrc02: this.$baseImgTwoSrc + "/images/stu-null-icon02.png",
                        userToken: "",
                        roleObj: {},
                        resourceTypeList: []
                    };
                },
                created: function() {
                    this.statusBarHeight = e.getSystemInfoSync().statusBarHeight, this.navHeight = 44 + this.statusBarHeight;
                },
                onPageScroll: function(e) {
                    e.scrollTop > 20 ? this.isNavChange = 1 : this.isNavChange = 0;
                },
                onLoad: function(e) {
                    this.getDic();
                },
                onShow: function() {
                    this.isRegisterPage(0);
                },
                mounted: function() {},
                methods: {
                    lookCoursePage: function(e) {
                        this.$utils.navigateTo("/pagesJs/student/cloud/myCollectionDetail?bde035=" + e.bde035 + "&bdf037=" + e.bdf037);
                    },
                    getDic: function() {
                        var e = this;
                        this.resourceTypeList = [], this.$appRequest.post({
                            url: "/app-api/approval/data/dictList",
                            data: {
                                dictType: [ "teach_Resource_type" ]
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res--getDic--------------------------------"), "0" === t.appcode && (t.data && t.data.length > 0 && (e.resourceTypeList = t.data, 
                            console.log(e.resourceTypeList, "this.resourceTypeList-------------------------------")), 
                            e.resourcesShow(), e.recommendShow());
                        });
                    },
                    lookPage: function(e) {
                        console.log("跳转------------------------------------"), this.$utils.navigateTo("/pagesJs/student/cloud/teacherResDetails?bde001=" + e.bde001 + "&bde011Name=" + e.bde011Name);
                    },
                    isRegisterPage: function(t) {
                        var n = e.getStorageSync("xas-token"), s = e.getStorageSync("userInfo");
                        if (this.userToken = n, this.roleObj = e.getStorageSync("roleObj"), console.log(this.userToken, "this.userToken------------"), 
                        console.log(this.roleObj, "this.roleObj------------"), n && s) this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? 1 === t ? this.$utils.navigateTo("/pagesJs/student/cloud/myCollection") : this.myCourcePage() : this.getPersonSign(t); else {
                            var o = this;
                            1 === t && e.showModal({
                                title: "提示",
                                content: "无登录信息，请重新登录",
                                success: function(t) {
                                    t.confirm ? (console.log("用户点击确定"), e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                    e.removeStorageSync("roleObj"), o.$utils.navigateTo("/pages/personPages/logins/login/login")) : t.cancel && console.log("用户点击取消");
                                }
                            });
                        }
                    },
                    myCourcePage: function() {
                        var e = this;
                        this.classList = [], this.$appRequest.post({
                            url: "/app-api/approval/myCurriculum/cloudStudentCurriculum",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data && null !== t.data && t.data.length > 0 && (e.classList = t.data), 
                            console.log(e.classList, "classList"));
                        });
                    },
                    recommendShow: function() {
                        var e = this;
                        this.recommendList = [], this.$appRequest.post({
                            url: "/app-api/approval/myCurriculum/teachingResource",
                            data: {},
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data && null !== t.data && t.data.length > 0 && (t.data.forEach(function(t) {
                                t.bde011Name = "", t.bde011 && null !== t.bde011 && "" !== t.bde011 && (t.bde011Name = e.getDicLabel(e.resourceTypeList, t.bde011)), 
                                t.bde009Url = "", t.bde009 && null !== t.bde009 && "" !== t.bde009 && (t.bde009Obj = JSON.parse(t.bde009), 
                                t.bde009Url = t.bde009Obj.fileBase64 && null !== t.bde009Obj.fileBase64 && "" !== t.bde009Obj.fileBase64 ? t.bde009Obj.fileBase64 : "");
                            }), e.recommendList = t.data), console.log(e.recommendList, "recommendList"));
                        });
                    },
                    getDicLabel: function(e, t) {
                        return e.filter(function(e) {
                            return e.value === t;
                        }).length > 0 ? e.filter(function(e) {
                            return e.value === t;
                        })[0].label : "";
                    },
                    getTime: function(e) {
                        return e && null !== e && "" !== e ? e.slice(0, 11) : "";
                    },
                    resourcesShow: function() {
                        var e = this;
                        this.resourcesList = [], this.$appRequest.post({
                            url: "/app-api/approval/teachingResource/pageQuery",
                            data: {
                                pageIndex: 1,
                                pageSize: 4,
                                isUser: 2
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data.data && null !== t.data.data && t.data.data.length > 0 && (t.data.data.forEach(function(t) {
                                t.bde011Name = "", t.bde011 && null !== t.bde011 && "" !== t.bde011 && (t.bde011Name = e.getDicLabel(e.resourceTypeList, t.bde011)), 
                                t.bde009Url = "", t.bde009 && null !== t.bde009 && "" !== t.bde009 && (t.bde009Obj = JSON.parse(t.bde009), 
                                t.bde009Url = t.bde009Obj.fileBase64 && null !== t.bde009Obj.fileBase64 && "" !== t.bde009Obj.fileBase64 ? t.bde009Obj.fileBase64 : "");
                            }), e.resourcesList = t.data.data), console.log(e.resourcesList, "resourcesList"));
                        });
                    },
                    resourcesMore: function() {
                        this.$utils.navigateTo("/pagesJs/student/cloud/teacherRes");
                    },
                    getPersonSign: function(t) {
                        var n = this;
                        console.log(this.userToken, "this.userToken-----------------"), this.$appRequest.post({
                            url: "/app-api/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656897581466632194"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(s) {
                            "0" === s.appcode ? s.data.userAccount && null !== s.data.userAccount && "" !== s.data.userAccount ? (e.setStorageSync("roleObj", {
                                userAccount: s.data.userAccount,
                                userName: s.data.userName,
                                userCode: s.data.userCode,
                                accessToken: s.data.accessToken,
                                refreshToken: s.data.refreshToken,
                                isIn: s.data.isIn,
                                bdc026: s.data.bdc026,
                                bdc002: s.data.bdc002
                            }), n.roleObj = s.data, 1 === t ? n.$utils.navigateTo("/pagesJs/student/cloud/myCollection") : n.myCourcePage()) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === s.appcode && n.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(t) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                n.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    homePage: function() {
                        e.reLaunch({
                            url: "/pages/index/index"
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    155: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(156), o = n.n(s);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(a);
        t.default = o.a;
    },
    156: function(e, t, n) {}
}, [ [ 149, "common/runtime", "common/vendor" ] ] ]);