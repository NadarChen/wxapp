(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/home/policyDecode" ], {
    430: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(431));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    431: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(432), r = n(434);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(i);
        n(436);
        var s = n(33), c = Object(s.default)(r.default, o.render, o.staticRenderFns, !1, null, "79216bc8", null, !1, o.components, void 0);
        c.options.__file = "pagesJs/student/home/policyDecode.vue", t.default = c.exports;
    },
    432: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(433);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    433: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uForm: function() {
                    return n.e("uview-ui/components/u-form/u-form").then(n.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-form-item/u-form-item") ]).then(n.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uPicker: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-picker/u-picker") ]).then(n.bind(null, 3224));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.form.bdf008 && null !== e.form.bdf008 && "" !== e.form.bdf008 && e.form.bdf008.length > 0), n = e.form.bdf008 && null !== e.form.bdf008 && "" !== e.form.bdf008 && e.form.bdf008.length > 0, o = e.form.bdz004 && null !== e.form.bdz004 && "" !== e.form.bdz004 && e.form.bdz004.length > 0, r = e.form.bdz004 && null !== e.form.bdz004 && "" !== e.form.bdz004 && e.form.bdz004.length > 0, i = e.form.bcb013 && null !== e.form.bcb013 && "" !== e.form.bcb013 && e.form.bcb013.length > 0, s = e.form.bcb013 && null !== e.form.bcb013 && "" !== e.form.bcb013 && e.form.bcb013.length > 0;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n,
                    g2: o,
                    g3: r,
                    g4: i,
                    g5: s
                }
            });
        }, i = !1, s = [];
        r._withStripped = !0;
    },
    434: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(435), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    435: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0, o(n(62));
            var r = {
                data: function() {
                    var e = this;
                    return {
                        type: "textarea",
                        border: !1,
                        autoHeight: !0,
                        form: {},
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
                                validator: function(t, n, o) {
                                    return !e.form.aac043 || "01" !== e.form.aac043 || e.$u.test.idCard(n);
                                },
                                message: "证件号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac004: [ {
                                required: !0,
                                message: "请选择性别"
                            } ],
                            aac067: [ {
                                required: !0,
                                message: "请输入联系电话",
                                trigger: [ "change", "blur" ]
                            }, {
                                validator: function(t, n, o) {
                                    return e.$u.test.mobile(n);
                                },
                                message: "手机号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择学历"
                            } ],
                            bdf008: [ {
                                required: !0,
                                message: "请选择培训人员类别"
                            } ],
                            bdz004: [ {
                                required: !0,
                                message: "请选择培训分类"
                            } ],
                            bdc013: [ {
                                required: !0,
                                message: "请选择培训地区"
                            } ],
                            bcb013: [ {
                                required: !0,
                                message: "请选择培训工种"
                            } ]
                        },
                        userInfo: {},
                        certificateList: [],
                        certificateShow: !1,
                        sexList: [],
                        sexShow: !1,
                        educationShow: !1,
                        educationList: [],
                        personTypeList: [],
                        personTypeShow: !1,
                        trainTypeList: [],
                        trainTypeShow: !1,
                        regionShow: !1,
                        regionParams: {
                            province: !0,
                            city: !0,
                            area: !0
                        },
                        workTypeList: [],
                        workTypeShow: !1
                    };
                },
                onLoad: function(t) {
                    console.log(t, "bdf036--------------"), this.getDic(), this.getWorkType(), this.userInfo = e.getStorageSync("roleObj"), 
                    console.log(this.userInfo, "this.roleObj-----------------------"), this.form.aac043 = "01", 
                    this.form.aac043Name = "居民身份证(户口簿)", this.form.aac003 = this.userInfo.userName && null !== this.userInfo.userName && "" !== this.userInfo.userName ? this.userInfo.userName : "", 
                    this.form.aac044 = this.userInfo.userAccount && null !== this.userInfo.userAccount && "" !== this.userInfo.userAccount ? this.userInfo.userAccount : "", 
                    this.userInfo.userAccount && null !== this.userInfo.userAccount && "" !== this.userInfo.userAccount && this.idCardChange(this.userInfo.userAccount);
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    getWorkType: function() {
                        var e = this;
                        this.workTypeList = [], this.$appRequest.post({
                            url: "/app-api/approval/data/queryList",
                            data: {
                                bdz002: this.bdz002
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res--getWorkType--------------------------------"), "0" === t.appcode && t.data && t.data.length > 0 && (t.data.forEach(function(t) {
                                t.check = !1, e.form.bcb013 && e.form.bcb013.length > 0 && e.bcb013.bcb013.filter(function(e) {
                                    return e === t.bdz002;
                                }).length > 0 && (t.check = !0);
                            }), e.workTypeList = t.data);
                        });
                    },
                    openRegion: function(e) {
                        this.regionShow = !0;
                    },
                    regionConfirm: function(t) {
                        console.log(t, "region-------------------------------"), 53 === Number(t.province.value) ? (this.form.bdc011 = t.province.value + "0000000000", 
                        this.form.bdc012 = t.city.value + "00000000", this.form.bdc013 = t.area.value + "000000", 
                        this.form.bdc011Name = t.province.label, this.form.bdc012Name = t.city.label, this.form.bdc013Name = t.area.label, 
                        console.log(this.form, "this.form---------")) : e.showToast({
                            title: "请选择云南省州市以及县区！",
                            icon: "none"
                        });
                    },
                    educationConfirm: function(e) {
                        console.log(e[0], "e---------------------------"), this.form.aac011 = e[0].value, 
                        this.form.aac011Name = e[0].label;
                    },
                    openEducation: function() {
                        this.educationShow = !0;
                    },
                    etGenderAndBirthdate: function(e) {
                        var t = parseInt(e[16], 10) % 2 == 0 ? "女性" : "男性", n = e.slice(6, 10), o = e.slice(10, 12), r = e.slice(12, 14), i = "".concat(n, "-").concat(o, "-").concat(r), s = new Date(), c = new Date(i), a = s.getFullYear() - c.getFullYear(), u = s.getMonth() - c.getMonth();
                        return (u < 0 || 0 === u && s.getDate() < c.getDate()) && a--, {
                            gender: t,
                            birthdate: i,
                            age: a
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
                    selectTrain: function(e) {
                        this.trainTypeList[e].check = !this.trainTypeList[e].check, this.$forceUpdate();
                    },
                    trainCancel: function() {
                        this.trainTypeShow = !1;
                    },
                    trainConfirm: function() {
                        if (this.trainTypeList && this.trainTypeList.length > 0 && this.trainTypeList.filter(function(e) {
                            return e.check;
                        }).length > 0) {
                            this.form.bdz004 = [];
                            var t = this.trainTypeList.filter(function(e) {
                                return e.check;
                            });
                            this.form.bdz004 = t.map(function(e) {
                                return e.value;
                            }), this.form.bdz004Name = t.map(function(e) {
                                return e.label;
                            }).length > 0 ? t.map(function(e) {
                                return e.label;
                            }).join(",") : "", this.trainTypeShow = !1, console.log(this.form, "this.form----培训人员类别------------");
                        } else e.showToast({
                            title: "请至少选择一个选项！",
                            icon: "none"
                        });
                    },
                    openTrainType: function() {
                        var e = this;
                        this.trainTypeList && this.trainTypeList.length > 0 && this.trainTypeList.forEach(function(t) {
                            t.check = !1, e.form.bdz004 && e.form.bdz004.length > 0 && e.form.bdz004.filter(function(e) {
                                return e === t.value;
                            }).length > 0 && (t.check = !0);
                        }), this.trainTypeShow = !0;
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
                    selectWorkType: function(e) {
                        this.workTypeList[e].check = !this.workTypeList[e].check, this.$forceUpdate();
                    },
                    workTypeCancel: function() {
                        this.workTypeShow = !1;
                    },
                    workTypeConfirm: function() {
                        if (this.workTypeList && this.workTypeList.length > 0 && this.workTypeList.filter(function(e) {
                            return e.check;
                        }).length > 0) {
                            this.form.bcb013 = [], this.form.bcb014 = [];
                            var t = this.workTypeList.filter(function(e) {
                                return e.check;
                            });
                            t.length < 4 ? (this.form.bcb013 = t.map(function(e) {
                                return e.bdz002;
                            }), this.form.bcb014 = t.map(function(e) {
                                return e.bdz003;
                            }), this.form.bcb013Name = t.map(function(e) {
                                return e.bdz002;
                            }).length > 0 ? t.map(function(e) {
                                return e.bdz002;
                            }).join(",") : "", this.workTypeShow = !1, console.log(this.form, "this.form----工种------------")) : e.showToast({
                                title: "最多选择三个工种！",
                                icon: "none"
                            });
                        } else e.showToast({
                            title: "请至少选择一个选项！",
                            icon: "none"
                        });
                    },
                    openWorkType: function() {
                        var e = this;
                        this.workTypeList && this.workTypeList.length > 0 && this.workTypeList.forEach(function(t) {
                            t.check = !1, e.form.bcb013 && e.form.bcb013.length > 0 && e.form.bcb013.filter(function(e) {
                                return e === t.bdz002;
                            }).length > 0 && (t.check = !0);
                        }), this.workTypeShow = !0;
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
                        this.certificateList = [], this.sexList = [], this.educationList = [], this.personTypeList = [], 
                        this.trainTypeList = [], this.$appRequest.post({
                            url: "/app-api/approval/data/dictList",
                            data: {
                                dictType: [ "document_type", "gender", "education_level", "trainee_category", "job_type_category" ]
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res--getDic--------------------------------"), "0" === t.appcode && t.data && t.data.length > 0 && (e.certificateList = t.data.filter(function(e) {
                                return "document_type" === e.dictType;
                            }), e.sexList = t.data.filter(function(e) {
                                return "gender" === e.dictType;
                            }), e.educationList = t.data.filter(function(e) {
                                return "education_level" === e.dictType;
                            }), e.personTypeList = t.data.filter(function(e) {
                                return "trainee_category" === e.dictType;
                            }), e.trainTypeList = t.data.filter(function(e) {
                                return "job_type_category" === e.dictType;
                            }), e.personTypeList && e.personTypeList.length > 0 && e.personTypeList.forEach(function(t) {
                                t.check = !1, e.form.bdf008 && e.form.bdf008.length > 0 && e.form.bdf008.filter(function(e) {
                                    return e === t.value;
                                }).length > 0 && (t.check = !0);
                            }), e.trainTypeList && e.trainTypeList.length > 0 && e.trainTypeList.forEach(function(t) {
                                t.check = !1, e.form.bdz004 && e.form.bdz004.length > 0 && e.form.bdz004.filter(function(e) {
                                    return e === t.value;
                                }).length > 0 && (t.check = !0);
                            }), console.log(e.certificateList, "this.certificateList"), console.log(e.sexList, "this.sexList"), 
                            console.log(e.educationList, "this.educationList"), console.log(e.personTypeList, "this.personTypeList"), 
                            console.log(e.trainTypeList, "this.trainTypeList"));
                        });
                    },
                    cancelPage: function() {
                        this.$utils.navigateBack(1);
                    },
                    submitApi: function(t) {
                        var n = this;
                        console.log(t, "params--------------------"), this.$appRequest.post({
                            url: "/app-api/approval/purpose/register",
                            data: t,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode ? n.cancelPage() : "1008611" === t.appcode && e.showToast({
                                title: t.msg,
                                icon: "none"
                            });
                        });
                    },
                    submitPage: function() {
                        var e = this;
                        console.log(this.form, "this.form"), this.$refs.uForm.validate(function(t) {
                            if (t) {
                                var n = {};
                                n = JSON.parse(JSON.stringify(e.form)), e.form.bdf008 && e.form.bdf008.length > 0 && (n.bdf008 = e.form.bdf008.join(",")), 
                                e.form.bcb013 && e.form.bcb013.length > 0 && (n.bcb013 = e.form.bcb013.join(",")), 
                                e.form.bcb014 && e.form.bcb014.length > 0 && (n.bcb014 = e.form.bcb014.join(",")), 
                                e.form.bdz004 && e.form.bdz004.length > 0 && (n.bdz004 = e.form.bdz004.join(",")), 
                                console.log(n, "params-------拼好饭中毒--------"), e.submitApi(n);
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default);
    },
    436: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(437), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    437: function(e, t, n) {}
}, [ [ 430, "common/runtime", "common/vendor" ] ] ]);