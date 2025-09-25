(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/organization/dataDetail" ], {
    2884: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var a = o(t(2885));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(a.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2885: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2886), a = t(2888);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(i);
        t(2890);
        var r = t(33), c = Object(r.default)(a.default, o.render, o.staticRenderFns, !1, null, "e0e15768", null, !1, o.components, void 0);
        c.options.__file = "pageSkill/organization/dataDetail.vue", n.default = c.exports;
    },
    2886: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2887);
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
    2887: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return a;
        }), t.d(n, "staticRenderFns", function() {
            return r;
        }), t.d(n, "recyclableRender", function() {
            return i;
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
        var a = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, r = [];
        a._withStripped = !0;
    },
    2888: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2889), a = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = a.a;
    },
    2889: function(e, n, t) {
        "use strict";
        (function(e, o) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var a = t(1110), i = {
                data: function() {
                    return {
                        baseImgUrl: a.organization.orgIcon6,
                        baseImgUrl1: a.organization.orgIcon7,
                        detailObj: {},
                        num: 0,
                        bdf100: "",
                        bdf002: "",
                        moreShow: !1
                    };
                },
                methods: {
                    loadMore: function() {
                        console.log("展开"), this.moreShow = !0;
                    },
                    loadFlod: function() {
                        console.log("收起"), this.moreShow = !1;
                    },
                    callHei: function(n) {
                        e.makePhoneCall({
                            phoneNumber: n
                        });
                    },
                    projectClick: function() {
                        this.$utils.navigateTo("/pageSkill/organization/projectDetail?bdf100=".concat(this.bdf100, "&bdf002=").concat(this.bdf002, "&name=").concat(this.detailObj.bdf008));
                    },
                    getDetail: function(n) {
                        var t = this;
                        o.request({
                            url: a.orgDetail,
                            method: "get",
                            data: {
                                bdf001: n
                            },
                            header: {
                                Connection: "keep-alive",
                                channelCode: "zpApplet",
                                "TERMINAL-JTOKEN": e.getStorageSync("xas-token")
                            },
                            success: function(e) {
                                t.detailObj = e.data.data;
                            },
                            fail: function(e) {
                                console.log("日志接口错误：", e);
                            }
                        });
                    },
                    getDetailNum: function(n, t) {
                        var i = this;
                        o.request({
                            url: a.detailNum,
                            method: "get",
                            data: {
                                bdf100: n,
                                pageIndex: 1,
                                pageSize: 4
                            },
                            header: {
                                Connection: "keep-alive",
                                channelCode: "zpApplet",
                                "TERMINAL-JTOKEN": e.getStorageSync("xas-token")
                            },
                            success: function(e) {
                                i.num = e.data.data.total;
                            },
                            fail: function(e) {
                                console.log("日志接口错误：", e);
                            }
                        });
                    }
                },
                onLoad: function(e) {
                    this.bdf100 = e.bdf100 ? e.bdf100 : void 0, this.bdf002 = e.bdf002 ? e.bdf002 : void 0, 
                    this.getDetail(e.bdf001), this.getDetailNum(e.bdf100, e.bdf002);
                }
            };
            n.default = i;
        }).call(this, t(2).default, t(1).default);
    },
    2890: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(2891), a = t.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(i);
        n.default = a.a;
    },
    2891: function(e, n, t) {}
}, [ [ 2884, "common/runtime", "common/vendor" ] ] ]);