(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/personPages/handwriting/handwriting" ], {
    2420: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var n = i(4);
            i(26), n(i(25));
            var a = n(i(2421));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(a.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    2421: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(2422), a = i(2424);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(s);
        i(2426);
        var c = i(33), o = Object(c.default)(a.default, n.render, n.staticRenderFns, !1, null, null, null, !1, n.components, void 0);
        o.options.__file = "pagesLhyg/personPages/handwriting/handwriting.vue", e.default = o.exports;
    },
    2422: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(2423);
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
    2423: function(t, e, i) {
        "use strict";
        i.r(e), i.d(e, "render", function() {
            return n;
        }), i.d(e, "staticRenderFns", function() {
            return s;
        }), i.d(e, "recyclableRender", function() {
            return a;
        }), i.d(e, "components", function() {});
        var n = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, s = [];
        n._withStripped = !0;
    },
    2424: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(2425), a = i.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = a.a;
    },
    2425: function(t, e, i) {
        "use strict";
        (function(t, i) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                data: function() {
                    return {
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/handwriting/",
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
                        linePrack: [],
                        ygData: "",
                        type: ""
                    };
                },
                onLoad: function(e) {
                    var i = this, n = this.canvasName, a = t.createCanvasContext(n);
                    this.ctx = a, t.createSelectorQuery().in(this).select(".handCenter").boundingClientRect(function(t) {
                        i.canvasWidth = t.width, i.canvasHeight = t.height, i.setCanvasBg("#fff");
                    }).exec(), this.ygData = JSON.parse(e.ygData), this.type = e.type;
                },
                methods: {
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
                        t.cancelable && (t.defaultPrevented || t.preventDefault());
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
                        }, a = this.chirography;
                        a.unshift(n), this.chirography = a;
                        var s = this.linePrack;
                        s.unshift(this.currentLine), this.linePrack = s, this.currentLine = [];
                    },
                    retDraw: function() {
                        this.ctx.clearRect(0, 0, 700, 730), this.ctx.draw(), this.setCanvasBg("#fff");
                    },
                    pointToLine: function(t) {
                        this.calcBethelLine(t);
                    },
                    calcBethelLine: function(t) {
                        if (t.length <= 1) t[0].r = this.radius; else {
                            var e, i, n, a, s, c, o, r, l = 0, h = 0, u = .5;
                            t.length <= 2 ? (e = t[1].x, a = t[1].y, i = e + ((n = t[1].x + (t[0].x - t[1].x) * u) - e) * u, 
                            s = a + ((c = t[1].y + (t[0].y - t[1].y) * u) - a) * u) : (e = t[2].x + (t[1].x - t[2].x) * u, 
                            a = t[2].y + (t[1].y - t[2].y) * u, i = t[1].x, s = t[1].y, n = i + (t[0].x - i) * u, 
                            c = s + (t[0].y - s) * u), o = this.distance({
                                x: n,
                                y: c
                            }, {
                                x: e,
                                y: a
                            }), r = this.radius;
                            for (var d = 0; d < t.length - 1 && (l += t[d].dis, h += t[d].time - t[d + 1].time, 
                            !(l > this.smoothness)); d++) ;
                            this.radius = Math.min(h / o * this.pressure + this.lineMin, this.lineMax) * this.lineSize, 
                            t[0].r = this.radius, t.length <= 2 ? (r + this.radius) / 2 : ((t[2].r + t[1].r) / 2, 
                            t[1].r, t[1].r, t[0].r);
                            for (var f = [], y = 0; y < 5; y++) {
                                var p = y / 4, g = (1 - p) * (1 - p) * e + 2 * p * (1 - p) * i + p * p * n, x = (1 - p) * (1 - p) * a + 2 * p * (1 - p) * s + p * p * c, m = r + (this.radius - r) / 5 * y;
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
                    ctaCalc: function(t, e, i, n, a, s, c, o, r) {
                        var l, h, u, d, f, y, p, g, x, m = [];
                        l = n - t, d = h = (h = a - e) / (u = 2 * Math.sqrt(l * l + h * h + 1e-4)) * i, 
                        f = -(l = l / u * i), y = n - c, g = -(p = (p = a - o) / (u = 2 * Math.sqrt(y * y + p * p + 1e-4)) * r), 
                        x = y = y / u * r, m.push({
                            mx: t + d,
                            my: e + f,
                            color: "#1A1A1A"
                        }), m.push({
                            c1x: n + d,
                            c1y: a + f,
                            c2x: n + g,
                            c2y: a + x,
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
                            c1y: a - x,
                            c2x: n - d,
                            c2y: a - f,
                            ex: t - d,
                            ey: e - f
                        }), m.push({
                            c1x: t - d - l,
                            c1y: e - f - h,
                            c2x: t + d - l,
                            c2y: e + f - h,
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
                        for (var a = 1; a < t.length; a++) n.bezierCurveTo(t[a].c1x, t[a].c1y, t[a].c2x, t[a].c2y, t[a].ex, t[a].ey);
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
                        var e = this;
                        t.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "png",
                            quality: 1,
                            success: function(t) {
                                e.drowImage(t.tempFilePath, 270);
                            }
                        });
                    },
                    drowImage: function(e, n) {
                        var a = this;
                        i.getImageInfo({
                            src: e,
                            success: function(s) {
                                console.log("in", s), i.createSelectorQuery().in(a).select("#handleNone").fields({
                                    node: !0,
                                    size: !0
                                }).exec(function(i) {
                                    var c = i[0].node;
                                    c.width = s.height, c.height = s.width;
                                    var o = c.getContext("2d"), r = c.createImage();
                                    r.src = e, r.onload = function() {
                                        o.translate(c.width / 2, c.height / 2), o.rotate(n * Math.PI / 180), o.translate(-c.width / 2, -c.height / 2), 
                                        o.drawImage(r, c.width / 2 - s.width / 2, c.height / 2 - s.height / 2), o.translate(c.width / 2, c.height / 2), 
                                        o.rotate(-n * Math.PI / 180), o.translate(-c.width / 2, -c.height / 2), o.restore();
                                        var e = t.getFileSystemManager(), i = new Date().getTime(), l = t.env.USER_DATA_PATH + "/" + i + ".png";
                                        e.writeFile({
                                            filePath: l,
                                            data: c.toDataURL("image/png").split(",")[1],
                                            encoding: "base64",
                                            success: function(t) {
                                                console.log("base64转file成功", l), a.queryUpload(l);
                                            },
                                            fail: function(t) {
                                                console.log("base64转file失败", t);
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
                                [ 200, 201, 204 ].includes(t.statusCode) && "500" != n.code ? (console.log("统一存储返回", n), 
                                e.xyFileid = n.resultData.data.fileId, e.uploadGdState(e.xyFileid)) : e.$utils.commonTipsModel("签名上传错误，请稍后重试！");
                            },
                            fail: function(t) {
                                console.log("上传出错");
                            },
                            complete: function() {
                                i.hideLoading();
                            }
                        });
                    },
                    uploadGdState: function(t) {
                        var e = this, n = {
                            method: "jy217_flex235",
                            acb2b0: this.ygData.acb2b0,
                            acb2b9_type: this.type,
                            acb01c: "1" == this.type ? t : "",
                            acb01d: "2" == this.type ? t : ""
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(t) {
                            if (-1 == t.code) e.$utils.commonTipsModel(t.message); else {
                                var n = {
                                    method: "jy217_flex234",
                                    raqFileName: "lhygyhxy",
                                    acb2b0: e.ygData.acb2b0
                                };
                                e.$appRequest.post({
                                    data: n,
                                    loadStyle: !0
                                }).then(function(t) {
                                    -1 == t.code ? e.$utils.commonTipsModel(t.message) : i.showModal({
                                        content: "签字成功，是否前往预览?",
                                        showCancel: !0,
                                        success: function(t) {
                                            t.confirm ? e.priPdf() : (e.$utils.navigateBack(1), e.showSign = !1, e.retDraw());
                                        }
                                    });
                                });
                            }
                        });
                    },
                    priPdf: function() {
                        var t = {
                            method: "jy217_flex233",
                            acb2b0: this.ygData.acb2b0
                        }, e = this;
                        i.showModal({
                            title: "下载提示",
                            content: "是否下载并打开灵活用工用户协议合同?",
                            success: function(n) {
                                n.confirm && (i.showLoading({
                                    title: "系统正在下载中"
                                }), e.$appRequest.post({
                                    data: t,
                                    loadStyle: !0
                                }).then(function(t) {
                                    t.result && t.result.aae707 ? (e.webSrc = e.$previewUrl + t.result.aae707, i.downloadFile({
                                        url: e.webSrc,
                                        success: function(t) {
                                            var e = t.tempFilePath;
                                            i.showLoading({
                                                title: "正在打开..."
                                            }), i.openDocument({
                                                fileType: "pdf",
                                                filePath: e,
                                                showMenu: !0,
                                                success: function(t) {},
                                                fail: function(t) {},
                                                complete: function(t) {
                                                    i.hideLoading();
                                                }
                                            });
                                        },
                                        fail: function(t) {},
                                        complete: function(t) {
                                            i.hideLoading();
                                        }
                                    })) : e.$utils.commonTipsModel(t.message);
                                }));
                            }
                        });
                    },
                    saveCanvasAsImg: function() {
                        t.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "png",
                            quality: 1,
                            success: function(e) {
                                t.saveImageToPhotosAlbum({
                                    filePath: e.tempFilePath,
                                    success: function(e) {
                                        t.showToast({
                                            title: "已保存到相册",
                                            duration: 2e3
                                        });
                                    }
                                });
                            }
                        });
                    },
                    previewCanvasImg: function() {
                        t.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "jpg",
                            quality: 1,
                            success: function(e) {
                                t.previewImage({
                                    urls: [ e.tempFilePath ]
                                });
                            }
                        });
                    },
                    uploadCanvasImg: function() {
                        t.canvasToTempFilePath({
                            canvasId: "handWriting",
                            fileType: "png",
                            quality: 1,
                            success: function(e) {
                                t.uploadFile({
                                    url: "https://example.weixin.qq.com/upload",
                                    filePath: e.tempFilePath,
                                    name: "file_signature",
                                    formData: {
                                        user: "test"
                                    },
                                    success: function(t) {
                                        t.data;
                                    }
                                });
                            }
                        });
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
    2426: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(2427), a = i.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(s);
        e.default = a.a;
    },
    2427: function(t, e, i) {}
}, [ [ 2420, "common/runtime", "common/vendor" ] ] ]);