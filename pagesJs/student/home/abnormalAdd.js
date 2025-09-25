(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/home/abnormalAdd" ], {
    181: function(t, e, o) {
        "use strict";
        (function(t, e) {
            var n = o(4);
            o(26), n(o(25));
            var i = n(o(182));
            t.__webpack_require_UNI_MP_PLUGIN__ = o, e(i.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    182: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(183), i = o(185);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(t) {
            o.d(e, t, function() {
                return i[t];
            });
        }(s);
        o(187);
        var c = o(33), r = Object(c.default)(i.default, n.render, n.staticRenderFns, !1, null, "7c9919e6", null, !1, n.components, void 0);
        r.options.__file = "pagesJs/student/home/abnormalAdd.vue", e.default = r.exports;
    },
    183: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(184);
        o.d(e, "render", function() {
            return n.render;
        }), o.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), o.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), o.d(e, "components", function() {
            return n.components;
        });
    },
    184: function(t, e, o) {
        "use strict";
        var n;
        o.r(e), o.d(e, "render", function() {
            return i;
        }), o.d(e, "staticRenderFns", function() {
            return c;
        }), o.d(e, "recyclableRender", function() {
            return s;
        }), o.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uForm: function() {
                    return o.e("uview-ui/components/u-form/u-form").then(o.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-form-item/u-form-item") ]).then(o.bind(null, 3201));
                },
                uIcon: function() {
                    return o.e("uview-ui/components/u-icon/u-icon").then(o.bind(null, 3180));
                },
                uInput: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-input/u-input") ]).then(o.bind(null, 3210));
                },
                uCalendar: function() {
                    return o.e("uview-ui/components/u-calendar/u-calendar").then(o.bind(null, 3217));
                },
                uPicker: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-picker/u-picker") ]).then(o.bind(null, 3224));
                },
                uSelect: function() {
                    return o.e("uview-ui/components/u-select/u-select").then(o.bind(null, 3234));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, {
                color: "#666666",
                "font-size": "32rpx"
            }), o = t.studentList.length, n = t.studentList.length, i = t.__map(t.studentList, function(e, o) {
                var n = t.__get_orig(e), i = Number(e.bdc014), s = 1 !== i ? Number(e.bdc014) : null;
                return {
                    $orig: n,
                    m0: i,
                    m1: s,
                    m2: 1 !== i && 2 !== s ? Number(e.bdc014) : null
                };
            });
            t.$mp.data = Object.assign({}, {
                $root: {
                    a0: e,
                    a1: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    a2: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    a3: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    a4: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    a5: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    g0: o,
                    g1: n,
                    l0: i,
                    a6: {
                        color: "#666666",
                        "font-size": "32rpx"
                    },
                    a7: {
                        color: "#666666",
                        "font-size": "32rpx"
                    }
                }
            });
        }, s = !1, c = [];
        i._withStripped = !0;
    },
    185: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(186), i = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            o.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = i.a;
    },
    186: function(t, e, o) {
        "use strict";
        (function(t, n) {
            var i = o(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0, i(o(46));
            var s = i(o(62)), c = {
                data: function() {
                    return {
                        timeType: 0,
                        timeShow: !1,
                        fileList: [],
                        params: {
                            year: !1,
                            month: !1,
                            day: !1,
                            hour: !0,
                            minute: !0,
                            second: !0
                        },
                        selectIndex: null,
                        courseList: [],
                        type: "textarea",
                        border: !1,
                        height: 200,
                        autoHeight: !0,
                        form: {},
                        typeList: [ {
                            value: "1",
                            label: "无法打卡"
                        }, {
                            value: "2",
                            label: "忘记打卡"
                        }, {
                            value: "3",
                            label: "培训地无网络"
                        }, {
                            value: "4",
                            label: "定位不清晰"
                        } ],
                        typeShow: !1,
                        rules: {
                            bdc004: [ {
                                required: !0,
                                message: "请选择异常分类"
                            } ],
                            bdf036: [ {
                                required: !0,
                                message: "请选择培训班级"
                            } ],
                            date: [ {
                                required: !0,
                                message: "请选择打卡日期"
                            } ],
                            bdc008: [ {
                                required: !0,
                                message: "请输入异常原因"
                            } ]
                        },
                        fileIconSrc01: this.$baseImgTwoSrc + "/images/stu-file-icon01.png",
                        courseParams: {
                            aac044: "",
                            date: ""
                        },
                        classShow: !1,
                        classList: [],
                        studentList: [],
                        calendarShow: !1,
                        mode: "date",
                        minDate: "",
                        limitDayNum: 1
                    };
                },
                onLoad: function() {
                    this.courseParams.aac044 = t.getStorageSync("roleObj").userAccount;
                },
                onShow: function() {
                    this.classPage(), this.calculateDate();
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    openType: function() {
                        this.typeShow = !0;
                    },
                    typeConfirm: function(t) {
                        this.form.bdc004 = t[0].value, this.form.bdc004Name = t[0].label;
                    },
                    cancelAllSelect: function() {
                        var t = this;
                        this.studentList.forEach(function(e) {
                            e.check = !1, t.$forceUpdate();
                        });
                    },
                    allSelect: function() {
                        var t = this;
                        this.studentList.forEach(function(e) {
                            e.check = !0, t.$forceUpdate();
                        });
                    },
                    calendarChange: function(t) {
                        this.form.date = t.result, this.form.bdc010 = "", this.form.bdc011 = "", this.form.bdc012 = "", 
                        this.form.bdc013 = "", this.form.bdc010Time = "", this.form.bdc011Time = "", this.form.bdc012Time = "", 
                        this.form.bdc013Time = "", this.studentList = [];
                    },
                    calculateDate: function() {
                        var t = new Date(), e = new Date();
                        e.setDate(t.getDate() - this.limitDayNum), this.minDate = this.formatDate(e), console.log("***this.minDate ", this.minDate);
                    },
                    formatDate: function(t) {
                        var e = t.getFullYear(), o = String(t.getMonth() + 1).padStart(2, "0"), n = String(t.getDate()).padStart(2, "0");
                        return "".concat(e, "-").concat(o, "-").concat(n);
                    },
                    openDateOne: function() {
                        this.calendarShow = !0;
                    },
                    studentPage: function() {
                        var t = this;
                        console.log(this.form, "this.form--------");
                        var e = {};
                        e.bdf036 = this.form.bdf036, e.bdc010 = this.form.bdc010 && null !== this.form.bdc010 && "" !== this.form.bdc010 ? this.form.bdc010 : null, 
                        e.bdc011 = this.form.bdc011 && null !== this.form.bdc011 && "" !== this.form.bdc011 ? this.form.bdc011 : null, 
                        e.bdc012 = this.form.bdc012 && null !== this.form.bdc012 && "" !== this.form.bdc012 ? this.form.bdc012 : null, 
                        e.bdc013 = this.form.bdc013 && null !== this.form.bdc013 && "" !== this.form.bdc013 ? this.form.bdc013 : null, 
                        console.log(e, "params-------------getStudentList"), this.$appRequest.post({
                            url: "/app-api/approval/attendanceex/getStudentList",
                            data: e,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && (t.studentList = [], 
                            e.data && null !== e.data && e.data.length > 0 && (e.data.forEach(function(t) {
                                t.aac044plus = "", null !== t.aac044 && "" !== t.aac044 && (t.aac044plus = t.aac044.slice(-4)), 
                                t.check = !1;
                            }), t.studentList = e.data));
                        });
                    },
                    classPage: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/attendanceex/queryClass",
                            data: {
                                pageIndex: 1,
                                pageSize: 999,
                                status: 1,
                                aac044: t.getStorageSync("roleObj").userAccount
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.classList = t.data);
                        });
                    },
                    classConfirm: function(t) {
                        console.log(t, "e---------------------------"), this.form.bdf036 = t[0].value, this.form.bdf037 = t[0].label, 
                        this.form.bdf014 = this.classList.filter(function(e) {
                            return e.bdf036 === t[0].value;
                        }).length > 0 ? this.classList.filter(function(e) {
                            return e.bdf036 === t[0].value;
                        })[0].bdf014 : "", this.form.date = "", this.form.bdc010 = "", this.form.bdc011 = "", 
                        this.form.bdc012 = "", this.form.bdc013 = "", this.form.bdc010Time = "", this.form.bdc011Time = "", 
                        this.form.bdc012Time = "", this.form.bdc013Time = "", this.studentList = [];
                    },
                    openClass: function() {
                        this.classShow = !0;
                    },
                    selectPage: function(t) {
                        this.studentList[t].check = !this.studentList[t].check, this.$forceUpdate();
                    },
                    delPage: function(t) {
                        this.fileList.splice(t, 1);
                    },
                    uploadPage: function() {
                        var e = this;
                        t.chooseMessageFile({
                            type: "all",
                            count: 1,
                            success: function(t) {
                                e.uploadApi(t);
                            }
                        });
                    },
                    uploadApi: function(e) {
                        console.log(e, "------文件测试--------------------------------");
                        var o = this;
                        t.showLoading({
                            title: "正在上传...",
                            icon: "loading",
                            duration: 1e4
                        }), e.tempFiles.forEach(function(e, i) {
                            console.log(e, "哈哈哈哈"), console.log(s.default.uploadFileUrl, "url文件上传----------------------------------------");
                            e.size > 5242880 ? t.showToast({
                                title: "文件过大，请上传小于5MB的文件",
                                icon: "none"
                            }) : t.uploadFile({
                                url: s.default.uploadFileUrl,
                                filePath: e.path,
                                name: "file",
                                formData: {
                                    signKey: "wxapp"
                                },
                                header: {
                                    "content-type": "application/json"
                                },
                                success: function(t) {
                                    if (console.log(JSON.parse(t.data), "上传成功-------------------------"), "0" === JSON.parse(t.data).appcode) {
                                        var n = JSON.parse(t.data).data;
                                        n.fileName = e.name, o.fileList.push(n), console.log(o.fileList, "that.fileList-------------");
                                    }
                                },
                                complete: function() {
                                    n.hideLoading(), console.log("complete-------------------");
                                }
                            });
                        });
                    },
                    cancelPage: function() {
                        this.$utils.navigateBack(1);
                    },
                    openDate: function(t) {
                        this.timeType = t, this.timeShow = !0;
                    },
                    getTime: function(t) {
                        return t && null !== t && "" !== t ? t.slice(11, 19) : "";
                    },
                    timeConfirm: function(e) {
                        if (console.log("*****", e), this.form.date && "" !== this.form.date && null !== this.form.date) {
                            if (0 === this.timeType) this.form.bdc010Time = e.hour + ":" + e.minute + ":" + e.second, 
                            this.form.bdc010 = this.form.date + " " + this.form.bdc010Time, this.form.bdc011Time = "", 
                            this.form.bdc011 = "", this.studentList = []; else if (1 === this.timeType) if (this.form.bdc011Time = "", 
                            this.form.bdc010Time && null !== this.form.bdc010Time && "" !== this.form.bdc010Time) {
                                var o = e.hour + ":" + e.minute + ":" + e.second;
                                o < this.form.bdc010Time ? t.showModal({
                                    title: "温馨提示",
                                    content: "结束时间 " + o + " 不能早于开始时间 " + this.form.bdc010Time,
                                    showCancel: !1,
                                    success: function(t) {
                                        t.confirm;
                                    }
                                }) : (this.form.bdc011Time = o, this.form.bdc011 = this.form.date + " " + this.form.bdc011Time, 
                                this.studentPage());
                            } else this.form.bdc011Time = e.hour + ":" + e.minute + ":" + e.second, this.form.bdc011 = this.form.date + " " + this.form.bdc011Time; else if (2 === this.timeType) this.form.bdc012Time = e.hour + ":" + e.minute + ":" + e.second, 
                            this.form.bdc012 = this.form.date + " " + this.form.bdc012Time, this.form.bdc013Time = "", 
                            this.form.bdc013 = "", this.studentList = []; else if (3 === this.timeType) if (this.form.bdc013Time = "", 
                            this.form.bdc012Time && null !== this.form.bdc012Time && "" !== this.form.bdc012Time) {
                                var n = e.hour + ":" + e.minute + ":" + e.second;
                                n < this.form.bdc012Time ? t.showModal({
                                    title: "温馨提示",
                                    content: "结束时间 " + n + " 不能早于开始时间 " + this.form.bdc012Time,
                                    showCancel: !1,
                                    success: function(t) {
                                        t.confirm;
                                    }
                                }) : (this.form.bdc013Time = n, this.form.bdc013 = this.form.date + " " + this.form.bdc013Time, 
                                this.studentPage());
                            } else this.form.bdc013Time = e.hour + ":" + e.minute + ":" + e.second, this.form.bdc013 = this.form.date + " " + this.form.bdc013Time;
                        } else t.showToast({
                            title: "请选择打卡日期",
                            icon: "none"
                        });
                    },
                    submit: function() {
                        var e = this;
                        console.log(this.studentList, "this.studentList"), console.log(this.form, "this.form");
                        var o = this.studentList.filter(function(t) {
                            return t.check;
                        }).length > 0 ? this.studentList.filter(function(t) {
                            return t.check;
                        }) : [];
                        this.$refs.uForm.validate(function(n) {
                            if (n) if (o.length > 0) {
                                var i = {};
                                (i = e.form).bdc007 = o.length, i.detailReqVOS = [], e.fileList && e.fileList.length > 0 && (i.bdc009 = e.fileList.map(function(t) {
                                    return t.fileId;
                                }).join(",")), o.forEach(function(t) {
                                    t.bdc010 = e.form.bdc010 && null !== e.form.bdc010 && "" !== e.form.bdc010 ? e.form.bdc010 : null, 
                                    t.bdc011 = e.form.bdc011 && null !== e.form.bdc011 && "" !== e.form.bdc011 ? e.form.bdc011 : null, 
                                    t.bdc012 = e.form.bdc012 && null !== e.form.bdc012 && "" !== e.form.bdc012 ? e.form.bdc012 : null, 
                                    t.bdc013 = e.form.bdc013 && null !== e.form.bdc013 && "" !== e.form.bdc013 ? e.form.bdc013 : null, 
                                    i.detailReqVOS.push(t);
                                }), i.aac044 = t.getStorageSync("roleObj").userAccount, i.teacherName = t.getStorageSync("roleObj").userName, 
                                i.genre = 1, console.log(i, "params=======================提交"), e.$appRequest.post({
                                    url: "/app-api/approval/attendanceex/submit ",
                                    data: i,
                                    loadStyle: !0,
                                    headToken: !0
                                }).then(function(o) {
                                    console.log(o, "res----------------------------------"), "0" === o.appcode && (t.showToast({
                                        title: "上报成功！",
                                        icon: "none"
                                    }), e.cancelPage());
                                });
                            } else t.showToast({
                                title: "请选择异常人员",
                                icon: "none"
                            });
                        });
                    }
                }
            };
            e.default = c;
        }).call(this, o(2).default, o(1).default);
    },
    187: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(188), i = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            o.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = i.a;
    },
    188: function(t, e, o) {}
}, [ [ 181, "common/runtime", "common/vendor" ] ] ]);