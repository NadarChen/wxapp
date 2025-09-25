require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/contactAddress" ], {
    1868: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var o = n(4);
            n(26), o(n(25));
            var c = o(n(1869));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(c.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1869: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1870), c = n(1872);
        for (var r in c) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(r);
        n(1874);
        var i = n(33), a = Object(i.default)(c.default, o.render, o.staticRenderFns, !1, null, "0756431c", null, !1, o.components, void 0);
        a.options.__file = "pages/unitPages/unitCenter/contactAddress.vue", e.default = a.exports;
    },
    1870: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1871);
        n.d(e, "render", function() {
            return o.render;
        }), n.d(e, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(e, "components", function() {
            return o.components;
        });
    },
    1871: function(t, e, n) {
        "use strict";
        var o;
        n.r(e), n.d(e, "render", function() {
            return c;
        }), n.d(e, "staticRenderFns", function() {
            return i;
        }), n.d(e, "recyclableRender", function() {
            return r;
        }), n.d(e, "components", function() {
            return o;
        });
        try {
            o = {
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var c = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, i = [];
        c._withStripped = !0;
    },
    1872: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1873), c = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(r);
        e.default = c.a;
    },
    1873: function(t, e, n) {
        "use strict";
        (function(t) {
            var o = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var c = o(n(11));
            function r(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(t);
                    e && (o = o.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function i(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? r(Object(n), !0).forEach(function(e) {
                        (0, c.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var a = {
                data: function() {
                    return {
                        placeArr: [],
                        aab001: ""
                    };
                },
                mounted: function() {
                    this.aab001 = t.getStorageSync("userInfo").aab001, this.searchContact();
                },
                methods: {
                    operateSave: function(t) {
                        t.acb00q ? this.modifyContact(t) : this.saveContact(t);
                    },
                    addPlace: function() {
                        this.placeArr.unshift({
                            acb261: ""
                        });
                    },
                    delPlace: function(e, n) {
                        var o = this;
                        1 == this.placeArr.length ? this.$utils.showToast("至少存在一个招聘联系地址信息") : t.showModal({
                            title: "温馨提示",
                            content: "确定要删除该招聘地址吗？",
                            showCancel: !0,
                            success: function(t) {
                                t.confirm && (e.acb00q ? o.deleteConntact(e) : o.placeArr.splice(n, 1));
                            }
                        });
                    },
                    searchContact: function() {
                        var t = this, e = {
                            method: "jy201_hrm507",
                            aab001: this.aab001,
                            pageSize: 99,
                            pageNumber: 1
                        };
                        this.$appRequest.post({
                            data: i(i({}, e), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.placeArr = e.pageBean.list;
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        }).catch(function(e) {
                            t.$utils.commonTipsModel("调用服务器异常");
                        });
                    },
                    modifyContact: function(t) {
                        var e = this, n = {
                            method: "jy201_hrm509",
                            acb261: t.acb261,
                            aab001: this.aab001,
                            acb00q: t.acb00q
                        };
                        this.$appRequest.post({
                            data: i(i({}, n), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("修改成功"), e.searchContact();
                            } catch (t) {}
                        }).catch(function(t) {
                            e.$utils.commonTipsModel("调用服务器异常");
                        });
                    },
                    deleteConntact: function(t) {
                        var e = this, n = {
                            method: "jy201_hrm510",
                            acb00q: t.acb00q
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("删除成功"), e.searchContact();
                            } catch (t) {}
                        }).catch(function(t) {
                            e.$utils.commonTipsModel("调用服务器异常");
                        });
                    },
                    saveContact: function(t) {
                        var e = this;
                        if (t.acb261) {
                            var n = {
                                method: "jy201_hrm508",
                                aab001: this.aab001,
                                acb261: t.acb261
                            };
                            this.$appRequest.post({
                                data: i(i({}, n), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("保存成功"), e.searchContact();
                                } catch (t) {}
                            }).catch(function(t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            });
                        } else this.$utils.showToast("请输入招聘地址");
                    }
                }
            };
            e.default = a;
        }).call(this, n(2).default);
    },
    1874: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1875), c = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(r);
        e.default = c.a;
    },
    1875: function(t, e, n) {}
}, [ [ 1868, "common/runtime", "common/vendor" ] ] ]);