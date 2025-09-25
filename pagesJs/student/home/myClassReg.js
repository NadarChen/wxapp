(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/home/myClassReg" ], {
    237: function(e, t, o) {
        "use strict";
        (function(e, t) {
            var i = o(4);
            o(26), i(o(25));
            var n = i(o(238));
            e.__webpack_require_UNI_MP_PLUGIN__ = o, t(n.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    238: function(e, t, o) {
        "use strict";
        o.r(t);
        var i = o(239), n = o(241);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(s);
        o(243);
        var r = o(33), a = Object(r.default)(n.default, i.render, i.staticRenderFns, !1, null, "6d943b24", null, !1, i.components, void 0);
        a.options.__file = "pagesJs/student/home/myClassReg.vue", t.default = a.exports;
    },
    239: function(e, t, o) {
        "use strict";
        o.r(t);
        var i = o(240);
        o.d(t, "render", function() {
            return i.render;
        }), o.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), o.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), o.d(t, "components", function() {
            return i.components;
        });
    },
    240: function(e, t, o) {
        "use strict";
        var i;
        o.r(t), o.d(t, "render", function() {
            return n;
        }), o.d(t, "staticRenderFns", function() {
            return r;
        }), o.d(t, "recyclableRender", function() {
            return s;
        }), o.d(t, "components", function() {
            return i;
        });
        try {
            i = {
                uForm: function() {
                    return o.e("uview-ui/components/u-form/u-form").then(o.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-form-item/u-form-item") ]).then(o.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-input/u-input") ]).then(o.bind(null, 3210));
                },
                uIcon: function() {
                    return o.e("uview-ui/components/u-icon/u-icon").then(o.bind(null, 3180));
                },
                uSelect: function() {
                    return o.e("uview-ui/components/u-select/u-select").then(o.bind(null, 3234));
                },
                uPicker: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-picker/u-picker") ]).then(o.bind(null, 3224));
                },
                uPopup: function() {
                    return o.e("uview-ui/components/u-popup/u-popup").then(o.bind(null, 3173));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            var e = this, t = (e.$createElement, e._self._c, e.form.bdf008 && null !== e.form.bdf008 && "" !== e.form.bdf008 && e.form.bdf008.length > 0), o = e.form.bdf008 && null !== e.form.bdf008 && "" !== e.form.bdf008 && e.form.bdf008.length > 0, i = e.flowList.length;
            e._isMounted || (e.e0 = function(t) {
                e.tipShow = !0;
            }, e.e1 = function(t) {
                e.tipShow = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: o,
                    g2: i
                }
            });
        }, s = !1, r = [];
        n._withStripped = !0;
    },
    241: function(e, t, o) {
        "use strict";
        o.r(t);
        var i = o(242), n = o.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return i[e];
            });
        }(s);
        t.default = n.a;
    },
    242: function(e, t, o) {
        "use strict";
        (function(e, i) {
            var n = o(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var s = n(o(62)), r = {
                data: function() {
                    var e = this;
                    return {
                        fileList: [],
                        fileListTwo: [],
                        type: "textarea",
                        border: !1,
                        autoHeight: !0,
                        form: {
                            de002: ""
                        },
                        rules: {
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名"
                            } ],
                            aac043: [ {
                                required: !0,
                                message: "请选择证件类型"
                            } ],
                            aac044: [ {
                                required: !0,
                                message: "请输入证件号码",
                                trigger: [ "change", "blur" ]
                            }, {
                                validator: function(t, o, i) {
                                    return !e.form.aac043 || "01" !== e.form.aac043 || e.$u.test.idCard(o);
                                },
                                message: "证件号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac006: [ {
                                required: !0,
                                message: "请选择出生日期"
                            } ],
                            bac153: [ {
                                required: !0,
                                message: "请输入年龄"
                            } ],
                            aac004: [ {
                                required: !0,
                                message: "请选择性别"
                            } ],
                            aac005: [ {
                                required: !0,
                                message: "请选择民族"
                            } ],
                            aac108: [ {
                                required: !0,
                                message: "请选择户口性质"
                            } ],
                            bdc012: [ {
                                required: !0,
                                message: "请选择户籍地址"
                            } ],
                            aac067: [ {
                                required: !0,
                                message: "请输入联系电话",
                                trigger: [ "change", "blur" ]
                            }, {
                                validator: function(t, o, i) {
                                    return e.$u.test.mobile(o);
                                },
                                message: "手机号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            bae199: [ {
                                required: !0,
                                message: "请输入户籍详细地址"
                            } ],
                            bdc015: [ {
                                required: !0,
                                message: "请选择现居地址"
                            } ],
                            aac046: [ {
                                required: !0,
                                message: "请输入现居详细地址"
                            } ],
                            aac016: [ {
                                required: !0,
                                message: "请选择就业状态"
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择学历"
                            } ],
                            bdf008: [ {
                                required: !0,
                                message: "请选择培训人员类别"
                            } ],
                            bdc031: [ {
                                required: !0,
                                message: "请选择是否农民工"
                            } ],
                            bdc032: [ {
                                required: !0,
                                message: "请选择是否长江流域退捕渔民"
                            } ]
                        },
                        fileIconSrc01: this.$baseImgTwoSrc + "/images/stu-file-icon01.png",
                        signIcon01: this.$baseImgTwoSrc + "/images/stu-sign-icon01.png",
                        signIcon02: this.$baseImgTwoSrc + "/images/stu-sign-icon02.png",
                        signIcon03: this.$baseImgTwoSrc + "/images/stu-sign-icon03.png",
                        signIcon04: this.$baseImgTwoSrc + "/images/stu-sign-icon04.png",
                        userInfo: {},
                        tipShow: !1,
                        flowList: [ "1、阅读相关课程资料", "2、了解开课时间", "3、确定要报班次", "4、填写报名登记表", "5、确认报名", "6、取得线上学习权和线下考勤卡", "7、确定线下学习时间" ],
                        isHheadShow: !1,
                        headObj: {},
                        fileType: 0,
                        submitShow: !1,
                        certificateList: [],
                        certificateShow: !1,
                        sexList: [],
                        sexShow: !1,
                        birthDayShow: !1,
                        birthDayParams: {
                            year: !0,
                            month: !0,
                            day: !0,
                            hour: !1,
                            minute: !1,
                            second: !1
                        },
                        nationList: [],
                        nationShow: !1,
                        accountList: [],
                        accountShow: !1,
                        regionShow: !1,
                        regionType: 0,
                        getJobList: [],
                        getJobShow: !1,
                        educationShow: !1,
                        educationList: [],
                        personTypeList: [],
                        personTypeShow: !1,
                        switchValue: !1,
                        switchValueOne: !1
                    };
                },
                onLoad: function(t) {
                    console.log(t, "bdf036--------------"), this.form.bdf036 = t.bdf036, this.getDic(), 
                    this.userInfo = e.getStorageSync("roleObj"), console.log(this.userInfo, "this.roleObj-----------------------"), 
                    this.form.bdc031 = 0, this.form.bdc032 = 0, this.form.aac043 = "01", this.form.aac043Name = "居民身份证(户口簿)", 
                    this.form.aac003 = this.userInfo.userName && null !== this.userInfo.userName && "" !== this.userInfo.userName ? this.userInfo.userName : "", 
                    this.form.aac044 = this.userInfo.userAccount && null !== this.userInfo.userAccount && "" !== this.userInfo.userAccount ? this.userInfo.userAccount : "", 
                    this.userInfo.userAccount && null !== this.userInfo.userAccount && "" !== this.userInfo.userAccount && this.idCardChange(this.userInfo.userAccount), 
                    this.fileList = [], this.fileListTwo = [], this.headObj = {};
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    etGenderAndBirthdate: function(e) {
                        var t = parseInt(e[16], 10) % 2 == 0 ? "女性" : "男性", o = e.slice(6, 10), i = e.slice(10, 12), n = e.slice(12, 14), s = "".concat(o, "-").concat(i, "-").concat(n), r = new Date(), a = new Date(s), c = r.getFullYear() - a.getFullYear(), u = r.getMonth() - a.getMonth();
                        return (u < 0 || 0 === u && r.getDate() < a.getDate()) && c--, {
                            gender: t,
                            birthdate: s,
                            age: c
                        };
                    },
                    idCardChange: function(e) {
                        if (console.log(e, "证件号检验"), this.form.aac004 = "", this.form.aac004Name = "", this.form.aac006 = "", 
                        this.form.bac153 = "", this.form.aac043 && "01" === this.form.aac043) {
                            console.log(this.etGenderAndBirthdate(e));
                            var t = this.etGenderAndBirthdate(e);
                            t && (this.form.aac004 = "男性" === t.gender ? "1" : "女性" === t.gender ? "2" : "9", 
                            this.form.aac004Name = t.gender && "" !== t.gender && null !== t.gender ? t.gender : "未说明的性别", 
                            this.form.aac006 = t.birthdate, this.form.bac153 = t.age.toString(), this.$forceUpdate());
                        }
                    },
                    switchChange: function(e) {
                        console.log(e, "建档立卡--------"), console.log(this.form, "form--------------"), this.fileListTwo = [], 
                        e ? (this.form.bdc032 = 1, this.$forceUpdate()) : (this.form.bdc032 = 0, this.$forceUpdate());
                    },
                    switchChangeOne: function(e) {
                        console.log(e, "神经病--------------------"), e ? (this.form.bdc031 = 1, this.$forceUpdate()) : (this.form.bdc031 = 0, 
                        this.$forceUpdate());
                    },
                    selectPerson: function(e) {
                        this.personTypeList[e].check = !this.personTypeList[e].check, this.$forceUpdate();
                    },
                    personCancel: function() {
                        this.personTypeShow = !1;
                    },
                    personConfirm: function() {
                        if (this.personTypeList && this.personTypeList.length > 0 && this.personTypeList.filter(function(e) {
                            return e.check;
                        }).length > 0) {
                            this.form.bdf008 = [];
                            var t = this.personTypeList.filter(function(e) {
                                return e.check;
                            });
                            this.form.bdf008 = t.map(function(e) {
                                return e.value;
                            }), this.form.bdf008Name = t.map(function(e) {
                                return e.label;
                            }).length > 0 ? t.map(function(e) {
                                return e.label;
                            }).join(",") : "", this.personTypeShow = !1, console.log(this.form, "this.form----培训人员类别------------");
                        } else e.showToast({
                            title: "请至少选择一个选项！",
                            icon: "none"
                        });
                    },
                    openPerson: function() {
                        var e = this;
                        this.personTypeList && this.personTypeList.length > 0 && this.personTypeList.forEach(function(t) {
                            t.check = !1, e.form.bdf008 && e.form.bdf008.length > 0 && e.form.bdf008.filter(function(e) {
                                return e === t.value;
                            }).length > 0 && (t.check = !0);
                        }), this.personTypeShow = !0;
                    },
                    openGetJob: function() {
                        this.getJobShow = !0;
                    },
                    getJobConfirm: function(e) {
                        console.log(e, "e----------"), this.form.aac016Name = e[0].label, this.form.aac016 = e[0].value, 
                        console.log(this.form, "this.form户口性质---------------");
                    },
                    openAccount: function() {
                        this.accountShow = !0;
                    },
                    accountConfirm: function(e) {
                        console.log(e, "e----------"), this.form.aac108Name = e[0].label, this.form.aac108 = e[0].value, 
                        console.log(this.form, "this.form户口性质---------------");
                    },
                    openNation: function() {
                        this.nationShow = !0;
                    },
                    nationConfirm: function(e) {
                        console.log(e, "e----------"), this.form.aac005Name = e[0].label, this.form.aac005 = e[0].value, 
                        console.log(this.form, "this.form民族---------------");
                    },
                    openBirthDay: function() {
                        this.birthDayShow = !0;
                    },
                    birthDayConfirm: function(e) {
                        console.log(e, "e----------"), this.form.aac006 = e.year + "-" + e.month + "-" + e.day;
                    },
                    openSex: function() {
                        this.sexShow = !0;
                    },
                    sexConfirm: function(e) {
                        console.log(e, "性别"), this.form.aac004Name = e[0].label, this.form.aac004 = e[0].value, 
                        console.log(this.form, "this.form性别---------------");
                    },
                    openCertificate: function() {
                        this.userInfo.userAccount && null !== this.userInfo.userAccount && "" !== this.userInfo.userAccount && "null" !== this.userInfo.userAccount || (this.certificateShow = !0);
                    },
                    certificateConfirm: function(e) {
                        console.log(e, "证件类型"), this.form.aac043Name = e[0].label, this.form.aac043 = e[0].value, 
                        this.form.aac044 = "", console.log(this.form, "this.form证件类型---------------");
                    },
                    getDic: function() {
                        var e = this;
                        this.certificateList = [], this.sexList = [], this.nationList = [], this.accountList = [], 
                        this.getJobList = [], this.educationList = [], this.personTypeList = [], this.$appRequest.post({
                            url: "/app-api/approval/data/dictList",
                            data: {
                                dictType: [ "document_type", "gender", "nation", "household_registration_type", "employment_status", "education_level", "trainee_category" ]
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res--getDic--------------------------------"), "0" === t.appcode && t.data && t.data.length > 0 && (e.certificateList = t.data.filter(function(e) {
                                return "document_type" === e.dictType;
                            }), e.sexList = t.data.filter(function(e) {
                                return "gender" === e.dictType;
                            }), e.nationList = t.data.filter(function(e) {
                                return "nation" === e.dictType;
                            }), e.accountList = t.data.filter(function(e) {
                                return "household_registration_type" === e.dictType;
                            }), e.getJobList = t.data.filter(function(e) {
                                return "employment_status" === e.dictType;
                            }), e.educationList = t.data.filter(function(e) {
                                return "education_level" === e.dictType;
                            }), e.personTypeList = t.data.filter(function(e) {
                                return "trainee_category" === e.dictType;
                            }), e.personTypeList && e.personTypeList.length > 0 && e.personTypeList.forEach(function(t) {
                                t.check = !1, e.form.bdf008 && e.form.bdf008.length > 0 && e.form.bdf008.filter(function(e) {
                                    return e === t.value;
                                }).length > 0 && (t.check = !0);
                            }), console.log(e.certificateList, "this.certificateList"), console.log(e.sexList, "this.sexList"), 
                            console.log(e.nationList, "this.nationList"), console.log(e.accountList, "this.accountList"), 
                            console.log(e.getJobList, "this.getJobList"), console.log(e.educationList, "this.educationList"), 
                            console.log(e.personTypeList, "this.personTypeList"));
                        });
                    },
                    delImgPage: function() {
                        this.headObj = {}, this.isHheadShow = !1;
                    },
                    delPage: function(e, t) {
                        2 === t ? this.fileList.splice(e, 1) : this.fileListTwo.splice(e, 1);
                    },
                    uploadPage: function(t) {
                        var o = this;
                        o.fileType = t, e.chooseMessageFile({
                            type: "all",
                            count: 1,
                            success: function(e) {
                                o.uploadApi(e);
                            }
                        });
                    },
                    uploadApi: function(t) {
                        console.log(t, "--------------------------------------");
                        var o = this;
                        e.showLoading({
                            title: "正在上传...",
                            icon: "loading",
                            duration: 1e4
                        }), t.tempFiles.forEach(function(t, n) {
                            if (console.log(t, "哈哈哈哈"), console.log(s.default.uploadFileUrl, "url文件上传----------------------------------------"), 
                            1 === o.fileType) var r = 307200; else r = 5242880;
                            if (t.size > r) 1 === o.fileType ? e.showToast({
                                title: "文件过大，请上传小于300KB的文件",
                                icon: "none"
                            }) : e.showToast({
                                title: "文件过大，请上传小于5MB的文件",
                                icon: "none"
                            }); else if (1 === o.fileType) {
                                var a = t.name.split(".").pop();
                                console.log(a, "picType----------------"), "png" === a || "jpg" === a ? e.uploadFile({
                                    url: s.default.uploadFileUrl,
                                    filePath: t.path,
                                    name: "file",
                                    formData: {
                                        signKey: "wxapp"
                                    },
                                    header: {
                                        "content-type": "application/json"
                                    },
                                    success: function(e) {
                                        if (console.log(JSON.parse(e.data), "上传成功-------------------------"), "0" === JSON.parse(e.data).appcode) {
                                            o.isHheadShow = !0;
                                            var i = JSON.parse(e.data).data;
                                            i.fileName = t.name, o.headObj = i, console.log(o.headObj, "that.headObj--------究极大厦比-----"), 
                                            console.log(o.fileList, "that.fileList-----------大傻逼----------");
                                        }
                                    },
                                    complete: function() {
                                        i.hideLoading(), console.log("complete-------------------");
                                    }
                                }) : e.showToast({
                                    title: "文件格式不对，请选择jpg/png文件",
                                    icon: "none"
                                });
                            } else e.uploadFile({
                                url: s.default.uploadFileUrl,
                                filePath: t.path,
                                name: "file",
                                formData: {
                                    signKey: "wxapp"
                                },
                                header: {
                                    "content-type": "application/json"
                                },
                                success: function(e) {
                                    if (console.log(JSON.parse(e.data), "上传成功-------------------------"), "0" === JSON.parse(e.data).appcode) {
                                        var i = JSON.parse(e.data).data;
                                        i.fileName = t.name, 2 === o.fileType ? (o.fileList.push(i), console.log(o.fileList, "that.fileList-------------")) : (o.fileListTwo.push(i), 
                                        console.log(o.fileListTwo, "that.fileListTwo-------------"));
                                    }
                                },
                                complete: function() {
                                    i.hideLoading(), console.log("complete-------------------");
                                }
                            });
                        });
                    },
                    cancelPage: function() {
                        this.submitShow = !1, this.$utils.navigateBack(1);
                    },
                    openRegion: function(e) {
                        this.regionShow = !0, this.regionType = e;
                    },
                    regionConfirm: function(e) {
                        console.log(e, "region-------------------------------"), 1 === Number(this.regionType) ? (this.form.bdc010 = e.province.value + "0000000000", 
                        this.form.bdc011 = e.city.value + "00000000", this.form.bdc012 = e.area.value + "000000", 
                        this.form.bdc010Name = e.province.label, this.form.bdc011Name = e.city.label, this.form.bdc012Name = e.area.label, 
                        console.log(this.form, "this.form---------")) : (this.form.bdc013 = e.province.value + "0000000000", 
                        this.form.bdc014 = e.city.value + "00000000", this.form.bdc015 = e.area.value + "000000", 
                        this.form.bdc013Name = e.province.label, this.form.bdc014Name = e.city.label, this.form.bdc015Name = e.area.label, 
                        console.log(this.form, "this.form---------"));
                    },
                    educationConfirm: function(e) {
                        console.log(e[0], "e---------------------------"), this.form.aac011 = e[0].value, 
                        this.form.aac011Name = e[0].label;
                    },
                    openEducation: function() {
                        this.educationShow = !0;
                    },
                    submitApi: function(t) {
                        var o = this;
                        console.log(t, "params--------------------"), this.$appRequest.post({
                            url: "/app-api/approval/myClass/studentAddClass",
                            data: t,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode ? o.submitShow = !0 : "1008611" === t.appcode && e.showToast({
                                title: t.msg,
                                icon: "none"
                            });
                        });
                    },
                    submitPage: function() {
                        var e = this;
                        console.log(this.form, "this.form"), console.log(this.headObj, "this.headObj"), 
                        console.log(this.fileList, "this.fileList"), console.log(this.fileListTwo, "this.headObj"), 
                        this.$refs.uForm.validate(function(t) {
                            if (t) {
                                var o = {};
                                o = JSON.parse(JSON.stringify(e.form)), e.form.bdf008 && e.form.bdf008.length > 0 && (o.bdf008 = e.form.bdf008.join(",")), 
                                console.log(o, "params-------拼好饭中毒--------"), e.submitApi(o);
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, o(2).default, o(1).default);
    },
    243: function(e, t, o) {
        "use strict";
        o.r(t);
        var i = o(244), n = o.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return i[e];
            });
        }(s);
        t.default = n.a;
    },
    244: function(e, t, o) {}
}, [ [ 237, "common/runtime", "common/vendor" ] ] ]);