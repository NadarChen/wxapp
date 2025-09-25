require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCollection/unitCollection" ], {
    1979: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var c = n(4);
            n(26), c(n(25));
            var o = c(n(1980));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1980: function(e, t, n) {
        "use strict";
        n.r(t);
        var c = n(1981), o = n(1983);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(1985);
        var r = n(33), s = Object(r.default)(o.default, c.render, c.staticRenderFns, !1, null, "312ad7d2", null, !1, c.components, void 0);
        s.options.__file = "pages/unitPages/unitCollection/unitCollection.vue", t.default = s.exports;
    },
    1981: function(e, t, n) {
        "use strict";
        n.r(t);
        var c = n(1982);
        n.d(t, "render", function() {
            return c.render;
        }), n.d(t, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return c.recyclableRender;
        }), n.d(t, "components", function() {
            return c.components;
        });
    },
    1982: function(e, t, n) {
        "use strict";
        var c;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return c;
        });
        try {
            c = {
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(n.bind(null, 3481));
                },
                uCheckbox: function() {
                    return n.e("uview-ui/components/u-checkbox/u-checkbox").then(n.bind(null, 3269));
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
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.cb23List, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: t.acc034 ? e.$utils.getLableByValue("ACC034", t.acc034) : null,
                    g1: e.$utils.getLableByValue("AAC004", t.aac004),
                    g2: t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null,
                    g3: t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, i = !1, r = [];
        o._withStripped = !0;
    },
    1983: function(e, t, n) {
        "use strict";
        n.r(t);
        var c = n(1984), o = n.n(c);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return c[e];
            });
        }(i);
        t.default = o.a;
    },
    1984: function(e, t, n) {
        "use strict";
        (function(e) {
            var c = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = c(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var c = Object.getOwnPropertySymbols(e);
                    t && (c = c.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, c);
                }
                return n;
            }
            function r(e) {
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
            var s = {
                data: function() {
                    return {
                        allChecked: !1,
                        baseImgUrl: this.$baseImgSrc,
                        cb23List: [],
                        total: 0,
                        currentPage: 1,
                        pageSize: 8,
                        pageTotal: 0,
                        showNone: !1,
                        showCheckbox: !1,
                        isCheckedAll: !1,
                        checkedNum: 0
                    };
                },
                onShow: function(t) {
                    this.currentPage = 1, this.pageTotal = 0, this.showNone = !1, this.company = e.getStorageSync("userInfo"), 
                    this.getCollection();
                },
                methods: {
                    manageCollect: function() {
                        this.showCheckbox || (this.cb23List.forEach(function(e) {
                            e.checked = !1;
                        }), this.checkedNum = 0), this.showCheckbox = !this.showCheckbox;
                    },
                    changeCheckedAll: function() {
                        this.isCheckedAll = !this.isCheckedAll, this.isCheckedAll ? (this.checkedNum = this.cb23List.length, 
                        this.cb23List.forEach(function(e) {
                            e.checked = !0;
                        })) : (this.checkedNum = 0, this.cb23List.forEach(function(e) {
                            e.checked = !1;
                        })), this.$forceUpdate();
                    },
                    changeChecked: function(e) {
                        var t = this.cb23List.length;
                        e.checked = !e.checked, e.checked ? (this.checkedNum++, this.checkedNum == t ? this.isCheckedAll = !0 : this.isCheckedAll = !1) : (this.checkedNum--, 
                        this.nucheckedNumm == t ? this.isCheckedAll = !0 : this.isCheckedAll = !1), this.$forceUpdate();
                    },
                    addMore: function() {
                        this.currentPage++, this.currentPage > this.pageTotal ? this.$utils.commonTipsModel("没有更多数据了") : this.getCollection();
                    },
                    getCollection: function() {
                        var e = this, t = {
                            method: "jy201_hrm120_2"
                        };
                        t.aab001 = this.company.aab001, t.pageNumber = this.currentPage, t.pageSize = this.pageSize, 
                        this.$appRequest.post({
                            data: r(r({}, t), {}, {
                                isJq: !0,
                                paginationModel: "mostCount"
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                1 == e.currentPage && (e.cb23List = [], e.checkedNum = 0), e.pageTotal = t.pageBean.pages, 
                                e.total = t.pageBean.total;
                                var n = t.pageBean.list;
                                n && n.length > 0 ? (e.cb23List = e.cb23List.concat(n), e.cb23List.forEach(function(t) {
                                    t.aae707 ? t.imgUrl = e.$previewUrl + t.aae707 : "1" == t.aac004 ? t.imgUrl = e.$baseImgSrc + "/static/images/ic_man.png" : t.imgUrl = e.$baseImgSrc + "/static/images/ic_feman.png";
                                })) : 1 == e.currentPage ? e.showNone = !0 : e.$utils.showToast("没有更多数据");
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    delCollection: function() {
                        var e = this, t = this.cb23List.filter(function(e) {
                            return e.checked;
                        }), n = {};
                        if (t.length > 1) {
                            n.method = "jy201_hrm127";
                            var c = [];
                            t.forEach(function(e) {
                                c.push(e.acb230);
                            }), n.acb230s = c.join(","), this.$appRequest.post({
                                data: n
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("取消成功").then(function() {
                                        e.currentPage = 1, e.showCheckbox = !1, e.getCollection();
                                    });
                                } catch (t) {
                                    e.$utils.commonTipsModel("调用服务器异常");
                                }
                            });
                        } else 1 == t.length && (n.method = "jy201_hrm105", n.acb230 = t[0].acb230, this.$appRequest.post({
                            data: n
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("取消成功").then(function() {
                                    e.currentPage = 1, e.showCheckbox = !1, e.getCollection();
                                });
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        }));
                    },
                    fnToShowResumePage: function(e) {
                        this.$utils.navigateTo("/pages/unitPages/showResume/myResume?item=" + encodeURIComponent(JSON.stringify(e).replace(/%/g, "%25")));
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    1985: function(e, t, n) {
        "use strict";
        n.r(t);
        var c = n(1986), o = n.n(c);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return c[e];
            });
        }(i);
        t.default = o.a;
    },
    1986: function(e, t, n) {}
}, [ [ 1979, "common/runtime", "common/vendor" ] ] ]);