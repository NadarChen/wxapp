(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/tabBar-lgindex/tabBar-lgindex" ], {
    3697: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3698), a = t(3700);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(r);
        t(3702);
        var i = t(33), c = Object(i.default)(a.default, o.render, o.staticRenderFns, !1, null, "5fef5b78", null, !1, o.components, void 0);
        c.options.__file = "components/tabBar-lgindex/tabBar-lgindex.vue", n.default = c.exports;
    },
    3698: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3699);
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
    3699: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return a;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return r;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, i = [];
        a._withStripped = !0;
    },
    3700: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3701), a = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = a.a;
    },
    3701: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                name: "tabBar-lgindex",
                props: {
                    barType: {
                        type: [ Number, String ],
                        default: "U01"
                    },
                    current_menu: {
                        type: Number,
                        default: 0
                    }
                },
                computed: {
                    current: {
                        get: function() {
                            return this.current_menu;
                        },
                        set: function(e) {
                            return e;
                        }
                    }
                },
                watch: {
                    barType: {
                        immediate: !0,
                        handler: function(n) {
                            this.baseInfo = e.getStorageSync("userInfo"), this.init();
                        }
                    }
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc + "/lhygStatic/images",
                        baseInfo: {},
                        tabBarList: [],
                        oddJobTabBar: [ {
                            name: "找活",
                            icon: "/findJob/icon_find.png",
                            iconHover: "/findJob/icon_find_hover.png",
                            pagePath: "/pagesLhyg/pagesZh/findJob/findJob"
                        }, {
                            name: "工作记录",
                            icon: "/index/ic_home.png",
                            iconHover: "/index/ic_home_hover.png",
                            pagePath: "/pagesLhyg/pagesZh/workSheetManage/gdManage"
                        }, {
                            name: "个人中心",
                            icon: "/findJob/icon_mine.png",
                            iconHover: "/findJob/icon_mine_hover.png",
                            pagePath: "/pagesLhyg/personPages/personCenter/personCenter"
                        } ],
                        empTabBar: [ {
                            name: "工单管理",
                            icon: "/index/ic_home.png",
                            iconHover: "/index/ic_home_hover.png",
                            pagePath: "/pagesLhyg/pagesZg/orderManage/gdManage"
                        }, {
                            name: "工单发布",
                            pagePath: "/pagesLhyg/pagesZg/releaseWork/releaseWork",
                            isUp: 1
                        }, {
                            name: "单位中心",
                            icon: "/findJob/icon_mine.png",
                            iconHover: "/findJob/icon_mine_hover.png",
                            pagePath: "/pagesLhyg/personPages/personCenter/personCenter"
                        } ]
                    };
                },
                methods: {
                    init: function() {
                        return this.baseInfo ? "UT01" == this.barType && this.baseInfo.aac001 ? (console.log("个人"), 
                        this.tabBarList = this.oddJobTabBar, !0) : "UT02" == this.barType && this.baseInfo.aab001 ? (console.log("单位"), 
                        this.tabBarList = this.empTabBar, !0) : void 0 : (this.tabBarList = this.oddJobTabBar, 
                        this.$utils.showToast("未登录,请选择登录方式"), !1);
                    },
                    toPage: function(n, t) {
                        this.init(t) && (this.current = t, e.reLaunch({
                            url: n.pagePath
                        }));
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    3702: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3703), a = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = a.a;
    },
    3703: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/tabBar-lgindex/tabBar-lgindex-create-component", {
    "components/tabBar-lgindex/tabBar-lgindex-create-component": function(e, n, t) {
        t("2").createComponent(t(3697));
    }
}, [ [ "components/tabBar-lgindex/tabBar-lgindex-create-component" ] ] ]);