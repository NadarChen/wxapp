(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/monitor/Live/index" ], {
    3124: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(3125));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    3125: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3126), r = n(3128);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(i);
        n(3130);
        var a = n(33), l = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, "8e2223c2", null, !1, o.components, void 0);
        l.options.__file = "pageSkill/monitor/Live/index.vue", t.default = l.exports;
    },
    3126: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3127);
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
    3127: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {});
        var o = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, i = [];
        o._withStripped = !0;
    },
    3128: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3129), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    3129: function(e, t, n) {
        "use strict";
        (function(e, o) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = r(n(11)), a = n(1110);
            function l(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? l(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        qrcodeReady: !1,
                        tipText: "",
                        liveUrls: [],
                        planName: "",
                        examName: "",
                        roomName: "",
                        time1: "",
                        time2: "",
                        phone: "",
                        monitorId: "",
                        deviceName: "",
                        monitorName: "",
                        replayId: "",
                        replayStartTime: "",
                        replayEndTime: ""
                    };
                },
                onLoad: function(t) {
                    if (t.qrContent) {
                        var n = decodeURIComponent(t.qrContent);
                        n.indexOf("jnrcpj-monitor-live") > 0 ? this.handleScanQrCode(n) : (this.tipText = "二维码格式错误", 
                        e.showToast({
                            title: "二维码格式错误",
                            icon: "error"
                        }));
                    } else this.tipText = "二维码格式错误", e.showToast({
                        title: "二维码格式错误",
                        icon: "error"
                    });
                },
                methods: {
                    extractLink: function(e) {
                        var t = e.match(/^\$\$\$jnrcpj-monitor-live:<([^>]+)>$/);
                        return t ? t[1] : null;
                    },
                    handleScanQrCode: function(t) {
                        var n = this, o = this.extractLink(t), r = {};
                        if (o) {
                            try {
                                r = JSON.parse(o);
                            } catch (t) {
                                return e.showToast("二维码参数解析错误");
                            }
                            this.$appRequest.post({
                                url: a.reqPrefix + "/uc/auth/wxappAuthentication",
                                data: {
                                    token: e.getStorageSync("xas-token"),
                                    userTypeCode: "1656897581466632194"
                                },
                                loadStyle: !0,
                                headToken: !0
                            }).then(function(t) {
                                t.data ? (console.log(r), e.setStorageSync("xas-token", t.data.accessToken), e.setStorageSync("roleName", "考生"), 
                                n.$appRequest.post({
                                    url: a.reqPrefix + "/sa/device/getAccessKey",
                                    data: {
                                        token: e.getStorageSync("xas-token"),
                                        key: r.hrKey
                                    },
                                    headToken: !0,
                                    loadStyle: !0
                                }).then(function(t) {
                                    var o;
                                    if (null !== (o = t.data) && void 0 !== o && o.accessKey) {
                                        var i = t.data.accessKey;
                                        n.handleFetchLiveInfo(r, i);
                                    } else n.tipText = "没有操作权限", e.showToast({
                                        title: "没有操作权限",
                                        icon: "error"
                                    });
                                }).catch(function(t) {
                                    n.tipText = "权限校验失败,网络错误", e.showToast({
                                        title: t.message || "权限校验失败,网络错误",
                                        icon: "error"
                                    });
                                })) : (n.tipText = "登录失败 " + t.msg, e.showToast({
                                    title: "登录失败 " + t.msg,
                                    icon: "error"
                                }));
                            }).catch(function() {
                                n.tipText = "登录失败,网络错误", e.showToast({
                                    title: "登录失败,网络错误",
                                    icon: "error"
                                });
                            });
                        } else this.tipText = "二维码格式错误", e.showToast({
                            title: "二维码格式错误！",
                            icon: "error"
                        });
                    },
                    handleFetchLiveInfo: function(t, n) {
                        var o, r, i, l, c = this;
                        this.qrcodeReady = !0, console.log(t), null != t && t.planBaseInfo ? (this.planName = (null == t || null === (o = t.planBaseInfo) || void 0 === o ? void 0 : o.planName) || "", 
                        this.examName = (null == t ? void 0 : t.bdz041) || "", this.roomName = (null == t ? void 0 : t.bdz040) || "", 
                        this.time1 = (null == t || null === (r = t.planBaseInfo) || void 0 === r ? void 0 : r.time1) || "", 
                        this.time2 = (null == t || null === (i = t.planBaseInfo) || void 0 === i ? void 0 : i.time2) || "", 
                        this.phone = (null == t || null === (l = t.planBaseInfo) || void 0 === l ? void 0 : l.phone) || "", 
                        this.$appRequest.post({
                            url: a.reqPrefix + "/sa/camera/queryUrlAddressStr",
                            data: {
                                examRespsStr: JSON.stringify([ s(s({}, t), {}, {
                                    accessKey: n
                                }) ])
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            var n, o, r;
                            null !== (n = t.data) && void 0 !== n && null !== (o = n.urlList) && void 0 !== o && o.length ? (c.liveUrls = null === (r = t.data) || void 0 === r ? void 0 : r.urlList, 
                            c.liveUrls.forEach(function(t) {
                                t.videoUrl || e.showToast({
                                    title: "摄像头离线，请检查设备",
                                    icon: "error"
                                });
                            }), console.log("liveUrls", c.liveUrls)) : e.showToast("监控信息为空");
                        }).catch(function(t) {
                            console.error(t), e.showToast({
                                title: t.message || "监控信息请求失败！",
                                icon: "error"
                            });
                        })) : t.monitorId ? (this.monitorId = t.monitorId, this.deviceName = t.bdz014, this.monitorName = t.bdz009, 
                        this.$appRequest.post({
                            url: a.reqPrefix + "/sa/camera/getUelAddressJson",
                            data: {
                                id: t.monitorId,
                                accessKey: n
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            var n, o, r;
                            null !== (n = t.data) && void 0 !== n && null !== (o = n.urlList) && void 0 !== o && o.length ? c.liveUrls = null === (r = t.data) || void 0 === r ? void 0 : r.urlList : e.showToast("监控信息为空");
                        }).catch(function(t) {
                            console.error(t), e.showToast({
                                title: t.message || "监控信息请求失败！",
                                icon: "error"
                            });
                        })) : t.replayId && (this.replayId = t.replayId, this.replayStartTime = t.replayStartTime, 
                        this.replayEndTime = t.replayEndTime, this.$appRequest.post({
                            url: a.reqPrefix + "/sa/cloudStorageFile/getConnections",
                            data: {
                                bdz001: t.replayId,
                                accessKey: n
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            var n;
                            null !== (n = t.data) && void 0 !== n && n.backUrl ? c.liveUrls = [ {
                                videoUrl: t.data.backUrl
                            } ] : e.showToast("回放信息为空");
                        }).catch(function(t) {
                            console.error(t), e.showToast({
                                title: t.message || "回放信息请求失败！",
                                icon: "error"
                            });
                        }));
                    },
                    onPlayerError: function(e) {
                        o.showModal({
                            title: "播放错误:" + e.detail.errMsg
                        }), console.error("live-player error:", e.detail.errMsg);
                    },
                    onStatusChange: function(e) {
                        console.log(e);
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default, n(1).default);
    },
    3130: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3131), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    3131: function(e, t, n) {}
}, [ [ 3124, "common/runtime", "common/vendor" ] ] ]);