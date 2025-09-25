(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-image/u-image" ], {
    3145: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3146), r = n(3148);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(i);
        n(3150);
        var a = n(33), u = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, "32babe48", null, !1, o.components, void 0);
        u.options.__file = "uview-ui/components/u-image/u-image.vue", t.default = u.exports;
    },
    3146: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3147);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    3147: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__get_style([ e.wrapStyle, e.backgroundStyle ])), n = e.isError || "circle" == e.shape ? null : e.$u.addUnit(e.borderRadius), o = e.showLoading && e.loading && "circle" != e.shape ? e.$u.addUnit(e.borderRadius) : null, r = e.showError && e.isError && !e.loading && "circle" != e.shape ? e.$u.addUnit(e.borderRadius) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    s0: t,
                    g0: n,
                    g1: o,
                    g2: r
                }
            });
        }, i = !1, a = [];
        r._withStripped = !0;
    },
    3148: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3149), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    3149: function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var o = {
            name: "u-image",
            props: {
                src: {
                    type: String,
                    default: ""
                },
                mode: {
                    type: String,
                    default: "aspectFill"
                },
                width: {
                    type: [ String, Number ],
                    default: "100%"
                },
                height: {
                    type: [ String, Number ],
                    default: "auto"
                },
                shape: {
                    type: String,
                    default: "square"
                },
                borderRadius: {
                    type: [ String, Number ],
                    default: 0
                },
                lazyLoad: {
                    type: Boolean,
                    default: !0
                },
                showMenuByLongpress: {
                    type: Boolean,
                    default: !0
                },
                loadingIcon: {
                    type: String,
                    default: "photo"
                },
                errorIcon: {
                    type: String,
                    default: "error-circle"
                },
                showLoading: {
                    type: Boolean,
                    default: !0
                },
                showError: {
                    type: Boolean,
                    default: !0
                },
                fade: {
                    type: Boolean,
                    default: !0
                },
                webp: {
                    type: Boolean,
                    default: !1
                },
                duration: {
                    type: [ String, Number ],
                    default: 500
                },
                bgColor: {
                    type: String,
                    default: "#f3f4f6"
                }
            },
            data: function() {
                return {
                    isError: !1,
                    loading: !0,
                    opacity: 1,
                    durationTime: this.duration,
                    backgroundStyle: {}
                };
            },
            watch: {
                src: function(e) {
                    this.isError = !e;
                }
            },
            computed: {
                wrapStyle: function() {
                    var e = {};
                    return e.width = this.$u.addUnit(this.width), e.height = this.$u.addUnit(this.height), 
                    e.borderRadius = "circle" == this.shape ? "50%" : this.$u.addUnit(this.borderRadius), 
                    e.overflow = this.borderRadius > 0 ? "hidden" : "visible", this.fade && (e.opacity = this.opacity, 
                    e.transition = "opacity ".concat(Number(this.durationTime) / 1e3, "s ease-in-out")), 
                    e;
                }
            },
            methods: {
                onClick: function() {
                    this.$emit("click");
                },
                onErrorHandler: function() {
                    this.loading = !1, this.isError = !0, this.$emit("error");
                },
                onLoadHandler: function() {
                    var e = this;
                    if (this.loading = !1, this.isError = !1, this.$emit("load"), !this.fade) return this.removeBgColor();
                    this.opacity = 0, this.durationTime = 0, setTimeout(function() {
                        e.durationTime = e.duration, e.opacity = 1, setTimeout(function() {
                            e.removeBgColor();
                        }, e.durationTime);
                    }, 50);
                },
                removeBgColor: function() {
                    this.backgroundStyle = {
                        backgroundColor: "transparent"
                    };
                }
            }
        };
        t.default = o;
    },
    3150: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3151), r = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        t.default = r.a;
    },
    3151: function(e, t, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-image/u-image-create-component", {
    "uview-ui/components/u-image/u-image-create-component": function(e, t, n) {
        n("2").createComponent(n(3145));
    }
}, [ [ "uview-ui/components/u-image/u-image-create-component" ] ] ]);