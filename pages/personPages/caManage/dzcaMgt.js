require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/caManage/dzcaMgt" ], {
    1788: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var n = a(4);
            a(26), n(a(25));
            var o = n(a(1789));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(o.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1789: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1790), o = a(1792);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return o[t];
            });
        }(i);
        a(1794);
        var r = a(33), s = Object(r.default)(o.default, n.render, n.staticRenderFns, !1, null, "a1febc1a", null, !1, n.components, void 0);
        s.options.__file = "pages/personPages/caManage/dzcaMgt.vue", e.default = s.exports;
    },
    1790: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1791);
        a.d(e, "render", function() {
            return n.render;
        }), a.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(e, "components", function() {
            return n.components;
        });
    },
    1791: function(t, e, a) {
        "use strict";
        var n;
        a.r(e), a.d(e, "render", function() {
            return o;
        }), a.d(e, "staticRenderFns", function() {
            return r;
        }), a.d(e, "recyclableRender", function() {
            return i;
        }), a.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uLoading: function() {
                    return a.e("uview-ui/components/u-loading/u-loading").then(a.bind(null, 3383));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.listDate.length > 0 && !t.showLoading);
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e
                }
            });
        }, i = !1, r = [];
        o._withStripped = !0;
    },
    1792: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1793), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = o.a;
    },
    1793: function(t, e, a) {
        "use strict";
        (function(t, n) {
            var o = a(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = o(a(121)), r = o(a(123)), s = o(a(62)), u = {
                data: function() {
                    return {
                        showLoading: !0,
                        userToken: "",
                        userType: "",
                        qrObj: {},
                        app_id: "",
                        pin: "",
                        operatorCard: "",
                        listDate: [],
                        isShowResult: !1
                    };
                },
                onLoad: function(e) {
                    var a = this, n = t.getStorageSync("xas-token"), o = t.getStorageSync("userInfo");
                    if (n && o || this.$utils.showModalOnce("提示", "无登录信息，请重新登录", !1, function(e) {
                        t.removeStorageSync("xas-token"), t.removeStorageSync("userInfo"), a.$utils.navigateTo("/pages/personPages/logins/login/login");
                    }), this.userToken = n, this.userType = o.userType, e.qrCode) {
                        var i = decodeURIComponent(e.qrCode);
                        i.indexOf("zyjnpxzsqz") > 0 ? this.handleQrCode(i) : (console.log("识别异常！", e.qrCode), 
                        this.$utils.showToast("二维码识别异常！"));
                    }
                },
                methods: {
                    handleQrCode: function(e) {
                        this.qrObj = this.parsesignUrl(e), this.app_id = this.$CaParams.appId, this.pin = this.$CaParams.openTest ? this.$CaParams.pin : t.getStorageSync("pin"), 
                        this.operatorCard = this.$CaParams.openTest ? this.$CaParams.operatorCard : t.getStorageSync("operatorCard"), 
                        console.log("qrObj", this.qrObj), console.log("app_id", this.app_id), console.log("pin", this.pin), 
                        console.log("operatorCard", this.operatorCard), this.$appRequest.post({
                            url: "/external-api/approval/certificate/updateCertificateStatusOfApp",
                            data: {
                                bae111: this.qrObj.notify_url.split(";")[1],
                                bae013After: "4"
                            },
                            loadStyle: !0
                        }), this.handleQrCodeThird();
                    },
                    parsesignUrl: function(t) {
                        for (var e = {}, a = t.split("?")[1].split("&"), n = 0, o = a.length; n < o; n++) {
                            var i = a[n].split("%=%");
                            e[i[0]] = i[1];
                        }
                        return e;
                    },
                    handleQrCodeThird: function() {
                        var e = this;
                        t.showModal({
                            title: "提示",
                            content: "识别到文件签章操作，请确认是否获取单位印章？",
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(t) {
                                t.confirm ? e.firstStep() : e.updateStatus("1");
                            }
                        });
                    },
                    getDefaultList: function() {
                        var e = this;
                        return new Promise(function(a, n) {
                            t.request({
                                url: e.$CaParams.serverUrl + "ws/audit/getCertList",
                                method: "POST",
                                header: {
                                    "Content-Type": "application/json"
                                },
                                data: {
                                    operatorCard: t.getStorageSync("operatorCard"),
                                    operatorPhone: t.getStorageSync("operatorPhone")
                                },
                                success: function(t) {
                                    a(t);
                                },
                                fail: function(t) {
                                    n(t);
                                }
                            });
                        });
                    },
                    signWithPin: function(e) {
                        var a = this, n = "确认是否盖" + e.entName + "单位的印章？";
                        t.showModal({
                            title: "提示",
                            content: n,
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "确定",
                            success: function(n) {
                                if (n.confirm) {
                                    var o = {
                                        app_id: a.app_id,
                                        account_uid: e.accountUId,
                                        task_uid: a.qrObj.task,
                                        pin: a.pin
                                    };
                                    t.request({
                                        url: a.$CaParams.remoteUrl + "api/mini/sign",
                                        method: "POST",
                                        header: {
                                            "Content-Type": "application/json"
                                        },
                                        data: o,
                                        success: function(t) {
                                            200 === t.statusCode ? 0 === t.data.error_code ? (a.secondStep(t.data.data.sign_result), 
                                            a.listDate = [], a.isShowResult = !0) : a.updateStatus("0", t.data.error_message) : a.updateStatus("0", "系统错误!");
                                        },
                                        fail: function(t) {
                                            a.updateStatus("0", "系统错误!");
                                        }
                                    });
                                } else n.cancel && (a.listDate = [], a.updateStatus("1"));
                            }
                        });
                    },
                    firstStep: function() {
                        var e = this;
                        return (0, r.default)(i.default.mark(function a() {
                            var n;
                            return i.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    if ("" != e.pin) {
                                        a.next = 3;
                                        break;
                                    }
                                    return t.showToast({
                                        title: "PIN码不能为空",
                                        icon: "none"
                                    }), a.abrupt("return");

                                  case 3:
                                    return a.next = 5, e.getDefaultList();

                                  case 5:
                                    n = a.sent, e.listDate = n.data.data, e.showLoading = !1, 1 == e.listDate.length ? e.signWithPin(n.data.data[0]) : 0 == e.listDate.length && (e.$utils.showToast("无所属单位印章！"), 
                                    e.updateStatus("1"));

                                  case 9:
                                  case "end":
                                    return a.stop();
                                }
                            }, a);
                        }))();
                    },
                    secondStep: function(e) {
                        var a = this, n = {
                            notify_url: this.qrObj.notify_url,
                            data: {
                                degist: this.qrObj.degist,
                                taskId: this.qrObj.taskId,
                                qrcodeId: this.qrObj.task,
                                digestSignture: e
                            }
                        };
                        t.request({
                            url: this.$CaParams.serverUrl + "ws/audit/signResult",
                            method: "POST",
                            header: {
                                "Content-Type": "application/json"
                            },
                            data: n,
                            success: function(t) {
                                200 == t.data.status ? (console.log(555555555555555, JSON.parse(t.data.data)), a.thirdStep(JSON.parse(t.data.data).fileBase64), 
                                a.showLoading = !1) : (a.showLoading = !1, a.updateStatus("0", "扫码签章失败，请重试!")), 
                                a.listDate = [];
                            },
                            fail: function(t) {
                                a.showLoading = !1, a.listDate = [], a.updateStatus("0", "网络错误!");
                            }
                        });
                    },
                    base64ToTempFilePath: function(e, a) {
                        var o = e.replace(/^data:\w+\/\w+;base64,/, ""), i = this.qrObj.notify_url.split(";"), r = "培训合格证书";
                        i.length >= 4 ? r = r + "_" + i[3] + ".pdf" : r += ".pdf";
                        var s = "".concat(n.env.USER_DATA_PATH, "/").concat(r);
                        t.getFileSystemManager().writeFile({
                            filePath: s,
                            data: o,
                            encoding: "base64",
                            success: function() {
                                a(null, s);
                            },
                            fail: function(t) {
                                a(t, null);
                            }
                        });
                    },
                    thirdStep: function(e) {
                        var a = this;
                        this.base64ToTempFilePath(e, function(e, n) {
                            if (e) return console.error("文件名称转换失败", e), void a.updateStatus("0", "文件名称转换失败!");
                            console.log(6666666, n);
                            var o = a.qrObj.notify_url.split(";"), i = "培训合格证书";
                            o.length >= 4 ? i = i + "_" + o[3] + ".pdf" : i += ".pdf", console.log("上传的字段中文件名称----------", i), 
                            t.uploadFile({
                                url: s.default.uploadFileUrl,
                                filePath: n,
                                name: "file",
                                formData: {
                                    signKey: "wxapp",
                                    filename: i
                                },
                                header: {
                                    "content-type": "application/json"
                                },
                                success: function(t) {
                                    if ("0" === JSON.parse(t.data).appcode) {
                                        var e = JSON.parse(t.data);
                                        a.fourthStep(e.data.fileId);
                                    } else a.updateStatus("0", "文件上传出错!");
                                },
                                fail: function(t) {
                                    a.updateStatus("0", "文件上传出错!");
                                },
                                complete: function() {
                                    t.hideLoading();
                                }
                            });
                        });
                    },
                    fourthStep: function(e) {
                        var a, n = this, o = t.getStorageSync("userInfo"), i = null === (a = o.accountBo.agencyBoList.filter(function(t) {
                            return t.mobile === o.appletPhone;
                        })[0]) || void 0 === a ? void 0 : a.name;
                        this.$appRequest.post({
                            url: "/external-api/approval/certificate/certificateCallback",
                            data: {
                                bae111: this.qrObj.notify_url.split(";")[1],
                                degist: this.qrObj.degist,
                                taskId: this.qrObj.taskId,
                                digestSignture: e,
                                bdf002: o.aab004,
                                bae005: o.accountBo.accountId,
                                aac003: i,
                                customerPreId: this.qrObj.notify_url.split(";")[2]
                            },
                            loadStyle: !0
                        }).then(function(e) {
                            "0" === e.appcode && !0 === e.data ? (n.isShowResult = !1, t.showModal({
                                title: "签章成功",
                                content: "签章成功，请返回PC端刷新状态！",
                                showCancel: !1,
                                confirmText: "确定",
                                success: function(e) {
                                    e.confirm && t.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }
                            })) : n.updateStatus("0", "扫码签章失败，请重试!");
                        }).catch(function() {
                            n.updateStatus("0", "扫码签章失败，请重试!");
                        }).finally(function() {
                            n.isShowResult = !1;
                        });
                    },
                    updateStatus: function(e, a) {
                        var n = this;
                        "1" === e ? (t.reLaunch({
                            url: "/pages/index/index"
                        }), this.$appRequest.post({
                            url: "/external-api/approval/certificate/updateCertificateStatusOfApp",
                            data: {
                                bae111: this.qrObj.notify_url.split(";")[1],
                                bae013After: "1"
                            },
                            loadStyle: !0
                        })) : this.$appRequest.post({
                            url: "/external-api/approval/certificate/updateCertificateStatusOfApp",
                            data: {
                                bae111: this.qrObj.notify_url.split(";")[1],
                                bae013After: "1"
                            },
                            loadStyle: !0
                        }).then(function(t) {}).finally(function() {
                            n.isShowResult = !1, t.showModal({
                                title: "签章失败",
                                content: a,
                                showCancel: !1,
                                confirmText: "确定",
                                success: function(e) {
                                    e.confirm && t.reLaunch({
                                        url: "/pages/index/index"
                                    });
                                }
                            });
                        });
                    }
                }
            };
            e.default = u;
        }).call(this, a(2).default, a(1).default);
    },
    1794: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1795), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = o.a;
    },
    1795: function(t, e, a) {}
}, [ [ 1788, "common/runtime", "common/vendor" ] ] ]);