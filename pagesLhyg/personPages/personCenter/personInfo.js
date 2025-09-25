(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/personPages/personCenter/personInfo" ], {
    2380: function(a, t, e) {
        "use strict";
        (function(a, t) {
            var c = e(4);
            e(26), c(e(25));
            var s = c(e(2381));
            a.__webpack_require_UNI_MP_PLUGIN__ = e, t(s.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    2381: function(a, t, e) {
        "use strict";
        e.r(t);
        var c = e(2382), s = e(2384);
        for (var i in s) [ "default" ].indexOf(i) < 0 && function(a) {
            e.d(t, a, function() {
                return s[a];
            });
        }(i);
        e(2386);
        var n = e(33), o = Object(n.default)(s.default, c.render, c.staticRenderFns, !1, null, null, null, !1, c.components, void 0);
        o.options.__file = "pagesLhyg/personPages/personCenter/personInfo.vue", t.default = o.exports;
    },
    2382: function(a, t, e) {
        "use strict";
        e.r(t);
        var c = e(2383);
        e.d(t, "render", function() {
            return c.render;
        }), e.d(t, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), e.d(t, "recyclableRender", function() {
            return c.recyclableRender;
        }), e.d(t, "components", function() {
            return c.components;
        });
    },
    2383: function(a, t, e) {
        "use strict";
        var c;
        e.r(t), e.d(t, "render", function() {
            return s;
        }), e.d(t, "staticRenderFns", function() {
            return n;
        }), e.d(t, "recyclableRender", function() {
            return i;
        }), e.d(t, "components", function() {
            return c;
        });
        try {
            c = {
                backIndex: function() {
                    return e.e("components/backIndex/backIndex").then(e.bind(null, 3397));
                },
                uImage: function() {
                    return e.e("uview-ui/components/u-image/u-image").then(e.bind(null, 3145));
                },
                uInput: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-input/u-input") ]).then(e.bind(null, 3210));
                },
                uSelect: function() {
                    return e.e("uview-ui/components/u-select/u-select").then(e.bind(null, 3234));
                },
                uPicker: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-picker/u-picker") ]).then(e.bind(null, 3224));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                },
                ytAddress: function() {
                    return e.e("components/yt-address/yt-address").then(e.bind(null, 3467));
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
        var s = function() {
            var a = this, t = (a.$createElement, a._self._c, a.$utils.getCollection("AAC004")), e = new Date().getFullYear(), c = a.$utils.getCollection("AAC005"), s = a.$utils.getCollection("AAC011"), i = a.$utils.getCollection("ACC217"), n = a.$utils.getCollection("AAC009"), o = a.$utils.getCollection("AAC024"), u = a.$utils.getCollection("AAC017");
            a._isMounted || (a.e0 = function(t) {
                a.showObj.aac004 = !1;
            }, a.e1 = function(t) {
                a.showObj.aac006 = !0;
            }, a.e2 = function(t) {
                a.showObj.aac005 = !0;
            }, a.e3 = function(t) {
                a.showObj.aac011 = !0;
            }, a.e4 = function(t) {
                a.showObj.acc217 = !0;
            }, a.e5 = function(t) {
                a.showObj.aac009 = !0;
            }, a.e6 = function(t) {
                a.showObj.aac024 = !0;
            }, a.e7 = function(t) {
                a.showObj.aac017 = !0;
            }), a.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: e,
                    g2: c,
                    g3: s,
                    g4: i,
                    g5: n,
                    g6: o,
                    g7: u
                }
            });
        }, i = !1, n = [];
        s._withStripped = !0;
    },
    2384: function(a, t, e) {
        "use strict";
        e.r(t);
        var c = e(2385), s = e.n(c);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(a) {
            e.d(t, a, function() {
                return c[a];
            });
        }(i);
        t.default = s.a;
    },
    2385: function(a, t, e) {
        "use strict";
        (function(a, c) {
            var s = e(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = s(e(11));
            function n(a, t) {
                var e = Object.keys(a);
                if (Object.getOwnPropertySymbols) {
                    var c = Object.getOwnPropertySymbols(a);
                    t && (c = c.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(a, t).enumerable;
                    })), e.push.apply(e, c);
                }
                return e;
            }
            function o(a) {
                for (var t = 1; t < arguments.length; t++) {
                    var e = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? n(Object(e), !0).forEach(function(t) {
                        (0, i.default)(a, t, e[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(e)) : n(Object(e)).forEach(function(t) {
                        Object.defineProperty(a, t, Object.getOwnPropertyDescriptor(e, t));
                    });
                }
                return a;
            }
            var u = {
                onLoad: function(a) {
                    var t = this.$utils.checkH5Login("10");
                    a && a.params && (this.acc200 = a.params), a && a.isWt && (this.isWt = a.isWt), 
                    t ? this.getPersonInfo() : this.$outerNeed.toLoginPage(this);
                },
                data: function() {
                    return {
                        isWt: !1,
                        customStyle: {
                            color: "#999999"
                        },
                        customStyle2: {
                            color: "#d9d9d9"
                        },
                        showObj: {
                            aac004: !1,
                            aac011: !1,
                            aac005: !1,
                            aac006: !1,
                            acc217: !1,
                            aac009: !1,
                            aac024: !1,
                            aac017: !1
                        },
                        defaultTime: new Date().toLocaleDateString(),
                        dateParams: {
                            year: !0,
                            month: !0,
                            day: !0,
                            hour: !1,
                            minute: !1,
                            second: !1
                        },
                        disabled: !1,
                        transactionId: "",
                        fieldid: "",
                        headImg: "",
                        aac003: "",
                        aac002: "",
                        aac004: "",
                        aac004_dsc: "",
                        aac005: "",
                        aac005_dsc: "",
                        aac011: "",
                        aac011_dsc: "",
                        acc217: "",
                        acc217_dsc: "",
                        aac006: "",
                        aae005: "",
                        aae015: "",
                        aac009: "",
                        aac009_dsc: "",
                        aab301: "",
                        aac010: "",
                        aac010_a: "",
                        aac303: "",
                        aae006: "",
                        aae006_a: "",
                        aac045: "",
                        aac024: "",
                        aac024_dsc: "",
                        aac017: "",
                        aac017_dsc: "",
                        aac001: "",
                        acc200: "",
                        border: !1,
                        calenderShow1: !1,
                        action: "",
                        fileList: [],
                        fileList1: [],
                        aac058: ""
                    };
                },
                created: function() {
                    var t = this;
                    a.$on("uAvatarCropper", function(e) {
                        t.headImg = e, a.uploadFile({
                            url: t.$uploadUrl,
                            filePath: e,
                            name: "file",
                            success: function(a) {
                                if (console.log("success", a), "200" == a.statusCode) {
                                    var e = JSON.parse(a.data);
                                    if (e.serviceSuccess) {
                                        var c = e.resultData.data.fileId, s = {
                                            method: "jy202_hrm500"
                                        };
                                        s.aac001 = t.aac001, s.aae707 = c, t.$appRequest.post({
                                            data: o({}, s),
                                            loadStyle: !0
                                        }).then(function(a) {
                                            -1 == a.code ? t.$utils.showToast(a.message) : t.$utils.commonTipsModel("头像保存成功");
                                        });
                                    } else t.$utils.showToast(a.errMsg);
                                } else t.$utils.showToast(a.errMsg);
                            },
                            fail: function(a) {
                                console.log("fail", a);
                            },
                            complete: function(a) {
                                console.log("complete", a);
                            }
                        });
                    });
                },
                methods: {
                    getPersonInfo: function() {
                        var t = this, e = a.getStorageSync("userInfo");
                        if (e) {
                            var c = {
                                method: "jy202_hrm120"
                            };
                            c.aac001 = e.aac001, this.$appRequest.post({
                                data: o({}, c),
                                loadStyle: !0
                            }).then(function(a) {
                                if (a.ac01VO) {
                                    var e = a.ac01VO;
                                    e.aac024 && (e.aac024_dsc = t.$utils.getLableByValue("AAC024", e.aac024)), e.aac017 && (e.aac017_dsc = t.$utils.getLableByValue("AAC017", e.aac017)), 
                                    t.init(e);
                                } else t.$utils.showToast(a.message);
                            });
                        }
                    },
                    chooseAvatar: function() {
                        this.$utils.navigateTo("/uview-ui/components/u-avatar-cropper/u-avatar-cropper?destWidth=300&rectWidth=200&fileType='jpg'");
                    },
                    previewImage: function(a) {
                        c.previewImage({
                            urls: [ this.headImg ],
                            current: this.headImg
                        });
                    },
                    init: function(a) {
                        a.aae707 ? (this.fileid = a.aae707, this.headImg = this.$previewUrl + a.aae707) : "2" == a.aac004 ? this.headImg = this.$baseImgSrc + "/static/images/head0.png" : this.headImg = this.$baseImgSrc + "/static/images/head1.png", 
                        a.aac001 && (this.aac001 = a.aac001, this.disabled = !0), a.aac058 && (this.aac058 = a.aac058), 
                        a.acc200 && (this.acc200 = a.acc200), a.prePage && (this.prePage = a.prePage), a.aac002 && (this.aac002 = a.aac002), 
                        a.aae005 && (this.aae005 = a.aae005), a.aac003 && (this.aac003 = a.aac003, -1 != a.aac003.indexOf("游客模式") && (this.aac003 = "", 
                        this.$utils.commonTipsModel("姓名不能包含游客模式，请尽快改名")), 1 == a.aac003.length && (this.aac003 = "", 
                        this.$utils.commonTipsModel("姓名不能是一个字，请尽快改名"))), a.aac004 && (this.aac004 = a.aac004, 
                        this.aac004_dsc = this.$utils.getLableByValue("AAC004", a.aac004)), null != a.aac004 && "" != a.aac004 || ("male" == this.getGenderByIdNumber(a.aac002) ? (this.aac004 = "1", 
                        this.aac004_dsc = "男") : (this.aac004 = "2", this.aac004_dsc = "女")), a.aac005 && (this.aac005 = a.aac005, 
                        this.aac005_dsc = this.$utils.getLableByValue("AAC005", a.aac005)), a.aac011 && (this.aac011 = a.aac011, 
                        this.aac011_dsc = this.$utils.getLableByValue("AAC011", a.aac011)), a.acc217 && (this.acc217 = a.acc217, 
                        this.acc217_dsc = a.acc217_dsc), a.aac009 && (this.aac009 = a.aac009, this.aac009_dsc = this.$utils.getLableByValue("AAC009", a.aac009)), 
                        a.aae015 && (this.aae015 = a.aae015), a.aac006 && (this.aac006 = a.aac006.split(" ")[0]), 
                        a.aae006 && (this.aae006 = a.aae006, this.aac303 = a.aac303), a.aae006_a && (this.aae006_a = a.aae006_a), 
                        a.aab301 && (this.aab301 = a.aab301, this.aac010 = a.aac010), a.aac010_a && (this.aac010_a = a.aac010_a), 
                        a.aac045 && (this.aac045 = a.aac045), a.aac017 && (this.aac017 = a.aac017, this.aac017_dsc = a.aac017_dsc), 
                        a.aac024 && (this.aac024 = a.aac024, this.aac024_dsc = a.aac024_dsc);
                    },
                    getGenderByIdNumber: function(a) {
                        var t;
                        if (a && (18 == a.length ? t = a.charAt(16) : 15 == a.length && (t = a.charAt(14)), 
                        t && !isNaN(t))) return parseInt(t) % 2 == 0 ? "female" : "male";
                    },
                    confirmAac004: function(a) {
                        this.aac004 = a[0].value, this.aac004_dsc = a[0].label;
                    },
                    confirmAac005: function(a) {
                        this.aac005 = a[0].value, this.aac005_dsc = a[0].label;
                    },
                    confirmAac024: function(a) {
                        this.aac024 = a[0].value, this.aac024_dsc = a[0].label;
                    },
                    confirmAac017: function(a) {
                        this.aac017 = a[0].value, this.aac017_dsc = a[0].label;
                    },
                    confirmAac011: function(a) {
                        this.aac011 = a[0].value, this.aac011_dsc = a[0].label;
                    },
                    confirmAcc217: function(a) {
                        this.acc217 = a[0].value, this.acc217_dsc = a[0].label;
                    },
                    confirmaac009: function(a) {
                        this.aac009 = a[0].value, this.aac009_dsc = a[0].label;
                    },
                    addressBackAae006: function(a) {
                        this.aac303 = a.areacode, this.aae006 = a.namepath;
                    },
                    addressBackAab301: function(a) {
                        this.aab301 = a.areacode, this.aac010 = a.namepath;
                    },
                    isMobilePhone: function(a) {
                        return /^1[0|1|2|3|4|5|6|7|8|9][0-9]\d{8}$/.test(a);
                    },
                    ifEmail: function(a) {
                        return /^([\.a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/.test(a);
                    },
                    fnAac002Blur: function(a) {
                        if (a) {
                            var t = this.$check.getIdCardMsg(a);
                            t.pass ? (this.aac004 = t.gender, this.aac004_dsc = "1" == t.gender ? "男" : "女", 
                            this.aac006 = t.birthday, this.queryInfo()) : this.$utils.commonTipsModel("身份证号码不合法");
                        }
                    },
                    queryInfo: function() {
                        var a = this, t = {
                            method: "getPerInfoByAac002"
                        };
                        t.aac002 = this.aac002, this.$utils.request(t, function(t) {
                            if ("-1" === t.code) "该人员尚未在系统登记!" !== t.message && a.$utils.showToast("调用服务异常"); else {
                                var e = t.data.ac01;
                                a.init(e), a.$utils.showToast("用户已登记，请继续绑定");
                            }
                        });
                    },
                    saveEvent: function() {
                        var t = this;
                        if (this.aac003) if (-1 == this.aac003.indexOf("游客模式")) if (this.aac002) if (this.aac005 && this.aac005_dsc) if (this.aac004 && this.aac004_dsc) if (this.aac006) if (this.aac011 && this.aac011_dsc) if (this.isMobilePhone(this.aae005)) if (!this.aae015 || this.ifEmail(this.aae015)) if (this.aab301 && this.aac010) if (this.aac010_a) if (this.aae006) if (this.aae006_a) {
                            var e = {
                                method: "",
                                aac002: this.aac002,
                                aac003: this.aac003,
                                aac004: this.aac004,
                                aac004_dsc: this.aac004_dsc,
                                aac005: this.aac005,
                                aac005_dsc: this.aac005_dsc,
                                aac011: this.aac011,
                                aac011_dsc: this.aac011_dsc,
                                aac024: this.aac024,
                                aac024_dsc: this.aac024_dsc,
                                acc217: this.acc217,
                                acc217_dsc: this.acc217_dsc,
                                aac058: this.aac058,
                                aac006: this.aac006,
                                aae005: this.aae005,
                                aae015: this.aae015,
                                aac009: this.aac009,
                                aac009_dsc: this.aac009_dsc,
                                aab301: this.aab301,
                                aac010: this.aac010_a,
                                aac303: this.aac303,
                                aae006: this.aae006_a,
                                aac001: this.aac001,
                                aac045: this.aac045,
                                aac017: this.aac017,
                                aac017_dsc: this.aac017_dsc
                            };
                            this.$utils.checkFace(this, {
                                aac002: this.aac002,
                                aac003: this.aac003
                            }).then(function(c) {
                                c && (console.log(c, "认证通过"), t.isWt && t.handleSaveWt(e), t.aac001 ? e.method = "jy202_hrm500" : (data.method = "wxRealNameAuth", 
                                data.yae100 = "10", data.openid = a.getStorageSync("openid")), t.$appRequest.post({
                                    data: o({}, e),
                                    loadStyle: !0
                                }).then(function(a) {
                                    a.serviceSuccess ? (a.data.data, t.$utils.commonTipsModel("保存成功"), t.updataCc20()) : t.$utils.showToast(a.errors[0].msg);
                                }));
                            });
                        } else this.$utils.commonTipsModel("请填写常住地址"); else this.$utils.commonTipsModel("请选择常住地行政区划"); else this.$utils.commonTipsModel("请填写户口所在地址"); else this.$utils.commonTipsModel("请完善户口所在地行政区划"); else this.$utils.commonTipsModel("电子邮箱信息格式有误"); else this.$utils.commonTipsModel("请完善联系电话信息或格式有误"); else this.$utils.commonTipsModel("请完善学历信息"); else this.$utils.commonTipsModel("请完善出生日期信息"); else this.$utils.commonTipsModel("请完善性别信息"); else this.$utils.commonTipsModel("请完善族别信息"); else this.$utils.commonTipsModel("请完善证件信息"); else this.$utils.commonTipsModel("姓名不能包含游客模式"); else this.$utils.commonTipsModel("请完善姓名信息");
                    },
                    handleSaveWt: function(a) {
                        var t = this, e = o(o({}, a), {}, {
                            yac002: a.aac002,
                            yac100: a.aac303
                        });
                        delete e.aac001, this.$appRequest.post({
                            url: "",
                            data: o(o({}, e), {}, {
                                method: "WT0000073",
                                isCheckHandleItemCode: "0",
                                yae100: "10"
                            }),
                            loadStyle: !0
                        }).then(function(a) {
                            "-1" != a.code || t.$utils.showModal("提示", a.msg ? a.msg : "接口出错，请联系管理员！", !1);
                        });
                    },
                    updataCc20: function() {
                        var a = {
                            method: "jy202_hrm137"
                        };
                        a.aac011 = this.aac011, a.acc200 = this.acc200, a.acc217 = this.acc217, this.$appRequest.post({
                            data: a,
                            loadStyle: !1
                        }).then(function(a) {
                            a.serviceSuccess;
                        });
                    },
                    changeDate: function(a) {
                        this.aac006 = a.year + "-" + a.month + "-" + a.day;
                    }
                }
            };
            t.default = u;
        }).call(this, e(2).default, e(1).default);
    },
    2386: function(a, t, e) {
        "use strict";
        e.r(t);
        var c = e(2387), s = e.n(c);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(a) {
            e.d(t, a, function() {
                return c[a];
            });
        }(i);
        t.default = s.a;
    },
    2387: function(a, t, e) {}
}, [ [ 2380, "common/runtime", "common/vendor" ] ] ]);