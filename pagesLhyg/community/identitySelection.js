(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/identitySelection" ], {
    2676: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(2677));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2677: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2678), o = t(2680);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(c);
        t(2682);
        var i = t(33), s = Object(i.default)(o.default, r.render, r.staticRenderFns, !1, null, "7dc18289", null, !1, r.components, void 0);
        s.options.__file = "pagesLhyg/community/identitySelection.vue", n.default = s.exports;
    },
    2678: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2679);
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
    2679: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return c;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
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
        }, c = !1, i = [];
        o._withStripped = !0;
    },
    2680: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2681), o = t.n(r);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(c);
        n.default = o.a;
    },
    2681: function(e, n, t) {
        "use strict";
        (function(e) {
            var r = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = r(t(11));
            function c(e, n) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    n && (r = r.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })), t.push.apply(t, r);
                }
                return t;
            }
            function i(e) {
                for (var n = 1; n < arguments.length; n++) {
                    var t = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? c(Object(t), !0).forEach(function(n) {
                        (0, o.default)(e, n, t[n]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : c(Object(t)).forEach(function(n) {
                        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        userInfo: {},
                        baseImgUrl: this.$baseImgSrc,
                        list: [ {
                            name: "社区管理员",
                            bgUrl: this.$baseImgSrc + "/static/images/human_bg1.png",
                            url: "/pagesLhyg/community/personalCenter?identity=1"
                        }, {
                            name: "基地组长",
                            bgUrl: this.$baseImgSrc + "/static/images/human_bg2.png",
                            url: "/pagesLhyg/community/personalCenter?identity=2"
                        }, {
                            name: "务工人员",
                            bgUrl: this.$baseImgSrc + "/static/images/human_bg3.png",
                            url: "/pagesLhyg/community/findJob/list?identity=3"
                        } ]
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo");
                },
                methods: {
                    toOtherPage: function(n, t) {
                        var r = this;
                        if (n.url) {
                            var o = {
                                method: 0 == t ? "jy221_flex151" : 1 == t ? "jy221_flex152" : "jy221_flex153",
                                aac001: this.userInfo.aac001
                            };
                            this.$appRequest.post({
                                data: i({}, o),
                                loadStyle: !0
                            }).then(function(o) {
                                if (-1 == o.code) r.$utils.showToast(o.message); else {
                                    var c = o.result, i = 0 == t ? "1" : 1 == t ? "2" : "4";
                                    if (r.userInfo.bcb01d = i, e.setStorageSync("userInfo", r.userInfo), c && c != {}) r.userInfo.bcb2n0 = c.bcb2n0, 
                                    "1" == i ? r.userInfo.bcb01a = c.bcb01a : "2" == i && (r.userInfo.bcb2p0 = c.bcb2p0, 
                                    r.userInfo.bcb01c = c.bcb01c), e.setStorageSync("userInfo", r.userInfo), e.navigateTo({
                                        url: n.url
                                    }); else {
                                        if (2 != t) return void r.$utils.showToast("当前人员不符合该身份");
                                        e.showModal({
                                            content: "当前人员不符合该身份，是否新增求职意向并认证身份",
                                            showCancel: !0,
                                            success: function(n) {
                                                n.confirm && e.navigateTo({
                                                    url: "/pagesLhyg/community/jobIntention"
                                                });
                                            }
                                        });
                                    }
                                }
                            });
                        } else this.$utils.showToast("开发中，敬请期待！");
                    }
                }
            };
            n.default = s;
        }).call(this, t(2).default);
    },
    2682: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(2683), o = t.n(r);
        for (var c in r) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(c);
        n.default = o.a;
    },
    2683: function(e, n, t) {}
}, [ [ 2676, "common/runtime", "common/vendor" ] ] ]);