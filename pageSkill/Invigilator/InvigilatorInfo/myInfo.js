(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/Invigilator/InvigilatorInfo/myInfo" ], {
    3108: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(3109));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    3109: function(n, e, t) {
        "use strict";
        t.r(e);
        var o = t(3110), r = t(3112);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return r[n];
            });
        }(i);
        t(3114);
        var c = t(33), u = Object(c.default)(r.default, o.render, o.staticRenderFns, !1, null, "8b9acf96", null, !1, o.components, void 0);
        u.options.__file = "pageSkill/Invigilator/InvigilatorInfo/myInfo.vue", e.default = u.exports;
    },
    3110: function(n, e, t) {
        "use strict";
        t.r(e);
        var o = t(3111);
        t.d(e, "render", function() {
            return o.render;
        }), t.d(e, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(e, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(e, "components", function() {
            return o.components;
        });
    },
    3111: function(n, e, t) {
        "use strict";
        var o;
        t.r(e), t.d(e, "render", function() {
            return r;
        }), t.d(e, "staticRenderFns", function() {
            return c;
        }), t.d(e, "recyclableRender", function() {
            return i;
        }), t.d(e, "components", function() {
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
        } catch (n) {
            if (-1 === n.message.indexOf("Cannot find module") || -1 === n.message.indexOf(".vue")) throw n;
            console.error(n.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, c = [];
        r._withStripped = !0;
    },
    3112: function(n, e, t) {
        "use strict";
        t.r(e);
        var o = t(3113), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(i);
        e.default = r.a;
    },
    3113: function(n, e, t) {
        "use strict";
        (function(n) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = t(1110), r = {
                data: function() {
                    return {
                        avatar: o.examPlan.avatar,
                        info: {}
                    };
                },
                onLoad: function(e) {
                    var t = n.getStorageSync("codeCacheMap");
                    this.info = JSON.parse(decodeURIComponent(e.info)), this.info.sex = (0, o.getLabel)(t.AAC004, this.info.aac004), 
                    this.info.idType = (0, o.getLabel)(t.AAC058, this.info.aac043), console.log(this.info, "this.info");
                }
            };
            e.default = r;
        }).call(this, t(2).default);
    },
    3114: function(n, e, t) {
        "use strict";
        t.r(e);
        var o = t(3115), r = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(i);
        e.default = r.a;
    },
    3115: function(n, e, t) {}
}, [ [ 3108, "common/runtime", "common/vendor" ] ] ]);