require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/statisticAnalysis/part/eHistogramChart2" ], {
    3655: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(3656), r = n(3658);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(i);
        n(3660);
        var s = n(33), o = Object(s.default)(r.default, a.render, a.staticRenderFns, !1, null, "31aec074", null, !1, a.components, void 0);
        o.options.__file = "pages/unitPages/statisticAnalysis/part/eHistogramChart2.vue", 
        e.default = o.exports;
    },
    3656: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(3657);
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
    3657: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return a;
        }), n.d(e, "staticRenderFns", function() {
            return i;
        }), n.d(e, "recyclableRender", function() {
            return r;
        }), n.d(e, "components", function() {});
        var a = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, i = [];
        a._withStripped = !0;
    },
    3658: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(3659), r = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = r.a;
    },
    3659: function(t, e, n) {
        "use strict";
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        var a = {
            components: {
                qiunDataCharts: function() {
                    Promise.all([ n.e("common/vendor"), n.e("pages/unitPages/common/vendor"), n.e("pages/unitPages/components/qiun-data-charts/components/qiun-data-charts/qiun-data-charts") ]).then(function() {
                        return resolve(n(3865));
                    }.bind(null, n)).catch(n.oe);
                }
            },
            props: {
                personData: {
                    type: Object
                }
            },
            data: function() {
                return {
                    chartData: {},
                    opts: {
                        color: [ "#1890FF", "#FC8452" ],
                        padding: [ 15, 15, 0, 5 ],
                        enableScroll: !1,
                        legend: {},
                        xAxis: {
                            disableGrid: !0
                        },
                        yAxis: {
                            data: [ {
                                min: 0
                            } ]
                        },
                        extra: {
                            column: {
                                type: "group",
                                width: 14,
                                activeBgColor: "#000000",
                                activeBgOpacity: .08
                            }
                        }
                    }
                };
            },
            watch: {
                personData: {
                    handler: function(t) {
                        t && this.getServerData(t);
                    },
                    immediate: !0,
                    deep: !0
                }
            },
            methods: {
                getServerData: function(t) {
                    var e = t.ageFemaleMap, n = t.ageMaleMap, a = [], r = [], i = [];
                    for (var s in e) i.push(s), a.push(n[s]), r.push(e[s]);
                    var o = {
                        categories: i,
                        series: [ {
                            name: "男性",
                            data: a
                        }, {
                            name: "女性",
                            data: r
                        } ]
                    };
                    this.chartData = JSON.parse(JSON.stringify(o));
                }
            }
        };
        e.default = a;
    },
    3660: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(3661), r = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(i);
        e.default = r.a;
    },
    3661: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "pages/unitPages/statisticAnalysis/part/eHistogramChart2-create-component", {
    "pages/unitPages/statisticAnalysis/part/eHistogramChart2-create-component": function(t, e, n) {
        n("2").createComponent(n(3655));
    }
}, [ [ "pages/unitPages/statisticAnalysis/part/eHistogramChart2-create-component" ] ] ]);