require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/register/faceAuthentication/faceAuthentication" ], {
    1485: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1486));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1486: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1487), o = t(1489);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(u);
        t(1491);
        var c = t(33), i = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        i.options.__file = "pages/personPages/register/faceAuthentication/faceAuthentication.vue", 
        n.default = i.exports;
    },
    1487: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1488);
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
    1488: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return u;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uForm: function() {
                    return t.e("uview-ui/components/u-form/u-form").then(t.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-form-item/u-form-item") ]).then(t.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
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
            this.$createElement;
            this._self._c;
        }, u = !1, c = [];
        o._withStripped = !0;
    },
    1489: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1490), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    1490: function(e, n, t) {
        "use strict";
        var r = t(4);
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var o = r(t(11));
        function u(e, n) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var r = Object.getOwnPropertySymbols(e);
                n && (r = r.filter(function(n) {
                    return Object.getOwnPropertyDescriptor(e, n).enumerable;
                })), t.push.apply(t, r);
            }
            return t;
        }
        function c(e) {
            for (var n = 1; n < arguments.length; n++) {
                var t = null != arguments[n] ? arguments[n] : {};
                n % 2 ? u(Object(t), !0).forEach(function(n) {
                    (0, o.default)(e, n, t[n]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : u(Object(t)).forEach(function(n) {
                    Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                });
            }
            return e;
        }
        var i = {
            name: "faceAuthentication",
            data: function() {
                return {
                    labelWidth: 240,
                    current: 0,
                    form: {
                        aac003: "余添",
                        aac002: "511324199407014519",
                        aac067: "17713787842"
                    },
                    faceUrl: "https://ssc.mohrss.gov.cn/main?_api_timestamp=1702612780734&security=Lri9XK%2BSXRh6%2Bcq6X4BgElykpOPcexNihmrQ2hlWCfR21KpagWf7LeORutR%2F%2FV8HM5La9Wm9WMNG%2BfxZt%2FDbRkke5xLe57FrEL%2F03B%2BIz3Qy2lAG5qvkZ6q7KuPQ8SxaVKXXsCghtAbg1YuRAylsOw%3D%3D&_api_name=get_token&api_access_key=df50d3d49ff04231842a02996cb79318&_api_signature=eAXkAR1qA0o9vQW24f3aqhLHPPE%3D&return_url=http%3A%2F%2F222.221.228.231%3A8083%2Feweixin%2FsaveDSB.jspx&_api_version=1.0.0&_api_access_key=df50d3d49ff04231842a02996cb79318"
                };
            },
            mounted: function() {},
            methods: {
                handleFace: function() {},
                handleBase: function() {
                    this.$utils.navigateTo("/pages/personPages/personInfo/personInfo");
                },
                handleNext: function() {
                    this.$appRequest.post({
                        url: "",
                        data: c({
                            method: "checkDSB"
                        }, this.form),
                        loadStyle: !0
                    }).then(function(e) {
                        var n = e.data.url;
                        window.location.href = n;
                    });
                }
            }
        };
        n.default = i;
    },
    1491: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1492), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    1492: function(e, n, t) {}
}, [ [ 1485, "common/runtime", "common/vendor" ] ] ]);