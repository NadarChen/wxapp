require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/shieldPerson/shieldPerson" ], {
    2125: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(2126));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2126: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2127), r = n(2129);
        for (var s in r) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(s);
        n(2131);
        var i = n(33), a = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, "5a34d8d7", null, !1, o.components, void 0);
        a.options.__file = "pages/unitPages/shieldPerson/shieldPerson.vue", t.default = a.exports;
    },
    2127: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2128);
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
    2128: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return s;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, t = (e.$createElement, e._self._c, !e.personList || 0 == e.personList.length), n = !e.SearchPersonList || 0 == e.SearchPersonList.length;
            e._isMounted || (e.e0 = function(t) {
                e.show = !0;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n
                }
            });
        }, s = !1, i = [];
        r._withStripped = !0;
    },
    2129: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2130), r = n.n(o);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        t.default = r.a;
    },
    2130: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = o(n(11)), s = o(n(18));
            function i(e, t) {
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
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        personList: [],
                        companyInfo: {},
                        pageNumber: 1,
                        pages: 0,
                        show: !1,
                        keyword: "",
                        SearchPersonList: []
                    };
                },
                mounted: function() {
                    this.companyInfo = e.getStorageSync("userInfo"), this.getPersonList();
                },
                methods: {
                    getPersonList: function() {
                        var e = this;
                        if (this.companyInfo && this.companyInfo.aab001) {
                            var t = {
                                method: "jy241_hrm100",
                                pageSize: 7,
                                ace813: this.companyInfo.aab001,
                                ace811: "1",
                                aae100: "1",
                                pageNumber: this.pageNumber,
                                paginationModel: "mostCount"
                            };
                            this.$appRequest.post({
                                data: t,
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    var n = t.pageBean.list;
                                    e.pages = t.pageBean.pages, 1 === e.pageNumber ? e.personList = n : e.personList = [].concat((0, 
                                    s.default)(e.personList), (0, s.default)(n)), e.pageNumber++;
                                } catch (t) {
                                    e.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        } else this.$utils.showToast("未获取到公司信息！");
                    },
                    searchPerson: function() {
                        var e = this;
                        if (this.keyword) {
                            var t = {
                                apiCode: "jy202_hrm139",
                                method: "jy202_hrm139",
                                aac003: this.keyword,
                                ace813: this.companyInfo.aab001
                            };
                            this.$appRequest.post({
                                data: t,
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    var n = t.ac01List;
                                    e.SearchPersonList = n.map(function(t) {
                                        var n = e.$baseImgSrc;
                                        return n = t.aae707 ? e.$downLoadImgSrc + t.aae707 : "男" == t.aac004Desc ? e.$baseImgSrc + "/static/images/head1.png" : e.$baseImgSrc + "/static/images/head0.png", 
                                        a(a({}, t), {}, {
                                            imgUrl: n
                                        });
                                    });
                                } catch (t) {
                                    e.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        } else this.$utils.commonTipsModel("请输入求职人员姓名");
                    },
                    addMore: function() {
                        this.pageNumber > this.pages ? this.getPersonList() : this.$utils.showToast("没有更多数据了！");
                    },
                    handleSureShield: function(e) {
                        var t = this, n = {
                            method: "jy241_hrm101",
                            ace811: "1",
                            ace813: this.companyInfo.aab001,
                            aae100: "1",
                            ace814: "2",
                            ace816: e
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.$utils.commonTipsModel("屏蔽成功").then(function() {
                                    t.pageNumber = 1, t.show = !1, t.getPersonList();
                                });
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    handleCancleShield: function(e) {
                        var t = this, n = {
                            method: "jy241_hrm102",
                            ace2d0: e,
                            aae100: "0"
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.$utils.commonTipsModel("取消屏蔽成功").then(function() {
                                    t.pageNumber = 1, t.getPersonList();
                                });
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    2131: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2132), r = n.n(o);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(s);
        t.default = r.a;
    },
    2132: function(e, t, n) {}
}, [ [ 2125, "common/runtime", "common/vendor" ] ] ]);