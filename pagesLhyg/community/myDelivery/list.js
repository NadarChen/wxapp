(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/myDelivery/list" ], {
    2812: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2813));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2813: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2814), o = n(2816);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(c);
        n(2818);
        var r = n(33), i = Object(r.default)(o.default, a.render, a.staticRenderFns, !1, null, "36a9fe30", null, !1, a.components, void 0);
        i.options.__file = "pagesLhyg/community/myDelivery/list.vue", t.default = i.exports;
    },
    2814: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2815);
        n.d(t, "render", function() {
            return a.render;
        }), n.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(t, "components", function() {
            return a.components;
        });
    },
    2815: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return c;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uTag: function() {
                    return n.e("uview-ui/components/u-tag/u-tag").then(n.bind(null, 3474));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.list, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: e.tabList.find(function(e) {
                        return e.value === t.acc3a1;
                    })
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, c = !1, r = [];
        o._withStripped = !0;
    },
    2816: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2817), o = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = o.a;
    },
    2817: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(11));
            function c(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var i = {
                data: function() {
                    return {
                        scrollTopDistance: 0,
                        noData: !1,
                        list: [],
                        pageSize: 10,
                        pageNumber: 1,
                        pages: 0,
                        tabList: [ {
                            name: "全部",
                            value: ""
                        }, {
                            name: "待接单",
                            value: "0"
                        }, {
                            name: "已接单",
                            value: "1"
                        }, {
                            name: "已拒绝",
                            value: "2"
                        }, {
                            name: "已取消",
                            value: "3"
                        } ],
                        current: 0,
                        baseInfo: {},
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01s: "51",
                            acz01x: "幸福里抢单",
                            acz01p: "1",
                            acz01t: "6"
                        }
                    };
                },
                mounted: function() {
                    this.getElementPosition();
                },
                onLoad: function(t) {
                    this.baseInfo = e.getStorageSync("userInfo"), this.cz29Param.acz01q = this.baseInfo.aac001, 
                    this.cz29Param.acz01r = this.baseInfo.aac003;
                },
                onShow: function() {
                    this.init();
                },
                methods: {
                    init: function() {
                        this.pageNumber = 1, this.list = [], this.getData();
                    },
                    getElementPosition: function() {
                        var t = this;
                        e.createSelectorQuery().in(this).select("#scroll").boundingClientRect(function(e) {
                            e && (t.scrollTopDistance = e.top);
                        }).exec();
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "jy217_flex113",
                            pageNumber: this.pageNumber,
                            pageSize: this.pageSize,
                            aac001: this.baseInfo.aac001,
                            acc3a1: this.tabList[this.current].value
                        };
                        this.$appRequest.post({
                            data: r({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            var n = t.pageBean;
                            if (n) {
                                if (1 == e.pageNumber && 0 == n.total) return void (e.noData = !0);
                                e.noData = !1, e.pages = n.pages, e.list = e.list.concat(n.list), e.pageNumber++;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    handleScroll: function() {
                        this.pageNumber > this.pages ? this.$utils.showToast("没有更多了~") : this.getData();
                    },
                    tabChange: function(e) {
                        this.current = e, this.init();
                    },
                    toDetail: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/community/findJob/detail?item=" + encodeURIComponent(JSON.stringify(t))
                        });
                    },
                    handleCancel: function(t) {
                        var n = this;
                        e.showModal({
                            content: "是否确定撤销投递？",
                            success: function(a) {
                                if (a.confirm) {
                                    var o = {
                                        method: "jy217_flex160",
                                        acc3a0: t.acc3a0,
                                        acc3a1: "3"
                                    };
                                    n.$appRequest.post({
                                        data: o,
                                        loadStyle: !0
                                    }).then(function(t) {
                                        -1 == t.code ? n.$utils.showToast(t.message) : e.showModal({
                                            content: "撤销申请成功",
                                            showCancel: !1,
                                            success: function(e) {
                                                e.confirm && n.init();
                                            }
                                        });
                                    });
                                }
                            }
                        });
                    },
                    handleOk: function(t) {
                        var n = this, a = {
                            aac001: this.baseInfo.aac001,
                            aac003: this.baseInfo.aac003,
                            aac004: this.baseInfo.aac004,
                            acb501: this.baseInfo.aae005,
                            aab001: t.aab001,
                            acb2a0: t.acb2a0,
                            acb213: t.acb213,
                            method: "jy217_flex110",
                            acc3a0: t.acc3a0
                        };
                        this.$appRequest.post({
                            data: r({}, a),
                            loadStyle: !0
                        }).then(function(a) {
                            a.result ? (n.cz29Param.acz01u = t.acb2a0, n.cz29Param.acz01w = t.acb2a0, n.cz29Param.acz01v = t.acb213, 
                            n.cz29Param.method = "jy202_hrm109", n.$appStorage.addFootprint(n, n.cz29Param), 
                            e.showModal({
                                content: "投递成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && n.init();
                                }
                            })) : -1 == a.code && n.$utils.showToast(a.message);
                        });
                    }
                }
            };
            t.default = i;
        }).call(this, n(2).default);
    },
    2818: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2819), o = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = o.a;
    },
    2819: function(e, t, n) {}
}, [ [ 2812, "common/runtime", "common/vendor" ] ] ]);