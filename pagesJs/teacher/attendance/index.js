(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/teacher/attendance/index" ], {
    598: function(t, e, s) {
        "use strict";
        (function(t, e) {
            var n = s(4);
            s(26), n(s(25));
            var a = n(s(599));
            t.__webpack_require_UNI_MP_PLUGIN__ = s, e(a.default);
        }).call(this, s(1).default, s(2).createPage);
    },
    599: function(t, e, s) {
        "use strict";
        s.r(e);
        var n = s(600), a = s(602);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            s.d(e, t, function() {
                return a[t];
            });
        }(i);
        s(604);
        var o = s(33), c = Object(o.default)(a.default, n.render, n.staticRenderFns, !1, null, "50c73269", null, !1, n.components, void 0);
        c.options.__file = "pagesJs/teacher/attendance/index.vue", e.default = c.exports;
    },
    600: function(t, e, s) {
        "use strict";
        s.r(e);
        var n = s(601);
        s.d(e, "render", function() {
            return n.render;
        }), s.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), s.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), s.d(e, "components", function() {
            return n.components;
        });
    },
    601: function(t, e, s) {
        "use strict";
        var n;
        s.r(e), s.d(e, "render", function() {
            return a;
        }), s.d(e, "staticRenderFns", function() {
            return o;
        }), s.d(e, "recyclableRender", function() {
            return i;
        }), s.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uIcon: function() {
                    return s.e("uview-ui/components/u-icon/u-icon").then(s.bind(null, 3180));
                },
                uSearch: function() {
                    return s.e("uview-ui/components/u-search/u-search").then(s.bind(null, 3241));
                },
                uLoadmore: function() {
                    return s.e("uview-ui/components/u-loadmore/u-loadmore").then(s.bind(null, 3248));
                },
                uPopup: function() {
                    return s.e("uview-ui/components/u-popup/u-popup").then(s.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var t = this, e = (t.$createElement, t._self._c, 0 === t.tabIndex ? 1 === t.isCourse && t.classList.length > 0 : null), s = 0 === t.tabIndex && 1 === t.isCourse ? t.__map(t.punchCard, function(e, s) {
                var n = t.__get_orig(e), a = Number(e.clockType), i = 1 !== a ? Number(e.clockType) : null, o = 1 !== a && 2 !== i ? Number(e.clockType) : null, c = 1 !== a && 2 !== i && 3 !== o ? Number(e.clockType) : null, d = Number(e.isClock), l = 0 === d ? 1 === Number(e.clockType) || 3 === Number(e.clockType) : null, u = 0 === d ? 2 === Number(e.clockType) || 4 === Number(e.clockType) : null, r = Number(e.isClock), h = 1 === r && e.actualClockTime && null !== e.actualClockTime && "" !== e.actualClockTime ? t.getTime(e.actualClockTime) : null, g = 1 === r ? Number(e.clockType) : null, p = 1 === r && 1 !== g ? Number(e.clockType) : null, m = 1 === r && 1 !== g && 2 !== p ? Number(e.clockType) : null;
                return {
                    $orig: n,
                    m0: a,
                    m1: i,
                    m2: o,
                    m3: c,
                    m4: d,
                    m5: l,
                    m6: u,
                    m7: r,
                    m8: h,
                    m9: g,
                    m10: p,
                    m11: m,
                    m12: 1 === r && 1 !== g && 2 !== p && 3 !== m ? Number(e.clockType) : null,
                    m13: Number(e.isClock)
                };
            }) : null, n = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, a = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList.length : null, i = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, o = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, c = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, d = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, l = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 : null, u = 1 === t.tabIndex && 0 === t.staticsIndex ? t.personList && t.personList.length > 0 && t.personList[t.personIndex].teacherCountDetailVos && t.personList[t.personIndex].teacherCountDetailVos.length > 0 : null, r = 1 === t.tabIndex && 0 === t.staticsIndex && u ? t.__map(t.personList[t.personIndex].teacherCountDetailVos, function(e, s) {
                return {
                    $orig: t.__get_orig(e),
                    m14: 3 === e.statusOne && 3 === e.statusTwo || !e.bdc003 || null === e.bdc003 || "" === e.bdc003 ? null : t.getTime(e.bdc003),
                    m15: 3 === e.statusOne && 3 === e.statusTwo || !e.bdc008 || null === e.bdc008 || "" === e.bdc008 ? null : t.getTime(e.bdc008)
                };
            }) : null, h = 1 === t.tabIndex && 1 === t.staticsIndex ? t.studentTabList.length : null, g = 1 === t.tabIndex && 1 === t.staticsIndex && 1 === t.typeIndex ? t.studentList && t.studentList.length > 0 && t.studentList[t.studentIndex].studentCountDetailVos && t.studentList[t.studentIndex].studentCountDetailVos.length > 0 : null, p = 1 === t.tabIndex && 1 === t.staticsIndex && 2 === t.typeIndex ? t.studentList && t.studentList.length > 0 && t.studentList[t.studentIndex].curriculumCountVos && t.studentList[t.studentIndex].curriculumCountVos.length > 0 : null, m = 2 === t.tabIndex ? t.__map(t.list, function(e, s) {
                var n = t.__get_orig(e), a = e.bdc004 && null !== e.bdc004 && "" !== e.bdc004 ? Number(e.bdc004) : null, i = e.bdc004 && null !== e.bdc004 && "" !== e.bdc004 && 1 !== a ? Number(e.bdc004) : null, o = e.bdc004 && null !== e.bdc004 && "" !== e.bdc004 && 1 !== a && 2 !== i ? Number(e.bdc004) : null;
                return {
                    $orig: n,
                    m16: a,
                    m17: i,
                    m18: o,
                    m19: e.bdc004 && null !== e.bdc004 && "" !== e.bdc004 && 1 !== a && 2 !== i && 3 !== o ? Number(e.bdc004) : null,
                    m20: 2 === t.auditIndex && 3 === Number(e.bae013),
                    m21: 2 === t.auditIndex && 4 === Number(e.bae013)
                };
            }) : null, b = 2 === t.tabIndex && this.roleObj.bdc002 && 3 === Number(this.roleObj.bdc002), f = t.classChangeList.length, S = t.classChangeTwoList.length, T = t.__map(t.cardChangeList, function(e, s) {
                var n = t.__get_orig(e), a = Number(e.clockType), i = 1 !== a ? Number(e.clockType) : null, o = 1 !== a && 2 !== i ? Number(e.clockType) : null;
                return {
                    $orig: n,
                    m23: a,
                    m24: i,
                    m25: o,
                    m26: 1 !== a && 2 !== i && 3 !== o ? Number(e.clockType) : null,
                    m27: 1 === Number(e.clockType) || 3 === Number(e.clockType),
                    m28: 2 === Number(e.clockType) || 4 === Number(e.clockType)
                };
            });
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e,
                    l0: s,
                    g1: n,
                    g2: a,
                    g3: i,
                    g4: o,
                    g5: c,
                    g6: d,
                    g7: l,
                    g8: u,
                    l1: r,
                    g9: h,
                    g10: g,
                    g11: p,
                    l2: m,
                    m22: b,
                    g12: f,
                    g13: S,
                    l3: T
                }
            });
        }, i = !1, o = [];
        a._withStripped = !0;
    },
    602: function(t, e, s) {
        "use strict";
        s.r(e);
        var n = s(603), a = s.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            s.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = a.a;
    },
    603: function(t, e, s) {
        "use strict";
        (function(t) {
            var n = s(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var a = n(s(5)), i = {
                data: function() {
                    return {
                        tabIndex: 1,
                        tabList: [ {
                            name: "打卡",
                            icon1: this.$baseImgTwoSrc + "/images/Clock_nav_icon01_sel_@3x.png",
                            icon2: this.$baseImgTwoSrc + "/images/Clock_nav_icon01_del_@3x.png",
                            id: 0,
                            isShow: !1
                        }, {
                            name: "统计",
                            icon1: this.$baseImgTwoSrc + "/images/Clock_nav_icon02_sel_@3x.png",
                            icon2: this.$baseImgTwoSrc + "/images/Clock_nav_icon02_del_@3x.png",
                            id: 1,
                            isShow: !0
                        }, {
                            name: "异常上报",
                            icon1: this.$baseImgTwoSrc + "/images/Clock_nav_icon03_sel.png",
                            icon2: this.$baseImgTwoSrc + "/images/Clock_nav_icon03_del@3x.png",
                            id: 2,
                            isShow: !0
                        } ],
                        courseShow: !1,
                        staticsIndex: 0,
                        staticsTabList: [ {
                            name: "个人考勤统计",
                            id: 0,
                            isShow: !0
                        }, {
                            name: "学员考勤统计",
                            id: 1,
                            isShow: !0
                        } ],
                        auditIndex: 1,
                        auditTabList: [ {
                            name: "待审核",
                            id: 1,
                            isShow: !0
                        }, {
                            name: "已审核",
                            id: 2,
                            isShow: !0
                        } ],
                        auditShow: !1,
                        auditStatus: "",
                        value: "",
                        addressObj: {
                            bdc004: "",
                            bdc005: "",
                            bdc006: ""
                        },
                        form: {},
                        noonTip: "",
                        currentTime: "",
                        intervalId: null,
                        isCourse: 1,
                        changeShow: !1,
                        classChangeList: [],
                        selectIndex: 0,
                        personList: [],
                        personIndex: 0,
                        currentDate: "",
                        typeList: [ {
                            label: "按学员统计",
                            value: 1
                        }, {
                            label: "按课程统计",
                            value: 2
                        } ],
                        typeIndex: 1,
                        studentParams: {
                            staType: 1,
                            aac003: "",
                            bde024: "",
                            bdf036: "",
                            aac044: ""
                        },
                        studentList: [],
                        studentTabList: [],
                        studentIndex: 0,
                        typeShow: !1,
                        className: "",
                        classCode: "",
                        queryPm: {
                            pageIndex: 1,
                            pageSize: 20
                        },
                        list: [],
                        total: 0,
                        isNull: !1,
                        isLoad: !0,
                        status: "loading",
                        loadText: {
                            loadmore: "点击加载更多",
                            loading: "正在加载...",
                            nomore: "没有更多了"
                        },
                        popIconSrc01: this.$baseImgTwoSrc + "/images/home_icon_findtraining_Training@3x.png",
                        popIconSrc02: this.$baseImgTwoSrc + "/images/编组_@3x.png",
                        staticSrc01: this.$baseImgTwoSrc + "/images/directory_icon@3x-29.png",
                        staticSrc02: this.$baseImgTwoSrc + "/images/Attendance_icon_01@3x-2.png",
                        staticSrc03: this.$baseImgTwoSrc + "/images/Attendance_icon_02@3x-2.png",
                        nullSrc01: this.$baseImgTwoSrc + "/images/Attendance_img_default@3x-1.png",
                        staticSrc04: this.$baseImgTwoSrc + "/images/Trainingvouchers_statistics_03@3x-1.png",
                        addressSrc01: this.$baseImgTwoSrc + "/images/Trainingvouchers_statistics_02@3x-1.png",
                        nullSrc02: this.$baseImgTwoSrc + "/images/Defaultimage_nodata@2x.png",
                        auditSrc01: this.$baseImgTwoSrc + "/images/audit_icon_pass@3x-1.png",
                        auditSrc02: this.$baseImgTwoSrc + "/images/audit_icon_notpass@3x-1.png",
                        dealSrc01: this.$baseImgTwoSrc + "/images/Clock_icon_audit@3x.png",
                        auditSrc03: this.$baseImgTwoSrc + "/images/audit_img_pass_sel@3x.png",
                        auditSrc04: this.$baseImgTwoSrc + "/images/audit_img_pass_del@3x-1.png",
                        auditSrc05: this.$baseImgTwoSrc + "/images/audit_img_notpass_sel@3x.png",
                        auditSrc06: this.$baseImgTwoSrc + "/images/audit_img_notpass_del@3x-1.png",
                        qrcodeSrc01: "",
                        roleObj: {},
                        type: "textarea",
                        border: !1,
                        height: 200,
                        autoHeight: !0,
                        qrcodeShow: !1,
                        isShow: !0,
                        getLocationTip: "",
                        rulesShow: !1,
                        rulesValue: "",
                        countdown: 0,
                        isOpenEnter: 0,
                        classList: [],
                        classIndex: 0,
                        classChangeShow: !1,
                        classChangeTwoList: [],
                        classTwoIndex: 0,
                        punchCard: [],
                        signIndex: 0,
                        formPlus: {},
                        cardChangeShow: !1,
                        cardChangeIndex: null,
                        cardChangeList: []
                    };
                },
                onLoad: function() {
                    this.getBasicPage(1);
                },
                onShow: function() {
                    this.roleObj = t.getStorageSync("roleObj"), console.log(this.roleObj, "this.roleObj-------------------"), 
                    this.queryPm.aac044 = this.roleObj.userAccount, this.studentParams.aac044 = this.roleObj.userAccount, 
                    this.roleObj.bdc002 && 3 === Number(this.roleObj.bdc002) ? (this.tabIndex = 0, this.tabList[0].isShow = !0) : (this.tabIndex = 1, 
                    this.tabList[0].isShow = !1, this.staticsIndex = 0, this.personStatics()), this.updateTime(), 
                    this.intervalId = setInterval(this.updateTime, 1e3), this.myNoonTip();
                },
                mounted: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: "WR3BZ-VXILZ-FOWXJ-7GUZE-T7ETV-WDFS4"
                    });
                },
                onUnload: function() {
                    this.intervalId && clearInterval(this.intervalId);
                },
                methods: {
                    changeCardOrder: function() {
                        null !== this.cardChangeIndex ? (this.cardChangeShow = !1, this.$utils.navigateTo("/pagesJs/teacher/attendance/student?item=" + JSON.stringify(this.cardChangeList[this.cardChangeIndex]) + "&addressObj=" + JSON.stringify(this.addressObj) + "&bdf036=" + this.classList[this.classIndex].bdf036)) : t.showToast({
                            title: "请选择打卡阶段，再进行操作！",
                            icon: "none"
                        });
                    },
                    cardChangeClose: function() {
                        this.cardChangeShow = !1;
                    },
                    cardChangeOpen: function() {
                        this.addressObj.bdc005 && null !== this.addressObj.bdc005 && "" !== this.addressObj.bdc005 && this.addressObj.bdc006 && null !== this.addressObj.bdc006 && "" !== this.addressObj.bdc006 ? (this.cardChangeShow = !0, 
                        this.cardChangeIndex = null) : t.showToast({
                            title: "请获取当前地址，再进行操作！",
                            icon: "none"
                        });
                    },
                    selectCardChange: function(t) {
                        this.cardChangeIndex = t;
                    },
                    changeClassOpenTwo: function() {
                        this.classChangeShow = !0, this.classTwoIndex = this.classIndex;
                    },
                    changeClassOrderTwo: function() {
                        this.classChangeShow = !1, this.classIndex = this.classTwoIndex, this.getPunchCardTime();
                    },
                    selectClassTwoChange: function(t) {
                        this.classTwoIndex = t;
                    },
                    classChangeClose: function() {
                        this.classChangeShow = !1;
                    },
                    abnormalDetails: function(t) {
                        this.$utils.navigateTo("/pagesJs/teacher/attendance/attendanceDetails?bae111=" + t.bae111);
                    },
                    addPage: function() {
                        this.$utils.navigateTo("/pagesJs/student/home/abnormalAdd");
                    },
                    rulesOpen: function() {
                        this.rulesShow = !0;
                    },
                    rulesCancel: function() {
                        0 === this.countdown && (this.rulesShow = !1);
                    },
                    qrcodeGetPage: function() {
                        var e = this;
                        1 === this.isCourse && (this.addressObj.bdc005 && null !== this.addressObj.bdc005 && "" !== this.addressObj.bdc005 && this.addressObj.bdc006 && null !== this.addressObj.bdc006 && "" !== this.addressObj.bdc006 ? this.$utils.checkFace(this, {
                            aac002: this.roleObj.userAccount,
                            aac003: this.roleObj.userName
                        }).then(function(s) {
                            console.log(s, "res-------认证通过----------------------------"), s ? e.qrcodeGetPageApi() : t.showModal({
                                title: "温馨提示",
                                content: "认证失败！请重试！",
                                showCancel: !1,
                                success: function(t) {
                                    t.confirm && console.log("用户点击确定");
                                }
                            });
                        }) : t.showToast({
                            title: "请获取当前地址，再进行操作！",
                            icon: "none"
                        }));
                    },
                    qrcodeGetPageApi: function() {
                        var e = this;
                        1 === this.isOpenEnter && (this.qrcodeShow = !0), this.qrcodeSrc01 = "";
                        var s = {};
                        s.aac044 = t.getStorageSync("roleObj").userAccount, s.bdc010 = "102.73359700520834", 
                        s.bdc011 = "25.009035101996528", s.bdf036 = [], s.bdf036.push(this.classList[this.classIndex].bdf036), 
                        console.log("== 二维码", s), this.$appRequest.post({
                            url: "/app-api/approval/attendance/teacherClockQR",
                            data: s,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(s) {
                            e.isOpenEnter = 0, "0" === s.appcode && (t.showToast({
                                title: "二维码获取成功！",
                                icon: "none"
                            }), e.qrcodeSrc01 = s.data);
                        });
                    },
                    qrcodeOpen: function() {
                        "" === this.qrcodeSrc01 ? (this.isOpenEnter = 1, this.qrcodeGetPage()) : this.qrcodeShow = !0;
                    },
                    qrcodeCancel: function() {
                        this.qrcodeShow = !1;
                    },
                    qrcodeRefreshPage: function() {},
                    dealSubmitPage: function() {
                        var e = this;
                        console.log(this.auditStatus, "this.auditStatus----------"), console.log(this.value, "this.value----------"), 
                        console.log(this.auditId, "this.auditId----------"), null !== this.value && "" !== this.value && null !== this.auditStatus && "" !== this.auditStatus ? (this.auditShow = !1, 
                        this.$appRequest.post({
                            url: "/app-api/approval/exception/attendance/check",
                            data: {
                                bae005: this.auditStatus,
                                bae006: this.value,
                                dc001: this.auditId
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(s) {
                            console.log(s, "res----------------------------------"), "0" === s.appcode && (e.queryPm.pageIndex = 1, 
                            e.dealShowPage(), t.showToast({
                                title: "审核成功！",
                                icon: "none"
                            }));
                        })) : "" === this.auditStatus ? t.showToast({
                            title: "请选择审核结果！",
                            icon: "none"
                        }) : "" === this.value && t.showToast({
                            title: "请输入审核意见！",
                            icon: "none"
                        });
                    },
                    loadMoreData: function() {
                        this.list.length < this.total && (this.queryPm.pageIndex++, this.dealShowPage());
                    },
                    dealChange: function(t) {
                        this.list = [], this.queryPm.pageIndex = 1, this.dealShowPage();
                    },
                    dealShowPage: function() {
                        var t = this;
                        this.isNull = !1, this.isLoad = !0, this.status = "loading", console.log(this.queryPm, "this.queryPm群---------------"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/attendanceex/list",
                            data: this.queryPm,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (t.queryPm.pageIndex < 2 ? (t.list = [], 
                            e.data.data && null !== e.data.data && e.data.data.length > 0 && (t.list = e.data.data)) : e.data.data && null !== e.data.data && e.data.data.length > 0 && t.list.push.apply(t.list, e.data.data), 
                            t.total = e.data.total, t.list.length < t.total ? (console.log(t.list, "loadmore"), 
                            t.status = "loadmore") : (console.log(t.list, "nomore"), t.status = "nomore"), 0 === t.list.length ? (t.isNull = !0, 
                            t.isLoad = !1) : t.isNull = !1, console.log(t.list, "List"), console.log(t.status, "status-------------------"));
                        });
                    },
                    auditcancel: function() {
                        this.auditShow = !1;
                    },
                    dealPage: function(t) {
                        this.auditId = t.dc001, this.value = "", this.auditStatus = "", this.auditShow = !0;
                    },
                    courseStaticsPage: function(t) {
                        this.$utils.navigateTo("/pagesJs/teacher/attendance/courseDetails?form=" + JSON.stringify(t) + "&bdf036=" + this.classCode);
                    },
                    studentStaticsPage: function(e) {
                        console.log(e, "item-------------------------------"), 0 !== Number(e.five) || 0 !== Number(e.four) || 0 !== Number(e.one) || 0 !== Number(e.six) || 0 !== Number(e.three) ? this.$utils.navigateTo("/pagesJs/teacher/attendance/studentDetails?bdf036=" + this.classCode + "&aac044=" + e.aac044) : t.showToast({
                            title: "课程未结束，考勤数据统计中",
                            icon: "none"
                        });
                    },
                    change: function() {
                        this.studentParams.bdf036 = this.classCode, this.getStudentStatics();
                    },
                    selectTypeChange: function(t) {
                        this.typeIndex = t, this.studentParams.staType = this.typeIndex, this.studentParams.aac003 = "", 
                        this.studentParams.bde024 = "", this.studentParams.bdf036 = "", this.getStudentStatics(), 
                        this.typeShow = !1;
                    },
                    typeChange: function() {
                        this.typeShow = !this.typeShow;
                    },
                    getStudentStatics: function() {
                        var t = this;
                        console.log(this.studentIndex, "this.studentIndex-------有病--------"), console.log(this.studentParams, "this.studentParams--------有病--------"), 
                        this.studentParams.aac003 && null !== this.studentParams.aac003 && (this.studentIndex = 0), 
                        this.studentParams.bde024 && null !== this.studentParams.bde024 && (this.studentIndex = 0), 
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/studentCount",
                            data: this.studentParams,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (null !== e.data && e.data.length > 0 && e.data.forEach(function(t) {
                                null !== t.studentCountDetailVos && t.studentCountDetailVos.length > 0 && t.studentCountDetailVos.forEach(function(t) {
                                    t.aac044Plus = "", t.aac044 && null !== t.aac044 && (t.aac044Plus = t.aac044.substring(0, 6) + "********" + t.aac044.slice(-2));
                                });
                            }), t.studentList = e.data, "" === t.studentParams.bdf036 && (t.studentTabList = e.data, 
                            t.classCode = t.studentList[t.studentIndex].bdf036, t.className = t.studentList[t.studentIndex].bdf037));
                        });
                    },
                    changeClassOrder: function() {
                        this.changeShow = !1, 0 === this.staticsIndex ? this.personIndex = this.selectIndex : 1 === this.staticsIndex && (this.studentParams.bdf036 = "", 
                        this.studentList = this.studentTabList, this.studentIndex = this.selectIndex, this.classCode = this.studentList[this.studentIndex].bdf036, 
                        this.className = this.studentList[this.studentIndex].bdf037, console.log(this.studentIndex, "this.studentIndex000000000"));
                    },
                    selectClassChange: function(t) {
                        this.selectIndex = t;
                    },
                    classChangePage: function() {
                        var t = this;
                        if (this.studentParams.aac003 = "", this.studentParams.bde024 = "", 0 === this.staticsIndex) this.classChangeList = this.personList, 
                        this.selectIndex = this.personIndex; else if (1 === this.staticsIndex) {
                            var e = this.typeIndex;
                            console.log(this.typeIndex, "this.typeIndex------超级大病-------------------"), this.$appRequest.post({
                                url: "/app-api/approval/attendance/studentCount",
                                data: {
                                    bdf036: "",
                                    aac003: "",
                                    staType: e,
                                    bde024: "",
                                    aac044: this.roleObj.userAccount
                                },
                                loadStyle: !0,
                                headToken: !0
                            }).then(function(e) {
                                "0" === e.appcode && (null !== e.data && e.data.length > 0 && e.data.forEach(function(t) {
                                    null !== t.studentCountDetailVos && t.studentCountDetailVos.length > 0 && t.studentCountDetailVos.forEach(function(t) {
                                        t.aac044Plus = "", t.aac044 && null !== t.aac044 && (t.aac044Plus = t.aac044.substring(0, 6) + "********" + t.aac044.slice(-2));
                                    });
                                }), t.studentTabList = e.data, t.classChangeList = e.data, t.selectIndex = 0, null !== e.data && e.data.length > 0 && e.data.forEach(function(e, s) {
                                    e.bdf036 === t.classCode && (t.selectIndex = s);
                                }));
                            });
                        }
                        this.changeShow = !0;
                    },
                    personStatics: function() {
                        var t = this, e = new Date(), s = e.getFullYear(), n = String(e.getMonth() + 1).padStart(2, "0"), a = String(e.getDate()).padStart(2, "0"), i = String(e.getHours()).padStart(2, "0"), o = String(e.getMinutes()).padStart(2, "0"), c = String(e.getSeconds()).padStart(2, "0");
                        this.currentDate = s + "-" + n + "-" + a + " " + i + ":" + o + ":" + c, this.$appRequest.post({
                            url: "/app-api/approval/attendance/teacherCount",
                            data: {
                                aac044: this.roleObj.userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (t.personList = e.data);
                        });
                    },
                    changeClose: function() {
                        this.changeShow = !1;
                    },
                    courseClose: function() {
                        this.courseShow = !1;
                    },
                    getCurrentDate: function() {
                        var t = new Date(), e = t.getFullYear(), s = (t.getMonth() + 1).toString().padStart(2, "0"), n = t.getDate().toString().padStart(2, "0");
                        return "".concat(e, "-").concat(s, "-").concat(n);
                    },
                    signPage: function(e, s) {
                        if (console.log(e, "signPage点击--------------"), console.log(this.currentTime, "signPage点击--------------"), 
                        1 === this.isCourse) if (0 === e.isSelect) if (this.currentTime > e.clockStartTime && this.currentTime < e.clockEndTime) if (this.addressObj.bdc005 && null !== this.addressObj.bdc005 && "" !== this.addressObj.bdc005 && this.addressObj.bdc006 && null !== this.addressObj.bdc006 && "" !== this.addressObj.bdc006) if (this.formPlus.clockType = e.clockType, 
                        this.formPlus.bdf036 = this.classList[this.classIndex].bdf036, this.formPlus.aac044 = t.getStorageSync("roleObj").userAccount, 
                        this.formPlus.aac003 = t.getStorageSync("roleObj").userName, 1 === Number(e.clockType) || 3 === Number(e.clockType)) this.formPlus.bde053 = this.getCurrentDate() + " " + this.currentTime, 
                        this.formPlus.bdc004 = this.addressObj.bdc004, this.formPlus.bdc005 = this.addressObj.bdc005, 
                        this.formPlus.bdc006 = this.addressObj.bdc006, this.faceRecognition(); else if (this.formPlus.bde030 = this.getCurrentDate() + " " + this.currentTime, 
                        this.formPlus.bdc009 = this.addressObj.bdc004, this.formPlus.bdc010 = this.addressObj.bdc005, 
                        this.formPlus.bdc011 = this.addressObj.bdc006, this.currentTime > e.clockTime) this.faceRecognition(); else {
                            var n = this;
                            t.showModal({
                                title: "温馨提示",
                                content: "是否确认早退，早退将不能获得该课程学时，是否继续？",
                                success: function(t) {
                                    t.confirm && n.faceRecognition();
                                }
                            });
                        } else t.showToast({
                            title: "请获取当前地址，再进行操作！",
                            icon: "none"
                        }); else this.currentTime < e.clockStartTime ? t.showToast({
                            title: "该时间段不能进行操作，请耐心等待！",
                            icon: "none"
                        }) : (t.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        }), this.punchCard[s].isSelect = 1, this.getPunchCardTime()); else 1 === Number(e.isClock) ? t.showToast({
                            title: "您已打卡，请勿重复操作！",
                            icon: "none"
                        }) : t.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        });
                    },
                    faceRecognition: function() {
                        var e = this;
                        this.$utils.checkFace(this, {
                            aac002: this.roleObj.userAccount,
                            aac003: this.roleObj.userName
                        }).then(function(s) {
                            console.log(s, "res-----------------------------------"), s ? e.signApi() : t.showModal({
                                title: "温馨提示",
                                content: "认证失败！请重试！",
                                showCancel: !1,
                                success: function(t) {
                                    t.confirm && console.log("用户点击确定");
                                }
                            });
                        });
                    },
                    signApi: function() {
                        var e, s = this;
                        e = this.formPlus, console.log(e, "params-----"), this.$appRequest.post({
                            url: "/app-api/approval/attendance/newTeacherClockIn",
                            data: e,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode ? (t.showToast({
                                title: "打卡成功！",
                                icon: "none"
                            }), s.getPunchCardTime()) : "1008611" === e.appcode && t.showToast({
                                title: e.msg,
                                icon: "none"
                            });
                        });
                    },
                    updateTime: function() {
                        var t = new Date(), e = String(t.getHours()).padStart(2, "0"), s = String(t.getMinutes()).padStart(2, "0"), n = String(t.getSeconds()).padStart(2, "0");
                        this.currentTime = e + ":" + s + ":" + n;
                    },
                    getTime: function(t) {
                        return t && null !== t && "" !== t ? t.slice(11, 19) : "";
                    },
                    parseTime: function(t) {
                        var e = t.split(":").map(Number), s = (0, a.default)(e, 3), n = s[0], i = s[1], o = s[2];
                        return new Date(new Date().setHours(n, i, o, 0));
                    },
                    getTimePlus: function(t) {
                        if (t && null !== t && "" !== t) {
                            if ("上午" === this.noonTip) {
                                var e = t.slice(11, 19);
                                return this.parseTime(e) > this.parseTime("13:00:00") ? "13:00:00" : t.slice(11, 19);
                            }
                            return t.slice(11, 19);
                        }
                        return "";
                    },
                    myNoonTip: function() {
                        var t = new Date().getHours();
                        console.log("现在时间是:" + t + "点!"), t >= 0 && t < 13 ? this.noonTip = "上午" : t >= 13 && (this.noonTip = "下午");
                    },
                    getCurrentLocation: function() {
                        var e = this;
                        console.log("大傻春你在干什么getCurrentLocation----res-----------------------"), t.showLoading({
                            title: "定位中"
                        }), t.getLocation({
                            type: "gcj02",
                            altitude: !0,
                            isHighAccuracy: !0,
                            success: function(s) {
                                console.log(s, "getCurrentLocation----res-----------------------"), e.getLocationTip = "", 
                                e.addressObj.bdc005 = s.longitude, e.addressObj.bdc006 = s.latitude, t.hideLoading(), 
                                e.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: s.latitude,
                                        longitude: s.longitude
                                    },
                                    success: function(s) {
                                        t.hideLoading(), console.log(s, "getCurrentLocation-----des-----------------------"), 
                                        e.addressObj.bdc004 = s.result.address, console.log(e.addressObj, "this.addressObj------");
                                    },
                                    fail: function(s) {
                                        e.getLocationTip = "温馨提示：当前定位每日调用量已达到上限，请联系相关单位解决！为保证打卡流程正常进行，当前地址暂时展示经纬度！", console.log(e.getLocationTip, "this.getLocationTip----------------------------"), 
                                        t.hideLoading(), console.log(s, "error"), "此key每日调用量已达到上限" == s.message && t.showToast({
                                            title: "当前定位每日调用量已达到上限，请联系相关单位解决！",
                                            icon: "none"
                                        });
                                    }
                                });
                            },
                            fail: function(e) {
                                t.hideLoading(), "getLocation:fail auth deny" == e.errMsg && t.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    getRulesPage: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/clockRules",
                            data: {},
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            "0" === e.appcode && (t.rulesValue = "", e.data.ruleText && null !== e.data.ruleText && "" !== e.data.ruleText && (t.rulesValue = e.data.ruleText), 
                            e.data.overTime && (t.rulesShow = !0, t.countdown = 3, t.startCountdown()));
                        });
                    },
                    startCountdown: function() {
                        this.countdown > 0 ? (this.countdown--, setTimeout(this.startCountdown, 1e3)) : console.log("时间到！");
                    },
                    getBasicPage: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/ClockClassInfo",
                            data: {
                                aac044: t.getStorageSync("roleObj").userAccount,
                                personType: 1
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            "0" === t.appcode ? (e.classIndex = 0, e.classList = t.data, e.classList.length > 0 ? (e.isCourse = 1, 
                            e.getCurrentLocation(), e.getRulesPage(), e.getPunchCardTime()) : e.isCourse = 2, 
                            e.classChangeTwoList = t.data) : "1008611" === t.appcode && (e.isCourse = 2);
                        });
                    },
                    getPunchCardTime: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/getNewClockTime",
                            data: {
                                aac044: t.getStorageSync("roleObj").userAccount,
                                bdf036: this.classList[this.classIndex].bdf036
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            "0" === t.appcode && (t.data.clockTimeDetails && null !== t.data.clockTimeDetails && t.data.clockTimeDetails.length > 0 && t.data.clockTimeDetails.forEach(function(t) {
                                t.isSelect = 0, 1 === Number(t.isClock) ? t.isSelect = 2 : t.clockEndTime < e.currentTime ? t.isSelect = 1 : t.isSelect = 0;
                            }), e.punchCard = t.data.clockTimeDetails, e.cardChangeList = t.data.clockTimeDetails, 
                            console.log(e.punchCard, "this.punchCard --------------"));
                        });
                    },
                    auditPopupSelect: function(t) {
                        this.auditStatus = t;
                    },
                    tabChange: function(t) {
                        this.tabIndex = t, 1 === t ? (this.staticsIndex = 0, this.personStatics()) : 2 === t && (this.auditIndex = 1, 
                        this.queryPm.pageIndex = 1, this.queryPm.bae013 = [ "1", "2" ], this.dealShowPage());
                    },
                    staticsChange: function(t) {
                        this.staticsIndex = t, this.personList = [], this.studentList = [], 0 === t ? this.personStatics() : (this.studentParams.staType = 1, 
                        this.studentParams.aac003 = "", this.studentParams.bde024 = "", this.studentParams.bdf036 = "", 
                        this.typeIndex = 1, this.getStudentStatics());
                    },
                    auditChange: function(t) {
                        this.list = [], this.auditIndex = t, 1 === Number(this.auditIndex) ? this.queryPm.bae013 = [ "1", "2" ] : this.queryPm.bae013 = [ "3", "4" ], 
                        this.queryPm.pageIndex = 1, this.queryPm.bae003 = "", this.dealShowPage();
                    },
                    lookMorePage: function() {
                        1 === this.isCourse && (this.courseShow = !0);
                    }
                }
            };
            e.default = i;
        }).call(this, s(2).default);
    },
    604: function(t, e, s) {
        "use strict";
        s.r(e);
        var n = s(605), a = s.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            s.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = a.a;
    },
    605: function(t, e, s) {}
}, [ [ 598, "common/runtime", "common/vendor" ] ] ]);