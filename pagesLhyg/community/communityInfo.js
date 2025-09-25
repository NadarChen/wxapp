(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/communityInfo" ], {
    2692: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var r = o(n(2693));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(r.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2693: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2694), r = n(2696);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(a);
        n(2698);
        var i = n(33), s = Object(i.default)(r.default, o.render, o.staticRenderFns, !1, null, null, null, !1, o.components, void 0);
        s.options.__file = "pagesLhyg/community/communityInfo.vue", t.default = s.exports;
    },
    2694: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2695);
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
    2695: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return r;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return a;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                backIndex: function() {
                    return n.e("components/backIndex/backIndex").then(n.bind(null, 3397));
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
                ytAddressDetail: function() {
                    return n.e("components/yt-address-detail/yt-address-detail").then(n.bind(null, 3711));
                },
                uUpload: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-upload/u-upload") ]).then(n.bind(null, 3765));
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
        var r = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, i = [];
        r._withStripped = !0;
    },
    2696: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2697), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    2697: function(e, t, n) {
        "use strict";
        (function(e, o) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = r(n(11));
            function i(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(n), !0).forEach(function(t) {
                        (0, a.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        uploadUrl: this.$uploadUrl,
                        previewUrl: this.$previewUrl,
                        userInfo: {},
                        bcb2n0: "",
                        labelWidth: 260,
                        form: {
                            bcb01a: "",
                            bcb01b: "",
                            peopleNum: "",
                            aae013: "",
                            aab301: "",
                            aac041: "",
                            adz228: "",
                            adz227: ""
                        },
                        rules: {
                            bcb01a: [ {
                                required: !0,
                                message: "请输入社区名称",
                                trigger: "blur,change"
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "请输入社区详细地址",
                                trigger: "blur,change"
                            } ],
                            bcb01b: [ {
                                required: !0,
                                message: "请输入正确的可容纳务工人数",
                                type: "number",
                                trigger: "blur,change"
                            } ]
                        },
                        headers: {
                            channelCode: e.getStorageSync("channelCode"),
                            "terminal-jtoken": e.getStorageSync("xas-token")
                        },
                        limitType: [ "png", "jpg", "webp", "gif" ],
                        maxCount: 9,
                        maxSize: 2097152,
                        fileList: [],
                        broadcastImg: []
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.getData();
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    onUpload: function(e, t) {
                        var n = this, o = e[e.length - 1], r = {
                            method: "jy221_flex110",
                            bcb2n0: this.bcb2n0,
                            aae707: o.response.resultData.data.fileId,
                            fileid: o.response.resultData.data.fileId,
                            aae525: this.getFileInfo(o.url).fileName,
                            aae523: this.getFileInfo(o.url).extName
                        };
                        this.$appRequest.post({
                            data: s({}, r),
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? n.$utils.showToast(e.message) : (n.fileList.push(o), n.$utils.showToast("上传成功"));
                        });
                    },
                    getFileInfo: function(e, t) {
                        var n = e.substring(e.lastIndexOf("/") + 1), o = n.substring(n.lastIndexOf(".") + 1);
                        return {
                            fileName: n,
                            extName: o
                        };
                    },
                    handleRemove: function(e) {
                        var t = this, n = {
                            method: "jy221_flex111",
                            bcb2nf0: this.fileList[e].bcb2nf0
                        };
                        this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            -1 == n.code ? t.$utils.showToast(n.message) : (t.fileList.splice(e, 1), t.$utils.showToast("删除成功"));
                        });
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "jy221_flex101",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: s({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t && "{}" != JSON.stringify(t)) {
                                var n = t.pageBean.list[0];
                                e.bcb2n0 = n.bcb2n0, e.form = s({}, n), e.jy221_flex109(n.bcb2n0);
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    jy221_flex109: function(e) {
                        var t = this, n = {
                            method: "jy221_flex109",
                            bcb2n0: e
                        };
                        this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            e && "{}" != JSON.stringify(e) ? (t.fileList = [], t.$nextTick(function() {
                                e.result && e.result.forEach(function(e) {
                                    t.fileList.push(s(s({}, e), {}, {
                                        url: t.previewUrl + e.fileid
                                    }));
                                });
                            })) : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    fngetMylocation: function() {
                        var e = this;
                        o.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                o.request({
                                    url: "https://apis.map.qq.com/ws/geocoder/v1/?location=" + t.latitude + "," + t.longitude + "&key=" + e.$QQMapKey,
                                    success: function(t) {
                                        e.form.aac041 = t.data.result.address;
                                        var n = t.data.result.ad_info;
                                        e.$forceUpdate(), e.form.aac041 = n.adcode + "000000", e.form.adz227 = n.location.lng, 
                                        e.form.adz228 = n.location.lat;
                                    }
                                });
                            }
                        });
                    },
                    addressChange: function(e) {
                        this.form.aab301 = e.areaid, this.form.aac041 = e.address, this.form.adz228 = e.latitude, 
                        this.form.adz227 = e.longitude;
                    },
                    saveEvent: function() {
                        var t = this;
                        this.$refs.uForm.validate(function(n) {
                            if (n) {
                                var o = s({
                                    method: "jy221_flex103",
                                    bcb2n0: t.bcb2n0
                                }, t.form);
                                t.$appRequest.post({
                                    data: s({}, o),
                                    loadStyle: !0
                                }).then(function(n) {
                                    -1 == n.code ? t.$utils.showToast(n.message) : (t.$utils.showToast("保存成功"), t.userInfo.bcb01a = t.form.bcb01a, 
                                    e.setStorageSync("userInfo", t.userInfo), e.navigateBack());
                                });
                            }
                        });
                    }
                }
            };
            t.default = u;
        }).call(this, n(2).default, n(1).default);
    },
    2698: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2699), r = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = r.a;
    },
    2699: function(e, t, n) {}
}, [ [ 2692, "common/runtime", "common/vendor" ] ] ]);