(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/yt-sign/yt-sign" ], {
    3290: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(3291), s = i(3293);
        for (var a in s) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return s[t];
            });
        }(a);
        i(3295);
        var c = i(33), o = Object(c.default)(s.default, n.render, n.staticRenderFns, !1, null, "45711464", null, !1, n.components, void 0);
        o.options.__file = "components/yt-sign/yt-sign.vue", e.default = o.exports;
    },
    3291: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(3292);
        i.d(e, "render", function() {
            return n.render;
        }), i.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), i.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), i.d(e, "components", function() {
            return n.components;
        });
    },
    3292: function(t, e, i) {
        "use strict";
        i.r(e), i.d(e, "render", function() {
            return n;
        }), i.d(e, "staticRenderFns", function() {
            return a;
        }), i.d(e, "recyclableRender", function() {
            return s;
        }), i.d(e, "components", function() {});
        var n = function() {
            this.$createElement;
            this._self._c;
        }, s = !1, a = [];
        n._withStripped = !0;
    },
    3293: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(3294), s = i.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = s.a;
    },
    3294: function(t, e, i) {
        "use strict";
        (function(t, i) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                props: {
                    showSign: {
                        type: Boolean,
                        default: !1
                    },
                    hideClose: {
                        type: Boolean,
                        default: !1
                    },
                    isBase64: {
                        type: Boolean,
                        default: !0
                    }
                },
                watch: {
                    showSign: function(t) {
                        this.checkNull = !0;
                    }
                },
                data: function() {
                    return {
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/handwriting/",
                        checkNull: !0,
                        canvasName: "handWriting",
                        ctx: "",
                        canvasWidth: 0,
                        canvasHeight: 0,
                        transparent: 1,
                        selectColor: "black",
                        lineColor: "#1A1A1A",
                        lineSize: 1.5,
                        lineMin: .5,
                        lineMax: 4,
                        pressure: 1,
                        smoothness: 60,
                        currentPoint: {},
                        currentLine: [],
                        firstTouch: !0,
                        radius: 1,
                        cutArea: {
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0
                        },
                        bethelPoint: [],
                        lastPoint: 0,
                        chirography: [],
                        currentChirography: {},
                        linePrack: []
                    };
                },
                mounted: function() {
                    this.initCanvas();
                },
                methods: {
                    initCanvas: function() {
                        var e = this, i = this.canvasName, n = t.createCanvasContext(i, this);
                        this.ctx = n, t.createSelectorQuery().in(this).select(".handCenter").boundingClientRect(function(t) {
                            e.canvasWidth = t.width, e.canvasHeight = t.height, e.setCanvasBg("#fff");
                        }).exec();
                    },
                    uploadScaleStart: function(t) {
                        if ("touchstart" != t.type) return !1;
                        var e = this.ctx;
                        e.setFillStyle(this.lineColor), e.setGlobalAlpha(this.transparent);
                        var i = {
                            x: t.touches[0].x,
                            y: t.touches[0].y
                        }, n = this.currentLine;
                        n.unshift({
                            time: new Date().getTime(),
                            dis: 0,
                            x: i.x,
                            y: i.y
                        }), this.currentPoint = i, this.firstTouch && (this.cutArea = {
                            top: i.y,
                            right: i.x,
                            bottom: i.y,
                            left: i.x
                        }, this.firstTouch = !1), this.pointToLine(n);
                    },
                    uploadScaleMove: function(t) {
                        if ("touchmove" != t.type) return !1;
                        t.cancelable && (t.defaultPrevented || t.preventDefault()), this.checkNull = !1;
                        var e = {
                            x: t.touches[0].x,
                            y: t.touches[0].y
                        };
                        e.y < this.cutArea.top && (this.cutArea.top = e.y), e.y < 0 && (this.cutArea.top = 0), 
                        e.x > this.cutArea.right && (this.cutArea.right = e.x), this.canvasWidth - e.x <= 0 && (this.cutArea.right = this.canvasWidth), 
                        e.y > this.cutArea.bottom && (this.cutArea.bottom = e.y), this.canvasHeight - e.y <= 0 && (this.cutArea.bottom = this.canvasHeight), 
                        e.x < this.cutArea.left && (this.cutArea.left = e.x), e.x < 0 && (this.cutArea.left = 0), 
                        this.lastPoint = this.currentPoint, this.currentPoint = e;
                        var i = this.currentLine;
                        i.unshift({
                            time: new Date().getTime(),
                            dis: this.distance(this.currentPoint, this.lastPoint),
                            x: e.x,
                            y: e.y
                        }), this.pointToLine(i);
                    },
                    uploadScaleEnd: function(t) {
                        if ("touchend" != t.type) return 0;
                        var e = {
                            x: t.changedTouches[0].x,
                            y: t.changedTouches[0].y
                        };
                        this.lastPoint = this.currentPoint, this.currentPoint = e;
                        var i = this.currentLine;
                        i.unshift({
                            time: new Date().getTime(),
                            dis: this.distance(this.currentPoint, this.lastPoint),
                            x: e.x,
                            y: e.y
                        }), i.length > 2 && (i[0].time, i[i.length - 1].time, i.length), this.pointToLine(i);
                        var n = {
                            lineSize: this.lineSize,
                            lineColor: this.lineColor
                        }, s = this.chirography;
                        s.unshift(n), this.chirography = s;
                        var a = this.linePrack;
                        a.unshift(this.currentLine), this.linePrack = a, this.currentLine = [];
                    },
                    retDraw: function() {
                        this.checkNull = !0, this.ctx.clearRect(0, 0, 700, 730), this.ctx.draw(), this.setCanvasBg("#fff");
                    },
                    pointToLine: function(t) {
                        this.calcBethelLine(t);
                    },
                    calcBethelLine: function(t) {
                        if (t.length <= 1) t[0].r = this.radius; else {
                            var e, i, n, s, a, c, o, r, h = 0, l = 0, u = .5;
                            t.length <= 2 ? (e = t[1].x, s = t[1].y, i = e + ((n = t[1].x + (t[0].x - t[1].x) * u) - e) * u, 
                            a = s + ((c = t[1].y + (t[0].y - t[1].y) * u) - s) * u) : (e = t[2].x + (t[1].x - t[2].x) * u, 
                            s = t[2].y + (t[1].y - t[2].y) * u, i = t[1].x, a = t[1].y, n = i + (t[0].x - i) * u, 
                            c = a + (t[0].y - a) * u), o = this.distance({
                                x: n,
                                y: c
                            }, {
                                x: e,
                                y: s
                            }), r = this.radius;
                            for (var d = 0; d < t.length - 1 && (h += t[d].dis, l += t[d].time - t[d + 1].time, 
                            !(h > this.smoothness)); d++) ;
                            this.radius = Math.min(l / o * this.pressure + this.lineMin, this.lineMax) * this.lineSize, 
                            t[0].r = this.radius, t.length <= 2 ? (r + this.radius) / 2 : ((t[2].r + t[1].r) / 2, 
                            t[1].r, t[1].r, t[0].r);
                            for (var f = [], y = 0; y < 5; y++) {
                                var p = y / 4, g = (1 - p) * (1 - p) * e + 2 * p * (1 - p) * i + p * p * n, x = (1 - p) * (1 - p) * s + 2 * p * (1 - p) * a + p * p * c, m = r + (this.radius - r) / 5 * y;
                                if (f.push({
                                    x: g,
                                    y: x,
                                    r: m
                                }), 3 == f.length) {
                                    var v = this.ctaCalc(f[0].x, f[0].y, f[0].r, f[1].x, f[1].y, f[1].r, f[2].x, f[2].y, f[2].r);
                                    v[0].color = this.lineColor, this.bethelDraw(v, 1), f = [ {
                                        x: g,
                                        y: x,
                                        r: m
                                    } ];
                                }
                            }
                            this.currentLine = t;
                        }
                    },
                    distance: function(t, e) {
                        var i = e.x - t.x, n = e.y - t.y;
                        return Math.sqrt(i * i + n * n);
                    },
                    ctaCalc: function(t, e, i, n, s, a, c, o, r) {
                        var h, l, u, d, f, y, p, g, x, m = [];
                        h = n - t, d = l = (l = s - e) / (u = 2 * Math.sqrt(h * h + l * l + 1e-4)) * i, 
                        f = -(h = h / u * i), y = n - c, g = -(p = (p = s - o) / (u = 2 * Math.sqrt(y * y + p * p + 1e-4)) * r), 
                        x = y = y / u * r, m.push({
                            mx: t + d,
                            my: e + f,
                            color: "#1A1A1A"
                        }), m.push({
                            c1x: n + d,
                            c1y: s + f,
                            c2x: n + g,
                            c2y: s + x,
                            ex: c + g,
                            ey: o + x
                        }), m.push({
                            c1x: c + g - y,
                            c1y: o + x - p,
                            c2x: c - g - y,
                            c2y: o - x - p,
                            ex: c - g,
                            ey: o - x
                        }), m.push({
                            c1x: n - g,
                            c1y: s - x,
                            c2x: n - d,
                            c2y: s - f,
                            ex: t - d,
                            ey: e - f
                        }), m.push({
                            c1x: t - d - h,
                            c1y: e - f - l,
                            c2x: t + d - h,
                            c2y: e + f - l,
                            ex: t + d,
                            ey: e + f
                        }), m[0].mx = m[0].mx.toFixed(1), m[0].mx = parseFloat(m[0].mx), m[0].my = m[0].my.toFixed(1), 
                        m[0].my = parseFloat(m[0].my);
                        for (var v = 1; v < m.length; v++) m[v].c1x = m[v].c1x.toFixed(1), m[v].c1x = parseFloat(m[v].c1x), 
                        m[v].c1y = m[v].c1y.toFixed(1), m[v].c1y = parseFloat(m[v].c1y), m[v].c2x = m[v].c2x.toFixed(1), 
                        m[v].c2x = parseFloat(m[v].c2x), m[v].c2y = m[v].c2y.toFixed(1), m[v].c2y = parseFloat(m[v].c2y), 
                        m[v].ex = m[v].ex.toFixed(1), m[v].ex = parseFloat(m[v].ex), m[v].ey = m[v].ey.toFixed(1), 
                        m[v].ey = parseFloat(m[v].ey);
                        return m;
                    },
                    bethelDraw: function(t, e, i) {
                        var n = this.ctx;
                        n.beginPath(), n.moveTo(t[0].mx, t[0].my), null != i ? (n.setFillStyle(i), n.setStrokeStyle(i)) : (n.setFillStyle(t[0].color), 
                        n.setStrokeStyle(t[0].color));
                        for (var s = 1; s < t.length; s++) n.bezierCurveTo(t[s].c1x, t[s].c1y, t[s].c2x, t[s].c2y, t[s].ex, t[s].ey);
                        n.stroke(), null != e && n.fill(), n.draw(!0);
                    },
                    selectColorEvent: function(t, e) {
                        this.selectColor = t, this.lineColor = e;
                    },
                    canvasToImg: function(e) {
                        this.ctx.draw(!0, function() {
                            t.canvasToTempFilePath({
                                canvasId: "handWriting",
                                fileType: "png",
                                quality: 1,
                                success: function(i) {
                                    t.showToast({
                                        title: "执行了吗？"
                                    }), e(i.tempFilePath);
                                }
                            });
                        });
                    },
                    subCanvas: function() {
                        if (this.checkNull) this.$utils.commonTipsModel("画板为空，请签名！"); else {
                            var e = this;
                            t.canvasToTempFilePath({
                                canvasId: "handWriting",
                                fileType: "png",
                                quality: 1,
                                success: function(t) {
                                    e.drowImage(t.tempFilePath, 270);
                                }
                            }, this);
                        }
                    },
                    drowImage: function(e, n) {
                        var s = this;
                        i.getImageInfo({
                            src: e,
                            success: function(a) {
                                i.createSelectorQuery().in(s).select("#handleNone").fields({
                                    node: !0,
                                    size: !0
                                }).exec(function(i) {
                                    var c = i[0].node;
                                    c.width = a.height, c.height = a.width;
                                    var o = c.getContext("2d"), r = c.createImage();
                                    r.src = e, r.onload = function() {
                                        if (o.translate(c.width / 2, c.height / 2), o.rotate(n * Math.PI / 180), o.translate(-c.width / 2, -c.height / 2), 
                                        o.drawImage(r, c.width / 2 - a.width / 2, c.height / 2 - a.height / 2), o.translate(c.width / 2, c.height / 2), 
                                        o.rotate(-n * Math.PI / 180), o.translate(-c.width / 2, -c.height / 2), o.restore(), 
                                        s.isBase64) {
                                            var e = c.toDataURL("image/png");
                                            return s.$emit("change", e), s.$emit("close"), void s.retDraw();
                                        }
                                        var i = t.getFileSystemManager(), h = new Date().getTime(), l = t.env.USER_DATA_PATH + "/" + h + ".png";
                                        i.writeFile({
                                            filePath: l,
                                            data: c.toDataURL("image/png").split(",")[1],
                                            encoding: "base64",
                                            success: function(t) {
                                                s.$emit("change", l), s.$emit("close"), s.retDraw();
                                            },
                                            fail: function(t) {
                                                s.$utils.commonTipsModel("base64转file失败");
                                            }
                                        });
                                    };
                                });
                            }
                        });
                    },
                    queryUpload: function(t) {
                        var e = this;
                        i.showLoading({
                            title: "上传中",
                            mask: !0
                        }), i.uploadFile({
                            url: this.$uploadUrl,
                            filePath: t,
                            name: "file",
                            formData: {},
                            header: {
                                "content-type": "application/json"
                            },
                            success: function(t) {
                                i.hideLoading();
                                var n = JSON.parse(t.data);
                                [ 200, 201, 204 ].includes(t.statusCode) && "500" != n.code ? (console.log("统一存储返回:", n), 
                                console.log("统一存储返回 fileId:", n.resultData.data.fileId)) : e.$utils.commonTipsModel("签名上传错误，请稍后重试！");
                            },
                            fail: function(t) {
                                console.log("上传出错");
                            },
                            complete: function() {
                                i.hideLoading();
                            }
                        });
                    },
                    saveCanvasAsImg: function() {
                        this.checkNull ? this.$utils.commonTipsModel("画板为空，请签名！") : t.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "png",
                            quality: 1,
                            success: function(e) {
                                console.log(e.tempFilePath, "canvas生成图片地址"), t.saveImageToPhotosAlbum({
                                    filePath: e.tempFilePath,
                                    success: function(e) {
                                        t.showToast({
                                            title: "已保存到相册",
                                            duration: 2e3
                                        });
                                    }
                                }, this);
                            }
                        }, this);
                    },
                    previewCanvasImg: function() {
                        var t = this;
                        this.checkNull ? this.$utils.commonTipsModel("画板为空，请签名！") : i.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "jpg",
                            quality: 1,
                            success: function(t) {
                                i.previewImage({
                                    urls: [ t.tempFilePath ]
                                });
                            },
                            fail: function(e) {
                                t.$utils.commonTipsModel("请先签名！");
                            }
                        }, this);
                    },
                    setCanvasBg: function(t) {
                        this.ctx.rect(0, 0, this.canvasWidth, this.canvasHeight - 4), this.ctx.setFillStyle(t), 
                        this.ctx.fill(), this.ctx.draw();
                    }
                }
            };
            e.default = n;
        }).call(this, i(1).default, i(2).default);
    },
    3295: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(3296), s = i.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = s.a;
    },
    3296: function(t, e, i) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/yt-sign/yt-sign-create-component", {
    "components/yt-sign/yt-sign-create-component": function(t, e, i) {
        i("2").createComponent(i(3290));
    }
}, [ [ "components/yt-sign/yt-sign-create-component" ] ] ]);