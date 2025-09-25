(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/findJob/list" ], {
    2796: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2797));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2797: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2798), o = n(2800);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        n(2802);
        var i = n(33), c = Object(i.default)(o.default, a.render, a.staticRenderFns, !1, null, "d9403784", null, !1, a.components, void 0);
        c.options.__file = "pagesLhyg/community/findJob/list.vue", t.default = c.exports;
    },
    2798: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2799);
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
    2799: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uDropdown: function() {
                    return n.e("uview-ui/components/u-dropdown/u-dropdown").then(n.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return n.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(n.bind(null, 3460));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uTag: function() {
                    return n.e("uview-ui/components/u-tag/u-tag").then(n.bind(null, 3474));
                },
                ytAddress: function() {
                    return n.e("components/yt-address/yt-address").then(n.bind(null, 3467));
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
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.filterArr.acb2a1 ? e.getAcbDesc(e.filterArr.acb2a1, e.options2) : null), n = e.filterArr.acb2a4 ? e.getAcbDesc(e.filterArr.acb2a4, e.options3) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: t,
                    m1: n
                }
            });
        }, r = !1, i = [];
        o._withStripped = !0;
    },
    2800: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2801), o = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = o.a;
    },
    2801: function(e, t, n) {
        "use strict";
        (function(e, a) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = o(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function c(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        keyword: "",
                        scrollTopDistance: 0,
                        noData: !1,
                        list: [],
                        pageSize: 10,
                        pageNumber: 1,
                        pages: 0,
                        acb215Title: "",
                        filterArr: {
                            acb215: "",
                            acb2a1: "",
                            acb2a4: ""
                        },
                        options2: [],
                        options3: [ {
                            label: "不限",
                            value: ""
                        }, {
                            label: "小时结",
                            value: "0"
                        }, {
                            label: "日结",
                            value: "1"
                        }, {
                            label: "周结",
                            value: "2"
                        }, {
                            label: "月结",
                            value: "3"
                        }, {
                            label: "完工结",
                            value: "4"
                        } ],
                        userInfo: {}
                    };
                },
                mounted: function() {
                    this.getElementPosition();
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo");
                    var t = e.getStorageSync("jobListLG") || [];
                    t.unshift({
                        label: "不限",
                        value: ""
                    }), this.options2 = t, this.fngetMylocation();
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
                    fngetMylocation: function() {
                        var e = this;
                        a.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                a.request({
                                    url: "https://apis.map.qq.com/ws/geocoder/v1/?location=" + t.latitude + "," + t.longitude + "&key=" + e.$QQMapKey,
                                    success: function(t) {
                                        console.log(t, "location");
                                        var n = t.data.result.ad_info;
                                        e.filterArr.acb215 = n.adcode ? n.adcode + "000000" : "", e.acb215Title = n.district ? n.district : "", 
                                        e.init();
                                    }
                                });
                            }
                        });
                    },
                    init: function() {
                        this.pages = 0, this.pageNumber = 1, this.list = [], this.getData();
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "jy221_flex121",
                            pageNumber: this.pageNumber,
                            pageSize: this.pageSize,
                            acb215: this.filterArr.acb215,
                            acb2a1: this.filterArr.acb2a1,
                            acb2a4: this.filterArr.acb2a4,
                            acb213: this.keyword,
                            acb01h: "1",
                            aae100: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: c({}, t),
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
                    openDropdown: function(e) {
                        0 == e && (this.$refs.address.showAddress = !0);
                    },
                    confirmAddress: function(e) {
                        this.filterArr.acb215 = e.areaid ? e.areaid : "", this.acb215Title = e.areaname ? e.areaname : "", 
                        this.$refs.uDropdown.close(), this.init();
                    },
                    getAcbDesc: function(e, t) {
                        return t.find(function(t) {
                            return t.value === e;
                        }).label;
                    },
                    toDetail: function(t) {
                        e.navigateTo({
                            url: "/pagesLhyg/community/findJob/detail?item=" + encodeURIComponent(JSON.stringify(t))
                        });
                    },
                    applicationJob: function(e) {
                        var t = this, n = {
                            aac001: this.userInfo.aac001,
                            aac003: this.userInfo.aac003,
                            aac004: this.userInfo.aac004,
                            acb501: this.userInfo.aae005,
                            aab001: e.aab001 ? e.aab001 : "",
                            acb2a0: e.acb2a0,
                            acb213: e.acb213 ? e.acb213 : "",
                            method: "jy217_flex110",
                            acc3a0: e.acc3a0 ? e.acc3a0 : ""
                        };
                        this.$appRequest.post({
                            data: c({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? t.$utils.showModal("提示", e.message, !1, function(e) {}) : t.$utils.showModal("提示", "抢单成功，待对方确认！", !1, function(e) {
                                t.getData();
                            });
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default, n(1).default);
    },
    2802: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2803), o = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = o.a;
    },
    2803: function(e, t, n) {}
}, [ [ 2796, "common/runtime", "common/vendor" ] ] ]);