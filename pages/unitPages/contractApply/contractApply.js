require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/contractApply/contractApply" ], {
    2035: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var n = t(4);
            t(26), n(t(25));
            var r = n(t(2036));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2036: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2037), r = t(2039);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(a, e, function() {
                return r[e];
            });
        }(i);
        t(2041);
        var s = t(33), o = Object(s.default)(r.default, n.render, n.staticRenderFns, !1, null, "5acffb91", null, !1, n.components, void 0);
        o.options.__file = "pages/unitPages/contractApply/contractApply.vue", a.default = o.exports;
    },
    2037: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2038);
        t.d(a, "render", function() {
            return n.render;
        }), t.d(a, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), t.d(a, "recyclableRender", function() {
            return n.recyclableRender;
        }), t.d(a, "components", function() {
            return n.components;
        });
    },
    2038: function(e, a, t) {
        "use strict";
        var n;
        t.r(a), t.d(a, "render", function() {
            return r;
        }), t.d(a, "staticRenderFns", function() {
            return s;
        }), t.d(a, "recyclableRender", function() {
            return i;
        }), t.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, s = [];
        r._withStripped = !0;
    },
    2039: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2040), r = t.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(i);
        a.default = r.a;
    },
    2040: function(e, a, t) {
        "use strict";
        (function(e) {
            var n = t(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var r = n(t(11));
            function i(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    a && (n = n.filter(function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable;
                    })), t.push.apply(t, n);
                }
                return t;
            }
            function s(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? i(Object(t), !0).forEach(function(a) {
                        (0, r.default)(e, a, t[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : i(Object(t)).forEach(function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a));
                    });
                }
                return e;
            }
            var o = {
                onLoad: function(a) {
                    var t = e.getStorageSync("userInfo");
                    if (this.aab001b = t.aab001, this.aab004b = t.aab004, this.aab998b = t.aab998, a) {
                        if (a.item) {
                            var n = JSON.parse(decodeURIComponent(a.item));
                            this.aab001a = n.aab001, this.aab004a = n.aab004, this.aab998a = n.aab998;
                        }
                        this.disable = !!a.disable;
                    }
                },
                data: function() {
                    return {
                        aab001b: "",
                        aab004b: "",
                        aab998b: "",
                        aab001a: "",
                        aab004a: "",
                        aab998a: "",
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#999999",
                            textAlign: "right"
                        },
                        picList: [ {
                            uploadsrc: this.$baseImgSrc + "/static/images/upload.png",
                            name: "单位资类别",
                            keyIndex: "215",
                            upImgsrc: []
                        }, {
                            uploadsrc: this.$baseImgSrc + "/static/images/upload.png",
                            name: "经办人资质类别",
                            keyIndex: "216",
                            upImgsrc: []
                        }, {
                            uploadsrc: this.$baseImgSrc + "/static/images/upload.png",
                            name: "法人资质类别",
                            keyIndex: "217",
                            upImgsrc: []
                        }, {
                            uploadsrc: this.$baseImgSrc + "/static/images/upload.png",
                            name: "委托书",
                            keyIndex: "218",
                            upImgsrc: []
                        } ],
                        fileids: [],
                        isSave: !1,
                        disable: !1
                    };
                },
                methods: {
                    fileUpload: function(a, t) {
                        var n = this;
                        e.chooseImage({
                            count: 1,
                            sizeType: [ "original", "compressed" ],
                            sourceType: [ "album", "camera" ],
                            success: function(r) {
                                e.uploadFile({
                                    url: n.$uploadHost,
                                    filePath: r.tempFilePaths[0],
                                    header: {
                                        channelCode: "zpApplet"
                                    },
                                    name: "file",
                                    success: function(e) {
                                        var r = JSON.parse(e.data);
                                        if (r && "1" == r.code) {
                                            var i = r.resultData.list;
                                            if (i) {
                                                n.picList[a].upImgsrc.push(n.$downLoadImgSrc + i[0].exteriorFileId);
                                                var s = {
                                                    aae707: i[0].exteriorFileId,
                                                    aae525: i[0].newFileName,
                                                    aae523: i[0].fileType,
                                                    aae524: t.name,
                                                    aae526: "/integration/storage/fileForView?fileId=" + i[0].exteriorFileId,
                                                    aae515: t.keyIndex,
                                                    aae533: t.name,
                                                    aae536: n.$utils.dateFormats("YYYY-mm-dd HH:MM:SS", new Date())
                                                };
                                                n.fileids.push(s);
                                            }
                                        } else n.$utils.showToast("照片上传失败，格式错误");
                                    },
                                    fail: function(e) {},
                                    complete: function(e) {}
                                });
                            }
                        });
                    },
                    queryCompany: function() {
                        var e = this;
                        if (this.aab004a) {
                            var a = {
                                method: "getCompanyInfoByAab004"
                            };
                            a.aab004 = this.aab004a, this.$utils.request(a, function(a) {
                                if ("-1" !== a.code) {
                                    var t = JSON.parse(a.data.companyInfo);
                                    if (1 == t.length) {
                                        var n = t[0];
                                        if ("2" == n.acb273) return void e.$utils.showToast("该单位正在认证中,不可签约");
                                        if ("1" == n.acb273) return void e.$utils.showToast("该单位认证不通过,不可签约");
                                        e.aab001a = n.aab001, e.aab004a = n.aab004, e.aab998a = n.aab998;
                                    } else e.$utils.showToast("未查询到单位信息");
                                } else e.$utils.showToast("调用服务异常");
                            });
                        }
                    },
                    save: function() {
                        var e = this, a = {
                            apiCode: "jy215_hrm106",
                            method: "jy215_hrm106",
                            aab001a: this.aab001a,
                            aab001b: this.aab001b,
                            yae100: "10"
                        };
                        a.aab001a ? (this.isSave = !0, this.$appRequest.post({
                            data: a
                        }).then(function(a) {
                            if (a.serviceSuccess) {
                                if (e.submitDisabled = !0, a.data.data.aab070) {
                                    if (0 == e.fileids.length) return void e.$utils.showToast("签约成功");
                                    e.fileids.forEach(function(t) {
                                        var n = s({
                                            apiCode: "insertAe3k",
                                            method: "insertAe3k",
                                            aae521: a.data.data.aab070,
                                            aab001: a.data.data.aab001a
                                        }, t);
                                        e.$appRequest.post({
                                            data: s(s({}, n), {}, {
                                                isJq: !0,
                                                jqFilterFlag: "1"
                                            })
                                        }).then(function(a) {
                                            a.serviceSuccess ? e.$utils.showToast("签约成功") : (e.$utils.showToast("材料保存失败"), e.isSave = !1);
                                        });
                                    });
                                }
                            } else e.isSave = !1, e.$utils.showToast(a.errors[0].message);
                        })) : this.$utils.showToast("请填写用人单位信息");
                    }
                }
            };
            a.default = o;
        }).call(this, t(2).default);
    },
    2041: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2042), r = t.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(i);
        a.default = r.a;
    },
    2042: function(e, a, t) {}
}, [ [ 2035, "common/runtime", "common/vendor" ] ] ]);