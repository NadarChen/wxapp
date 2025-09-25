require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/register/perRegister/perRegister" ], {
    1477: function(e, r, t) {
        "use strict";
        (function(e, r) {
            var n = t(4);
            t(26), n(t(25));
            var o = n(t(1478));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, r(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1478: function(e, r, t) {
        "use strict";
        t.r(r);
        var n = t(1479), o = t(1481);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(r, e, function() {
                return o[e];
            });
        }(i);
        t(1483);
        var s = t(33), u = Object(s.default)(o.default, n.render, n.staticRenderFns, !1, null, "32febdde", null, !1, n.components, void 0);
        u.options.__file = "pages/personPages/register/perRegister/perRegister.vue", r.default = u.exports;
    },
    1479: function(e, r, t) {
        "use strict";
        t.r(r);
        var n = t(1480);
        t.d(r, "render", function() {
            return n.render;
        }), t.d(r, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), t.d(r, "recyclableRender", function() {
            return n.recyclableRender;
        }), t.d(r, "components", function() {
            return n.components;
        });
    },
    1480: function(e, r, t) {
        "use strict";
        var n;
        t.r(r), t.d(r, "render", function() {
            return o;
        }), t.d(r, "staticRenderFns", function() {
            return s;
        }), t.d(r, "recyclableRender", function() {
            return i;
        }), t.d(r, "components", function() {
            return n;
        });
        try {
            n = {
                uForm: function() {
                    return t.e("uview-ui/components/u-form/u-form").then(t.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-form-item/u-form-item") ]).then(t.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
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
    1481: function(e, r, t) {
        "use strict";
        t.r(r);
        var n = t(1482), o = t.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(r, e, function() {
                return n[e];
            });
        }(i);
        r.default = o.a;
    },
    1482: function(e, r, t) {
        "use strict";
        var n = t(4);
        Object.defineProperty(r, "__esModule", {
            value: !0
        }), r.default = void 0;
        var o = n(t(11));
        function i(e, r) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                r && (n = n.filter(function(r) {
                    return Object.getOwnPropertyDescriptor(e, r).enumerable;
                })), t.push.apply(t, n);
            }
            return t;
        }
        function s(e) {
            for (var r = 1; r < arguments.length; r++) {
                var t = null != arguments[r] ? arguments[r] : {};
                r % 2 ? i(Object(t), !0).forEach(function(r) {
                    (0, o.default)(e, r, t[r]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : i(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
                });
            }
            return e;
        }
        var u = {
            name: "perRegister",
            data: function() {
                var e = this;
                return {
                    labelWidth: 240,
                    form: {
                        name: "",
                        certNo: "",
                        loginid: "",
                        password: "",
                        certType: "居民身份证(户口簿)",
                        mobile: "",
                        checkCode: "",
                        checkcodeId: "",
                        passwordConfirm: ""
                    },
                    rules: {
                        name: [ {
                            required: !0,
                            message: "请输入姓名",
                            trigger: [ "blur", "change" ]
                        } ],
                        certNo: [ {
                            required: !0,
                            message: "请输入身份证号",
                            trigger: [ "blur", "change" ]
                        }, {
                            validator: function(r, t, n) {
                                return e.$check.getIdCardMsg(t).pass;
                            },
                            message: "身份证校验不通过,请输入符合格式的身份证号"
                        } ],
                        loginid: [ {
                            required: !0,
                            message: "请输入登录账号",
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
                        } ],
                        certType: [ {
                            required: !0,
                            message: "请输入类型",
                            trigger: [ "blur", "change" ]
                        } ],
                        mobile: [ {
                            required: !0,
                            message: "请输入电话号码",
                            trigger: [ "blur", "change" ]
                        }, {
                            validator: function(r, t, n) {
                                return e.fnCheckPhone();
                            },
                            message: "电话校验不通过,请输入符合格式的电话号"
                        } ],
                        checkCode: [ {
                            required: !0,
                            message: "请输入短信验证码",
                            trigger: [ "blur", "change" ]
                        } ]
                    },
                    telDisabled: !1,
                    sendTxt: "发送验证码",
                    reTime: 60
                };
            },
            methods: {
                getYZM: function() {
                    if (!this.telDisabled) {
                        var e = this, r = this.form.mobile;
                        if (r) {
                            var t = {
                                phonenumber: r
                            };
                            this.$appRequest.post({
                                url: "/api/login/sendCheckCodeSms.do",
                                data: t,
                                loadStyle: !0
                            }).then(function(r) {
                                e.yzmCheck(), e.$utils.commonTipsModel("验证码发送成功!"), e.form.checkcodeId = r;
                            });
                        } else e.$utils.commonTipsModel("请先输入电话号码");
                    }
                },
                yzmCheck: function() {
                    var e = this;
                    if (!this.telDisabled) {
                        this.telDisabled = !0;
                        var r = setInterval(function() {
                            e.reTime--, e.sendTxt = "重新发送" + e.reTime + "s", e.reTime <= 0 && (e.sendTxt = "发送验证码", 
                            e.telDisabled = !1, e.reTime = 60, clearInterval(r));
                        }, 1e3);
                    }
                },
                handleApply: function() {
                    var e = this;
                    this.$refs.uForm.validate(function(r) {
                        if (r) if (e.form.password == e.form.passwordConfirm) {
                            var t = s({}, e.form);
                            t.checkcode = e.form.checkCode, t.certType = "111", e.$appRequest.post({
                                url: "/api/register/registerNaturalAccount.do",
                                data: s(s({}, t), {}, {
                                    yae100: "10"
                                }),
                                loadStyle: !0
                            }).then(function(r) {
                                e.$utils.showModal("提示", "注册成功，请前往登录！", !1).then(function(r) {
                                    e.$utils.navigateTo("/pages/personPages/logins/login/login");
                                });
                            });
                        } else e.$utils.showToast("前后输入密码不一致，请重新输入");
                    });
                },
                fnCheckPhone: function() {
                    if (this.form.mobile) {
                        if (this.form.mobile = this.form.mobile.trim(), this.form.mobile) {
                            if (!/^(13[0-9]|14[5-9]|15[012356789]|166|17[0-8]|18[0-9]|19[8-9])[0-9]{8}$/.test(this.form.mobile)) return !1;
                        }
                        return !0;
                    }
                }
            },
            onReady: function() {
                this.$refs.uForm.setRules(this.rules);
            }
        };
        r.default = u;
    },
    1483: function(e, r, t) {
        "use strict";
        t.r(r);
        var n = t(1484), o = t.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(r, e, function() {
                return n[e];
            });
        }(i);
        r.default = o.a;
    },
    1484: function(e, r, t) {}
}, [ [ 1477, "common/runtime", "common/vendor" ] ] ]);