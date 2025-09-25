(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-tag/u-tag" ], {
    3474: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(3475), r = o(3477);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            o.d(t, e, function() {
                return r[e];
            });
        }(i);
        o(3479);
        var c = o(33), u = Object(c.default)(r.default, n.render, n.staticRenderFns, !1, null, "95cf93f4", null, !1, n.components, void 0);
        u.options.__file = "uview-ui/components/u-tag/u-tag.vue", t.default = u.exports;
    },
    3475: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(3476);
        o.d(t, "render", function() {
            return n.render;
        }), o.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), o.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), o.d(t, "components", function() {
            return n.components;
        });
    },
    3476: function(e, t, o) {
        "use strict";
        var n;
        o.r(t), o.d(t, "render", function() {
            return r;
        }), o.d(t, "staticRenderFns", function() {
            return c;
        }), o.d(t, "recyclableRender", function() {
            return i;
        }), o.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uIcon: function() {
                    return o.e("uview-ui/components/u-icon/u-icon").then(o.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, e.show ? e.__get_style([ e.customStyle ]) : null), o = e.show && e.closeable ? e.__get_style([ e.iconStyle ]) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    s0: t,
                    s1: o
                }
            });
        }, i = !1, c = [];
        r._withStripped = !0;
    },
    3477: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(3478), r = o.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = r.a;
    },
    3478: function(e, t, o) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var n = {
            name: "u-tag",
            props: {
                type: {
                    type: String,
                    default: "primary"
                },
                disabled: {
                    type: [ Boolean, String ],
                    default: !1
                },
                size: {
                    type: String,
                    default: "default"
                },
                shape: {
                    type: String,
                    default: "square"
                },
                text: {
                    type: [ String, Number ],
                    default: ""
                },
                bgColor: {
                    type: String,
                    default: ""
                },
                color: {
                    type: String,
                    default: ""
                },
                borderColor: {
                    type: String,
                    default: ""
                },
                closeColor: {
                    type: String,
                    default: ""
                },
                index: {
                    type: [ Number, String ],
                    default: ""
                },
                mode: {
                    type: String,
                    default: "light"
                },
                closeable: {
                    type: Boolean,
                    default: !1
                },
                show: {
                    type: Boolean,
                    default: !0
                }
            },
            data: function() {
                return {};
            },
            computed: {
                customStyle: function() {
                    var e = {};
                    return this.color && (e.color = this.color), this.bgColor && (e.backgroundColor = this.bgColor), 
                    "plain" == this.mode && this.color && !this.borderColor ? e.borderColor = this.color : e.borderColor = this.borderColor, 
                    e;
                },
                iconStyle: function() {
                    if (this.closeable) {
                        var e = {};
                        return "mini" == this.size ? e.fontSize = "20rpx" : e.fontSize = "22rpx", "plain" == this.mode || "light" == this.mode ? e.color = this.type : "dark" == this.mode && (e.color = "#ffffff"), 
                        this.closeColor && (e.color = this.closeColor), e;
                    }
                },
                closeIconColor: function() {
                    return this.closeColor ? this.closeColor : this.color ? this.color : "dark" == this.mode ? "#ffffff" : this.type;
                }
            },
            methods: {
                clickTag: function() {
                    this.disabled || this.$emit("click", this.index);
                },
                close: function() {
                    this.$emit("close", this.index);
                }
            }
        };
        t.default = n;
    },
    3479: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(3480), r = o.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = r.a;
    },
    3480: function(e, t, o) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-tag/u-tag-create-component", {
    "uview-ui/components/u-tag/u-tag-create-component": function(e, t, o) {
        o("2").createComponent(o(3474));
    }
}, [ [ "uview-ui/components/u-tag/u-tag-create-component" ] ] ]);