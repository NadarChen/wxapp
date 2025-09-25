(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZg/releaseWork/releaseWork" ], {
    2532: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var r = n(a(2533));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(r.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2533: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2534), r = a(2536);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(i);
        a(2538);
        var o = a(33), s = Object(o.default)(r.default, n.render, n.staticRenderFns, !1, null, "a69a6eb8", null, !1, n.components, void 0);
        s.options.__file = "pagesLhyg/pagesZg/releaseWork/releaseWork.vue", t.default = s.exports;
    },
    2534: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2535);
        a.d(t, "render", function() {
            return n.render;
        }), a.d(t, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(t, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(t, "components", function() {
            return n.components;
        });
    },
    2535: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return r;
        }), a.d(t, "staticRenderFns", function() {
            return o;
        }), a.d(t, "recyclableRender", function() {
            return i;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uSticky: function() {
                    return a.e("uview-ui/components/u-sticky/u-sticky").then(a.bind(null, 3744));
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
                uSelect: function() {
                    return a.e("uview-ui/components/u-select/u-select").then(a.bind(null, 3234));
                },
                uCalendar: function() {
                    return a.e("uview-ui/components/u-calendar/u-calendar").then(a.bind(null, 3217));
                },
                ytAddressDetail: function() {
                    return a.e("components/yt-address-detail/yt-address-detail").then(a.bind(null, 3711));
                },
                uRadioGroup: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(a.bind(null, 3255));
                },
                uRadio: function() {
                    return a.e("uview-ui/components/u-radio/u-radio").then(a.bind(null, 3262));
                },
                ytSelect: function() {
                    return a.e("components/yt-select/yt-select").then(a.bind(null, 3304));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                },
                tabBarLgindex: function() {
                    return a.e("components/tabBar-lgindex/tabBar-lgindex").then(a.bind(null, 3697));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var r = function() {
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(t) {
                e.industryShow = !0;
            }, e.e1 = function(t) {
                e.rqShow = !0;
            });
        }, i = !1, o = [];
        r._withStripped = !0;
    },
    2536: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2537), r = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = r.a;
    },
    2537: function(e, t, a) {
        "use strict";
        (function(e, n) {
            var r = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = r(a(11));
            function o(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? o(Object(a), !0).forEach(function(t) {
                        (0, i.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : o(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        userInfo: {},
                        checked: !1,
                        rqShow: !1,
                        showPicker: !1,
                        startTime: "",
                        editName: "",
                        btnType: 0,
                        form: {
                            aab001: "",
                            aab301: "",
                            aab004: "",
                            aac001: "",
                            aac003: "",
                            acb213: "",
                            aae004: "",
                            aae005: "",
                            acb2a1: "",
                            acb2a1Desc: "",
                            acb21g: "",
                            acb2a8: "0",
                            acb2a4: "",
                            qzsj: "",
                            acb2a5: "",
                            acb2a6: "",
                            acb2a7: "",
                            acb2a3: "",
                            acb215: "",
                            acb217: "",
                            acb303: "",
                            acb216: "",
                            acb2a2: "1",
                            longitude: "",
                            latitude: "",
                            acb2a0: ""
                        },
                        rules: {
                            acb213: [ {
                                required: !0,
                                message: "请输入工作名称",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae004: [ {
                                required: !0,
                                message: "请输入联系人",
                                trigger: [ "change", "blur" ]
                            } ],
                            aae005: [ {
                                required: !0,
                                message: "请输入联系电话"
                            }, {
                                message: "请输入正确的联系电话",
                                trigger: [ "change", "blur" ],
                                validator: this.isPhone
                            } ],
                            acb2a1: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请选择行业类型"
                            } ],
                            acb21g: [ {
                                required: !0,
                                message: "请输入正确的人数"
                            }, {
                                trigger: [ "change", "blur" ],
                                validator: this.isNumber
                            } ],
                            acb2a4: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请选择结算方式"
                            } ],
                            qzsj: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请选择起止时间"
                            } ],
                            acb2a3: [ {
                                required: !0,
                                message: "请输入结算金额"
                            }, {
                                trigger: [ "change", "blur" ],
                                validator: this.isNumber
                            } ],
                            acb215: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请选择工作地"
                            } ],
                            acb303: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请输入工作地详情"
                            } ],
                            acb216: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请输入工作描述"
                            } ],
                            acb2a2: [ {
                                required: !0,
                                trigger: [ "change", "blur" ],
                                message: "请选择是否立即发布"
                            } ]
                        },
                        jsfsRadioList: [ {
                            name: "时结",
                            disabled: !1,
                            checked: !1,
                            value: 0
                        }, {
                            name: "日结",
                            disabled: !1,
                            checked: !1,
                            value: 1
                        }, {
                            name: "周结",
                            disabled: !1,
                            checked: !1,
                            value: 2
                        }, {
                            name: "月结",
                            disabled: !1,
                            checked: !1,
                            value: 3
                        }, {
                            name: "完工结",
                            disabled: !1,
                            checked: !1,
                            value: 4
                        } ],
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01s: "52",
                            acz01x: "发布零工岗位",
                            acz01t: "6"
                        },
                        industryShow: !1,
                        jobList: []
                    };
                },
                onLoad: function(t) {
                    var a = this;
                    if (this.userInfo = e.getStorageSync("userInfo"), this.jobList = e.getStorageSync("jobListLG"), 
                    this.userInfo.aab001 ? (this.form.acb2a7 = "2", this.cz29Param.acz01p = "2", this.cz29Param.acz01q = this.userInfo.aab001, 
                    this.cz29Param.acz01r = this.userInfo.aab004) : (this.form.acb2a7 = "1", this.cz29Param.acz01p = "1", 
                    this.cz29Param.acz01q = this.userInfo.aac001, this.cz29Param.acz01r = this.userInfo.aac003), 
                    t.gdObj) {
                        var n = JSON.parse(t.gdObj);
                        this.btnType = 1, Object.keys(n).forEach(function(e) {
                            a.form[e] = n[e];
                        }), this.jsfsRadioList.forEach(function(e) {
                            e.value == n.acb2a4 && (a.editName = e.name);
                        }), this.form.qzsj = n.acb2a5.slice(0, 11) + "至" + n.acb2a6.slice(0, 10);
                    } else this.userInfo.aac001 ? (this.form.aac001 = this.userInfo.aac001, this.form.aac003 = this.userInfo.aac003, 
                    this.form.aae004 = this.userInfo.aac003, this.form.aae005 = this.userInfo.aae005) : this.userInfo.aab001 && (this.form.aab001 = this.userInfo.aab001, 
                    this.form.aab004 = this.userInfo.aab004, this.form.aae004 = this.userInfo.aae004, 
                    this.form.aae005 = this.userInfo.acb501), this.fngetMylocation();
                    this.getToday();
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    handleTo: function() {
                        this.$utils.navigateTo("/pagesLhyg/pagesZg/orderManage/orderManage");
                    },
                    isNumber: function(e, t, a) {
                        "" === t && a(new Error("请输入此项"));
                        if (/^\+?[1-9][0-9]*$/.test(t)) return a();
                        a(new Error("请输入正整数"));
                    },
                    isPhone: function(e, t, a) {
                        "" != t && null != t && null != t || a(new Error("请输入正确的电话号码")), /^[1][3-9][0-9]{9}$/.test(t) || "" == t ? a() : a(new Error("请输入正确的电话号码"));
                    },
                    getToday: function() {
                        var e = new Date(), t = e.getFullYear(), a = e.getMonth() + 1, n = e.getDate();
                        a >= 1 && a <= 9 && (a = "0" + a), n >= 0 && n <= 9 && (n = "0" + n);
                        var r = t + "-" + a + "-" + n;
                        this.startTime = r;
                    },
                    radioChange: function(e) {
                        var t = this;
                        this.jsfsRadioList.forEach(function(a, n) {
                            a.name == e && (t.form.acb2a4 = a.value + "");
                        });
                    },
                    fngetMylocation: function() {
                        var e = this;
                        n.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                n.request({
                                    url: "https://apis.map.qq.com/ws/geocoder/v1/?location=" + t.latitude + "," + t.longitude + "&key=" + e.$QQMapKey,
                                    success: function(t) {
                                        e.form.acb303 = t.data.result.address;
                                        var a = t.data.result.ad_info;
                                        e.$forceUpdate(), e.form.acb215 = a.adcode + "000000", e.form.longitude = a.location.lng, 
                                        e.form.latitude = a.location.lat, e.form.acb217 = a.province + a.city + a.district;
                                    }
                                });
                            }
                        });
                    },
                    rqChange: function(e) {
                        this.form.qzsj = e.startDate + "至" + e.endDate, this.form.acb2a5 = e.startDate, 
                        this.form.acb2a6 = e.endDate;
                    },
                    industryChange: function(e) {
                        this.form.acb2a1 = e[1].value, this.form.acb2a1Desc = e[0].label + "/" + e[1].label, 
                        this.industryShow = !1;
                    },
                    addressChange: function(e) {
                        this.form.acb215 = e.areaid, this.form.acb217 = e.aac010, this.form.latitude = e.latitude, 
                        this.form.longitude = e.longitude;
                    },
                    submit: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(t) {
                            t && e.handleApply();
                        });
                    },
                    handleApply: function() {
                        var e = this, t = JSON.parse(JSON.stringify(this.form));
                        if (0 == this.btnType) {
                            var a = s({
                                method: "jy217_flex100"
                            }, t);
                            this.$appRequest.post({
                                data: s({}, a),
                                loadStyle: !0
                            }).then(function(t) {
                                t.result ? (e.cz29Param.acz01u = t.result.acb2a0, e.cz29Param.acz01w = t.result.acb2a0, 
                                e.cz29Param.acz01v = a.acb213, e.$appStorage.addFootprint(e, e.cz29Param), e.$utils.showModal("提示", "发布成功！", !1, function(t) {
                                    e.$utils.navigateTo("/pagesLhyg/pagesZg/orderManage/orderManage");
                                })) : -1 == t.code && e.$utils.showToast(t.message);
                            });
                        } else if (1 == this.btnType) {
                            var n = s({
                                method: "jy217_flex152"
                            }, t);
                            this.$appRequest.post({
                                data: s({}, n),
                                loadStyle: !0
                            }).then(function(t) {
                                -1 == t.code ? e.$utils.showToast(t.message) : e.$utils.showModal("提示", "修改成功！", !1, function(t) {
                                    e.$utils.navigateBack(1);
                                });
                            });
                        }
                    }
                }
            };
            t.default = u;
        }).call(this, a(2).default, a(1).default);
    },
    2538: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2539), r = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = r.a;
    },
    2539: function(e, t, a) {}
}, [ [ 2532, "common/runtime", "common/vendor" ] ] ]);