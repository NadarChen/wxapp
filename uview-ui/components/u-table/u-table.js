(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-table/u-table" ], {
    3608: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3609), o = n(3611);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(u);
        n(3613);
        var a = n(33), c = Object(a.default)(o.default, r.render, r.staticRenderFns, !1, null, "cf9b45a4", null, !1, r.components, void 0);
        c.options.__file = "uview-ui/components/u-table/u-table.vue", t.default = c.exports;
    },
    3609: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3610);
        n.d(t, "render", function() {
            return r.render;
        }), n.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(t, "components", function() {
            return r.components;
        });
    },
    3610: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return u;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {});
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__get_style([ e.tableStyle ]));
            e.$mp.data = Object.assign({}, {
                $root: {
                    s0: t
                }
            });
        }, o = !1, u = [];
        r._withStripped = !0;
    },
    3611: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3612), o = n.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(u);
        t.default = o.a;
    },
    3612: function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var r = {
            name: "u-table",
            props: {
                borderColor: {
                    type: String,
                    default: "#e4e7ed"
                },
                align: {
                    type: String,
                    default: "center"
                },
                padding: {
                    type: String,
                    default: "10rpx 6rpx"
                },
                fontSize: {
                    type: [ String, Number ],
                    default: 28
                },
                color: {
                    type: String,
                    default: "#606266"
                },
                thStyle: {
                    type: Object,
                    default: function() {
                        return {};
                    }
                },
                bgColor: {
                    type: String,
                    default: "#ffffff"
                }
            },
            data: function() {
                return {};
            },
            computed: {
                tableStyle: function() {
                    var e = {};
                    return e.borderLeft = "solid 1px ".concat(this.borderColor), e.borderTop = "solid 1px ".concat(this.borderColor), 
                    e.backgroundColor = this.bgColor, e;
                }
            }
        };
        t.default = r;
    },
    3613: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3614), o = n.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(u);
        t.default = o.a;
    },
    3614: function(e, t, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-table/u-table-create-component", {
    "uview-ui/components/u-table/u-table-create-component": function(e, t, n) {
        n("2").createComponent(n(3608));
    }
}, [ [ "uview-ui/components/u-table/u-table-create-component" ] ] ]);