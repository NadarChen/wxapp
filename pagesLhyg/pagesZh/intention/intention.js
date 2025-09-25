(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/intention/intention" ], {
    2350: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(2351));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2351: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2352), o = n(2354);
        for (var c in o) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(c);
        n(2356);
        var r = n(33), i = Object(r.default)(o.default, a.render, a.staticRenderFns, !1, null, "15374666", null, !1, a.components, void 0);
        i.options.__file = "pagesLhyg/pagesZh/intention/intention.vue", t.default = i.exports;
    },
    2352: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2353);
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
    2353: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return c;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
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
                ytAddressDetail: function() {
                    return n.e("components/yt-address-detail/yt-address-detail").then(n.bind(null, 3711));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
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
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(t) {
                e.industryShow = !0;
            });
        }, c = !1, r = [];
        o._withStripped = !0;
    },
    2354: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2355), o = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = o.a;
    },
    2355: function(e, t, n) {
        "use strict";
        (function(e, a) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var c = o(n(11));
            function r(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? r(Object(n), !0).forEach(function(t) {
                        (0, c.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        userInfo: {},
                        checked: !1,
                        form: {
                            aac003: "",
                            aac002: "",
                            aac004: "",
                            aac067: "",
                            aac011: "",
                            acc3c5: "",
                            aac024: "",
                            aab301: "",
                            acc3c2: "",
                            acc3c3: "",
                            acc3c3Desc: "",
                            acc3c4: "",
                            latitude: "",
                            longitude: ""
                        },
                        latitude: "",
                        longitude: "",
                        rules: {
                            aae005: [ {
                                required: !0,
                                message: "请输入正确的手机号码",
                                pattern: /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/,
                                trigger: [ "change", "blur" ]
                            } ],
                            acc3c2: [ {
                                required: !0,
                                message: "请选择期望工作地点"
                            } ],
                            acc3c3: [ {
                                required: !0,
                                message: "请选择工种/职位"
                            } ]
                        },
                        jobList: [],
                        industryShow: !1,
                        userDetail: {}
                    };
                },
                onLoad: function() {
                    this.userInfo = e.getStorageSync("userInfo"), this.jobList = e.getStorageSync("jobListLG"), 
                    this.getUserDetail(), this.fntsShow(), this.queryWill(), this.qqMap = new this.$QQMapWX({
                        key: this.$QQMapKey
                    });
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    getUserDetail: function() {
                        var e = this, t = {
                            method: "jy202_hrm120",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: i({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.ac01VO && "{}" != JSON.stringify(t.ac01VO)) {
                                var n = t.ac01VO;
                                e.form.aac003 = n.aac003, e.form.aac002 = n.aac002 ? n.aac002 : e.userInfo.aac147, 
                                e.form.aac004 = n.aac004;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    industryChange: function(e) {
                        this.form.acc3c3 = e[1].value ? e[1].value : e[0].value, this.form.acc3c3Desc = e[1].label ? e[0].label + "/" + e[1].label : e[0].label, 
                        this.industryShow = !1;
                    },
                    addressChange: function(e) {
                        this.form.aab301 = e.areaid, this.form.acc3c2 = e.address, this.form.latitude = e.latitude, 
                        this.form.longitude = e.longitude;
                    },
                    submit: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(t) {
                            t ? e.handleApply() : console.log("验证失败");
                        });
                    },
                    handleApply: function() {
                        var e = this, t = {
                            method: "jy218_flex110",
                            aac001: this.userInfo.aac001,
                            aab301: this.form.aab301,
                            aae005: this.form.aae005,
                            latitude: this.form.latitude,
                            longitude: this.form.longitude,
                            acc3c3: this.form.acc3c3,
                            acc3c3Desc: this.form.acc3c3Desc,
                            aac011: this.form.aac011,
                            acc3c5: this.form.acc3c5,
                            aac024: this.form.aac024,
                            acc3c2: this.form.acc3c2,
                            acc3c0: this.form.acc3c0 ? this.form.acc3c0 : ""
                        };
                        this.$appRequest.post({
                            data: i({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : e.$utils.showModal("提示", "保存成功", !1, function(t) {
                                e.$utils.navigateBack(1);
                            });
                        });
                    },
                    cancellation: function(e) {
                        var t = this, n = {
                            method: "jy218_flex104",
                            acc3c0: this.form.acc3c0,
                            aae100: e
                        };
                        this.$appRequest.post({
                            data: i({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            if (-1 == n.code) t.$utils.showToast(n.message); else {
                                var a = 0 == e ? "注销成功" : "上线成功";
                                t.$utils.showModal("提示", a, !1, function(e) {
                                    t.$utils.navigateBack(1);
                                });
                            }
                        });
                    },
                    queryWill: function() {
                        var e = this, t = {
                            method: "jy218_flex100",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: i({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (console.log(t, "res数据"), t.result) {
                                var n = t.result;
                                if (n && 0 !== n.length) {
                                    var a = n[0];
                                    Object.assign(e.form, a);
                                    var o = e.form.acc3c2.replace(/\//g, "");
                                    e.handleGetLatAndLng(o), e.$utils.showToast("已有意向，可以修改！");
                                } else e.fngetMylocation();
                            } else -1 == t.code && e.$utils.showToast("操作失败，请稍后重试");
                        });
                    },
                    handleGetLatAndLng: function(e) {
                        var t = this;
                        this.qqMap.geocoder({
                            address: e,
                            complete: function(e) {
                                e.result && (t.form.latitude = e.result.location.lat, t.form.longitude = e.result.location.lng);
                            }
                        });
                    },
                    fntsShow: function() {
                        e.showModal({
                            title: "提示",
                            content: "为了更好匹配适合您的工作，让用人单位或个人全面了解您，建议填全个人意向。",
                            showCancel: !1
                        });
                    },
                    fngetMylocation: function() {
                        var e = this;
                        e.form.acc3c4 || a.getLocation({
                            isHighAccuracy: !0,
                            type: "gcj02",
                            success: function(t) {
                                a.request({
                                    url: "https://apis.map.qq.com/ws/geocoder/v1/?location=" + t.latitude + "," + t.longitude + "&key=" + e.$QQMapKey,
                                    success: function(t) {
                                        e.form.acc3c4 = t.data.result.address;
                                        var n = t.data.result.ad_info;
                                        e.form.aab301 = n.adcode, e.$forceUpdate(), e.form.longitude = n.location.lng, e.form.latitude = n.location.lat, 
                                        e.form.acc3c2 = n.province + n.city + n.district;
                                    }
                                });
                            }
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default, n(1).default);
    },
    2356: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2357), o = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = o.a;
    },
    2357: function(e, t, n) {}
}, [ [ 2350, "common/runtime", "common/vendor" ] ] ]);