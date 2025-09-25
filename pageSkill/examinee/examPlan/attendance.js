(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/examinee/examPlan/attendance" ], {
    2932: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var i = n(4);
            n(26), i(n(25));
            var a = i(n(2933));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2933: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2934), a = n(2936);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        n(2938);
        var r = n(33), s = Object(r.default)(a.default, i.render, i.staticRenderFns, !1, null, "c8ce6400", null, !1, i.components, void 0);
        s.options.__file = "pageSkill/examinee/examPlan/attendance.vue", e.default = s.exports;
    },
    2934: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2935);
        n.d(e, "render", function() {
            return i.render;
        }), n.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(e, "components", function() {
            return i.components;
        });
    },
    2935: function(t, e, n) {
        "use strict";
        var i;
        n.r(e), n.d(e, "render", function() {
            return a;
        }), n.d(e, "staticRenderFns", function() {
            return r;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                uAlertTips: function() {
                    return n.e("uview-ui/components/u-alert-tips/u-alert-tips").then(n.bind(null, 3800));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var t = this, e = (t.$createElement, t._self._c, t.targetPoint && t.targetPoint.address && t.targetPoint.address.length), n = Math.abs(t.targetPoint.lat) > 0 && Math.abs(t.targetPoint.lng) > 0, i = t.isSuccess ? null : t.location.address && t.location.address.length, a = t.isSuccess ? null : Math.abs(t.location.lat) > 0 && Math.abs(t.location.lng) > 0;
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e,
                    g1: n,
                    g2: i,
                    g3: a
                }
            });
        }, o = !1, r = [];
        a._withStripped = !0;
    },
    2936: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2937), a = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(o);
        e.default = a.a;
    },
    2937: function(t, e, n) {
        "use strict";
        (function(t) {
            var i = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var a = i(n(11)), o = n(1110);
            function r(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    e && (i = i.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, i);
                }
                return n;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? r(Object(n), !0).forEach(function(e) {
                        (0, a.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var c = {
                data: function() {
                    return {
                        plan1: o.examPlan.plan1,
                        plan2: o.examPlan.plan2,
                        plan3: o.examPlan.plan3,
                        avatar: o.examPlan.avatar,
                        attend: o.examPlan.attend,
                        currentTime: this.getCurrentTime(),
                        isSuccess: !1,
                        item: null,
                        roleObject: {},
                        allowRadius: 2e3,
                        targetPoint: {
                            address: "",
                            lat: 0,
                            lng: 0
                        },
                        location: {
                            address: "",
                            lat: 0,
                            lng: 0
                        },
                        liTip: {
                            success: "您已在可考勤范围内",
                            warning: "您未在可考勤范围内",
                            error: "定位失败，请确认是否已打开位置权限"
                        },
                        intervalRefreshLoc: null,
                        isRefreshing: !1,
                        intervalTime: null,
                        roleObj: t.getStorageSync("roleObj"),
                        userInfo: t.getStorageSync("userInfo"),
                        roleName: t.getStorageSync("roleObject").name,
                        userName: ""
                    };
                },
                computed: {
                    distanceValue: function() {
                        return this.calculateDistance(this.targetPoint.lat, this.targetPoint.lng, this.location.lat, this.location.lng);
                    },
                    tipType: function() {
                        return Math.abs(this.location.lat) > 0 && Math.abs(this.location.lng) > 0 ? this.distanceValue < this.allowRadius ? "success" : "warning" : "error";
                    },
                    tip: function() {
                        return "warning" === this.tipType ? "".concat(this.liTip.warning, "(距考勤点：").concat(this.distanceValue, "米)") : "success" === this.tipType ? this.liTip.success : this.liTip.error;
                    },
                    refreshText: function() {
                        return this.isRefreshing ? "刷新中" : "刷新定位";
                    }
                },
                onLoad: function(e) {
                    var n = this, i = t.getSystemInfoSync();
                    if (i.windowHeight, i.windowWidth, this.roleObject = t.getStorageSync("roleObject"), 
                    this.userName = this.roleObj.userName, e && e.item && (this.item = JSON.parse(decodeURIComponent(e.item))), 
                    this.item && this.item.bdz042 && -1 !== this.item.bdz042.indexOf("dir1") && -1 !== this.item.bdz042.indexOf("dir2")) {
                        var a = JSON.parse(this.item.bdz042);
                        this.setTargetPoint(a.lating.lat, a.lating.lng), this.targetPoint.address = a.lating.dir1;
                    } else t.showToast({
                        title: "获取考场位置信息失败！",
                        icon: "none"
                    }), this.item ? this.setTargetPoint(0, 0) : (this.setTargetPoint(25.01273529143793, 102.7411470323842), 
                    this.setTargetPoint(24.87966, 102.83322), this.targetPoint.address = "交通警察2");
                    this.qqMap = new this.$QQMapWX({
                        key: "WR3BZ-VXILZ-FOWXJ-7GUZE-T7ETV-WDFS4"
                    }), this.getCurrentLocation(), this.intervalRefreshLoc = setInterval(function() {
                        n.item && n.getCurrentLocation();
                    }, 18e4), this.updateTime();
                },
                onUnload: function() {
                    this.intervalRefreshLoc && (clearInterval(this.intervalRefreshLoc), this.intervalRefreshLoc = null), 
                    this.intervalTime && (clearInterval(this.intervalTime), this.intervalTime = null);
                },
                methods: {
                    calculateDistance: function(t, e, n, i) {
                        var a = t * Math.PI / 180, o = n * Math.PI / 180, r = a - o, s = e * Math.PI / 180 - i * Math.PI / 180, c = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(r / 2), 2) + Math.cos(a) * Math.cos(o) * Math.pow(Math.sin(s / 2), 2)));
                        return c *= 6378.137, c = (c = Math.round(1e4 * c) / 10).toFixed(2);
                    },
                    setLatLng: function(t, e) {
                        this.location.lat = t, this.location.lng = e;
                    },
                    setTargetPoint: function(t, e) {
                        "string" == typeof t && (t = Number(t)), "string" == typeof e && (e = Number(e)), 
                        this.targetPoint.lat = t, this.targetPoint.lng = e;
                    },
                    setLocationAddress: function(t) {
                        this.location.address = t;
                    },
                    getCurrentLocation: function(e) {
                        var n = this;
                        this.isRefreshing ? t.showToast({
                            title: "正在获取位置信息",
                            icon: "none"
                        }) : (this.isRefreshing = !0, console.log("获取地址"), t.getLocation({
                            type: "gcj02",
                            isHighAccuracy: !0,
                            success: function(i) {
                                console.log("当前位置", i), i ? (n.location.lat = i.latitude, n.location.lng = i.longitude, 
                                n.setLatLng(i.latitude, i.longitude), n.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: n.location.lat,
                                        longitude: n.location.lng
                                    },
                                    success: function(t) {
                                        t && t.result && t.result.address ? n.setLocationAddress(t.result.address) : n.setLocationAddress(""), 
                                        n.isRefreshing = !1;
                                    },
                                    fail: function(t) {
                                        n.setLocationAddress("");
                                    }
                                }), e && t.showToast("位置刷新成功！")) : (n.setLatLng(0, 0), n.setLocationAddress(""), 
                                t.showToast({
                                    title: "未获取到位置信息！",
                                    icon: "none"
                                }), n.isRefreshing = !1);
                            },
                            fail: function(e) {
                                n.setLatLng(0, 0), n.setLocationAddress(""), console.log("获取用户位置异常"), console.log(e), 
                                t.hideLoading(), "getLocation:fail auth deny" == e.errMsg ? t.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                }) : e.errMsg ? t.showToast({
                                    title: e.errMsg,
                                    icon: "none"
                                }) : t.showToast({
                                    title: "未获取到位置信息！",
                                    icon: "none"
                                }), n.isRefreshing = !1;
                            }
                        }));
                    },
                    exeSignIn: function() {
                        var e = this;
                        if (this.roleObj.aac044) if (Math.abs(this.location.lat) > 0 && Math.abs(this.location.lng) > 0) if (this.distanceValue > this.allowRadius) t.showToast({
                            title: this.liTip.warning,
                            icon: "none"
                        }); else {
                            var n = {
                                aac003: this.roleObj.userName,
                                aac002: this.roleObj.aac044.toUpperCase()
                            };
                            this.item || (n = {
                                aac003: "李金文",
                                aac002: "532624198809100950"
                            }), this.$utils.checkFace(this, n).then(function(t) {
                                if (t) {
                                    if (!e.item) return void e.$utils.showToast("人脸识别成功");
                                    var n;
                                    n = {
                                        bdz099: e.item.bdz001,
                                        bdz063: e.roleObj.userCode,
                                        bdz064: e.roleObject.id,
                                        bdz065: "1",
                                        bdz066: e.getDayTime(),
                                        bdz067: e.location.address || e.targetPoint.address,
                                        bdz070: e.roleObj.aac043,
                                        bdz071: e.roleObj.aac044.toUpperCase(),
                                        bdz075: e.item.dz78RespVO.bdz040,
                                        bdz076: e.item.dz78RespVO.bdz001,
                                        bdz077: e.item.dz78RespVO.bdz053,
                                        bdz078: 0,
                                        bdz069: e.roleObj.userName,
                                        bdz074: e.userInfo.aac004,
                                        bdz072: e.roleObj.tel
                                    }, e.$appRequest.post({
                                        url: o.reqPrefix + "/sa/skillPlan/signIn",
                                        data: s({}, n),
                                        loadStyle: !0
                                    }).then(function(t) {
                                        0 == t.appcode && (e.$utils.showToast("签到成功"), e.isSuccess = !0);
                                    });
                                }
                            });
                        } else t.showToast({
                            title: "定位失败，请确认已打开位置权限，再尝试点击 刷新。",
                            icon: "none"
                        }); else this.$utils.showToast("未获取到身份证号码！");
                    },
                    goBack: function() {
                        t.navigateBack({
                            delta: 1
                        });
                    },
                    getCurrentTime: function() {
                        var t = new Date(), e = t.getHours().toString().padStart(2, "0"), n = t.getMinutes().toString().padStart(2, "0"), i = t.getSeconds().toString().padStart(2, "0");
                        return "".concat(e, ":").concat(n, ":").concat(i);
                    },
                    getDayTime: function() {
                        var t = new Date(), e = t.getFullYear().toString(), n = (t.getMonth() + 1).toString().padStart(2, "0"), i = t.getDate().toString().padStart(2, "0"), a = t.getHours().toString().padStart(2, "0"), o = t.getMinutes().toString().padStart(2, "0"), r = t.getSeconds().toString().padStart(2, "0");
                        return "".concat(e, "-").concat(n, "-").concat(i, " ").concat(a, ":").concat(o, ":").concat(r);
                    },
                    updateTime: function() {
                        var t = this;
                        this.currentTime = this.getCurrentTime(), this.intervalTime = setInterval(function() {
                            t.currentTime = t.getCurrentTime();
                        }, 1e3);
                    }
                }
            };
            e.default = c;
        }).call(this, n(2).default);
    },
    2938: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2939), a = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(o);
        e.default = a.a;
    },
    2939: function(t, e, n) {}
}, [ [ 2932, "common/runtime", "common/vendor" ] ] ]);