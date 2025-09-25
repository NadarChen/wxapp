(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-badge/u-badge" ], {
    3552: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(3553), r = n(3555);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(u);
        n(3557);
        var a = n(33), i = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, "2b1712d8", null, !1, o.components, void 0);
        i.options.__file = "uview-ui/components/u-badge/u-badge.vue", e.default = i.exports;
    },
    3553: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(3554);
        n.d(e, "render", function() {
            return o.render;
        }), n.d(e, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(e, "components", function() {
            return o.components;
        });
    },
    3554: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return o;
        }), n.d(e, "staticRenderFns", function() {
            return u;
        }), n.d(e, "recyclableRender", function() {
            return r;
        }), n.d(e, "components", function() {});
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.show ? t.__get_style([ {
                top: t.offset[0] + "rpx",
                right: t.offset[1] + "rpx",
                fontSize: t.fontSize + "rpx",
                position: t.absolute ? "absolute" : "static",
                color: t.color,
                backgroundColor: t.bgColor
            }, t.boxStyle ]) : null);
            t.$mp.data = Object.assign({}, {
                $root: {
                    s0: e
                }
            });
        }, r = !1, u = [];
        o._withStripped = !0;
    },
    3555: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(3556), r = n.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(u);
        e.default = r.a;
    },
    3556: function(t, e, n) {
        "use strict";
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        var o = {
            name: "u-badge",
            props: {
                type: {
                    type: String,
                    default: "error"
                },
                size: {
                    type: String,
                    default: "default"
                },
                isDot: {
                    type: Boolean,
                    default: !1
                },
                count: {
                    type: [ Number, String ]
                },
                overflowCount: {
                    type: Number,
                    default: 99
                },
                showZero: {
                    type: Boolean,
                    default: !1
                },
                offset: {
                    type: Array,
                    default: function() {
                        return [ 20, 20 ];
                    }
                },
                absolute: {
                    type: Boolean,
                    default: !0
                },
                fontSize: {
                    type: [ String, Number ],
                    default: "24"
                },
                color: {
                    type: String,
                    default: "#ffffff"
                },
                bgColor: {
                    type: String,
                    default: ""
                },
                isCenter: {
                    type: Boolean,
                    default: !1
                }
            },
            computed: {
                boxStyle: function() {
                    var t = {};
                    return this.isCenter ? (t.top = 0, t.right = 0, t.transform = "translateY(-50%) translateX(50%)") : (t.top = this.offset[0] + "rpx", 
                    t.right = this.offset[1] + "rpx", t.transform = "translateY(0) translateX(0)"), 
                    "mini" == this.size && (t.transform = t.transform + " scale(0.8)"), t;
                },
                showText: function() {
                    return this.isDot ? "" : this.count > this.overflowCount ? "".concat(this.overflowCount, "+") : this.count;
                },
                show: function() {
                    return 0 != this.count || 0 != this.showZero;
                }
            }
        };
        e.default = o;
    },
    3557: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(3558), r = n.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(u);
        e.default = r.a;
    },
    3558: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-badge/u-badge-create-component", {
    "uview-ui/components/u-badge/u-badge-create-component": function(t, e, n) {
        n("2").createComponent(n(3552));
    }
}, [ [ "uview-ui/components/u-badge/u-badge-create-component" ] ] ]);