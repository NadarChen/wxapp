(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/tabBar-index/tabBar-index" ], {
    3152: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3153), i = t(3155);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return i[e];
            });
        }(r);
        t(3157);
        var a = t(33), s = Object(a.default)(i.default, o.render, o.staticRenderFns, !1, null, "9e146b38", null, !1, o.components, void 0);
        s.options.__file = "components/tabBar-index/tabBar-index.vue", n.default = s.exports;
    },
    3153: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3154);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    3154: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return i;
        }), t.d(n, "staticRenderFns", function() {
            return a;
        }), t.d(n, "recyclableRender", function() {
            return r;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uPopup: function() {
                    return t.e("uview-ui/components/u-popup/u-popup").then(t.bind(null, 3173));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, a = [];
        i._withStripped = !0;
    },
    3155: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3156), i = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = i.a;
    },
    3156: function(e, n, t) {
        "use strict";
        (function(e) {
            var o = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var i = o(t(11));
            function r(e, n) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    n && (o = o.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })), t.push.apply(t, o);
                }
                return t;
            }
            function a(e) {
                for (var n = 1; n < arguments.length; n++) {
                    var t = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? r(Object(t), !0).forEach(function(n) {
                        (0, i.default)(e, n, t[n]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : r(Object(t)).forEach(function(n) {
                        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                    });
                }
                return e;
            }
            var s = {
                name: "tabBar-index",
                props: {
                    barType: {
                        type: [ Number, String ],
                        default: 0
                    },
                    current_menu: {
                        type: Number,
                        default: 0
                    }
                },
                computed: {
                    current: {
                        get: function() {
                            return this.current_menu;
                        },
                        set: function(e) {
                            return e;
                        }
                    }
                },
                data: function() {
                    return {
                        userInfo: {},
                        timer: null,
                        voiceText: "",
                        isVoice: !1,
                        voiceResult: "",
                        isShow: !0,
                        showHeight: "210rpx",
                        isVoiceShow: !1,
                        baseImgSrc: this.$baseImgSrc,
                        baseImgUrl: this.$baseImgSrc + "/static/images",
                        tabBarList: [],
                        loginType: 0,
                        indexBarList: [ {
                            name: "首页",
                            icon: "/tabbar/ic_home.png",
                            iconHover: "/tabbar/ic_home_hover.png",
                            url: "/pages/index/index"
                        }, {
                            name: "找工作",
                            icon: "/tabbar/ic_find.png",
                            iconHover: "/tabbar/ic_find_hover.png",
                            url: "/pages/find/jobRecruit/jobRecruit"
                        }, {
                            name: "扫一扫",
                            icon: "/tabbar/sys.png",
                            iconHover: "/index/sys.png",
                            url: "sys",
                            isNeedRz: !0
                        }, {
                            name: "发现",
                            icon: "/tabbar/ic_find.png",
                            iconHover: "/tabbar/ic_find_hover.png",
                            url: "/pages/find/find/find"
                        }, {
                            name: "我的",
                            icon: "/tabbar/ic_mine.png",
                            iconHover: "/tabbar/ic_mine_hover.png",
                            url: "/pages/personPages/personCenter/personCenter"
                        } ],
                        unitBarList: [ {
                            name: "应聘简历",
                            icon: "/tabbar/ic_apply.png",
                            iconHover: "/tabbar/ic_apply_hover.png",
                            url: "/pages/unitPages/jobApplication/jobApplication"
                        }, {
                            name: "职位管理",
                            icon: "/tabbar/ic_job.png",
                            iconHover: "/tabbar/ic_job_hover.png",
                            url: "/pages/unitPages/positionManage/positionManage"
                        }, {
                            name: "扫一扫",
                            icon: "/tabbar/sys.png",
                            iconHover: "/index/sys.png",
                            url: "sys"
                        }, {
                            name: "发现",
                            icon: "/tabbar/ic_find.png",
                            iconHover: "/tabbar/ic_find_hover.png",
                            url: "/pages/find/find/findUnit"
                        }, {
                            name: "我的",
                            icon: "/tabbar/ic_mine.png",
                            iconHover: "/tabbar/ic_mine_hover.png",
                            url: "/pages/unitPages/unitCenter/unitCenter"
                        } ]
                    };
                },
                watch: {
                    tabBarList: {
                        immediate: !0,
                        handler: function(e, n) {
                            var t = this;
                            this.$nextTick(function() {
                                t.init();
                            });
                        }
                    }
                },
                mounted: function() {
                    this.userInfo = e.getStorageSync("userInfo"), !this.userInfo.aac001 && this.userInfo.aab001;
                },
                methods: {
                    init: function() {
                        switch (parseInt(this.barType)) {
                          case 0:
                            this.tabBarList = this.indexBarList, this.loginType = 1;
                            break;

                          case 1:
                            this.tabBarList = this.unitBarList, this.loginType = 2;
                            break;

                          case 2:
                            this.tabBarList = this.helpBarList;
                            break;

                          case 3:
                            this.tabBarList = this.refersBarList;
                            break;

                          case 4:
                            this.tabBarList = this.taskBarList;
                            break;

                          case 5:
                            this.tabBarList = this.employmentHelpBarList;
                        }
                    },
                    toPage: function(n, t) {
                        this.current = t, "sys" != n.url ? e.reLaunch({
                            url: n.url
                        }) : this.scan();
                    },
                    scan: function() {
                        this.$utils.scanHanle(this);
                    },
                    parsesignUrl: function(e) {
                        for (var n = {}, t = e.split("?")[1].split("&"), o = 0, i = t.length; o < i; o++) {
                            var r = t[o].split("%=%");
                            n[r[0]] = r[1];
                        }
                        return n;
                    },
                    parseUrl: function(e) {
                        for (var n = {}, t = e.split("?")[1].split("&"), o = 0, i = t.length; o < i; o++) {
                            var r = t[o].split("=");
                            n[r[0]] = r[1];
                        }
                        return n;
                    },
                    tdJob: function(n) {
                        var t = this, o = JSON.parse(n.result), i = "是否确定投递此岗位？岗位名称：" + o.acb213;
                        o.method = o.apiCode, o.aac002 = this.userInfo.aac002, o.aac003 = this.userInfo.aac003, 
                        o.yae100 = "10", this.$utils.showModal("提示", i, !0, function(n) {
                            t.$appRequest.post({
                                data: a(a({}, o), {}, {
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
                    },
                    showVoice: function() {
                        this.isVoiceShow = !0, this.showVoiceTxt("请长按语音，说出你想找的工作是…");
                    },
                    showVoiceTxt: function(n, t) {
                        var o = this;
                        this.voiceText = "";
                        var i = 0;
                        this.timer = setInterval(function() {
                            o.voiceText = n.substr(0, i), i < n.length ? i++ : (clearInterval(o.timer), 1 == t && setTimeout(function() {
                                e.reLaunch({
                                    url: "/pages/find/jobRecruit/jobRecruit?keyword=" + o.voiceResult.replace("。", "")
                                });
                            }, 1e3));
                        }, 100);
                    },
                    onBackPress: function() {
                        clearInterval(this.timer);
                    },
                    touchStart: function() {
                        console.log("手指按压"), manager.start({
                            duration: 6e4,
                            lang: "zh_CN"
                        });
                    },
                    touchEnd: function() {
                        console.log("手指松开"), manager.stop();
                    },
                    initRecord: function() {
                        var e = this;
                        manager.onStart = function(e) {
                            console.log(e, "onStart");
                        }, manager.onRecognize = function(e) {
                            console.log(e, "onRecognize");
                        }, manager.onStop = function(n) {
                            console.log(n, "onStop"), "" != n.result ? (e.voiceResult = n.result, e.showVoiceTxt(e.voiceResult, 1)) : e.showVoiceTxt("你可以试试这样说：平面设计师 / 销售助理 / 销售经理 / 物流专员 / 开发工程师");
                        }, manager.onError = function(e) {
                            console.log(e, "onError");
                        };
                    },
                    scan_old: function() {
                        var n = this;
                        if (this.$utils.checkH5Login("10") || this.$utils.checkH5Login("20")) {
                            var t = "请使用单位登录！";
                            e.scanCode({
                                onlyFromCamera: !1,
                                scanType: [ "qrCode" ],
                                success: function(o) {
                                    console.log("------------------------------"), console.log(o);
                                    var i = 0;
                                    if (o.result.indexOf("jnrcpjdrld") > 0) i = 6, e.navigateTo({
                                        url: "/pageSkill/examinee/chooseRole?qrCode=".concat(encodeURIComponent(o.result))
                                    }); else if (o.result.indexOf("jnrcpj-renew-ca") > 0) i = 7, e.navigateTo({
                                        url: "/pageSkill/renew/index?qrContent=".concat(encodeURIComponent(o.result))
                                    }); else if (o.result.indexOf("jnrcpj-monitor-live") > 0) i = 5, e.navigateTo({
                                        url: "/pageSkill/monitor/Live/index?qrContent=".concat(encodeURIComponent(o.result))
                                    }); else if (o.result.indexOf("zyjnpxzsqz") > 0) i = 7, e.navigateTo({
                                        url: "/pages/personPages/caManage/dzcaMgt?qrCode=".concat(encodeURIComponent(o.result))
                                    }); else if (o.result.indexOf("notify_url") > 0 && o.result.indexOf("degist") > 0) {
                                        if (i = 1, 2 != n.loginType) return void n.$utils.showModal("提示", "ca扫码签章功能" + t, !1);
                                        if (!n.userInfo.appletIsCA) return void n.$utils.showModal("提示", "请使用手机号登录！", !1);
                                        n.signature(o);
                                    } else if (o.result.indexOf("notify_url") > 0 && o.result.indexOf("task") > 0) {
                                        if (i = 2, 2 != n.loginType) return void n.$utils.showModal("提示", "ca扫码登录功能" + t, !1);
                                        if (!n.userInfo.appletIsCA) return void n.$utils.showModal("提示", "请使用手机号登录！", !1);
                                        n.caLogin(o);
                                    } else o.result.indexOf("apiCode") > 0 && n.userInfo.aac001 ? (n.tdJob(o), i = 4) : (i = 3, 
                                    n.wxScanLogin(o));
                                    0 !== i || n.$utils.showToast("识别异常！");
                                }
                            });
                        } else this.$outerNeed.toLoginPage(this);
                    },
                    signature: function(n) {
                        console.log(n.result);
                        var t = this.parsesignUrl(n.result), o = t.qrcodeType, i = t.task || "";
                        if ("ca" === o) this.$utils.commonTipsModel("ca内部测试专用！"); else {
                            var r = t.app || "", a = t.type || "", s = t.taskId || "", c = t.degist || "", u = t.notify_url || "";
                            console.log("dddd:" + c), 1 == c.includes("=") && (c = c.replace("=", "*"));
                            var l = {};
                            l.appId = r, l.task = i, l.type = a, l.taskId = s, l.degist = c, l.notify_url = encodeURI(u), 
                            e.navigateTo({
                                url: "/pages/personPages/caManage/confirmsign?json=" + JSON.stringify(l)
                            });
                        }
                    }
                }
            };
            n.default = s;
        }).call(this, t(2).default);
    },
    3157: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(3158), i = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = i.a;
    },
    3158: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/tabBar-index/tabBar-index-create-component", {
    "components/tabBar-index/tabBar-index-create-component": function(e, n, t) {
        t("2").createComponent(t(3152));
    }
}, [ [ "components/tabBar-index/tabBar-index-create-component" ] ] ]);