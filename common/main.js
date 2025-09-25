(global.webpackJsonp = global.webpackJsonp || []).push([ [ "common/main" ], {
    0: function(e, t, o) {
        "use strict";
        (function(e, t, a) {
            var l = o(4), n = l(o(11));
            o(26);
            var r = l(o(25)), i = l(o(27)), d = l(o(34)), s = l(o(60)), u = l(o(61)), c = l(o(108)), p = l(o(109)), f = l(o(62)), g = l(o(110)), b = l(o(63));
            o(111);
            var T = o(112), m = l(o(113));
            function h(e, t) {
                var o = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), o.push.apply(o, a);
                }
                return o;
            }
            function S(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var o = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? h(Object(o), !0).forEach(function(t) {
                        (0, n.default)(e, t, o[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : h(Object(o)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t));
                    });
                }
                return e;
            }
            e.__webpack_require_UNI_MP_PLUGIN__ = o, i.default.mpType = "app", r.default.config.productionTip = !1, 
            r.default.prototype.$CaParams = {
                remoteUrl: f.default.requestUrl,
                serverUrl: f.default.requestUrl,
                appId: "e2x9",
                operatorCard: "",
                operatorPhone: "",
                pin: "12345678",
                openTest: !1,
                pushqrUrl: "https://cert.yunnanca.cn/"
            }, r.default.prototype.$check = s.default, r.default.prototype.$utils = u.default, 
            r.default.prototype.$appRequest = c.default, r.default.prototype.$appStorage = p.default, 
            r.default.prototype.$QQMapWX = g.default, r.default.prototype.$QQMapKey = "K7NBZ-LHJY3-2E73F-OETAK-GXUDO-OHBVO", 
            r.default.prototype.$baseImgSrc = f.default.assertsUrl, r.default.prototype.$baseImgTwoSrc = f.default.assertsTwoUrl, 
            r.default.prototype.$downLoadFile = f.default.requestUrl + "/api/businessCommon/fileDownload?channelCode=zpApplet&fileId=", 
            r.default.prototype.$uploadUrl = f.default.requestUrl + "/api/businessCommon/fileUpload?channelCode=zpApplet", 
            r.default.prototype.$previewUrl = f.default.requestUrl + "/api/businessCommon/filePreview?channelCode=zpApplet&fileId=", 
            r.default.prototype.$downloadUrl = f.default.requestUrl + "/api/businessCommon/fileDownload?channelCode=zpApplet", 
            r.default.prototype.$uimHost = f.default.uimUrl + ":8087/uimfront", r.default.prototype.$outerNeed = b.default, 
            r.default.prototype.$eventBus = new r.default();
            var y = r.default.prototype.onLoad;
            r.default.prototype.onLoad = function(e) {
                var o = getApp();
                o && o.globalData && !o.globalData.codeTableStatus.isLoaded && (console.log("[页面加载] 检测到码表未加载，正在尝试加载"), 
                "function" == typeof t.$getCodeTable && (t.showLoading({
                    title: "加载基础数据...",
                    mask: !0
                }), t.$getCodeTable().finally(function() {
                    t.hideLoading();
                }))), y && y.call(this, e);
            }, setTimeout(function() {
                var e = getApp();
                e && e.globalData && !e.globalData.codeTableStatus.isLoaded && (console.log("[应用启动] 检测到码表未加载，正在加载..."), 
                "function" == typeof t.$getCodeTable && t.$getCodeTable());
            }, 2e3), r.default.use(T.VueJsonp), r.default.use(d.default), a(new r.default(S(S({}, i.default), {}, {
                store: m.default
            }))).$mount();
        }).call(this, o(1).default, o(2).default, o(2).createApp);
    },
    27: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(28);
        for (var l in a) [ "default" ].indexOf(l) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(l);
        o(31);
        var n = o(33), r = Object(n.default)(a.default, void 0, void 0, !1, null, null, null, !1, void 0, void 0);
        r.options.__file = "App.vue", t.default = r.exports;
    },
    28: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(29), l = o.n(a);
        for (var n in a) [ "default" ].indexOf(n) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(n);
        t.default = l.a;
    },
    29: function(e, t, o) {
        "use strict";
        (function(e) {
            var a = o(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0, a(o(30));
            var l = {
                globalData: {
                    isLoginSuccess: !1,
                    acb273: "",
                    fromPage: "",
                    codeTableStatus: {
                        isLoading: !1,
                        isLoaded: !1,
                        lastLoadTime: null,
                        loadingPromise: null
                    }
                },
                created: function() {
                    var t = this;
                    if (this.globalData || (this.globalData = {
                        isLoginSuccess: !1,
                        acb273: "",
                        fromPage: "",
                        codeTableStatus: {
                            isLoading: !1,
                            isLoaded: !1,
                            lastLoadTime: null,
                            loadingPromise: null
                        }
                    }), this.initCodeTableLoader(), this.$appStorage && "function" == typeof this.$appStorage.getAllCodeListToStorageSync2) {
                        console.log("[App] 依赖就绪，开始加载码表");
                        var o = setTimeout(function() {
                            console.warn("[码表] 加载可能已超时，检查状态");
                            var o = t.checkCodeTableStatus();
                            console.table(o), o.isLoaded || o.isLoading || (console.log("[码表] 超时后尝试再次加载"), e.$getCodeTable(!0));
                        }, 1e4);
                        e.$getCodeTable().then(function(e) {
                            clearTimeout(o), console.log("[码表] 初始加载完成:", e.message);
                        }).catch(function(e) {
                            clearTimeout(o), console.error("[码表] 初始加载失败:", e);
                        });
                    } else console.warn("[App] 依赖对象未准备好，将延迟加载码表"), setTimeout(function() {
                        t.$appStorage && "function" == typeof t.$appStorage.getAllCodeListToStorageSync2 ? (t.initCodeTableLoader(), 
                        console.log("[App] 依赖就绪，延迟加载码表"), e.$getCodeTable()) : console.error("[App] 依赖对象仍未准备好，无法加载码表");
                    }, 2e3);
                    e.setStorageSync("wx_showModal", "no"), this.$appRequest.caInvoke(), e.onError(function(e) {
                        console.error("[App全局错误]", e);
                    });
                },
                onShow: function(t) {
                    this.$appStorage.checkCodeTableIntegrity && !this.$appStorage.checkCodeTableIntegrity() && (console.warn("[码表] 检测到码表缓存不完整，将尝试重新加载"), 
                    "function" == typeof e.$getCodeTable && e.$getCodeTable(!0)), e.getStorageSync("codeCacheUsingExpired") && setTimeout(function() {
                        console.log("[码表] 后台静默刷新过期码表"), e.$getCodeTable(!0).catch(function(e) {
                            console.error("[码表] 后台刷新失败", e);
                        });
                    }, 5e3);
                },
                onHide: function() {},
                onError: function(e) {},
                onLaunch: function() {
                    var t = e.getUpdateManager();
                    t.onCheckForUpdate(function(e) {
                        console.log(e.hasUpdate);
                    }), t.onUpdateReady(function(o) {
                        e.showModal({
                            title: "更新提示",
                            content: "新版本已经准备好，是否重启应用？",
                            showCancel: !1,
                            success: function(e) {
                                e.confirm && t.applyUpdate();
                            }
                        });
                    }), t.onUpdateFailed(function(t) {
                        console.log("download error"), e.showModal({
                            title: "提示",
                            content: "新版小程序下载失败\n请自行退出程序，手动卸载本程序，再运行",
                            confirmText: "知道了"
                        });
                    }), this.initCodeTableLoader(), setTimeout(function() {
                        "function" == typeof e.$getCodeTable && e.$getCodeTable();
                    }, 500);
                },
                onPageNotFound: function() {
                    e.navigateTo({
                        url: "pages/404/404"
                    });
                },
                methods: {
                    initCodeTableLoader: function() {
                        var t = this;
                        t.globalData.codeTableStatus.isLoading = !1, t.globalData.codeTableStatus.isLoaded = !1, 
                        t.globalData.codeTableStatus.lastLoadTime = null, t.globalData.codeTableStatus.loadingPromise = null, 
                        e.$getCodeTable = function() {
                            var o = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                            if (t.globalData.codeTableStatus.isLoading && t.globalData.codeTableStatus.loadingPromise) return console.log("[码表加载] 已有请求进行中，复用现有请求"), 
                            t.globalData.codeTableStatus.loadingPromise;
                            var a = e.getStorageSync("codeCacheTimestamp");
                            if (!o && t.globalData.codeTableStatus.isLoaded && a) {
                                var l = new Date().getTime();
                                if (l - a < 432e5) return console.log("[码表加载] 使用已加载的缓存数据"), Promise.resolve({
                                    status: "cached",
                                    message: "使用本地缓存的码表数据"
                                });
                            }
                            t.globalData.codeTableStatus.isLoading = !0, e.removeStorageSync("codeTableLoading");
                            var n = t.$appStorage.getAllCodeListToStorageSync2(t, {
                                timeout: 2e4,
                                retryCount: 3,
                                cacheExpiration: 432e5,
                                forceRefresh: o
                            }).then(function(e) {
                                return console.log("[码表加载成功]", e.message), t.globalData.codeTableStatus.isLoading = !1, 
                                t.globalData.codeTableStatus.isLoaded = !0, t.globalData.codeTableStatus.lastLoadTime = new Date().getTime(), 
                                t.$appStorage.getTypeOfWorkTree(t), t.$appStorage.getTypeOfWorkTreeYJ(t), t.$appStorage.getTypeOfWorkTreeLG(t), 
                                e;
                            }).catch(function(o) {
                                throw console.error("[码表加载失败]", o), t.globalData.codeTableStatus.isLoading = !1, 
                                e.showToast({
                                    title: "基础数据加载失败，部分功能可能受限",
                                    icon: "none",
                                    duration: 3e3
                                }), o;
                            });
                            return t.globalData.codeTableStatus.loadingPromise = n, n;
                        };
                    },
                    checkCodeTableStatus: function() {
                        return {
                            isLoaded: this.globalData.codeTableStatus.isLoaded,
                            isLoading: this.globalData.codeTableStatus.isLoading,
                            lastLoadTime: this.globalData.codeTableStatus.lastLoadTime,
                            hasCacheTimestamp: !!e.getStorageSync("codeCacheTimestamp"),
                            hasCodeCacheMap: !!e.getStorageSync("codeCacheMap"),
                            appStorageExists: !!this.$appStorage
                        };
                    }
                }
            };
            t.default = l;
        }).call(this, o(2).default);
    },
    31: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(32), l = o.n(a);
        for (var n in a) [ "default" ].indexOf(n) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(n);
        t.default = l.a;
    },
    32: function(e, t, o) {}
}, [ [ 0, "common/runtime", "common/vendor" ] ] ]);