(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/renew/index" ], {
    3132: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(3133));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    3133: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(3134), o = n(3136);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        var r = n(33), i = Object(r.default)(o.default, a.render, a.staticRenderFns, !1, null, "946469b6", null, !1, a.components, void 0);
        i.options.__file = "pageSkill/renew/index.vue", t.default = i.exports;
    },
    3134: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(3135);
        n.d(t, "render", function() {
            return a.render;
        }), n.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(t, "components", function() {
            return a.components;
        });
    },
    3135: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {});
        var a = function() {
            var e = this, t = (e.$createElement, e._self._c, e.listDate.length);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t
                }
            });
        }, o = !1, s = [];
        a._withStripped = !0;
    },
    3136: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(3137), o = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = o.a;
    },
    3137: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(121)), s = a(n(123)), r = n(1110), i = {
                data: function() {
                    return {
                        listDate: [],
                        realContent: "",
                        app_id: "",
                        qrObj: {},
                        pin: "",
                        userToken: "",
                        accessToken: ""
                    };
                },
                onLoad: function(t) {
                    var n = this;
                    return (0, s.default)(o.default.mark(function a() {
                        var s;
                        return o.default.wrap(function(a) {
                            for (;;) switch (a.prev = a.next) {
                              case 0:
                                if (!t.qrContent) {
                                    a.next = 19;
                                    break;
                                }
                                if (!((s = decodeURIComponent(t.qrContent)).indexOf("jnrcpj-renew-ca") > 0)) {
                                    a.next = 15;
                                    break;
                                }
                                return n.userToken = e.getStorageSync("xas-token"), n.realContent = s, n.app_id = n.$CaParams.appId, 
                                console.log(s), n.qrObj = n.parsesignUrl(n.realContent), n.pin = n.$CaParams.openTest ? n.$CaParams.pin : e.getStorageSync("pin"), 
                                console.log(n.qrObj), a.next = 12, n.doLogin();

                              case 12:
                                n.getDefaultList(), a.next = 17;
                                break;

                              case 15:
                                n.tipText = "二维码格式错误", e.showToast("二维码格式错误！");

                              case 17:
                                a.next = 21;
                                break;

                              case 19:
                                n.tipText = "二维码格式错误", e.showToast("二维码格式错误");

                              case 21:
                              case "end":
                                return a.stop();
                            }
                        }, a);
                    }))();
                },
                methods: {
                    parsesignUrl: function(e) {
                        for (var t = {}, n = e.split("?")[1].split("&"), a = 0, o = n.length; a < o; a++) {
                            var s = n[a].split("%=%");
                            t[s[0]] = s[1];
                        }
                        return t;
                    },
                    doLogin: function() {
                        var t = this;
                        return new Promise(function(n, a) {
                            t.$appRequest.post({
                                url: r.reqPrefix + "/uc/auth/wxappAuthentication",
                                data: {
                                    token: t.userToken,
                                    userTypeCode: "1656897581466632194"
                                },
                                loadStyle: !0,
                                headToken: !0
                            }).then(function(e) {
                                e.data ? (t.accessToken = e.data.accessToken, n()) : (t.$utils.showToast(e.msg), 
                                a(e.msg), setTimeout(function() {
                                    t.$utils.navigateTo("/pages/personPages/logins/login/login");
                                }, 2e3));
                            }).catch(function(n) {
                                n.appcode && "0001000007" == n.appcode && (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo")), 
                                a(n.msg), setTimeout(function() {
                                    t.$utils.navigateTo("/pages/personPages/logins/login/login");
                                }, 2e3);
                            });
                        });
                    },
                    getDefaultList: function() {
                        var t = this;
                        e.request({
                            url: this.$CaParams.serverUrl + "ws/audit/getCertList",
                            method: "POST",
                            header: {
                                "Content-Type": "application/json"
                            },
                            data: {
                                operatorCard: e.getStorageSync("operatorCard"),
                                operatorPhone: e.getStorageSync("operatorPhone")
                            },
                            success: function(n) {
                                var a;
                                console.log(n), null !== (a = n.data.data) && void 0 !== a && a.length ? t.listDate = n.data.data : (t.$utils.showToast("无所属单位印章！"), 
                                setTimeout(function() {
                                    e.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }, 2e3));
                            },
                            fail: function(n) {
                                t.$utils.showToast("印章信息加载失败！"), setTimeout(function() {
                                    e.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }, 2e3);
                            }
                        });
                    },
                    signWithPin: function(t) {
                        var n = this;
                        e.showModal({
                            title: "提示",
                            content: "确认是否盖" + t.entName + "单位的印章？",
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(a) {
                                if (a.confirm) {
                                    var o = {
                                        app_id: n.app_id,
                                        account_uid: t.accountUId,
                                        task_uid: n.qrObj.task,
                                        pin: n.pin
                                    };
                                    e.request({
                                        url: n.$CaParams.remoteUrl + "api/mini/sign",
                                        method: "POST",
                                        header: {
                                            "Content-Type": "application/json"
                                        },
                                        data: o,
                                        success: function(t) {
                                            200 === t.statusCode ? 0 === t.data.error_code ? n.secondStep(t.data.data.sign_result) : e.showToast({
                                                title: t.data.error_message,
                                                icon: "none"
                                            }) : e.showToast({
                                                title: "系统错误"
                                            });
                                        },
                                        fail: function(t) {
                                            e.showToast({
                                                title: "系统错误"
                                            });
                                        }
                                    });
                                } else a.cancel;
                            }
                        });
                    },
                    secondStep: function(t) {
                        var n = this, a = {
                            notify_url: "",
                            data: {
                                degist: this.qrObj.degist,
                                taskId: this.qrObj.taskId,
                                qrcodeId: this.qrObj.task,
                                digestSignture: t
                            }
                        };
                        e.request({
                            url: this.$CaParams.serverUrl + "ws/audit/signResult",
                            method: "POST",
                            header: {
                                "Content-Type": "application/json"
                            },
                            data: a,
                            success: function(t) {
                                200 == t.data.status ? n.thirdStep(JSON.parse(t.data.data).fileBase64) : e.showModal({
                                    title: "错误",
                                    content: "扫码签章失败，请刷新二维码后重试",
                                    showCancel: !1,
                                    cancelText: "取消",
                                    confirmText: "知道了",
                                    success: function() {
                                        e.reLaunch({
                                            url: "/pages/index/index"
                                        });
                                    }
                                });
                            },
                            fail: function(t) {
                                n.showLoading = !1, e.showModal({
                                    title: "错误",
                                    content: "网络错误，扫码签章失败，请刷新二维码后重试",
                                    showCancel: !1,
                                    cancelText: "取消",
                                    confirmText: "知道了",
                                    success: function() {
                                        e.reLaunch({
                                            url: "/pages/index/index"
                                        });
                                    }
                                });
                            }
                        });
                    },
                    thirdStep: function(t) {
                        var n = this;
                        this.$appRequest.post({
                            url: r.reqPrefix + "/rm/renewal/sign",
                            data: {
                                bdf001: this.qrObj.notify_url.split("@")[1],
                                fileBase64: t
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            t.data ? (n.$utils.showToast("签章成功！"), setTimeout(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            }, 2e3)) : e.showModal({
                                title: "错误",
                                content: "业务异常，扫码签章失败，请刷新二维码后重试",
                                showCancel: !1,
                                cancelText: "取消",
                                confirmText: "知道了",
                                success: function() {
                                    e.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }
                            });
                        }).catch(function(t) {
                            e.showModal({
                                title: "错误",
                                content: "业务网络异常，扫码签章失败，请刷新二维码后重试",
                                showCancel: !1,
                                cancelText: "取消",
                                confirmText: "知道了",
                                success: function() {
                                    e.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }
                            });
                        });
                    }
                }
            };
            t.default = i;
        }).call(this, n(2).default);
    }
}, [ [ 3132, "common/runtime", "common/vendor" ] ] ]);