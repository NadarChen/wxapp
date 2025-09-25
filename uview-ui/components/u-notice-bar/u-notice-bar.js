(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-notice-bar/u-notice-bar" ], {
    3559: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3560), r = t(3562);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        t(3564);
        var i = t(33), c = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, "087a7280", null, !1, o.components, void 0);
        c.options.__file = "uview-ui/components/u-notice-bar/u-notice-bar.vue", n.default = c.exports;
    },
    3560: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3561);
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
    3561: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return u;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uRowNotice: function() {
                    return t.e("uview-ui/components/u-row-notice/u-row-notice").then(t.bind(null, 3851));
                },
                uColumnNotice: function() {
                    return t.e("uview-ui/components/u-column-notice/u-column-notice").then(t.bind(null, 3858));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            this.$createElement;
            this._self._c;
        }, u = !1, i = [];
        r._withStripped = !0;
    },
    3562: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3563), r = t.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(u);
        n.default = r.a;
    },
    3563: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var o = {
            name: "u-notice-bar",
            props: {
                list: {
                    type: Array,
                    default: function() {
                        return [];
                    }
                },
                type: {
                    type: String,
                    default: "warning"
                },
                volumeIcon: {
                    type: Boolean,
                    default: !0
                },
                volumeSize: {
                    type: [ Number, String ],
                    default: 34
                },
                moreIcon: {
                    type: Boolean,
                    default: !1
                },
                closeIcon: {
                    type: Boolean,
                    default: !1
                },
                autoplay: {
                    type: Boolean,
                    default: !0
                },
                color: {
                    type: String,
                    default: ""
                },
                bgColor: {
                    type: String,
                    default: ""
                },
                mode: {
                    type: String,
                    default: "horizontal"
                },
                show: {
                    type: Boolean,
                    default: !0
                },
                fontSize: {
                    type: [ Number, String ],
                    default: 28
                },
                duration: {
                    type: [ Number, String ],
                    default: 2e3
                },
                speed: {
                    type: [ Number, String ],
                    default: 160
                },
                isCircular: {
                    type: Boolean,
                    default: !0
                },
                playState: {
                    type: String,
                    default: "play"
                },
                disableTouch: {
                    type: Boolean,
                    default: !0
                },
                borderRadius: {
                    type: [ Number, String ],
                    default: 0
                },
                padding: {
                    type: [ Number, String ],
                    default: "18rpx 24rpx"
                },
                noListHidden: {
                    type: Boolean,
                    default: !0
                }
            },
            computed: {
                isShow: function() {
                    return 0 != this.show && (1 != this.noListHidden || 0 != this.list.length);
                }
            },
            methods: {
                click: function(e) {
                    this.$emit("click", e);
                },
                close: function() {
                    this.$emit("close");
                },
                getMore: function() {
                    this.$emit("getMore");
                },
                end: function() {
                    this.$emit("end");
                }
            }
        };
        n.default = o;
    },
    3564: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3565), r = t.n(o);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(u);
        n.default = r.a;
    },
    3565: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-notice-bar/u-notice-bar-create-component", {
    "uview-ui/components/u-notice-bar/u-notice-bar-create-component": function(e, n, t) {
        t("2").createComponent(t(3559));
    }
}, [ [ "uview-ui/components/u-notice-bar/u-notice-bar-create-component" ] ] ]);