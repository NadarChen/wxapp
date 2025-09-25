(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/trtc/pages/live-pusher/live-pusher" ], {
    962: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(963));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    963: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(964), i = n(966);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(a);
        n(968);
        var r = n(33), s = Object(r.default)(i.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        s.options.__file = "pages/trtc/pages/live-pusher/live-pusher.vue", t.default = s.exports;
    },
    964: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(965);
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
    965: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {});
        var o = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, a = [];
        o._withStripped = !0;
    },
    966: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(967), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    967: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgSrc,
                        frontCamera: !0,
                        cameraContext: {},
                        pushUrl: "",
                        mode: "SD",
                        muted: !1,
                        enableCamera: !0,
                        orientation: "vertical",
                        beauty: 6.3,
                        whiteness: 3,
                        backgroundMute: !1,
                        debug: !1
                    };
                },
                methods: {
                    onSwitchCameraClick: function() {
                        this.frontCamera = !this.frontCamera, this.cameraContext.switchCamera();
                    },
                    onBeautyClick: function() {
                        0 != this.beauty ? (this.beauty = 0, this.whiteness = 0) : (this.beauty = 6.3, this.whiteness = 3);
                    },
                    onLogClick: function() {
                        this.debug = !this.debug;
                    },
                    onMuteClick: function() {
                        this.muted = !this.muted;
                    },
                    onPushEvent: function(t) {
                        -1307 == t.detail.code && (this.stop(), e.showToast({
                            title: "推流多次失败"
                        }));
                    },
                    stop: function() {
                        this.playing = !1, this.pushUrl = "", this.mode = "SD", this.muted = !1, this.enableCamera = !0, 
                        this.orientation = "vertical", this.beauty = 6.3, this.whiteness = 3, this.backgroundMute = !1, 
                        this.debug = !1, this.cameraContext.stop();
                    },
                    createContext: function() {
                        this.cameraContext = e.createLivePusherContext("camera-push"), this.cameraContext.start();
                    },
                    onBack: function() {
                        e.navigateBack({
                            delta: 1
                        });
                    }
                },
                onLoad: function(e) {
                    this.mode = e.mode, this.orientation = e.orientation, this.enableCamera = "false" !== e.enableCamera, 
                    this.pushUrl = decodeURIComponent(e.pushUrl);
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
                onHide: function() {
                    console.log("onLoad onHide");
                },
                onUnload: function() {
                    console.log("onLoad onUnload"), this.stop(), e.setKeepScreenOn({
                        keepScreenOn: !1
                    });
                },
                onShareAppMessage: function() {
                    return console.log("onLoad onShareAppMessage"), {
                        path: "/pages/home-page/main",
                        imageUrl: "https://mc.qcloudimg.com/static/img/dacf9205fe088ec2fef6f0b781c92510/share.png"
                    };
                }
            };
            t.default = n;
        }).call(this, n(1).default);
    },
    968: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(969), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    969: function(e, t, n) {}
}, [ [ 962, "common/runtime", "common/vendor" ] ] ]);