(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobFairSignIn/jobFairSignIn2" ], {
    1319: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var i = n(4);
            n(26), i(n(25));
            var o = i(n(1320));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1320: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(1321), o = n(1323);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        n(1325);
        var a = n(33), u = Object(a.default)(o.default, i.render, i.staticRenderFns, !1, null, "598d3fc8", null, !1, i.components, void 0);
        u.options.__file = "pages/find/jobFairSignIn/jobFairSignIn2.vue", t.default = u.exports;
    },
    1321: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(1322);
        n.d(t, "render", function() {
            return i.render;
        }), n.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(t, "components", function() {
            return i.components;
        });
    },
    1322: function(e, t, n) {
        "use strict";
        var i;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return s;
        }), n.d(t, "components", function() {
            return i;
        });
        try {
            i = {
                uLoadingPage: function() {
                    return n.e("uview-ui/components/u-loading-page/u-loading-page").then(n.bind(null, 3498));
                },
                uForm: function() {
                    return n.e("uview-ui/components/u-form/u-form").then(n.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-form-item/u-form-item") ]).then(n.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uToast: function() {
                    return n.e("uview-ui/components/u-toast/u-toast").then(n.bind(null, 3503));
                },
                uVerificationCode: function() {
                    return n.e("uview-ui/components/u-verification-code/u-verification-code").then(n.bind(null, 3510));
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
        }, s = !1, a = [];
        o._withStripped = !0;
    },
    1323: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(1324), o = n.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(s);
        t.default = o.a;
    },
    1324: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                onLoad: function(t) {
                    var n = this;
                    e.getNetworkType({
                        success: function(e) {
                            "none" === e.networkType && n.$utils.showToast("网络连接不可用，请检查网络设置");
                        }
                    });
                    var i = "";
                    if (t && t.acb330) i = t.acb330; else if (t && t.id) i = t.id; else if (t && t.scene) try {
                        decodeURIComponent(t.scene).split("&").forEach(function(e) {
                            var t = e.split("=");
                            "acb330" == t[0] && (i = t[1]);
                        });
                    } catch (e) {
                        console.error("解析scene参数失败", e);
                    }
                    i ? (this.acb330 = i, this.getFairInfo()) : this.$utils.showToast("缺少招聘会信息");
                },
                onReady: function() {
                    this.$refs.uForm1 && this.$refs.uForm1.setRules(this.rules);
                },
                beforeDestroy: function() {
                    this.doLogin.cancel && this.doLogin.cancel();
                },
                data: function() {
                    return {
                        middleInput: "",
                        acb330: "",
                        fairInfo: {
                            acb331: ""
                        },
                        pageLoading: !1,
                        loading: !1,
                        telCodeData: {
                            name: "获取验证码",
                            disabled: !1,
                            count: 60
                        },
                        mainDisabled: !1,
                        formData: {
                            mobileNo: "",
                            smsCode: ""
                        },
                        showTip: !1,
                        maskPhone: {
                            prefix: "",
                            suffix: "",
                            fullPhone: ""
                        },
                        originalMiddle: "",
                        rules: {
                            mobileNo: [ {
                                required: !0,
                                message: "请先授权获取手机号",
                                trigger: "change"
                            } ],
                            smsCode: [ {
                                required: !0,
                                message: "请输入验证码",
                                trigger: [ "change", "blur" ]
                            }, {
                                len: 6,
                                message: "验证码长度应为6位",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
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
                        inputSuccess: !1
                    };
                },
                methods: {
                    handleMiddleInput: function(e) {
                        var t = e.detail.value || "";
                        /^\d*$/.test(t) ? (this.middleInput = t, this.updateMobileNumber(t)) : this.middleInput = t.replace(/\D/g, "");
                    },
                    updateMobileNumber: function(e) {
                        4 === e.length ? (this.formData.mobileNo = this.maskPhone.prefix + e + this.maskPhone.suffix, 
                        this.originalMiddle && !this.originalMiddle.includes("*") && e !== this.originalMiddle ? this.$utils.showToast("输入的手机号与授权的手机号不一致") : this.pulseInputEffect()) : this.formData.mobileNo = "";
                    },
                    pulseInputEffect: function() {
                        var e = this;
                        this.inputSuccess = !0, setTimeout(function() {
                            e.inputSuccess = !1;
                        }, 600);
                    },
                    clearMiddleInput: function() {
                        var t = this;
                        this.middleInput = "", this.formData.mobileNo = "", this.$nextTick(function() {
                            setTimeout(function() {
                                e.createSelectorQuery().in(t).select(".middle-input").fields({
                                    node: !0
                                }, function(e) {
                                    e && e.node && e.node.focus();
                                }).exec();
                            }, 50);
                        });
                    },
                    getPhoneNumber: function(t) {
                        var n = this;
                        "getPhoneNumber:ok" === t.detail.errMsg ? (e.showLoading({
                            title: "获取手机号..."
                        }), this.$appRequest.post({
                            url: "/api/login/loginAuth.do",
                            data: {
                                authType: "PHONE",
                                userType: "UT01",
                                code: t.detail.code,
                                yae100: "10"
                            },
                            loadStyle: !1
                        }).then(function(e) {
                            if (e && e.user && e.user.loginUser.naturalBo.mobile) {
                                var t = e.user.loginUser.naturalBo.mobile;
                                n.maskPhone.prefix = t.substring(0, 3), n.maskPhone.suffix = t.substring(7), n.maskPhone.fullPhone = t, 
                                n.originalMiddle = t.substring(3, 7), n.middleInput = "", n.formData.mobileNo = "";
                            } else n.$utils.showToast("获取手机号失败");
                        }).catch(function(e) {
                            n.$utils.showToast(e.message || "获取手机号失败");
                        }).finally(function() {
                            e.hideLoading(), setTimeout(function() {
                                e.createSelectorQuery().in(n).select(".middle-input").fields({
                                    node: !0
                                }, function(e) {
                                    e && e.node && e.node.focus();
                                }).exec();
                            }, 300);
                        })) : this.$utils.showToast("您已取消授权获取手机号");
                    },
                    codeChange: function(e) {
                        this.telCodeData.name = e, "获取验证码" === e && (this.telCodeData.disabled = !1);
                    },
                    getFairInfo: function() {
                        var e = this;
                        this.pageLoading = !0, this.$appRequest.post({
                            url: "",
                            data: {
                                method: "jy204_hrm101_4",
                                acb330: this.acb330,
                                isJq: !1
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            t && t.cb33VO ? e.fairInfo = t.cb33VO : e.$utils.showToast("招聘会信息获取失败");
                        }).catch(function(t) {
                            e.$utils.showToast("获取招聘会信息失败");
                        }).finally(function() {
                            e.pageLoading = !1;
                        });
                    },
                    getYZM: function() {
                        var e = this;
                        !this.middleInput || this.middleInput.length < 4 ? this.$utils.showToast("请输入完整的手机号中间4位") : this.maskPhone.prefix ? (this.formData.mobileNo = this.maskPhone.prefix + this.middleInput + this.maskPhone.suffix, 
                        /^1\d{10}$/.test(this.formData.mobileNo) ? (this.telCodeData.disabled = !0, this.$refs.uCode.start(), 
                        this.$appRequest.post({
                            url: "",
                            data: {
                                method: "jy204_hrm157",
                                aae005: this.formData.mobileNo,
                                acb330: this.acb330
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            "-1" == (null == t ? void 0 : t.code) ? (e.$refs.uCode.reset(), e.telCodeData.disabled = !1, 
                            e.$utils.showToast(t.message || "验证码发送失败"), e.showTip = !0) : (e.$utils.showToast("验证码发送成功"), 
                            e.showTip = !1);
                        }).catch(function(t) {
                            e.$refs.uCode.reset(), e.telCodeData.disabled = !1, e.$utils.showToast(t.message || "验证码发送失败"), 
                            e.showTip = !0;
                        })) : this.$utils.showToast("手机号格式不正确")) : this.$utils.showToast("请先授权获取手机号");
                    },
                    doLogin: function(e) {
                        var t, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
                        function i() {
                            var i = this, o = arguments;
                            t && clearTimeout(t), t = setTimeout(function() {
                                e.apply(i, o), t = null;
                            }, n);
                        }
                        return i.cancel = function() {
                            t && (clearTimeout(t), t = null);
                        }, i;
                    }(function() {
                        var t = this;
                        if (!this.loading) {
                            if (!this.formData.mobileNo) {
                                if (!this.maskPhone.prefix) return void this.$utils.showToast("请先授权获取手机号");
                                if (!this.middleInput || this.middleInput.length < 4) return void this.$utils.showToast("请输入完整的手机号中间4位");
                                this.formData.mobileNo = this.maskPhone.prefix + this.middleInput + this.maskPhone.suffix;
                            }
                            this.formData.smsCode ? this.$refs.uForm1.validate(function(n) {
                                n && (t.loading = !0, t.$appRequest.post({
                                    url: "",
                                    data: {
                                        method: "jy204_hrm158",
                                        aae005: t.formData.mobileNo,
                                        bce3m1: t.formData.smsCode,
                                        acb330: t.acb330
                                    },
                                    loadStyle: !0
                                }).then(function(n) {
                                    "-1" == (null == n ? void 0 : n.code) ? t.$utils.showModal("提示", n.message || "签到失败", !1, function() {}) : (t.mainDisabled = !0, 
                                    t.telCodeData.disabled = !0, e.showToast({
                                        title: "签到成功",
                                        icon: "success",
                                        duration: 2e3
                                    }), setTimeout(function() {
                                        e.reLaunch({
                                            url: "/pages/index/index"
                                        });
                                    }, 2e3));
                                }).catch(function(e) {
                                    t.$utils.showModal("提示", e.message || "签到失败", !1, function() {});
                                }).finally(function() {
                                    t.loading = !1;
                                }));
                            }) : this.$utils.showToast("请输入验证码");
                        }
                    }, 500)
                }
            };
            t.default = n;
        }).call(this, n(2).default);
    },
    1325: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(1326), o = n.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(s);
        t.default = o.a;
    },
    1326: function(e, t, n) {}
}, [ [ 1319, "common/runtime", "common/vendor" ] ] ]);