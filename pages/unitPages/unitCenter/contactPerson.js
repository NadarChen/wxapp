require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/contactPerson" ], {
    1860: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var o = n(4);
            n(26), o(n(25));
            var c = o(n(1861));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(c.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1861: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1862), c = n(1864);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(i);
        n(1866);
        var r = n(33), s = Object(r.default)(c.default, o.render, o.staticRenderFns, !1, null, "54351cc7", null, !1, o.components, void 0);
        s.options.__file = "pages/unitPages/unitCenter/contactPerson.vue", e.default = s.exports;
    },
    1862: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1863);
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
    1863: function(t, e, n) {
        "use strict";
        var o;
        n.r(e), n.d(e, "render", function() {
            return c;
        }), n.d(e, "staticRenderFns", function() {
            return r;
        }), n.d(e, "recyclableRender", function() {
            return i;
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
        }, i = !1, r = [];
        c._withStripped = !0;
    },
    1864: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1865), c = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(i);
        e.default = c.a;
    },
    1865: function(t, e, n) {
        "use strict";
        (function(t) {
            var o = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var c = o(n(11));
            function i(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(t);
                    e && (o = o.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function r(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? i(Object(n), !0).forEach(function(e) {
                        (0, c.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var s = {
                data: function() {
                    return {
                        linkArr: [],
                        aab001: "",
                        customStyle: {}
                    };
                },
                created: function() {
                    this.aab001 = t.getStorageSync("userInfo").aab001, this.searchContact();
                },
                methods: {
                    operateSave: function(t) {
                        t.acb00p ? this.modifyContact(t) : this.saveContact(t);
                    },
                    addLink: function() {
                        this.linkArr.unshift({
                            acb224: "",
                            acb225: ""
                        });
                    },
                    delLink: function(e, n) {
                        var o = this;
                        1 == this.linkArr.length ? this.$utils.showToast("至少存在一个招聘联系人信息") : t.showModal({
                            title: "温馨提示",
                            content: "确定要删除该联系人吗？",
                            showCancel: !0,
                            success: function(t) {
                                t.confirm && (e.acb00p ? o.deleteConntact(e) : o.linkArr.splice(n, 1));
                            }
                        });
                    },
                    isMobilePhone2: function(t) {
                        var e = /^(((\d{3,4}-)?[0-9]{7,8})|(1(3|4|5|6|7|8|9)\d{9}))$/.test(t);
                        return e || (this.$utils.showToast("联系方式格式错误，必须为座机号或手机号"), e);
                    },
                    beforeCheck: function(t) {
                        return t.acb224 ? t.acb225 ? !!this.isMobilePhone2(t.acb225) : (this.$utils.showToast("请输入联系电话"), 
                        !1) : (this.$utils.showToast("请输入联系人姓名"), !1);
                    },
                    searchContact: function() {
                        var t = this, e = {
                            method: "jy201_hrm503",
                            aab001: this.aab001,
                            pageSize: 99,
                            pageNumber: 1
                        };
                        this.$appRequest.post({
                            data: r(r({}, e), {}, {
                                isJq: !0
                            })
                        }).then(function(e) {
                            try {
                                if ("-1" == e.code) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常");
                                t.linkArr = e.pageBean.list;
                            } catch (n) {
                                t.$utils.commonTipsModel(e.message ? e.message : "查询失败");
                            }
                        }).catch(function(e) {
                            t.$utils.commonTipsModel("调用服务器异常");
                        });
                    },
                    modifyContact: function(t) {
                        var e = this;
                        if (this.beforeCheck(t)) {
                            var n = {
                                method: "jy201_hrm505",
                                acb224: t.acb224,
                                acb225: t.acb225,
                                aab001: this.aab001,
                                acb00p: t.acb00p,
                                aae100: 1
                            };
                            this.$appRequest.post({
                                data: r(r({}, n), {}, {
                                    isJq: !0
                                })
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("修改成功"), e.searchContact();
                                } catch (t) {}
                            }).catch(function(t) {
                                e.$utils.showToast("调用服务器异常");
                            });
                        }
                    },
                    deleteConntact: function(t) {
                        var e = this, n = {
                            method: "jy201_hrm506",
                            acb00p: t.acb00p
                        };
                        this.$appRequest.post({
                            data: n
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("删除成功"), e.searchContact();
                            } catch (t) {}
                        }).catch(function(t) {
                            e.$utils.showToast("调用服务器异常");
                        });
                    },
                    saveContact: function(t) {
                        var e = this;
                        if (this.beforeCheck(t)) {
                            var n = {
                                method: "jy201_hrm504",
                                aab001: this.aab001,
                                acb224: t.acb224,
                                acb225: t.acb225
                            };
                            this.$appRequest.post({
                                data: r(r({}, n), {}, {
                                    isJq: !0
                                })
                            }).then(function(t) {
                                try {
                                    if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                    e.$utils.commonTipsModel("保存成功"), e.searchContact();
                                } catch (t) {}
                            }).catch(function(t) {
                                e.$utils.showToast("调用服务器异常");
                            });
                        }
                    }
                }
            };
            e.default = s;
        }).call(this, n(2).default);
    },
    1866: function(t, e, n) {
        "use strict";
        n.r(e);
        var o = n(1867), c = n.n(o);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(i);
        e.default = c.a;
    },
    1867: function(t, e, n) {}
}, [ [ 1860, "common/runtime", "common/vendor" ] ] ]);