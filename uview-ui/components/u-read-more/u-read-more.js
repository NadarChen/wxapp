(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-read-more/u-read-more" ], {
    3425: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3426), r = t(3428);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        t(3430);
        var u = t(33), c = Object(u.default)(r.default, o.render, o.staticRenderFns, !1, null, "52fa1f2c", null, !1, o.components, void 0);
        c.options.__file = "uview-ui/components/u-read-more/u-read-more.vue", n.default = c.exports;
    },
    3426: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3427);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    3427: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, n = (e.$createElement, e._self._c, e.isLongContent ? e.__get_style([ e.innerShadowStyle ]) : null);
            e.$mp.data = Object.assign({}, {
                $root: {
                    s0: n
                }
            });
        }, i = !1, u = [];
        r._withStripped = !0;
    },
    3428: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3429), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    3429: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                name: "u-read-more",
                props: {
                    showHeight: {
                        type: [ Number, String ],
                        default: 400
                    },
                    toggle: {
                        type: Boolean,
                        default: !1
                    },
                    closeText: {
                        type: String,
                        default: "展开阅读全文"
                    },
                    openText: {
                        type: String,
                        default: "收起"
                    },
                    color: {
                        type: String,
                        default: "#2979ff"
                    },
                    fontSize: {
                        type: [ String, Number ],
                        default: 28
                    },
                    shadowStyle: {
                        type: Object,
                        default: function() {
                            return {
                                backgroundImage: "linear-gradient(-180deg, rgba(255, 255, 255, 0) 0%, #fff 80%)",
                                paddingTop: "300rpx",
                                marginTop: "-300rpx"
                            };
                        }
                    },
                    textIndent: {
                        type: String,
                        default: "2em"
                    },
                    index: {
                        type: [ Number, String ],
                        default: ""
                    }
                },
                watch: {
                    paramsChange: function(e) {
                        this.init();
                    }
                },
                computed: {
                    paramsChange: function() {
                        return "".concat(this.toggle, "-").concat(this.showHeight);
                    },
                    innerShadowStyle: function() {
                        return this.showMore ? {} : this.shadowStyle;
                    }
                },
                data: function() {
                    return {
                        isLongContent: !1,
                        showMore: !1,
                        elId: this.$u.guid()
                    };
                },
                mounted: function() {
                    this.$nextTick(function() {
                        this.init();
                    });
                },
                methods: {
                    init: function() {
                        var n = this;
                        this.$uGetRect("." + this.elId).then(function(t) {
                            t.height > e.upx2px(n.showHeight) && (n.isLongContent = !0, n.showMore = !1);
                        });
                    },
                    toggleReadMore: function() {
                        this.showMore = !this.showMore, 0 == this.toggle && (this.isLongContent = !1), this.$emit(this.showMore ? "open" : "close", this.index);
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    3430: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3431), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    3431: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-read-more/u-read-more-create-component", {
    "uview-ui/components/u-read-more/u-read-more-create-component": function(e, n, t) {
        t("2").createComponent(t(3425));
    }
}, [ [ "uview-ui/components/u-read-more/u-read-more-create-component" ] ] ]);