require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/caManage/confirmsign" ], {
    1764: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1765));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1765: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1766), o = t(1768);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(1770);
        var i = t(33), c = Object(i.default)(o.default, r.render, r.staticRenderFns, !1, null, "63dd026a", null, !1, r.components, void 0);
        c.options.__file = "pages/personPages/caManage/confirmsign.vue", n.default = c.exports;
    },
    1766: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1767);
        t.d(n, "render", function() {
            return r.render;
        }), t.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(n, "components", function() {
            return r.components;
        });
    },
    1767: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uLoading: function() {
                    return t.e("uview-ui/components/u-loading/u-loading").then(t.bind(null, 3383));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, n = (e.$createElement, e._self._c, e.listDate.length > 0 && !e.showLoading);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: n
                }
            });
        }, a = !1, i = [];
        o._withStripped = !0;
    },
    1768: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1769), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1769: function(e, n, t) {
        "use strict";
        (function(e) {
            var r = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = r(t(121)), a = r(t(123)), i = {
                data: function() {
                    return {
                        showLoading: !0,
                        qrcodeId: "",
                        listDate: {},
                        operatorCard: "",
                        operatorPhone: ""
                    };
                },
                onLoad: function(n) {
                    this.qrcodeId = n.qrcodeId, this.operatorCard = this.$CaParams.openTest ? this.$CaParams.operatorCard : e.getStorageSync("operatorCard"), 
                    this.operatorPhone = this.$CaParams.openTest ? this.$CaParams.operatorPhone : e.getStorageSync("caPhone") ? e.getStorageSync("caPhone") : e.getStorageSync("userInfo").aae005;
                },
                mounted: function() {
                    var e = this;
                    return (0, a.default)(o.default.mark(function n() {
                        return o.default.wrap(function(n) {
                            for (;;) switch (n.prev = n.next) {
                              case 0:
                                return n.next = 2, e.init();

                              case 2:
                              case "end":
                                return n.stop();
                            }
                        }, n);
                    }))();
                },
                methods: {
                    init: function() {
                        var e = this;
                        return (0, a.default)(o.default.mark(function n() {
                            var t;
                            return o.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return n.next = 2, e.$appRequest.requestCa("cert/api/digit/certList", {
                                        operatorCard: e.operatorCard,
                                        operatorPhone: e.operatorPhone
                                    });

                                  case 2:
                                    if (t = n.sent, e.listDate = t.data, e.showLoading = !1, 0 !== e.listDate.length) {
                                        n.next = 8;
                                        break;
                                    }
                                    return e.$utils.commonTipsModel("未获取到证书信息，请先到个人中心手机CA证书下载管理下载证书！"), n.abrupt("return");

                                  case 8:
                                    1 == e.listDate.length && e.signWithPin(e.listDate[0]);

                                  case 9:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    },
                    signWithPin: function(n) {
                        var t = this, r = "确认是否盖" + n.entName + "单位的印章";
                        e.showModal({
                            title: "提示",
                            content: r,
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(e) {
                                e.confirm && t.checkTask(n, function() {
                                    t.handleSign(n);
                                });
                            }
                        });
                    },
                    handleSign: function(n) {
                        var t = this, r = {
                            qrcodeId: this.qrcodeId
                        };
                        this.$appRequest.post({
                            url: "/api/caInterface/scanSignResultCallback.do",
                            data: r,
                            loadStyle: !0
                        }).then(function(n) {
                            console.log(n, "---------签章回调"), t.$utils.commonTipsModel("扫码签章成功！").then(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            });
                        });
                    },
                    checkTask: function(n, t) {
                        var r = this, o = {
                            qrcodeId: this.qrcodeId,
                            caKey: n.accountUId
                        };
                        this.$appRequest.post({
                            url: "/api/caInterface/checkCAKey.do",
                            data: o,
                            loadStyle: !0
                        }).then(function(n) {
                            console.log(n, "校验证书"), "1" != n ? "0" != n ? "-1" != n ? r.$utils.commonTipsModel("网络错误，请联系管理员！").then(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            }) : r.$utils.commonTipsModel("二维码已过期").then(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            }) : r.$utils.commonTipsModel("当前扫码单位不是生成签章二维码单位").then(function() {
                                e.reLaunch({
                                    url: "/pages/index/index"
                                });
                            }) : t();
                        });
                    }
                }
            };
            n.default = i;
        }).call(this, t(2).default);
    },
    1770: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1771), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1771: function(e, n, t) {}
}, [ [ 1764, "common/runtime", "common/vendor" ] ] ]);