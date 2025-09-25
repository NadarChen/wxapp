(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/findJob/detail" ], {
    2804: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var c = n(a(2805));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(c.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2805: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2806), c = a(2808);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return c[e];
            });
        }(o);
        a(2810);
        var i = a(33), s = Object(i.default)(c.default, n.render, n.staticRenderFns, !1, null, "26665871", null, !1, n.components, void 0);
        s.options.__file = "pagesLhyg/community/findJob/detail.vue", t.default = s.exports;
    },
    2806: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2807);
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
    2807: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return c;
        }), a.d(t, "staticRenderFns", function() {
            return i;
        }), a.d(t, "recyclableRender", function() {
            return o;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uSection: function() {
                    return a.e("uview-ui/components/u-section/u-section").then(a.bind(null, 3676));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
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
        var c = function() {
            var e = this, t = (e.$createElement, e._self._c, e.gdDetail.acb2a5 ? e.gdDetail.acb2a5.slice(0, 11) : null), a = e.gdDetail.acb2a6 ? e.gdDetail.acb2a6.slice(0, 11) : null;
            e._isMounted || (e.e0 = function(t) {
                e.acc3k0 ? e.handleNotCollect() : e.handleCollect();
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: a
                }
            });
        }, o = !1, i = [];
        c._withStripped = !0;
    },
    2808: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2809), c = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = c.a;
    },
    2809: function(e, t, a) {
        "use strict";
        (function(e, n) {
            var c = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = c(a(121)), i = c(a(123)), s = c(a(11)), r = c(a(2283));
            function u(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function l(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(a), !0).forEach(function(t) {
                        (0, s.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : u(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var d = {
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc + "/lhygStatic/images",
                        userInfo: {},
                        gdDetail: {},
                        acc3k0: "",
                        text: "",
                        size: 200,
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01s: "50",
                            acz01x: "查看零工岗位",
                            acz01p: "1",
                            acz01t: "6"
                        }
                    };
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.gdDetail = JSON.parse(decodeURIComponent(t.item)), 
                    this.gdDetail.showQRCode = "0" == this.gdDetail.acc3a1, this.cz29Param.acz01q = this.userInfo.aac001, 
                    this.cz29Param.acz01r = this.userInfo.aac003, this.cz29Param.acz01u = this.gdDetail.acb2a0, 
                    this.cz29Param.acz01w = this.gdDetail.acb2a0, this.cz29Param.acz01v = this.gdDetail.acb213;
                },
                onShow: function() {
                    this.gdDetail.showQRCode && this.createQRCode(this.gdDetail);
                },
                onShareAppMessage: function(e) {
                    n.showShareMenu({
                        withShareTicket: !0,
                        menus: [ "shareAppMessage", "shareTimeline" ]
                    });
                },
                onShareTimeline: function(e) {},
                methods: {
                    getUserDetail: function() {
                        var e = this, t = {
                            method: "jy202_hrm120",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: l({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            t.ac01VO && "{}" != JSON.stringify(t.ac01VO) ? e.userInfo = t.ac01VO : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    createQRCode: function(t) {
                        var a = this;
                        return (0, i.default)(o.default.mark(function n() {
                            var c, i, s, u;
                            return o.default.wrap(function(n) {
                                for (;;) switch (n.prev = n.next) {
                                  case 0:
                                    return a.text = JSON.stringify({
                                        aac001: a.userInfo.aac001 ? a.userInfo.aac001 : a.userInfo.aab001,
                                        aac003: a.userInfo.aac003 ? a.userInfo.aac003 : a.userInfo.aab004,
                                        acc3a0: t.acc3a0,
                                        acb213: t.acb213,
                                        acb2a0: t.acb2a0
                                    }), n.next = 3, new Promise(function(t) {
                                        e.createSelectorQuery().select("#qrcode").fields({
                                            node: !0,
                                            size: !0
                                        }).exec(function(e) {
                                            t(e[0].node);
                                        });
                                    });

                                  case 3:
                                    c = n.sent, i = c.getContext("2d"), s = e.getSystemInfoSync().pixelRatio, c.width = a.size * s, 
                                    c.height = a.size * s, i.scale(s, s), (u = new r.default({
                                        text: a.text,
                                        size: a.size
                                    }, i)).make(), u.draw(), a.getImgPath();

                                  case 13:
                                  case "end":
                                    return n.stop();
                                }
                            }, n);
                        }))();
                    },
                    getImgPath: function() {
                        return (0, i.default)(o.default.mark(function t() {
                            return o.default.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    setTimeout(function() {
                                        e.canvasToTempFilePath({
                                            canvasId: "qrcode",
                                            success: function(e) {},
                                            fail: function(e) {}
                                        });
                                    }, 5e3);

                                  case 1:
                                  case "end":
                                    return t.stop();
                                }
                            }, t);
                        }))();
                    },
                    handleDetails: function(e) {
                        var t = this, a = {
                            method: "jy218_flex203",
                            acb2a0: e.acb2a0,
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: l({}, a),
                            loadStyle: !0
                        }).then(function(e) {
                            e.job && "{}" != JSON.stringify(e.job) ? t.gdDetail = l(l({}, t.gdDetail), e.job) : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    handleSearchType: function() {
                        var e = this, t = {
                            method: "jy217_flex215",
                            acb2a0: this.gdDetail.acb2a0,
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: l({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : e.acc3k0 = t.acc3k0 ? t.acc3k0 : "";
                        });
                    },
                    phoneCall: function(t) {
                        t ? e.makePhoneCall({
                            phoneNumber: t
                        }) : this.$utils.showToast("电话号为空");
                    },
                    handleApply: function() {
                        var e = this, t = {
                            aac001: this.userInfo.aac001,
                            aac003: this.userInfo.aac003,
                            aac004: this.userInfo.aac004,
                            acb501: this.userInfo.aae005,
                            method: "jy217_flex110",
                            acb213: this.gdDetail.acb213,
                            acb2a0: this.gdDetail.acb2a0,
                            aab001: this.gdDetail.aab001 ? this.gdDetail.aab001 : "",
                            acc3a0: this.gdDetail.acc3a0 ? this.gdDetail.acc3a0 : ""
                        };
                        this.$appRequest.post({
                            data: l({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            t.result ? e.$utils.showModal("提示", "抢单成功，待对方确认！", !1, function(t) {
                                e.cz29Param.acz01s = "51", e.cz29Param.acz01x = "抢单", e.cz29Param.method = "jy202_hrm109", 
                                e.$appStorage.addFootprint(e, e.cz29Param), e.handleDetails(e.gdDetail);
                            }) : -1 == t.code && e.$utils.showModal("提示", t.message, !1, function(e) {});
                        });
                    },
                    handleCollect: function() {
                        var e = this, t = {
                            method: "jy217_flex202",
                            acb2a0: this.gdDetail.acb2a0,
                            aac001: this.userInfo.aac001,
                            acb2a1: this.gdDetail.acb2a1
                        };
                        this.$appRequest.post({
                            data: l({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : (e.handleSearchType(), e.$utils.showToast("收藏成功"));
                        });
                    },
                    handleNotCollect: function() {
                        var e = this, t = {
                            method: "jy217_flex203",
                            acc3k0: this.acc3k0
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : (e.handleSearchType(), e.$utils.showToast("取消收藏成功"));
                        });
                    }
                }
            };
            t.default = d;
        }).call(this, a(2).default, a(1).default);
    },
    2810: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2811), c = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = c.a;
    },
    2811: function(e, t, a) {}
}, [ [ 2804, "common/runtime", "common/vendor" ] ] ]);