(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/examinee/myInfo/myInfo" ], {
    2988: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(2989));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2989: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2990), r = t(2992);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(i);
        t(2994);
        var u = t(33), c = Object(u.default)(r.default, o.render, o.staticRenderFns, !1, null, "b848de82", null, !1, o.components, void 0);
        c.options.__file = "pageSkill/examinee/myInfo/myInfo.vue", n.default = c.exports;
    },
    2990: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2991);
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
    2991: function(e, n, t) {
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
                uCellGroup: function() {
                    return t.e("uview-ui/components/u-cell-group/u-cell-group").then(t.bind(null, 3716));
                },
                uCellItem: function() {
                    return t.e("uview-ui/components/u-cell-item/u-cell-item").then(t.bind(null, 3723));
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
        }, i = !1, u = [];
        r._withStripped = !0;
    },
    2992: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2993), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2993: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = t(1110), r = {
                data: function() {
                    return {
                        avatar: o.examPlan.avatar,
                        info: {}
                    };
                },
                onLoad: function(n) {
                    var t = e.getStorageSync("codeCacheMap");
                    this.info = JSON.parse(decodeURIComponent(n.info)), this.info.sex = (0, o.getLabel)(t.AAC004, this.info.aac004), 
                    this.info.idType = (0, o.getLabel)(t.AAC058, this.info.aac043), console.log(this.info, "this.info1");
                }
            };
            n.default = r;
        }).call(this, t(2).default);
    },
    2994: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2995), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = r.a;
    },
    2995: function(e, n, t) {}
}, [ [ 2988, "common/runtime", "common/vendor" ] ] ]);