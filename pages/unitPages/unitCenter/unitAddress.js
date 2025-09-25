require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitAddress" ], {
    1844: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(1845));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1845: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1846), r = t(1848);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        t(1850);
        var c = t(33), u = Object(c.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        u.options.__file = "pages/unitPages/unitCenter/unitAddress.vue", n.default = u.exports;
    },
    1846: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1847);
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
    1847: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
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
        }, a = !1, c = [];
        r._withStripped = !0;
    },
    1848: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1849), r = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = r.a;
    },
    1849: function(e, n, t) {
        "use strict";
        var o = t(4);
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0, o(t(110));
        var r = {
            data: function() {
                return {
                    customStyle: {
                        color: "#999999"
                    },
                    address: "",
                    acb263: "",
                    acb262: "",
                    acb261: "",
                    acb264: "1"
                };
            },
            onShow: function() {
                location && (this.address = location.address + location.name, this.acb262 = location.longitude, 
                this.acb263 = location.latitude, this.acb261 = this.address, this.updateAddress());
            },
            onUnload: function() {},
            methods: {
                updateAddress: function(e) {
                    var n = this;
                    this.$appRequest.post({
                        url: this.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            methodName: "saveAddrMsg",
                            acb263: n.acb263,
                            acb262: n.acb262,
                            acb261: n.acb261,
                            acb264: n.acb264
                        },
                        loadStyle: !0
                    }).then(function(e) {
                        e.data && e.data.resultData && e.data.resultData.data ? "true" == e.data.resultData.data.success ? n.$utils.showToast("公司定位地址已更新") : n.$utils.commonTipsModel("修改公司定位信息失败") : n.$utils.commonTipsModel("修改公司定位信息失败");
                    });
                }
            }
        };
        n.default = r;
    },
    1850: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1851), r = t.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        n.default = r.a;
    },
    1851: function(e, n, t) {}
}, [ [ 1844, "common/runtime", "common/vendor" ] ] ]);