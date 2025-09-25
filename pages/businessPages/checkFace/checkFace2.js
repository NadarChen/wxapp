(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/checkFace/checkFace2" ], {
    908: function(e, r, t) {
        "use strict";
        (function(e, r) {
            var a = t(4);
            t(26), a(t(25));
            var n = a(t(909));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, r(n.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    909: function(e, r, t) {
        "use strict";
        t.r(r);
        var a = t(910), n = t(912);
        for (var c in n) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(r, e, function() {
                return n[e];
            });
        }(c);
        t(914);
        var u = t(33), s = Object(u.default)(n.default, a.render, a.staticRenderFns, !1, null, null, null, !1, a.components, void 0);
        s.options.__file = "pages/businessPages/checkFace/checkFace2.vue", r.default = s.exports;
    },
    910: function(e, r, t) {
        "use strict";
        t.r(r);
        var a = t(911);
        t.d(r, "render", function() {
            return a.render;
        }), t.d(r, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), t.d(r, "recyclableRender", function() {
            return a.recyclableRender;
        }), t.d(r, "components", function() {
            return a.components;
        });
    },
    911: function(e, r, t) {
        "use strict";
        var a;
        t.r(r), t.d(r, "render", function() {
            return n;
        }), t.d(r, "staticRenderFns", function() {
            return u;
        }), t.d(r, "recyclableRender", function() {
            return c;
        }), t.d(r, "components", function() {
            return a;
        });
        try {
            a = {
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
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                },
                ytDatePicker: function() {
                    return t.e("components/yt-date-picker/yt-date-picker").then(t.bind(null, 3327));
                },
                ytAddressBusiness: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("components/yt-address-business/yt-address-business") ]).then(t.bind(null, 3311));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, u = [];
        n._withStripped = !0;
    },
    912: function(e, r, t) {
        "use strict";
        t.r(r);
        var a = t(913), n = t.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(r, e, function() {
                return a[e];
            });
        }(c);
        r.default = n.a;
    },
    913: function(e, r, t) {
        "use strict";
        (function(e) {
            var a = t(4);
            Object.defineProperty(r, "__esModule", {
                value: !0
            }), r.default = void 0;
            var n = a(t(121)), c = a(t(11)), u = a(t(123));
            function s(e, r) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    r && (a = a.filter(function(r) {
                        return Object.getOwnPropertyDescriptor(e, r).enumerable;
                    })), t.push.apply(t, a);
                }
                return t;
            }
            function o(e) {
                for (var r = 1; r < arguments.length; r++) {
                    var t = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? s(Object(t), !0).forEach(function(r) {
                        (0, c.default)(e, r, t[r]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : s(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
                    });
                }
                return e;
            }
            var i = /^1[0-9]{10}$/, l = /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/, d = {
                data: function() {
                    return {
                        labelWidth: 180,
                        isSubmitting: !1,
                        isCheckFace: !1,
                        aac058Filter: [ "01", "07" ],
                        form: {
                            aac001: "",
                            aac002: "",
                            aac003: "",
                            aac058: "01",
                            aac004: "",
                            aac005: "",
                            aac006: "",
                            aac067: "",
                            aac024: "",
                            aac017: "",
                            aac045: "",
                            aac011: "",
                            aac009: "",
                            aae159: "",
                            aab301: "",
                            aac010: "",
                            aac018: "",
                            aac303: "",
                            aae006: "",
                            aac041: "",
                            aac163: ""
                        },
                        isExitAac002: !1,
                        disabledId: !1,
                        rules: {
                            aac002: [ {
                                required: !0,
                                message: "请输入身份证号!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac058: [ {
                                required: !0,
                                message: "请选择证件类型!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac004: [ {
                                required: !0,
                                message: "请选择性别!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac006: [ {
                                required: !0,
                                message: "请选择出生日期!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac067: [ {
                                required: !0,
                                message: "请输入联系电话!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac005: [ {
                                required: !0,
                                message: "请选择民族!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择学历!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac009: [ {
                                required: !0,
                                message: "请选择户口性质!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac010: [ {
                                required: !0,
                                message: "户口所在地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac018: [ {
                                required: !0,
                                message: "户口所在地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae006: [ {
                                required: !0,
                                message: "常住地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "常住地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac163: [ {
                                required: !0,
                                message: "请选择国籍!",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        isMobilePhone: function(e) {
                            return i.test(e);
                        },
                        ifEmail: function(e) {
                            return l.test(e);
                        },
                        userInfo: "",
                        checkType: "",
                        mobile: ""
                    };
                },
                onLoad: function(e) {
                    e.mobile && (this.mobile = e.mobile);
                },
                methods: {
                    handleCheckFace: function() {
                        var e = this;
                        return (0, u.default)(n.default.mark(function r() {
                            var t;
                            return n.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if (!e.isSubmitting) {
                                        r.next = 2;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 2:
                                    return e.isSubmitting = !0, r.prev = 3, r.next = 6, new Promise(function(r) {
                                        e.$refs.uForm.validate(function(e) {
                                            return r(e);
                                        });
                                    });

                                  case 6:
                                    if (r.sent) {
                                        r.next = 9;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 9:
                                    if ("07" != e.form.aac058) {
                                        r.next = 12;
                                        break;
                                    }
                                    return e.handleOuterRz(), r.abrupt("return");

                                  case 12:
                                    if (e.handleAac002Blur()) {
                                        r.next = 14;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 14:
                                    return t = e.$check.getIdCardMsg(e.form.aac002), r.next = 17, e.$utils.checkFace2(e, {
                                        aac002: e.form.aac002,
                                        aac003: e.form.aac003
                                    });

                                  case 17:
                                    if (!r.sent) {
                                        r.next = 21;
                                        break;
                                    }
                                    return r.next = 21, new Promise(function(r) {
                                        e.$utils.showModal("提示", "认证通过，请继续确认完善个人基本信息并保存！", !1, function() {
                                            e.isCheckFace = !0, e.handleGetPerson(t), r();
                                        });
                                    });

                                  case 21:
                                    r.next = 27;
                                    break;

                                  case 23:
                                    r.prev = 23, r.t0 = r.catch(3), console.error("认证失败:", r.t0), e.$utils.commonTipsModel("认证过程中出现错误");

                                  case 27:
                                    return r.prev = 27, e.isSubmitting = !1, r.finish(27);

                                  case 30:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 3, 23, 27, 30 ] ]);
                        }))();
                    },
                    validateForm: function() {
                        var e = this;
                        return (0, u.default)(n.default.mark(function r() {
                            return n.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.prev = 0, r.next = 3, new Promise(function(r) {
                                        e.$refs.uForm.validate(function(e) {
                                            return r(e);
                                        });
                                    });

                                  case 3:
                                    if (r.sent) {
                                        r.next = 6;
                                        break;
                                    }
                                    return r.abrupt("return", !1);

                                  case 6:
                                    return r.abrupt("return", e.validateFormBeforeSave());

                                  case 9:
                                    return r.prev = 9, r.t0 = r.catch(0), console.error("表单验证错误:", r.t0), r.abrupt("return", !1);

                                  case 13:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 0, 9 ] ]);
                        }))();
                    },
                    handleOuterRz: function() {
                        var e = this;
                        return (0, u.default)(n.default.mark(function r() {
                            var t, a, c, u, s;
                            return n.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    return r.prev = 0, u = {
                                        method: "checkCardInfo",
                                        aac147: e.form.aac002,
                                        aac003: e.form.aac003,
                                        aac058: "553",
                                        aac163: e.form.aac163
                                    }, r.next = 4, e.$appRequest.post({
                                        url: "",
                                        data: o(o({}, u), {}, {
                                            yae100: "10",
                                            isJq: !0
                                        }),
                                        loadStyle: !0
                                    });

                                  case 4:
                                    if (null == (s = r.sent) || null === (t = s.resultData) || void 0 === t || null === (a = t.result) || void 0 === a || null === (c = a.msg) || void 0 === c || !c.startsWith("0")) {
                                        r.next = 9;
                                        break;
                                    }
                                    return r.next = 8, new Promise(function(r) {
                                        e.$utils.showModal("提示", "认证通过，请继续确认完善个人基本信息并保存！", !1, function() {
                                            e.isCheckFace = !0, e.handleGetPerson(), r();
                                        });
                                    });

                                  case 8:
                                    return r.abrupt("return");

                                  case 9:
                                    e.$utils.commonTipsModel("认证失败，请联系管理员！"), r.next = 16;
                                    break;

                                  case 12:
                                    r.prev = 12, r.t0 = r.catch(0), console.error("外国人认证异常:", r.t0), e.$utils.commonTipsModel("认证失败，请联系管理员！");

                                  case 16:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 0, 12 ] ]);
                        }))();
                    },
                    addressBackaac010_dsc: function(e) {
                        this.handleAddressChange(e, "hukou");
                    },
                    addressBackaae006_dsc: function(e) {
                        this.handleAddressChange(e, "changzhu");
                    },
                    handleAddressChange: function(e, r) {
                        var t = "hukou" === r, a = t ? "aab301" : "aac303", n = t ? "aac010" : "aae006", c = t ? "户口所在地" : "常住地";
                        if (this.form[a] = e.areaid, this.form[a].startsWith("53") && this.form[a].endsWith("000")) return this.form[a] = "", 
                        this.form[n] = "", void this.$utils.showToast("".concat(c, "在云南省，需要选择到社区级！"));
                    },
                    validateFormBeforeSave: function() {
                        return -1 !== this.form.aac003.indexOf("游客模式") ? (this.$utils.commonTipsModel("姓名不能包含游客模式"), 
                        !1) : this.isMobilePhone(this.form.aac067) ? this.form.aae159 && !this.ifEmail(this.form.aae159) ? (this.$utils.commonTipsModel("电子邮箱格式有误"), 
                        !1) : "07" !== this.form.aac058 || "9" === this.form.aac002.substr(0, 1) || (this.$utils.commonTipsModel("证件类型选择有误，请重新选择！"), 
                        !1) : (this.$utils.commonTipsModel("请完善联系电话信息或格式有误"), !1);
                    },
                    handleGetPerson: function() {
                        var e = arguments, r = this;
                        return (0, u.default)(n.default.mark(function t() {
                            var a, c, u, s, i, l;
                            return n.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return a = e.length > 0 && void 0 !== e[0] ? e[0] : {}, t.prev = 1, u = {
                                        method: "jy202_hrm120_2",
                                        aac002: r.form.aac002
                                    }, t.next = 5, r.$appRequest.post({
                                        url: "",
                                        data: o({}, u),
                                        loadStyle: !0
                                    });

                                  case 5:
                                    s = t.sent, i = null !== (c = s.ac01VO) && void 0 !== c ? c : {}, l = JSON.parse(JSON.stringify(r.form)), 
                                    i.aac006 = i.aac006 ? r.$utils.momentTime(i.aac006) : i.aac006, i.aac007 = i.aac007 ? r.$utils.momentTime(i.aac007) : i.aac007, 
                                    i.aac046 = i.aac046 ? r.$utils.momentTime(i.aac046) : i.aac046, Object.assign(r.form, i), 
                                    r.form.aac058 = l.aac058, r.form.aac003 = l.aac003, r.form.aac002 = l.aac002, r.mobile && (r.form.aac067 = r.mobile), 
                                    a.gender && a.birthday && (r.disabledId = !0, r.form.aac004 || (r.form.aac004 = a.gender), 
                                    r.form.aac006 || (r.form.aac006 = a.birthday)), t.next = 22;
                                    break;

                                  case 19:
                                    t.prev = 19, t.t0 = t.catch(1), console.error("处理个人信息数据异常:", t.t0);

                                  case 22:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 1, 19 ] ]);
                        }))();
                    },
                    saveEvent: function() {
                        var e = this;
                        return (0, u.default)(n.default.mark(function r() {
                            var t;
                            return n.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if (!e.isSubmitting) {
                                        r.next = 2;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 2:
                                    return e.isSubmitting = !0, r.prev = 3, r.next = 6, e.validateForm();

                                  case 6:
                                    if (r.sent) {
                                        r.next = 9;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 9:
                                    return delete (t = o({}, e.form)).aae036, delete t.aae163, r.next = 14, e.handleTy(t);

                                  case 14:
                                    r.next = 19;
                                    break;

                                  case 16:
                                    r.prev = 16, r.t0 = r.catch(3), console.error("保存失败:", r.t0);

                                  case 19:
                                    return r.prev = 19, e.isSubmitting = !1, r.finish(19);

                                  case 22:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 3, 16, 19, 22 ] ]);
                        }))();
                    },
                    handleAac002Blur: function() {
                        var e = this.form.aac002;
                        if (e) {
                            var r = this.$check.getIdCardMsg(e);
                            if (r.pass) {
                                var t = r.gender, a = r.birthday;
                                return this.form.aac004 = t, this.form.aac006 = a, !0;
                            }
                            return this.$utils.commonTipsModel("身份证号码不合法"), !1;
                        }
                    },
                    handleTy: function(r) {
                        var t = this;
                        return (0, u.default)(n.default.mark(function a() {
                            var c, u;
                            return n.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    return a.prev = 0, a.next = 3, t.$appRequest.post({
                                        url: "/api/auth/realAuth.do",
                                        data: o(o({}, r), {}, {
                                            aac147: r.aac002,
                                            yae100: "10",
                                            aaz692: 8888,
                                            aae011: "小程序经办",
                                            aae400: "10"
                                        }),
                                        loadStyle: !0
                                    });

                                  case 3:
                                    c = a.sent, (u = c.user.loginUser).user_id = u.accountBo.accountId, e.setStorageSync("xas-token", c.token), 
                                    e.setStorageSync("channelCode", u.accountBo.channelCode), e.setStorageSync("userInfo", u), 
                                    e.setStorageSync("memberId", u.user_id), t.$utils.commonTipsModel("信息保存成功"), a.next = 17;
                                    break;

                                  case 13:
                                    a.prev = 13, a.t0 = a.catch(0), console.error("保存处理失败:", a.t0), t.$utils.commonTipsModel("保存失败，请稍后重试");

                                  case 17:
                                  case "end":
                                    return a.stop();
                                }
                            }, a, null, [ [ 0, 13 ] ]);
                        }))();
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            r.default = d;
        }).call(this, t(2).default);
    },
    914: function(e, r, t) {
        "use strict";
        t.r(r);
        var a = t(915), n = t.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            t.d(r, e, function() {
                return a[e];
            });
        }(c);
        r.default = n.a;
    },
    915: function(e, r, t) {}
}, [ [ 908, "common/runtime", "common/vendor" ] ] ]);