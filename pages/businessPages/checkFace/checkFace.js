(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/checkFace/checkFace" ], {
    900: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var r = t(4);
            t(26), r(t(25));
            var n = r(t(901));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(n.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    901: function(e, a, t) {
        "use strict";
        t.r(a);
        var r = t(902), n = t(904);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        t(906);
        var c = t(33), i = Object(c.default)(n.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        i.options.__file = "pages/businessPages/checkFace/checkFace.vue", a.default = i.exports;
    },
    902: function(e, a, t) {
        "use strict";
        t.r(a);
        var r = t(903);
        t.d(a, "render", function() {
            return r.render;
        }), t.d(a, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(a, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(a, "components", function() {
            return r.components;
        });
    },
    903: function(e, a, t) {
        "use strict";
        var r;
        t.r(a), t.d(a, "render", function() {
            return n;
        }), t.d(a, "staticRenderFns", function() {
            return c;
        }), t.d(a, "recyclableRender", function() {
            return o;
        }), t.d(a, "components", function() {
            return r;
        });
        try {
            r = {
                uForm: function() {
                    return t.e("uview-ui/components/u-form/u-form").then(t.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-form-item/u-form-item") ]).then(t.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                ytSelect: function() {
                    return t.e("components/yt-select/yt-select").then(t.bind(null, 3304));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                },
                ytDatePicker: function() {
                    return t.e("components/yt-date-picker/yt-date-picker").then(t.bind(null, 3327));
                },
                ytAddressBusiness: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("components/yt-address-business/yt-address-business") ]).then(t.bind(null, 3311));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, c = [];
        n._withStripped = !0;
    },
    904: function(e, a, t) {
        "use strict";
        t.r(a);
        var r = t(905), n = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return r[e];
            });
        }(o);
        a.default = n.a;
    },
    905: function(e, a, t) {
        "use strict";
        (function(e) {
            var r = t(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var n = r(t(11));
            function o(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    a && (r = r.filter(function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable;
                    })), t.push.apply(t, r);
                }
                return t;
            }
            function c(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? o(Object(t), !0).forEach(function(a) {
                        (0, n.default)(e, a, t[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        isCheckFace: !1,
                        aac058Filter: [ "01", "07" ],
                        form: {
                            aac002: "",
                            aac003: "",
                            aac004: "",
                            aac058: "01",
                            aac005: "",
                            aac006: "",
                            aac067: "",
                            aac024: "",
                            aac017: "",
                            aac045: "",
                            aac011: "",
                            aac009: "",
                            aae159: "",
                            aab301: "",
                            aac010: "",
                            aac018: "",
                            aac303: "",
                            aae006: "",
                            aac041: "",
                            aac163: ""
                        },
                        isExitAac002: !1,
                        disabledId: !1,
                        rules: {
                            aac002: [ {
                                required: !0,
                                message: "请输入身份证号!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac058: [ {
                                required: !0,
                                message: "请选择证件类型!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac004: [ {
                                required: !0,
                                message: "请选择性别!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac006: [ {
                                required: !0,
                                message: "请选择出生日期!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac067: [ {
                                required: !0,
                                message: "请输入联系电话!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac005: [ {
                                required: !0,
                                message: "请选择民族!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择学历!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac009: [ {
                                required: !0,
                                message: "请选择户口性质!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac010: [ {
                                required: !0,
                                message: "户口所在地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac018: [ {
                                required: !0,
                                message: "户口所在地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae006: [ {
                                required: !0,
                                message: "常住地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "常住地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac163: [ {
                                required: !0,
                                message: "请选择国籍!",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        userInfo: "",
                        checkType: "",
                        mobile: "",
                        openId: ""
                    };
                },
                onLoad: function(e) {
                    e.mobile && (this.mobile = e.mobile, this.openId = e.openId);
                },
                methods: {
                    handleCheckFace: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(a) {
                            if (console.log(a, "=valid="), a) {
                                if ("07" == e.form.aac058) return void e.outerRz();
                                if (!e.fnAac002Blur()) return;
                                var t = e.$check.getIdCardMsg(e.form.aac002);
                                e.$utils.checkFace(e, {
                                    aac002: e.form.aac002,
                                    aac003: e.form.aac003
                                }).then(function(a) {
                                    a && e.$utils.showModal("提示", "认证通过，请继续确认完善个人基本信息并保存！", !1, function() {
                                        e.isCheckFace = !0, e.handleGetPerson(t);
                                    });
                                });
                            }
                        });
                    },
                    outerRz: function() {
                        var e = this, a = {
                            method: "checkCardInfo",
                            aac147: this.form.aac002,
                            aac003: this.form.aac003,
                            aac058: "553",
                            aac163: this.form.aac163
                        };
                        this.$appRequest.post({
                            url: "",
                            data: c(c({}, a), {}, {
                                yae100: "10",
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(a) {
                            try {
                                if ("0" == a.resultData.result.msg.substr(0, 1)) return void e.$utils.showModal("提示", "认证通过，请继续确认完善个人基本信息并保存！", !1, function() {
                                    e.isCheckFace = !0, e.handleGetPerson();
                                });
                                e.$utils.commonTipsModel("认证失败，请联系管理员！");
                            } catch (a) {
                                e.$utils.commonTipsModel("认证失败，请联系管理员！");
                            }
                        });
                    },
                    addressBackaac010_dsc: function(e) {
                        if (this.form.aab301 = e.areaid, "53" == this.form.aab301.substr(0, 2) && "000" === this.form.aab301.substr(this.form.aab301.length - 3, 3)) return this.form.aab301 = "", 
                        this.form.aac010 = "", void this.$utils.showToast("户口所在地在云南省，需要选择到社区级！！！！");
                    },
                    addressBackaae006_dsc: function(e) {
                        if (this.form.aac303 = e.areaid, "53" == this.form.aac303.substr(0, 2) && "000" === this.form.aac303.substr(this.form.aac303.length - 3, 3)) return this.form.aac303 = "", 
                        this.form.aae006 = "", void this.$utils.showToast("常住地在云南省，需要选择到社区级！！！！");
                    },
                    isMobilePhone: function(e) {
                        return /^1[0|1|2|3|4|5|6|7|8|9][0-9]\d{8}$/.test(e);
                    },
                    ifEmail: function(e) {
                        return /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(e);
                    },
                    checkForm: function() {
                        return -1 != this.form.aac003.indexOf("游客模式") ? (this.$utils.commonTipsModel("姓名不能包含游客模式"), 
                        !1) : this.isMobilePhone(this.form.aac067) ? !(this.form.aae159 && !this.ifEmail(this.form.aae159) && (this.$utils.commonTipsModel("电子邮箱格式有误"), 
                        1)) : (this.$utils.commonTipsModel("请完善联系电话信息或格式有误"), !1);
                    },
                    handleGetPerson: function() {
                        var e = this, a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = {
                            method: "jy202_hrm120_2",
                            aac002: this.form.aac002
                        };
                        this.$appRequest.post({
                            url: "",
                            data: c({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                var r = t.ac01VO ? t.ac01VO : {}, n = JSON.parse(JSON.stringify(e.form));
                                r.aac006 && (r.aac006 = e.$utils.momentTime(r.aac006)), r.aac007 && (r.aac007 = e.$utils.momentTime(r.aac007)), 
                                r.aac046 && (r.aac046 = e.$utils.momentTime(r.aac046)), Object.assign(e.form, r), 
                                e.form.aac058 = n.aac058, e.form.aac003 = n.aac003, e.form.aac002 = n.aac002, e.mobile && (e.form.aac067 = e.mobile), 
                                a.gender && a.birthday && (e.disabledId = !0, e.form.aac004 || (e.form.aac004 = a.gender), 
                                e.form.aac006 || (e.form.aac006 = a.birthday));
                            } catch (e) {}
                        });
                    },
                    saveEvent: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(a) {
                            if (console.log(a, "=valid="), a) {
                                if ("07" == e.form.aac058 && 9 != e.form.aac002.substr(0, 1)) return void e.$utils.commonTipsModel("证件类型选择有误，请重新选择！");
                                if (!e.checkForm()) return;
                                var t = c({}, e.form);
                                t.aae036 && delete t.aae036, t.aae163 && delete t.aae163, e.handleTy(t);
                            }
                        }, function(e) {
                            console.log(e, "=error=");
                        });
                    },
                    fnAac002Blur: function() {
                        if (this.form.aac002) {
                            var e = this.$check.getIdCardMsg(this.form.aac002);
                            return e.pass ? (this.form.aac004 = e.gender, this.form.aac006 = e.birthday, !0) : (this.$utils.commonTipsModel("身份证号码不合法"), 
                            !1);
                        }
                    },
                    handleTy: function(a) {
                        var t = this;
                        this.$appRequest.post({
                            url: "/api/auth/realAuth.do",
                            data: c(c({}, a), {}, {
                                aac147: a.aac002,
                                yae100: "10",
                                aaz692: 8888,
                                aae011: "小程序经办",
                                aae400: "10",
                                bae096: this.mobile,
                                bae097: this.openId
                            }),
                            loadStyle: !0
                        }).then(function(a) {
                            var r = a.user.loginUser;
                            r.user_id = r.accountBo.accountId, e.setStorageSync("xas-token", a.token), e.setStorageSync("channelCode", r.accountBo.channelCode), 
                            e.setStorageSync("userInfo", r), e.setStorageSync("memberId", r.user_id), t.$utils.showModal("提示", "信息保存成功", !1, function() {
                                t.$utils.navigateTo("/pages/index/index");
                            });
                        }).catch(function(e) {
                            t.$utils.showModal("提示", e, !1);
                        });
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            a.default = i;
        }).call(this, t(2).default);
    },
    906: function(e, a, t) {
        "use strict";
        t.r(a);
        var r = t(907), n = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return r[e];
            });
        }(o);
        a.default = n.a;
    },
    907: function(e, a, t) {}
}, [ [ 900, "common/runtime", "common/vendor" ] ] ]);