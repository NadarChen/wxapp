require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/trustJobRelease/trustJobRelease" ], {
    2051: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var s = n(4);
            n(26), s(n(25));
            var a = s(n(2052));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2052: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(2053), a = n(2055);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        n(2057);
        var r = n(33), i = Object(r.default)(a.default, s.render, s.staticRenderFns, !1, null, "4003f35d", null, !1, s.components, void 0);
        i.options.__file = "pages/unitPages/trustJobRelease/trustJobRelease.vue", t.default = i.exports;
    },
    2053: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(2054);
        n.d(t, "render", function() {
            return s.render;
        }), n.d(t, "staticRenderFns", function() {
            return s.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return s.recyclableRender;
        }), n.d(t, "components", function() {
            return s.components;
        });
    },
    2054: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return s;
        }), n.d(t, "staticRenderFns", function() {
            return o;
        }), n.d(t, "recyclableRender", function() {
            return a;
        }), n.d(t, "components", function() {});
        var s = function() {
            var e = this, t = (e.$createElement, e._self._c, e.releaseStep.length), n = e.releaseStep.length, s = e.releaseStep.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n,
                    g2: s
                }
            });
        }, a = !1, o = [];
        s._withStripped = !0;
    },
    2055: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(2056), a = n.n(s);
        for (var o in s) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(o);
        t.default = a.a;
    },
    2056: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var s = {
                onLoad: function(t) {
                    this.company = e.getStorageSync("userInfo"), t && t.item && (this.companyA = JSON.parse(decodeURIComponent(t.item)));
                },
                components: {
                    baseInfo: function() {
                        n.e("pages/unitPages/trustJobRelease/baseInfo").then(function() {
                            return resolve(n(3587));
                        }.bind(null, n)).catch(n.oe);
                    },
                    payWelfare: function() {
                        n.e("pages/unitPages/trustJobRelease/payWelfare").then(function() {
                            return resolve(n(3594));
                        }.bind(null, n)).catch(n.oe);
                    },
                    jobRequire: function() {
                        n.e("pages/unitPages/trustJobRelease/jobRequire").then(function() {
                            return resolve(n(3601));
                        }.bind(null, n)).catch(n.oe);
                    }
                },
                data: function() {
                    return {
                        company: {},
                        companyA: {},
                        jobInfo: {},
                        releaseCur: 0,
                        saveDisabled: !1,
                        releaseStep: [ {
                            name: "基本信息"
                        }, {
                            name: "薪酬福利"
                        }, {
                            name: "岗位要求"
                        } ]
                    };
                },
                methods: {
                    next: function() {
                        0 != this.releaseCur ? 1 != this.releaseCur || this.$refs.payWelfare.checkPay() : this.$refs.baseInfo.checkData();
                    },
                    prev: function() {
                        this.releaseCur--;
                    },
                    saveBaseInfo: function(e) {
                        this.jobinfo = Object.assign(this.jobInfo, e), this.releaseCur++;
                    },
                    savePay: function(e) {
                        this.jobinfo = Object.assign(this.jobInfo, e), this.releaseCur++;
                    },
                    saveJobRequire: function(e) {
                        this.jobinfo = Object.assign(this.jobInfo, e), this.saveJob();
                    },
                    release: function() {
                        this.saveDisabled ? this.$utils.showToast("请勿重复发布") : this.$refs.jobRequire.checkData();
                    },
                    saveJob: function() {
                        var e = this, t = {
                            method: "jy201_hrm114",
                            acb466: "1"
                        };
                        t.aaf001 = this.company.aab001, t.aab001 = this.companyA.aab001, t.acb468 = "1", 
                        t.yae100 = "10", t = Object.assign(this.jobInfo, t), this.$appRequest.post({
                            data: t
                        }).then(function(t) {
                            t.serviceSuccess ? (e.saveDisabled = !0, e.$utils.showToast("发布成功"), setTimeout(function() {
                                e.$utils.navigateBack();
                            }, 1e3)) : e.$utils.showToast("请求异常");
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    2057: function(e, t, n) {
        "use strict";
        n.r(t);
        var s = n(2058), a = n.n(s);
        for (var o in s) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return s[e];
            });
        }(o);
        t.default = a.a;
    },
    2058: function(e, t, n) {}
}, [ [ 2051, "common/runtime", "common/vendor" ] ] ]);