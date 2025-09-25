require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/videoInterview/videoInterview" ], {
    2067: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(2068));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2068: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2069), r = t(2071);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        t(2073);
        var a = t(33), c = Object(a.default)(r.default, o.render, o.staticRenderFns, !1, null, "3aed4b97", null, !1, o.components, void 0);
        c.options.__file = "pages/unitPages/videoInterview/videoInterview.vue", n.default = c.exports;
    },
    2069: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2070);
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
    2070: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return a;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                ytNone: function() {
                    return t.e("components/yt-none/yt-none").then(t.bind(null, 3355));
                },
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
            this.$createElement;
            this._self._c;
        }, i = !1, a = [];
        r._withStripped = !0;
    },
    2071: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2072), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2072: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                onLoad: function(n) {
                    var t = e.getStorageSync("userInfo");
                    t.aab001 ? (this.aab001 = t.aab001, this.fnQueryList()) : this.$utils.navigateTo("/pages/personPages/logins/loginAccount/loginAccount");
                },
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgSrc,
                        inviteList: [],
                        aab001: "",
                        currentPage: "1",
                        pageSize: "8",
                        pageTotal: 0,
                        showNone: !1,
                        template: "1v1",
                        debugMode: !1,
                        cloudenv: "PRO"
                    };
                },
                methods: {
                    handleChat: function(n) {
                        var t = "/pages/trtc/pages/room/room?roomID=".concat(n.adz210, "&template=").concat(this.template, "&debugMode=").concat(this.debugMode, "&cloudenv=").concat(this.cloudenv, "&userID=").concat(this.aab001);
                        e.navigateTo({
                            url: t
                        });
                    },
                    addMore: function() {
                        this.currentPage > this.pageTotal ? this.$utils.commonTipsModel("没有更多数据了") : this.fnQueryList();
                    },
                    fnQueryList: function() {
                        var e = this, n = {
                            method: "queryVideoInterview"
                        };
                        n.aab001 = this.aab001, n.currentPage = this.currentPage, n.pageSize = this.pageSize, 
                        this.$utils.request(n, function(n) {
                            if ("-1" === n.code) e.$utils.showToast("调用服务异常"); else {
                                var t = JSON.parse(n.data.list);
                                t && t.length > 0 ? (e.pageTotal = t.total, e.inviteList = t) : e.showNone = !0;
                            }
                        });
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    2073: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2074), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2074: function(e, n, t) {}
}, [ [ 2067, "common/runtime", "common/vendor" ] ] ]);