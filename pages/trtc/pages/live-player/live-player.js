(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/trtc/pages/live-player/live-player" ], {
    970: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(971));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    971: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(972), i = n(974);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        n(976);
        var a = n(33), c = Object(a.default)(i.default, o.render, o.staticRenderFns, !1, null, "0c8e1b01", null, !1, o.components, void 0);
        c.options.__file = "pages/trtc/pages/live-player/live-player.vue", t.default = c.exports;
    },
    972: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(973);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    973: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, 1 == e.current ? e.__map(e.roomInfo.cb21Vos, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) : null,
                    g1: t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null
                };
            }) : null);
            e._isMounted || (e.e0 = function(t) {
                e.popShow = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, r = !1, a = [];
        i._withStripped = !0;
    },
    974: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(975), i = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = i.a;
    },
    975: function(e, t, n) {
        "use strict";
        (function(e, o) {
            var i = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = i(n(11));
            function a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function c(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? a(Object(n), !0).forEach(function(t) {
                        (0, r.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgSrc,
                        userInfo: {},
                        playing: !1,
                        videoContext: {},
                        fullScreen: !1,
                        playUrl: "",
                        orientation: "vertical",
                        objectFit: "contain",
                        muted: !1,
                        backgroundMuted: !1,
                        debug: !1,
                        roomInfo: {},
                        popShow: !1,
                        tabList: [ {
                            name: "直播介绍",
                            value: ""
                        }, {
                            name: "招聘岗位",
                            value: ""
                        } ],
                        current: 0,
                        webSrc: ""
                    };
                },
                methods: {
                    fnQueryRoomInfo: function(e) {
                        var t = this, n = {
                            method: "queryApiLiveBroadcastInfo",
                            acz300: e
                        };
                        this.$appRequest.post({
                            data: c({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            if (-1 == e.code) t.$utils.showToast(e.message); else {
                                var n = e.cz30VO.ab01Vos ? e.cz30VO.ab01Vos : [], o = e.cz30VO.cb21Vos ? e.cz30VO.cb21Vos : [];
                                0 !== n.length && n.forEach(function(e) {
                                    e.companyLogo = e.aae707 ? t.$previewUrl + e.aae707 : t.$baseImgSrc + "/static/images/ic_company3.png";
                                }), 0 !== o.length && o.forEach(function(e) {
                                    e.slary = t.$utils.formatSalary(e.acb21h, e.acb21j), e.companyLogo = e.aae707 ? t.$previewUrl + e.aae707 : t.$baseImgSrc + "/static/images/ic_company3.png";
                                }), e.cz30VO.ab01Vos = n, e.cz30VO.cb21Vos = o, t.roomInfo = e.cz30VO, t.playUrl = "rtmp://".concat(e.cz30VO.acz01y), 
                                t.onPlayClick();
                            }
                        });
                    },
                    zbMsgShow: function() {
                        this.popShow = !0;
                    },
                    tabChange: function(e) {
                        if (this.current = e, 2 == e) {
                            var t = {
                                type: "1",
                                id: this.userInfo.aac001,
                                name: this.userInfo.aac003,
                                ctype: "",
                                cid: "",
                                cname: "",
                                flag: 1,
                                groupId: this.roomInfo.acz300
                            };
                            this.webSrc = "https://ynsjyj.cn/jycyn/jycyim/#/?userParam=" + encodeURIComponent(JSON.stringify(t));
                        }
                    },
                    fnJobDetail: function(t) {
                        this.userInfo && this.userInfo.realFlag ? e.navigateTo({
                            url: "/pages/find/jobDetail/jobDetail?acb210=" + t
                        }) : this.$outerNeed.toLoginPage(this);
                    },
                    fnToCompanyInfo: function(e) {
                        this.userInfo && this.userInfo.realFlag ? this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + e) : this.$outerNeed.toLoginPage(this);
                    },
                    onPlayClick: function() {
                        var e = this.playUrl;
                        0 == e.indexOf("rtmp:") || (0 == e.indexOf("https:") || 0 == e.indexOf("http:") ? e.indexOf(".flv") : o.showToast({
                            title: "播放地址不合法，目前仅支持rtmp,flv方式!",
                            icon: "loading"
                        })), this.playing = !this.playing, this.playing ? this.videoContext.play({
                            success: function(e) {},
                            fail: function(e) {}
                        }) : (o.hideLoading(), this.videoContext.stop());
                    },
                    onOrientationClick: function() {
                        "vertical" == this.orientation ? this.orientation = "horizontal" : this.orientation = "vertical";
                    },
                    onObjectfitClick: function() {
                        "fillCrop" == this.objectFit ? this.objectFit = "contain" : this.objectFit = "fillCrop";
                    },
                    onLogClick: function() {
                        var e = this;
                        this.debug = !this.debug;
                        var t = this;
                        setTimeout(function() {
                            e.exterFlag = !t.data.exterFlag;
                        }, 10);
                    },
                    onMuteClick: function() {
                        this.muted = !this.muted;
                    },
                    onFullScreenClick: function() {
                        this.fullScreen ? this.videoContext.exitFullScreen({}) : this.videoContext.requestFullScreen({
                            direction: 0
                        });
                    },
                    onPlayEvent: function(e) {
                        -2301 == e.detail.code && (this.stop(), o.showToast({
                            title: "拉流多次失败,请点击【播放】按钮尝试再次链接!"
                        })), 2004 == e.detail.code && o.hideLoading();
                    },
                    onFullScreenChange: function(e) {
                        this.fullScreen = e.detail.fullScreen, o.showToast({
                            title: this.fullScreen ? "全屏" : "退出全屏"
                        });
                    },
                    stop: function() {
                        this.playing = !1, this.orientation = "vertical", this.objectFit = "contain", this.muted = !1, 
                        this.fullScreen = !1, this.backgroundMuted = !1, this.debug = !1, this.exterFlag = !1, 
                        this.videoContext.stop(), o.hideLoading();
                    },
                    createContext: function() {
                        this.videoContext = o.createLivePlayerContext("video-livePlayer");
                    },
                    fnGetUrlParam: function(e) {
                        var t = e.split("?"), n = {};
                        if (t.length > 1) {
                            for (var o = t[1].split("&"), i = 0; i < o.length; i++) {
                                var r = o[i].split("=");
                                r && r[0] && (n[r[0]] = r[1]);
                            }
                            return n;
                        }
                        return "";
                    }
                },
                onLoad: function(t) {
                    if (this.userInfo = e.getStorageSync("userInfo"), t.liveRoomInfo) {
                        var n = JSON.parse(decodeURIComponent(t.liveRoomInfo));
                        this.fnQueryRoomInfo(n.acz300);
                    } else e.showToast({
                        title: "缺少必要参数",
                        icon: "none"
                    }), setTimeout(function() {
                        return e.navigateBack();
                    }, 1500);
                },
                onReady: function() {
                    this.createContext(), o.setKeepScreenOn({
                        keepScreenOn: !0
                    });
                },
                onShow: function() {
                    o.setKeepScreenOn({
                        keepScreenOn: !0
                    });
                },
                onHide: function() {},
                onUnload: function() {
                    this.stop(), o.setKeepScreenOn({
                        keepScreenOn: !1
                    });
                },
                onPullDownRefresh: function() {},
                onReachBottom: function() {},
                onShareAppMessage: function() {
                    return {
                        path: "/pages/home-page/main",
                        imageUrl: "https://mc.qcloudimg.com/static/img/dacf9205fe088ec2fef6f0b781c92510/share.png"
                    };
                }
            };
            t.default = u;
        }).call(this, n(2).default, n(1).default);
    },
    976: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(977), i = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = i.a;
    },
    977: function(e, t, n) {}
}, [ [ 970, "common/runtime", "common/vendor" ] ] ]);