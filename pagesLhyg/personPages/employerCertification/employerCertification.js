(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/personPages/employerCertification/employerCertification" ], {
    2412: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var n = t(4);
            t(26), n(t(25));
            var i = n(t(2413));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(i.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2413: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2414), i = t(2416);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return i[e];
            });
        }(o);
        t(2418);
        var s = t(33), r = Object(s.default)(i.default, n.render, n.staticRenderFns, !1, null, "49f27ae0", null, !1, n.components, void 0);
        r.options.__file = "pagesLhyg/personPages/employerCertification/employerCertification.vue", 
        a.default = r.exports;
    },
    2414: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2415);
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
    2415: function(e, a, t) {
        "use strict";
        var n;
        t.r(a), t.d(a, "render", function() {
            return i;
        }), t.d(a, "staticRenderFns", function() {
            return s;
        }), t.d(a, "recyclableRender", function() {
            return o;
        }), t.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uForm: function() {
                    return t.e("uview-ui/components/u-form/u-form").then(t.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-form-item/u-form-item") ]).then(t.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                miniAddress: function() {
                    return t.e("components/mini-address/mini-address").then(t.bind(null, 3730));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
                },
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(a) {
                a.stopPropagation(), e.checkboxValue2 = !e.checkboxValue2;
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2416: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2417), i = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = i.a;
    },
    2417: function(e, a, t) {
        "use strict";
        (function(e) {
            var n = t(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var i = n(t(11));
            function o(e, a) {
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
                    a % 2 ? o(Object(t), !0).forEach(function(a) {
                        (0, i.default)(e, a, t[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a));
                    });
                }
                return e;
            }
            var r = {
                data: function() {
                    var e = this;
                    return {
                        baseInfo: {},
                        headSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/laborer_female.png",
                        acb217: "",
                        uploadsrc: this.$baseImgSrc + "/lhygStatic/images/ic_upload.png",
                        actionUrl: this.$uploadHost,
                        fileValueList: [],
                        form: {},
                        rules: {
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名"
                            } ],
                            aac002: [ {
                                required: !0,
                                message: "请输入身份证号",
                                trigger: [ "blur", "change" ]
                            }, {
                                trigger: [ "blur", "change" ],
                                message: "请输入正确身份证号",
                                validator: function(a, t, n) {
                                    return e.$check.getIdCardMsg(t).pass;
                                }
                            } ],
                            acb501: [ {
                                required: !0,
                                message: "请输入手机号"
                            } ],
                            aab004: [ {
                                required: !0,
                                message: "请输入单位名称"
                            } ],
                            aae004: [ {
                                required: !0,
                                message: "请输入联系人"
                            } ],
                            aae005: [ {
                                required: !0,
                                message: "清输入联系电话"
                            } ],
                            aab998: [ {
                                required: !0,
                                message: "请输入社会信用代码"
                            } ],
                            aab301_desc: [ {
                                required: !0,
                                message: "请选择注册地行政区划"
                            } ]
                        },
                        checkboxValue1: !1,
                        checkboxValue2: !1
                    };
                },
                onLoad: function(a) {
                    this.baseInfo = e.getStorageSync("userInfo"), this.baseInfo.aab001 ? (this.form.aab001 = this.baseInfo.aab001, 
                    this.form.aab004 = this.baseInfo.aab004, this.form.aae004 = this.baseInfo.aae004, 
                    this.form.aae005 = this.baseInfo.acb501, this.form.aab998 = this.baseInfo.aab998, 
                    this.getFileList(this.baseInfo.aab001)) : (this.form.aac001 = this.baseInfo.aac001, 
                    this.form.aac002 = this.baseInfo.aac002, this.form.aac003 = this.baseInfo.aac003, 
                    this.form.acb501 = this.baseInfo.aae005, this.getFileList(this.baseInfo.aac001));
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    confirmAddress: function(e) {
                        this.form.aab301 = e.areaid, this.form.aab301_desc = e.namepath;
                    },
                    getFileList: function(e) {
                        var a = this, t = {
                            method: "queryAe3mByAda120",
                            ada120: this.baseInfo.aab001 ? "JY217_1" : "JY217_2"
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            1 == t.serviceSuccess ? (a.fileValueList = t.data.list.map(function(e) {
                                return e.aae707 = "", e.fileList = [], e;
                            }), a.getCompanyInfo(e)) : a.$utils.showToast(t.errors[0].msg);
                        });
                    },
                    getCompanyInfo: function(e) {
                        var a = this, t = {
                            method: "jy217_flex226",
                            acc05b: 1,
                            acc05c: this.baseInfo.aab001 ? 2 : 1
                        };
                        this.baseInfo.aab001 ? t.aab001 = e : t.aac001 = e, this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            1 == e.serviceSuccess ? 0 != Object.keys(e.data).length && (a.form = s({}, e.data.cc40Vo), 
                            e.data.fileList.forEach(function(e, t) {
                                a.fileValueList.forEach(function(t, n) {
                                    t.aae515 === e.aae515 && (t.aae707 = e.aae707, t.aae523 = e.aae523, t.aae524 = e.aae524, 
                                    t.aae525 = e.aae525, e.aae707 && t.fileList.push({
                                        url: a.$downLoadImgSrc + e.aae707
                                    }), t.aae520 = e.aae520);
                                });
                            })) : a.$utils.showToast(e.errors[0].msg);
                        }).catch(function(e) {});
                    },
                    imageUploadSuccess: function(e, a, t) {
                        var n = t.resultData.list[0];
                        this.fileValueList.forEach(function(a) {
                            a.aae515 === e && (a.aae707 = n.exteriorFileId, a.aae523 = n.fileType, a.aae524 = a.aae534, 
                            a.aae525 = n.newFileName);
                        });
                    },
                    uploadError: function() {
                        this.$utils.showToast("图片上传失败");
                    },
                    imageRemove: function(e) {
                        this.fileValueList[e].fileList = [], this.fileValueList[e].aae707 = "", this.fileValueList[e].aae525 = "", 
                        this.fileValueList[e].aae523 = "", this.$utils.showToast("图片移除成功");
                    },
                    submit: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(a) {
                            if (a) {
                                if (!e.checkboxValue2) return void e.$utils.showToast("请勾选承诺书或服务协议");
                                e.handleApply();
                            }
                        });
                    },
                    handleApply: function() {
                        var e = this, a = !0, t = this.fileValueList.map(function(e) {
                            var t = {};
                            return t.aae515 = e.aae515, t.aae523 = e.aae523, t.aae524 = e.aae524, t.aae525 = e.aae525, 
                            t.aae520 = e.aae520, t.aae707 = e.aae707, t.aae526 = "/integration/storage/fileForView?fileId=" + t.aae707, 
                            "1" == e.aae536 && "" === e.aae707 && (a = !1), t;
                        });
                        if (a) {
                            var n = {
                                method: "jy217_flex224",
                                acc05b: 1,
                                acc05c: this.baseInfo.aab001 ? 2 : 1,
                                yae100: "10",
                                fileListJson: JSON.stringify(t)
                            };
                            this.baseInfo.aab001 ? n.aab001 = this.baseInfo.aab001 : n.aac001 = this.baseInfo.aac001, 
                            this.$appRequest.post({
                                data: s(s(s({}, n), this.form), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(a) {
                                1 == a.serviceSuccess ? (e.form.acc400 ? e.$utils.showToast("编辑成功，等待审核") : e.$utils.showToast("保存成功，等待审核"), 
                                setTimeout(function() {
                                    e.$utils.navigateBack(1);
                                }, 1e3)) : e.$utils.showToast(a.errors[0].msg);
                            });
                        } else this.$utils.showToast("请上传所有带*的材料");
                    },
                    toPolicyPage: function(a) {
                        1 == a ? e.navigateTo({
                            url: "/pagesLhyg/appletProtocol/commitment"
                        }) : 2 == a && e.navigateTo({
                            url: "/pagesLhyg/appletProtocol/serviceAgreement"
                        });
                    }
                }
            };
            a.default = r;
        }).call(this, t(2).default);
    },
    2418: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(2419), i = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = i.a;
    },
    2419: function(e, a, t) {}
}, [ [ 2412, "common/runtime", "common/vendor" ] ] ]);