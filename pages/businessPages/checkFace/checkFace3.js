(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/checkFace/checkFace3" ], {
    916: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(917));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    917: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(918), r = t(920);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        t(922);
        var c = t(33), i = Object(c.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        i.options.__file = "pages/businessPages/checkFace/checkFace3.vue", n.default = i.exports;
    },
    918: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(919);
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
    919: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return a;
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
        }, a = !1, c = [];
        r._withStripped = !0;
    },
    920: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(921), r = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = r.a;
    },
    921: function(e, n, t) {
        "use strict";
        (function(e) {
            var o = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var r = o(t(121)), a = o(t(123)), c = {
                data: function() {
                    var e = this;
                    return {
                        labelWidth: "180rpx",
                        form: {
                            aac002: "",
                            aac003: "",
                            aac058: "01",
                            aac058_display: "居民身份证",
                            aac067: ""
                        },
                        rules: {
                            aac002: [ {
                                required: !0,
                                message: "请输入身份证号!",
                                trigger: [ "change", "blur" ]
                            }, {
                                validator: function(n, t, o) {
                                    if (e.$check && "function" == typeof e.$check.getIdCardMsg) {
                                        var r = e.$check.getIdCardMsg(t);
                                        r && r.pass ? o() : o(new Error("身份证校验不通过,请输入符合格式的身份证号"));
                                    } else console.warn("身份证校验方法 $check.getIdCardMsg 未定义"), o();
                                },
                                message: "身份证校验不通过,请输入符合格式的身份证号",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名!",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        mobile: "",
                        openId: ""
                    };
                },
                onLoad: function(e) {
                    e.mobile ? (this.form.aac067 = e.mobile, this.mobile = e.mobile) : (console.error("checkFace3 onLoad: 未接收到 mobile 参数"), 
                    this.$utils.showToast("缺少手机号信息，无法认证")), e.openId ? this.openId = e.openId : (console.error("checkFace3 onLoad: 未接收到 openId 参数"), 
                    this.$utils.showToast("缺少必要标识，无法认证"));
                },
                methods: {
                    handleCheckFace: function() {
                        var e = this;
                        this.mobile && this.openId ? this.$refs.uForm.validate(function(n) {
                            n ? (console.log("表单校验通过，准备调用人脸识别"), e.$utils.checkFace(e, {
                                aac002: e.form.aac002,
                                aac003: e.form.aac003
                            }).then(function(n) {
                                n ? (console.log("人脸识别成功，准备调用后端接口"), e.submitRealAuth()) : console.log("人脸识别失败或取消");
                            }).catch(function(n) {
                                console.error("人脸识别调用失败:", n), e.$utils.showToast("string" == typeof n ? n : "人脸识别启动失败，请稍后重试");
                            })) : console.log("表单校验失败");
                        }) : this.$utils.showToast("页面初始化参数错误，无法进行校验");
                    },
                    submitRealAuth: function() {
                        var n = this;
                        return (0, a.default)(r.default.mark(function t() {
                            var o, a, c;
                            return r.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return t.prev = 0, e.showLoading({
                                        title: "提交认证信息...",
                                        mask: !0
                                    }), o = n.$check.getIdCardMsg(n.form.aac002), t.next = 5, n.$appRequest.post({
                                        url: "/api/auth/realAuth.do",
                                        data: {
                                            aac147: n.form.aac002,
                                            aac002: n.form.aac002,
                                            aac003: n.form.aac003,
                                            aac058: n.form.aac058,
                                            aac067: n.mobile,
                                            aac004: o.gender,
                                            aac006: o.birthday,
                                            isLegalAuth: !0,
                                            channelCode: "zpApplet",
                                            yae100: "10",
                                            aaz692: 8888,
                                            aae011: "小程序经办",
                                            aae400: "10",
                                            bae096: n.mobile,
                                            bae097: n.openId
                                        },
                                        loadStyle: !1
                                    });

                                  case 5:
                                    return a = t.sent, e.hideLoading(), console.log("实名认证接口调用成功:", a), c = n.buildEventData(a), 
                                    t.next = 11, n.showSuccessAndReturn(c);

                                  case 11:
                                    t.next = 17;
                                    break;

                                  case 13:
                                    t.prev = 13, t.t0 = t.catch(0), e.hideLoading(), n.handleAuthError(t.t0);

                                  case 17:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 0, 13 ] ]);
                        }))();
                    },
                    buildEventData: function(e) {
                        var n, t, o = {
                            success: !0,
                            token: (null == e ? void 0 : e.token) || null,
                            appletPhone: (null == e ? void 0 : e.appletPhone) || this.mobile,
                            agencies: [],
                            userInfo: null,
                            isMultiAgency: !1
                        };
                        return null != e && null !== (n = e.user) && void 0 !== n && n.loginUser ? (o.userInfo = e.user.loginUser, 
                        null !== (t = e.user.loginUser.accountBo) && void 0 !== t && t.agencyBoList && (o.agencies = e.user.loginUser.accountBo.agencyBoList, 
                        o.isMultiAgency = o.agencies.length > 1)) : null != e && e.data && Array.isArray(e.data) && (o.agencies = e.data, 
                        o.isMultiAgency = e.data.length > 1), o._originalResponse = e, o;
                    },
                    showSuccessAndReturn: function(n) {
                        var t = this;
                        return (0, a.default)(r.default.mark(function o() {
                            return r.default.wrap(function(o) {
                                for (;;) switch (o.prev = o.next) {
                                  case 0:
                                    return o.abrupt("return", new Promise(function(o) {
                                        t.$utils.showModal("提示", "认证成功！", !1, function() {
                                            var r = t.getOpenerEventChannel();
                                            r && "function" == typeof r.emit ? (console.log("准备通过 eventChannel 发送数据:", JSON.stringify(n)), 
                                            r.emit("verificationCompleted", n), e.navigateBack()) : (console.error("无法获取 eventChannel，无法通知上一页"), 
                                            t.$utils.showToast("认证成功，请返回重新登录"), e.navigateBack()), o();
                                        });
                                    }));

                                  case 1:
                                  case "end":
                                    return o.stop();
                                }
                            }, o);
                        }))();
                    },
                    handleAuthError: function(e) {
                        console.error("实名认证接口调用失败:", e);
                        var n = "string" == typeof e ? e : (null == e ? void 0 : e.message) || "认证信息保存失败，请稍后重试";
                        try {
                            var t = this.getOpenerEventChannel();
                            t && "function" == typeof t.emit && (console.log("准备通过 eventChannel 发送失败状态:", n), 
                            t.emit("verificationCompleted", {
                                success: !1,
                                error: n,
                                _errorTime: new Date().toISOString()
                            }));
                        } catch (e) {
                            console.error("尝试通知上一页失败:", e);
                        }
                        this.$utils.showModal("认证失败", n, !1);
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            n.default = c;
        }).call(this, t(2).default);
    },
    922: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(923), r = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = r.a;
    },
    923: function(e, n, t) {}
}, [ [ 916, "common/runtime", "common/vendor" ] ] ]);