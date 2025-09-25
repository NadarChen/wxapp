(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-navbar/u-navbar" ], {
    3814: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(3815), i = n(3817);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(a);
        n(3819);
        var u = n(33), o = Object(u.default)(i.default, r.render, r.staticRenderFns, !1, null, "1194bf80", null, !1, r.components, void 0);
        o.options.__file = "uview-ui/components/u-navbar/u-navbar.vue", e.default = o.exports;
    },
    3815: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(3816);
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
    3816: function(t, e, n) {
        "use strict";
        var r;
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return u;
        }), n.d(e, "recyclableRender", function() {
            return a;
        }), n.d(e, "components", function() {
            return r;
        });
        try {
            r = {
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, t.__get_style([ t.navbarStyle ])), n = t.__get_style([ t.navbarInnerStyle ]), r = t.isBack && t.backText ? t.__get_style([ t.backTextStyle ]) : null, i = t.isHome && t.backText ? t.__get_style([ t.backTextStyle ]) : null, a = t.title ? t.__get_style([ t.titleStyle ]) : null, u = t.isFixed && !t.immersive ? Number(t.navbarHeight) : null;
            t.$mp.data = Object.assign({}, {
                $root: {
                    s0: e,
                    s1: n,
                    s2: r,
                    s3: i,
                    s4: a,
                    m0: u
                }
            });
        }, a = !1, u = [];
        i._withStripped = !0;
    },
    3817: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(3818), i = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(a);
        e.default = i.a;
    },
    3818: function(t, e, n) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n, r = t.getSystemInfoSync();
            n = t.getMenuButtonBoundingClientRect();
            var i = {
                name: "u-navbar",
                props: {
                    height: {
                        type: [ String, Number ],
                        default: ""
                    },
                    backIconColor: {
                        type: String,
                        default: "#606266"
                    },
                    backIconName: {
                        type: String,
                        default: "nav-back"
                    },
                    backIconSize: {
                        type: [ String, Number ],
                        default: "44"
                    },
                    backText: {
                        type: String,
                        default: ""
                    },
                    backTextStyle: {
                        type: Object,
                        default: function() {
                            return {
                                color: "#606266"
                            };
                        }
                    },
                    title: {
                        type: String,
                        default: ""
                    },
                    titleWidth: {
                        type: [ String, Number ],
                        default: "250"
                    },
                    titleColor: {
                        type: String,
                        default: "#606266"
                    },
                    titleSize: {
                        type: [ String, Number ],
                        default: 32
                    },
                    isBack: {
                        type: [ Boolean, String ],
                        default: !0
                    },
                    isHome: {
                        type: [ Boolean, String ],
                        default: !1
                    },
                    background: {
                        type: Object,
                        default: function() {
                            return {
                                background: "#ffffff"
                            };
                        }
                    },
                    isFixed: {
                        type: Boolean,
                        default: !0
                    },
                    immersive: {
                        type: Boolean,
                        default: !1
                    },
                    borderBottom: {
                        type: Boolean,
                        default: !0
                    },
                    zIndex: {
                        type: [ String, Number ],
                        default: ""
                    },
                    customBack: {
                        type: Function,
                        default: null
                    }
                },
                data: function() {
                    return {
                        menuButtonInfo: n,
                        statusBarHeight: r.statusBarHeight
                    };
                },
                computed: {
                    navbarInnerStyle: function() {
                        var t = {};
                        t.height = this.navbarHeight + "px";
                        var e = r.windowWidth - n.left;
                        return t.marginRight = e + "px", t;
                    },
                    navbarStyle: function() {
                        var t = {};
                        return t.zIndex = this.zIndex ? this.zIndex : this.$u.zIndex.navbar, Object.assign(t, this.background), 
                        t;
                    },
                    titleStyle: function() {
                        var e = {}, i = r.windowWidth - n.left;
                        return e.left = (r.windowWidth - t.upx2px(this.titleWidth)) / 2 + "px", e.right = i - (r.windowWidth - t.upx2px(this.titleWidth)) / 2 + i + "px", 
                        e.width = t.upx2px(this.titleWidth) + "px", e;
                    },
                    navbarHeight: function() {
                        var t = "ios" == r.platform ? 44 : 48;
                        return this.height ? this.height : t;
                    }
                },
                created: function() {},
                methods: {
                    goBack: function() {
                        "function" == typeof this.customBack ? this.customBack.bind(this.$u.$parent.call(this))() : t.navigateBack();
                    },
                    goHome: function() {
                        t.reLaunch({
                            url: "/pages/index/index"
                        });
                    }
                }
            };
            e.default = i;
        }).call(this, n(2).default);
    },
    3819: function(t, e, n) {
        "use strict";
        n.r(e);
        var r = n(3820), i = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return r[t];
            });
        }(a);
        e.default = i.a;
    },
    3820: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-navbar/u-navbar-create-component", {
    "uview-ui/components/u-navbar/u-navbar-create-component": function(t, e, n) {
        n("2").createComponent(n(3814));
    }
}, [ [ "uview-ui/components/u-navbar/u-navbar-create-component" ] ] ]);