require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/shareEmployManage/shareEmployManage" ], {
    2157: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2158));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2158: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2159), o = n(2161);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(2163);
        var s = n(33), r = Object(s.default)(o.default, a.render, a.staticRenderFns, !1, null, "5868d286", null, !1, a.components, void 0);
        r.options.__file = "pages/unitPages/shareEmployManage/shareEmployManage.vue", t.default = r.exports;
    },
    2159: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2160);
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
    2160: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uTabsSwiper: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs-swiper/u-tabs-swiper") ]).then(n.bind(null, 3517));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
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
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    2161: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2162), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    2162: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(11));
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
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var r = {
                data: function() {
                    return {
                        list: [ {
                            name: "全部"
                        }, {
                            name: "共享中"
                        }, {
                            name: "用工协议管理"
                        }, {
                            name: "审核通过"
                        }, {
                            name: "审核中"
                        }, {
                            name: "未通过"
                        }, {
                            name: "已归档"
                        } ],
                        current: 0,
                        swiperCurrent: 0,
                        pageCurrent: 1,
                        pageSize: 5,
                        pageTotal: 0,
                        showNone: !0,
                        userInfo: "",
                        acb603Desc: "",
                        barWidth: "120",
                        employList: [],
                        tip: "暂无数据",
                        paramInfo: {
                            method: "jy217_flex115"
                        },
                        showFileModal: !1,
                        acb00v: "",
                        acb00u: "",
                        acb600: ""
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.paramInfo.aab001 = this.userInfo.aab001, 
                    this.paramInfo.pageSize = this.pageSize, this.paramInfo.pageNumber = this.pageCurrent, 
                    this.queryPosition(this.paramInfo);
                },
                methods: {
                    addMore: function() {
                        this.pageCurrent < this.pageTotal ? (this.pageCurrent++, this.tabsChange(this.current, this.pageCurrent)) : this.$utils.showToast("我是有底线的~");
                    },
                    goDetails: function(e) {
                        this.$utils.navigateTo("/pages/unitPages/shareEmploy/details?employInfo=" + encodeURIComponent(JSON.stringify(e)));
                    },
                    fnSearch: function() {
                        this.pageCurrent = 1, this.employList = [], this.$forceUpdate(), this.tabsChange(this.current);
                    },
                    tabsChange: function(e, t) {
                        null == t && (this.pageCurrent = 1), this.barWidth = "120", this.current = e, this.swiperCurrent = e;
                        var n = {};
                        n.acb603Desc = this.acb603Desc, n.pageSize = this.pageSize, n.pageNumber = this.pageCurrent, 
                        n.aab001 = this.userInfo.aab001, 2 != e && (n.aab001 = this.userInfo.aab001, n.method = "jy217_flex115"), 
                        1 == e && (n.isEnd = "0", n.aae016 = "1", n.aae100 = "1", n.acb00t = "0"), 2 == e && (n.aab001_cc3m = this.userInfo.aab001, 
                        n.method = "jy217_flex246"), 3 == e && (n.aae016 = "1", n.acb00t = "0"), 4 == e && (n.acb468 = "", 
                        n.aae016 = "99"), 5 == e && (n.acb468 = "", n.aae016 = "0"), 6 == e && (n.acb00t = "1"), 
                        this.queryPosition(n);
                    },
                    queryPosition: function(e) {
                        var t = this;
                        this.showNone = !1, 1 == e.pageNumber && (this.employList = []), this.$appRequest.post({
                            url: "",
                            data: s(s({}, e), {}, {
                                paginationModel: "mostCount"
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            e.pageBean ? e.pageBean.list && e.pageBean.list.length > 0 ? (t.showNone = !1, t.pageTotal = e.pageBean.pages, 
                            t.employList = t.employList.concat(e.pageBean.list), t.employList.forEach(function(e) {
                                new Date(e.acb602) >= new Date() ? e.flag_date = 1 : e.flag_date = 0, e.acb602 && (e.acb602 = t.$utils.dateFormats("YYYY-mm-dd", new Date(e.acb602))), 
                                e.aae030 && (e.aae030 = t.$utils.dateFormats("YYYY-mm-dd", new Date(e.aae030))), 
                                e.aae031 && (e.aae031 = t.$utils.dateFormats("YYYY-mm-dd", new Date(e.aae031)));
                            })) : "1" == t.pageCurrent && (t.showNone = !0) : t.$utils.showToast("请求异常");
                        });
                    },
                    handleRefresh: function(e) {
                        var t = this, n = {
                            method: "jy217_flex118",
                            acb600: e
                        };
                        this.$appRequest.post({
                            data: n
                        }).then(function(e) {
                            try {
                                if (-1 == e.code) return void t.$utils.commonTipsModel(e.message ? e.message : "请求异常");
                                t.$utils.commonTipsModel("刷新成功").then(function() {
                                    t.tabsChange(t.current);
                                });
                            } catch (e) {
                                t.$utils.commonTipsModel("请求异常");
                            }
                        });
                    },
                    handleFile: function(e) {
                        this.showFileModal = !0, this.acb600 = e;
                    },
                    validateNumAcb00u: function(e) {
                        e && (this.$check.onlyNum(e) || (this.acb00u = ""));
                    },
                    closeFileModal: function() {
                        this.showFileModal = !1;
                    },
                    saveArchivedInfo: function() {
                        var e = this, t = {
                            method: "jy217_flex117",
                            acb600: this.acb600,
                            acb00t: 1,
                            acb00u: this.acb00u,
                            acb00v: this.acb00v
                        };
                        this.$appRequest.post({
                            data: t
                        }).then(function(t) {
                            try {
                                if (-1 == t.code) return void e.$utils.commonTipsModel(t.message ? t.message : "请求异常");
                                e.$utils.commonTipsModel("归档成功").then(function() {
                                    e.showFileModal = !1, e.tabsChange(e.current);
                                });
                            } catch (t) {
                                e.$utils.commonTipsModel("请求异常");
                            }
                        });
                    },
                    editEmploy: function(e) {
                        this.$utils.navigateTo("/pages/unitPages/shareEmploy/releaseEmploy?employInfo=" + encodeURIComponent(JSON.stringify(e).replace(/%/g, "%25")));
                    },
                    addEmploy: function() {
                        this.$utils.navigateTo("/pages/unitPages/shareEmploy/releaseEmploy");
                    },
                    toFilings: function(e, t) {
                        this.$utils.navigateTo("/pages/unitPages/shareEmployManage/agreementFiling?modalType=" + t + "&cc3mInfo=" + encodeURIComponent(JSON.stringify(e).replace(/%/g, "%25")));
                    },
                    toSecure: function(e) {
                        var t = this;
                        this.$utils.showModal("提示", "是否确定解除协议？", !0, function(n) {
                            var a = {}, o = JSON.stringify([ e ]);
                            a.method = "jy217_flex249", a.aab001 = t.userInfo.aab001, a.cb61ListJson = o, t.$appRequest.post({
                                data: s({}, a)
                            }).then(function(e) {
                                try {
                                    if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                    t.$utils.commonTipsModel("解除成功！").then(function() {
                                        t.tabsChange(t.current);
                                    });
                                } catch (e) {
                                    t.$utils.commonTipsModel("调用服务器异常！");
                                }
                            });
                        }, function(e) {});
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default);
    },
    2163: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2164), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    2164: function(e, t, n) {}
}, [ [ 2157, "common/runtime", "common/vendor" ] ] ]);