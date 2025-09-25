(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/organization/index" ], {
    2868: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var i = t(4);
            t(26), i(t(25));
            var o = i(t(2869));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2869: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2870), o = t(2872);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(r);
        t(2874);
        var a = t(33), c = Object(a.default)(o.default, i.render, i.staticRenderFns, !1, null, "d842679e", null, !1, i.components, void 0);
        c.options.__file = "pageSkill/organization/index.vue", e.default = c.exports;
    },
    2870: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2871);
        t.d(e, "render", function() {
            return i.render;
        }), t.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), t.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), t.d(e, "components", function() {
            return i.components;
        });
    },
    2871: function(n, e, t) {
        "use strict";
        var i;
        t.r(e), t.d(e, "render", function() {
            return o;
        }), t.d(e, "staticRenderFns", function() {
            return a;
        }), t.d(e, "recyclableRender", function() {
            return r;
        }), t.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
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
        }, r = !1, a = [];
        o._withStripped = !0;
    },
    2872: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2873), o = t.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return i[n];
            });
        }(r);
        e.default = o.a;
    },
    2873: function(n, e, t) {
        "use strict";
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        var i = t(1110), o = {
            data: function() {
                return {
                    cardList: [ {
                        id: 1,
                        label: "按职业寻找",
                        img: i.organization.orgIcon1,
                        type: "job"
                    }, {
                        id: 2,
                        label: "按机构寻找",
                        img: i.organization.orgIcon2,
                        type: "organization"
                    }, {
                        id: 3,
                        label: "按范围寻找",
                        img: i.organization.orgIcon3,
                        type: "range"
                    } ]
                };
            },
            methods: {
                cardClick: function(n) {
                    switch (n.type) {
                      case "job":
                        this.$utils.navigateTo("/pageSkill/organization/listData?type=job");
                        break;

                      case "organization":
                        this.$utils.navigateTo("/pageSkill/organization/listData?type=organization");
                        break;

                      case "range":
                        this.$utils.navigateTo("/pageSkill/organization/listData?type=range");
                    }
                }
            }
        };
        e.default = o;
    },
    2874: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2875), o = t.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return i[n];
            });
        }(r);
        e.default = o.a;
    },
    2875: function(n, e, t) {}
}, [ [ 2868, "common/runtime", "common/vendor" ] ] ]);