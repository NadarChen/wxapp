require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/myCollection/myCollection" ], {
    1603: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var a = o(n(1604));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1604: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1605), a = n(1607);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        n(1609);
        var s = n(33), c = Object(s.default)(a.default, o.render, o.staticRenderFns, !1, null, "6db09526", null, !1, o.components, void 0);
        c.options.__file = "pages/personPages/myCollection/myCollection.vue", t.default = c.exports;
    },
    1605: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1606);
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
    1606: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                backIndex: function() {
                    return n.e("components/backIndex/backIndex").then(n.bind(null, 3397));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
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
        var a = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, s = [];
        a._withStripped = !0;
    },
    1607: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1608), a = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = a.a;
    },
    1608: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = o(n(11));
            function r(e, t) {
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
                    t % 2 ? r(Object(n), !0).forEach(function(t) {
                        (0, a.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : r(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = getApp().globalData, i = {
                data: function() {
                    return {
                        userInfo: {},
                        resume: {},
                        jobList: [],
                        pageNumber: 1,
                        pageSize: 5,
                        pages: 0,
                        total: 0,
                        showNone: !1,
                        acc200: "",
                        showCheckbox: !1,
                        isCheckedAll: !1,
                        checkedNum: 0,
                        touchStatX: ""
                    };
                },
                onLoad: function() {
                    var t = this;
                    if (e.getStorageSync("userInfo")) return this.userInfo = e.getStorageSync("userInfo"), 
                    void this.fnQueryJobList();
                    Object.defineProperty(c, "isLoginSuccess", {
                        set: function(n) {
                            t.userInfo = e.getStorageSync("userInfo"), t.fnQueryJobList();
                        }
                    });
                },
                methods: {
                    fnJobDetail: function(t) {
                        "1" == t.acb468 && e.navigateTo({
                            url: "/pages/find/jobDetail/jobDetail?acb210=" + t.acb210 + "&aca111" + t.aca111
                        });
                    },
                    queryResume: function() {
                        var e = this, t = {
                            method: "jy202_hrm121"
                        };
                        t.aac001 = this.userInfo.aac001, this.$appRequest.post({
                            data: s({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : e.resume = t.data;
                        });
                    },
                    fnQueryJobList: function() {
                        var e = this, t = {
                            method: "jy202_hrm124_1"
                        };
                        t.aac001 = this.userInfo.aac001, t.pageNumber = this.pageNumber, t.pageSize = this.pageSize, 
                        this.$appRequest.post({
                            data: s({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.pageBean) {
                                var n = t.pageBean;
                                e.pages = n.pages, 1 == e.pageNumber && (e.total = n.total), e.total > 0 ? (n.list.forEach(function(t) {
                                    t.companyLogo = t.aae707 ? e.$previewUrl + t.aae707 : e.$baseImgSrc + "/static/images/ic_company3.png", 
                                    t.salary = "¥" + t.acb21h + "-" + t.acb21j + "元", t.comtags = (t.aab022 ? e.$utils.getLableByValue("AAB022", t.aab022) : "未知行业") + "/" + (t.aab056 ? e.$utils.getLableByValue("AAB056", t.aab056) : "未知规模"), 
                                    t.tags = t.acb214 ? t.acb214.split(",") : [];
                                }), e.jobList = e.jobList.concat(n.list), e.showNone = !1) : e.showNone = !0;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    addMore: function() {
                        this.pageNumber++, this.pageNumber > this.pages || this.fnQueryJobList();
                    },
                    fnToCompanyInfo: function(e) {
                        this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + e);
                    },
                    cancelCollection: function(e) {
                        var t = this, n = {
                            method: "jy202_hrm104"
                        };
                        n.aac001 = this.userInfo.aac001, n.acb210 = e, this.$appRequest.post({
                            data: s({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.commonTipsModel("取消成功"), 
                            t.jobList = [], t.pageNumber = 1, t.fnQueryJobList());
                        });
                    },
                    fnConfirmApply: function(e) {
                        var t = this, n = {
                            method: "jy202_hrm100"
                        };
                        n.aac001 = this.userInfo.aac001, n.acb210 = e.acb210, n.aab001 = e.aab001, n.acc200 = this.resume.acc200, 
                        n.yae100 = "10", this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(e) {
                            e.serviceSuccess ? (t.$utils.commonTipsModel("投递成功"), t.jobList = [], t.pageNumber = 1, 
                            t.fnQueryJobList()) : t.$utils.showToast(e.errors[0].msg);
                        });
                    }
                }
            };
            t.default = i;
        }).call(this, n(2).default);
    },
    1609: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(1610), a = n.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        t.default = a.a;
    },
    1610: function(e, t, n) {}
}, [ [ 1603, "common/runtime", "common/vendor" ] ] ]);