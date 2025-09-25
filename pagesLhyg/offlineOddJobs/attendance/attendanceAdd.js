(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/offlineOddJobs/attendance/attendanceAdd" ], {
    2652: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(2653));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2653: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(2654), i = a(2656);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return i[t];
            });
        }(o);
        a(2658);
        var s = a(33), u = Object(s.default)(i.default, n.render, n.staticRenderFns, !1, null, "425bdac0", null, !1, n.components, void 0);
        u.options.__file = "pagesLhyg/offlineOddJobs/attendance/attendanceAdd.vue", e.default = u.exports;
    },
    2654: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(2655);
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
    2655: function(t, e, a) {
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
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uPopup: function() {
                    return a.e("uview-ui/components/u-popup/u-popup").then(a.bind(null, 3173));
                },
                uModal: function() {
                    return a.e("uview-ui/components/u-modal/u-modal").then(a.bind(null, 3159));
                },
                uInput: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-input/u-input") ]).then(a.bind(null, 3210));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__map(t.attendanceList, function(e, a) {
                return {
                    $orig: t.__get_orig(e),
                    g0: e.adz224 ? t.$utils.getLableByValue("ADZ226", e.adz226) : null,
                    g1: e.adz224 || "1" != e.adz222 || "3" != e.adz226 ? null : t.$utils.getLableByValue("ADZ226", e.adz226),
                    g2: e.adz224 || "2" != e.adz222 || "3" != e.adz226 ? null : t.$utils.getLableByValue("ADZ226", e.adz226)
                };
            }));
            t._isMounted || (t.e0 = function(e) {
                t.popShow = !1;
            }, t.e1 = function(e) {
                t.popShow = !1;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    l0: e
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2656: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(2657), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = i.a;
    },
    2657: function(t, e, a) {
        "use strict";
        (function(t) {
            var n = a(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = n(a(11));
            function o(t, e) {
                var a = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var a = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? o(Object(a), !0).forEach(function(e) {
                        (0, i.default)(t, e, a[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a)) : o(Object(a)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(a, e));
                    });
                }
                return t;
            }
            var u = {
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc + "/lhygStatic/images/offlineOddJobs/",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        userInfo: {},
                        statistics: {
                            chu: 0,
                            chi: 0,
                            que: 0
                        },
                        unitInfo: {
                            adz246: "",
                            aae006: "",
                            adz227: "",
                            adz228: "",
                            adz247: "",
                            adz248: "",
                            adz249: ""
                        },
                        adz222: "1",
                        adz223: "",
                        adz224: "",
                        adz225: "",
                        adz226: "",
                        adz227: "",
                        adz228: "",
                        aae013: "",
                        week: "",
                        chidao: !1,
                        tiqian: !1,
                        flag: !1,
                        agreeShow: !1,
                        popShow: !1,
                        attendanceList: [],
                        isSB: !1,
                        isXB: !1,
                        myLatitude: "",
                        myLongitude: "",
                        mapScale: 18,
                        circles: [ {
                            latitude: "",
                            longitude: "",
                            color: "#d9e2fa",
                            fillColor: "#d9e2fa",
                            radius: 100,
                            strokeWidth: 2
                        } ],
                        markers: [ {
                            id: 1,
                            latitude: "",
                            longitude: "",
                            width: 25,
                            height: 25,
                            iconPath: this.$baseImgSrc + "/lhygStatic/images/offlineOddJobs/attendance_daka.png",
                            callout: {
                                content: "",
                                color: "#0453F5",
                                fontSize: 14,
                                borderColor: "#FFFFFF",
                                bgColor: "#FFFFFF",
                                padding: 5,
                                borderRadius: 12,
                                display: "ALWAYS",
                                textAlign: "center"
                            }
                        } ]
                    };
                },
                watch: {
                    adz224: {
                        handler: function(t, e) {
                            var a = this.time_to_sec("12:00:00");
                            this.time_to_sec(this.adz224) > a && (this.adz222 = "2");
                        },
                        deep: !0
                    }
                },
                onLoad: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: this.$QQMapKey
                    }), this.initLocation(), this.userInfo = t.getStorageSync("userInfo"), this.nowDate(), 
                    this.attendanceToday(), this.queryAttendanceStatistics();
                },
                methods: {
                    nowDate: function() {
                        var t = this;
                        this.adz224 = this.$utils.getDate(new Date(), "hour"), this.getDateInfo(), setInterval(function() {
                            t.adz224 = t.$utils.getDate(new Date(), "hour"), t.getDateInfo();
                        }, 1e3);
                    },
                    getDateInfo: function() {
                        this.adz223 = this.$utils.getDate(new Date(), "day");
                        this.week = [ "星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日" ][new Date().getDay() - 1];
                    },
                    time_to_sec: function(t) {
                        if (null !== t) {
                            var e = t.split(":")[0], a = t.split(":")[1], n = t.split(":")[2];
                            return Number(3600 * e) + Number(60 * a) + Number(n);
                        }
                    },
                    initLocation: function() {
                        var e = this;
                        this.myLatitude = 0, this.myLongitude = 0, t.getLocation({
                            type: "gcj02",
                            isHighAccuracy: !0,
                            success: function(t) {
                                e.myLatitude = t.latitude, e.myLongitude = t.longitude, e.markers[0].latitude = t.latitude, 
                                e.markers[0].longitude = t.longitude, e.circles[0].latitude = t.latitude, e.circles[0].longitude = t.longitude, 
                                e.fnReverseGeocoder(), e.queryUnitInfo();
                            },
                            fail: function(e) {
                                "getLocation:fail auth deny" == e.errMsg && t.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    fnReverseGeocoder: function() {
                        var t = this;
                        this.qqMap.reverseGeocoder({
                            location: {
                                latitude: this.myLatitude,
                                longitude: this.myLongitude
                            },
                            success: function(e) {
                                t.adz225 = e.result.address;
                            }
                        });
                    },
                    queryAttendanceStatistics: function() {
                        var t = this, e = {
                            method: "queryAttendanceStatistics",
                            aac001: this.userInfo.aac001,
                            adz223: this.$utils.getDate(new Date(), "yearMonth")
                        };
                        this.$appRequest.post({
                            data: s({}, e)
                        }).then(function(e) {
                            e.data ? e.data.forEach(function(e, a) {
                                "1" == e.ADZ226 ? t.statistics.chu = e.COUNT : "45" == e.ADZ226 ? t.statistics.chi = e.COUNT : "3" == e.ADZ226 && (t.statistics.que = e.COUNT);
                            }) : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    queryUnitInfo: function() {
                        var t = this, e = {
                            method: "queryLocationRecent",
                            aac001: this.userInfo.aac001,
                            adz227: this.myLongitude,
                            adz228: this.myLatitude
                        };
                        this.$appRequest.post({
                            data: s({}, e)
                        }).then(function(e) {
                            if (e.data) {
                                var a = e.data;
                                a.adz248 = a.adz248Str.substr(-8), a.adz249 = a.adz249Str.substr(-8), t.unitInfo = a, 
                                t.distance();
                            } else -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    distance: function() {
                        var t = this.myLatitude, e = this.myLongitude, a = this.unitInfo.adz228, n = this.unitInfo.adz227, i = t * Math.PI / 180, o = a * Math.PI / 180, s = i - o, u = e * Math.PI / 180 - n * Math.PI / 180, r = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(s / 2), 2) + Math.cos(i) * Math.cos(o) * Math.pow(Math.sin(u / 2), 2)));
                        r *= 6378.137, r = Math.round(1e4 * r) / 1e4, (r *= 1e3) <= this.unitInfo.adz247 ? (this.flag = !0, 
                        this.markers[0].callout.content = "已进入打卡范围", this.$forceUpdate()) : (this.flag = !1, 
                        this.markers[0].callout.content = "未在打卡范围内", this.$forceUpdate());
                    },
                    attendanceToday: function() {
                        var t = this, e = {
                            method: "queryTodayAttendance",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: s({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            e.data ? (t.attendanceList = e.data, t.attendanceList.forEach(function(e, a) {
                                e.adz224 = e.adz224Str ? e.adz224Str.substr(-8) : null, "1" == e.adz222 && e.adz224 ? t.isSB = !0 : "2" == e.adz222 && e.adz224 && (t.isXB = !0);
                            })) : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    toAttendance: function() {
                        var t = this.time_to_sec(this.unitInfo.adz248 + ":00"), e = this.time_to_sec(this.unitInfo.adz249 + ":00"), a = this.time_to_sec(this.adz224);
                        "1" == this.adz222 && a > t && (this.chidao = !0), "2" == this.adz222 && a < e && (this.tiqian = !0), 
                        this.popShow = !0;
                    },
                    saveEvent: function() {
                        this.aae013 ? (this.agreeShow = !1, this.saveAttendance()) : this.$utils.showToast("请填写备注信息");
                    },
                    saveAttendance: function() {
                        var t = this;
                        if ("1" == this.adz222 && this.isSB) this.$utils.showToast("已打过上班卡,请勿重复打卡"); else if ("2" == this.adz222 && this.isXB) this.$utils.showToast("已打过下班卡,请勿重复打卡"); else {
                            if (!this.flag && !this.aae013) return this.$utils.showToast("当前位置未在考勤范围内，请填写外勤备注"), 
                            void setTimeout(function() {
                                t.agreeShow = !0;
                            }, 500);
                            var e = {
                                method: "saveAttendance",
                                aac001: this.userInfo.aac001,
                                aac003: this.userInfo.aac003,
                                adz222: this.adz222,
                                adz225: this.adz225,
                                adz227: this.myLongitude,
                                adz228: this.myLatitude,
                                aae013: this.aae013
                            };
                            this.$appRequest.post({
                                data: s({}, e),
                                loadStyle: !0
                            }).then(function(e) {
                                -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.showToast("打卡成功"), t.popShow = !1, 
                                t.attendanceToday(), t.queryAttendanceStatistics());
                            });
                        }
                    }
                }
            };
            e.default = u;
        }).call(this, a(2).default);
    },
    2658: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(2659), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = i.a;
    },
    2659: function(t, e, a) {}
}, [ [ 2652, "common/runtime", "common/vendor" ] ] ]);