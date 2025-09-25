require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitVideo" ], {
    1876: function(e, o, t) {
        "use strict";
        (function(e, o) {
            var i = t(4);
            t(26), i(t(25));
            var n = i(t(1877));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, o(n.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1877: function(e, o, t) {
        "use strict";
        t.r(o);
        var i = t(1878), n = t(1880);
        for (var d in n) [ "default" ].indexOf(d) < 0 && function(e) {
            t.d(o, e, function() {
                return n[e];
            });
        }(d);
        t(1882);
        var s = t(33), a = Object(s.default)(n.default, i.render, i.staticRenderFns, !1, null, "4856daee", null, !1, i.components, void 0);
        a.options.__file = "pages/unitPages/unitCenter/unitVideo.vue", o.default = a.exports;
    },
    1878: function(e, o, t) {
        "use strict";
        t.r(o);
        var i = t(1879);
        t.d(o, "render", function() {
            return i.render;
        }), t.d(o, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), t.d(o, "recyclableRender", function() {
            return i.recyclableRender;
        }), t.d(o, "components", function() {
            return i.components;
        });
    },
    1879: function(e, o, t) {
        "use strict";
        var i;
        t.r(o), t.d(o, "render", function() {
            return n;
        }), t.d(o, "staticRenderFns", function() {
            return s;
        }), t.d(o, "recyclableRender", function() {
            return d;
        }), t.d(o, "components", function() {
            return i;
        });
        try {
            i = {
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                },
                uModal: function() {
                    return t.e("uview-ui/components/u-modal/u-modal").then(t.bind(null, 3159));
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
        }, d = !1, s = [];
        n._withStripped = !0;
    },
    1880: function(e, o, t) {
        "use strict";
        t.r(o);
        var i = t(1881), n = t.n(i);
        for (var d in i) [ "default" ].indexOf(d) < 0 && function(e) {
            t.d(o, e, function() {
                return i[e];
            });
        }(d);
        o.default = n.a;
    },
    1881: function(e, o, t) {
        "use strict";
        (function(e, t) {
            Object.defineProperty(o, "__esModule", {
                value: !0
            }), o.default = void 0;
            var i = {
                onLoad: function() {
                    var o = e.getStorageSync("userInfo");
                    this.aab001 = o.aab001, this.queryVideoInfo();
                },
                data: function() {
                    return {
                        aab001: "",
                        videoUrl: "",
                        videoInfo: {},
                        showModal: !1,
                        tipContent: "将删除正在展示的宣传视频，是否继续",
                        reload: !0,
                        showAuditInfo: !1,
                        percent: "",
                        showUpload: !1,
                        clickFlag: !1
                    };
                },
                methods: {
                    queryVideoInfo: function() {
                        var e = this, o = {
                            method: "queryVideoInfoByAab001"
                        };
                        o.aab001 = this.aab001, this.$utils.request(o, function(o) {
                            "-1" != o.code ? (o.data.videoInfo ? (e.videoInfo = o.data.videoInfo, e.showAuditInfo = !0) : (e.videoInfo = {}, 
                            e.showAuditInfo = !1), e.videoInfo && e.videoInfo.fileid ? e.videoUrl = e.$downLoadImgSrc + "?fileId=" + e.videoInfo.fileid : e.videoUrl = "") : e.$utils.showToast("调用服务器异常");
                        });
                    },
                    chooseVideo: function() {
                        var e = this;
                        if (this.videoInfo && "2" == this.videoInfo.audit_state) return this.$utils.showToast("待审核状态下不可操作！");
                        t.chooseVideo({
                            sourceType: [ "album", "camera" ],
                            compressed: !0,
                            success: function(o) {
                                var t = parseFloat(o.size / 1024 / 1024).toFixed(1);
                                parseFloat(t) > 200 ? e.$utils.showToast("上传的视频大小超出限制,请重新上传") : (e.videoUrl = o.tempFilePath, 
                                e.uploadVideo(o.tempFilePath), e.clickFlag = !0);
                            }
                        });
                    },
                    uploadVideo: function(o) {
                        var t = this;
                        this.showUpload = !0, e.uploadFile({
                            url: this.$uploadHost,
                            filePath: o,
                            name: "file",
                            header: {
                                "content-type": "multipart/form-data"
                            },
                            success: function(e) {
                                var o = JSON.parse(e.data);
                                if (o && o.data && o.data.resultData) {
                                    var i = o.data.resultData;
                                    (i.code = "1") && i.fileList && (t.videoInfo && t.videoInfo.fileid && (t.videoInfo.old_fileid = t.videoInfo.fileid), 
                                    t.videoInfo.fileid = i.fileList[0].fileid);
                                }
                                t.saveVideoInfo();
                            },
                            fail: function(e) {},
                            complete: function(e) {}
                        }).onProgressUpdate(function(e) {
                            t.percent = e.progress;
                        });
                    },
                    saveVideoInfo: function() {
                        this.videoInfo.ab01_video_id ? this.updateVideoInfo() : this.addVideoInfo(), this.showUpload = !1, 
                        this.clickFlag = !1;
                    },
                    addVideoInfo: function() {
                        var e = this, o = {
                            method: "addVideoInfo"
                        };
                        o.aab001 = this.aab001, o.fileid = this.videoInfo.fileid, this.$utils.request(o, function(o) {
                            "-1" != o.code ? (e.queryVideoInfo(), e.$utils.showToast("上传成功")) : e.$utils.showToast(o.message);
                        });
                    },
                    updateVideoInfo: function() {
                        var e = this, o = {
                            method: "updateVideoInfo"
                        };
                        o.ab01_video_id = this.videoInfo.ab01_video_id, o.fileid = this.videoInfo.fileid, 
                        o.old_fileid = this.videoInfo.old_fileid, this.$utils.request(o, function(o) {
                            "-1" != o.code ? (e.$utils.showToast("上传成功"), e.queryVideoInfo()) : e.$utils.showToast(o.message);
                        });
                    },
                    deleteVideo: function() {
                        return this.$utils.showToast("待审核状态下不可操作！");
                    },
                    confirm: function() {
                        this.videoInfo && this.deleteVideoById(), this.videoUrl = "";
                    },
                    cancel: function() {
                        this.showModal = !1;
                    },
                    deleteVideoById: function() {
                        var e = this, o = {
                            method: "deleteVideoInfo"
                        };
                        o.ab01_video_id = this.videoInfo.ab01_video_id, this.$utils.request(o, function(o) {
                            if ("-1" == o.code) return e.$utils.showToast(o.message);
                            e.$utils.showToast("删除成功"), e.queryVideoInfo(), e.reload = !1, e.$nextTick(function() {
                                e.reload = !0;
                            });
                        });
                    }
                }
            };
            o.default = i;
        }).call(this, t(2).default, t(1).default);
    },
    1882: function(e, o, t) {
        "use strict";
        t.r(o);
        var i = t(1883), n = t.n(i);
        for (var d in i) [ "default" ].indexOf(d) < 0 && function(e) {
            t.d(o, e, function() {
                return i[e];
            });
        }(d);
        o.default = n.a;
    },
    1883: function(e, o, t) {}
}, [ [ 1876, "common/runtime", "common/vendor" ] ] ]);