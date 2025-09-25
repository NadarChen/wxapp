(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/workSheet/employQrCode/employQrCode" ], {
    2620: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(2621));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2621: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2622), o = t(2624);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(2626);
        var c = t(33), i = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, "12dafc22", null, !1, r.components, void 0);
        i.options.__file = "pagesLhyg/workSheet/employQrCode/employQrCode.vue", n.default = i.exports;
    },
    2622: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2623);
        t.d(n, "render", function() {
            return r.render;
        }), t.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(n, "components", function() {
            return r.components;
        });
    },
    2623: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, n = (e.$createElement, e._self._c, e.getTimer());
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: n
                }
            });
        }, a = !1, c = [];
        o._withStripped = !0;
    },
    2624: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2625), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    2625: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        employQrCodeBg: this.$baseImgSrc + "/lhygStatic/images/work/employQrCodeBg.png",
                        codeSrc: "",
                        personList: {
                            aae707: this.$baseImgSrc + "/lhygStatic/images/work/panda.png"
                        },
                        customStyle: {
                            height: "88rpx",
                            marginTop: "20rpx",
                            background: "#0453F5"
                        }
                    };
                },
                onLoad: function() {},
                methods: {
                    getTimer: function() {
                        var e = new Date(), n = e.getHours();
                        n = n < 10 ? "0" + n : n;
                        var t = e.getMinutes();
                        t = t < 10 ? "0" + t : t;
                        var r = e.getSeconds();
                        return n + ":" + t + ":" + (r = r < 10 ? "0" + r : r);
                    },
                    refresh: function() {
                        this.codeSrc = "", e.request({
                            url: "https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=wx425ada52125f3711&secret=a486881cec4685e8061527e3110875d4",
                            data: {},
                            method: "get",
                            success: function(n) {
                                e.request({
                                    url: "https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=" + n.data.access_token,
                                    data: {
                                        scene: "000",
                                        page: ""
                                    },
                                    method: "POST",
                                    responseType: "arraybuffer",
                                    success: function(n) {
                                        var t = "data:image/png;base64," + e.arrayBufferToBase64(n.data);
                                        this.codeSrc = t.replace(/[\r\n]/g, "");
                                    },
                                    fail: function(e) {}
                                });
                            },
                            fail: function(e) {}
                        });
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    2626: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2627), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    2627: function(e, n, t) {}
}, [ [ 2620, "common/runtime", "common/vendor" ] ] ]);