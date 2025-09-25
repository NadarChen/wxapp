(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-loadmore/u-loadmore" ], {
    3248: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3249), r = n(3251);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(u);
        n(3253);
        var i = n(33), a = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, "874545c0", null, !1, o.components, void 0);
        a.options.__file = "uview-ui/components/u-loadmore/u-loadmore.vue", t.default = a.exports;
    },
    3249: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3250);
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
    3250: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return u;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uLine: function() {
                    return n.e("uview-ui/components/u-line/u-line").then(n.bind(null, 3566));
                },
                uLoading: function() {
                    return n.e("uview-ui/components/u-loading/u-loading").then(n.bind(null, 3383));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.$u.addUnit(e.height)), n = e.__get_style([ e.loadTextStyle ]);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    s0: n
                }
            });
        }, u = !1, i = [];
        r._withStripped = !0;
    },
    3251: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3252), r = n.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(u);
        t.default = r.a;
    },
    3252: function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var o = {
            name: "u-loadmore",
            props: {
                bgColor: {
                    type: String,
                    default: "transparent"
                },
                icon: {
                    type: Boolean,
                    default: !0
                },
                fontSize: {
                    type: String,
                    default: "28"
                },
                color: {
                    type: String,
                    default: "#606266"
                },
                status: {
                    type: String,
                    default: "loadmore"
                },
                iconType: {
                    type: String,
                    default: "circle"
                },
                loadText: {
                    type: Object,
                    default: function() {
                        return {
                            loadmore: "加载更多",
                            loading: "正在加载...",
                            nomore: "没有更多了"
                        };
                    }
                },
                isDot: {
                    type: Boolean,
                    default: !1
                },
                iconColor: {
                    type: String,
                    default: "#b7b7b7"
                },
                marginTop: {
                    type: [ String, Number ],
                    default: 0
                },
                marginBottom: {
                    type: [ String, Number ],
                    default: 0
                },
                height: {
                    type: [ String, Number ],
                    default: "auto"
                }
            },
            data: function() {
                return {
                    dotText: "●"
                };
            },
            computed: {
                loadTextStyle: function() {
                    return {
                        color: this.color,
                        fontSize: this.fontSize + "rpx",
                        position: "relative",
                        zIndex: 1,
                        backgroundColor: this.bgColor
                    };
                },
                cricleStyle: function() {
                    return {
                        borderColor: "#e5e5e5 #e5e5e5 #e5e5e5 ".concat(this.circleColor)
                    };
                },
                flowerStyle: function() {
                    return {};
                },
                showText: function() {
                    return "loadmore" == this.status ? this.loadText.loadmore : "loading" == this.status ? this.loadText.loading : "nomore" == this.status && this.isDot ? this.dotText : this.loadText.nomore;
                }
            },
            methods: {
                loadMore: function() {
                    "loadmore" == this.status && this.$emit("loadmore");
                }
            }
        };
        t.default = o;
    },
    3253: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(3254), r = n.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(u);
        t.default = r.a;
    },
    3254: function(e, t, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-loadmore/u-loadmore-create-component", {
    "uview-ui/components/u-loadmore/u-loadmore-create-component": function(e, t, n) {
        n("2").createComponent(n(3248));
    }
}, [ [ "uview-ui/components/u-loadmore/u-loadmore-create-component" ] ] ]);