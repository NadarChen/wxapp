require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/register/comRegister/comRegister" ], {
    1469: function(e, t, r) {
        "use strict";
        (function(e, t) {
            var n = r(4);
            r(26), n(r(25));
            var o = n(r(1470));
            e.__webpack_require_UNI_MP_PLUGIN__ = r, t(o.default);
        }).call(this, r(1).default, r(2).createPage);
    },
    1470: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1471), o = r(1473);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            r.d(t, e, function() {
                return o[e];
            });
        }(i);
        r(1475);
        var s = r(33), a = Object(s.default)(o.default, n.render, n.staticRenderFns, !1, null, null, null, !1, n.components, void 0);
        a.options.__file = "pages/personPages/register/comRegister/comRegister.vue", t.default = a.exports;
    },
    1471: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1472);
        r.d(t, "render", function() {
            return n.render;
        }), r.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), r.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), r.d(t, "components", function() {
            return n.components;
        });
    },
    1472: function(e, t, r) {
        "use strict";
        var n;
        r.r(t), r.d(t, "render", function() {
            return o;
        }), r.d(t, "staticRenderFns", function() {
            return s;
        }), r.d(t, "recyclableRender", function() {
            return i;
        }), r.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uForm: function() {
                    return r.e("uview-ui/components/u-form/u-form").then(r.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ r.e("common/vendor"), r.e("uview-ui/components/u-form-item/u-form-item") ]).then(r.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ r.e("common/vendor"), r.e("uview-ui/components/u-input/u-input") ]).then(r.bind(null, 3210));
                },
                ytSelect: function() {
                    return r.e("components/yt-select/yt-select").then(r.bind(null, 3304));
                },
                ytAddress: function() {
                    return r.e("components/yt-address/yt-address").then(r.bind(null, 3467));
                },
                uButton: function() {
                    return r.e("uview-ui/components/u-button/u-button").then(r.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    1473: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1474), o = r.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = o.a;
    },
    1474: function(e, t, r) {
        "use strict";
        (function(e) {
            var n = r(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = n(r(11));
            function i(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), r.push.apply(r, n);
                }
                return r;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(r), !0).forEach(function(t) {
                        (0, o.default)(e, t, r[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : i(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
                    });
                }
                return e;
            }
            var a = {
                onLoad: function(e) {},
                data: function() {
                    var e = this;
                    return {
                        border: !1,
                        inputAlign: "right",
                        labelWidth: 240,
                        gsinfo: {},
                        form: {
                            name: "",
                            certNo: "",
                            certType: "",
                            registerAddress: "",
                            registerAddressCode: "",
                            aab508: "",
                            aab508_des: "",
                            aab060: "",
                            contactPerson: "",
                            legalRepresentativeName: "",
                            legalRepresentative: "",
                            legalRepresentativeCertType: "居民身份证(户口簿)",
                            legalRepresentativeMobile: "",
                            checkCode: "",
                            checkcodeId: "",
                            loginid: "",
                            password: "",
                            passwordConfirm: ""
                        },
                        rules: {
                            name: [ {
                                required: !0,
                                message: "请输入单位名称",
                                trigger: [ "blur", "change" ]
                            } ],
                            certNo: [ {
                                required: !0,
                                message: "请输入统一信用代码",
                                trigger: [ "blur", "change" ]
                            }, {
                                trigger: [ "blur" ],
                                validator: function(t, r, n) {
                                    return e.$check.unitCode(r);
                                },
                                message: "信用代码校验不通过,请输入符合格式的信用代码"
                            } ],
                            certType: [ {
                                required: !0,
                                message: "请选择单位类型",
                                trigger: [ "blur", "change" ]
                            } ],
                            registerAddress: [ {
                                required: !0,
                                message: "请选择注册地址",
                                trigger: [ "blur", "change" ]
                            } ],
                            aab508_des: [ {
                                required: !0,
                                message: "请选择住所地",
                                trigger: [ "blur", "change" ]
                            } ],
                            aab060: [ {
                                required: !0,
                                message: "请填写住所地详情",
                                trigger: [ "blur", "change" ]
                            } ],
                            contactPerson: [ {
                                required: !0,
                                message: "请输入联系人",
                                trigger: [ "blur", "change" ]
                            } ],
                            legalRepresentativeName: [ {
                                required: !0,
                                message: "请输入法人姓名",
                                trigger: [ "blur", "change" ]
                            } ],
                            legalRepresentative: [ {
                                required: !0,
                                message: "请输入法人身份证",
                                trigger: [ "blur", "change" ]
                            }, {
                                validator: function(t, r, n) {
                                    return e.$check.getIdCardMsg(r).pass;
                                },
                                message: "法人身份证校验不通过,请输入符合格式的身份证号"
                            } ],
                            legalRepresentativeCertType: [ {
                                required: !0,
                                message: "请选择证件类型",
                                trigger: [ "blur", "change" ]
                            } ],
                            legalRepresentativeMobile: [ {
                                required: !0,
                                message: "请输入法人手机号",
                                trigger: [ "blur", "change" ]
                            }, {
                                validator: function(t, r, n) {
                                    return e.isMobilePhone(r);
                                },
                                message: "法人手机号校验不通过,请输入符合格式的手机号"
                            } ],
                            checkCode: [ {
                                required: !0,
                                message: "请输入短信验证码",
                                trigger: [ "blur", "change" ]
                            } ],
                            loginid: [ {
                                required: !0,
                                message: "请选择输入登录账户",
                                trigger: [ "blur", "change" ]
                            } ],
                            password: [ {
                                required: !0,
                                message: "请输入密码",
                                trigger: [ "blur", "change" ]
                            } ],
                            passwordConfirm: [ {
                                required: !0,
                                message: "请输入确认密码",
                                trigger: [ "blur", "change" ]
                            } ]
                        },
                        telDisabled: !1,
                        sendTxt: "发送验证码",
                        reTime: 60
                    };
                },
                beforeMount: function() {},
                methods: {
                    industryChange: function(e) {
                        this.aab022 = e.value, this.aab022_dsc = e.label;
                    },
                    addressBackAab301: function(e) {
                        this.form.registerAddressCode = e.areacode, this.form.registerAddress = e.namepath;
                    },
                    addressBackAab508: function(e) {
                        this.form.aab508 = e.areacode, this.form.aab508_des = e.namepath, "" == this.form.aab060 && (this.form.aab060 = e.namepath);
                    },
                    isMobilePhone: function(e) {
                        var t = /^((13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8})$/.test(e);
                        return t || (this.$utils.showToast("号码格式错误"), t);
                    },
                    isMobilePhone2: function(e) {
                        var t = /^(((\d{3,4}-)?[0-9]{7,8})|(1(3|4|5|6|7|8|9)\d{9}))$/.test(e);
                        return t || (this.$utils.showToast("格式错误，招聘联系人信息必须为座机号或手机号"), t);
                    },
                    checkPwd: function() {
                        if (this.user_pwd) {
                            if (!/^(?![A-Za-z]+$)(?![A-Z\d]+$)(?![A-Z\W]+$)(?![a-z\d]+$)(?![a-z\W]+$)(?![\d\W]+$)\S{8,}$/.test(this.user_pwd)) return this.$utils.showToast("密码至少包含大小写字母、数字和特殊字符，且大于8位,请重新填写！"), 
                            void (this.user_pwd = "");
                        }
                    },
                    getYZM: function() {
                        if (!this.telDisabled) {
                            var e = this, t = this.form.legalRepresentativeMobile;
                            if (t) {
                                var r = {
                                    phonenumber: t
                                };
                                this.$appRequest.post({
                                    url: "/api/login/sendCheckCodeSms.do",
                                    data: r,
                                    loadStyle: !0
                                }).then(function(t) {
                                    e.yzmCheck(), e.$utils.commonTipsModel("验证码发送成功!"), e.form.checkcodeId = t;
                                });
                            } else e.$utils.commonTipsModel("请先输入手机号");
                        }
                    },
                    yzmCheck: function() {
                        var e = this;
                        if (!this.telDisabled) {
                            this.telDisabled = !0;
                            var t = setInterval(function() {
                                e.reTime--, e.sendTxt = "重新发送" + e.reTime + "s", e.reTime <= 0 && (e.sendTxt = "发送验证码", 
                                e.telDisabled = !1, e.reTime = 60, clearInterval(t));
                            }, 1e3);
                        }
                    },
                    beforeCheck: function() {},
                    queryUnitInfo: function() {
                        var e = this;
                        this.$appRequest.post({
                            data: {
                                aab998: this.form.certNo,
                                method: "WT0000070"
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (1 == t.code) {
                                if (0 == t.gsinfo.length) return e.$utils.showToast("统一信用代码不存在，请前往当地服务机构注册！"), void (e.form.certNo = "");
                                e.gsinfo = t.gsinfo[0], e.form.name = e.gsinfo.entname, e.form.legalRepresentativeName = e.gsinfo.name, 
                                e.form.contactPerson = e.gsinfo.name, e.form.aab060 = e.gsinfo.dom;
                            } else e.$utils.showToast(t.msg);
                        });
                    },
                    saveEvent: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(t) {
                            if (t) {
                                if (e.gsinfo.cerno != e.form.legalRepresentative) return e.$utils.showToast("法人证件号与查询出的数据不符合，请重新输入！"), 
                                void (e.form.legalRepresentative = "");
                                if (e.gsinfo.mobilephone != e.form.legalRepresentativeMobile) return e.$utils.showToast("法人电话与查询出的数据不符合，请重新输入！"), 
                                void (e.form.legalRepresentativeMobile = "");
                                if (e.form.password != e.form.passwordConfirm) return void e.$utils.showToast("密码前后不一致，请重新输入！");
                                var r = s({}, e.form);
                                r.legalRepresentativeCertType = "1", r.checkcode = e.form.checkCode, e.$appRequest.post({
                                    url: "/api/register/registerLegalAccount.do",
                                    data: s(s({}, r), {}, {
                                        yae100: "10"
                                    }),
                                    loadStyle: !0
                                }).then(function(t) {
                                    e.$utils.showModal("提示", "注册成功，请前往登录！", !1).then(function(t) {
                                        e.$utils.navigateTo("/pages/personPages/logins/login/login");
                                    });
                                });
                            }
                        });
                    },
                    toBack: function() {
                        e.pageScrollTo({
                            scrollTop: 0,
                            duration: 300
                        });
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            t.default = a;
        }).call(this, r(2).default);
    },
    1475: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1476), o = r.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = o.a;
    },
    1476: function(e, t, r) {}
}, [ [ 1469, "common/runtime", "common/vendor" ] ] ]);