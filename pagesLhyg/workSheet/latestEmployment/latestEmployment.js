(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/workSheet/latestEmployment/latestEmployment" ], {
    2572: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var a = t(4);
            t(26), a(t(25));
            var c = a(t(2573));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2573: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(2574), c = t(2576);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return c[e];
            });
        }(o);
        t(2578);
        var i = t(33), r = Object(i.default)(c.default, a.render, a.staticRenderFns, !1, null, "700c5562", null, !1, a.components, void 0);
        r.options.__file = "pagesLhyg/workSheet/latestEmployment/latestEmployment.vue", 
        n.default = r.exports;
    },
    2574: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(2575);
        t.d(n, "render", function() {
            return a.render;
        }), t.d(n, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return a.recyclableRender;
        }), t.d(n, "components", function() {
            return a.components;
        });
    },
    2575: function(e, n, t) {
        "use strict";
        var a;
        t.r(n), t.d(n, "render", function() {
            return c;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {
            return a;
        });
        try {
            a = {
                uSection: function() {
                    return t.e("uview-ui/components/u-section/u-section").then(t.bind(null, 3676));
                },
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
        var c = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, i = [];
        c._withStripped = !0;
    },
    2576: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(2577), c = t.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        n.default = c.a;
    },
    2577: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        n.default = {
            name: "employment-demand",
            data: function() {
                return {
                    chooseCity: "全乌鲁木齐",
                    demandList: [ {
                        acb213: "普工技术员库管保安",
                        acb605: "成都市-锦江区",
                        acb00w: "1300-1800元",
                        acb2a4: "月结",
                        aae163: "2023-03-06",
                        describe: "承接各种类型的货物库管保安工作人员",
                        aae707: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait1.png",
                        acb2a7: "个人发布",
                        occupation: "老板",
                        aac003: "唐先生"
                    }, {
                        acb213: "温江区招聘日常保洁环卫工人",
                        acb605: "成都市-锦江区",
                        acb00w: "150元",
                        acb2a4: "日结",
                        aae163: "2023-03-06",
                        describe: "成都市市政道路的日常保洁工作，需要16人",
                        aae707: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait2.png",
                        acb2a7: "单位发布",
                        occupation: "人力资源部HR",
                        aac003: "朱女士",
                        aab004: "成都市人力资源管理有限公司"
                    }, {
                        acb213: "温江区招聘日常保洁环卫工人",
                        acb605: "成都市-锦江区",
                        acb00w: "150元",
                        acb2a4: "日结",
                        aae163: "2023-03-06",
                        describe: "成都市市政道路的日常保洁工作，需要16人",
                        aae707: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait2.png",
                        acb2a7: "单位发布",
                        occupation: "人力资源部HR",
                        aac003: "朱女士",
                        aab004: "成都市人力资源管理有限公司"
                    }, {
                        acb213: "温江区招聘日常保洁环卫工人",
                        acb605: "成都市-锦江区",
                        acb00w: "150元",
                        acb2a4: "日结",
                        aae163: "2023-03-06",
                        describe: "成都市市政道路的日常保洁工作，需要16人",
                        aae707: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait2.png",
                        acb2a7: "单位发布",
                        occupation: "人力资源部HR",
                        aac003: "朱女士",
                        aab004: "成都市人力资源管理有限公司"
                    }, {
                        acb213: "温江区招聘日常保洁环卫工人",
                        acb605: "成都市-锦江区",
                        acb00w: "150元",
                        acb2a4: "日结",
                        aae163: "2023-03-06",
                        describe: "成都市市政道路的日常保洁工作，需要16人",
                        aae707: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait2.png",
                        acb2a7: "单位发布",
                        occupation: "人力资源部HR",
                        aac003: "朱女士",
                        aab004: "成都市人力资源管理有限公司"
                    } ]
                };
            },
            methods: {
                selectMore: function() {},
                addMore: function() {
                    this.$utils.showToast("我是有底线的~");
                }
            }
        };
    },
    2578: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(2579), c = t.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        n.default = c.a;
    },
    2579: function(e, n, t) {}
}, [ [ 2572, "common/runtime", "common/vendor" ] ] ]);