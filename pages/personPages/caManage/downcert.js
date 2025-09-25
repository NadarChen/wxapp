require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/caManage/downcert" ], {
    1748: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var r = n(a(1749));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(r.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1749: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1750), r = a(1752);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(s);
        a(1754);
        var o = a(33), u = Object(o.default)(r.default, n.render, n.staticRenderFns, !1, null, null, null, !1, n.components, void 0);
        u.options.__file = "pages/personPages/caManage/downcert.vue", t.default = u.exports;
    },
    1750: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1751);
        a.d(t, "render", function() {
            return n.render;
        }), a.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(t, "components", function() {
            return n.components;
        });
    },
    1751: function(e, t, a) {
        "use strict";
        a.r(t), a.d(t, "render", function() {
            return n;
        }), a.d(t, "staticRenderFns", function() {
            return s;
        }), a.d(t, "recyclableRender", function() {
            return r;
        }), a.d(t, "components", function() {});
        var n = function() {
            var e = this, t = (e.$createElement, e._self._c, e.listDate.length), a = t > 0 ? e.listDate.length : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: a
                }
            });
        }, r = !1, s = [];
        n._withStripped = !0;
    },
    1752: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1753), r = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    1753: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = n(a(121)), s = n(a(123)), o = {
                data: function() {
                    return {
                        listDate: [],
                        pin: "",
                        authCode: "",
                        operatorCard: "",
                        operatorPhone: "",
                        baseImgSrc: this.$baseImgSrc
                    };
                },
                onLoad: function(t) {
                    if (this.pin = this.$CaParams.openTest ? this.$CaParams.pin : e.getStorageSync("pin"), 
                    this.operatorCard = this.$CaParams.openTest ? this.$CaParams.operatorCard : e.getStorageSync("operatorCard"), 
                    this.$CaParams.openTest) this.operatorPhone = this.$CaParams.operatorPhone; else {
                        var a = e.getStorageSync("caPhone");
                        if (a) this.operatorPhone = a; else {
                            var n = e.getStorageSync("userInfo");
                            this.operatorPhone = n ? n.aae005 : "";
                        }
                    }
                    var r = e.getStorageSync("tempCertListData");
                    r ? (Array.isArray(r) ? this.listDate = r : this.listDate = [], e.removeStorageSync("tempCertListData")) : this.listDate = [];
                },
                methods: {
                    issueCert: function(t) {
                        var a = this;
                        return (0, s.default)(r.default.mark(function n() {
                            var s, o, u;
                            return r.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return n.next = 2, a.$appRequest.requestCa("cert/api/digit/getStatus", {
                                        accountId: t
                                    });

                                  case 2:
                                    if (s = n.sent, "1" != (o = s.data)) {
                                        n.next = 8;
                                        break;
                                    }
                                    e.showToast({
                                        title: "证书已下载，请在证书展示中查看",
                                        icon: "none"
                                    }), n.next = 16;
                                    break;

                                  case 8:
                                    if ("2" != o) {
                                        n.next = 12;
                                        break;
                                    }
                                    e.showToast({
                                        title: "证书已废除，请重新申领",
                                        icon: "none"
                                    }), n.next = 16;
                                    break;

                                  case 12:
                                    return n.next = 14, a.$appRequest.requestCa("ws/audit/getAuthCode", {
                                        appId: a.$CaParams.appId,
                                        accountId: t
                                    });

                                  case 14:
                                    (u = n.sent).data && (a.authCode = u.data, a.getUserInfo(t, a.pin, a.authCode));

                                  case 16:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    },
                    getUserInfo: function(t, a, n) {
                        var o = this;
                        return (0, s.default)(r.default.mark(function s() {
                            var u, i, c;
                            return r.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.next = 2, o.$appRequest.requestCa("api/mini/userInfo", {
                                        appId: o.$CaParams.appId,
                                        accountId: t
                                    });

                                  case 2:
                                    if (u = r.sent, "1" == (null == (i = u) ? void 0 : i.status)) {
                                        r.next = 7;
                                        break;
                                    }
                                    return e.showToast({
                                        title: "用户状态异常",
                                        icon: "none"
                                    }), r.abrupt("return");

                                  case 7:
                                    "1" === (c = i.mini_status) || "2" === c ? o.applyUserCert(t, a, n) : "3" === c ? o.renewUserCert(t, n) : e.showToast({
                                        title: "用户状态异常",
                                        icon: "none"
                                    });

                                  case 9:
                                  case "end":
                                    return r.stop();
                                }
                            }, s);
                        }))();
                    },
                    applyUserCert: function(e, t, a) {
                        var n = this;
                        return (0, s.default)(r.default.mark(function s() {
                            var o;
                            return r.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.next = 2, n.$appRequest.requestCa("api/mini/applyCert", {
                                        appId: n.$CaParams.appId,
                                        accountId: e,
                                        authCode: a,
                                        pin: t
                                    });

                                  case 2:
                                    o = r.sent, console.log("res4", o), o && n.setCertState(e);

                                  case 5:
                                  case "end":
                                    return r.stop();
                                }
                            }, s);
                        }))();
                    },
                    renewUserCert: function(t, a) {
                        var n = this;
                        return (0, s.default)(r.default.mark(function s() {
                            var o;
                            return r.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.next = 2, n.$appRequest.requestCa("api/mini/updateCert", {
                                        appId: n.$CaParams.appId,
                                        accountId: t,
                                        authCode: a
                                    });

                                  case 2:
                                    (o = r.sent) ? n.setCertState(t) : e.showToast({
                                        title: o.error_message,
                                        icon: "none"
                                    });

                                  case 4:
                                  case "end":
                                    return r.stop();
                                }
                            }, s);
                        }))();
                    },
                    setCertState: function(t) {
                        var a = this;
                        return (0, s.default)(r.default.mark(function n() {
                            var s;
                            return r.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return n.next = 2, a.$appRequest.requestCa("ws/audit/setCertState", {
                                        accountId: t
                                    });

                                  case 2:
                                    (s = n.sent).data && "success" == s.data ? e.showToast({
                                        title: "证书下载成功",
                                        icon: "success"
                                    }) : e.showToast({
                                        title: "证书下载失败，请稍后再试。",
                                        icon: "none"
                                    });

                                  case 4:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    }
                }
            };
            t.default = o;
        }).call(this, a(2).default);
    },
    1754: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1755), r = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = r.a;
    },
    1755: function(e, t, a) {}
}, [ [ 1748, "common/runtime", "common/vendor" ] ] ]);