require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitInfoList" ], {
    1804: function(n, t, e) {
        "use strict";
        (function(n, t) {
            var i = e(4);
            e(26), i(e(25));
            var o = i(e(1805));
            n.__webpack_require_UNI_MP_PLUGIN__ = e, t(o.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    1805: function(n, t, e) {
        "use strict";
        e.r(t);
        var i = e(1806), o = e(1808);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(n) {
            e.d(t, n, function() {
                return o[n];
            });
        }(u);
        e(1810);
        var r = e(33), a = Object(r.default)(o.default, i.render, i.staticRenderFns, !1, null, null, null, !1, i.components, void 0);
        a.options.__file = "pages/unitPages/unitCenter/unitInfoList.vue", t.default = a.exports;
    },
    1806: function(n, t, e) {
        "use strict";
        e.r(t);
        var i = e(1807);
        e.d(t, "render", function() {
            return i.render;
        }), e.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), e.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), e.d(t, "components", function() {
            return i.components;
        });
    },
    1807: function(n, t, e) {
        "use strict";
        var i;
        e.r(t), e.d(t, "render", function() {
            return o;
        }), e.d(t, "staticRenderFns", function() {
            return r;
        }), e.d(t, "recyclableRender", function() {
            return u;
        }), e.d(t, "components", function() {
            return i;
        });
        try {
            i = {
                uImage: function() {
                    return e.e("uview-ui/components/u-image/u-image").then(e.bind(null, 3145));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                }
            };
        } catch (n) {
            if (-1 === n.message.indexOf("Cannot find module") || -1 === n.message.indexOf(".vue")) throw n;
            console.error(n.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, u = !1, r = [];
        o._withStripped = !0;
    },
    1808: function(n, t, e) {
        "use strict";
        e.r(t);
        var i = e(1809), o = e.n(i);
        for (var u in i) [ "default" ].indexOf(u) < 0 && function(n) {
            e.d(t, n, function() {
                return i[n];
            });
        }(u);
        t.default = o.a;
    },
    1809: function(n, t, e) {
        "use strict";
        (function(n) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var e = {
                onLoad: function(t) {
                    this.baseInfo = n.getStorageSync("userInfo");
                },
                data: function() {
                    return {
                        baseInfo: {},
                        imgSrc: this.$baseImgSrc + "/static/images/unitInfo/"
                    };
                },
                methods: {
                    toUnitBaseInfoPage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/unitInfo");
                    },
                    toUnitPerkPage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/unitPerk");
                    },
                    toContactPage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/contactPerson");
                    },
                    toContactAddress: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/contactAddress");
                    },
                    toUnitIntroducePage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/unitIntroduce");
                    },
                    toUnitVideoPage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/unitVideo");
                    },
                    toUnitAddressPage: function() {
                        this.$utils.navigateTo("/pages/unitPages/unitCenter/unitAddress");
                    }
                }
            };
            t.default = e;
        }).call(this, e(2).default);
    },
    1810: function(n, t, e) {
        "use strict";
        e.r(t);
        var i = e(1811), o = e.n(i);
        for (var u in i) [ "default" ].indexOf(u) < 0 && function(n) {
            e.d(t, n, function() {
                return i[n];
            });
        }(u);
        t.default = o.a;
    },
    1811: function(n, t, e) {}
}, [ [ 1804, "common/runtime", "common/vendor" ] ] ]);