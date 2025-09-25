(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/policyDeclaration/policyDeclaration" ], {
    852: function(e, t, r) {
        "use strict";
        (function(e, t) {
            var n = r(4);
            r(26), n(r(25));
            var a = n(r(853));
            e.__webpack_require_UNI_MP_PLUGIN__ = r, t(a.default);
        }).call(this, r(1).default, r(2).createPage);
    },
    853: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(854), a = r(856);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            r.d(t, e, function() {
                return a[e];
            });
        }(s);
        r(858);
        var i = r(33), o = Object(i.default)(a.default, n.render, n.staticRenderFns, !1, null, null, null, !1, n.components, void 0);
        o.options.__file = "pages/businessPages/policyDeclaration/policyDeclaration.vue", 
        t.default = o.exports;
    },
    854: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(855);
        r.d(t, "render", function() {
            return n.render;
        }), r.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), r.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), r.d(t, "components", function() {
            return n.components;
        });
    },
    855: function(e, t, r) {
        "use strict";
        r.r(t), r.d(t, "render", function() {
            return n;
        }), r.d(t, "staticRenderFns", function() {
            return s;
        }), r.d(t, "recyclableRender", function() {
            return a;
        }), r.d(t, "components", function() {});
        var n = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, s = [];
        n._withStripped = !0;
    },
    856: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(857), a = r.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = a.a;
    },
    857: function(e, t, r) {
        "use strict";
        (function(e) {
            var n = r(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = n(r(121)), s = n(r(11)), i = n(r(18)), o = n(r(123));
            function u(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), r.push.apply(r, n);
                }
                return r;
            }
            function c(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(r), !0).forEach(function(t) {
                        (0, s.default)(e, t, r[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : u(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
                    });
                }
                return e;
            }
            var p = {
                name: "policyDeclaration",
                data: function() {
                    return {
                        showNum: "0",
                        list: [ "注意: 前四项补贴的申领人只能是高校毕业生" ],
                        serviceList: [ {
                            text: "个人就业登记",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/psnEmpReg.png",
                            pageUrl: "pages/businessPages/employmentRegistration/employmentRegistration",
                            handleItemCode: "1111111111111111111100201400900301"
                        }, {
                            text: "个人失业登记",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/psnUnempReg.png",
                            pageUrl: "pages/businessPages/unEmploymentRegistration/unEmploymentRegistration",
                            handleItemCode: "1111111111111111111100201412312312"
                        }, {
                            text: "就业困难人员认定",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/empDiffPsnIndentify.png",
                            pageUrl: "pages/businessPages/empDiffCrtf/empDiffCrtf",
                            handleItemCode: "1111111111111111111100201409800101"
                        }, {
                            text: "就业创业证管理",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/empEntreCertManage.png",
                            pageUrl: "pages/businessPages/empEntrepreCertificateManage/empEntrepreCertificateManage",
                            handleItemCode: "1111111111111111111153201408100101"
                        }, {
                            text: "重点群体个体经营享受税收政策申请",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/impPsnSelfEmpEnjTaxApply.png",
                            pageUrl: "pages/businessPages/keygroupIndividualRequest/keygroupIndividualRequest",
                            handleItemCode: "1111111111111111111153201409300101"
                        }, {
                            text: "个人业务材料补传",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/dspoTrnpSubsAppy.png",
                            pageUrl: "pages/businessPages/stPage/stPage",
                            handleItemCode: "1111111111111111111153201410900101"
                        } ],
                        subsidyList: [ {
                            text: "一次性求职补贴",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/colStuOneForJobEntreApply.png",
                            pageUrl: "pages/businessPages/jobEntrepreneurshipSubsidies/jobEntrepreneurshipSubsidies",
                            handleItemCode: "1111111111111111111153201409900101"
                        }, {
                            text: "一次性创业补贴",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/colStuOneStartUpSubsidyApply.png",
                            pageUrl: "pages/businessPages/highSchoolGraduatesOneSubsidyApply/highSchoolGraduatesOneSubsidyApply",
                            handleItemCode: "1111111111111111111100201400500501"
                        }, {
                            text: "高校毕业生灵活就业社保补贴",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/colStuFlexEmpSocialSecuritySubsidyApply.png",
                            pageUrl: "pages/businessPages/collGredFlxmpeSiSubsAppy/collGredFlxmpeSiSubsAppy",
                            handleItemCode: "1111111111111111111100201409700101"
                        }, {
                            text: "一次性基层就业奖补申领",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/colStuOneRootEmpAwardApply.png",
                            pageUrl: "pages/businessPages/collGradGrassrootsEmp/collGradGrassrootsEmp",
                            handleItemCode: "1111111111111111111153201409400101"
                        }, {
                            text: "一次性交通补助",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/dspoTrnpSubsAppy.png",
                            pageUrl: "pages/businessPages/dspoTrnpSubsAppy/dspoTrnpSubsAppy",
                            handleItemCode: "1111111111111111111153201407200101"
                        }, {
                            text: "就业困难人员灵活就业社保补贴",
                            imgSrc: this.$baseImgSrc + "/static/images/imagesTemp/empDiffFlexSocialSecuritySubsidyApply.png",
                            pageUrl: "pages/businessPages/empDiffFlxempeSiSubsAppy/empDiffFlxempeSiSubsAppy",
                            handleItemCode: "1111111111111111111153201409600101"
                        } ]
                    };
                },
                onLoad: function(e) {
                    this.showNum = e.showNum ? e.showNum : "0", this.queryData();
                },
                onReady: function() {
                    2 == this.showNum && e.setNavigationBarTitle({
                        title: "领补贴"
                    });
                },
                methods: {
                    queryData: function() {
                        var e = this;
                        return (0, o.default)(a.default.mark(function t() {
                            var r, n, s, o, u, p, l, g;
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return r = (0, i.default)(e.serviceList), n = (0, i.default)(e.subsidyList), t.prev = 2, 
                                    o = {
                                        method: "jy240_hrm104",
                                        aae100: "1"
                                    }, t.next = 6, e.$appRequest.post({
                                        data: o,
                                        loadStyle: !0
                                    });

                                  case 6:
                                    if (null != (u = t.sent) && null !== (s = u.ce3jVOList) && void 0 !== s && s.length) {
                                        t.next = 11;
                                        break;
                                    }
                                    return e.$utils.showModal("未获取到业务数据"), console.warn("未获取到业务数据"), t.abrupt("return");

                                  case 11:
                                    p = u.ce3jVOList.map(function(t) {
                                        return c(c({}, t), {}, {
                                            text: t.bce3j2 || "",
                                            imgSrc: t.aae707 ? e.$previewUrl + t.aae707 : "",
                                            pageUrl: t.bce3j3 || "",
                                            handleItemCode: t.bce3j6 || "",
                                            type: t.bce3j7 || "1"
                                        });
                                    }), l = p.filter(function(e) {
                                        return "1" === e.type;
                                    }).map(function(e) {
                                        var t = r.find(function(t) {
                                            return t.text === e.text;
                                        });
                                        return c(c({}, e), {}, {
                                            imgSrc: e.imgSrc || (null == t ? void 0 : t.imgSrc)
                                        });
                                    }), g = p.filter(function(e) {
                                        return "2" === e.type;
                                    }).map(function(e) {
                                        var t = n.find(function(t) {
                                            return t.text === e.text;
                                        });
                                        return c(c({}, e), {}, {
                                            imgSrc: e.imgSrc || (null == t ? void 0 : t.imgSrc)
                                        });
                                    }), e.serviceList = l.length ? l : r, e.subsidyList = g.length ? g : n, t.next = 24;
                                    break;

                                  case 18:
                                    t.prev = 18, t.t0 = t.catch(2), console.error("获取业务失败:", t.t0), e.$utils.showToast("获取业务失败"), 
                                    e.serviceList = r, e.subsidyList = n;

                                  case 24:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 2, 18 ] ]);
                        }))();
                    },
                    NavigateTo: function(e) {
                        var t = this;
                        return (0, o.default)(a.default.mark(function r() {
                            var n, s, i, o, u, p, l;
                            return a.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if (e && e.pageUrl) {
                                        r.next = 3;
                                        break;
                                    }
                                    return t.$utils.showToast("页面路径错误"), r.abrupt("return");

                                  case 3:
                                    if ("" != e.handleItemCode) {
                                        r.next = 6;
                                        break;
                                    }
                                    return t.$utils.navigateTo("/".concat(e.pageUrl)), r.abrupt("return");

                                  case 6:
                                    if (n = function(e) {
                                        if (!e) return "";
                                        var t = e.split("/");
                                        return t[t.length - 1];
                                    }, r.prev = 7, !e.bce3j0) {
                                        r.next = 27;
                                        break;
                                    }
                                    return s = {
                                        method: "jy240_hrm102",
                                        bce3j0: e.bce3j0
                                    }, r.next = 12, t.$appRequest.post({
                                        data: s,
                                        loadStyle: !0
                                    });

                                  case 12:
                                    if (!(i = r.sent)) {
                                        r.next = 23;
                                        break;
                                    }
                                    if ("pages/businessPages/empEntrepreCertificateManage/empEntrepreCertificateManage" !== e.pageUrl) {
                                        r.next = 17;
                                        break;
                                    }
                                    return t.$utils.navigateTo("/".concat(e.pageUrl)), r.abrupt("return");

                                  case 17:
                                    (o = c(c({}, e), {}, {
                                        text: e.text || "",
                                        pageUrl: e.pageUrl,
                                        handleItemCode: e.handleItemCode || "",
                                        type: e.type || ""
                                    })).pageUrl = n(e.pageUrl), u = encodeURIComponent(JSON.stringify(o)), t.$utils.navigateTo("/pages/businessPages/workGuide/workGuide?pageParams=" + u), 
                                    r.next = 25;
                                    break;

                                  case 23:
                                    throw t.$utils.showToast((null === (p = i.resultData) || void 0 === p ? void 0 : p.message) || "获取业务流水号失败"), 
                                    new Error((null === (l = i.resultData) || void 0 === l ? void 0 : l.message) || "获取业务流水号失败");

                                  case 25:
                                    r.next = 28;
                                    break;

                                  case 27:
                                    t.$utils.showToast("获取业务流水号失败");

                                  case 28:
                                    r.next = 34;
                                    break;

                                  case 30:
                                    r.prev = 30, r.t0 = r.catch(7), console.error("页面跳转失败:", r.t0), t.$utils.showToast("页面跳转失败");

                                  case 34:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 7, 30 ] ]);
                        }))();
                    }
                }
            };
            t.default = p;
        }).call(this, r(2).default);
    },
    858: function(e, t, r) {
        "use strict";
        r.r(t);
        var n = r(859), a = r.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            r.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = a.a;
    },
    859: function(e, t, r) {}
}, [ [ 852, "common/runtime", "common/vendor" ] ] ]);