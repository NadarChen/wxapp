(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/businessPages/empDiffCrtf/empDiffCrtf" ], {
    812: function(e, a, t) {
        "use strict";
        (function(e, a) {
            var n = t(4);
            t(26), n(t(25));
            var r = n(t(813));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, a(r.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    813: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(814), r = t(816);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return r[e];
            });
        }(o);
        t(818);
        var i = t(33), s = Object(i.default)(r.default, n.render, n.staticRenderFns, !1, null, "53fd700e", null, !1, n.components, void 0);
        s.options.__file = "pages/businessPages/empDiffCrtf/empDiffCrtf.vue", a.default = s.exports;
    },
    814: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(815);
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
    815: function(e, a, t) {
        "use strict";
        var n;
        t.r(a), t.d(a, "render", function() {
            return r;
        }), t.d(a, "staticRenderFns", function() {
            return i;
        }), t.d(a, "recyclableRender", function() {
            return o;
        }), t.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                ytBusinessTop: function() {
                    return t.e("components/yt-business-top/yt-business-top").then(t.bind(null, 3297));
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
                ytSelect: function() {
                    return t.e("components/yt-select/yt-select").then(t.bind(null, 3304));
                },
                ytAddressBusiness: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("components/yt-address-business/yt-address-business") ]).then(t.bind(null, 3311));
                },
                uRadioGroup: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(t.bind(null, 3255));
                },
                uRadio: function() {
                    return t.e("uview-ui/components/u-radio/u-radio").then(t.bind(null, 3262));
                },
                ytDatePicker: function() {
                    return t.e("components/yt-date-picker/yt-date-picker").then(t.bind(null, 3327));
                },
                ytUploadBusiness: function() {
                    return t.e("components/yt-upload-business/yt-upload-business").then(t.bind(null, 3334));
                },
                ytBusinessFinished: function() {
                    return t.e("components/yt-business-finished/yt-business-finished").then(t.bind(null, 3341));
                },
                uButton: function() {
                    return t.e("uview-ui/components/u-button/u-button").then(t.bind(null, 3283));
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
        }, o = !1, i = [];
        r._withStripped = !0;
    },
    816: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(817), r = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = r.a;
    },
    817: function(e, a, t) {
        "use strict";
        (function(e) {
            var n = t(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var r = n(t(11));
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
            function i(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? o(Object(t), !0).forEach(function(a) {
                        (0, r.default)(e, a, t[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a));
                    });
                }
                return e;
            }
            var s = {
                name: "empDiffCrtf",
                data: function() {
                    return {
                        current: 0,
                        labelWidth: 260,
                        disabledSave: !1,
                        paramsUpload: {
                            ada120: "JY122",
                            aae400: "12",
                            aae535: "",
                            aae557: "1",
                            aae558: "",
                            aae521: ""
                        },
                        defaultFile: [],
                        finishParams: {
                            title: "就业困难人员认定"
                        },
                        bcc593List: [ {
                            name: "户口所在地",
                            value: "1"
                        }, {
                            name: "现居住地",
                            value: "2"
                        } ],
                        aaa121: "011",
                        adc310Filter: [ "001", "002", "004", "005", "041", "093", "094" ],
                        form: {
                            aac003: "",
                            yac002: "",
                            aac002: "",
                            aac058: "",
                            aac004: "",
                            aac009: "",
                            aac005: "",
                            aac011: "",
                            aac067: "",
                            aac010: "",
                            aac018: "",
                            aab301: "",
                            aae006: "",
                            aac041: "",
                            aac303: "",
                            bcc593: "",
                            adc310: "",
                            bae096: "",
                            aae642: ""
                        },
                        rules: {
                            aac010: [ {
                                required: !0,
                                message: "请选择户口所在地",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae006: [ {
                                required: !0,
                                message: "请选择常住地行政区划",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac018: [ {
                                required: !0,
                                message: "请输入户口所在地详细地址",
                                trigger: [ "change", "blur" ]
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "请输入常住地详细地址",
                                trigger: [ "change", "blur" ]
                            } ],
                            bcc593: [ {
                                required: !0,
                                message: "请选择申报地",
                                trigger: [ "change", "blur" ]
                            } ],
                            adc310: [ {
                                required: !0,
                                message: "请选择就业困难人员类型",
                                trigger: [ "change", "blur" ]
                            } ],
                            bae096: [ {
                                required: !0,
                                message: "请选择是否退役军人",
                                trigger: [ "change", "blur" ]
                            } ]
                        },
                        detailObj: {},
                        popDetails: !1,
                        dataSource: [],
                        userInfo: {},
                        officeNo: "",
                        yac104Show: !1,
                        disabledNext: !1,
                        ycc137Label: "",
                        showIdInput: !1,
                        showSchool: !1,
                        bae096Input: !1,
                        ycc136: "",
                        syInfo: ""
                    };
                },
                created: function() {
                    this.init();
                },
                methods: {
                    init: function() {
                        var a = this, t = e.getStorageSync("userInfo");
                        this.paramsUpload.aae558 = t.aac001, this.$utils.getPersonInfo(this, t.aac001, function(e) {
                            console.log(a.$utils.momentTime(e.aac006), "============"), Object.assign(a.form, a.resetTime(e)), 
                            Object.assign(a.userInfo, e), a.handleSy();
                        });
                    },
                    handleSy: function() {
                        var e = this, a = {
                            method: "jy122Api_emp01",
                            aac001: this.userInfo.aac001,
                            aae549: "JY122"
                        };
                        this.$appRequest.post({
                            url: "",
                            data: i(i({}, a), {}, {
                                yae100: "10",
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(a) {
                            try {
                                var t, n, r;
                                if ("-1" == a.code) return e.disabledNext = !0, e.disabledSave = !0, void e.$utils.commonTipsModel(a.message ? a.message : "服务请求异常！");
                                e.syInfo = a.cc02List, null !== (t = a.cc13) && void 0 !== t && t.baz006 && (e.paramsUpload.aae521 = a.cc13.baz006, 
                                e.paramsUpload.aae535 = parseInt(null === (r = a.cc13) || void 0 === r ? void 0 : r.adc310, 10)), 
                                null !== (n = a.cc13) && void 0 !== n && n.adc310 && e.adc310Change({
                                    value: a.cc13.adc310
                                }), e.$nextTick(function() {
                                    Object.assign(e.form, e.resetTime(a.cc13));
                                }), e.disabledNext = !1, e.disabledSave = !1;
                            } catch (a) {
                                e.$utils.commonTipsModel("服务请求异常！");
                            }
                        });
                    },
                    resetTime: function(e) {
                        var a = i({}, e);
                        return a.aac006 && (a.aac006 = this.$utils.momentTime(a.aac006)), a;
                    },
                    addressBackaac010: function(e) {
                        this.form.aab301 = e.areaid, this.form.aac010 = e.namepath.split("/").join("");
                    },
                    addressBackaae006: function(e) {
                        this.form.aac303 = e.areaid, this.form.aae006 = e.namepath.split("/").join("");
                    },
                    yac104Change: function(e) {},
                    adc310Change: function(e) {
                        var a = this, t = e.value, n = this.syInfo[0].ajc090.split("-").join("").substr(0, 6), r = {
                            "091": 6,
                            "092": 3,
                            "005": 12
                        };
                        if (r[e.value]) {
                            var o = this.$utils.dateFormat().split("-").join("").substr(0, 6);
                            if (!(12 * (o.substr(0, 4) - n.substr(0, 4)) + (o.substr(4, 6) - n.substr(4, 6)) > r[e.value])) {
                                return this.$utils.showToast("连续失业时间未超过".concat({
                                    "091": "6个月",
                                    "092": "3个月",
                                    "005": "一年"
                                }[e.value], "！")), void this.$nextTick(function() {
                                    a.form.adc310 = "";
                                });
                            }
                        }
                        if ("001" === t) {
                            var i = this.$utils.getAge(this.form.aac006);
                            if ("1" === this.form.aac004 && i < 50) return this.$utils.showModal("提示", "您的年龄未超过50岁！无法选择此类型!"), 
                            void this.$nextTick(function() {
                                a.form.adc310 = "";
                            });
                            if ("2" === this.form.aac004 && i < 40) return this.$utils.showModal("提示", "您的年龄未超过40岁！无法选择此类型!"), 
                            void this.$nextTick(function() {
                                a.form.adc310 = "";
                            });
                        }
                        this.paramsUpload.aae535 = parseInt(e.value, 10), this.bae096Input = "002" == t;
                    },
                    handleOpera: function(e) {
                        var a = this;
                        "pre" == e ? this.current-- : "next" == e && 0 == this.current && this.$refs.uForm.validate(function(e) {
                            if (e) {
                                if (console.log(a.form, "===表单=="), 1 == a.form.bcc593 && "53" !== a.form.aab301.substr(0, 2)) return void a.$utils.commonTipsModel("申报地为户口所在地，户口所在地只能选择云南省！！！");
                                if (2 == a.form.bcc593 && "53" !== a.form.aac303.substr(0, 2)) return void a.$utils.commonTipsModel("申报地为常住地，常住地只能选择云南省！！！");
                                if (1 == a.form.bcc593 && "000" === a.form.aab301.substr(a.form.aab301.length - 3, 3)) return a.$utils.commonTipsModel("户口所在地需要选择到社区级！"), 
                                a.form.aac010 = "", void (a.form.aab301 = "");
                                if (1 == a.form.bcc593 && "53" == a.form.aac303.substr(0, 2) && "000" === a.form.aac303.substr(a.form.aac303.length - 3, 3)) return a.$utils.commonTipsModel("常住地需要选择到社区级！"), 
                                a.form.aae006 = "", void (a.form.aac303 = "");
                                if (1 == a.form.bcc593 && "53" !== a.form.aac303.substr(0, 2) && "00" === a.form.aac303.substr(4, 2)) {
                                    if (![ "110100000000", "110200000000", "120100000000", "120200000000", "310100000000", "310200000000", "500100000000", "500200000000", "500300000000" ].includes(a.form.aac303)) return a.$utils.commonTipsModel("常住地地需要选择到区县级！"), 
                                    a.form.aae006 = "", void (a.form.aac303 = "");
                                }
                                if (2 == a.form.bcc593 && "000" === a.form.aac303.substr(a.form.aac303.length - 3, 3)) return a.$utils.commonTipsModel("常住地所在地需要选择到社区级！"), 
                                a.form.aae006 = "", void (a.form.aac303 = "");
                                if (2 == a.form.bcc593 && "53" == a.form.aab301.substr(0, 2) && "000" === a.form.aab301.substr(a.form.aab301.length - 3, 3)) return a.$utils.commonTipsModel("户口所在地需要选择到社区级！"), 
                                a.form.aac010 = "", void (a.form.aab301 = "");
                                if (2 == a.form.bcc593 && "53" !== a.form.aab301.substr(0, 2) && "00" === a.form.aab301.substr(4, 2)) {
                                    if (![ "110100000000", "110200000000", "120100000000", "120200000000", "310100000000", "310200000000", "500100000000", "500200000000", "500300000000" ].includes(a.form.aab301)) return a.$utils.commonTipsModel("户口所在地需要选择到区县级！"), 
                                    a.form.aac010 = "", void (a.form.aab301 = "");
                                }
                                1 == a.form.bcc593 && (a.form.bae217 = a.form.aab301, a.form.bae218 = a.form.aac018), 
                                2 == a.form.bcc593 && (a.form.bae217 = a.form.aac303, a.form.bae218 = a.form.aac041), 
                                a.current++;
                            }
                        });
                    },
                    handleSubmit: function(e) {
                        var a, t, n, r = this;
                        if ("1" !== e || null !== (a = this.$refs.ytUploadBusiness) && void 0 !== a && a.checkMaterial()) {
                            var o = !!this.paramsUpload.aae521, s = null !== (t = null === (n = this.$refs.ytUploadBusiness) || void 0 === n ? void 0 : n.getFileList(o ? "0" : "1")) && void 0 !== t ? t : [];
                            console.log("准备提交的文件列表:", s);
                            var c = i(i({}, this.form), {}, {
                                fileList: s
                            }), u = {
                                method: "jy122Api_emp03",
                                bae065: JSON.stringify(c),
                                aae557: "1",
                                aae558: this.form.aac001,
                                aae559: this.form.aac003,
                                aae903: this.form.aac002,
                                aae642: c.aae642 + "",
                                aab301: c.bae217 + "",
                                aae535: this.paramsUpload.aae535 + "",
                                fileList: JSON.stringify(s)
                            };
                            u.baz005 = "1" == e ? "1" : "0", this.$appRequest.post({
                                url: "",
                                data: i(i({}, u), {}, {
                                    yae100: "10",
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(a) {
                                try {
                                    var t;
                                    if ("-1" == (null == a || null === (t = a.resultData) || void 0 === t ? void 0 : t.code)) return void r.$utils.commonTipsModel(a.resultData.message ? a.resultData.message : "服务请求异常！");
                                    var n = a.resultData;
                                    r.form.aae642 = n.result, "0" == e ? r.$utils.showToast("暂存成功") : (r.disabledSave = !0, 
                                    r.current++, r.$utils.showToast("提交成功"));
                                } catch (e) {
                                    r.$utils.commonTipsModel("服务请求异常！");
                                }
                            });
                        }
                    }
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                }
            };
            a.default = s;
        }).call(this, t(2).default);
    },
    818: function(e, a, t) {
        "use strict";
        t.r(a);
        var n = t(819), r = t.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(a, e, function() {
                return n[e];
            });
        }(o);
        a.default = r.a;
    },
    819: function(e, a, t) {}
}, [ [ 812, "common/runtime", "common/vendor" ] ] ]);