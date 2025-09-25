(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/workOrder/list" ], {
    2828: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(2829));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2829: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2830), i = n(2832);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        n(2834);
        var a = n(33), u = Object(a.default)(i.default, o.render, o.staticRenderFns, !1, null, "4f165da5", null, !1, o.components, void 0);
        u.options.__file = "pagesLhyg/community/workOrder/list.vue", t.default = u.exports;
    },
    2830: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2831);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    2831: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uTag: function() {
                    return n.e("uview-ui/components/u-tag/u-tag").then(n.bind(null, 3474));
                },
                uDropdown: function() {
                    return n.e("uview-ui/components/u-dropdown/u-dropdown").then(n.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return n.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(n.bind(null, 3460));
                },
                tabBarXflIndex: function() {
                    return n.e("components/tabBar-xflIndex/tabBar-xflIndex").then(n.bind(null, 3758));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.list, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: e.tabList.find(function(e) {
                        return e.value === t.acb2b7;
                    })
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, r = !1, a = [];
        i._withStripped = !0;
    },
    2832: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2833), i = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = i.a;
    },
    2833: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = o(n(11));
            function r(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function a(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? r(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        userInfo: {},
                        keyword: "",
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
                            name: "进行中",
                            value: "0"
                        }, {
                            name: "已完成",
                            value: "1"
                        }, {
                            name: "未完成",
                            value: "2"
                        } ],
                        current: 0,
                        aae707: ""
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.getElementPosition();
                },
                onShow: function() {
                    this.init();
                },
                methods: {
                    getElementPosition: function() {
                        var t = this;
                        e.createSelectorQuery().in(this).select("#scroll").boundingClientRect(function(e) {
                            e && (t.scrollTopDistance = e.top + 80);
                        }).exec();
                    },
                    init: function() {
                        this.pages = 0, this.pageNumber = 1, this.list = [], this.getData();
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "jy217_flex158",
                            pageNumber: this.pageNumber,
                            pageSize: this.pageSize,
                            aac001: this.userInfo.aac001,
                            acb2b7: this.tabList[this.current].value,
                            aae100: "1",
                            bcb01e: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: a({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t) {
                                if (1 == e.pageNumber && 0 == t.pageBean.total) return void (e.noData = !0);
                                e.noData = !1, e.pages = t.pageBean.pages, e.list = e.list.concat(t.pageBean.list), 
                                e.pageNumber++;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    handleScroll: function() {
                        this.pageNumber > this.pages ? this.$utils.showToast("没有更多了~") : this.getData();
                    },
                    handleSearch: function() {
                        this.init();
                    },
                    tabChange: function(e) {
                        this.current = e, this.init();
                    },
                    toDetail: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/community/findJob/detail?item=" + encodeURIComponent(JSON.stringify(t))
                        });
                    },
                    toFeedBack: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/community/workOrder/feedBack?item=" + encodeURIComponent(JSON.stringify(t))
                        });
                    },
                    priPdf: function(t) {
                        var n = {
                            method: "jy217_flex233",
                            acb2b0: t.acb2b0
                        }, o = this;
                        e.showModal({
                            title: "下载提示",
                            content: "是否下载并打开灵活用工用户协议合同?",
                            success: function(t) {
                                t.confirm && (e.showLoading({
                                    title: "系统正在下载中"
                                }), o.$appRequest.post({
                                    data: n,
                                    loadStyle: !0
                                }).then(function(t) {
                                    t.result && t.result.aae707 ? (o.webSrc = o.$downloadUrl + t.result.aae707, o.aae707 = t.result.aae707, 
                                    e.downloadFile({
                                        url: o.webSrc,
                                        success: function(t) {
                                            var n = t.tempFilePath;
                                            e.showLoading({
                                                title: "正在打开..."
                                            }), e.openDocument({
                                                fileType: "pdf",
                                                filePath: n,
                                                showMenu: !0,
                                                success: function(e) {},
                                                fail: function(e) {},
                                                complete: function(t) {
                                                    e.hideLoading();
                                                }
                                            });
                                        },
                                        fail: function(e) {},
                                        complete: function(t) {
                                            e.hideLoading();
                                        }
                                    })) : -1 == t.code && o.$utils.commonTipsModel(t.message);
                                }));
                            }
                        });
                    },
                    toEvaluate: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/community/workOrder/evaluate?item=" + encodeURIComponent(JSON.stringify(t))
                        });
                    }
                }
            };
            t.default = u;
        }).call(this, n(2).default);
    },
    2834: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2835), i = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = i.a;
    },
    2835: function(e, t, n) {}
}, [ [ 2828, "common/runtime", "common/vendor" ] ] ]);