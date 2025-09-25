(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/trtc/pages/live-player/live-player" ], {
    726: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var i = n(4);
            n(26), i(n(25));
            var o = i(n(727));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    727: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(728), o = n(730);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        n(732);
        var c = n(33), l = Object(c.default)(o.default, i.render, i.staticRenderFns, !1, null, "4ae4d8f8", null, !1, i.components, void 0);
        l.options.__file = "pagesJs/trtc/pages/live-player/live-player.vue", t.default = l.exports;
    },
    728: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(729);
        n.d(t, "render", function() {
            return i.render;
        }), n.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(t, "components", function() {
            return i.components;
        });
    },
    729: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {});
        var i = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, r = [];
        i._withStripped = !0;
    },
    730: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(731), o = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        t.default = o.a;
    },
    731: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                data: function() {
                    return {
                        baseImgSrcBg: this.$baseImgSrc + "/static/images/Resources/bg.jpg",
                        baseImgTwoSrc: this.$baseImgTwoSrc,
                        playing: !1,
                        playerContext: {},
                        fullScreen: !1,
                        playUrl: "",
                        orientation: "vertical",
                        objectFit: "contain",
                        muted: !1,
                        backgroundMuted: !1,
                        debug: !1,
                        profilepicture: this.$baseImgTwoSrc + "/images/profilepicture.png",
                        bde024: "课程名称"
                    };
                },
                methods: {
                    onPlayClick: function() {
                        var t = this.playUrl;
                        0 == t.indexOf("rtmp:") || (0 == t.indexOf("https:") || 0 == t.indexOf("http:") ? t.indexOf(".flv") : e.showToast({
                            title: "播放地址不合法，目前仅支持rtmp,flv方式!",
                            icon: "loading"
                        })), this.playing = !this.playing, this.playing ? this.playerContext.play({
                            success: function(e) {
                                console.log("play success", e);
                            },
                            fail: function(e) {
                                console.log("play fail", e);
                            }
                        }) : (e.hideLoading(), this.playerContext.stop());
                    },
                    onOrientationClick: function() {
                        "vertical" == this.orientation ? this.orientation = "horizontal" : this.orientation = "vertical";
                    },
                    onObjectfitClick: function() {
                        "fillCrop" == this.objectFit ? this.objectFit = "contain" : this.objectFit = "fillCrop";
                    },
                    onMuteClick: function() {
                        this.muted = !this.muted;
                    },
                    onFullScreenClick: function() {
                        this.fullScreen ? this.playerContext.exitFullScreen({}) : this.playerContext.requestFullScreen({
                            direction: 0
                        });
                    },
                    onPlayEvent: function(t) {
                        console.log("播放事件返回:" + t.detail.code), -2301 == t.detail.code && (this.stop(), 
                        e.showToast({
                            title: "拉流多次失败,请尝试重新进入!"
                        })), 2004 == t.detail.code && e.hideLoading();
                    },
                    onFullScreenChange: function(t) {
                        this.fullScreen = t.detail.fullScreen, e.showToast({
                            title: this.fullScreen ? "全屏" : "退出全屏"
                        });
                    },
                    stop: function() {
                        this.playing = !1, this.orientation = "vertical", this.objectFit = "contain", this.muted = !1, 
                        this.fullScreen = !1, this.backgroundMuted = !1, this.debug = !1, this.exterFlag = !1, 
                        this.playerContext.stop(), e.hideLoading();
                    },
                    createContext: function() {
                        this.playerContext = e.createLivePlayerContext("livePlayer"), this.onPlayClick();
                    }
                },
                onLoad: function(e) {
                    if ("1" === e.type) {
                        var t = decodeURIComponent(e.playUrl);
                        this.playUrl = t.split(";")[2], this.bde024 = t.split(";")[1];
                    } else this.playUrl = decodeURIComponent(e.playUrl), this.bde024 = e.bde024;
                },
                onReady: function() {
                    this.createContext(), e.setKeepScreenOn({
                        keepScreenOn: !0
                    });
                },
                onShow: function() {
                    e.setKeepScreenOn({
                        keepScreenOn: !0
                    });
                },
                onHide: function() {},
                onUnload: function() {
                    this.stop(), e.setKeepScreenOn({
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
            t.default = n;
        }).call(this, n(1).default);
    },
    732: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(733), o = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        t.default = o.a;
    },
    733: function(e, t, n) {}
}, [ [ 726, "common/runtime", "common/vendor" ] ] ]);