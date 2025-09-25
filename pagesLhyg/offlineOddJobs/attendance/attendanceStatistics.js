(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/offlineOddJobs/attendance/attendanceStatistics" ], {
    2660: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var r = n(4);
            n(26), r(n(25));
            var i = r(n(2661));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2661: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(2662), i = n(2664);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(a);
        n(2666);
        var c = n(33), o = Object(c.default)(i.default, r.render, r.staticRenderFns, !1, null, "6b506c54", null, !1, r.components, void 0);
        o.options.__file = "pagesLhyg/offlineOddJobs/attendance/attendanceStatistics.vue", 
        e.default = o.exports;
    },
    2662: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(2663);
        n.d(e, "render", function() {
            return r.render;
        }), n.d(e, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(e, "components", function() {
            return r.components;
        });
    },
    2663: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return r;
        }), n.d(e, "staticRenderFns", function() {
            return a;
        }), n.d(e, "recyclableRender", function() {
            return i;
        }), n.d(e, "components", function() {});
        var r = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__map(t.kaoqin, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    l0: t.__map(e.children, function(e, n) {
                        return {
                            $orig: t.__get_orig(e),
                            g0: e.adz224 ? e.adz224.substr(-8) : null
                        };
                    })
                };
            }));
            t.$mp.data = Object.assign({}, {
                $root: {
                    l1: e
                }
            });
        }, i = !1, a = [];
        r._withStripped = !0;
    },
    2664: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(2665), i = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(a);
        e.default = i.a;
    },
    2665: function(t, e, n) {
        "use strict";
        (function(t) {
            var r = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = r(n(11));
            function a(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, r);
                }
                return n;
            }
            function c(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? a(Object(n), !0).forEach(function(e) {
                        (0, i.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var o = {
                data: function() {
                    return {
                        userInfo: {},
                        yearMonth: "",
                        statistics: {
                            chu: 0,
                            chi: 0,
                            que: 0
                        },
                        chidaoList: [],
                        zaotuiList: [],
                        quekaList: [],
                        kaoqin: []
                    };
                },
                onLoad: function() {
                    this.userInfo = t.getStorageSync("userInfo"), this.yearMonth = this.$utils.getDate(new Date(), "yearMonth"), 
                    this.queryAttendanceStatistics();
                },
                onReady: function() {},
                methods: {
                    changeSearch: function(t) {
                        this.yearMonth = t.detail.value, this.statistics = {
                            chu: 0,
                            chi: 0,
                            que: 0
                        }, this.chidaoList = [], this.zaotuiList = [], this.quekaList = [], this.kaoqin = [], 
                        this.queryAttendanceStatistics();
                    },
                    queryAttendanceStatistics: function() {
                        var t = this, e = {
                            method: "queryAttendanceStatistics",
                            aac001: this.userInfo.aac001,
                            adz223: this.yearMonth
                        };
                        this.$appRequest.post({
                            data: c({}, e)
                        }).then(function(e) {
                            e.data ? e.data.forEach(function(e, n) {
                                if ("1" == e.ADZ226) {
                                    t.statistics.chu = e.COUNT;
                                    var r = e.DETAIL, i = [];
                                    r.forEach(function(t) {
                                        var e = i.find(function(e) {
                                            return e.adz223 == t.adz223;
                                        });
                                        e ? e.children.push(t) : i.push({
                                            adz223: t.adz223,
                                            children: [ t ]
                                        });
                                    }), t.kaoqin = i;
                                } else "45" == e.ADZ226 ? (t.statistics.chi = e.COUNT, t.chidaoList = e.DETAIL.DETAIL4, 
                                t.zaotuiList = e.DETAIL.DETAIL5) : "3" == e.ADZ226 && (t.statistics.que = e.COUNT, 
                                t.quekaList = e.DETAIL);
                            }) : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    }
                }
            };
            e.default = o;
        }).call(this, n(2).default);
    },
    2666: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(2667), i = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(a);
        e.default = i.a;
    },
    2667: function(t, e, n) {}
}, [ [ 2660, "common/runtime", "common/vendor" ] ] ]);