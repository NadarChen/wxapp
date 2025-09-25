require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/caManage/showcert" ], {
    1756: function(e, t, o) {
        "use strict";
        (function(e, t) {
            var n = o(4);
            o(26), n(o(25));
            var r = n(o(1757));
            e.__webpack_require_UNI_MP_PLUGIN__ = o, t(r.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    1757: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(1758), r = o(1760);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return r[e];
            });
        }(s);
        o(1762);
        var a = o(33), i = Object(a.default)(r.default, n.render, n.staticRenderFns, !1, null, "3cd001f8", null, !1, n.components, void 0);
        i.options.__file = "pages/personPages/caManage/showcert.vue", t.default = i.exports;
    },
    1758: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(1759);
        o.d(t, "render", function() {
            return n.render;
        }), o.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), o.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), o.d(t, "components", function() {
            return n.components;
        });
    },
    1759: function(e, t, o) {
        "use strict";
        var n;
        o.r(t), o.d(t, "render", function() {
            return r;
        }), o.d(t, "staticRenderFns", function() {
            return a;
        }), o.d(t, "recyclableRender", function() {
            return s;
        }), o.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uButton: function() {
                    return o.e("uview-ui/components/u-button/u-button").then(o.bind(null, 3283));
                },
                uPopup: function() {
                    return o.e("uview-ui/components/u-popup/u-popup").then(o.bind(null, 3173));
                },
                uForm: function() {
                    return o.e("uview-ui/components/u-form/u-form").then(o.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-form-item/u-form-item") ]).then(o.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-input/u-input") ]).then(o.bind(null, 3210));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.issuedList.length), o = e.issuedList.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: o
                }
            });
        }, s = !1, a = [];
        r._withStripped = !0;
    },
    1760: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(1761), r = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    1761: function(e, t, o) {
        "use strict";
        (function(e) {
            var n = o(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = n(o(121)), s = n(o(123)), a = {
                data: function() {
                    return {
                        pin: "",
                        operatorCard: "",
                        operatorPhone: "",
                        issuedList: [],
                        showDownloadPopup: !1,
                        downloadForm: {
                            phone: "",
                            code: ""
                        },
                        downloadRules: {
                            phone: [ {
                                required: !0,
                                message: "请输入正确的手机号",
                                trigger: [ "change", "blur" ]
                            }, {
                                pattern: /^1(?:3\d|4[4-9]|5[0-35-9]|6[67]|7[0-8]|8\d|9\d)\d{8}$/,
                                transform: function(e) {
                                    return String(e);
                                },
                                message: "手机号码不正确",
                                trigger: [ "change", "blur" ]
                            } ],
                            code: [ {
                                required: !0,
                                message: "请输入验证码",
                                trigger: [ "blur", "change" ]
                            }, {
                                type: "string",
                                len: 6,
                                message: "验证码必须为6位",
                                trigger: [ "blur", "change" ]
                            } ]
                        },
                        codeBtnText: "获取验证码",
                        codeBtnDisabled: !1,
                        codeTimer: null,
                        countdown: 60,
                        captchaAppId: "190378826",
                        captchaResult: null,
                        infoText: ""
                    };
                },
                onReady: function() {
                    var e = this;
                    this.$nextTick(function() {
                        e.$refs.downloadFormRef && e.$refs.downloadFormRef.setRules(e.downloadRules);
                    });
                },
                onShow: function() {
                    this.pin && this.operatorCard && this.operatorPhone && this.handleRefresh();
                },
                onLoad: function() {
                    var e = this;
                    return (0, s.default)(r.default.mark(function t() {
                        return r.default.wrap(function(t) {
                            for (;;) switch (t.prev = t.next) {
                              case 0:
                                return t.prev = 0, e.initUserInfo(), t.next = 4, e.getRegList();

                              case 4:
                                t.next = 9;
                                break;

                              case 6:
                                t.prev = 6, t.t0 = t.catch(0), console.error("页面加载失败:", t.t0);

                              case 9:
                              case "end":
                                return t.stop();
                            }
                        }, t, null, [ [ 0, 6 ] ]);
                    }))();
                },
                onUnload: function() {},
                methods: {
                    handlerVerify: function(e) {
                        var t = e.detail.ret, o = e.detail.ticket, n = e.detail.randstr;
                        console.log("ret:", t, "ticket:", o, "randstr:", n), 0 === t && o ? (console.log("验证通过，获取到票据:", o), 
                        this.captchaResult = {
                            ticket: "string" == typeof o ? o : (null == o ? void 0 : o.ticket) || "",
                            randstr: n
                        }, console.log("存储的验证结果:", this.captchaResult), this.startCountdown(), this.sendSmsCode()) : (console.error("验证失败:", t), 
                        this.$utils.showToast("人机验证失败，请重试"), this.resetCodeButton());
                    },
                    sendSmsCode: function() {
                        var t = this;
                        if (!this.captchaResult || !this.captchaResult.ticket) return this.$utils.showToast("验证结果无效，请重试"), 
                        void this.resetCodeButton();
                        e.showLoading({
                            title: "发送验证码...",
                            mask: !0
                        }), this.$appRequest.post({
                            url: "/api/login/sendCheckCodeDownCa.do",
                            data: {
                                phonenumber: this.downloadForm.phone,
                                ticket: this.captchaResult.ticket,
                                randstr: this.captchaResult.randstr || ""
                            }
                        }).then(function() {
                            e.hideLoading(), t.$utils.showToast("验证码已发送"), t.captchaResult = null;
                        }).catch(function(o) {
                            e.hideLoading(), t.resetCodeButton(), t.captchaResult = null, t.$utils.showModal("提示", o || "发送验证码失败！", !1);
                        });
                    },
                    handlerReady: function() {
                        console.log("验证码准备就绪");
                    },
                    handlerClose: function(e) {
                        console.log("验证码关闭:", e);
                    },
                    handlerError: function(e) {
                        console.error("验证码配置失败:", e), this.$utils.showToast("验证码加载失败，请稍后重试");
                    },
                    handleRefresh: function() {
                        this.getRegList();
                    },
                    initUserInfo: function() {
                        var t, o = this.$CaParams, n = o.openTest, r = o.pin, s = o.operatorCard, a = o.operatorPhone;
                        this.pin = n ? r : e.getStorageSync("pin"), this.operatorCard = n ? s : e.getStorageSync("operatorCard"), 
                        this.operatorPhone = n ? a : e.getStorageSync("caPhone") || (null === (t = e.getStorageSync("userInfo")) || void 0 === t ? void 0 : t.aae005);
                        var i, u = e.getStorageSync("userInfo");
                        u && "UT02" === u.userType ? this.infoText = null === (i = e.getStorageSync("userInfo")) || void 0 === i ? void 0 : i.aab004 : this.infoText = "";
                    },
                    getRegList: function() {
                        var t = this;
                        return (0, s.default)(r.default.mark(function o() {
                            var n, s, a;
                            return r.default.wrap(function(o) {
                                for (;;) switch (o.prev = o.next) {
                                  case 0:
                                    return o.prev = 0, e.showLoading({
                                        title: "获取证书列表...",
                                        mask: !0
                                    }), n = e.getStorageSync("userInfo"), s = {
                                        operatorCard: t.operatorCard,
                                        operatorPhone: t.operatorPhone
                                    }, n && "UT02" === n.userType && (s.companyId = n.aab998, console.log("单位用户，添加 companyId:", n.aab998)), 
                                    o.next = 7, t.$appRequest.requestCa("cert/api/digit/certList", s);

                                  case 7:
                                    a = o.sent, e.hideLoading(), a && Array.isArray(a.data) ? t.issuedList = a.data : (t.issuedList = [], 
                                    a && a.message && t.$utils.showToast(a.message)), o.next = 18;
                                    break;

                                  case 12:
                                    o.prev = 12, o.t0 = o.catch(0), e.hideLoading(), console.error("获取证书列表失败:", o.t0), 
                                    t.issuedList = [], t.$utils.showToast((null === o.t0 || void 0 === o.t0 ? void 0 : o.t0.message) || "获取证书列表失败");

                                  case 18:
                                  case "end":
                                    return o.stop();
                                }
                            }, o, null, [ [ 0, 12 ] ]);
                        }))();
                    },
                    setCertDefault: function(t, o) {
                        var n = this;
                        return (0, s.default)(r.default.mark(function s() {
                            var a;
                            return r.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if ("1" != o) {
                                        r.next = 3;
                                        break;
                                    }
                                    return n.$utils.showToast("已经是默认证书"), r.abrupt("return");

                                  case 3:
                                    return e.showLoading({
                                        title: "设置默认证书中...",
                                        mask: !0
                                    }), r.prev = 4, r.next = 7, n.$appRequest.requestCa("ws/audit/setCertDefault", {
                                        accountId: t
                                    });

                                  case 7:
                                    if (a = r.sent, e.hideLoading(), !a) {
                                        r.next = 15;
                                        break;
                                    }
                                    return e.showToast({
                                        title: "设置成功",
                                        icon: "success"
                                    }), r.next = 13, n.getRegList();

                                  case 13:
                                    r.next = 16;
                                    break;

                                  case 15:
                                    n.$utils.showToast((null == a ? void 0 : a.message) || "设置失败");

                                  case 16:
                                    r.next = 23;
                                    break;

                                  case 18:
                                    r.prev = 18, r.t0 = r.catch(4), e.hideLoading(), console.error("设置默认证书失败:", r.t0), 
                                    n.$utils.showToast((null === r.t0 || void 0 === r.t0 ? void 0 : r.t0.message) || "设置默认证书失败");

                                  case 23:
                                  case "end":
                                    return r.stop();
                                }
                            }, s, null, [ [ 4, 18 ] ]);
                        }))();
                    },
                    toPage: function(e) {
                        this.$utils.navigateTo(e);
                    },
                    openDownloadPopup: function() {
                        this.downloadForm.phone = this.operatorPhone || "", this.downloadForm.code = "", 
                        this.resetCodeButton(), this.showDownloadPopup = !0;
                    },
                    sendDownloadCode: function() {
                        if (this.downloadForm.phone && /^1(?:3\d|4[4-9]|5[0-35-9]|6[67]|7[0-8]|8\d|9\d)\d{8}$/.test(this.downloadForm.phone)) try {
                            var e = this.selectComponent("#captcha");
                            e && "function" == typeof e.show ? e.show() : (console.error("验证码组件未找到"), this.$utils.showToast("验证码组件加载失败，请稍后重试"));
                        } catch (e) {
                            console.error("调用验证码失败:", e), this.$utils.showToast("验证码调用失败，请稍后重试");
                        } else this.$utils.showToast("请输入正确的手机号");
                    },
                    startCountdown: function() {
                        var e = this;
                        this.codeBtnDisabled = !0, this.codeBtnText = "".concat(this.countdown, "s后重试"), 
                        this.codeTimer = setInterval(function() {
                            e.countdown--, e.countdown <= 0 ? e.resetCodeButton() : e.codeBtnText = "".concat(e.countdown, "s后重试");
                        }, 1e3);
                    },
                    resetCodeButton: function() {
                        clearInterval(this.codeTimer), this.codeTimer = null, this.codeBtnText = "获取验证码", 
                        this.countdown = 60, this.codeBtnDisabled = !1, this.captchaResult = null;
                    },
                    confirmDownloadCert: function() {
                        var t = this;
                        if (this.downloadForm.phone && /^1(?:3\d|4[4-9]|5[0-35-9]|6[67]|7[0-8]|8\d|9\d)\d{8}$/.test(this.downloadForm.phone)) if (this.downloadForm.code && 6 === this.downloadForm.code.length) {
                            var o = e.getStorageSync("userInfo"), n = {
                                operatorCard: this.operatorCard,
                                operatorPhone: this.downloadForm.phone,
                                checkCode: this.downloadForm.code
                            };
                            o && "UT02" === o.userType && (n.companyId = o.aab998, console.log("单位用户，添加 companyId:", o.aab998)), 
                            e.showLoading({
                                title: "正在验证...",
                                mask: !0
                            }), this.$appRequest.requestCa("cert/api/digit/regList", n).then(function(o) {
                                if (e.hideLoading(), o && o.data && Array.isArray(o.data) && o.data.length > 0) e.setStorageSync("tempCertListData", o.data), 
                                t.$utils.showToast("验证成功，即将跳转"), t.showDownloadPopup = !1, t.$utils.navigateTo("/pages/personPages/caManage/downcert"), 
                                t.resetCodeButton(); else {
                                    var n = (null == o ? void 0 : o.message) || "无可用证书下载或验证失败";
                                    t.$utils.showToast(n), t.resetCodeButton();
                                }
                            }).catch(function(o) {
                                e.hideLoading(), console.error("获取可下载证书列表失败:", o), t.$utils.showToast((null == o ? void 0 : o.message) || "操作失败，请稍后重试"), 
                                t.resetCodeButton();
                            });
                        } else this.$utils.showToast("请输入6位验证码"); else this.$utils.showToast("请输入正确的手机号");
                    }
                }
            };
            t.default = a;
        }).call(this, o(2).default);
    },
    1762: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(1763), r = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    1763: function(e, t, o) {}
}, [ [ 1756, "common/runtime", "common/vendor" ] ] ]);