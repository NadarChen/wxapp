require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/personInfo/personInfo" ], {
    1595: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var r = a(4);
            a(26), r(a(25));
            var n = r(a(1596));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(n.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1596: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(1597), n = a(1599);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        a(1601);
        var i = a(33), s = Object(i.default)(n.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        s.options.__file = "pages/personPages/personInfo/personInfo.vue", t.default = s.exports;
    },
    1597: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(1598);
        a.d(t, "render", function() {
            return r.render;
        }), a.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), a.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), a.d(t, "components", function() {
            return r.components;
        });
    },
    1598: function(e, t, a) {
        "use strict";
        var r;
        a.r(t), a.d(t, "render", function() {
            return n;
        }), a.d(t, "staticRenderFns", function() {
            return i;
        }), a.d(t, "recyclableRender", function() {
            return o;
        }), a.d(t, "components", function() {
            return r;
        });
        try {
            r = {
                backIndex: function() {
                    return a.e("components/backIndex/backIndex").then(a.bind(null, 3397));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uForm: function() {
                    return a.e("uview-ui/components/u-form/u-form").then(a.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-form-item/u-form-item") ]).then(a.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-input/u-input") ]).then(a.bind(null, 3210));
                },
                ytSelect: function() {
                    return a.e("components/yt-select/yt-select").then(a.bind(null, 3304));
                },
                ytDatePicker: function() {
                    return a.e("components/yt-date-picker/yt-date-picker").then(a.bind(null, 3327));
                },
                ytAddressBusiness: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("components/yt-address-business/yt-address-business") ]).then(a.bind(null, 3311));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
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
        }, o = !1, i = [];
        n._withStripped = !0;
    },
    1599: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(1600), n = a.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = n.a;
    },
    1600: function(e, t, a) {
        "use strict";
        (function(e, r) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = n(a(11));
            function i(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, r);
                }
                return a;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(a), !0).forEach(function(t) {
                        (0, o.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : i(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var c = {
                onLoad: function(e) {},
                data: function() {
                    return {
                        labelWidth: 240,
                        headImg: "",
                        fileid: "",
                        aac058Filter: [ "01", "07" ],
                        disabledSave: !1,
                        form: {
                            aac002: "",
                            aac003: "",
                            aac004: "",
                            aac058: "",
                            aac005: "",
                            aac006: "",
                            aac067: "",
                            aac024: "",
                            aac017: "",
                            aac180: "",
                            aac011: "",
                            aac009: "",
                            aae159: "",
                            aab301: "",
                            aac010: "",
                            aac018: "",
                            aac303: "",
                            aae006: "",
                            aac041: "",
                            aac163: ""
                        },
                        isExitAac002: !1,
                        disabledId: !1,
                        rules: {
                            aac002: [ {
                                required: !0,
                                message: "请输入身份证号!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac003: [ {
                                required: !0,
                                message: "请输入姓名!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac058: [ {
                                required: !0,
                                message: "请选择证件类型!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac004: [ {
                                required: !0,
                                message: "请选择性别!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac006: [ {
                                required: !0,
                                message: "请选择出生日期!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac067: [ {
                                required: !0,
                                message: "请输入联系电话!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac005: [ {
                                required: !0,
                                message: "请选择民族!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择学历!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac009: [ {
                                required: !0,
                                message: "请选择户口性质!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac010: [ {
                                required: !0,
                                message: "户口所在地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac018: [ {
                                required: !0,
                                message: "户口所在地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae006: [ {
                                required: !0,
                                message: "常住地行政区划!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "常住地址!",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac163: [ {
                                required: !0,
                                message: "请选择国籍!",
                                trigger: [ "change", "blur" ]
                            } ]
                        }
                    };
                },
                created: function() {
                    var t = this;
                    this.getPersonInfo(), e.$on("uAvatarCropper", function(a) {
                        t.headImg = a, e.uploadFile({
                            url: t.$uploadUrl,
                            filePath: a,
                            name: "file",
                            success: function(e) {
                                if ("200" == e.statusCode) {
                                    var a = JSON.parse(e.data);
                                    if (a.serviceSuccess) {
                                        var r = a.resultData.data.fileId;
                                        t.form.aae707 = r, console.log(t.form.aae707), t.$utils.showToast("上传成功！");
                                    } else t.$utils.showToast(e.errMsg);
                                } else t.$utils.showToast(e.errMsg);
                            },
                            fail: function(e) {},
                            complete: function(e) {}
                        });
                    });
                },
                methods: {
                    getPersonInfo: function() {
                        var t = this, a = e.getStorageSync("userInfo");
                        if (a) {
                            var r = {
                                method: "jy202_hrm120_2"
                            };
                            r.aac001 = a.aac001, this.$appRequest.post({
                                data: s(s({}, r), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(e) {
                                try {
                                    var a = e.ac01VO;
                                    Object.assign(t.form, a), a.aae707 ? (t.fileid = a.aae707, t.headImg = t.$previewUrl + a.aae707, 
                                    console.log(t.headImg, "---")) : "2" == a.aac004 ? t.headImg = t.$baseImgSrc + "/static/images/head0.png" : t.headImg = t.$baseImgSrc + "/static/images/head1.png";
                                } catch (a) {
                                    t.$utils.commonTipsModel(JSON.stringify(e));
                                }
                            });
                        }
                    },
                    chooseAvatar: function() {
                        this.$utils.navigateTo("/uview-ui/components/u-avatar-cropper/u-avatar-cropper?destWidth=300&rectWidth=200&fileType='jpg'");
                    },
                    previewImage: function(e) {
                        r.previewImage({
                            urls: [ this.headImg ],
                            current: this.headImg
                        });
                    },
                    addressBackaac010_dsc: function(e) {
                        if (this.form.aab301 = e.areaid, "53" == this.form.aab301.substr(0, 2) && "000" === this.form.aab301.substr(this.form.aab301.length - 3, 3)) return this.form.aab301 = "", 
                        this.form.aac010 = "", void this.$utils.showToast("户口所在地在云南省，需要选择到社区级！！！！");
                        this.form.aac018 = e.namepath;
                    },
                    addressBackaae006_dsc: function(e) {
                        if (this.form.aac303 = e.areaid, "53" == this.form.aac303.substr(0, 2) && "000" === this.form.aac303.substr(this.form.aac303.length - 3, 3)) return this.form.aac303 = "", 
                        this.form.aae006 = "", void this.$utils.showToast("常住地在云南省，需要选择到社区级！！！！");
                        this.form.aac041 = e.namepath;
                    },
                    isMobilePhone: function(e) {
                        return /^1[0|1|2|3|4|5|6|7|8|9][0-9]\d{8}$/.test(e);
                    },
                    ifEmail: function(e) {
                        return /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(e);
                    },
                    checkForm: function() {
                        -1 == this.form.aac003.indexOf("游客模式") ? this.isMobilePhone(this.form.aac067) ? !this.form.aae159 || this.ifEmail(this.form.aae159) || this.$utils.commonTipsModel("电子邮箱格式有误") : this.$utils.commonTipsModel("请完善联系电话信息或格式有误") : this.$utils.commonTipsModel("姓名不能包含游客模式");
                    },
                    saveEvent: function() {
                        var e = this;
                        console.log(this.form, "表单数据"), this.$refs.uForm.validate(function(t) {
                            console.log(t, "=valid=");
                            var a = s(s({}, e.form), {}, {
                                aaz692: 8888,
                                aae011: "小程序经办",
                                aae400: "10",
                                apiCode: "jy202_hrm500",
                                method: "jy202_hrm500",
                                isJq: !0
                            });
                            t && e.$appRequest.post({
                                data: s({}, a),
                                loadStyle: !0
                            }).then(function(t) {
                                try {
                                    if (-1 == t.code) return void e.$utils.commonTipsModel(t.message ? t.message : "网络请求异常！");
                                    e.disabledSave = !0, e.$utils.commonTipsModel("保存成功！");
                                } catch (t) {
                                    e.$utils.commonTipsModel("网络请求异常！");
                                }
                            });
                        });
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            t.default = c;
        }).call(this, a(2).default, a(1).default);
    },
    1601: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(1602), n = a.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = n.a;
    },
    1602: function(e, t, a) {}
}, [ [ 1595, "common/runtime", "common/vendor" ] ] ]);