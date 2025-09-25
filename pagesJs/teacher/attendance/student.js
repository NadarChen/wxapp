(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/teacher/attendance/student" ], {
    606: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var i = n(4);
            n(26), i(n(25));
            var s = i(n(607));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(s.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    607: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(608), s = n(610);
        for (var r in s) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return s[t];
            });
        }(r);
        n(612);
        var o = n(33), c = Object(o.default)(s.default, i.render, i.staticRenderFns, !1, null, "920ca8dc", null, !1, i.components, void 0);
        c.options.__file = "pagesJs/teacher/attendance/student.vue", e.default = c.exports;
    },
    608: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(609);
        n.d(e, "render", function() {
            return i.render;
        }), n.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(e, "components", function() {
            return i.components;
        });
    },
    609: function(t, e, n) {
        "use strict";
        var i;
        n.r(e), n.d(e, "render", function() {
            return s;
        }), n.d(e, "staticRenderFns", function() {
            return o;
        }), n.d(e, "recyclableRender", function() {
            return r;
        }), n.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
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
        var s = function() {
            var t = this, e = (t.$createElement, t._self._c, Number(t.form.clockType)), n = 1 !== e ? Number(t.form.clockType) : null, i = 1 !== e && 2 !== n ? Number(t.form.clockType) : null, s = 1 !== e && 2 !== n && 3 !== i ? Number(t.form.clockType) : null, r = 1 === Number(t.form.clockType) || 3 === Number(t.form.clockType), o = r ? t.__map(t.teacherList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    m5: 1 === e.bde052 && e.bde053 && null !== e.bde053 && "" !== e.bde053 ? t.getTime(e.bde053) : null
                };
            }) : null, c = 2 === Number(t.form.clockType) || 4 === Number(t.form.clockType), a = c ? t.__map(t.teacherList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    m7: 1 === e.bde029 && e.bde030 && null !== e.bde030 && "" !== e.bde030 ? t.getTime(e.bde030) : null
                };
            }) : null, u = 1 === Number(t.form.clockType) || 3 === Number(t.form.clockType), l = u ? t.__map(t.studentList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    m9: 1 === e.bde052 && e.bde053 && null !== e.bde053 && "" !== e.bde053 ? t.getTime(e.bde053) : null
                };
            }) : null, d = 2 === Number(t.form.clockType) || 4 === Number(t.form.clockType), h = d ? t.__map(t.studentList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    m11: 1 === e.bde029 && e.bde030 && null !== e.bde030 && "" !== e.bde030 ? t.getTime(e.bde030) : null
                };
            }) : null;
            t.$mp.data = Object.assign({}, {
                $root: {
                    m0: e,
                    m1: n,
                    m2: i,
                    m3: s,
                    m4: r,
                    l0: o,
                    m6: c,
                    l1: a,
                    m8: u,
                    l2: l,
                    m10: d,
                    l3: h
                }
            });
        }, r = !1, o = [];
        s._withStripped = !0;
    },
    610: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(611), s = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = s.a;
    },
    611: function(t, e, n) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                data: function() {
                    return {
                        paddingTop: 140,
                        popShow: !1,
                        isOk: 0,
                        courseList: [],
                        queryParams: {
                            userName: "",
                            bde021: []
                        },
                        teacherList: [],
                        studentList: [],
                        teacherListHold: [],
                        studentListHold: [],
                        addressObj: {
                            bdc004: "",
                            bdc005: "",
                            bdc006: ""
                        },
                        currentTime: "",
                        headSrc01: this.$baseImgTwoSrc + "/images/role_img_teacher01@3x.png",
                        aboutSrc01: this.$baseImgTwoSrc + "/images/Clock_student_img@3x-4.png",
                        cheackSrc01: this.$baseImgTwoSrc + "/images/Maskgroup@3x-3.png",
                        cheackSrc02: this.$baseImgTwoSrc + "/images/Maskgroup@3x-4.png",
                        form: {
                            clockTime: ""
                        },
                        bdf036: "",
                        formPlus: {},
                        typeList: [ {
                            label: "全部",
                            value: 1
                        }, {
                            label: "待打卡",
                            value: 2
                        }, {
                            label: "已打卡",
                            value: 3
                        } ],
                        typeIndex: 1,
                        typeShow: !1
                    };
                },
                onLoad: function(t) {
                    this.bdf036 = t.bdf036 ? t.bdf036 : "", console.log(t, "e-----------------------------"), 
                    t.addressObj && (this.addressObj = JSON.parse(t.addressObj)), t.item && (this.form = JSON.parse(t.item), 
                    this.queryParams.userName = "", this.queryParams.bde021 = this.form.bde020, this.getListPage()), 
                    console.log(this.form, "this.form"), console.log(this.addressObj, "this.addressObj");
                },
                onReachBottom: function() {
                    console.log("触底啦");
                },
                mounted: function() {
                    this.getHeight();
                },
                methods: {
                    typeChange: function() {
                        this.typeShow = !this.typeShow;
                    },
                    searchPage: function() {
                        this.getListPage();
                    },
                    popClose: function() {
                        this.popShow = !1;
                    },
                    selectTypeChange: function(t) {
                        this.typeIndex = t, 1 === t ? (this.teacherList = this.teacherListHold, this.studentList = this.studentListHold) : 2 === t ? 1 === Number(this.form.clockType) || 3 === Number(this.form.clockType) ? (this.teacherList = this.teacherListHold.filter(function(t) {
                            return 0 === t.bde052;
                        }), this.studentList = this.studentListHold.filter(function(t) {
                            return 0 === t.bde052;
                        })) : (this.teacherList = this.teacherListHold.filter(function(t) {
                            return 0 === t.bde029;
                        }), this.studentList = this.studentListHold.filter(function(t) {
                            return 0 === t.bde029;
                        })) : 3 === t && (1 === Number(this.form.clockType) || 3 === Number(this.form.clockType) ? (this.teacherList = this.teacherListHold.filter(function(t) {
                            return 1 === t.bde052;
                        }), this.studentList = this.studentListHold.filter(function(t) {
                            return 1 === t.bde052;
                        })) : (this.teacherList = this.teacherListHold.filter(function(t) {
                            return 1 === t.bde029;
                        }), this.studentList = this.studentListHold.filter(function(t) {
                            return 1 === t.bde029;
                        }))), this.typeShow = !1;
                    },
                    getCurrentDate: function() {
                        var t = new Date(), e = t.getFullYear(), n = (t.getMonth() + 1).toString().padStart(2, "0"), i = t.getDate().toString().padStart(2, "0");
                        return "".concat(e, "-").concat(n, "-").concat(i);
                    },
                    getTime: function(t) {
                        return t && null !== t && "" !== t ? t.slice(11, 19) : "";
                    },
                    checkSubmit: function() {
                        var e, n = this;
                        e = this.formPlus, console.log(e, "params----------"), this.$appRequest.post({
                            url: "/app-api/approval/attendance/newStudentAndTeacher",
                            data: e,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode ? (n.popShow = !0, 
                            n.getListPage()) : "1008611" === e.appcode && t.showToast({
                                title: e.msg,
                                icon: "none"
                            });
                        });
                    },
                    checkPage: function(e) {
                        var n = new Date(), i = String(n.getHours()).padStart(2, "0"), s = String(n.getMinutes()).padStart(2, "0"), r = String(n.getSeconds()).padStart(2, "0");
                        if (this.currentTime = i + ":" + s + ":" + r, console.log(this.currentTime, "this.currentTime"), 
                        this.getCurrentDate(), this.currentTime, 1 === Number(this.form.clockType) || 3 === Number(this.form.clockType)) 0 === e.bde052 ? (this.isOk = 0, 
                        this.formPlus.bde053 = this.getCurrentDate() + " " + this.currentTime, this.formPlus.bdc004 = this.addressObj.bdc004, 
                        this.formPlus.bdc005 = this.addressObj.bdc005, this.formPlus.bdc006 = this.addressObj.bdc006, 
                        this.currentTime > this.form.clockStartTime && this.currentTime < this.form.clockEndTime ? (this.formPlus.clockType = this.form.clockType, 
                        this.formPlus.bdf036 = this.bdf036, this.formPlus.aac044 = e.aac044, this.formPlus.aac003 = e.aac003, 
                        this.formPlus.personType = e.type, this.faceRecognition()) : this.currentTime < this.form.clockStartTime ? t.showToast({
                            title: "该时间段不能进行操作，请耐心等待！",
                            icon: "none"
                        }) : t.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        })) : t.showToast({
                            title: "您已打卡，请勿重复操作！",
                            icon: "none"
                        }); else if (0 === e.bde029) if (this.isOk = 0, this.formPlus.bde030 = this.getCurrentDate() + " " + this.currentTime, 
                        this.formPlus.bdc009 = this.addressObj.bdc004, this.formPlus.bdc010 = this.addressObj.bdc005, 
                        this.formPlus.bdc011 = this.addressObj.bdc006, this.currentTime > this.form.clockStartTime && this.currentTime < this.form.clockEndTime) if (this.formPlus.clockType = this.form.clockType, 
                        this.formPlus.bdf036 = this.bdf036, this.formPlus.aac044 = e.aac044, this.formPlus.aac003 = e.aac003, 
                        this.formPlus.personType = e.type, this.currentTime > this.form.clockTime) this.faceRecognition(); else {
                            var o = this;
                            t.showModal({
                                title: "温馨提示",
                                content: "是否确认早退，早退将不能获得该课程学时，是否继续？",
                                success: function(t) {
                                    t.confirm && o.faceRecognition();
                                }
                            });
                        } else this.currentTime < this.form.clockStartTime ? t.showToast({
                            title: "该时间段不能进行操作，请耐心等待！",
                            icon: "none"
                        }) : t.showToast({
                            title: "该时间段不能进行操作！",
                            icon: "none"
                        }); else t.showToast({
                            title: "您已打卡，请勿重复操作！",
                            icon: "none"
                        });
                    },
                    faceRecognition: function() {
                        var t = this;
                        this.$utils.checkFace(this, {
                            aac002: this.formPlus.aac044,
                            aac003: this.formPlus.aac003
                        }).then(function(e) {
                            console.log(e, "res-----------------------------------"), e ? t.checkSubmit() : (t.isOk = 2, 
                            t.popShow = !0);
                        });
                    },
                    getListPage: function() {
                        var t = this;
                        this.typeIndex = 1, this.teacherListHold = [], this.studentListHold = [], this.teacherList = [], 
                        this.studentList = [], console.log(this.queryParams, "queryParams----------------------"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/attendance/selectUser",
                            data: this.queryParams,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (null !== e.data && e.data.length > 0 && e.data.forEach(function(t) {
                                t.aac044plus = "", null !== t.aac044 && "" !== t.aac044 && (t.aac044plus = t.aac044.slice(-4));
                            }), t.teacherListHold = e.data.filter(function(t) {
                                return 1 === t.type;
                            }), t.studentListHold = e.data.filter(function(t) {
                                return 2 === t.type;
                            }), t.teacherList = e.data.filter(function(t) {
                                return 1 === t.type;
                            }), t.studentList = e.data.filter(function(t) {
                                return 2 === t.type;
                            }));
                        });
                    },
                    getHeight: function() {
                        var e = this;
                        t.createSelectorQuery().in(this).select(".top").boundingClientRect(function(t) {
                            t && (e.paddingTop = 2 * (t.height + 10));
                        }).exec();
                    }
                }
            };
            e.default = n;
        }).call(this, n(2).default);
    },
    612: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(613), s = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = s.a;
    },
    613: function(t, e, n) {}
}, [ [ 606, "common/runtime", "common/vendor" ] ] ]);