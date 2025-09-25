(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/home/index" ], {
    141: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var s = a(n(142));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(s.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    142: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(143), s = n(145);
        for (var o in s) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(o);
        n(147);
        var i = n(33), r = Object(i.default)(s.default, a.render, a.staticRenderFns, !1, null, "41c15526", null, !1, a.components, void 0);
        r.options.__file = "pagesJs/student/home/index.vue", t.default = r.exports;
    },
    143: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(144);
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
    144: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return s;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var s = function() {
            var e = this, t = (e.$createElement, e._self._c, e.swiperList.length), n = e.unprocessedList.length, a = 0 === e.tabIndex ? e.classList.length : null, s = 0 === e.tabIndex ? e.__map(e.classList, function(t, n) {
                var a = e.__get_orig(t), s = e.classList.length, o = s > 0 && t.status && "" !== t.status && null !== t.status ? Number(t.status) : null;
                return {
                    $orig: a,
                    g3: s,
                    m0: o,
                    m1: s > 0 && t.status && "" !== t.status && null !== t.status && 1 !== o ? Number(t.status) : null
                };
            }) : null, o = 1 === e.tabIndex ? e.orgList.length : null, i = 1 === e.tabIndex ? e.__map(e.orgList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g5: e.orgList.length
                };
            }) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n,
                    g2: a,
                    l0: s,
                    g4: o,
                    l1: i
                }
            });
        }, o = !1, i = [];
        s._withStripped = !0;
    },
    145: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(146), s = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = s.a;
    },
    146: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = {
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
                        bgScr: this.$baseImgTwoSrc + "/images/stu-home-bg.png",
                        areaShow: !1,
                        addrs: [],
                        selectedAddr: "",
                        aab301_dsc: "",
                        funOneList: [ {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun01.png",
                            name: "考勤打卡",
                            url: "/pagesJs/student/home/attendanceClock"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun02.png",
                            name: "我的课表",
                            url: "/pagesJs/student/home/mySchedule"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun03.png",
                            name: "我的班级",
                            url: "/pagesJs/student/home/myClass"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun04.png",
                            name: "培训券",
                            url: "/pagesJs/student/home/trainingVoucher"
                        } ],
                        indicatorDots: !1,
                        autoplay: !0,
                        interval: 2e3,
                        duration: 500,
                        swiperList: [],
                        funTwoList: [ {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun05.png",
                            name: "找培训",
                            url: "/pagesJs/student/home/trainCenter"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun06.png",
                            name: "找机构",
                            url: "/pagesJs/student/home/trainInstitution"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun07.png",
                            name: "教学资源",
                            url: "/pagesJs/student/cloud/teacherRes"
                        }, {
                            icon: this.$baseImgTwoSrc + "/images/stu-home-fun08.png",
                            name: "培训意愿登记",
                            url: "/pagesJs/student/home/policyDecode"
                        } ],
                        tabList: [ "最新班级", "最新机构" ],
                        tabIndex: 0,
                        classBgScr: this.$baseImgTwoSrc + "/images/stu-class-bg01.png",
                        classList: [],
                        orgList: [],
                        orgTypeList: [],
                        workTypeGradeList: [],
                        nullSrc02: this.$baseImgTwoSrc + "/images/stu-null-icon02.png",
                        userToken: "",
                        roleObj: {},
                        unprocessedList: [],
                        navIcon: this.$baseImgTwoSrc + "/images/stu-cloud-house.png",
                        baz038: "",
                        bdz055: ""
                    };
                },
                created: function() {
                    this.statusBarHeight = e.getSystemInfoSync().statusBarHeight, this.navHeight = 44 + this.statusBarHeight;
                },
                onPageScroll: function(e) {
                    e.scrollTop > 20 ? this.isNavChange = 1 : this.isNavChange = 0;
                },
                onLoad: function(e) {
                    console.log("onLoad-home---------------------------");
                },
                onShow: function() {
                    this.myBacklogPage(), this.getSwiper(), this.getDic();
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
                    myBacklogPage: function() {
                        var t = this;
                        if (this.unprocessedList = [], this.roleObj = e.getStorageSync("roleObj"), console.log(this.roleObj, "this.roleObj--我的待办----------"), 
                        this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount) this.$appRequest.post({
                            url: "/app-api/approval/waitDo/waitDoList",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && e.data && e.data.length > 0 && (t.unprocessedList = e.data.filter(function(e) {
                                return 1 !== Number(e.bde006Stu);
                            }));
                        }); else {
                            var n = e.getStorageSync("xas-token"), a = e.getStorageSync("userInfo");
                            this.userToken = n, n && a && this.getPersonSign("", 4);
                        }
                    },
                    getDicLabel: function(e, t) {
                        return e.filter(function(e) {
                            return e.value === t;
                        }).length > 0 ? e.filter(function(e) {
                            return e.value === t;
                        })[0].label : "";
                    },
                    getClass: function() {
                        var e = this;
                        this.classList = [], this.$appRequest.post({
                            url: "/app-api/approval/myClass/recommendClass",
                            data: {},
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data && null !== t.data && t.data.length > 0 && t.data.forEach(function(t) {
                                t.bcb015Name = "", t.bcb015 && null !== t.bcb015 && "" !== t.bcb015 && (t.bcb015Name = e.getDicLabel(e.workTypeGradeList, t.bcb015));
                            }), e.classList = t.data, console.log(e.classList, "this.classList"));
                        });
                    },
                    lookClassPage: function(e) {
                        this.$utils.navigateTo("/pagesJs/student/home/myClassDetailTwo?bae111=" + e.bae111 + "&status=" + e.status + "&bcb015Name=" + e.bcb015Name + "&count=" + e.count);
                    },
                    getOrg: function() {
                        var e = this;
                        this.orgList = [];
                        var t = {};
                        t.baz038 = this.baz038, t.bdz055 = this.bdz055, console.log(t, "listSix----"), this.$appRequest.post({
                            url: "/app-api/approval/institutionApp/listSix",
                            data: t,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data && t.data.length > 0 && t.data.forEach(function(t) {
                                t.details = "", t.bdf006Name = "", t.bdf049List = [], t.bdf006 && null !== t.bdf006 && "" !== t.bdf006 && (t.bdf006Name = e.getDicLabel(e.orgTypeList, t.bdf006)), 
                                t.bdf049 && null !== t.bdf049 && "" !== t.bdf049 && (t.bdf049List = JSON.parse(t.bdf049), 
                                t.details = t.bdf049List.length > 0 ? t.bdf049List[0].provinceName + t.bdf049List[0].cityName + t.bdf049List[0].countyName + t.bdf049List[0].streetName + t.bdf049List[0].detailAddress : "");
                            }), e.orgList = t.data, console.log(e.orgList, "this.orgList"));
                        });
                    },
                    orgDetailsPage: function(e) {
                        this.$utils.navigateTo("/pagesJs/student/home/trainInstitutionDetail?aab998=" + e.aab998 + "&bdf002=" + e.bdf002 + "&bdf023=" + e.bdf023 + "&bdf006Name=" + e.bdf006Name + "&details=" + e.details + "&bdf019=" + e.bdf019 + "&distance=" + e.distance);
                    },
                    getDic: function() {
                        var t = this;
                        this.workTypeGradeList = [], this.orgTypeList = [], this.$appRequest.post({
                            url: "/app-api/approval/data/dictList",
                            data: {
                                dictType: [ "training_institution_type", "occupational_level" ]
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            console.log(n, "res--getDic--------------------------------"), "0" === n.appcode && (n.data && n.data.length > 0 && (t.orgTypeList = n.data.filter(function(e) {
                                return "training_institution_type" === e.dictType;
                            }), t.workTypeGradeList = n.data.filter(function(e) {
                                return "occupational_level" === e.dictType;
                            }), console.log(t.orgTypeList, "this.orgTypeList--------------------------------"), 
                            console.log(t.workTypeGradeList, "this.workTypeGradeList--------------------------------")), 
                            t.getClass(), e.getLocation({
                                type: "gcj02",
                                altitude: !0,
                                isHighAccuracy: !0,
                                success: function(e) {
                                    console.log(e, "getCurrentLocation----res-----------------------"), t.baz038 = e.longitude, 
                                    t.bdz055 = e.latitude, t.getOrg();
                                },
                                fail: function(t) {
                                    this.getOrg(), "getLocation:fail auth deny" == t.errMsg && e.showToast({
                                        title: "未获取到位置权限！",
                                        icon: "none"
                                    });
                                }
                            }));
                        });
                    },
                    getFile: function(e) {
                        this.$appRequest.post({
                            url: "/app-api/approval/data/getFileById",
                            data: {
                                id: e
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && e.data.data && e.data.data.length;
                        });
                    },
                    getSwiper: function() {
                        var e = this;
                        this.swiperList = [], this.$appRequest.post({
                            url: "/app-api/approval/carouselApp/list",
                            data: {},
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && t.data.data && t.data.data.length > 0 && (t.data.data.forEach(function(e) {}), 
                            e.swiperList = t.data.data);
                        });
                    },
                    initLocation: function() {
                        var t = this;
                        e.getLocation({
                            type: "gcj02",
                            success: function(n) {
                                t.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: n.latitude,
                                        longitude: n.longitude
                                    },
                                    success: function(n) {
                                        var a = n.result.ad_info.adcode.slice(0, 4), s = t.addrs.find(function(e, t) {
                                            return e.value == a;
                                        });
                                        console.log("isHave", s), s ? (e.setStorageSync("city", {
                                            label: s.label,
                                            value: s.value,
                                            desc: s.desc
                                        }), t.selectedAddr = s.value, t.aab301_dsc = s.label) : (e.setStorageSync("city", {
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
                    fnSelectAddr: function(t) {
                        this.selectedAddr = t.value, this.aab301_dsc = t.label, this.areaShow = !1, e.setStorageSync("city", {
                            label: t.label,
                            value: t.value,
                            desc: t.desc
                        });
                    },
                    tabChange: function(e) {
                        this.tabIndex = e;
                    },
                    isRegisterPage: function(t, n) {
                        console.log(t, n, "isRegisterPage------------");
                        var a = e.getStorageSync("xas-token"), s = e.getStorageSync("userInfo");
                        if (this.userToken = a, this.roleObj = e.getStorageSync("roleObj"), a && s) this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? 1 === n ? this.$utils.navigateTo(t.url) : 2 === n ? this.$utils.navigateTo("/pagesJs/student/home/myToDoList") : 3 === n && this.$utils.navigateTo("/pagesJs/student/home/myToDoListDetails?bde111Stu=" + t.bde111Stu + "&bde006Stu=" + t.bde006Stu) : this.getPersonSign(t, n); else {
                            var o = this;
                            e.showModal({
                                title: "提示",
                                content: "无登录信息，请重新登录",
                                success: function(t) {
                                    t.confirm ? (console.log("用户点击确定"), e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                    e.removeStorageSync("roleObj"), o.$utils.navigateTo("/pages/personPages/logins/login/login")) : t.cancel && console.log("用户点击取消");
                                }
                            });
                        }
                    },
                    getPersonSign: function(t, n) {
                        var a = this;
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
                            }), a.roleObj = s.data, 1 === n ? a.$utils.navigateTo(t.url) : 2 === n ? a.$utils.navigateTo("/pagesJs/student/home/myToDoList") : 3 === n ? a.$utils.navigateTo("/pagesJs/student/home/myToDoListDetails?bde111Stu=" + t.bde111Stu + "&bde006Stu=" + t.bde006Stu) : 4 === n && (console.log("触发-------------------------------"), 
                            a.myBacklogPage())) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === s.appcode && a.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(t) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                a.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    funToPage: function(e) {
                        "培训意愿登记" === e.name ? this.isRegisterPage(e, 1) : this.$utils.navigateTo(e.url);
                    },
                    morePage: function() {
                        0 === this.tabIndex ? this.$utils.navigateTo("/pagesJs/student/home/trainCenter") : this.$utils.navigateTo("/pagesJs/student/home/trainInstitution");
                    }
                }
            };
            t.default = a;
        }).call(this, n(2).default);
    },
    147: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(148), s = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = s.a;
    },
    148: function(e, t, n) {}
}, [ [ 141, "common/runtime", "common/vendor" ] ] ]);