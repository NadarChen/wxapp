(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/empEntrepreCertificateManage/empEntrepreCertificateManage" ], {
    860: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var a = r(t(861));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(a.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    861: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(862), a = t(864);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        t(866);
        var u = t(33), i = Object(u.default)(a.default, r.render, r.staticRenderFns, !1, null, "b49de58a", null, !1, r.components, void 0);
        i.options.__file = "pages/businessPages/empEntrepreCertificateManage/empEntrepreCertificateManage.vue", 
        n.default = i.exports;
    },
    862: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(863);
        t.d(n, "render", function() {
            return r.render;
        }), t.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(n, "components", function() {
            return r.components;
        });
    },
    863: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return a;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uForm: function() {
                    return t.e("uview-ui/components/u-form/u-form").then(t.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-form-item/u-form-item") ]).then(t.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                ytSelect: function() {
                    return t.e("components/yt-select/yt-select").then(t.bind(null, 3304));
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
        }, o = !1, u = [];
        a._withStripped = !0;
    },
    864: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(865), a = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = a.a;
    },
    865: function(e, n, t) {
        "use strict";
        (function(e, r) {
            var a = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = a(t(121)), u = a(t(123)), i = {
                name: "empEntrepreCertificateManage",
                data: function() {
                    return {
                        baseConfig: {
                            labelWidth: 240,
                            pdfFileName: "就业创业证.pdf",
                            raqfilename: "jycydzz_hx_new"
                        },
                        form: {
                            aac001: "",
                            yac002: "",
                            aac003: "",
                            aac058: ""
                        },
                        userInfo: {},
                        disabledApply: !1
                    };
                },
                mounted: function() {
                    this.initAndPreview();
                },
                methods: {
                    initAndPreview: function() {
                        var e = this;
                        return (0, u.default)(o.default.mark(function n() {
                            var t;
                            return o.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return n.prev = 0, n.next = 3, e.getUserInfo();

                                  case 3:
                                    if (t = n.sent) {
                                        n.next = 6;
                                        break;
                                    }
                                    return n.abrupt("return");

                                  case 6:
                                    return n.next = 8, e.getPersonInfo(t);

                                  case 8:
                                    n.next = 13;
                                    break;

                                  case 10:
                                    n.prev = 10, n.t0 = n.catch(0), e.handleError("初始化预览失败", n.t0);

                                  case 13:
                                  case "end":
                                    return n.stop();
                                }
                            }, n, null, [ [ 0, 10 ] ]);
                        }))();
                    },
                    getUserInfo: function() {
                        try {
                            if (!this.$utils.checkH5Login("10")) return this.$outerNeed.toLoginPage(this), null;
                            var n = e.getStorageSync("userInfo");
                            return n ? (this.userInfo = n, n) : (this.$utils.showToast("未获取到用户信息"), this.$outerNeed.toLoginPage(this), 
                            null);
                        } catch (e) {
                            return this.handleError("获取用户信息失败", e), null;
                        }
                    },
                    getPersonInfo: function(e) {
                        var n = this;
                        return new Promise(function(t) {
                            n.$utils.getPersonInfo(n, e.aac001, function(e) {
                                Object.assign(n.form, e), n.getPdf(), t();
                            });
                        });
                    },
                    getPdf: function() {
                        var e = this;
                        return (0, u.default)(o.default.mark(function n() {
                            var t, r;
                            return o.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return n.prev = 0, n.next = 3, e.requestPdfData();

                                  case 3:
                                    if (null != (r = n.sent) && null !== (t = r.data) && void 0 !== t && t.base64) {
                                        n.next = 7;
                                        break;
                                    }
                                    return e.$utils.commonTipsModel("发证机构未办理电子签章，暂不允许线上查询就业创业证信息！"), n.abrupt("return");

                                  case 7:
                                    return n.next = 9, e.handlePdfPreview(r.data.base64);

                                  case 9:
                                    n.next = 14;
                                    break;

                                  case 11:
                                    n.prev = 11, n.t0 = n.catch(0), e.handleError("PDF处理失败", n.t0);

                                  case 14:
                                  case "end":
                                    return n.stop();
                                }
                            }, n, null, [ [ 0, 11 ] ]);
                        }))();
                    },
                    requestPdfData: function() {
                        var e = {
                            raqfilename: this.baseConfig.raqfilename,
                            aac001: this.form.aac001
                        };
                        return this.$appRequest.post({
                            url: "",
                            loadStyle: !0,
                            data: {
                                method: "printAsPdfForWt",
                                paramJson: JSON.stringify(e),
                                userId: this.form.aac001,
                                isJq: !0
                            }
                        });
                    },
                    handlePdfPreview: function(e) {
                        var n = this;
                        return (0, u.default)(o.default.mark(function t() {
                            var a, u, i;
                            return o.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return a = r.base64ToArrayBuffer(e), u = "".concat(r.env.USER_DATA_PATH, "/").concat(n.baseConfig.pdfFileName), 
                                    i = r.getFileSystemManager(), t.prev = 3, i.writeFileSync(u, a, "binary"), t.next = 7, 
                                    n.openPdfDocument(u);

                                  case 7:
                                    t.next = 12;
                                    break;

                                  case 9:
                                    t.prev = 9, t.t0 = t.catch(3), n.handleError("PDF文件处理失败", t.t0);

                                  case 12:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 3, 9 ] ]);
                        }))();
                    },
                    openPdfDocument: function(e) {
                        var n = this;
                        return new Promise(function(t, a) {
                            r.openDocument({
                                filePath: e,
                                showMenu: !0,
                                success: function() {
                                    console.log("PDF打开成功"), t();
                                },
                                fail: function(e) {
                                    console.error("PDF打开失败:", e), n.$utils.showToast("PDF打开失败"), a(e);
                                }
                            });
                        });
                    },
                    handleError: function(e, n) {
                        console.error("".concat(e, ":"), n), this.$utils.showToast((null == n ? void 0 : n.message) || "操作失败");
                    }
                }
            };
            n.default = i;
        }).call(this, t(2).default, t(1).default);
    },
    866: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(867), a = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = a.a;
    },
    867: function(e, n, t) {}
}, [ [ 860, "common/runtime", "common/vendor" ] ] ]);