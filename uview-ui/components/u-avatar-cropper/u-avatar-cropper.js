(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-avatar-cropper/u-avatar-cropper" ], {
    126: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var r = i(4);
            i(26), r(i(25));
            var n = r(i(127));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(n.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    127: function(t, e, i) {
        "use strict";
        i.r(e);
        var r = i(128), n = i(130);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(o);
        i(133);
        var c = i(33), u = Object(c.default)(n.default, r.render, r.staticRenderFns, !1, null, "90d78b40", null, !1, r.components, void 0);
        u.options.__file = "uview-ui/components/u-avatar-cropper/u-avatar-cropper.vue", 
        e.default = u.exports;
    },
    128: function(t, e, i) {
        "use strict";
        i.r(e);
        var r = i(129);
        i.d(e, "render", function() {
            return r.render;
        }), i.d(e, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), i.d(e, "recyclableRender", function() {
            return r.recyclableRender;
        }), i.d(e, "components", function() {
            return r.components;
        });
    },
    129: function(t, e, i) {
        "use strict";
        i.r(e), i.d(e, "render", function() {
            return r;
        }), i.d(e, "staticRenderFns", function() {
            return o;
        }), i.d(e, "recyclableRender", function() {
            return n;
        }), i.d(e, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, n = !1, o = [];
        r._withStripped = !0;
    },
    130: function(t, e, i) {
        "use strict";
        i.r(e);
        var r = i(131), n = i.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return r[t];
            });
        }(o);
        e.default = n.a;
    },
    131: function(t, e, i) {
        "use strict";
        (function(t) {
            var r = i(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = r(i(132)), o = {
                props: {
                    boundStyle: {
                        type: Object,
                        default: function() {
                            return {
                                lineWidth: 4,
                                borderColor: "rgb(245, 245, 245)",
                                mask: "rgba(0, 0, 0, 0.35)"
                            };
                        }
                    }
                },
                data: function() {
                    return {
                        bottomNavHeight: 50,
                        originWidth: 200,
                        width: 0,
                        height: 0,
                        cropperOpt: {
                            id: "cropper",
                            targetId: "targetCropper",
                            pixelRatio: 1,
                            width: 0,
                            height: 0,
                            scale: 2.5,
                            zoom: 8,
                            cut: {
                                x: (this.width - this.originWidth) / 2,
                                y: (this.height - this.originWidth) / 2,
                                width: this.originWidth,
                                height: this.originWidth
                            },
                            boundStyle: {
                                lineWidth: t.upx2px(this.boundStyle.lineWidth),
                                mask: this.boundStyle.mask,
                                color: this.boundStyle.borderColor
                            }
                        },
                        destWidth: 400,
                        rectWidth: 400,
                        fileType: "jpg",
                        src: ""
                    };
                },
                onLoad: function(e) {
                    var i = t.getSystemInfoSync();
                    if (this.width = i.windowWidth, this.height = i.windowHeight - this.bottomNavHeight, 
                    this.cropperOpt.width = this.width, this.cropperOpt.height = this.height, this.cropperOpt.pixelRatio = i.pixelRatio, 
                    e.destWidth && (this.destWidth = e.destWidth), e.rectWidth) {
                        var r = Number(e.rectWidth);
                        this.cropperOpt.cut = {
                            x: (this.width - r) / 2,
                            y: (this.height - r) / 2,
                            width: r,
                            height: r
                        };
                    }
                    this.rectWidth = e.rectWidth, e.fileType && (this.fileType = e.fileType), this.cropper = new n.default(this.cropperOpt).on("ready", function(t) {}).on("beforeImageLoad", function(t) {}).on("imageLoad", function(t) {}).on("beforeDraw", function(t, e) {}), 
                    t.setNavigationBarColor({
                        frontColor: "#ffffff",
                        backgroundColor: "#000000"
                    }), this.uploadTap();
                },
                methods: {
                    touchStart: function(t) {
                        this.cropper.touchStart(t);
                    },
                    touchMove: function(t) {
                        this.cropper.touchMove(t);
                    },
                    touchEnd: function(t) {
                        this.cropper.touchEnd(t);
                    },
                    getCropperImage: function() {
                        var e = this, i = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        if (!this.src) return this.$u.toast("请先选择图片再裁剪");
                        var r = {
                            destHeight: Number(this.destWidth),
                            destWidth: Number(this.destWidth),
                            fileType: this.fileType
                        };
                        this.cropper.getCropperImage(r, function(r, n) {
                            n ? t.showModal({
                                title: "温馨提示",
                                content: n.message
                            }) : i ? t.previewImage({
                                current: "",
                                urls: [ r ]
                            }) : (t.$emit("uAvatarCropper", r), e.$u.route({
                                type: "back"
                            }));
                        });
                    },
                    uploadTap: function() {
                        var e = this, i = this;
                        t.chooseImage({
                            count: 1,
                            sizeType: [ "original", "compressed" ],
                            sourceType: [ "album", "camera" ],
                            success: function(r) {
                                var n = r.tempFilePaths[0], o = n.substring(n.lastIndexOf(".") + 1);
                                "jpg" == o || "png" == o || "jpeg" == o || "webp" == o || "tif" == o || "gif" == o || "ico" == o || "svg" == o || "bmp" == o ? (i.src = r.tempFilePaths[0], 
                                i.cropper.pushOrign(e.src)) : t.showModal({
                                    title: "温馨提示",
                                    content: "请先选择正确格式的图片",
                                    showCancel: !1,
                                    success: function(t) {
                                        e.uploadTap();
                                    }
                                });
                            }
                        });
                    }
                }
            };
            e.default = o;
        }).call(this, i(2).default);
    },
    133: function(t, e, i) {
        "use strict";
        i.r(e);
        var r = i(134), n = i.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return r[t];
            });
        }(o);
        e.default = n.a;
    },
    134: function(t, e, i) {}
}, [ [ 126, "common/runtime", "common/vendor" ] ] ]);