(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/attendance/attendanceAdd" ], {
    2780: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2781));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2781: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2782), o = n(2784);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(i);
        n(2786);
        var s = n(33), r = Object(s.default)(o.default, a.render, a.staticRenderFns, !1, null, "c7cf17f2", null, !1, a.components, void 0);
        r.options.__file = "pagesLhyg/community/attendance/attendanceAdd.vue", e.default = r.exports;
    },
    2782: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2783);
        n.d(e, "render", function() {
            return a.render;
        }), n.d(e, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(e, "components", function() {
            return a.components;
        });
    },
    2783: function(t, e, n) {
        "use strict";
        var a;
        n.r(e), n.d(e, "render", function() {
            return o;
        }), n.d(e, "staticRenderFns", function() {
            return s;
        }), n.d(e, "recyclableRender", function() {
            return i;
        }), n.d(e, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.attendanceInfo.adz224 ? t.$utils.getLableByValue("ADZ226", t.attendanceInfo.adz226) : null);
            t._isMounted || (t.e0 = function(e) {
                t.popShow = !1;
            }, t.e1 = function(e) {
                t.popShow = !1;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e
                }
            });
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    2784: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2785), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = o.a;
    },
    2785: function(t, e, n) {
        "use strict";
        (function(t) {
            var a = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = a(n(11));
            function i(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? i(Object(n), !0).forEach(function(e) {
                        (0, o.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var r = {
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc + "/lhygStatic/images/offlineOddJobs/",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        userInfo: {},
                        adz223: "",
                        adz224: "",
                        adz225: "",
                        adz226: "",
                        adz227: "",
                        adz228: "",
                        aae013: "",
                        attendanceInfo: [],
                        week: "",
                        popShow: !1,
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
                onLoad: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: this.$QQMapKey
                    }), this.initLocation(), this.userInfo = t.getStorageSync("userInfo"), this.nowDate(), 
                    this.attendanceToday();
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
                    initLocation: function() {
                        var e = this;
                        this.myLatitude = 0, this.myLongitude = 0, t.getLocation({
                            type: "gcj02",
                            isHighAccuracy: !0,
                            success: function(t) {
                                e.myLatitude = t.latitude, e.myLongitude = t.longitude, e.markers[0].latitude = t.latitude, 
                                e.markers[0].longitude = t.longitude, e.circles[0].latitude = t.latitude, e.circles[0].longitude = t.longitude, 
                                e.fnReverseGeocoder();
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
                    attendanceToday: function() {
                        var e = this, n = {
                            method: "jy221_flex145",
                            aac001: this.userInfo.aac001,
                            aae100: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            if (n) {
                                if (0 == n.pageBean.total) return e.$utils.showToast("当前人员无有效工单信息！"), void setTimeout(function() {
                                    t.navigateBack();
                                }, 2e3);
                                e.userInfo.acb213 = n.pageBean.list[0].acb213, e.userInfo.bcb2p0 = n.pageBean.list[0].bcb2p0, 
                                e.userInfo.bcb01c = n.pageBean.list[0].bcb01c, e.userInfo.aab004 = n.pageBean.list[0].aab004, 
                                e.jy221_flex140();
                            } else -1 == n.code && e.$utils.showToast(n.message);
                        });
                    },
                    jy221_flex140: function() {
                        var t = this, e = {
                            method: "jy221_flex140",
                            aac001: this.userInfo.aac001,
                            adz223Start: this.adz223,
                            adz223End: this.adz223,
                            bcb2n0: this.userInfo.bcb2n0,
                            aae100: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: s({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            if (e) {
                                if (0 == e.pageBean.total) return;
                                t.attendanceInfo = e.pageBean.list[0];
                                var n = t.attendanceInfo.adz224Str;
                                t.attendanceInfo.adz224Str = n.substr(10, n.length);
                            } else -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    toAttendance: function() {
                        this.popShow = !0;
                    },
                    saveAttendance: function() {
                        var e = this;
                        if ("1" != this.adz226) {
                            var n = {
                                method: "jy221_flex141",
                                bcb2n0: this.userInfo.bcb2n0,
                                departmentid: this.userInfo.bcb2n0,
                                bcb01d: this.userInfo.bcb01d,
                                aac001: this.userInfo.aac001,
                                aac003: this.userInfo.aac003,
                                adz223: this.adz223,
                                adz224: this.adz223 + " " + this.adz224,
                                adz225: this.adz225,
                                bcb2p0: this.userInfo.bcb2p0,
                                bcb01c: this.userInfo.bcb01c,
                                acb213: this.userInfo.acb213,
                                aab004: this.userInfo.aab004
                            };
                            this.$appRequest.post({
                                data: s({}, n),
                                loadStyle: !0
                            }).then(function(n) {
                                "-1" == n.code ? e.$utils.showToast(n.message) : (e.jy221_flex140(), e.popShow = !0, 
                                e.attendanceToday(), e.$utils.showToast("保存成功"), t.navigateBack());
                            });
                        } else this.$utils.showToast("已打过卡,请勿重复打卡");
                    }
                }
            };
            e.default = r;
        }).call(this, n(2).default);
    },
    2786: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2787), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = o.a;
    },
    2787: function(t, e, n) {}
}, [ [ 2780, "common/runtime", "common/vendor" ] ] ]);