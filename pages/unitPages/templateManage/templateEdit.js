require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/templateManage/templateEdit" ], {
    1908: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var c = n(4);
            n(26), c(n(25));
            var a = c(n(1909));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1909: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(1910), a = n(1912);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        n(1914);
        var i = n(33), s = Object(i.default)(a.default, c.render, c.staticRenderFns, !1, null, null, null, !1, c.components, void 0);
        s.options.__file = "pages/unitPages/templateManage/templateEdit.vue", e.default = s.exports;
    },
    1910: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(1911);
        n.d(e, "render", function() {
            return c.render;
        }), n.d(e, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return c.recyclableRender;
        }), n.d(e, "components", function() {
            return c.components;
        });
    },
    1911: function(t, e, n) {
        "use strict";
        var c;
        n.r(e), n.d(e, "render", function() {
            return a;
        }), n.d(e, "staticRenderFns", function() {
            return i;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {
            return c;
        });
        try {
            c = {
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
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
        var a = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(e) {
                t.showObj.acb22m = !0;
            });
        }, o = !1, i = [];
        a._withStripped = !0;
    },
    1912: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(1913), a = n.n(c);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(o);
        e.default = a.a;
    },
    1913: function(t, e, n) {
        "use strict";
        var c = n(4);
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.default = void 0;
        var a = c(n(11));
        function o(t, e) {
            var n = Object.keys(t);
            if (Object.getOwnPropertySymbols) {
                var c = Object.getOwnPropertySymbols(t);
                e && (c = c.filter(function(e) {
                    return Object.getOwnPropertyDescriptor(t, e).enumerable;
                })), n.push.apply(n, c);
            }
            return n;
        }
        function i(t) {
            for (var e = 1; e < arguments.length; e++) {
                var n = null != arguments[e] ? arguments[e] : {};
                e % 2 ? o(Object(n), !0).forEach(function(e) {
                    (0, a.default)(t, e, n[e]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(e) {
                    Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                });
            }
            return t;
        }
        var s = {
            data: function() {
                return {
                    customStyle: {
                        color: "#999999"
                    },
                    showObj: {
                        acb22m: !1
                    },
                    company: "",
                    acb220: "",
                    acb221: "",
                    acb223: "",
                    acb224: "",
                    acb225: "",
                    acb227: "",
                    acb22m: "",
                    acb22m_dsc: "",
                    border: !1
                };
            },
            onLoad: function(t) {
                var e = JSON.parse(decodeURIComponent(t.company));
                this.company = e || "";
                var n = JSON.parse(decodeURIComponent(t.cb22Info));
                n && (this.acb220 = n.acb220 ? n.acb220 : "", this.acb221 = n.acb221 ? n.acb221 : "", 
                this.acb223 = n.acb223 ? n.acb223 : "", this.acb224 = n.acb224 ? n.acb224 : "", 
                this.acb225 = n.acb225 ? n.acb225 : "", this.acb227 = n.acb227 ? n.acb227 : "", 
                n.acb22m && (this.acb22m = n.acb22m, this.acb22m_dsc = "0" == this.acb22m ? "邀请模板" : "拒绝模板"));
            },
            methods: {
                delTemplate: function() {
                    var t = this;
                    this.acb220 ? this.$utils.showModal("提示", "确认删除此条模板信息吗？", !0, function(e) {
                        var n = {
                            method: "jy222_hrm105"
                        };
                        n.acb220 = t.acb220, t.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.$utils.commonTipsModel("删除成功").then(function() {
                                    t.$utils.navigateBack();
                                });
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        }).catch(function(e) {
                            t.$utils.commonTipsModel("请求异常");
                        });
                    }, function(t) {}) : this.$utils.showToast("未获取到模板信息不可删除");
                },
                confirmacb22m: function(t) {
                    this.acb22m = t[0].value, this.acb22m_dsc = t[0].label, this.acb225 = "";
                },
                beforeCheck: function() {
                    if (!this.company) return this.$utils.showToast("未获取到单位信息"), !1;
                    if (!this.acb22m) return this.$utils.showToast("请完善模版类型信息"), !1;
                    if (!this.acb227) return this.$utils.showToast("请填写模板名称"), !1;
                    if (this.acb225 && !this.$check.mobile(this.acb225)) return !1;
                    return !!this.acb221 || (this.$utils.showToast("请填写模板内容"), !1);
                },
                saveEventEdit: function() {
                    var t = this;
                    if (this.beforeCheck()) {
                        var e = {
                            method: "jy222_hrm104"
                        };
                        e.acb22m = this.acb22m, e.aab001 = this.company.aab001, e.aab004 = this.company.aab004, 
                        e.acb221 = this.acb221, e.acb224 = this.acb224, e.acb225 = this.acb225, e.acb227 = this.acb227, 
                        e.acb220 = this.acb220, e.acb223 = this.acb223, this.$appRequest.post({
                            data: i(i({}, e), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.$utils.commonTipsModel("修改成功").then(function() {
                                    t.$utils.navigateBack();
                                });
                            } catch (t) {}
                        }).catch(function(e) {
                            t.$utils.showToast("请求异常");
                        });
                    }
                },
                saveEvent: function() {
                    var t = this;
                    if (this.beforeCheck()) {
                        var e = {
                            method: "jy222_hrm103"
                        };
                        e.acb22m = this.acb22m, e.aab001 = this.company.aab001, e.aab004 = this.company.aab004, 
                        e.acb221 = this.acb221, e.acb227 = this.acb227, this.acb22m && (e.acb223 = this.acb223, 
                        e.acb224 = this.acb224, e.acb225 = this.acb225), e.acb220 = this.acb220, this.$appRequest.post({
                            data: i(i({}, e), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            "-1" != (null == e ? void 0 : e.code) ? t.$utils.commonTipsModel("保存成功").then(function() {
                                t.$utils.navigateBack();
                            }) : t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                        }).catch(function(e) {
                            t.$utils.showToast("请求异常");
                        });
                    }
                }
            }
        };
        e.default = s;
    },
    1914: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(1915), a = n.n(c);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(o);
        e.default = a.a;
    },
    1915: function(t, e, n) {}
}, [ [ 1908, "common/runtime", "common/vendor" ] ] ]);