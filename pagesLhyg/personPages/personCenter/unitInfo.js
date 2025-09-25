(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/personPages/personCenter/unitInfo" ], {
    2388: function(a, t, e) {
        "use strict";
        (function(a, t) {
            var n = e(4);
            e(26), n(e(25));
            var o = n(e(2389));
            a.__webpack_require_UNI_MP_PLUGIN__ = e, t(o.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    2389: function(a, t, e) {
        "use strict";
        e.r(t);
        var n = e(2390), o = e(2392);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(a) {
            e.d(t, a, function() {
                return o[a];
            });
        }(s);
        e(2394);
        var i = e(33), c = Object(i.default)(o.default, n.render, n.staticRenderFns, !1, null, null, null, !1, n.components, void 0);
        c.options.__file = "pagesLhyg/personPages/personCenter/unitInfo.vue", t.default = c.exports;
    },
    2390: function(a, t, e) {
        "use strict";
        e.r(t);
        var n = e(2391);
        e.d(t, "render", function() {
            return n.render;
        }), e.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), e.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), e.d(t, "components", function() {
            return n.components;
        });
    },
    2391: function(a, t, e) {
        "use strict";
        var n;
        e.r(t), e.d(t, "render", function() {
            return o;
        }), e.d(t, "staticRenderFns", function() {
            return i;
        }), e.d(t, "recyclableRender", function() {
            return s;
        }), e.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uImage: function() {
                    return e.e("uview-ui/components/u-image/u-image").then(e.bind(null, 3145));
                },
                uInput: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-input/u-input") ]).then(e.bind(null, 3210));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                },
                ytAddress: function() {
                    return e.e("components/yt-address/yt-address").then(e.bind(null, 3467));
                },
                uSelect: function() {
                    return e.e("uview-ui/components/u-select/u-select").then(e.bind(null, 3234));
                },
                uButton: function() {
                    return e.e("uview-ui/components/u-button/u-button").then(e.bind(null, 3283));
                }
            };
        } catch (a) {
            if (-1 === a.message.indexOf("Cannot find module") || -1 === a.message.indexOf(".vue")) throw a;
            console.error(a.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var a = this, t = (a.$createElement, a._self._c, a.$utils.getCollection("AAB019")), e = a.$utils.getCollection("AAB020"), n = a.$utils.getCollection("AAB056"), o = a.broadcastImg.length;
            a._isMounted || (a.e0 = function(t) {
                a.showObj.aab019 = !0;
            }, a.e1 = function(t) {
                a.showObj.aab020 = !0;
            }, a.e2 = function(t) {
                a.showObj.aab056 = !0;
            }), a.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: e,
                    g2: n,
                    g3: o
                }
            });
        }, s = !1, i = [];
        o._withStripped = !0;
    },
    2392: function(a, t, e) {
        "use strict";
        e.r(t);
        var n = e(2393), o = e.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(a) {
            e.d(t, a, function() {
                return n[a];
            });
        }(s);
        t.default = o.a;
    },
    2393: function(a, t, e) {
        "use strict";
        (function(a) {
            var n = e(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = n(e(11));
            function s(a, t) {
                var e = Object.keys(a);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(a);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(a, t).enumerable;
                    })), e.push.apply(e, n);
                }
                return e;
            }
            function i(a) {
                for (var t = 1; t < arguments.length; t++) {
                    var e = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(e), !0).forEach(function(t) {
                        (0, o.default)(a, t, e[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(e)) : s(Object(e)).forEach(function(t) {
                        Object.defineProperty(a, t, Object.getOwnPropertyDescriptor(e, t));
                    });
                }
                return a;
            }
            var c = {
                data: function() {
                    return {
                        aab001: "",
                        customStyle: {
                            color: "#999999"
                        },
                        customStyle2: {
                            color: "#d9d9d9"
                        },
                        feedbackTextarea: {
                            background: "#F0F4F9",
                            borderRadius: "12rpx",
                            padding: "25rpx 30rpx"
                        },
                        showObj: {
                            aab019: !1,
                            aab020: !1,
                            aab056: !1
                        },
                        companyInfo: {
                            aab004: "",
                            aab998: "",
                            aab022: "",
                            aab022_dsc: "",
                            aab301: "",
                            aab301_desc: "",
                            aae006: "",
                            aab019: "",
                            aab019_dsc: "",
                            aae004: "",
                            aae005: "",
                            aae159: "",
                            aab020: "",
                            aab020_dsc: "",
                            aab092: "",
                            aab093: "",
                            aab056: "",
                            aab056_dsc: "",
                            aae392: "",
                            aab060: "",
                            aab061: "",
                            aae707s: []
                        },
                        isSaveSuccess: !1,
                        broadcastImg: [],
                        border: !1,
                        linkArr: [ {
                            acb224: "",
                            acb225: ""
                        } ],
                        placeArr: [ {
                            acb261: ""
                        } ],
                        headImg: "",
                        fileid: ""
                    };
                },
                created: function() {
                    var t = this, e = a.getStorageSync("userInfo");
                    this.aab001 = e.aab001, this.queryCompany(), a.$off("uAvatarCropper"), a.$on("uAvatarCropper", function(e) {
                        t.headImg = e, a.uploadFile({
                            url: t.$uploadHost,
                            filePath: e,
                            name: "file",
                            success: function(a) {
                                var e = JSON.parse(a.data);
                                if (e && e.resultData && e.resultData.list) {
                                    var n = e.resultData.list;
                                    n.length > 0 && (t.fileid = n[0].exteriorFileId);
                                }
                                var o = {
                                    aae707s: t.companyInfo.aae707s.join(",")
                                };
                                o.aab001 = t.aab001, o.method = "jy002_base106", o.portrait = t.$downLoadImgSrc + "?fileId=" + t.fileid, 
                                o.aae707 = t.fileid, t.saveCompanyInfo(o, !0);
                            },
                            fail: function(a) {},
                            complete: function(a) {}
                        });
                    });
                },
                beforeMount: function() {
                    var a = this, t = this;
                    this.$eventBus.$on("sendCompanyHy", function(e) {
                        t.companyInfo.aab022 = e.aab022, t.companyInfo.aab022_dsc = e.aab022_dsc, a.$forceUpdate();
                    });
                },
                methods: {
                    deleteImg: function(a, t) {
                        this.broadcastImg.splice(t, 1), this.companyInfo.aae707s.splice(t, 1);
                    },
                    previewAllImage: function(t, e) {
                        a.previewImage({
                            urls: e,
                            current: t
                        });
                    },
                    uploadBroadcast: function() {
                        var t = this;
                        a.chooseImage({
                            count: 6,
                            sizeType: [ "original", "compressed" ],
                            sourceType: [ "album" ],
                            success: function(e) {
                                var n = e.tempFilePaths[0];
                                a.uploadFile({
                                    url: t.$uploadHost,
                                    filePath: n,
                                    name: "file",
                                    success: function(a) {
                                        var e = JSON.parse(a.data);
                                        if (e && e.resultData && e.resultData.list) {
                                            var n = e.resultData.list;
                                            n.length > 0 && (t.companyInfo.aae707s.push(n[0].exteriorFileId), t.broadcastImg.push(t.$downLoadImgSrc + n[0].exteriorFileId), 
                                            t.$forceUpdate());
                                        }
                                    },
                                    fail: function(a) {},
                                    complete: function(a) {}
                                });
                            }
                        });
                    },
                    toSearch: function() {
                        a.navigateTo({
                            url: "./search"
                        });
                    },
                    saveCompanyInfo: function(t, e) {
                        var n = this;
                        a.showLoading({
                            title: e ? "上传中" : "保存中",
                            mask: !0
                        }), this.$appRequest.post({
                            data: i(i({}, t), {}, {
                                isJq: !0
                            })
                        }).then(function(t) {
                            a.hideLoading(), t.serviceSuccess ? (e ? n.$utils.showToast("头像上传成功") : (n.$utils.showToast("信息保存成功"), 
                            n.isSaveSuccess = !0), n.queryCompany()) : e ? n.$utils.showToast("上传失败") : (n.$utils.showToast("信息保存失败"), 
                            n.isSaveSuccess = !1);
                        }).catch(function(t) {
                            a.hideLoading(), n.$utils.showToast("调用服务器异常"), n.isSaveSuccess = !1;
                        });
                    },
                    chooseAvatar: function() {
                        this.$utils.navigateTo("/uview-ui/components/u-avatar-cropper/u-avatar-cropper?destWidth=300&rectWidth=200&fileType='jpg'");
                    },
                    queryCompany: function() {
                        var a = this, t = {
                            method: "jy002_base104"
                        };
                        t.aab001 = this.aab001, this.$appRequest.post({
                            data: i(i({}, t), {}, {
                                isJq: !0
                            })
                        }).then(function(t) {
                            if (t.serviceSuccess) {
                                var e = t.data.data, n = t.data.ab01ContactList;
                                n.length > 0 && (a.linkArr = n);
                                var o = t.data.ab01PlaceList;
                                o.length > 0 && (a.placeArr = o), a.init(e);
                            }
                        }).catch(function(a) {});
                    },
                    aab092Change: function(a) {
                        this.companyInfo.aab092 = a.detail.html;
                    },
                    init: function(t) {
                        var e = this;
                        t.aab092 && a.createSelectorQuery().select("#editor").context(function(a) {
                            e.editorCtx = a.context;
                            var n = {
                                html: e.$utils.htmlDecode(t.aab092)
                            };
                            e.editorCtx.setContents(n);
                        }).exec(), t.aae707 ? (this.fileid = t.aae707, this.headImg = this.$downLoadImgSrc + this.fileid) : this.headImg = this.$baseImgSrc + "/static/images/unemployed.png", 
                        t.acb501 && !t.aae005 && (t.aae005 = t.acb501), this.companyInfo = i({}, t), this.companyInfo.aae707s = this.companyInfo.aae707s ? this.companyInfo.aae707s.split(",") : [], 
                        this.broadcastImg = [], this.companyInfo.aae707s.forEach(function(a) {
                            e.broadcastImg.push(e.$downLoadImgSrc + a);
                        }), t.aab020 && (this.companyInfo.aab020_dsc = this.$utils.getLableByValue("AAB020", t.aab020)), 
                        this.aab056 && (this.companyInfo.aab019_dsc = this.$utils.getLableByValue("AAB056", t.aab056)), 
                        this.companyInfo.aab020 && (this.companyInfo.aab020_dsc = this.$utils.queryCodeDesc("aab020", this.aab020));
                    },
                    confirmAab019: function(a) {
                        this.companyInfo.aab019 = a[0].value, this.companyInfo.aab019_dsc = a[0].label;
                    },
                    confirmAab020: function(a) {
                        this.companyInfo.aab020 = a[0].value, this.companyInfo.aab020_dsc = a[0].label;
                    },
                    confirmAab056: function(a) {
                        this.companyInfo.aab056 = a[0].value, this.companyInfo.aab056_dsc = a[0].label;
                    },
                    addressBackAab301: function(a) {
                        this.companyInfo.aab301 = a.areaid, this.companyInfo.aab301_desc = a.namepath;
                    },
                    isMobilePhone: function(a) {
                        return !!/^[1][3,4,5,7,8][0-9]{9}$/.test(a) || (this.$utils.showToast("联系人手机格式错误"), 
                        !1);
                    },
                    ifEmail: function(a) {
                        var t = /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(a);
                        return !!t || (this.$utils.showToast("邮箱格式错误"), t);
                    },
                    ifUrl: function(a) {
                        var t = /^(https?:\/\/)([0-9a-z.]+)(:[0-9]+)?([/0-9a-z.]+)?(\?[0-9a-z&=]+)?(#[0-9-a-z]+)?/i.test(a);
                        return !!t || (this.$utils.showToast("单位网址格式错误"), t);
                    },
                    beforeCheck: function() {
                        return this.companyInfo.aab022_dsc ? this.companyInfo.aab301_desc ? this.companyInfo.aae004 ? this.companyInfo.aae005 ? !(!this.isMobilePhone(this.companyInfo.aae005) || (this.companyInfo.aae006 ? this.companyInfo.aae159 && !this.ifEmail(this.companyInfo.aae159) || this.companyInfo.aae392 && !this.ifUrl(this.companyInfo.aae392) || null != this.companyInfo.aab092 && this.companyInfo.aab092.length > 500 && (this.$utils.showToast("单位简介字数不能超过500！"), 
                        1) : (this.$utils.showToast("请输入单位地址"), 1))) : (this.$utils.showToast("请输入联系人手机号"), 
                        !1) : (this.$utils.showToast("请输入联系人"), !1) : (this.$utils.showToast("请选择行政区划"), 
                        !1) : (this.$utils.showToast("请选择所属行业"), !1);
                    },
                    saveCheck: function() {
                        if (this.beforeCheck()) {
                            var a = i({
                                method: "jy002_base106",
                                yae100: "10"
                            }, this.companyInfo);
                            a.aae707s = a.aae707s.join(",");
                            for (var t = [], e = 0; e < this.placeArr.length; ++e) this.placeArr[e].acb261 && t.push(this.placeArr[e]);
                            delete a.ce23List, a.ab01Placelist = JSON.stringify(t), this.saveCompanyInfo(a);
                        }
                    }
                }
            };
            t.default = c;
        }).call(this, e(2).default);
    },
    2394: function(a, t, e) {
        "use strict";
        e.r(t);
        var n = e(2395), o = e.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(a) {
            e.d(t, a, function() {
                return n[a];
            });
        }(s);
        t.default = o.a;
    },
    2395: function(a, t, e) {}
}, [ [ 2388, "common/runtime", "common/vendor" ] ] ]);