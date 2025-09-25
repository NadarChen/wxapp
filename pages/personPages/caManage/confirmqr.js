require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/caManage/confirmqr" ], {
    1772: function(e, t, r) {
        "use strict";
        (function(e, t) {
            var n = r(4);
            r(26), n(r(25));
            var a = n(r(1773));
            e.__webpack_require_UNI_MP_PLUGIN__ = r, t(a.default);
        }).call(this, r(1).default, r(2).createPage);
    },
    1773: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1774), a = r(1776);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            r.d(t, e, function() {
                return a[e];
            });
        }(o);
        r(1778);
        var f = r(33), c = Object(f.default)(a.default, n.render, n.staticRenderFns, !1, null, "f150fbe4", null, !1, n.components, void 0);
        c.options.__file = "pages/personPages/caManage/confirmqr.vue", t.default = c.exports;
    },
    1774: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1775);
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
    1775: function(e, t, r) {
        "use strict";
        var n;
        r.r(t), r.d(t, "render", function() {
            return a;
        }), r.d(t, "staticRenderFns", function() {
            return f;
        }), r.d(t, "recyclableRender", function() {
            return o;
        }), r.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uLoading: function() {
                    return r.e("uview-ui/components/u-loading/u-loading").then(r.bind(null, 3383));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var e = this, t = (e.$createElement, e._self._c, e.listDate.length > 0 && !e.showLoading);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t
                }
            });
        }, o = !1, f = [];
        a._withStripped = !0;
    },
    1776: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1777), a = r.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = a.a;
    },
    1777: function(e, t, r) {
        "use strict";
        (function(e) {
            var n = r(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = n(r(121)), o = n(r(11)), f = n(r(123)), c = n(r(69));
            function s(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), r.push.apply(r, n);
                }
                return r;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(r), !0).forEach(function(t) {
                        (0, o.default)(e, t, r[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : s(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        showLoading: !0,
                        isProcessing: !1,
                        account_uid: "",
                        id: "",
                        task_uid: "",
                        pin: "",
                        type: "",
                        qrcodeType: "",
                        qrcodeId: "",
                        notify_url: "",
                        listDate: [],
                        operatorCard: "",
                        operatorPhone: ""
                    };
                },
                onLoad: function(t) {
                    this.task_uid = t.qrcodeId, this.type = t.type, this.notify_url = t.notify_url, 
                    this.qrcodeType = t.qrcodeType, this.qrcodeId = t.qrcodeId, this.pin = this.$CaParams.openTest ? this.$CaParams.pin : e.getStorageSync("pin"), 
                    this.operatorCard = this.$CaParams.openTest ? this.$CaParams.operatorCard : e.getStorageSync("operatorCard"), 
                    this.operatorPhone = this.$CaParams.openTest ? this.$CaParams.operatorPhone : e.getStorageSync("caPhone") ? e.getStorageSync("caPhone") : e.getStorageSync("userInfo").aae005;
                },
                mounted: function() {
                    var e = this;
                    return (0, f.default)(a.default.mark(function t() {
                        return a.default.wrap(function(t) {
                            for (;;) switch (t.prev = t.next) {
                              case 0:
                                return t.next = 2, e.init();

                              case 2:
                              case "end":
                                return t.stop();
                            }
                        }, t);
                    }))();
                },
                methods: {
                    checkHaveCertDefault: function() {
                        var t = this;
                        return (0, f.default)(a.default.mark(function r() {
                            var n;
                            return a.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.prev = 0, r.next = 3, t.$appRequest.requestCa("ws/audit/getCertDefault", {
                                        operatorCard: t.operatorCard,
                                        operatorPhone: t.operatorPhone
                                    });

                                  case 3:
                                    if (null == (n = r.sent) || !n.data) {
                                        r.next = 8;
                                        break;
                                    }
                                    return r.abrupt("return", !0);

                                  case 8:
                                    return t.$utils.commonTipsModel("未设置默认证书，请先到证书展示列表设置默认证书！"), r.abrupt("return", !1);

                                  case 10:
                                    r.next = 16;
                                    break;

                                  case 12:
                                    return r.prev = 12, r.t0 = r.catch(0), e.showToast({
                                        title: "网络错误",
                                        icon: "loading"
                                    }), r.abrupt("return", !1);

                                  case 16:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 0, 12 ] ]);
                        }))();
                    },
                    init: function() {
                        var e = this;
                        return (0, f.default)(a.default.mark(function t() {
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return t.prev = 0, t.next = 3, e.checkHaveCertDefault();

                                  case 3:
                                    if (t.sent) {
                                        t.next = 7;
                                        break;
                                    }
                                    return e.showLoading = !1, t.abrupt("return");

                                  case 7:
                                    return t.next = 9, e.getEntList();

                                  case 9:
                                    e.listDate = t.sent, 1 == e.listDate.length ? e.qrWithPin(e.listDate[0]) : (0 == e.listDate.length && (e.$utils.commonTipsModel("未查询到证书！"), 
                                    e.showLoading = !1), e.listDate.length > 1 && (e.$utils.commonTipsModel("查询到多个证书，请联系ca公司处理!"), 
                                    e.showLoading = !1)), t.next = 18;
                                    break;

                                  case 13:
                                    t.prev = 13, t.t0 = t.catch(0), console.error("初始化失败:", t.t0), e.$utils.showToast("系统错误", "none"), 
                                    e.showLoading = !1;

                                  case 18:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 0, 13 ] ]);
                        }))();
                    },
                    getEntList: function() {
                        var t = this;
                        return (0, f.default)(a.default.mark(function r() {
                            var n, o, f;
                            return a.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.prev = 0, n = e.getStorageSync("userInfo"), o = {
                                        operatorCard: t.operatorCard,
                                        operatorPhone: t.operatorPhone
                                    }, n && "UT02" === n.userType && (o.companyId = n.aab998, console.log("单位用户，添加 companyId:", n.aab998)), 
                                    r.next = 6, t.$appRequest.requestCa("cert/api/digit/certList", o);

                                  case 6:
                                    if (!(f = r.sent) || !f.data) {
                                        r.next = 11;
                                        break;
                                    }
                                    return r.abrupt("return", f.data);

                                  case 11:
                                    return r.abrupt("return", []);

                                  case 12:
                                    r.next = 19;
                                    break;

                                  case 14:
                                    return r.prev = 14, r.t0 = r.catch(0), e.showToast({
                                        title: "网络错误",
                                        icon: "loading"
                                    }), console.error("获取证书列表失败:", r.t0), r.abrupt("return", []);

                                  case 19:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 0, 14 ] ]);
                        }))();
                    },
                    qrWithPin: function(t) {
                        var r = this;
                        return (0, f.default)(a.default.mark(function n() {
                            var o, f, c;
                            return a.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    if (!r.isProcessing) {
                                        n.next = 2;
                                        break;
                                    }
                                    return n.abrupt("return");

                                  case 2:
                                    if (r.isProcessing = !0, r.showLoading = !0, n.prev = 4, r.pin) {
                                        n.next = 10;
                                        break;
                                    }
                                    return r.$utils.showToast("PIN码不能为空"), r.isProcessing = !1, r.showLoading = !1, 
                                    n.abrupt("return");

                                  case 10:
                                    return r.account_uid = t.accountUId, r.id = t.id, o = {
                                        appId: r.$CaParams.appId,
                                        accountId: r.account_uid,
                                        taskId: r.task_uid,
                                        pin: r.pin,
                                        type: r.type
                                    }, n.next = 15, r.$appRequest.requestCa("api/mini/sign/qr", i({}, o));

                                  case 15:
                                    if ((f = n.sent) && "ok" == (null == f ? void 0 : f.data)) {
                                        n.next = 21;
                                        break;
                                    }
                                    return c = (null == f ? void 0 : f.error_message) || "签名失败", r.$utils.showToast(c), 
                                    setTimeout(function() {
                                        e.reLaunch({
                                            url: "/pages/index/index"
                                        });
                                    }, 2e3), n.abrupt("return");

                                  case 21:
                                    "dr" === r.qrcodeType ? r.pushQrData() : r.changeQrcodeStatus(), n.next = 28;
                                    break;

                                  case 24:
                                    n.prev = 24, n.t0 = n.catch(4), console.error("扫码签名流程异常:", n.t0), r.$utils.showToast("网络请求失败");

                                  case 28:
                                    return n.prev = 28, r.isProcessing = !1, r.showLoading = !1, n.finish(28);

                                  case 32:
                                  case "end":
                                    return n.stop();
                                }
                            }, n, null, [ [ 4, 24, 28, 32 ] ]);
                        }))();
                    },
                    pushQrData: function() {
                        var t = this, r = {
                            qrcodeId: this.qrcodeId,
                            accountUid: this.account_uid
                        };
                        e.request({
                            url: this.$CaParams.pushqrUrl + "prod-api/iam/api/push",
                            data: {
                                data: (0, c.default)(JSON.stringify(r), "308201333081ec06072a8648ce3d02013081e0020101302c06072a8648ce3d0101022100fffffffeffffffffffffffffffffffffffffffff00000000ffffffffffffffff30440420fffffffeffffffffffffffffffffffffffffffff00000000fffffffffffffffc042028e9fa9e9d9f5e344d5a9e4bcf6509a7f39789f515ab8f92ddbcbd414d940e9304410432c4ae2c1f1981195f9904466a39c9948fe30bbff2660be1715a4589334c74c7bc3736a2f4f6779c59bdcee36b692153d0a9877cc62a474002df32e52139f0a0022100fffffffeffffffffffffffffffffffff7203df6b21c6052b53bbf40939d541230201010342000477411e91d37778347842dd86ef3c160c1b28ce919734a12d536ddcdfba420c2e0f9358190ed11297ddadaf4b038ffc5e2a70ec9f91e77075248a810561f851b5", 0)
                            },
                            header: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer b5b5c3caf739eb8a82e12358e17ed625d042c4c13795a7b2953707633732f978",
                                clientid: "Q6zySNKQsLALSP4PWsLYSmM5sVsJP5bw"
                            },
                            method: "POST",
                            success: function(t) {
                                200 === t.data.code ? e.showToast({
                                    title: "扫码登录成功,请耐心等待",
                                    icon: "none",
                                    duration: 4e3
                                }) : e.showToast({
                                    title: t.data.msg,
                                    icon: "none",
                                    duration: 3e3
                                }), setTimeout(function() {
                                    e.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }, 4e3);
                            },
                            fail: function(e) {
                                t.$utils.showToast("系统错误");
                            }
                        });
                    },
                    changeQrcodeStatus: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: "/api/login/updateQrcode.do",
                            data: {
                                qrcodeId: this.task_uid,
                                qrcodeKey: this.id,
                                qrcodeType: this.qrcodeType,
                                caId: this.account_uid
                            },
                            loadStyle: !0
                        }).then(function(r) {
                            t.showLoading = !1, t.$utils.showToast("扫码登录成功"), setTimeout(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            }, 2e3);
                        });
                    }
                }
            };
            t.default = u;
        }).call(this, r(2).default);
    },
    1778: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(1779), a = r.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = a.a;
    },
    1779: function(e, t, r) {}
}, [ [ 1772, "common/runtime", "common/vendor" ] ] ]);