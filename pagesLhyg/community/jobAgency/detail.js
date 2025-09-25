(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/jobAgency/detail" ], {
    2724: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var r = n(4);
            n(26), r(n(25));
            var a = r(n(2725));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2725: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2726), a = n(2728);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        n(2730);
        var i = n(33), s = Object(i.default)(a.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        s.options.__file = "pagesLhyg/community/jobAgency/detail.vue", t.default = s.exports;
    },
    2726: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2727);
        n.d(t, "render", function() {
            return r.render;
        }), n.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(t, "components", function() {
            return r.components;
        });
    },
    2727: function(e, t, n) {
        "use strict";
        var r;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return i;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return r;
        });
        try {
            r = {
                uForm: function() {
                    return n.e("uview-ui/components/u-form/u-form").then(n.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-form-item/u-form-item") ]).then(n.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                ytSelect: function() {
                    return n.e("components/yt-select/yt-select").then(n.bind(null, 3304));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                ytAddressDetail: function() {
                    return n.e("components/yt-address-detail/yt-address-detail").then(n.bind(null, 3711));
                },
                ytDatePicker: function() {
                    return n.e("components/yt-date-picker/yt-date-picker").then(n.bind(null, 3327));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var e = this, t = (e.$createElement, e._self._c, !e.SearchcompanyList || 0 == e.SearchcompanyList.length), n = e.__map(e.SearchcompanyList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g1: t.aab019 ? e.$utils.getLableByValue("AAB019", t.aab019) : null,
                    g2: t.aab021 ? e.$utils.getLableByValue("AAB020", t.aab020) : null
                };
            });
            e._isMounted || (e.e0 = function(t) {
                e.showCompany = !0;
            }, e.e1 = function(t) {
                e.jobListShow = !0;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    l0: n
                }
            });
        }, o = !1, i = [];
        a._withStripped = !0;
    },
    2728: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2729), a = n.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = a.a;
    },
    2729: function(e, t, n) {
        "use strict";
        (function(e) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = r(n(11));
            function o(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, r);
                }
                return n;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? o(Object(n), !0).forEach(function(t) {
                        (0, a.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    var e = this;
                    return {
                        userInfo: {},
                        jobListShow: !1,
                        jobListLG: [],
                        keyword: "",
                        showCompany: !1,
                        SearchcompanyList: [],
                        jdList: [],
                        type: "",
                        labelWidth: 240,
                        form: {
                            acb2a0: "",
                            acb213: "",
                            aab001: "",
                            aab004: "",
                            aab998: "",
                            bcb2n0: "",
                            bcb01a: "",
                            bcb01d: "",
                            bcb2p0: "",
                            acb2a1: "",
                            acb2a1Desc: "",
                            acb21g: "",
                            aae004: "",
                            aae005: "",
                            acb215: "",
                            acb217: "",
                            acb303: "",
                            acc217: "",
                            aac011: "",
                            acb254: "",
                            acb253: "",
                            acb2a3: "",
                            acb2a4: "",
                            acb2a5: "",
                            acb2a6: "",
                            acb216: "",
                            acb2a7: "2",
                            bcb01e: "1"
                        },
                        rules: {
                            acb213: [ {
                                required: !0,
                                message: "请输入岗位名称",
                                trigger: "blur,change"
                            } ],
                            aab001: [ {
                                required: !0,
                                message: "请选择单位",
                                trigger: "blur,change"
                            } ],
                            bcb2p0: [ {
                                required: !0,
                                message: "请选择基地",
                                trigger: "blur,change"
                            } ],
                            acb2a1Desc: [ {
                                required: !0,
                                message: "请选择工种",
                                trigger: "blur,change"
                            } ],
                            acb21g: [ {
                                required: !0,
                                type: "number",
                                min: 0,
                                max: 3,
                                message: "请输入0-999的数字",
                                trigger: "blur,change"
                            } ],
                            aae004: [ {
                                required: !0,
                                message: "请输入",
                                trigger: "blur,change"
                            } ],
                            aae005: [ {
                                required: !0,
                                message: "请输入正确的手机号码",
                                pattern: /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/,
                                trigger: "blur,change"
                            } ],
                            acb217: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            acc217: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            aac011: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            acb254: [ {
                                required: !0,
                                type: "number",
                                message: "请输入正确的年龄",
                                trigger: "blur,change"
                            }, {
                                validator: function(t, n, r) {
                                    return e.$u.test.range(n, [ 18, 70 ]);
                                },
                                message: "请输入正确的年龄",
                                trigger: [ "change", "blur" ]
                            } ],
                            acb253: [ {
                                required: !0,
                                type: "number",
                                message: "请输入正确的年龄",
                                trigger: "blur,change"
                            }, {
                                validator: function(t, n, r) {
                                    return e.$u.test.range(n, [ 18, 70 ]);
                                },
                                message: "请输入正确的年龄",
                                trigger: [ "change", "blur" ]
                            } ],
                            acb2a3: [ {
                                required: !0,
                                type: "number",
                                min: 0,
                                message: "请输入正确的数字",
                                trigger: "blur,change"
                            } ],
                            acb2a4: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            acb2a5: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            acb2a6: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            acb216: [ {
                                required: !0,
                                message: "请输入",
                                trigger: "blur,change"
                            } ]
                        },
                        disabled: !1,
                        disabledJd: !1,
                        timeParams: {
                            year: !0,
                            month: !0,
                            day: !0,
                            hour: !0,
                            minute: !0,
                            second: !0
                        }
                    };
                },
                onLoad: function(t) {
                    this.type = t.type, "3" == this.type ? this.disabled = !0 : this.disabled = !1;
                    var n = {};
                    1 != this.type && (n = JSON.parse(decodeURIComponent(t.item)), this.form = i({}, n)), 
                    this.userInfo = e.getStorageSync("userInfo"), this.form.bcb2n0 = this.userInfo.bcb2n0, 
                    this.form.bcb01a = this.userInfo.bcb01a, this.form.bcb01d = this.userInfo.bcb01d, 
                    "2" == this.userInfo.bcb01d && (this.form.bcb2p0 = this.userInfo.bcb2p0, this.disabledJd = !0), 
                    this.jobListLG = e.getStorageSync("jobListLG"), this.jy221_flex126();
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    searchCompany: function() {
                        var e = this, t = {
                            method: "jy201_hrm501",
                            aab004: this.keyword,
                            ace813: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            t.ab01List ? e.SearchcompanyList = t.ab01List : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    chooseCompany: function(e) {
                        this.form.aab001 = e.aab001, this.form.aab004 = e.aab004, this.form.aab998 = e.aab998, 
                        this.showCompany = !1;
                    },
                    jy221_flex126: function() {
                        var e = this, t = {
                            method: "jy221_flex126",
                            bcb2n0: this.form.bcb2n0
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            t.result ? (e.jdList = t.result, e.jdList.forEach(function(e) {
                                e.label = e.bcb01c, e.value = e.bcb2p0;
                            }), t.result.length > 0 && (e.form.acb215 = t.result[0].aab301, e.form.acb217 = t.result[0].aac041Sq, 
                            e.form.acb303 = t.result[0].aac041Sq)) : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    jobChange: function(e) {
                        this.form.acb2a1 = e[1].value ? e[1].value : e[0].value, this.form.acb2a1Desc = e[1].label ? e[0].label + "/" + e[1].label : e[0].label, 
                        this.jobListShow = !1;
                    },
                    addressChange: function(e) {
                        this.form.acb215 = e.areaid, this.form.acb217 = e.address, this.form.acb303 = e.address;
                    },
                    saveEvent: function() {
                        var t = this;
                        this.$refs.uForm.validate(function(n) {
                            if (n) {
                                if (t.form.acb254 < t.form.acb253) return void t.$utils.showToast("最大年龄不能小于最小年龄");
                                if ("1" == t.type) {
                                    var r = i({
                                        method: "jy221_flex122"
                                    }, t.form);
                                    t.$appRequest.post({
                                        data: r,
                                        loadStyle: !0
                                    }).then(function(n) {
                                        -1 == n.code ? t.$utils.showToast(n.message) : (t.$utils.showToast("新增成功"), e.navigateBack());
                                    });
                                } else if ("2" == t.type) {
                                    var a = i({
                                        method: "jy221_flex123"
                                    }, t.form);
                                    t.$appRequest.post({
                                        data: a,
                                        loadStyle: !0
                                    }).then(function(n) {
                                        -1 == n.code ? t.$utils.showToast(n.message) : (t.$utils.showToast("编辑成功"), e.navigateBack());
                                    });
                                }
                            }
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    2730: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2731), a = n.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = a.a;
    },
    2731: function(e, t, n) {}
}, [ [ 2724, "common/runtime", "common/vendor" ] ] ]);