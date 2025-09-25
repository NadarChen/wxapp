(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/examinee/chooseRole" ], {
    2900: function(e, t, o) {
        "use strict";
        (function(e, t) {
            var n = o(4);
            o(26), n(o(25));
            var a = n(o(2901));
            e.__webpack_require_UNI_MP_PLUGIN__ = o, t(a.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    2901: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(2902), a = o(2904);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(s);
        o(2906);
        var i = o(33), r = Object(i.default)(a.default, n.render, n.staticRenderFns, !1, null, "9bec5766", null, !1, n.components, void 0);
        r.options.__file = "pageSkill/examinee/chooseRole.vue", t.default = r.exports;
    },
    2902: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(2903);
        o.d(t, "render", function() {
            return n.render;
        }), o.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), o.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), o.d(t, "components", function() {
            return n.components;
        });
    },
    2903: function(e, t, o) {
        "use strict";
        o.r(t), o.d(t, "render", function() {
            return n;
        }), o.d(t, "staticRenderFns", function() {
            return s;
        }), o.d(t, "recyclableRender", function() {
            return a;
        }), o.d(t, "components", function() {});
        var n = function() {
            var e = this, t = (e.$createElement, e._self._c, e.listDate.length);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t
                }
            });
        }, a = !1, s = [];
        n._withStripped = !0;
    },
    2904: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(2905), a = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = a.a;
    },
    2905: function(e, t, o) {
        "use strict";
        (function(e, n) {
            var a = o(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var s = a(o(121)), i = a(o(123)), r = o(1110), l = {
                data: function() {
                    return {
                        userToken: "",
                        userType: "",
                        userInfo: null,
                        list: [ {
                            imgUrl: r.choosePerson.role1,
                            roleName: "考生",
                            toUrl: "/pageSkill/examinee/examineeHome/index",
                            bdz055: "6",
                            abckey: "1656897581466632194",
                            role: "role1",
                            type: "UT01",
                            isShow: !0
                        }, {
                            imgUrl: r.choosePerson.role2,
                            roleName: "考评员",
                            toUrl: "/pageSkill/work/workHome/index",
                            bdz055: "3",
                            abckey: "1656896762910887656",
                            role: "role2",
                            type: "UT01",
                            isShow: !1
                        }, {
                            imgUrl: r.choosePerson.role3,
                            roleName: "督导员",
                            toUrl: "/pageSkill/work/workHome/index",
                            bdz055: "1",
                            abckey: "1656896762910897823",
                            role: "role3",
                            type: "UT01",
                            isShow: !1
                        }, {
                            imgUrl: r.choosePerson.role3,
                            roleName: "督导员（外部）",
                            toUrl: "/pageSkill/work/workHome/index",
                            bdz055: "4",
                            abckey: "1656896762910897823",
                            role: "role3",
                            type: "UT01",
                            isShow: !1
                        }, {
                            imgUrl: r.choosePerson.role4,
                            roleName: "监考员",
                            toUrl: "/pageSkill/Invigilator/InvigilatorHome/index",
                            bdz055: "5",
                            abckey: "1816391119736938666",
                            role: "role4",
                            type: "UT01",
                            isShow: !1
                        }, {
                            imgUrl: r.choosePerson.role5,
                            roleName: "考务工作人员",
                            toUrl: "/pageSkill/work/workHome/index",
                            bdz055: "2",
                            abckey: "1816391119736938666",
                            role: "role5",
                            type: "UT01",
                            isShow: !1
                        }, {
                            imgUrl: r.choosePerson.role2,
                            roleName: "单位",
                            toUrl: "/pageSkill/flats/flatsHome/index",
                            bdz055: "7",
                            abckey: "1656896762910456734",
                            role: "role6",
                            type: "UT02",
                            isShow: !1
                        } ],
                        qrObj: {},
                        app_id: "",
                        pin: "",
                        operatorCard: "",
                        listDate: [],
                        accessToken: "",
                        hasRoleList: [],
                        isRouterLogin: !1
                    };
                },
                onLoad: function(t) {
                    var o = this, n = e.getStorageSync("xas-token");
                    if (this.userInfo = e.getStorageSync("userInfo"), n && this.userInfo) {
                        if (this.userToken = n, this.userInfo && (this.userType = this.userInfo.userType), 
                        (0, r.addLogs)(this.userInfo.aac003 + "-账号类型：" + this.userType), "UT01" == this.userType ? this.getRoleList() : "UT02" == this.userType ? this.list.map(function(e, t) {
                            e.type == o.userType && (o.list[t].isShow = !0);
                        }) : this.$utils.navigateTo("/pages/personPages/logins/login/login"), t.qrContent && (t.qrContent.indexOf("jnrcpj") > 0 ? this.handleScanQrCode(t.qrContent) : this.$utils.showToast("二维码识别异常！")), 
                        t.qrCode) {
                            var a = decodeURIComponent(t.qrCode);
                            a.indexOf("jnrcpjdrld") > 0 ? this.handleQrCode(a) : this.$utils.showToast("二维码识别异常！");
                        }
                    } else this.$utils.showModalOnce("提示", "无登录信息，请重新登录", !1, function(t) {
                        e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), o.$utils.navigateTo("/pages/personPages/logins/login/login");
                    });
                },
                methods: {
                    addRole: function() {
                        this.roleIndex < this.list.length && (this.list[this.roleIndex].isShow = !0);
                    },
                    getRoleList: function() {
                        var e = this;
                        this.userInfo && ((0, r.addLogs)(this.userInfo.aac003 + "-userTypeList参数：" + this.userToken), 
                        this.$appRequest.post({
                            url: r.reqPrefix + "/uc/auth/userTypeList",
                            data: {
                                token: this.userToken
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            (0, r.addLogs)(e.userInfo.aac003 + "-userTypeList返回：" + JSON.stringify(t)), t.data && Array.isArray(t.data) && t.data.length > 0 && (e.hasRoleList = t.data);
                            for (var o = 0; o < e.list.length; o++) for (var n = 0; n < e.hasRoleList.length; n++) {
                                if (e.list[o].abckey + "" == e.hasRoleList[n].userTypeCode + "" === "1656896762910887656") {
                                    e.list[o].isShow = !0;
                                    break;
                                }
                                if (e.list[o].abckey + "" == e.hasRoleList[n].userTypeCode + "" && e.list[o].bdz055 + "" == e.hasRoleList[n].bdz055 + "") {
                                    e.list[o].isShow = !0;
                                    break;
                                }
                            }
                        }).catch(function(t) {
                            (0, r.addLogs)(e.userInfo.aac003 + "-userTypeList失败返回：" + JSON.stringify(t)), e.$utils.showToast(t.msg ? t.msg : "获取角色失败，请联系管理员！");
                        }));
                    },
                    toRole: function(t, o) {
                        var n = this;
                        (0, r.addLogs)(this.userInfo.aac003 + "-wxappAuthentication参数：" + JSON.stringify({
                            token: this.userToken,
                            userTypeCode: t.abckey
                        })), this.$appRequest.post({
                            url: r.reqPrefix + "/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: t.abckey
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(o) {
                            (0, r.addLogs)(n.userInfo.aac003 + "-wxappAuthentication返回：" + JSON.stringify(o)), 
                            o.data ? (e.setStorageSync("xas-token", o.data.accessToken), e.setStorageSync("roleObject", {
                                name: t.roleName,
                                id: t.bdz055
                            }), n.getRoleInfo(t)) : n.$utils.showToast(o.msg);
                        }).catch(function(t) {
                            (0, r.addLogs)(n.userInfo.aac003 + "-wxappAuthentication失败返回：" + JSON.stringify(t)), 
                            t.appcode && "0001000007" == t.appcode ? (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                            setTimeout(function() {
                                n.$utils.navigateTo("/pages/personPages/logins/login/login");
                            }, 2e3)) : n.$utils.showToast(t.msg);
                        });
                    },
                    getRoleInfo: function(t) {
                        var o = this;
                        (0, r.addLogs)(this.userInfo.aac003 + "-getInfo参数：" + JSON.stringify({
                            userType: t.bdz055
                        })), this.$appRequest.post({
                            url: r.reqPrefix + "/sa/userInfo/getInfo",
                            data: {
                                userType: t.bdz055
                            },
                            loadStyle: !0
                        }).then(function(n) {
                            (0, r.addLogs)(o.userInfo.aac003 + "-getInfo返回：" + JSON.stringify(n)), "UT02" === t.type ? (e.setStorageSync("roleObj", n.data), 
                            e.navigateTo({
                                url: t.toUrl
                            })) : "0" == n.appcode && n.data ? n.data.aac044 ? (e.setStorageSync("roleObj", n.data), 
                            e.navigateTo({
                                url: t.toUrl
                            })) : o.$utils.showToast("获取个人信息时证件号码为空!") : o.$utils.showToast(n.msg);
                        }).catch(function(e) {
                            (0, r.addLogs)(o.userInfo.aac003 + "-getInfo失败返回：" + JSON.stringify(e)), o.$utils.showToast("服务维护中，请稍后再试!");
                        });
                    },
                    extractLink: function(e) {
                        var t = e.match(/^\$\$\$jnrcpj-monitor-live:<([^>]+)>$/);
                        return t ? t[1] : null;
                    },
                    handleScanQrCode: function(t) {
                        var o = this, a = this.extractLink(t);
                        a ? this.$appRequest.post({
                            url: r.reqPrefix + "/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656897581466632194"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            t.data ? (e.setStorageSync("xas-token", t.data.accessToken), e.setStorageSync("roleName", "考生"), 
                            o.$appRequest.post({
                                url: r.reqPrefix + "/uc/auth/accountIsAdmin",
                                data: {},
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.data) try {
                                    var n = "/pageSkill/monitor/Live/index?live=".concat(encodeURIComponent(a));
                                    setTimeout(function() {
                                        e.reLaunch({
                                            url: n
                                        });
                                    }, 1e3);
                                } catch (e) {
                                    console.log(e), o.$utils.showToast(e);
                                } else o.$utils.showToast("没有该操作权限");
                            })) : o.$utils.showToast(t.msg);
                        }).catch(function(t) {
                            t.appcode && "0001000007" == t.appcode && (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                            setTimeout(function() {
                                o.$utils.navigateTo("/pages/personPages/logins/login/login");
                            }, 2e3));
                        }) : n.showToast({
                            title: "二维码格式错误！",
                            icon: "error"
                        });
                    },
                    handleQrCode: function(t) {
                        this.qrObj = this.parsesignUrl(t), this.app_id = this.$CaParams.appId, this.pin = this.$CaParams.openTest ? this.$CaParams.pin : e.getStorageSync("pin"), 
                        this.operatorCard = this.$CaParams.openTest ? this.$CaParams.operatorCard : e.getStorageSync("operatorCard"), 
                        this.handleQrCodeThird();
                    },
                    parsesignUrl: function(e) {
                        for (var t = {}, o = e.split("?")[1].split("&"), n = 0, a = o.length; n < a; n++) {
                            var s = o[n].split("%=%");
                            t[s[0]] = s[1];
                        }
                        return t;
                    },
                    handleQrCodeThird: function() {
                        var t = this;
                        e.showModal({
                            title: "提示",
                            content: "识别到文件签章操作，请确认是否获取单位印章？",
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(e) {
                                e.confirm ? t.firstStep() : t.$utils.showToast("取消盖章！");
                            }
                        });
                    },
                    getDefaultList: function() {
                        var t = this;
                        return new Promise(function(o, n) {
                            e.request({
                                url: t.$CaParams.serverUrl + "ws/audit/getCertList",
                                method: "POST",
                                header: {
                                    "Content-Type": "application/json"
                                },
                                data: {
                                    operatorCard: e.getStorageSync("operatorCard"),
                                    operatorPhone: e.getStorageSync("operatorPhone")
                                },
                                success: function(e) {
                                    o(e);
                                },
                                fail: function(e) {
                                    n(e);
                                }
                            });
                        });
                    },
                    signWithPin: function(t) {
                        var o = this, n = "确认是否盖" + t.entName + "单位的印章？";
                        e.showModal({
                            title: "提示",
                            content: n,
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(n) {
                                if (n.confirm) {
                                    var a = {
                                        app_id: o.app_id,
                                        account_uid: t.accountUId,
                                        task_uid: o.qrObj.task,
                                        pin: o.pin
                                    };
                                    e.request({
                                        url: o.$CaParams.remoteUrl + "api/mini/sign",
                                        method: "POST",
                                        header: {
                                            "Content-Type": "application/json"
                                        },
                                        data: a,
                                        success: function(t) {
                                            200 === t.statusCode ? 0 === t.data.error_code ? o.secondStep(t.data.data.sign_result) : e.showToast({
                                                title: t.data.error_message,
                                                icon: "none"
                                            }) : e.showToast({
                                                title: "系统错误",
                                                icon: "loading"
                                            });
                                        },
                                        fail: function(t) {
                                            e.showToast({
                                                title: "系统错误",
                                                icon: "loading"
                                            });
                                        }
                                    });
                                } else n.cancel && (o.listDate = [], e.reLaunch({
                                    url: "/pages/index/index"
                                }));
                            }
                        });
                    },
                    firstStep: function() {
                        var t = this;
                        return (0, i.default)(s.default.mark(function o() {
                            return s.default.wrap(function(o) {
                                for (;;) switch (o.prev = o.next) {
                                  case 0:
                                    t.$appRequest.post({
                                        url: r.reqPrefix + "/uc/auth/wxappAuthentication",
                                        data: {
                                            token: t.userToken,
                                            userTypeCode: "1656897581466632194"
                                        },
                                        loadStyle: !0,
                                        headToken: !0
                                    }).then(function(e) {
                                        e.data ? (t.accessToken = e.data.accessToken, t.nextStep()) : t.$utils.showToast(e.msg);
                                    }).catch(function(o) {
                                        o.appcode && "0001000007" == o.appcode && (e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                        setTimeout(function() {
                                            t.$utils.navigateTo("/pages/personPages/logins/login/login");
                                        }, 2e3));
                                    });

                                  case 1:
                                  case "end":
                                    return o.stop();
                                }
                            }, o);
                        }))();
                    },
                    nextStep: function() {
                        var t = this;
                        return (0, i.default)(s.default.mark(function o() {
                            var n;
                            return s.default.wrap(function(o) {
                                for (;;) switch (o.prev = o.next) {
                                  case 0:
                                    if ("" != t.pin) {
                                        o.next = 3;
                                        break;
                                    }
                                    return e.showToast({
                                        title: "PIN码不能为空",
                                        icon: "none"
                                    }), o.abrupt("return");

                                  case 3:
                                    return o.next = 5, t.getDefaultList();

                                  case 5:
                                    n = o.sent, t.listDate = n.data.data, 1 == t.listDate.length ? t.signWithPin(n.data.data[0]) : 0 == t.listDate.length && t.$utils.showToast("无所属单位印章！");

                                  case 8:
                                  case "end":
                                    return o.stop();
                                }
                            }, o);
                        }))();
                    },
                    secondStep: function(t) {
                        var o = this, n = {
                            notify_url: this.qrObj.notify_url,
                            data: {
                                degist: this.qrObj.degist,
                                taskId: this.qrObj.taskId,
                                qrcodeId: this.qrObj.task,
                                digestSignture: t
                            }
                        };
                        e.request({
                            url: this.$CaParams.serverUrl + "ws/audit/signResult",
                            method: "POST",
                            header: {
                                "Content-Type": "application/json"
                            },
                            data: n,
                            success: function(t) {
                                200 == t.data.status ? (o.thirdStep(JSON.parse(t.data.data).fileBase64), o.$utils.showToast("扫码签章成功")) : e.showToast({
                                    title: "扫码签章失败，请重试",
                                    icon: "none"
                                }), o.listDate = [];
                            },
                            fail: function(t) {
                                o.showLoading = !1, o.listDate = [], e.showToast({
                                    title: "网络错误",
                                    icon: "loading"
                                });
                            }
                        });
                    },
                    thirdStep: function(e) {
                        var t = this;
                        this.$appRequest.post({
                            url: r.reqPrefix + "/sa/national/appSure",
                            data: {
                                bdz999: this.accessToken,
                                bdz001: this.qrObj.notify_url.split(":")[1],
                                degist: this.qrObj.degist,
                                taskId: this.qrObj.taskId,
                                digestSignture: e
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            e.data ? t.$utils.showToast("签章成功，请返回PC端刷新状态！") : t.$utils.showToast("操作异常！");
                        });
                    }
                }
            };
            t.default = l;
        }).call(this, o(2).default, o(1).default);
    },
    2906: function(e, t, o) {
        "use strict";
        o.r(t);
        var n = o(2907), a = o.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            o.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = a.a;
    },
    2907: function(e, t, o) {}
}, [ [ 2900, "common/runtime", "common/vendor" ] ] ]);