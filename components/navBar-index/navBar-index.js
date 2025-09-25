(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/navBar-index/navBar-index" ], {
    3138: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(3139), r = t(3141);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        t(3143);
        var i = t(33), s = Object(i.default)(r.default, a.render, a.staticRenderFns, !1, null, "e15768b8", null, !1, a.components, void 0);
        s.options.__file = "components/navBar-index/navBar-index.vue", n.default = s.exports;
    },
    3139: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(3140);
        t.d(n, "render", function() {
            return a.render;
        }), t.d(n, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return a.recyclableRender;
        }), t.d(n, "components", function() {
            return a.components;
        });
    },
    3140: function(e, n, t) {
        "use strict";
        var a;
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uNavbar: function() {
                    return t.e("uview-ui/components/u-navbar/u-navbar").then(t.bind(null, 3814));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                uPopup: function() {
                    return t.e("uview-ui/components/u-popup/u-popup").then(t.bind(null, 3173));
                },
                uTag: function() {
                    return t.e("uview-ui/components/u-tag/u-tag").then(t.bind(null, 3474));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this, n = (e.$createElement, e._self._c, e.__map(e.addrs, function(n, t) {
                return {
                    $orig: e.__get_orig(n),
                    m0: e.fnGetSelectState(n)
                };
            }));
            e._isMounted || (e.e0 = function(n) {
                e.showAddress = !0;
            }, e.e1 = function(n) {
                e.showAddress = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    l0: n
                }
            });
        }, o = !1, i = [];
        r._withStripped = !0;
    },
    3141: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(3142), r = t.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        n.default = r.a;
    },
    3142: function(e, n, t) {
        "use strict";
        (function(e) {
            var a = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var r = a(t(11));
            function o(e, n) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    n && (a = a.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })), t.push.apply(t, a);
                }
                return t;
            }
            function i(e) {
                for (var n = 1; n < arguments.length; n++) {
                    var t = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? o(Object(t), !0).forEach(function(n) {
                        (0, r.default)(e, n, t[n]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(n) {
                        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                    });
                }
                return e;
            }
            var s = {
                name: "navBar-index",
                props: {
                    background: {
                        type: Object,
                        default: function() {
                            return {
                                background: "#044AE3"
                            };
                        }
                    },
                    navBackGround: {
                        type: String,
                        default: ""
                    },
                    isBack: {
                        type: Boolean,
                        default: !1
                    },
                    isTitle: {
                        type: String,
                        default: ""
                    },
                    imgHeight: {
                        type: String,
                        default: "380"
                    },
                    userInfo: {
                        type: Object,
                        default: {}
                    }
                },
                data: function() {
                    return {
                        aab301: "",
                        aab301_dsc: "",
                        district: "",
                        keyword: "",
                        showAddress: !1,
                        addrs: [],
                        selectedAddr: "",
                        qqMap: "",
                        bannerUrl: this.$baseImgSrc + "/static/images/index/bg_index.png"
                    };
                },
                watch: {
                    aab301_dsc: {
                        immediate: !0,
                        deep: !0,
                        handler: function(n) {
                            "UT01" == this.$props.navBackGround ? (e.setStorageSync("aab301_dsc", n), this.bannerUrl = "楚雄彝族自治州" == n ? this.$baseImgSrc + "/static/images/index/bg_cx.png" : this.$baseImgSrc + "/static/images/index/bg_index.png") : this.bannerUrl = this.$baseImgSrc + "/static/images/ic_help_banner.png";
                        }
                    }
                },
                onload: function() {},
                mounted: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: this.$QQMapKey
                    }), this.addrs = this.$appStorage.getProvenceCode(this);
                    var n = e.getStorageSync("city");
                    n && n.label && n.value ? (this.selectedAddr = n.value, this.aab301_dsc = n.label) : this.initLocation();
                },
                methods: {
                    initLocation: function() {
                        var n = this;
                        e.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                n.qqMap.reverseGeocoder({
                                    location: {
                                        latitude: t.latitude,
                                        longitude: t.longitude
                                    },
                                    success: function(t) {
                                        var a = t.result.ad_info.adcode.slice(0, 4), r = n.addrs.find(function(e, n) {
                                            return e.value == a;
                                        });
                                        console.log("isHave", r), r ? (e.setStorageSync("city", {
                                            label: r.label,
                                            value: r.value,
                                            desc: r.desc
                                        }), n.selectedAddr = r.value, n.aab301_dsc = r.label) : (e.setStorageSync("city", {
                                            label: "云南省",
                                            value: "5300",
                                            desc: "yns"
                                        }), n.selectedAddr = "5300", n.aab301_dsc = "云南省");
                                    }
                                });
                            },
                            fail: function(n) {
                                "getLocation:fail auth deny" == n.errMsg && e.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    fnGetSelectState: function(e) {
                        return e.value == this.selectedAddr ? "dark" : "plain";
                    },
                    fnSelectAddr: function(n) {
                        this.selectedAddr = n.value, this.aab301_dsc = n.label, this.showAddress = !1, e.setStorageSync("city", {
                            label: n.label,
                            value: n.value,
                            desc: n.desc
                        }), this.$emit("changeAddr", n);
                    },
                    changeKey: function() {
                        this.userInfo.aac001 && this.$utils.navigateTo("/pages/find/jobRecruit/jobRecruit?keyword=" + this.keyword.replace("。", "")), 
                        this.userInfo.aab001 && this.$utils.navigateTo("/pages/unitPages/talentRecruit/talentRecruit?keyword=" + this.keyword.replace("。", ""));
                    },
                    scan: function() {
                        this.$utils.scanHanle(this);
                    },
                    scan_old: function() {
                        var n = this;
                        if (this.$utils.checkH5Login("10")) {
                            var t = "请使用单位登录！";
                            e.scanCode({
                                onlyFromCamera: !1,
                                scanType: [ "qrCode" ],
                                success: function(a) {
                                    var r = 0;
                                    if (a.result.indexOf("jnrcpjdrld") > 0) r = 6, e.navigateTo({
                                        url: "/pageSkill/examinee/chooseRole?qrCode=".concat(encodeURIComponent(a.result))
                                    }); else if (a.result.indexOf("jnrcpj-renew-ca") > 0) r = 7, e.navigateTo({
                                        url: "/pageSkill/renew/index?qrContent=".concat(encodeURIComponent(a.result))
                                    }); else if (a.result.indexOf("jnrcpj-monitor-live") > 0) r = 5, e.navigateTo({
                                        url: "/pageSkill/monitor/Live/index?qrContent=".concat(encodeURIComponent(a.result))
                                    }); else if (a.result.indexOf("zyjnpxzsqz") > 0) r = 7, e.navigateTo({
                                        url: "/pages/personPages/caManage/dzcaMgt?qrCode=".concat(encodeURIComponent(a.result))
                                    }); else if (a.result.indexOf("notify_url") > 0 && a.result.indexOf("degist") > 0) {
                                        if (r = 1, !n.userInfo.aab001) return void n.$utils.showModal("提示", "ca扫码签章功能" + t, !1);
                                        if (!n.userInfo.appletIsCA) return void n.$utils.showModal("提示", "请使用手机号登录！", !1);
                                        n.signature(a);
                                    } else if (a.result.indexOf("notify_url") > 0 && a.result.indexOf("task") > 0) {
                                        if (r = 2, !n.userInfo.aab001) return void n.$utils.showModal("提示", "ca扫码登录功能" + t, !1);
                                        if (!n.userInfo.appletIsCA) return void n.$utils.showModal("提示", "请使用手机号登录！", !1);
                                        n.caLogin(a);
                                    } else a.result.indexOf("apiCode") > 0 && n.userInfo.aac001 ? (n.tdJob(a), r = 4) : (r = 3, 
                                    n.wxScanLogin(a));
                                    0 !== r || n.$utils.showToast("识别异常！");
                                }
                            });
                        } else this.$outerNeed.toLoginPage(this);
                    },
                    signature: function(n) {
                        var t = this.parsesignUrl(n.result), a = t.qrcodeType, r = t.task || "";
                        if ("ca" === a) {
                            var o = {};
                            o.accountUId = this.account_uid, o.qrcodeId = r, e.navigateTo({
                                url: "../confirmsign/confirmsignca?json=" + JSON.stringify(o)
                            });
                        } else {
                            var i = t.app || "", s = t.type || "", c = t.taskId || "", u = t.degist || "", l = t.notify_url || "";
                            1 == u.includes("=") && (u = u.replace("=", "*"));
                            var d = {};
                            d.appId = i, d.task = r, d.type = s, d.taskId = c, d.degist = u, d.notify_url = encodeURI(l), 
                            e.navigateTo({
                                url: "/pages/personPages/caManage/confirmsign?json=" + JSON.stringify(d)
                            });
                        }
                    },
                    caLogin: function(e) {
                        var n = this.parseUrl(e.result), t = n.app || "", a = n.task || "", r = n.type || "", o = n.qrcodeType || "", i = n.qrcodeId || "", s = n.notify_url || "", c = "/pages/personPages/caManage/confirmqr?appId=" + t + "&qrcodeType=" + o + "&qrcodeId=" + i + "&type=" + r + "&task=" + a + "&server=" + encodeURI(this.$CaParams.remoteUrl) + "&serverUrl=" + encodeURI(this.$CaParams.serverUrl) + "&notify_url=" + encodeURI(s);
                        this.$utils.navigateTo(c);
                    },
                    wxScanLogin: function(n) {
                        this.userInfo = e.getStorageSync("userInfo");
                        var t = "", a = "", r = "";
                        if (this.userInfo.aac001 ? t = this.userInfo.aac002 : this.userInfo.aab001 && (t = this.userInfo.aab998), 
                        "{" == n.result.charAt(0)) {
                            var o = JSON.parse(n.result);
                            a = o.qrcodeId, r = o.channelName;
                        } else a = n.result;
                        var i = "/pages/personPages/caManage/confirm?qrcodeId=" + a + "&key=" + t + "&channelName=" + r;
                        this.$utils.navigateTo(i);
                    },
                    parsesignUrl: function(e) {
                        for (var n = {}, t = e.split("?")[1].split("&"), a = 0, r = t.length; a < r; a++) {
                            var o = t[a].split("%=%");
                            n[o[0]] = o[1];
                        }
                        return n;
                    },
                    parseUrl: function(e) {
                        for (var n = {}, t = e.split("?")[1].split("&"), a = 0, r = t.length; a < r; a++) {
                            var o = t[a].split("=");
                            n[o[0]] = o[1];
                        }
                        return n;
                    },
                    tdJob: function(n) {
                        var t = this, a = JSON.parse(n.result), r = "是否确定投递此岗位？岗位名称：" + a.acb213;
                        a.method = a.apiCode, a.aac002 = this.userInfo.aac002, a.aac003 = this.userInfo.aac003, 
                        a.yae100 = "10", this.$utils.showModal("提示", r, !0, function(n) {
                            t.$appRequest.post({
                                data: i(i({}, a), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(n) {
                                n.serviceSuccess ? e.showModal({
                                    content: "投递成功",
                                    showCancel: !1,
                                    success: function(e) {
                                        e.confirm;
                                    }
                                }) : t.$utils.commonTipsModel(n.errors[0].msg);
                            });
                        }, function(e) {});
                    }
                }
            };
            n.default = s;
        }).call(this, t(2).default);
    },
    3143: function(e, n, t) {
        "use strict";
        t.r(n);
        var a = t(3144), r = t.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return a[e];
            });
        }(o);
        n.default = r.a;
    },
    3144: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/navBar-index/navBar-index-create-component", {
    "components/navBar-index/navBar-index-create-component": function(e, n, t) {
        t("2").createComponent(t(3138));
    }
}, [ [ "components/navBar-index/navBar-index-create-component" ] ] ]);