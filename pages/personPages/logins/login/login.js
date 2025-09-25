require("../../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/logins/login/login" ], {
    1445: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1446));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1446: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1447), o = t(1449);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(1451);
        var s = t(33), c = Object(s.default)(o.default, r.render, r.staticRenderFns, !1, null, "70a6e137", null, !1, r.components, void 0);
        c.options.__file = "pages/personPages/logins/login/login.vue", n.default = c.exports;
    },
    1447: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1448);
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
    1448: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return s;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                },
                uPopup: function() {
                    return t.e("uview-ui/components/u-popup/u-popup").then(t.bind(null, 3173));
                },
                uSelect: function() {
                    return t.e("uview-ui/components/u-select/u-select").then(t.bind(null, 3234));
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
        }, a = !1, s = [];
        o._withStripped = !0;
    },
    1449: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1450), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1450: function(e, n, t) {
        "use strict";
        (function(e, r) {
            var o = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var a = o(t(121)), s = o(t(13)), c = o(t(123)), u = {
                data: function() {
                    return {
                        isLoading: !1,
                        choiceList: [ {
                            type: 1,
                            loginType: 10,
                            title: "个人用户业务办理",
                            decr: "找工作灵活用工服务于未就业人员的职业规划求职办理…",
                            iconSrc: this.$baseImgSrc + "/static/images/login/ic_person_head.png"
                        }, {
                            type: 2,
                            loginType: 20,
                            title: "单位用户业务办理",
                            decr: "招人才发布岗位提供薪酬良好的工作环境让员工施展才华…",
                            iconSrc: this.$baseImgSrc + "/static/images/company.png"
                        } ],
                        unitsList: [],
                        popupShow: !1,
                        selectorShow: !1,
                        appletPhone: "",
                        baseImgSrc: this.$baseImgSrc,
                        customStyle: {
                            width: "154rpx",
                            height: "50rpx",
                            lineHeight: "50rpx",
                            backgroundImage: "linear-gradient(180deg, #54A8FE 0%, #2847DF 100%)",
                            borderRadius: "53rpx",
                            fontFamily: "PingFangSC-Semibold",
                            fontSize: "26rpx",
                            color: "#FFFFFF",
                            fontWeight: "600",
                            textAlign: "center",
                            outline: "none"
                        }
                    };
                },
                methods: {
                    getPhoneNumber: function(n) {
                        var t = this;
                        return (0, c.default)(a.default.mark(function r() {
                            var o, s, c;
                            return a.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if (!t.isLoading) {
                                        r.next = 2;
                                        break;
                                    }
                                    return r.abrupt("return");

                                  case 2:
                                    if (t.isLoading = !0, console.log("获取手机号回调触发", n.detail.errMsg), n.detail.code && !n.detail.errMsg.includes("fail")) {
                                        r.next = 8;
                                        break;
                                    }
                                    return t.$utils.showToast("您已取消授权获取手机号"), t.isLoading = !1, r.abrupt("return");

                                  case 8:
                                    return r.prev = 8, r.next = 11, t.wxLoginPromise();

                                  case 11:
                                    if ((o = r.sent).code) {
                                        r.next = 15;
                                        break;
                                    }
                                    return t.$utils.showToast("获取登录凭证失败"), r.abrupt("return");

                                  case 15:
                                    return r.next = 17, t.$appRequest.post({
                                        url: "/api/login/loginAuth.do",
                                        data: {
                                            authType: "PHONE",
                                            userType: "UT01",
                                            code: n.detail.code,
                                            code2: o.code,
                                            yae100: "10",
                                            timestamp: new Date().getTime()
                                        },
                                        loadStyle: !0
                                    });

                                  case 17:
                                    if ((s = r.sent) && s.user) {
                                        r.next = 21;
                                        break;
                                    }
                                    return t.$utils.showToast("获取用户信息失败"), r.abrupt("return");

                                  case 21:
                                    if (s.user.loginUser) {
                                        r.next = 25;
                                        break;
                                    }
                                    return r.next = 24, t.showAuthModal("未查询到人员信息，请先实名认证！", "/pages/businessPages/checkFace/checkFace?mobile=".concat(s.user.appletPhone, "&openId=").concat(s.user.openId));

                                  case 24:
                                    return r.abrupt("return");

                                  case 25:
                                    if ((c = s.user.loginUser).realFlag) {
                                        r.next = 30;
                                        break;
                                    }
                                    return r.next = 29, t.showAuthModal("实名认证信息已过期，请重新实名认证！", "/pages/businessPages/checkFace/checkFace?mobile=".concat(c.appletPhone, "&openId=").concat(c.openId));

                                  case 29:
                                    return r.abrupt("return");

                                  case 30:
                                    return c.user_id = c.accountBo.accountId, e.setStorageSync("xas-token", s.token), 
                                    e.setStorageSync("channelCode", c.accountBo.channelCode), e.setStorageSync("userInfo", c), 
                                    e.setStorageSync("memberId", c.user_id), r.prev = 35, r.next = 38, t.queryData1WithUserInfo(c);

                                  case 38:
                                    r.next = 43;
                                    break;

                                  case 40:
                                    r.prev = 40, r.t0 = r.catch(35), console.error("CA证书信息查询失败，但不影响登录流程", r.t0);

                                  case 43:
                                    t.$utils.navigateTo("/pages/index/index"), r.next = 50;
                                    break;

                                  case 46:
                                    r.prev = 46, r.t1 = r.catch(8), console.error("登录过程发生错误:", r.t1), r.t1 && "string" == typeof r.t1 && (r.t1.includes("40029") || r.t1.includes("code 无效")) ? t.$utils.showToast("授权码已过期，请重新点击获取手机号") : t.$utils.showToast("登录失败，请稍后重试");

                                  case 50:
                                    return r.prev = 50, t.isLoading = !1, r.finish(50);

                                  case 53:
                                  case "end":
                                    return r.stop();
                                }
                            }, r, null, [ [ 8, 46, 50, 53 ], [ 35, 40 ] ]);
                        }))();
                    },
                    wxLoginPromise: function() {
                        return new Promise(function(e, n) {
                            r.login({
                                success: e,
                                fail: n
                            });
                        });
                    },
                    showAuthModal: function(n, t) {
                        return new Promise(function(r) {
                            e.showModal({
                                title: "温馨提示",
                                content: n,
                                showCancel: !1,
                                success: function(n) {
                                    n.confirm && t && e.navigateTo({
                                        url: t
                                    }), r();
                                }
                            });
                        });
                    },
                    queryData1WithUserInfo: function(n) {
                        if (!(n && n.naturalBo && n.naturalBo.mobile && n.naturalBo.certNo)) return console.error("queryData1WithUserInfo: 缺少必要的用户信息", n), 
                        Promise.reject("缺少必要的用户信息无法查询CA");
                        var t = {
                            method: "jy001QueryOrgUserByMobile",
                            mobile: n.naturalBo.mobile,
                            disSenseForWt: JSON.stringify([ {
                                key: "mobile",
                                type: "3"
                            } ])
                        };
                        return this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            var r;
                            return null != t && null !== (r = t.result) && void 0 !== r && r.userid ? (console.log("CA证书信息查询成功:", t), 
                            e.setStorageSync("pin", "12345678"), e.setStorageSync("operatorCard", n.naturalBo.certNo), 
                            e.setStorageSync("operatorPhone", n.naturalBo.mobile), e.setStorageSync("caPhone", n.naturalBo.mobile), 
                            !0) : (console.warn("CA证书信息查询成功，但未找到有效的 userid:", t), Promise.reject("未查询到有效的CA用户信息"));
                        }).catch(function(e) {
                            return console.error("CA证书信息查询接口调用失败:", e), Promise.reject(e);
                        });
                    },
                    getPhoneNumberDW: function(e) {
                        var n = this;
                        return (0, c.default)(a.default.mark(function t() {
                            var r, o;
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    if (!n.isLoading) {
                                        t.next = 2;
                                        break;
                                    }
                                    return t.abrupt("return");

                                  case 2:
                                    if (n.isLoading = !0, console.log("单位登录 - 获取手机号回调触发", e.detail.errMsg), n.unitsList = [], 
                                    n.popupShow = !1, t.prev = 6, e.detail.code && !e.detail.errMsg.includes("fail")) {
                                        t.next = 11;
                                        break;
                                    }
                                    return n.$utils.showToast("您已取消授权获取手机号"), n.isLoading = !1, t.abrupt("return");

                                  case 11:
                                    return t.next = 13, n.wxLoginPromise();

                                  case 13:
                                    if ((r = t.sent).code) {
                                        t.next = 16;
                                        break;
                                    }
                                    throw new Error("获取登录凭证失败");

                                  case 16:
                                    return t.next = 18, n.$appRequest.post({
                                        url: "/api/login/appletUnitLoginByPhone.do",
                                        data: {
                                            authType: "DW_PHONE",
                                            userType: "UT02",
                                            code: e.detail.code,
                                            code2: r.code,
                                            yae100: "10",
                                            timestamp: new Date().getTime()
                                        },
                                        loadStyle: !0
                                    });

                                  case 18:
                                    return o = t.sent, console.log("单位手机号登录初步结果:", o), t.next = 22, n.handleLoginResponse(o);

                                  case 22:
                                    t.next = 27;
                                    break;

                                  case 24:
                                    t.prev = 24, t.t0 = t.catch(6), n.handleLoginError(t.t0);

                                  case 27:
                                    return t.prev = 27, n.isLoading = !1, t.finish(27);

                                  case 30:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 6, 24, 27, 30 ] ]);
                        }))();
                    },
                    handleLoginResponse: function(e) {
                        var n = this;
                        return (0, c.default)(a.default.mark(function t() {
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    if (null == e || !e.user || "object" !== (0, s.default)(e) || Array.isArray(e.data)) {
                                        t.next = 7;
                                        break;
                                    }
                                    return console.log("手机号对应单个单位，进行信息检查..."), t.next = 4, n.checkInfo(e, !1);

                                  case 4:
                                    return t.abrupt("return", t.sent);

                                  case 7:
                                    if (!(null != e && e.data && Array.isArray(e.data) && e.data.length > 1)) {
                                        t.next = 15;
                                        break;
                                    }
                                    return console.log("手机号对应多个单位，弹出选择框..."), n.appletPhone = e.appletPhone, n.unitsList = e.data, 
                                    n.selectorShow = !0, t.abrupt("return", !0);

                                  case 15:
                                    if (!(null != e && e.code && null != e && e.bae096 && null != e && e.bae097) || null != e && e.user) {
                                        t.next = 22;
                                        break;
                                    }
                                    return t.next = 18, n.$utils.showModal("提示", e.message || "还未实名，请前往实名！", !0, null, null, "实名认证");

                                  case 18:
                                    return n.checkInfo2(e), t.abrupt("return", !0);

                                  case 22:
                                    if (!("未获取到经办单位" === (null == e ? void 0 : e.message) || "string" == typeof e && e.includes("未获取到经办单位"))) {
                                        t.next = 28;
                                        break;
                                    }
                                    return t.next = 25, n.$utils.showModal("提示", "未查询到您与单位的关联信息。\n可能原因:\n1. 单位未将您登记为经办人\n2. CA尚未审核通过\n若未申请CA，可前往申请。", !0, function() {
                                        return n.$utils.navigateTo("/pages/personPages/logins/loginAccount/caWeb");
                                    }, "前往申请");

                                  case 25:
                                    return t.abrupt("return", !0);

                                  case 28:
                                    throw new Error((null == e ? void 0 : e.message) || "未查询到关联的单位信息");

                                  case 29:
                                  case "end":
                                    return t.stop();
                                }
                            }, t);
                        }))();
                    },
                    handleLoginError: function(e) {
                        var n = this;
                        console.error("单位手机号登录过程发生错误:", e);
                        var t = "string" == typeof e ? e : (null == e ? void 0 : e.message) || "";
                        t.includes("未获取到经办单位") ? this.$utils.showModal("提示", "未查询到您与单位的关联信息。请确认：\n1. 您是否已申请CA并审核通过？\n2. 单位是否已将此手机号登记为经办人？", !0, function() {
                            return n.$utils.navigateTo("/pages/personPages/logins/loginAccount/caWeb");
                        }, "前往申请") : t.includes("40029") || t.includes("code 无效") ? this.$utils.showToast("授权码已过期，请重新点击登录") : this.$utils.showToast(t || "登录失败，请稍后重试");
                    },
                    unitsConfirm: function(e) {
                        var n = this;
                        return (0, c.default)(a.default.mark(function t() {
                            var r, o, s;
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    if (!n.isLoading) {
                                        t.next = 2;
                                        break;
                                    }
                                    return t.abrupt("return");

                                  case 2:
                                    if (e && 0 !== e.length && e[0] && e[0].value) {
                                        t.next = 5;
                                        break;
                                    }
                                    return n.$utils.showToast("请选择一个单位"), t.abrupt("return");

                                  case 5:
                                    if (n.appletPhone) {
                                        t.next = 10;
                                        break;
                                    }
                                    return console.error("unitsConfirm: appletPhone 丢失，无法继续"), n.$utils.showToast("登录状态异常，请重新尝试"), 
                                    n.popupShow = !0, t.abrupt("return");

                                  case 10:
                                    return r = e[0].value, console.log("选择单位确认:", r), n.isLoading = !0, t.prev = 13, 
                                    t.next = 16, n.$appRequest.post({
                                        url: "/api/login/loginAuth.do",
                                        data: {
                                            corpNo: r,
                                            userType: "UT02",
                                            authType: "CERT_NO",
                                            appletIsCA: !0,
                                            appletPhone: n.appletPhone
                                        },
                                        loadStyle: !0
                                    });

                                  case 16:
                                    return o = t.sent, t.next = 19, n.checkInfo(o, !0);

                                  case 19:
                                    t.sent || console.log("unitsConfirm: 登录检查失败"), t.next = 29;
                                    break;

                                  case 23:
                                    t.prev = 23, t.t0 = t.catch(13), console.error("选择单位后登录失败:", t.t0), s = "string" == typeof t.t0 ? t.t0 : (null === t.t0 || void 0 === t.t0 ? void 0 : t.t0.message) || "登录失败，请稍后重试", 
                                    n.$utils.showToast(s), n.selectorShow = !0;

                                  case 29:
                                    return t.prev = 29, n.isLoading = !1, t.finish(29);

                                  case 32:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 13, 23, 29, 32 ] ]);
                        }))();
                    },
                    checkInfo2: function(n) {
                        var t = this, r = n.bae096, o = n.bae097;
                        e.navigateTo({
                            url: "/pages/businessPages/checkFace/checkFace3?mobile=".concat(r, "&openId=").concat(o),
                            events: {
                                verificationCompleted: function() {
                                    var n = (0, c.default)(a.default.mark(function n(r) {
                                        var o, s, c, u;
                                        return a.default.wrap(function(n) {
                                            for (;;) switch (n.prev = n.next) {
                                              case 0:
                                                if (console.log("login.vue (checkInfo2): 收到 verificationCompleted 事件", r), r) {
                                                    n.next = 5;
                                                    break;
                                                }
                                                return console.error("checkInfo2: verificationCompleted 事件未返回有效数据"), t.$utils.showToast("认证信息更新失败，请重试"), 
                                                n.abrupt("return");

                                              case 5:
                                                if (!1 !== r.success) {
                                                    n.next = 9;
                                                    break;
                                                }
                                                return console.error("checkInfo2: 实名认证流程失败:", r.error), t.$utils.showToast(r.error || "实名认证失败，请重试"), 
                                                n.abrupt("return");

                                              case 9:
                                                if (r.token && (e.setStorageSync("xas-token", r.token), console.log("认证后，临时存储 token")), 
                                                !0 !== r.isMultiAgency) {
                                                    n.next = 16;
                                                    break;
                                                }
                                                o = r.agencies, s = r.appletPhone, Array.isArray(o) && s ? o.length > 0 ? (console.log("认证后有多个单位，弹出选择器"), 
                                                t.appletPhone = s, t.unitsList = o, t.selectorShow = !0) : (console.warn("认证后返回了空机构列表"), 
                                                t.$utils.showToast("认证成功，但未找到您在该单位的经办人信息")) : (console.error("认证后返回的多机构数据无效或不完整", r), 
                                                t.$utils.showToast("认证信息异常，请重试")), n.next = 33;
                                                break;

                                              case 16:
                                                if (!1 !== r.isMultiAgency || !r.userInfo) {
                                                    n.next = 31;
                                                    break;
                                                }
                                                if (c = r.userInfo, u = r.token, console.log("认证后只有一个单位，直接登录"), null == c || !c.accountBo) {
                                                    n.next = 27;
                                                    break;
                                                }
                                                return n.next = 23, t.proceedWithUnitLogin(c, u, !1);

                                              case 23:
                                                n.sent || console.log("checkInfo2: proceedWithUnitLogin 处理失败"), n.next = 29;
                                                break;

                                              case 27:
                                                console.error("认证后返回的单机构 userInfo 结构不完整", c), t.$utils.showToast("认证信息异常，请重试");

                                              case 29:
                                                n.next = 33;
                                                break;

                                              case 31:
                                                console.error("checkInfo2: verificationCompleted 事件返回数据结构无法识别", r), t.$utils.showToast("认证信息更新失败，请重试");

                                              case 33:
                                              case "end":
                                                return n.stop();
                                            }
                                        }, n);
                                    }));
                                    return function(e) {
                                        return n.apply(this, arguments);
                                    };
                                }()
                            },
                            fail: function(e) {
                                t.$utils.showToast("无法打开实名认证页面");
                            }
                        });
                    },
                    checkInfo: function(e, n) {
                        var t = this;
                        return (0, c.default)(a.default.mark(function r() {
                            var o, s, c, u, i;
                            return a.default.wrap(function(r) {
                                for (;;) switch (r.prev = r.next) {
                                  case 0:
                                    if (null != e && null !== (o = e.user) && void 0 !== o && null !== (s = o.loginUser) && void 0 !== s && s.accountBo) {
                                        r.next = 5;
                                        break;
                                    }
                                    return console.error("checkInfo: 登录响应数据结构不完整", e), t.$utils.showToast("登录信息获取失败，请重试"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 5:
                                    if (!(c = e.user.loginUser).accountBo.accountId) {
                                        r.next = 10;
                                        break;
                                    }
                                    c.user_id = c.accountBo.accountId, r.next = 14;
                                    break;

                                  case 10:
                                    return console.error("checkInfo: accountBo 中缺少 accountId"), t.$utils.showToast("用户信息不完整，无法登录"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 14:
                                    if (u = c.accountBo.agencyBoList, i = c.appletPhone) {
                                        r.next = 21;
                                        break;
                                    }
                                    return console.error("checkInfo: 无法获取当前登录手机号"), t.$utils.showToast("无法获取登录手机号信息"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 21:
                                    if (Array.isArray(u)) {
                                        r.next = 26;
                                        break;
                                    }
                                    return console.warn("checkInfo: 经办人列表(agencyBoList)格式错误或不存在"), t.$utils.showToast("未找到有效的经办单位信息"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 26:
                                    if (0 !== u.length) {
                                        r.next = 31;
                                        break;
                                    }
                                    return console.warn("checkInfo: 经办人列表(agencyBoList)为空"), t.$utils.showToast("未找到您在此单位的经办人信息"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 31:
                                    if (1 !== u.length) {
                                        r.next = 37;
                                        break;
                                    }
                                    return r.next = 34, t.proceedWithUnitLogin(c, e.token, n);

                                  case 34:
                                    return r.abrupt("return", r.sent);

                                  case 37:
                                    if (!(u.length > 1) || n) {
                                        r.next = 45;
                                        break;
                                    }
                                    return console.log("checkInfo: 初始登录即有多个单位，弹出选择器"), t.appletPhone = i, t.unitsList = u, 
                                    t.selectorShow = !0, r.abrupt("return", !1);

                                  case 45:
                                    if (!(u.length > 1 && n)) {
                                        r.next = 50;
                                        break;
                                    }
                                    return console.error("checkInfo: 从选择器确认后，仍收到多个单位信息", c), t.$utils.showToast("单位选择后信息校验异常，请重试"), 
                                    t.selectorShow = !0, r.abrupt("return", !1);

                                  case 50:
                                    return console.error("checkInfo: 未知的 agencyBoList 状态", u), t.$utils.showToast("登录检查时发生未知错误"), 
                                    n && (t.selectorShow = !0), r.abrupt("return", !1);

                                  case 54:
                                  case "end":
                                    return r.stop();
                                }
                            }, r);
                        }))();
                    },
                    resumeUnitLogin: function(e, n) {
                        var t, r;
                        if (null == e || null === (t = e.user) || void 0 === t || null === (r = t.loginUser) || void 0 === r || !r.accountBo) return console.error("resumeUnitLogin: 原始响应数据结构不完整", e), 
                        this.$utils.showToast("恢复登录失败，请重试"), void (n && (this.selectorShow = !0));
                        var o = e.user.loginUser;
                        o.user_id = o.accountBo.accountId, this.proceedWithUnitLogin(o, e.token, n);
                    },
                    proceedWithUnitLogin: function(n, t, r) {
                        var o = this;
                        return (0, c.default)(a.default.mark(function s() {
                            var c, u, i, l;
                            return a.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    if (null != n && null !== (c = n.accountBo) && void 0 !== c && c.agencyBoList && n.appletPhone) {
                                        a.next = 5;
                                        break;
                                    }
                                    return console.error("proceedWithUnitLogin: 传入的 userInfo 或必要信息不完整", n), o.$utils.showToast("登录处理失败，缺少必要信息"), 
                                    r && (o.selectorShow = !0), a.abrupt("return", !1);

                                  case 5:
                                    if (u = n.accountBo.agencyBoList, i = n.appletPhone, Array.isArray(u) && 0 !== u.length) {
                                        a.next = 12;
                                        break;
                                    }
                                    return console.error("proceedWithUnitLogin: agencyBoList 无效"), o.$utils.showToast("未找到有效的经办人信息"), 
                                    r && (o.selectorShow = !0), a.abrupt("return", !1);

                                  case 12:
                                    if (l = u.find(function(e) {
                                        return e.mobile === i;
                                    })) {
                                        a.next = 18;
                                        break;
                                    }
                                    return console.error("proceedWithUnitLogin: 无法在 agencyBoList 中找到手机号 ".concat(i, " 的匹配项")), 
                                    o.$utils.showToast("登录手机号与单位登记的经办人手机号不一致"), r && (o.selectorShow = !0), a.abrupt("return", !1);

                                  case 18:
                                    if (l.certNo) {
                                        a.next = 23;
                                        break;
                                    }
                                    return console.warn("proceedWithUnitLogin: 匹配到的经办人缺少身份证号(certNo)"), o.$utils.showToast("经办人信息不完整(缺少身份证号)"), 
                                    r && (o.selectorShow = !0), a.abrupt("return", !1);

                                  case 23:
                                    return console.log("准备存储用户信息和CA信息:", {
                                        token: t ? "有效" : "无效",
                                        channelCode: n.accountBo.channelCode,
                                        user_id: n.user_id,
                                        caInfo: {
                                            certNo: l.certNo,
                                            mobile: l.mobile
                                        }
                                    }), a.prev = 24, e.setStorageSync("xas-token", t), n.accountBo.channelCode ? e.setStorageSync("channelCode", n.accountBo.channelCode) : console.warn("proceedWithUnitLogin: accountBo 中缺少 channelCode"), 
                                    e.setStorageSync("userInfo", n), n.user_id ? e.setStorageSync("memberId", n.user_id) : console.warn("proceedWithUnitLogin: userInfo 中缺少 user_id"), 
                                    e.setStorageSync("pin", "12345678"), e.setStorageSync("operatorCard", l.certNo), 
                                    e.setStorageSync("operatorPhone", l.mobile), e.setStorageSync("caPhone", l.mobile), 
                                    e.reLaunch({
                                        url: "/pages/unitPages/jobApplication/jobApplication"
                                    }), a.abrupt("return", !0);

                                  case 37:
                                    return a.prev = 37, a.t0 = a.catch(24), console.error("存储用户信息时发生错误:", a.t0), o.$utils.showToast("登录信息保存失败，请重试"), 
                                    r && (o.selectorShow = !0), a.abrupt("return", !1);

                                  case 43:
                                  case "end":
                                    return a.stop();
                                }
                            }, s, null, [ [ 24, 37 ] ]);
                        }))();
                    },
                    fnLogin: function(e) {
                        var n = 1 === e ? 10 : 20;
                        this.$utils.navigateTo("/pages/personPages/logins/loginAccount/loginAccount?loginType=".concat(n));
                    }
                },
                onLoad: function() {}
            };
            n.default = u;
        }).call(this, t(2).default, t(1).default);
    },
    1451: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1452), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1452: function(e, n, t) {}
}, [ [ 1445, "common/runtime", "common/vendor" ] ] ]);