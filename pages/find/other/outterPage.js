(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/other/outterPage" ], {
    1034: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(1035));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1035: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1036), r = n(1038);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(c);
        var a = n(33), i = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        i.options.__file = "pages/find/other/outterPage.vue", t.default = i.exports;
    },
    1036: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1037);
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
    1037: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return c;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {});
        var o = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, c = [];
        o._withStripped = !0;
    },
    1038: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1039), r = n.n(o);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(c);
        t.default = r.a;
    },
    1039: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = o(n(11));
            function c(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function a(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        outerUrl: ""
                    };
                },
                onLoad: function(t) {
                    if (t.commInfo) {
                        var n = JSON.parse(decodeURIComponent(t.commInfo));
                        e.getStorageSync("xas-token") && (n.token = e.getStorageSync("xas-token")), n.channelCode = e.getStorageSync("channelCode") ? e.getStorageSync("channelCode") : "", 
                        this.outerUrl = t.url + "?commInfo=" + encodeURIComponent(JSON.stringify(n)), e.setNavigationBarTitle({
                            title: n.comInfo.communicator.aac003 || n.comInfo.communicator.aab004
                        });
                    }
                    if ("chatList" == t.from) {
                        var o = e.getStorageSync("userInfo");
                        o.aab001 ? o.cb27Vo = {
                            user_id: o.user_id
                        } : o.aac001;
                        var r = {
                            from: "chatList",
                            token: e.getStorageSync("xas-token") ? e.getStorageSync("xas-token") : "",
                            channelCode: e.getStorageSync("channelCode") ? e.getStorageSync("channelCode") : "",
                            comInfo: {
                                nowUser: a({}, o)
                            }
                        };
                        this.outerUrl = t.url + "?commInfo=" + encodeURIComponent(JSON.stringify(r)), e.setNavigationBarTitle({
                            title: "聊天列表"
                        });
                    }
                    if (t.liveRoomInfo && t.url) try {
                        var c = JSON.parse(decodeURIComponent(t.liveRoomInfo));
                        if (console.log(c), !c.acz300) throw new Error("缺少直播间ID");
                        var i = e.getStorageSync("userInfo") || {};
                        c.token = e.getStorageSync("xas-token") || "", c.channelCode = e.getStorageSync("channelCode") || "", 
                        c.userId = i.user_id || "", c.userName = i.aac003 || i.aab004 || "", c.timestamp = new Date().getTime();
                        var u = "v=".concat(new Date().getTime()), s = t.url.includes("?") ? "&" : "?";
                        this.outerUrl = "".concat(t.url).concat(s).concat(u, "&liveRoomInfo=").concat(encodeURIComponent(JSON.stringify(c))), 
                        e.setNavigationBarTitle({
                            title: c.acz024 || "直播间"
                        });
                    } catch (t) {
                        console.error("直播加载失败:", t), e.showToast({
                            title: "直播间加载失败，请稍后再试",
                            icon: "none",
                            duration: 2e3
                        }), setTimeout(function() {
                            return e.navigateBack();
                        }, 2e3);
                    } else e.showToast({
                        title: "缺少必要参数",
                        icon: "none"
                    }), setTimeout(function() {
                        return e.navigateBack();
                    }, 1500);
                }
            };
            t.default = i;
        }).call(this, n(2).default);
    }
}, [ [ 1034, "common/runtime", "common/vendor" ] ] ]);