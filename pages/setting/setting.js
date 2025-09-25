(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/setting/setting" ], {
    978: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var a = o(n(979));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    979: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(980), a = n(982);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        n(984);
        var r = n(33), s = Object(r.default)(a.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        s.options.__file = "pages/setting/setting.vue", t.default = s.exports;
    },
    980: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(981);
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
    981: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uSwitch: function() {
                    return n.e("uview-ui/components/u-switch/u-switch").then(n.bind(null, 3411));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, r = [];
        a._withStripped = !0;
    },
    982: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(983), a = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = a.a;
    },
    983: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = o(n(121)), i = o(n(123)), r = {
                data: function() {
                    return {
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        face_login: !1,
                        show_face: !1,
                        show_sms: !1,
                        smsCode: "",
                        markTel: "",
                        tel: "",
                        userInfo: {},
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
                        openid: ""
                    };
                },
                mounted: function() {
                    this.userInfo = e.getStorageSync("userInfo");
                },
                methods: {
                    unbindPhone2: function() {
                        var e = this;
                        this.$utils.showModal("提示", "确定要解绑当前手机号吗？（提示：1.点击确认后，当前手机号立即解除绑定 2.若需绑定新手机号，可通过新手机号登录‌）", function() {
                            return !1;
                        }, function() {
                            e.unbindPhone();
                        });
                    },
                    unbindPhone: function() {
                        var t = this;
                        return (0, i.default)(a.default.mark(function n() {
                            var o, i, r, s;
                            return a.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    if ((o = t.userInfo) && o.aac001) {
                                        n.next = 4;
                                        break;
                                    }
                                    throw console.error("解绑手机号失败: 参数错误，缺少用户信息"), new Error("参数错误，缺少用户信息");

                                  case 4:
                                    return i = {
                                        method: "jy001WechatPhoneUnbind",
                                        apiCode: "jy001WechatPhoneUnbind",
                                        aac001: o.aac001,
                                        isJq: !0
                                    }, n.next = 7, t.$appRequest.post({
                                        data: i,
                                        loadStyle: !0
                                    });

                                  case 7:
                                    r = n.sent, console.log(r, "res"), "1" == r.resultData.code ? (t.$utils.showToast("解绑成功"), 
                                    e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("operatorCard"), 
                                    e.removeStorageSync("operatorPhone"), e.removeStorageSync("caPhone"), t.$utils.navigateTo("/pages/index/index")) : (s = (null == r ? void 0 : r.message) || "解绑失败，请稍后重试", 
                                    console.warn("解绑手机号失败:", s), t.$utils.showToast(s));

                                  case 10:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    },
                    closePop: function() {
                        this.show_sms = !1, this.face_login = !1;
                    },
                    getMarkTel: function() {
                        var t = e.getStorageSync("userInfo");
                        t && t.acb501 && (this.tel = t.acb501, this.markTel = t.acb501.substring(0, 3) + "****" + t.acb501.substring(7));
                    },
                    getUserInfoByOpenId: function() {
                        var e = this;
                        this.$utils.getOpenIdInfo(this, function(t) {
                            e.openid = t, e.$appRequest.post({
                                url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                                data: {
                                    methodName: "getUserInfoByOpenid",
                                    openid: t
                                },
                                loadStyle: !1
                            }).then(function(t) {
                                "1" == t.data.resultData.data.code ? e.face_login = !0 : e.face_login = !1;
                            });
                        });
                    },
                    fnChangeFaceLoginState: function() {
                        if (this.face_login) this.show_sms = !0; else {
                            var t = this;
                            e.showModal({
                                title: "提示",
                                content: "是否确定关闭人脸登录?",
                                success: function(e) {
                                    e.confirm && t.doUnBindInfoByOpenId();
                                }
                            });
                        }
                    },
                    doUnBindInfoByOpenId: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: this.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                methodName: "unbindInfoByOpenid",
                                openid: e.openid
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.data && t.data.resultData && t.data.resultData.data) {
                                var n = t.data.resultData.data;
                                "1" == n.code ? e.$utils.showToast("您已关闭人脸登录") : (e.face_login = !0, e.$utils.commonTipsModel(n.msg));
                            }
                        });
                    },
                    doBindInfoByOpenId: function() {
                        var e = this;
                        e.smsCode ? this.$appRequest.post({
                            url: this.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                methodName: "bindUserInfoByOpenid",
                                mobileNo: e.tel,
                                smsCode: e.smsCode,
                                openid: e.openid
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.data && t.data.resultData && t.data.resultData.data) {
                                var n = t.data.resultData.data;
                                "1" == n.code ? (e.show_sms = !1, e.$utils.showToast("您已开通人脸识别登录")) : (e.face_login = !1, 
                                e.$utils.commonTipsModel(n.msg));
                            }
                        }) : this.$utils.showToast("请输入短信验证码");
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
                    getYZM: function() {
                        var e = this;
                        this.tel ? this.$appRequest.post({
                            url: this.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                methodName: "sendRegisterSms",
                                loginNo: e.tel,
                                loginType: "10"
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.data && t.data.resultData && t.data.resultData.data) {
                                var n = t.data.resultData.data;
                                "1" == n.code ? (e.yzmCheck(), e.$utils.commonTipsModel("验证码发送成功!")) : e.$utils.commonTipsModel("短信验证码发送失败,失败原因:" + n.msg);
                            }
                        }) : e.$utils.commonTipsModel("获取手机号信息失败");
                    },
                    fnChangeUser: function() {
                        var t = this;
                        e.getStorageSync("memberId") ? e.showModal({
                            title: "提示",
                            content: "是否确定切换账号，将会退出当前账号?",
                            success: function(n) {
                                n.confirm && (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                e.removeStorageSync("operatorCard"), e.removeStorageSync("operatorPhone"), e.removeStorageSync("caPhone"), 
                                t.$utils.navigateTo("/pages/personPages/logins/login/login"));
                            }
                        }) : t.$utils.navigateTo("/pages/personPages/logins/login/login");
                    },
                    fnLoginOut: function() {
                        var t = this;
                        e.showModal({
                            title: "提示",
                            content: "是否确定退出登录?",
                            success: function(n) {
                                n.confirm && (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                e.removeStorageSync("operatorCard"), e.removeStorageSync("operatorPhone"), e.removeStorageSync("caPhone"), 
                                t.$utils.navigateTo("/pages/index/index"));
                            }
                        });
                    },
                    modifyPwd: function() {
                        this.$utils.navigateTo("/pages/personPages/logins/modifyPwd/modifyPwd");
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default);
    },
    984: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(985), a = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = a.a;
    },
    985: function(e, t, n) {}
}, [ [ 978, "common/runtime", "common/vendor" ] ] ]);