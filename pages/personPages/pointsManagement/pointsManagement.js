require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/pointsManagement/pointsManagement" ], {
    1780: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(1781));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1781: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1782), r = n(1784);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(a);
        n(1786);
        var i = n(33), c = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, "5d467726", null, !1, o.components, void 0);
        c.options.__file = "pages/personPages/pointsManagement/pointsManagement.vue", t.default = c.exports;
    },
    1782: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1783);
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
    1783: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return a;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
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
        }, a = !1, i = [];
        r._withStripped = !0;
    },
    1784: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1785), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    1785: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = o(n(11));
            function a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? a(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                name: "pointsManagement",
                data: function() {
                    return {
                        total: 0,
                        scrollTopDistance: 0,
                        noData: !1,
                        poinsList: [],
                        userInfo: {},
                        baseImgUrl: this.$baseImgSrc
                    };
                },
                mounted: function() {
                    this.getElementPosition();
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.getData(), this.getList();
                },
                methods: {
                    getElementPosition: function() {
                        var t = this;
                        e.createSelectorQuery().in(this).select("#scroll").boundingClientRect(function(e) {
                            e && (t.scrollTopDistance = e.top);
                        }).exec();
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "queryAccountPointById"
                        };
                        this.userInfo.aac001 && (t.aac001 = this.userInfo.aac001, t.ace826 = "1"), this.userInfo.aab001 && (t.aab001 = this.userInfo.aab001, 
                        t.ace826 = "2"), this.$appRequest.post({
                            data: i({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            var n = t.ce2mPO;
                            n ? e.total = n.ace828 : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    getList: function() {
                        var e = this, t = {
                            method: "pointAcquisitionRecord"
                        };
                        this.userInfo.aac001 && (t.aac001 = this.userInfo.aac001), this.userInfo.aab001 && (t.aab001 = this.userInfo.aab001), 
                        this.$appRequest.post({
                            data: i({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            e.poinsList = t.ce2nVO || [], e.noData = 0 == e.poinsList.length;
                        });
                    },
                    handleScroll: function() {}
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    1786: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1787), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    1787: function(e, t, n) {}
}, [ [ 1780, "common/runtime", "common/vendor" ] ] ]);