(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/trtc/pages/live-pusher/live-pusher" ], {
    718: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(719));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    719: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(720), r = n(722);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(a);
        n(724);
        var i = n(33), s = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        s.options.__file = "pagesJs/trtc/pages/live-pusher/live-pusher.vue", t.default = s.exports;
    },
    720: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(721);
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
    721: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return a;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {});
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.formatDuration(e.liveDuration));
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: t
                }
            });
        }, r = !1, a = [];
        o._withStripped = !0;
    },
    722: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(723), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    723: function(e, t, n) {
        "use strict";
        (function(e, o) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = r(n(121)), i = r(n(123)), s = r(n(62)), c = {
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgTwoSrc,
                        frontCamera: !0,
                        livePusherContext: {},
                        pushUrl: "",
                        mode: "HD",
                        muted: !1,
                        enableCamera: !0,
                        orientation: "vertical",
                        bde024: "",
                        bdz001: "",
                        bdz002: "",
                        beauty: 6.3,
                        whiteness: 3,
                        backgroundMute: !1,
                        debug: !1,
                        profilepicture: this.$baseImgTwoSrc + "/images/profilepicture.png",
                        isPushing: !1,
                        snapshotCount: 0,
                        isUploading: !1,
                        timers: [],
                        startTime: null,
                        liveDuration: 0,
                        timer: null,
                        recordTimers: []
                    };
                },
                methods: {
                    handleStartLive: function() {
                        var t = this;
                        return (0, i.default)(a.default.mark(function n() {
                            return a.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    t.isPushing = !0, t.livePusherContext = e.createLivePusherContext("livePusher");
                                    try {
                                        setTimeout(function() {
                                            t.livePusherContext.start();
                                        }, 800);
                                    } catch (e) {
                                        console.error("开始直播失败:", e), o.showToast({
                                            title: "开始直播失败",
                                            icon: "none"
                                        });
                                    }

                                  case 3:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    },
                    stopPush: function() {
                        this.playing = !1, this.pushUrl = "", this.mode = "HD", this.muted = !1, this.enableCamera = !0, 
                        this.orientation = "vertical", this.beauty = 6.3, this.whiteness = 3, this.backgroundMute = !1, 
                        this.debug = !1, this.livePusherContext.stop();
                    },
                    onSwitchCameraClick: function() {
                        this.frontCamera = !this.frontCamera, this.livePusherContext.switchCamera();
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
                    formatDate: function(e) {
                        var t = e.getFullYear(), n = e.getMonth() + 1, o = e.getDate(), r = e.getHours(), a = e.getMinutes(), i = e.getSeconds();
                        return n = n < 10 ? "0" + n : n, o = o < 10 ? "0" + o : o, r = r < 10 ? "0" + r : r, 
                        a = a < 10 ? "0" + a : a, i = i < 10 ? "0" + i : i, "".concat(t, "-").concat(n, "-").concat(o, " ").concat(r, ":").concat(a, ":").concat(i);
                    },
                    startRandomSnapshots: function() {
                        var e = this;
                        if (!(this.snapshotCount >= 2 || this.isUploading)) {
                            console.log("-------------截图随机时间-------");
                            var t = Math.floor(1e4 * Math.random()) + 5e3, n = setTimeout((0, i.default)(a.default.mark(function t() {
                                return a.default.wrap(function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                      case 0:
                                        return t.next = 2, e.processSnapshot();

                                      case 2:
                                        e.startRandomSnapshots();

                                      case 3:
                                      case "end":
                                        return t.stop();
                                    }
                                }, t);
                            })), t);
                            this.timers.push(n);
                        }
                    },
                    processSnapshot: function() {
                        var e = this;
                        return (0, i.default)(a.default.mark(function t() {
                            var n, r, i;
                            return a.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return t.prev = 0, t.next = 3, e.takeSnapshot();

                                  case 3:
                                    return n = t.sent, r = n.path, i = n.time, e.isUploading = !0, t.next = 9, e.uploadSnapshot(r, i);

                                  case 9:
                                    e.snapshotCount++, console.log("第 ".concat(e.snapshotCount, " 张截图处理完成")), t.next = 17;
                                    break;

                                  case 13:
                                    t.prev = 13, t.t0 = t.catch(0), console.error("流程出错:", t.t0), o.showToast({
                                        title: "截图上传失败" + t.t0,
                                        icon: "none"
                                    });

                                  case 17:
                                    return t.prev = 17, e.isUploading = !1, t.finish(17);

                                  case 20:
                                  case "end":
                                    return t.stop();
                                }
                            }, t, null, [ [ 0, 13, 17, 20 ] ]);
                        }))();
                    },
                    takeSnapshot: function() {
                        var e = this;
                        return new Promise(function(t, n) {
                            e.livePusherContext.snapshot({
                                success: function(e) {
                                    t({
                                        path: e.tempImagePath,
                                        time: new Date()
                                    });
                                },
                                fail: n
                            });
                        });
                    },
                    uploadSnapshot: function(e, t) {
                        var n = this;
                        return (0, i.default)(a.default.mark(function o() {
                            var r, i;
                            return a.default.wrap(function(o) {
                                for (;;) switch (o.prev = o.next) {
                                  case 0:
                                    return o.prev = 0, o.next = 3, n.uploadToFileServer(e);

                                  case 3:
                                    return r = o.sent, i = r.data.fileId, o.next = 7, n.handleAddLiveFile(i, t);

                                  case 7:
                                    return o.abrupt("return", i);

                                  case 10:
                                    throw o.prev = 10, o.t0 = o.catch(0), new Error("上传失败: ".concat(o.t0.message));

                                  case 13:
                                  case "end":
                                    return o.stop();
                                }
                            }, o, null, [ [ 0, 10 ] ]);
                        }))();
                    },
                    uploadToFileServer: function(e) {
                        return new Promise(function(t, n) {
                            o.uploadFile({
                                url: s.default.uploadFileUrl,
                                filePath: e,
                                name: "file",
                                formData: {
                                    signKey: "wxapp"
                                },
                                header: {
                                    "content-type": "application/json"
                                },
                                success: function(e) {
                                    console.log("文件上传成功");
                                    try {
                                        var o = JSON.parse(e.data);
                                        t(o);
                                    } catch (e) {
                                        n(new Error("文件上传出错!"));
                                    }
                                },
                                fail: n
                            });
                        });
                    },
                    handleAddLiveFile: function(e, t) {
                        var n = this;
                        return new Promise(function(o, r) {
                            n.$appRequest.post({
                                url: "/app-api/approval/cloudLive/addCloudLiveFile",
                                data: {
                                    bdz001: n.bdz001,
                                    bdz002: "2",
                                    bdz003: e,
                                    bdz006: n.formatDate(t)
                                },
                                loadStyle: !1,
                                headToken: !0
                            }).then(function(e) {
                                "0" === e.appcode ? o() : r(new Error(e.data.message));
                            }).catch(function(e) {
                                r(new Error(e));
                            });
                        });
                    },
                    clearTimers: function() {
                        this.timers.forEach(function(e) {
                            return clearTimeout(e);
                        }), this.timers = [], this.isUploading = !1, this.recordTimers.forEach(function(e) {
                            return clearTimeout(e);
                        });
                    },
                    scheduleRandomRecording: function(e) {
                        var t = this;
                        if (!(e >= 2)) {
                            console.log("录制", e);
                            var n = 12e4, o = Math.floor(180001 * Math.random()) + n, r = setTimeout((0, i.default)(a.default.mark(function n() {
                                return a.default.wrap(function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                      case 0:
                                        return n.prev = 0, n.next = 3, t.handleTranscribe();

                                      case 3:
                                        t.scheduleRandomRecording(e + 1), n.next = 9;
                                        break;

                                      case 6:
                                        n.prev = 6, n.t0 = n.catch(0), console.error("录制失败:", n.t0);

                                      case 9:
                                      case "end":
                                        return n.stop();
                                    }
                                }, n, null, [ [ 0, 6 ] ]);
                            })), o);
                            this.recordTimers.push(r);
                        }
                    },
                    handleTranscribe: function() {
                        console.log("调用录制接口"), console.log(this.pushUrl);
                        var e = this.pushUrl.split("?")[0];
                        console.log(e, "pushUrl"), this.$appRequest.post({
                            url: "/app-api/livestream/record/cloudLiveRecord",
                            data: {
                                pushUrl: e
                            },
                            loadStyle: !1,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), "0" === e.appcode && console.log(e);
                        });
                    },
                    endLive: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/cloudLive/updateCloudLive",
                            data: {
                                bdz002: this.bdz002
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && e.stopPush();
                        });
                    },
                    handleStopLive: function(e) {
                        var t = this;
                        o.showModal({
                            title: "提示",
                            content: "确认结束直播吗",
                            showCancel: !0,
                            cancelText: "取消",
                            confirmText: "结束",
                            success: function() {
                                var e = (0, i.default)(a.default.mark(function e(n) {
                                    return a.default.wrap(function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                          case 0:
                                            if (!n.confirm) {
                                                e.next = 4;
                                                break;
                                            }
                                            return e.next = 3, t.endLive();

                                          case 3:
                                            t.onBack();

                                          case 4:
                                          case "end":
                                            return e.stop();
                                        }
                                    }, e);
                                }));
                                return function(t) {
                                    return e.apply(this, arguments);
                                };
                            }()
                        });
                    },
                    onPushStateChange: function(e) {
                        console.log("推流状态变化:", e.detail);
                        var t = e.detail, n = t.code;
                        switch (t.message, n) {
                          case 1002:
                            this.startTimer(), this.startRandomSnapshots(), this.scheduleRandomRecording(0);
                            break;

                          case -1307:
                            this.stopTimer(), this.endLive(), this.isPushing = !1, o.showToast({
                                title: "推流断开，请检查网络",
                                icon: "none"
                            });
                        }
                    },
                    onPushNetStatus: function(e) {
                        console.log("推流网络状态:", e.detail.info);
                    },
                    onPushError: function(e) {
                        console.error("推流错误:", e.detail), this.stopTimer(), this.endLive(), this.isPushing = !1, 
                        o.showToast({
                            title: "推流错误: ".concat(e.detail.errMsg),
                            icon: "none"
                        });
                    },
                    startTimer: function() {
                        var e = this;
                        this.startTime = Date.now(), this.timer = setInterval(function() {
                            e.liveDuration = Math.floor((Date.now() - e.startTime) / 1e3);
                        }, 1e3);
                    },
                    stopTimer: function() {
                        this.timer && (clearInterval(this.timer), this.timer = null, this.liveDuration = 0);
                    },
                    formatDuration: function(e) {
                        var t = Math.floor(e / 3600).toString().padStart(2, "0"), n = Math.floor(e % 3600 / 60).toString().padStart(2, "0"), o = (e % 60).toString().padStart(2, "0");
                        return "".concat(t, ":").concat(n, ":").concat(o);
                    },
                    onBack: function() {
                        e.navigateBack({
                            delta: 1
                        });
                    }
                },
                onLoad: function(e) {
                    this.mode = e.mode, this.orientation = e.orientation, this.bdz001 = e.bdz001, this.bdz002 = e.bdz002, 
                    this.bde024 = e.bde024, this.enableCamera = "false" !== e.enableCamera, this.pushUrl = decodeURIComponent(e.pushUrl);
                },
                onReady: function() {
                    this.handleStartLive(), e.setKeepScreenOn({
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
                    console.log("onLoad onUnload"), this.clearTimers(), this.stopTimer(), this.endLive(), 
                    this.stopPush(), this.isPushing = !1, e.setKeepScreenOn({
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
            t.default = c;
        }).call(this, n(1).default, n(2).default);
    },
    724: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(725), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    725: function(e, t, n) {}
}, [ [ 718, "common/runtime", "common/vendor" ] ] ]);