require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/unitInfo" ], {
    1812: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(1813));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1813: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1814), o = n(1816);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(1818);
        var r = n(33), s = Object(r.default)(o.default, a.render, a.staticRenderFns, !1, null, null, null, !1, a.components, void 0);
        s.options.__file = "pages/unitPages/unitCenter/unitInfo.vue", t.default = s.exports;
    },
    1814: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1815);
        n.d(t, "render", function() {
            return a.render;
        }), n.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(t, "components", function() {
            return a.components;
        });
    },
    1815: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uForm: function() {
                    return n.e("uview-ui/components/u-form/u-form").then(n.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-form-item/u-form-item") ]).then(n.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                ytAddressBusiness: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("components/yt-address-business/yt-address-business") ]).then(n.bind(null, 3311));
                },
                ytSelect: function() {
                    return n.e("components/yt-select/yt-select").then(n.bind(null, 3304));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, r = [];
        o._withStripped = !0;
    },
    1816: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1817), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    1817: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        labelWidth: 240,
                        aab001: "",
                        isSaveSuccess: !1,
                        editorCtx: null,
                        headImg: "",
                        fileid: "",
                        companyInfo: {
                            aab004: "",
                            aab998: "",
                            aab022: "",
                            aab022_dsc: "",
                            aab306: "",
                            aab307: "",
                            aae006: "",
                            aab019: "",
                            aae004: "",
                            aae005: "",
                            aae159: "",
                            aab020: "",
                            aab092: "",
                            aab056: "",
                            aae392: "",
                            aab060: "",
                            aab602: ""
                        },
                        rules: {}
                    };
                },
                created: function() {
                    var t = e.getStorageSync("userInfo");
                    this.aab001 = t.aab001, this.queryCompany(), this.handleWatchUa();
                },
                methods: {
                    queryCompany: function() {
                        var e = this, t = {
                            method: "jy201_hrm500_4",
                            aab001: this.aab001
                        };
                        this.$appRequest.post({
                            data: r(r({}, t), {}, {
                                isJq: !0
                            })
                        }).then(function(t) {
                            try {
                                var n = t.ab01HrmVO, a = t.ab01HrmVO.ab01ContactList;
                                a.length > 0 && (e.linkArr = a);
                                var o = t.ab01HrmVO.ab01PlaceList;
                                (null == o ? void 0 : o.length) > 0 && (e.placeArr = o), e.init(n);
                            } catch (e) {}
                        }).catch(function(e) {});
                    },
                    init: function(t) {
                        var n = this;
                        t.aab092 && e.createSelectorQuery().select("#editor").context(function(e) {
                            n.editorCtx = e.context;
                            var a = {
                                html: n.$utils.htmlDecode(t.aab092)
                            };
                            n.editorCtx.setContents(a);
                        }).exec(), t.aae707 ? (this.fileid = t.aae707, this.headImg = this.$previewUrl + this.fileid) : this.headImg = this.$baseImgSrc + "/static/images/unemployed.png", 
                        t.acb501 && !t.aae005 && (t.aae005 = t.acb501), this.companyInfo = r({}, t), this.companyInfo.aab022_dsc = this.$utils.getLableByValue("AAB022", t.aab022);
                    },
                    ifEmail: function(e) {
                        var t = /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(e);
                        return !!t || (this.$utils.showToast("邮箱格式错误"), t);
                    },
                    ifUrl: function(e) {
                        var t = /^(https?:\/\/)([0-9a-z.]+)(:[0-9]+)?([/0-9a-z.]+)?(\?[0-9a-z&=]+)?(#[0-9-a-z]+)?/i.test(e);
                        return !!t || (this.$utils.showToast("单位网址格式错误"), t);
                    },
                    handleWatchUa: function() {
                        var t = this;
                        e.$off("uAvatarCropper"), e.$on("uAvatarCropper", function(n) {
                            t.headImg = n, e.showLoading({
                                title: "上传中..."
                            }), e.uploadFile({
                                url: t.$uploadUrl,
                                filePath: n,
                                name: "file",
                                success: function(e) {
                                    if ("200" == e.statusCode) {
                                        var n = JSON.parse(e.data);
                                        if (n.serviceSuccess) {
                                            var a = n.resultData.data;
                                            t.fileid = a.fileId, console.log(t.fileid), t.saveImage();
                                        } else t.$utils.showToast(e.errMsg);
                                    } else t.$utils.showToast(e.errMsg);
                                },
                                fail: function(e) {},
                                complete: function(t) {
                                    e.hideLoading();
                                }
                            });
                        });
                    },
                    chooseAvatar: function() {
                        this.$utils.navigateTo("/uview-ui/components/u-avatar-cropper/u-avatar-cropper?destWidth=300&rectWidth=200&fileType='jpg'");
                    },
                    toSearch: function() {
                        e.navigateTo({
                            url: "./search"
                        });
                    },
                    addressBackAab306: function(e) {
                        this.companyInfo.aab306 = e.areaid, this.companyInfo.aab307 = e.namepath;
                    },
                    aab092Change: function(e) {
                        this.companyInfo.aab092 = e.detail.html;
                    },
                    aab602Change: function(e) {
                        this.companyInfo.aab602 = e.detail.html;
                    },
                    saveImage: function() {
                        this.saveCheck(!0);
                    },
                    saveCheck: function(e) {
                        var t = this, n = r({}, this.companyInfo);
                        if (e) n = {
                            aab001: this.companyInfo.aab001,
                            aae707: this.fileid
                        }; else {
                            if (this.companyInfo.aae159 && !this.ifEmail(this.companyInfo.aae159)) return !1;
                            if (this.companyInfo.aae392 && !this.ifUrl(this.companyInfo.aae392)) return !1;
                            if (null != this.companyInfo.aab092 && this.companyInfo.aab092.length > 500) return this.$utils.showToast("单位简介字数不能超过500！"), 
                            !1;
                            n.ab01ContactList && delete n.ab01ContactList, n.ab01PlaceList && delete n.ab01PlaceList;
                        }
                        this.$appRequest.post({
                            data: r(r({}, n), {}, {
                                method: "jy201_hrm512",
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(n) {
                            try {
                                if (1 == n.resultMap.code) return t.$utils.showToast("保存成功！"), void (e || (t.isSaveSuccess = !0));
                                t.$utils.showToast(n.message ? n.message : "保存失败，请联系管理员！");
                            } catch (e) {
                                t.$utils.showToast(n.message ? n.message : "保存失败，请联系管理员！");
                            }
                        });
                    }
                },
                beforeMount: function() {
                    var e = this, t = this;
                    this.$eventBus.$on("sendCompanyHy", function(n) {
                        t.companyInfo.aab022 = n.aab022, t.companyInfo.aab022_dsc = n.aab022_dsc, e.$forceUpdate();
                    });
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    1818: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1819), o = n.n(a);
        for (var i in a) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(i);
        t.default = o.a;
    },
    1819: function(e, t, n) {}
}, [ [ 1812, "common/runtime", "common/vendor" ] ] ]);