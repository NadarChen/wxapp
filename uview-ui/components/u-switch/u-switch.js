(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-switch/u-switch" ], {
    3411: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3412), o = n(3414);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(u);
        n(3416);
        var r = n(33), a = Object(r.default)(o.default, i.render, i.staticRenderFns, !1, null, "7cafa8c0", null, !1, i.components, void 0);
        a.options.__file = "uview-ui/components/u-switch/u-switch.vue", t.default = a.exports;
    },
    3412: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3413);
        n.d(t, "render", function() {
            return i.render;
        }), n.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(t, "components", function() {
            return i.components;
        });
    },
    3413: function(e, t, n) {
        "use strict";
        var i;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return u;
        }), n.d(t, "components", function() {
            return i;
        });
        try {
            i = {
                uLoading: function() {
                    return n.e("uview-ui/components/u-loading/u-loading").then(n.bind(null, 3383));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__get_style([ e.switchStyle ])), n = e.$u.addUnit(this.size), i = e.$u.addUnit(this.size);
            e.$mp.data = Object.assign({}, {
                $root: {
                    s0: t,
                    g0: n,
                    g1: i
                }
            });
        }, u = !1, r = [];
        o._withStripped = !0;
    },
    3414: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3415), o = n.n(i);
        for (var u in i) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(u);
        t.default = o.a;
    },
    3415: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                name: "u-switch",
                props: {
                    loading: {
                        type: Boolean,
                        default: !1
                    },
                    disabled: {
                        type: Boolean,
                        default: !1
                    },
                    size: {
                        type: [ Number, String ],
                        default: 50
                    },
                    activeColor: {
                        type: String,
                        default: "#2979ff"
                    },
                    inactiveColor: {
                        type: String,
                        default: "#ffffff"
                    },
                    value: {
                        type: Boolean,
                        default: !1
                    },
                    vibrateShort: {
                        type: Boolean,
                        default: !1
                    },
                    activeValue: {
                        type: [ Number, String, Boolean ],
                        default: !0
                    },
                    inactiveValue: {
                        type: [ Number, String, Boolean ],
                        default: !1
                    }
                },
                data: function() {
                    return {};
                },
                computed: {
                    switchStyle: function() {
                        var e = {};
                        return e.fontSize = this.size + "rpx", e.backgroundColor = this.value ? this.activeColor : this.inactiveColor, 
                        e;
                    },
                    loadingColor: function() {
                        return this.value ? this.activeColor : null;
                    }
                },
                methods: {
                    onClick: function() {
                        var t = this;
                        this.disabled || this.loading || (this.vibrateShort && e.vibrateShort(), this.$emit("input", !this.value), 
                        this.$nextTick(function() {
                            t.$emit("change", t.value ? t.activeValue : t.inactiveValue);
                        }));
                    }
                }
            };
            t.default = n;
        }).call(this, n(2).default);
    },
    3416: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3417), o = n.n(i);
        for (var u in i) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(u);
        t.default = o.a;
    },
    3417: function(e, t, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-switch/u-switch-create-component", {
    "uview-ui/components/u-switch/u-switch-create-component": function(e, t, n) {
        n("2").createComponent(n(3411));
    }
}, [ [ "uview-ui/components/u-switch/u-switch-create-component" ] ] ]);