(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/my/message" ], {
    350: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var s = o(t(351));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(s.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    351: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(352), s = t(354);
        for (var r in s) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return s[e];
            });
        }(r);
        t(356);
        var a = t(33), i = Object(a.default)(s.default, o.render, o.staticRenderFns, !1, null, "f8e139b0", null, !1, o.components, void 0);
        i.options.__file = "pagesJs/student/my/message.vue", n.default = i.exports;
    },
    352: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(353);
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
    353: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return s;
        }), t.d(n, "staticRenderFns", function() {
            return a;
        }), t.d(n, "recyclableRender", function() {
            return r;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var s = function() {
            var e = this, n = (e.$createElement, e._self._c, e.__map(e.newsList, function(n, t) {
                return {
                    $orig: e.__get_orig(n),
                    m0: n.bac088 && "" !== n.bac088 && null !== n.bac088 && 0 === Number(n.bac088)
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: n
                }
            });
        }, r = !1, a = [];
        s._withStripped = !0;
    },
    354: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(355), s = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = s.a;
    },
    355: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        newsList: [],
                        newsSrc01: this.$baseImgTwoSrc + "/images/stu-messages-icon01.png",
                        isNull: !1,
                        nullSrc02: this.$baseImgTwoSrc + "/images/stu-null-icon02.png",
                        queryPm: {
                            bdc067: ""
                        }
                    };
                },
                onReachBottom: function() {
                    console.log("触底啦");
                },
                onLoad: function() {},
                onShow: function() {
                    this.queryPm.bdc067 = e.getStorageSync("roleObj").userAccount, this.showListPgae();
                },
                methods: {
                    showListPgae: function() {
                        var e = this;
                        this.newsList = [], console.log(this.queryPm, "this.queryPm群---------------"), this.$appRequest.post({
                            url: "/app-api/approval/message/List",
                            data: this.queryPm,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            console.log(n, "res----------------------------------"), "0" === n.appcode && (n.data && null !== n.data && n.data.length > 0 ? e.newsList = n.data : e.isNull = !0, 
                            console.log(e.newsList, "newsList--------------------"));
                        });
                    },
                    lookPage: function(e) {
                        this.$utils.navigateTo("/pagesJs/student/my/messageDetails?bae111=" + e.bae111);
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    356: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(357), s = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = s.a;
    },
    357: function(e, n, t) {}
}, [ [ 350, "common/runtime", "common/vendor" ] ] ]);