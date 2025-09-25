(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/workSheet/basicInfo/basicInfo" ], {
    2612: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var r = o(t(2613));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2613: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2614), r = t(2616);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(c);
        t(2618);
        var i = t(33), u = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, "536ba169", null, !1, o.components, void 0);
        u.options.__file = "pagesLhyg/workSheet/basicInfo/basicInfo.vue", n.default = u.exports;
    },
    2614: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2615);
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
    2615: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return c;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uRadioGroup: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(t.bind(null, 3255));
                },
                uRadio: function() {
                    return t.e("uview-ui/components/u-radio/u-radio").then(t.bind(null, 3262));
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
        var r = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, i = [];
        r._withStripped = !0;
    },
    2616: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2617), r = t.n(o);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(c);
        n.default = r.a;
    },
    2617: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        n.default = {
            data: function() {
                return {
                    sexList: [ "男", "女" ],
                    sexValue: "男",
                    identityList: [ "求职人员", "用人单位" ],
                    identityValue: "求职人员",
                    customStyle1: {
                        height: "89rpx",
                        marginTop: "80rpx"
                    },
                    customStyle: {
                        height: "89rpx",
                        marginTop: "40rpx",
                        background: "#EFF1F3",
                        borderColor: "#EFF1F3"
                    },
                    tagList: [ {
                        checked: !0,
                        name: "家庭保洁"
                    }, {
                        checked: !0,
                        name: "上门维修"
                    }, {
                        checked: !1,
                        name: "家电清洁"
                    }, {
                        checked: !1,
                        name: "上门美业"
                    }, {
                        checked: !1,
                        name: "搬家货运"
                    }, {
                        checked: !1,
                        name: "保姆月嫂"
                    }, {
                        checked: !1,
                        name: "车主服务"
                    }, {
                        checked: !1,
                        name: "其他服务"
                    } ]
                };
            },
            methods: {
                radioClick: function(e, n) {},
                identityClick: function(e, n) {},
                checkboxClick: function(e) {
                    this.tagList[e].checked = !this.tagList[e].checked;
                },
                handleApply: function() {},
                notFilled: function() {}
            }
        };
    },
    2618: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2619), r = t.n(o);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(c);
        n.default = r.a;
    },
    2619: function(e, n, t) {}
}, [ [ 2612, "common/runtime", "common/vendor" ] ] ]);