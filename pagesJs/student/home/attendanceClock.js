(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/home/attendanceClock" ], {
    173: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var s = n(4);
            n(26), s(n(25));
            var o = s(n(174));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    174: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(175), o = n(177);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(179);
        var c = n(33), a = Object(c.default)(o.default, s.render, s.staticRenderFns, !1, null, "4e157b0e", null, !1, s.components, void 0);
        a.options.__file = "pagesJs/student/home/attendanceClock.vue", t.default = a.exports;
    },
    175: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(176);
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
    176: function(e, t, n) {
        "use strict";
        var s;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return c;
        }), n.d(t, "recyclableRender", function() {
            return i;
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
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, 0 === e.staticsIndex ? e.__map(e.punchCard, function(t, n) {
                var s = e.__get_orig(t), o = Number(t.clockType), i = 1 !== o ? Number(t.clockType) : null, c = 1 !== o && 2 !== i ? Number(t.clockType) : null, a = 1 !== o && 2 !== i && 3 !== c ? Number(t.clockType) : null, r = Number(t.isClock), l = 0 === r ? 1 === Number(t.clockType) || 3 === Number(t.clockType) : null, u = 0 === r ? 2 === Number(t.clockType) || 4 === Number(t.clockType) : null, d = Number(t.isClock), h = 1 === d && t.actualClockTime && null !== t.actualClockTime && "" !== t.actualClockTime ? e.getTime(t.actualClockTime) : null, g = 1 === d ? Number(t.clockType) : null, p = 1 === d && 1 !== g ? Number(t.clockType) : null, f = 1 === d && 1 !== g && 2 !== p ? Number(t.clockType) : null;
                return {
                    $orig: s,
                    m0: o,
                    m1: i,
                    m2: c,
                    m3: a,
                    m4: r,
                    m5: l,
                    m6: u,
                    m7: d,
                    m8: h,
                    m9: g,
                    m10: p,
                    m11: f,
                    m12: 1 === d && 1 !== g && 2 !== p && 3 !== f ? Number(t.clockType) : null,
                    m13: Number(t.isClock)
                };
            }) : null), n = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 : null, s = 1 === e.staticsIndex ? e.personList.length : null, o = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && null !== e.personList[e.personIndex].one : null, i = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && null !== e.personList[e.personIndex].two : null, c = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && null !== e.personList[e.personIndex].three : null, a = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && null !== e.personList[e.personIndex].four : null, r = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && null !== e.personList[e.personIndex].five : null, l = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 : null, u = 1 === e.staticsIndex ? e.personList && e.personList.length > 0 && e.personList[e.personIndex].teacherCountDetailVos && e.personList[e.personIndex].teacherCountDetailVos.length > 0 : null, d = 1 === e.staticsIndex && u ? e.__map(e.personList[e.personIndex].teacherCountDetailVos, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    m14: t.bde024 && null !== t.bde024 && "" !== t.bde024 ? e.getTime(t.bde051) : null,
                    m15: t.bde024 && null !== t.bde024 && "" !== t.bde024 ? e.getTime(t.bde028) : null,
                    m16: 3 === t.statusOne && 3 === t.statusTwo || !t.bdc003 || null === t.bdc003 || "" === t.bdc003 ? null : e.getTime(t.bdc003),
                    m17: 3 === t.statusOne && 3 === t.statusTwo || !t.bdc008 || null === t.bdc008 || "" === t.bdc008 ? null : e.getTime(t.bdc008)
                };
            }) : null, h = e.classChangeList.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t,
                    g0: n,
                    g1: s,
                    g2: o,
                    g3: i,
                    g4: c,
                    g5: a,
                    g6: r,
                    g7: l,
                    g8: u,
                    l1: d,
                    g9: h
                }
            });
        }, i = !1, c = [];
        o._withStripped = !0;
    },
    177: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(178), o = n.n(s);
        for (var i in s) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(i);
        t.default = o.a;
    },
    178: function(e, t, n) {
        "use strict";
        (function(e) {
            var s = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = s(n(5)), i = s(n(11)), c = {
                data: function() {
                    var e;
                    return e = {
                        personList: [],
                        personIndex: 0,
                        currentDate: "",
                        roleObj: {},
                        nullSrc01: this.$baseImgTwoSrc + "/images/stu-null-icon01.png",
                        staticSrc01: this.$baseImgTwoSrc + "/images/stu-attendance-icon01.png",
                        staticSrc02: this.$baseImgTwoSrc + "/images/stu-attendance-icon02.png",
                        staticSrc03: this.$baseImgTwoSrc + "/images/directory_icon@3x-29.png",
                        changeShow: !1,
                        classChangeList: [],
                        selectIndex: 0,
                        staticsTabList: [ {
                            name: "考勤打卡",
                            id: 0,
                            isShow: !0
                        }, {
                            name: "打卡详情",
                            id: 1,
                            isShow: !0
                        } ],
                        staticsIndex: 1
                    }, (0, i.default)(e, "personList", []), (0, i.default)(e, "isCourse", 1), (0, i.default)(e, "form", {
                        bde024: [],
                        bdf037: [],
                        bvf011: []
                    }), (0, i.default)(e, "addressObj", {
                        bdc004: "",
                        bdc005: "",
                        bdc006: ""
                    }), (0, i.default)(e, "courseShow", !1), (0, i.default)(e, "currentTime", ""), (0, 
                    i.default)(e, "userToken", ""), (0, i.default)(e, "techerQrCodeToken", ""), (0, 
                    i.default)(e, "bdc010", ""), (0, i.default)(e, "bdc011", ""), (0, i.default)(e, "isPunchAudit", 0), 
                    (0, i.default)(e, "getLocationTip", ""), (0, i.default)(e, "popShow", !1), (0, i.default)(e, "isOk", 0), 
                    (0, i.default)(e, "cheackSrc02", this.$baseImgTwoSrc + "/images/Maskgroup@3x-4.png"), 
                    (0, i.default)(e, "cheackSrc01", this.$baseImgTwoSrc + "/images/Maskgroup@3x-3.png"), 
                    (0, i.default)(e, "classList", []), (0, i.default)(e, "punchCard", []), (0, i.default)(e, "signIndex", 0), 
                    (0, i.default)(e, "formPlus", {}), (0, i.default)(e, "signObj", {}), e;
                },
                onLoad: function(t) {
                    console.log(t, "修补你滴大门牙------222----------");
                    var n = e.getStorageSync("xas-token"), s = e.getStorageSync("userInfo");
                    if (this.userToken = n, n && s) if (t.techerQrCode) {
                        var o = decodeURIComponent(t.techerQrCode);
                        o.indexOf("TeacherClockQrCode") > 0 ? (this.techerQrCodeToken = this.resetJson2(o).token, 
                        this.isRegisterPage(2)) : (e.showToast({
                            title: "二维码识别异常！",
                            icon: "none",
                            duration: 5e3
                        }), this.staticsIndex = 1, this.isRegisterPage(1));
                    } else this.staticsIndex = 1, this.isRegisterPage(1); else {
                        var i = this;
                        e.showModal({
                            title: "提示",
                            content: "无登录信息，请重新登录",
                            success: function(t) {
                                t.confirm ? (console.log("用户点击确定"), e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                e.removeStorageSync("roleObj"), i.$utils.navigateTo("/pages/personPages/logins/login/login")) : t.cancel && console.log("用户点击取消");
                            }
                        });
                    }
                },
                mounted: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: "WR3BZ-VXILZ-FOWXJ-7GUZE-T7ETV-WDFS4"
                    });
                },
                onShow: function() {
                    this.personIndex = 0, this.intervalId = setInterval(this.updateTime, 1e3);
                },
                onUnload: function() {
                    this.intervalId && clearInterval(this.intervalId);
                },
                methods: {
                    popClose: function() {
                        this.popShow = !1;
                    },
                    getCurrentDate: function() {
                        var e = new Date(), t = e.getFullYear(), n = (e.getMonth() + 1).toString().padStart(2, "0"), s = e.getDate().toString().padStart(2, "0");
                        return "".concat(t, "-").concat(n, "-").concat(s);
                    },
                    signPage: function() {
                        if (1 === this.isCourse) if (0 === this.signObj.isSelect) if (this.currentTime > this.signObj.clockStartTime && this.currentTime < this.signObj.clockEndTime) if (this.addressObj.bdc005 && null !== this.addressObj.bdc005 && "" !== this.addressObj.bdc005 && this.addressObj.bdc006 && null !== this.addressObj.bdc006 && "" !== this.addressObj.bdc006) if (this.formPlus.clockType = this.signObj.clockType, 
                        this.formPlus.bdf036 = this.classList[0].bdf036, this.formPlus.aac044 = e.getStorageSync("roleObj").userAccount, 
                        this.formPlus.aac003 = e.getStorageSync("roleObj").userName, 1 === Number(this.signObj.clockType) || 3 === Number(this.signObj.clockType)) this.formPlus.bde053 = this.getCurrentDate() + " " + this.currentTime, 
                        this.formPlus.bdc004 = this.addressObj.bdc004, this.formPlus.bdc005 = this.addressObj.bdc005, 
                        this.formPlus.bdc006 = this.addressObj.bdc006, this.faceRecognition(); else if (this.formPlus.bde030 = this.getCurrentDate() + " " + this.currentTime, 
                        this.formPlus.bdc009 = this.addressObj.bdc004, this.formPlus.bdc010 = this.addressObj.bdc005, 
                        this.formPlus.bdc011 = this.addressObj.bdc006, this.currentTime > this.signObj.clockTime) this.faceRecognition(); else {
                            var t = this;
                            e.showModal({
                                title: "温馨提示",
                                content: "是否确认早退，早退将不能获得该课程学时，是否继续？",
                                success: function(e) {
                                    e.confirm && t.faceRecognition();
                                }
                            });
                        } else e.showToast({
                            title: "请获取当前地址，再进行操作！",
                            icon: "none"
                        }); else this.currentTime < this.signObj.clockStartTime ? e.showToast({
                            title: "该时间段不能进行操作，请耐心等待！",
                            icon: "none"
                        }) : (e.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        }), this.punchCard[this.signIndex].isSelect = 1, this.getPunchCardTime()); else 1 === Number(this.signObj.isClock) ? e.showToast({
                            title: "您已打卡，请勿重复操作！",
                            icon: "none"
                        }) : e.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        });
                    },
                    faceRecognition: function() {
                        var e = this;
                        this.$utils.checkFace(this, {
                            aac002: this.roleObj.userAccount,
                            aac003: this.roleObj.userName
                        }).then(function(t) {
                            console.log(t, "res-------认证通过----------------------------"), t ? e.signApi() : (e.isOk = 2, 
                            e.popShow = !0, e.$utils.showModal("提示", "认证失败！", !1, function() {}));
                        });
                    },
                    signApi: function() {
                        var t = this, n = {};
                        (n = this.formPlus).personType = 2, console.log(n, "params-----"), this.$appRequest.post({
                            url: "/app-api/approval/attendance/newStudentAndTeacher",
                            data: n,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            console.log(n, "res----------------------------------"), "0" === n.appcode ? (t.popShow = !0, 
                            e.showToast({
                                title: "打卡成功！",
                                icon: "none"
                            }), t.getPunchCardTime()) : "1008611" === n.appcode && e.showToast({
                                title: n.msg,
                                icon: "none"
                            });
                        });
                    },
                    isGetPunchCard: function(t, n, s) {
                        var o = this;
                        console.log(t, n, s, "校验");
                        var i = {};
                        i.check = this.techerQrCodeToken, i.aac044 = this.roleObj.userAccount, i.bdc010 = this.bdc010, 
                        i.bdc011 = this.bdc011, console.log(i, "params---修补你的大门牙-----------------------------"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/checkToken",
                            data: i,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(i) {
                            console.log(i, "res----------------------------------"), "0" === i.appcode ? i.data.beStu || i.data.distance || i.data.overTime ? 1 === t ? i.data.overTime && i.data.beStu ? (o.staticsIndex = 0, 
                            o.isPunchAudit = 1, o.getCurrentLocation(), o.getBasicPage()) : i.data.overTime ? i.data.beStu || e.showModal({
                                title: "温馨提示",
                                content: "当前学员不是本次打卡班级学员, 请找班主任核实！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : e.showModal({
                                title: "温馨提示",
                                content: "二维码已过期, 请班主任刷新二维码后再扫描！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : i.data.beStu && i.data.distance && i.data.overTime ? (o.signIndex = s, o.signObj = n, 
                            o.signPage()) : i.data.overTime ? i.data.beStu ? i.data.distance || e.showModal({
                                title: "温馨提示",
                                content: "当前学员距离班主任较远, 请刷新当前地址后重试！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : e.showModal({
                                title: "温馨提示",
                                content: "当前学员不是本次打卡班级学员, 请找班主任核实！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : e.showModal({
                                title: "温馨提示",
                                content: "二维码已过期, 请班主任刷新二维码后再扫描！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : i.data.overTime ? i.data.beStu ? i.data.distance || e.showModal({
                                title: "温馨提示",
                                content: "当前学员距离班主任较远, 请刷新当前地址后重试！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : e.showModal({
                                title: "温馨提示",
                                content: "当前学员不是本次打卡班级学员, 请找班主任核实！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : e.showModal({
                                title: "温馨提示",
                                content: "二维码已过期, 请班主任刷新二维码后再扫描！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            }) : "1008611" === i.appcode && e.showModal({
                                title: "温馨提示",
                                content: "二维码已过期或不存在, 请班主任刷新二维码后再扫描！",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && console.log("用户点击确定");
                                }
                            });
                        });
                    },
                    isRegisterPage: function(t) {
                        this.roleObj = e.getStorageSync("roleObj"), console.log(this.roleObj, "this.roleObj-------------------"), 
                        this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? (this.bdc010 = "", 
                        this.bdc011 = "", 2 === t && this.isGetPunchCard(1, {}, ""), this.personStatics(), 
                        this.updateTime()) : this.getPersonSign(t);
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
                            }), n.roleObj = s.data, n.roleObj.userAccount && null !== n.roleObj.userAccount && "" !== n.roleObj.userAccount && (n.roleObj.userAccountPlus = n.roleObj.userAccount.substring(0, 6) + "********" + n.roleObj.userAccount.slice(-2)), 
                            2 === t && n.isGetPunchCard(1, {}, ""), n.personStatics(), n.updateTime()) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === s.appcode && n.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(t) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                n.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    resetJson2: function(e) {
                        var t = {};
                        if (!e) return t;
                        var n = e.indexOf("?") > -1, s = e;
                        if (n) {
                            var o = e.split("?");
                            if (o.length < 2) return t;
                            s = o[1];
                        }
                        var i = s.indexOf("&") > -1 ? "&" : ",";
                        return s.split(i).forEach(function(e) {
                            var n = e.indexOf("=");
                            if (-1 !== n) {
                                var s = e.substring(0, n).trim(), o = e.substring(n + 1).trim();
                                t[s] = decodeURIComponent(o || "");
                            }
                        }), t;
                    },
                    getCurrentLocation: function() {
                        var t = this;
                        console.log("大傻春你在干什么getCurrentLocation----res-----------------------"), e.showLoading({
                            title: "定位中"
                        }), e.getLocation({
                            type: "gcj02",
                            altitude: !0,
                            isHighAccuracy: !0,
                            success: function(n) {
                                console.log(n, "getCurrentLocation----res-----------------------"), t.getLocationTip = "", 
                                t.addressObj.bdc005 = n.longitude, t.addressObj.bdc006 = n.latitude, t.bdc010 = n.longitude, 
                                t.bdc011 = n.latitude, e.hideLoading(), t.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: n.latitude,
                                        longitude: n.longitude
                                    },
                                    success: function(n) {
                                        e.hideLoading(), console.log(n, "getCurrentLocation-----des-----------------------"), 
                                        t.addressObj.bdc004 = n.result.address, console.log(t.addressObj, "this.addressObj------");
                                    },
                                    fail: function(n) {
                                        t.getLocationTip = "温馨提示：当前定位每日调用量已达到上限，请联系相关单位解决！为保证打卡流程正常进行，当前地址暂时展示经纬度！", console.log(t.getLocationTip, "this.getLocationTip----------------------------"), 
                                        e.hideLoading(), console.log(n, "error"), "此key每日调用量已达到上限" == n.message && e.showToast({
                                            title: "当前定位每日调用量已达到上限，请联系相关单位解决！",
                                            icon: "none"
                                        });
                                    }
                                });
                            },
                            fail: function(t) {
                                e.hideLoading(), "getLocation:fail auth deny" == t.errMsg && e.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    updateTime: function() {
                        var e = new Date(), t = String(e.getHours()).padStart(2, "0"), n = String(e.getMinutes()).padStart(2, "0"), s = String(e.getSeconds()).padStart(2, "0");
                        this.currentTime = t + ":" + n + ":" + s;
                    },
                    lookMorePage: function() {
                        1 === this.isCourse && (this.courseShow = !0);
                    },
                    courseClose: function() {
                        this.courseShow = !1;
                    },
                    getBasicPage: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/ClockClassInfo",
                            data: {
                                aac044: e.getStorageSync("roleObj").userAccount,
                                personType: 2
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            "0" === e.appcode ? (t.classList = e.data, t.classList.length > 0 ? (t.isCourse = 1, 
                            t.getPunchCardTime()) : t.isCourse = 2) : "1008611" === e.appcode && (t.isCourse = 2);
                        });
                    },
                    getPunchCardTime: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/getStuNewClockTime",
                            data: {
                                aac044: e.getStorageSync("roleObj").userAccount,
                                bdf036: this.classList[0].bdf036
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            "0" === e.appcode && (e.data.clockTimeDetails && null !== e.data.clockTimeDetails && e.data.clockTimeDetails.length > 0 && e.data.clockTimeDetails.forEach(function(e) {
                                e.isSelect = 0, 1 === Number(e.isClock) ? e.isSelect = 2 : e.clockEndTime < t.currentTime ? e.isSelect = 1 : e.isSelect = 0;
                            }), t.punchCard = e.data.clockTimeDetails, console.log(t.punchCard, "this.punchCard --------------"));
                        });
                    },
                    staticsChange: function(e) {
                        this.staticsIndex = e, this.$forceUpdate();
                    },
                    selectClassChange: function(e) {
                        this.selectIndex = e;
                    },
                    changeClose: function() {
                        this.changeShow = !1;
                    },
                    changeClassOrder: function() {
                        this.changeShow = !1, this.personIndex = this.selectIndex;
                    },
                    classChangePage: function() {
                        this.classChangeList = this.personList, this.selectIndex = this.personIndex, this.changeShow = !0;
                    },
                    getTime: function(e) {
                        return e && null !== e && "" !== e ? e.slice(11, 19) : "";
                    },
                    parseTime: function(e) {
                        var t = e.split(":").map(Number), n = (0, o.default)(t, 3), s = n[0], i = n[1], c = n[2];
                        return new Date(new Date().setHours(s, i, c, 0));
                    },
                    getTimePlus: function(e) {
                        if (!e || null === e || "" === e) return "";
                        var t = new Date().getHours();
                        if (console.log("现在时间是:" + t + "点!"), t >= 0 && t < 13) {
                            var n = e.slice(11, 19);
                            return this.parseTime(n) > this.parseTime("13:00:00") ? "13:00:00" : e.slice(11, 19);
                        }
                        return t >= 13 ? e.slice(11, 19) : void 0;
                    },
                    personStatics: function() {
                        var e = this, t = new Date(), n = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), o = String(t.getDate()).padStart(2, "0"), i = String(t.getHours()).padStart(2, "0"), c = String(t.getMinutes()).padStart(2, "0"), a = String(t.getSeconds()).padStart(2, "0");
                        this.currentDate = n + "-" + s + "-" + o + " " + i + ":" + c + ":" + a, this.$appRequest.post({
                            url: "/app-api/approval/attendance/studentAttendCount",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.personList = t.data);
                        });
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    179: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(180), o = n.n(s);
        for (var i in s) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(i);
        t.default = o.a;
    },
    180: function(e, t, n) {}
}, [ [ 173, "common/runtime", "common/vendor" ] ] ]);