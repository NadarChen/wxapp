(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/flats/flatsPlan/attendanceList" ], {
    3044: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(3045));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    3045: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(3046), i = a(3048);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return i[t];
            });
        }(o);
        a(3050);
        var s = a(33), r = Object(s.default)(i.default, n.render, n.staticRenderFns, !1, null, "a973ab3a", null, !1, n.components, void 0);
        r.options.__file = "pageSkill/flats/flatsPlan/attendanceList.vue", e.default = r.exports;
    },
    3046: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(3047);
        a.d(e, "render", function() {
            return n.render;
        }), a.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(e, "components", function() {
            return n.components;
        });
    },
    3047: function(t, e, a) {
        "use strict";
        var n;
        a.r(e), a.d(e, "render", function() {
            return i;
        }), a.d(e, "staticRenderFns", function() {
            return s;
        }), a.d(e, "recyclableRender", function() {
            return o;
        }), a.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uTabs: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-tabs/u-tabs") ]).then(a.bind(null, 3404));
                },
                uAlertTips: function() {
                    return a.e("uview-ui/components/u-alert-tips/u-alert-tips").then(a.bind(null, 3800));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, 0 === t.activeIndex && t.list.length), a = t.list.length;
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e,
                    g1: a
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    3048: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(3049), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = i.a;
    },
    3049: function(t, e, a) {
        "use strict";
        (function(t) {
            var n = a(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = n(a(18)), o = n(a(11)), s = a(1110);
            function r(t, e) {
                var a = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function c(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var a = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? r(Object(a), !0).forEach(function(e) {
                        (0, o.default)(t, e, a[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a)) : r(Object(a)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(a, e));
                    });
                }
                return t;
            }
            var l = {
                data: function() {
                    return {
                        height: null,
                        width: null,
                        trigger: !1,
                        kaoqing: s.examPlan.kaoqing,
                        activeIndex: 0,
                        total: 0,
                        tabs: [ {
                            name: "未考勤"
                        }, {
                            name: "已考勤"
                        } ],
                        examList: [],
                        isEndPage: !1,
                        params: {
                            bdz001: "",
                            bdz040: "",
                            bdz042: "",
                            bdz053: "",
                            bdz099: "",
                            pageIndex: 1,
                            pageSize: 20
                        },
                        list: [],
                        operateItem: {},
                        allowRadius: 2e3,
                        targetPoint: {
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
                        isRefreshing: !1,
                        intervalRefreshLoc: null,
                        closeTip: "根据监管要求，已于2025年6月3日18点下线“考勤协助”功能。"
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
                        return this.isRefreshing ? "刷新中" : "刷新";
                    }
                },
                onLoad: function(e) {
                    if (e.obj) {
                        var a = JSON.parse(decodeURIComponent(e.obj));
                        this.params.bdz001 = a.bdz001, this.params.bdz040 = a.bdz040, this.params.bdz042 = a.bdz042, 
                        this.params.bdz053 = a.bdz053, this.params.bdz099 = a.bdz099, this.examList = [ {
                            label: a.examType
                        } ];
                    }
                    var n = this.params.bdz042 ? this.params.bdz042 : "--";
                    if (-1 !== n.indexOf("dir1") && -1 !== n.indexOf("dir2")) {
                        var i = JSON.parse(n);
                        this.setTargetPoint(i.lating.lat, i.lating.lng);
                    } else t.showToast({
                        title: "获取考场位置信息失败！",
                        icon: "none"
                    }), this.setTargetPoint(0, 0);
                    var o = t.getSystemInfoSync(), s = o.windowHeight, r = o.windowWidth;
                    this.height = s - 230, this.width = 1 * r, this.params.pageIndex = 1, e.obj && (this.list = []), 
                    this.intData1();
                },
                onUnload: function() {
                    this.intervalRefreshLoc && (clearInterval(this.intervalRefreshLoc), this.intervalRefreshLoc = null);
                },
                methods: {
                    intData1: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: s.reqPrefix + "/sa/skillPlan/unSginExaminee",
                            data: c({}, this.params),
                            loadStyle: !0
                        }).then(function(e) {
                            if (0 == e.appcode) {
                                var a = e.data.data || [];
                                t.list = [].concat((0, i.default)(t.list), (0, i.default)(a)), t.isEndPage = e.data.data < t.params.pageSize, 
                                t.params.page += 1, t.total = e.data.total;
                            }
                        });
                    },
                    intData2: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: s.reqPrefix + "/sa/skillPlan/sginExaminee",
                            data: c({}, this.params),
                            loadStyle: !0
                        }).then(function(e) {
                            if (0 == e.appcode) {
                                var a = e.data.data || [];
                                t.list = [].concat((0, i.default)(t.list), (0, i.default)(a)), t.isEndPage = e.data.data < t.params.pageSize, 
                                t.params.page += 1, t.total = e.data.total;
                            }
                        });
                    },
                    onPullRefresh: function() {
                        this.trigger = !0;
                        var t = this;
                        this.params.pageIndex = 1, this.list = [], 0 == this.activeIndex ? this.intData1() : this.intData2(), 
                        setTimeout(function() {
                            t.trigger = !1;
                        }, 500);
                    },
                    scrolltolower: function() {
                        this.isEndPage ? t.showToast({
                            title: "没有更多了！",
                            icon: "none"
                        }) : (this.params.pageIndex++, 0 == this.activeIndex ? this.intData1() : this.intData2());
                    },
                    tabChange: function(t) {
                        this.activeIndex = t, this.params.pageIndex = 1, this.list = [], 0 == this.activeIndex ? this.intData1() : this.intData2();
                    },
                    getDayTime: function() {
                        var t = new Date(), e = t.getFullYear().toString(), a = (t.getMonth() + 1).toString().padStart(2, "0"), n = t.getDate().toString().padStart(2, "0"), i = t.getHours().toString().padStart(2, "0"), o = t.getMinutes().toString().padStart(2, "0"), s = t.getSeconds().toString().padStart(2, "0");
                        return "".concat(e, "-").concat(a, "-").concat(n, " ").concat(i, ":").concat(o, ":").concat(s);
                    },
                    getAddress: function(t) {
                        var e = t || "--";
                        if (-1 !== e.indexOf("dir1") && -1 !== e.indexOf("dir2")) {
                            var a = JSON.parse(e);
                            e = "".concat(a.dir1, " ").concat(a.dir2, " ").concat(a.dir3);
                        }
                        return e;
                    },
                    uploadData: function(e) {
                        var a = this;
                        t.showLoading({
                            title: "数据同步中！",
                            mask: !0
                        });
                        var n = {
                            bdz099: this.params.bdz099,
                            bdz063: this.operateItem.bdc001,
                            bdz064: "6",
                            bdz065: "1",
                            bdz066: this.getDayTime(),
                            bdz067: this.getAddress(this.params.bdz042),
                            bdz070: this.operateItem.aac043,
                            bdz071: this.operateItem.aac044,
                            bdz075: this.params.bdz040,
                            bdz076: this.params.bdz001,
                            bdz077: this.params.bdz053,
                            bdz078: 1,
                            bdz069: this.operateItem.aac003,
                            bdz074: this.operateItem.aac004,
                            bdz072: this.operateItem.aae005,
                            dz97ValidReqVOList: [ {
                                bdz004: e
                            } ]
                        };
                        this.$appRequest.post({
                            url: s.reqPrefix + "/sa/skillPlan/signIn",
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            t.hideLoading(), 0 == e.appcode ? (t.showToast({
                                title: "协助签到成功",
                                icon: "none"
                            }), a.params.pageIndex = 1, a.list = [], 0 == a.activeIndex ? a.intData1() : a.intData2()) : t.showToast({
                                title: "协助签到失败，请尝试重新操作！",
                                icon: "none"
                            });
                        }).catch(function(e) {
                            console.log(e), t.showToast({
                                title: "协助签到失败，请尝试重新操作！",
                                icon: "none"
                            }), t.hideLoading();
                        });
                    },
                    chroseImage: function() {
                        var e = this;
                        t.chooseImage({
                            count: 1,
                            sourceType: [ "camera" ],
                            sizeType: [ "compressed" ],
                            success: function(a) {
                                t.showLoading({
                                    title: "照片上传中...",
                                    mask: !0
                                }), t.uploadFile({
                                    url: s.uploadFileUrl,
                                    filePath: a.tempFilePaths[0],
                                    name: "file",
                                    formData: {
                                        maxSize: 300
                                    },
                                    header: {
                                        "content-type": "application/json",
                                        "Authorization-Token": t.getStorageSync("xas-token"),
                                        "TERMINAL-JTOKEN": t.getStorageSync("xas-token")
                                    },
                                    success: function(a) {
                                        var n = JSON.parse(a.data);
                                        "0" === n.appcode ? e.uploadData(n.data.fileId) : t.showToast({
                                            title: n.msg,
                                            icon: "none"
                                        });
                                    },
                                    fail: function(e) {
                                        console.log("照片上传出错！", e), t.showToast({
                                            title: "照片上传出错！",
                                            icon: "none"
                                        });
                                    },
                                    complete: function() {
                                        t.hideLoading();
                                    }
                                });
                            },
                            fail: function(e) {
                                console.error("调用相机失败：", e), t.showToast({
                                    title: "调用相机失败！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    setLatLng: function(t, e) {
                        this.location.lat = t, this.location.lng = e;
                    },
                    setLocationAddress: function(t) {
                        this.location.address = t;
                    },
                    getCurrentLocation: function(e) {
                        var a = this;
                        this.isRefreshing ? t.showToast({
                            title: "正在获取位置信息",
                            icon: "none"
                        }) : (this.isRefreshing = !0, console.log("获取地址"), t.getLocation({
                            type: "gcj02",
                            isHighAccuracy: !0,
                            success: function(n) {
                                console.log("当前位置", n), n ? (a.location.lat = n.latitude, a.location.lng = n.longitude, 
                                a.setLatLng(n.latitude, n.longitude), a.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: a.location.lat,
                                        longitude: a.location.lng
                                    },
                                    success: function(t) {
                                        t && t.result && t.result.address ? a.setLocationAddress(t.result.address) : a.setLocationAddress(""), 
                                        a.isRefreshing = !1;
                                    },
                                    fail: function(t) {
                                        a.setLocationAddress("");
                                    }
                                }), e && t.showToast("位置刷新成功！")) : (a.setLatLng(0, 0), a.setLocationAddress(""), 
                                t.showToast({
                                    title: "未获取到位置信息！",
                                    icon: "none"
                                }), a.isRefreshing = !1);
                            },
                            fail: function(e) {
                                a.setLatLng(0, 0), a.setLocationAddress(""), console.log("获取用户位置异常"), console.log(e), 
                                t.hideLoading(), "getLocation:fail auth deny" == e.errMsg ? t.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                }) : e.errMsg ? t.showToast({
                                    title: e.errMsg,
                                    icon: "none"
                                }) : t.showToast({
                                    title: "未获取到位置信息！",
                                    icon: "none"
                                }), a.isRefreshing = !1;
                            }
                        }));
                    },
                    calculateDistance: function(t, e, a, n) {
                        var i = t * Math.PI / 180, o = a * Math.PI / 180, s = i - o, r = e * Math.PI / 180 - n * Math.PI / 180, c = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(s / 2), 2) + Math.cos(i) * Math.cos(o) * Math.pow(Math.sin(r / 2), 2)));
                        return c *= 6378.137, c = (c = Math.round(1e4 * c) / 10).toFixed(2);
                    },
                    setTargetPoint: function(t, e) {
                        "string" == typeof t && (t = Number(t)), "string" == typeof e && (e = Number(e)), 
                        this.targetPoint.lat = t, this.targetPoint.lng = e;
                    },
                    toAssignClockIn: function(e) {
                        Math.abs(this.location.lat) > 0 && Math.abs(this.location.lng) > 0 ? this.distanceValue > this.allowRadius ? t.showToast({
                            title: this.liTip.warning,
                            icon: "none"
                        }) : (this.operateItem = JSON.parse(JSON.stringify(e)), this.chroseImage()) : t.showToast({
                            title: "定位失败，请确认已打开位置权限，再尝试点击 刷新。",
                            icon: "none"
                        });
                    }
                }
            };
            e.default = l;
        }).call(this, a(2).default);
    },
    3050: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(3051), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = i.a;
    },
    3051: function(t, e, a) {}
}, [ [ 3044, "common/runtime", "common/vendor" ] ] ]);