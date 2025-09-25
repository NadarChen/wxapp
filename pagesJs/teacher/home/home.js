(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/teacher/home/home" ], {
    494: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var s = n(4);
            n(26), s(n(25));
            var a = s(n(495));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    495: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(496), a = n(498);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        n(500);
        var i = n(33), c = Object(i.default)(a.default, s.render, s.staticRenderFns, !1, null, "ce1b01bc", null, !1, s.components, void 0);
        c.options.__file = "pagesJs/teacher/home/home.vue", t.default = c.exports;
    },
    496: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(497);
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
    497: function(e, t, n) {
        "use strict";
        var s;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return s;
        });
        try {
            s = {
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uCalendar: function() {
                    return n.e("uview-ui/components/u-calendar/u-calendar").then(n.bind(null, 3217));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var e = this, t = (e.$createElement, e._self._c, 1 === e.isTeacher ? Number(e.noticeNum) : null), n = 1 === e.isTeacher ? e.__map(e.funList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    m1: "抽查指令" === t.name && Number(e.instructionNum) > 0
                };
            }) : null, s = e.personList.length > 0 && 1 === e.isTeacher, a = s ? e.personList.length : null, o = e.studentList.length > 0 && 1 === e.isTeacher, i = o ? e.studentList.length : null, c = e.classChangeList.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: t,
                    l0: n,
                    g0: s,
                    g1: a,
                    g2: o,
                    g3: i,
                    g4: c
                }
            });
        }, o = !1, i = [];
        a._withStripped = !0;
    },
    498: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(499), a = n.n(s);
        for (var o in s) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(o);
        t.default = a.a;
    },
    499: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                data: function() {
                    return {
                        statusBarHeight: 0,
                        navHeight: 44,
                        isNavChange: 0,
                        noticeNum: 0,
                        funList: [ {
                            icon: this.$baseImgTwoSrc + "/images/home_icon_wdbj@3x.png",
                            name: "我的班级",
                            url: "/pagesJs/teacher/class/list"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/home_icon_wdkb@3x.png",
                            name: "我的课表",
                            url: "/pagesJs/teacher/classSchedule/index"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/techer-instruct-icon02.png",
                            name: "抽查指令",
                            url: "/pagesJs/teacher/home/instructions"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/home_icon_xyqj@3x.png",
                            name: "学员请假",
                            url: "/pagesJs/teacher/student/leaveList"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/home_icon_yxxy@3x.png",
                            name: "意向学员",
                            url: "/pagesJs/teacher/student/intentionList"
                        } ],
                        studentList: [],
                        studentIndex: 0,
                        currentDate: "",
                        changeShow: !1,
                        classChangeList: [],
                        selectIndex: 0,
                        calendarShow: !1,
                        mode: "date",
                        personList: [],
                        personIndex: 0,
                        changeType: 0,
                        currentDate2: "",
                        bgScr: this.$baseImgTwoSrc + "/images/home_img_bj@3x.png",
                        topIconSrc: this.$baseImgTwoSrc + "/images/mine_icon_label_student@3x.png",
                        funIconSrc01: this.$baseImgTwoSrc + "/images/mine_Clock_bj@3x.png",
                        funIconSrc02: this.$baseImgTwoSrc + "/images/home_icon_Clock@3x.png",
                        funIconSrc03: this.$baseImgTwoSrc + "/images/ming_message_bj@3x.png",
                        funIconSrc04: this.$baseImgTwoSrc + "/images/home_icon_message@3x.png",
                        stiticIconSrc01: this.$baseImgTwoSrc + "/images/home_icon_numberofpeople@3x.png",
                        stiticIconSrc02: this.$baseImgTwoSrc + "/images/home_icon_attendancerate@3x.png",
                        popIconSrc01: this.$baseImgTwoSrc + "/images/home_icon_findtraining_Training@3x.png",
                        popIconSrc02: this.$baseImgTwoSrc + "/images/编组_@3x.png",
                        topIconSrc02: this.$baseImgTwoSrc + "/images/mine_icon_label_student@3x-2.png",
                        areaShow: !1,
                        addrs: [],
                        selectedAddr: "",
                        aab301_dsc: "",
                        isTeacher: 0,
                        newsList: [],
                        newsSrc01: this.$baseImgTwoSrc + "/images/inform_icon_new_@3x-9.png",
                        userToken: "",
                        userType: "",
                        nullSrc02: this.$baseImgTwoSrc + "/images/Defaultimage_nodata@2x.png",
                        roleObj: {
                            userName: ""
                        },
                        instructionNum: 0,
                        navIcon: this.$baseImgTwoSrc + "/images/stu-cloud-house.png"
                    };
                },
                created: function() {
                    this.statusBarHeight = e.getSystemInfoSync().statusBarHeight, this.navHeight = 44 + this.statusBarHeight;
                },
                onPageScroll: function(e) {
                    e.scrollTop > 20 ? this.isNavChange = 1 : this.isNavChange = 0;
                },
                onLoad: function(t) {
                    var n = this, s = e.getStorageSync("xas-token"), a = e.getStorageSync("userInfo");
                    console.log(a, "userInfo----------------------"), this.userToken = s, this.userType = a.userType, 
                    s && a ? this.getPersonSign() : this.$utils.showModalOnce("提示", "无登录信息，请重新登录", !1, function(t) {
                        e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                        n.$utils.navigateTo("/pages/personPages/logins/login/login");
                    });
                },
                onShow: function() {
                    this.studentIndex = 0, this.personIndex = 0;
                    var t = new Date(), n = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), a = String(t.getDate()).padStart(2, "0");
                    this.currentDate = n + "-" + s + "-" + a, this.roleObj = e.getStorageSync("roleObj"), 
                    console.log(this.roleObj, "roleObj--------"), this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount && (this.roleObj.userAccountPlus = this.roleObj.userAccount.substring(0, 6) + "********" + this.roleObj.userAccount.slice(-2), 
                    this.isTeacher = this.roleObj.isIn, this.studentStaticsPage(), this.personStaticsPage(), 
                    this.instructionNumPage(), this.showListPgae());
                },
                mounted: function() {
                    this.addrs = this.$appStorage.getProvenceCode(this);
                    var t = e.getStorageSync("city");
                    t && t.label && t.value && (this.selectedAddr = t.value, this.aab301_dsc = t.label);
                },
                methods: {
                    homePage: function() {
                        e.reLaunch({
                            url: "/pages/index/index"
                        });
                    },
                    showListPgae: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/message/teacherList",
                            data: {
                                bdc067: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data && null !== t.data && t.data.length > 0 ? e.noticeNum = t.data.filter(function(e) {
                                return e.bac088 && "" !== e.bac088 && null !== e.bac088 && 0 === Number(e.bac088);
                            }).length : e.noticeNum = 0, console.log(e.noticeNum, "this.noticeNum--------------------"));
                        });
                    },
                    instructionNumPage: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/teacherCommandCheck/doCount",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            "0" === t.appcode && (e.instructionNum = t.data);
                        });
                    },
                    getPersonSign: function() {
                        var t = this;
                        console.log(this.userToken, "this.userToken-----------------"), this.$appRequest.post({
                            url: "/app-api/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656898642302582786"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            "0" === n.appcode ? (e.setStorageSync("roleObj", {
                                userAccount: n.data.userAccount,
                                userName: n.data.userName,
                                userCode: n.data.userCode,
                                accessToken: n.data.accessToken,
                                refreshToken: n.data.refreshToken,
                                isIn: n.data.isIn,
                                bdc026: n.data.bdc026,
                                bdc002: n.data.bdc002
                            }), t.roleObj = n.data, t.isTeacher = t.roleObj.isIn, t.roleObj.userAccount && null !== t.roleObj.userAccount && "" !== t.roleObj.userAccount && (t.roleObj.userAccountPlus = t.roleObj.userAccount.substring(0, 6) + "********" + t.roleObj.userAccount.slice(-2), 
                            t.isTeacher = t.roleObj.isIn, t.studentStaticsPage(), t.personStaticsPage(), t.instructionNumPage(), 
                            t.showListPgae())) : "1008611" === n.appcode && t.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(n) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                t.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    lookPage: function(e) {
                        1 === e.type || (2 === e.type ? this.$utils.navigateTo("/pagesJs/teacher/notice/newOneDetails?bdc001=1823562806299660288") : this.$utils.navigateTo("/pagesJs/teacher/notice/newTwoDetails?bdc001=1823562806299660288"));
                    },
                    fnSelectAddr: function(t) {
                        this.selectedAddr = t.value, this.aab301_dsc = t.label, this.areaShow = !1, e.setStorageSync("city", {
                            label: t.label,
                            value: t.value,
                            desc: t.desc
                        });
                    },
                    initLocation: function() {
                        var t = this;
                        console.log("你的好日子res大傻逼------------------"), e.getLocation({
                            type: "gcj02",
                            success: function(n) {
                                console.log(n, "res大傻逼------------------"), t.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: n.latitude,
                                        longitude: n.longitude
                                    },
                                    success: function(n) {
                                        var s = n.result.ad_info.adcode.slice(0, 4), a = t.addrs.find(function(e, t) {
                                            return e.value == s;
                                        });
                                        console.log("isHave", a), a ? (e.setStorageSync("city", {
                                            label: a.label,
                                            value: a.value,
                                            desc: a.desc
                                        }), t.selectedAddr = a.value, t.aab301_dsc = a.label) : (e.setStorageSync("city", {
                                            label: "云南省",
                                            value: "5300",
                                            desc: "yns"
                                        }), t.selectedAddr = "5300", t.aab301_dsc = "云南省");
                                    },
                                    fail: function(e) {
                                        console.log(e, "error");
                                    }
                                });
                            },
                            fail: function(t) {
                                "getLocation:fail auth deny" == t.errMsg && e.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    areaOpen: function() {
                        this.areaShow = !0;
                    },
                    cancelPage: function() {
                        this.areaShow = !1;
                    },
                    personStaticsPage: function() {
                        var e = this, t = new Date(), n = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), a = String(t.getDate()).padStart(2, "0"), o = String(t.getHours()).padStart(2, "0"), i = String(t.getMinutes()).padStart(2, "0"), c = String(t.getSeconds()).padStart(2, "0");
                        this.currentDate2 = n + "-" + s + "-" + a + " " + o + ":" + i + ":" + c, this.$appRequest.post({
                            url: "/app-api/approval/attendance/teacherCount",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.personList = t.data);
                        });
                    },
                    openCalendar: function() {
                        this.calendarShow = !0;
                    },
                    calendarChange: function(e) {
                        this.studentIndex = 0, this.currentDate = e.result, this.studentStaticsPage();
                    },
                    selectClassChange: function(e) {
                        this.selectIndex = e;
                    },
                    changeStudent: function(e) {
                        this.changeType = e, 1 === e ? (this.classChangeList = this.personList, this.selectIndex = this.personIndex) : (this.classChangeList = this.studentList, 
                        this.selectIndex = this.studentIndex), this.changeShow = !0;
                    },
                    changeClassOrder: function() {
                        1 === this.changeType ? this.personIndex = this.selectIndex : this.studentIndex = this.selectIndex, 
                        this.changeShow = !1;
                    },
                    changeClose: function() {
                        this.changeShow = !1;
                    },
                    studentStaticsPage: function() {
                        var e = this;
                        console.log(this.currentDate, "this.currentDate"), console.log(this.roleObj.userAccount, "this.roleObj.userAccount"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/homeStuCount",
                            data: {
                                bdc002: this.currentDate,
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.studentList = t.data);
                        });
                    },
                    noticePage: function() {
                        this.$utils.navigateTo("/pagesJs/teacher/notice/index");
                    },
                    attendancePage: function() {
                        this.$utils.navigateTo("/pagesJs/teacher/attendance/index");
                    },
                    personPage: function() {
                        this.$utils.navigateTo("/pagesJs/teacher/home/personalData");
                    },
                    functionPage: function(e) {
                        this.$utils.navigateTo(e.url);
                    }
                }
            };
            t.default = n;
        }).call(this, n(2).default);
    },
    500: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(501), a = n.n(s);
        for (var o in s) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(o);
        t.default = a.a;
    },
    501: function(e, t, n) {}
}, [ [ 494, "common/runtime", "common/vendor" ] ] ]);