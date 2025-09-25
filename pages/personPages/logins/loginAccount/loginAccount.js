require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/logins/loginAccount/loginAccount" ], {
    1431: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(1432));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1432: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1433), r = t(1435);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        t(1437);
        var a = t(33), u = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, "19a41123", null, !1, o.components, void 0);
        u.options.__file = "pages/personPages/logins/loginAccount/loginAccount.vue", n.default = u.exports;
    },
    1433: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1434);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    1434: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return a;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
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
                },
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, a = [];
        r._withStripped = !0;
    },
    1435: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1436), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    1436: function(e, n, t) {
        "use strict";
        (function(e) {
            var o = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var r = o(t(121)), i = o(t(123)), a = {
                data: function() {
                    return {
                        validataList: [],
                        current: 0,
                        checkedPwd: !1,
                        baseImgUrl: this.$baseImgSrc + "/static/images",
                        labelStyle: {
                            fontFamily: "PingFangSC-Regular",
                            fontSize: "28rpx",
                            color: "#333333"
                        },
                        leftIconStyle: {
                            marginRight: "20rpx",
                            marginTop: "20rpx",
                            width: "42rpx",
                            height: "50rpx"
                        },
                        codeStyle: {
                            marginRight: "20rpx",
                            width: "48rpx",
                            height: "48rpx"
                        },
                        buttonStyle: {
                            border: "1px solid #dddddd",
                            borderRadius: "32px",
                            fontSize: "32rpx",
                            color: "#666666"
                        },
                        saveBtnDisabled: !1,
                        isPhoneLogin: !1,
                        formData: {
                            loginNo: "",
                            loginPwd: "",
                            loginType: "",
                            mobileNo: "",
                            smsCode: "",
                            checkcodeId: "",
                            idCard: ""
                        },
                        account: {},
                        rules: {
                            loginNo: [ {
                                required: !0,
                                message: "请输入账号",
                                trigger: [ "blur", "change" ]
                            } ],
                            loginPwd: [ {
                                required: !0,
                                message: "请输入密码",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        rules1: {
                            mobileNo: [ {
                                required: !0,
                                message: "请输入手机号",
                                trigger: [ "change", "blur" ]
                            }, {
                                pattern: /^1(?:3\d|4[4-9]|5[0-35-9]|6[67]|7[0-8]|8\d|9\d)\d{8}$/,
                                transform: function(e) {
                                    return String(e);
                                },
                                message: "手机号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            smsCode: [ {
                                required: !0,
                                message: "请输入验证码",
                                trigger: [ "change", "blur" ]
                            }, {
                                type: "number",
                                message: "验证码只能为数字",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        loginType_temp: [ {
                            name: "密码登录",
                            code: "1"
                        }, {
                            name: "验证码登录",
                            code: "2"
                        } ],
                        telCodeData: {
                            name: "获取验证码",
                            disabled: !1
                        },
                        telCodeStyle: {
                            right: "0",
                            background: "white",
                            color: "#1989fa",
                            padding: "0",
                            width: "auto"
                        },
                        reTime: 60,
                        reTimer: "",
                        registType: "",
                        loginTotalView: "就业彩云南"
                    };
                },
                onLoad: function(n) {
                    this.formData.loginType = n.loginType, this.account = e.getStorageSync("account"), 
                    this.account && (this.formData.loginNo = this.account.loginNo, this.formData.loginPwd = this.account.loginPwd);
                    var t = e.getStorageSync("aab301_dsc");
                    this.loginTotalView = "楚雄市" == t || "楚雄" == t ? "云南滇中智慧就业服务示范平台" : "就业彩云南";
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules), this.$refs.uForm1.setRules(this.rules1);
                },
                methods: {
                    changeType: function(e, n) {
                        this.current = n;
                    },
                    remberPwd: function() {
                        this.checkedPwd = !this.checkedPwd;
                    },
                    forgetPwd: function() {
                        this.$utils.navigateTo("/pages/personPages/logins/findBackPwd/findBackPwd");
                    },
                    doLogin: function() {
                        var n = this;
                        this.$refs["".concat(0 == this.current ? "uForm" : "uForm1")].validate(function() {
                            var t = (0, i.default)(r.default.mark(function t(o) {
                                var i, a;
                                return r.default.wrap(function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                      case 0:
                                        if (!o) {
                                            t.next = 13;
                                            break;
                                        }
                                        return t.next = 3, n.getLoginData();

                                      case 3:
                                        if (i = t.sent, a = i.user.loginUser) {
                                            t.next = 7;
                                            break;
                                        }
                                        return t.abrupt("return");

                                      case 7:
                                        e.setStorageSync("xas-token", i.token), e.setStorageSync("channelCode", a.accountBo.channelCode), 
                                        "20" == n.formData.loginType ? (a.user_id = a.accountBo.accountId, e.setStorageSync("userInfo", a), 
                                        n.$utils.navigateTo("/pages/unitPages/jobApplication/jobApplication")) : "10" == n.formData.loginType && (a.user_id = a.accountBo.accountId, 
                                        e.setStorageSync("userInfo", a), n.$utils.navigateTo("/pages/index/index")), e.setStorageSync("memberId", a.user_id), 
                                        t.next = 13;
                                        break;

                                      case 13:
                                      case "end":
                                        return t.stop();
                                    }
                                }, t);
                            }));
                            return function(e) {
                                return t.apply(this, arguments);
                            };
                        }());
                    },
                    getLoginData: function() {
                        var e = this;
                        return new Promise(function(n, t) {
                            var o = {};
                            0 == e.current ? (o.voucher = e.formData.loginNo, o.wordpass = e.formData.loginPwd, 
                            o.userType = "20" == e.formData.loginType ? "UT02" : "UT01", o.authType = "X00", 
                            o.yae100 = "10", o.channelCode = "yhcsi") : 1 == e.current && (o.authType = "MESSAGE", 
                            o.mobile = e.formData.mobileNo, o.checkcodeId = e.formData.checkcodeId, o.checkcode = e.formData.smsCode, 
                            o.userType = "UT01", o.yae100 = "10"), o.loginType = "0", e.$appRequest.post({
                                url: "/api/login/loginAuth.do",
                                data: o,
                                loadStyle: !0
                            }).then(function(e) {
                                n(e);
                            });
                        });
                    },
                    getYZM: function() {
                        var e = this, n = this.formData.mobileNo;
                        if (n) {
                            var t = {
                                phonenumber: n
                            };
                            this.$appRequest.post({
                                url: "/api/login/sendCheckCodeSms.do",
                                data: t,
                                loadStyle: !0
                            }).then(function(n) {
                                e.yzmCheck(), e.$utils.commonTipsModel("验证码发送成功!"), e.formData.checkcodeId = n;
                            });
                        } else e.$utils.commonTipsModel("请先输入手机号");
                    },
                    yzmCheck: function() {
                        var e = this;
                        this.reTimer = setInterval(function() {
                            e.reTime < 1 ? (clearInterval(e.reTimer), e.telCodeData = {
                                name: "获取验证码",
                                disabled: !1
                            }, e.reTime = 60) : (e.reTime--, e.telCodeData = {
                                name: e.reTime + "s后重新发送",
                                disabled: !0
                            });
                        }, 1e3);
                    },
                    fnShowRegistType: function() {
                        var e = 10 == this.formData.loginType ? "/pages/personPages/register/perRegister/perRegister" : "/pages/personPages/register/comRegister/comRegister";
                        this.$utils.navigateTo(e);
                    },
                    ToCaUrl: function() {
                        this.$utils.navigateTo("/pages/personPages/logins/loginAccount/caWeb");
                    }
                }
            };
            n.default = a;
        }).call(this, t(2).default);
    },
    1437: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1438), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    1438: function(e, n, t) {}
}, [ [ 1431, "common/runtime", "common/vendor" ] ] ]);