(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/teacher/home/instructionsDetails" ], {
    510: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(511));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    511: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(512), i = n(514);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(a);
        n(516);
        var r = n(33), s = Object(r.default)(i.default, o.render, o.staticRenderFns, !1, null, "26bc326a", null, !1, o.components, void 0);
        s.options.__file = "pagesJs/teacher/home/instructionsDetails.vue", t.default = s.exports;
    },
    512: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(513);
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
    513: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return a;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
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
            var e = this, t = (e.$createElement, e._self._c, 1 !== Number(e.form.bde009) && 3 !== Number(e.form.bde009)), n = 1 === Number(e.form.bde009) || 3 === Number(e.form.bde009), o = 1 === Number(e.form.bde009) || 3 === Number(e.form.bde009), i = 1 === Number(e.form.bde009) || 3 === Number(e.form.bde009), a = 1 === Number(e.form.bde009) || 3 === Number(e.form.bde009), r = a ? e.__map(e.bde008List, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: e.bde008List.length
                };
            }) : null, s = a ? e.bde008List.length : null, c = Number(e.form.bde009), l = Number(e.form.bde009), d = Number(e.form.bde009), u = Number(e.form.bde009), f = 3 === u ? e.__map(e.bde025List, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g2: e.bde025List.length
                };
            }) : null, m = 3 === u ? e.bde025List.length : null, p = Number(e.form.bde009), h = Number(e.form.bde009), g = Number(e.form.bde009), b = 1 !== Number(e.form.bde009) && 3 !== Number(e.form.bde009), v = 1 !== Number(e.form.bde009) && 3 !== Number(e.form.bde009);
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: t,
                    m1: n,
                    m2: o,
                    m3: i,
                    m4: a,
                    l0: r,
                    g1: s,
                    m5: c,
                    m6: l,
                    m7: d,
                    m8: u,
                    l1: f,
                    g3: m,
                    m9: p,
                    m10: h,
                    m11: g,
                    m12: b,
                    m13: v
                }
            });
        }, a = !1, r = [];
        i._withStripped = !0;
    },
    514: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(515), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    515: function(e, t, n) {
        "use strict";
        (function(e, o) {
            var i = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = i(n(62)), r = {
                data: function() {
                    return {
                        de001: "",
                        form: {},
                        timeIconSrc01: this.$baseImgTwoSrc + "/images/icon_time_begin_@3x.png",
                        timeIconSrc02: this.$baseImgTwoSrc + "/images/icon_time_end_@3x.png",
                        fileIconSrc01: this.$baseImgTwoSrc + "/images/file_icon_pdf@3x-2.png",
                        fileList: [],
                        fileType: 1,
                        info: {},
                        files: [],
                        remainingSeconds: 0,
                        timer: null,
                        bde008List: [],
                        bde025List: []
                    };
                },
                onLoad: function(e) {
                    this.info = e, console.log(e, "e---------------------"), console.log(this.info, "this.info ---------------------"), 
                    this.upDateState(), this.showPage();
                },
                computed: {
                    formattedTime: function() {
                        var e = Math.floor(this.remainingSeconds / 60), t = this.remainingSeconds % 60;
                        return "".concat(e.toString().padStart(2, "0"), ":").concat(t.toString().padStart(2, "0"));
                    }
                },
                onShow: function() {},
                onUnload: function() {
                    this.stopCountdown();
                },
                methods: {
                    startCountdown: function() {
                        var e = this;
                        this.timer = setInterval(function() {
                            if (e.remainingSeconds <= 0) return e.stopCountdown(), void (e.info.isOverTime = "1");
                            e.remainingSeconds--;
                        }, 1e3);
                    },
                    stopCountdown: function() {
                        clearInterval(this.timer), this.timer = null;
                    },
                    upDateState: function() {
                        this.$appRequest.post({
                            url: "/app-api/approval/teacherCommandCheck/updateState",
                            data: {
                                bae111: this.info.bae111
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(e) {
                            console.log(e, "res----------------------------------"), e.appcode;
                        });
                    },
                    cancelPage: function() {
                        this.$utils.navigateBack(1);
                    },
                    getCurrentDate: function() {
                        var e = new Date(), t = e.getFullYear(), n = (e.getMonth() + 1).toString().padStart(2, "0"), o = e.getDate().toString().padStart(2, "0");
                        return "".concat(t, "-").concat(n, "-").concat(o);
                    },
                    submit: function() {
                        var t = this;
                        console.log(this.formattedTime, "formattedTime---------------");
                        var n = new Date(), o = String(n.getHours()).padStart(2, "0"), i = String(n.getMinutes()).padStart(2, "0"), a = String(n.getSeconds()).padStart(2, "0");
                        console.log(this.fileList, "this.fileList--------");
                        var r = {};
                        if (r.bde012 = e.getStorageSync("roleObj").userAccount, r.aac044 = e.getStorageSync("roleObj").userAccount, 
                        r.bde011 = e.getStorageSync("roleObj").userName, r.bde010 = this.getCurrentDate() + " " + o + ":" + i + ":" + a, 
                        r.bae111 = this.info.bae111, console.log(r, "this.fileList-大傻春s-------"), "0" === this.info.isOverTime) if ("00:00" === this.formattedTime) {
                            var s = this;
                            e.showModal({
                                title: "温馨提示",
                                content: "您已超时, 已经不能正常提交抽查！",
                                confirmText: "我知道了",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm ? s.cancelPage() : e.cancel && console.log("用户点击取消");
                                }
                            });
                        } else this.fileList.length > 0 ? (r.bde008 = this.fileList.map(function(e) {
                            return e.fileId;
                        }).join(","), console.log(r, "params-大傻春s-------"), this.$appRequest.post({
                            url: "/app-api/approval/teacherCommandCheck/report",
                            data: r,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(n) {
                            console.log(n, "res----------------------------------"), "0" === n.appcode ? (e.showToast({
                                title: "提交成功！",
                                icon: "none"
                            }), t.cancelPage()) : "1008611" === n.appcode && e.showToast({
                                title: n.msg,
                                icon: "none"
                            });
                        })) : e.showToast({
                            title: "请上传抽查文件！",
                            icon: "none"
                        }); else s = this, e.showModal({
                            title: "温馨提示",
                            content: "您已超时, 已经不能正常提交抽查！",
                            confirmText: "我知道了",
                            showCancel: !1,
                            success: function(e) {
                                e.confirm ? s.cancelPage() : e.cancel && console.log("用户点击取消");
                            }
                        });
                    },
                    delPage: function(e) {
                        this.fileList.splice(e, 1);
                    },
                    uploadPage: function() {
                        var t = this;
                        "1" === this.info.isOverTime || "00:00" === this.formattedTime ? e.showModal({
                            title: "温馨提示",
                            content: "您已超时, 已经不能正常提交抽查！",
                            confirmText: "我知道了",
                            showCancel: !1,
                            success: function(e) {
                                e.confirm ? t.cancelPage() : e.cancel && console.log("用户点击取消");
                            }
                        }) : e.chooseMedia({
                            mediaType: [ "image", "video" ],
                            sourceType: [ "album", "camera" ],
                            maxDuration: 60,
                            camera: "back",
                            success: function(e) {
                                t.uploadApi(e);
                            }
                        });
                    },
                    uploadApi: function(t) {
                        console.log(t, "------文件测试--------------------------------");
                        var n = this;
                        t.tempFiles.forEach(function(t, i) {
                            if (console.log(t, "哈哈哈哈"), console.log(a.default.uploadFileUrl, "url文件上传----------------------------------------"), 
                            "1" === n.form.bde016) var r = 307200; else r = 52428800;
                            if (t.size > r) "1" === n.form.bde016 ? e.showToast({
                                title: "文件过大，请上传小于300kb的文件",
                                icon: "none"
                            }) : e.showToast({
                                title: "文件过大，请上传小于50MB的视频文件",
                                icon: "none"
                            }); else {
                                var s = t.tempFilePath.split(".").pop();
                                console.log(s, "picType----------------"), "1" === n.form.bde016 ? "png" === s || "jpg" === s ? (e.showLoading({
                                    title: "正在上传...",
                                    icon: "loading",
                                    duration: 1e4
                                }), e.uploadFile({
                                    url: a.default.uploadFileUrl,
                                    filePath: t.tempFilePath,
                                    name: "file",
                                    formData: {
                                        signKey: "wxapp"
                                    },
                                    header: {
                                        "content-type": "application/json"
                                    },
                                    success: function(e) {
                                        if (o.hideLoading(), console.log(JSON.parse(e.data), "上传成功-------------------------"), 
                                        "0" === JSON.parse(e.data).appcode) {
                                            var i = JSON.parse(e.data).data;
                                            i.fileName = t.tempFilePath, n.fileList.push(i), console.log(n.fileList, "that.fileList-------------");
                                        }
                                    },
                                    complete: function() {
                                        o.hideLoading(), console.log("complete-------------------");
                                    }
                                })) : e.showToast({
                                    title: "文件格式不对，请选择jpg/png文件",
                                    icon: "none"
                                }) : "mp4" === s ? (e.showLoading({
                                    title: "正在上传...",
                                    icon: "loading",
                                    duration: 1e4
                                }), e.uploadFile({
                                    url: a.default.uploadFileUrl,
                                    filePath: t.tempFilePath,
                                    name: "file",
                                    formData: {
                                        signKey: "wxapp"
                                    },
                                    header: {
                                        "content-type": "application/json"
                                    },
                                    success: function(e) {
                                        if (o.hideLoading(), console.log(JSON.parse(e.data), "上传成功-------------------------"), 
                                        "0" === JSON.parse(e.data).appcode) {
                                            var i = JSON.parse(e.data).data;
                                            i.fileName = t.tempFilePath, n.fileList.push(i), console.log(n.fileList, "that.fileList-------------");
                                        }
                                    },
                                    complete: function() {
                                        o.hideLoading(), console.log("complete-------------------");
                                    }
                                })) : e.showToast({
                                    title: "文件格式不对，请选择 mp4 文件",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    showPage: function() {
                        var e = this;
                        console.log(this.de001, "this.de001"), this.$appRequest.post({
                            url: "/app-api/approval/teacherCommandCheck/detail",
                            data: {
                                bae111: this.info.bae111
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            if (console.log(t, "res----------------------------------"), "0" === t.appcode) {
                                if (e.form = t.data, e.bde008List = [], e.bde025List = [], t.data.bde008 && null !== t.data.bde008 && "" !== t.data.bde008) {
                                    var n = t.data.bde008.split(",");
                                    console.log(n, "arr------------"), n.forEach(function(n) {
                                        t.data.files.length > 0 && t.data.files.filter(function(e) {
                                            return e.id === n;
                                        }).length > 0 && e.bde008List.push(t.data.files.filter(function(e) {
                                            return e.id === n;
                                        })[0]);
                                    });
                                }
                                if (t.data.bde025 && null !== t.data.bde025 && "" !== t.data.bde025) {
                                    var o = t.data.bde025.split(",");
                                    console.log(o, "arr------------"), o.forEach(function(n) {
                                        t.data.files.length > 0 && t.data.files.filter(function(e) {
                                            return e.id === n;
                                        }).length > 0 && e.bde025List.push(t.data.files.filter(function(e) {
                                            return e.id === n;
                                        })[0]);
                                    });
                                }
                                if (t.data.restTime && null !== t.data.restTime && "" !== t.data.restTime) {
                                    var i = t.data.restTime.split(":"), a = 60 * Number(i[0]) + Number(i[1]);
                                    e.remainingSeconds = a, e.startCountdown();
                                } else e.remainingSeconds = 0, e.startCountdown();
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default, n(1).default);
    },
    516: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(517), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    517: function(e, t, n) {}
}, [ [ 510, "common/runtime", "common/vendor" ] ] ]);