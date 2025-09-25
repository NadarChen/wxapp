require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/showResume/myResume" ], {
    1948: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var c = a(n(1949));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(c.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1949: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1950), c = n(1952);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return c[e];
            });
        }(o);
        n(1954);
        var s = n(33), i = Object(s.default)(c.default, a.render, a.staticRenderFns, !1, null, "d0bbba74", null, !1, a.components, void 0);
        i.options.__file = "pages/unitPages/showResume/myResume.vue", t.default = i.exports;
    },
    1950: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1951);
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
    1951: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return c;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                sendInvitedModal: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("components/send-invited-modal/send-invited-modal") ]).then(n.bind(null, 3573));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var c = function() {
            var e = this, t = (e.$createElement, e._self._c, e.jobIntent && e.jobIntent.length > 0), n = t ? e.__map(e.jobIntent, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g1: t.acc034 ? e.$utils.getLableByValue("ACC034", t.acc034) : null
                };
            }) : null, a = !e.jobIntent || e.jobIntent.length < 1, c = e.cc25List && e.cc25List.length > 0, o = c ? e.__map(e.cc25List, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g4: e.$utils.htmlDecode2(t.acc251)
                };
            }) : null, s = e.cc25List && 0 == e.cc25List.length, i = e.resumeInfo.cc26List && e.resumeInfo.cc26List.length > 0, r = e.resumeInfo.cc26List && 0 == e.resumeInfo.cc26List.length, u = e.resumeInfo.cc24List && e.resumeInfo.cc24List.length > 0, l = u ? e.__map(e.resumeInfo.cc24List, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g9: e.$utils.getLableByValue("ACC241", t.acc241),
                    g10: e.$utils.getLableByValue("ACC242", t.acc242),
                    g11: e.$utils.getLableByValue("ACC242", t.acc243),
                    g12: e.$utils.getLableByValue("ACC242", t.acc244)
                };
            }) : null, m = e.resumeInfo.cc24List && 0 == e.resumeInfo.cc24List.length, f = null != e.resumeInfo.acc209 ? e.$utils.htmlDecode(e.resumeInfo.acc209) : null, h = String(e.company.aab001), d = String(e.company.aab001);
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    l0: n,
                    g2: a,
                    g3: c,
                    l1: o,
                    g5: s,
                    g6: i,
                    g7: r,
                    g8: u,
                    l2: l,
                    g13: m,
                    g14: f,
                    m0: h,
                    m1: d
                }
            });
        }, o = !1, s = [];
        c._withStripped = !0;
    },
    1952: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1953), c = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = c.a;
    },
    1953: function(e, t, n) {
        "use strict";
        (function(e, a) {
            var c = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = c(n(11));
            function s(e, t) {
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
                    t % 2 ? s(Object(n), !0).forEach(function(t) {
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var r = {
                data: function() {
                    return {
                        imgSrc: this.$baseImgSrc,
                        showImage: !1,
                        company: {},
                        addflag: "",
                        resumeInfo: {},
                        baseInfo: {},
                        cc25List: [],
                        jobIntent: [],
                        acc200: "",
                        acc200s: "",
                        acb230: "",
                        acc300: "",
                        acb213: "",
                        acb210: "",
                        ycc301: "",
                        showButtom: "",
                        isApply: !0,
                        message: "",
                        showCollection: !1,
                        acb231: "",
                        acc04v: "",
                        acb330: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "2",
                            acz01t: "5"
                        },
                        pageType: ""
                    };
                },
                onLoad: function(t) {
                    t.showButtom && (this.showButtom = t.showButtom), this.pageType = t.type, t.acc04v && (this.acc04v = t.acc04v), 
                    t.acb330 && (this.acb330 = t.acb330), this.company = e.getStorageSync("userInfo");
                    var n = JSON.parse(decodeURIComponent(t.item));
                    console.log(n), this.setResumeBaseInfo(n);
                },
                computed: {
                    aac003: function() {
                        return this.resumeInfo.perInf ? this.resumeInfo.perInf.aac003 : "";
                    },
                    aae159: function() {
                        return (this.resumeInfo.perInf ? this.resumeInfo.perInf.aae159 : "") || "--";
                    },
                    acb501: function() {
                        return (this.resumeInfo.perInf ? this.resumeInfo.perInf.acb501 : "") || "--";
                    }
                },
                methods: {
                    toWebView: function() {
                        var e = {
                            isCompany: !0,
                            aac001: this.resumeInfo.aac001,
                            aab001: this.company.aab001,
                            commInfo: {
                                about: {
                                    resumInfo: this.resumeInfo
                                }
                            }
                        };
                        this.$outerNeed.toOpenUimPage(this, e);
                    },
                    previewImage: function(e) {
                        a.previewImage({
                            urls: [ this.resumeInfo.imgUrl ],
                            current: this.resumeInfo.imgUrl
                        });
                    },
                    open: function() {
                        this.isApply ? this.$refs.modal.open() : this.$utils.showToast(this.message);
                    },
                    openRefuse: function() {
                        this.$refs.refuse.open();
                    },
                    updateCc30: function() {
                        var e = this, t = {
                            method: "updateCc30ByYcc301",
                            yae100: "10"
                        };
                        t.acc300 = this.acc300, t.ycc301Type = "1", this.$utils.request(t, function(t) {
                            "-1" !== t.code || e.$utils.showToast("调用服务异常");
                        });
                    },
                    setResumeBaseInfo: function(e) {
                        this.resumeInfo.acc200 = e.acc200, this.resumeInfo.aac001 = e.aac001, this.resumeInfo.acc300 = e.acc300, 
                        this.acc300 = e.acc300, this.resumeInfo.aac003 = e.aac003, this.resumeInfo.age = (e.age ? e.age : "--") + "岁", 
                        this.resumeInfo.acb225 = e.acb225, this.resumeInfo.aae159 = e.aae159 ? e.aae159 : "-", 
                        this.resumeInfo.aca112 = e.aca112, this.resumeInfo.acb202 = e.acb202 ? e.acb202 : "-", 
                        this.resumeInfo.acb469 = e.acb469 ? this.$utils.getLableByValue("ACB469", e.acb469) : "-", 
                        this.resumeInfo.acc034 = e.acc034 ? this.$utils.getLableByValue("ACC034", e.acc034) : "-", 
                        this.resumeInfo.acc209 = e.acc209, this.getResumeDetail();
                    },
                    getResumeDetail: function(t) {
                        var n = this, a = {};
                        a.method = 1 == this.pageType ? "jy202_hrm119_2" : "jy202_hrm119_1", a.aac001 = this.resumeInfo.aac001, 
                        a.acc200 = this.resumeInfo.acc200, this.$appRequest.post({
                            url: "",
                            data: i(i({}, a), {}, {
                                isJq: !0,
                                jqFilterFlag: "1"
                            })
                        }).then(function(t) {
                            try {
                                if (console.log("res", t), -1 == t.code) return void n.$utils.commonTipsModel(t.message ? t.message : "查询出错，请联系管理员！");
                                var a = t.resumeMap || {};
                                if (!a.baseInfo) return void n.$utils.showToast("简历信息不完整");
                                n.cz29Param.acz01u = a.baseInfo.acc200, n.cz29Param.acz01w = a.baseInfo.acc200, 
                                n.cz29Param.acz01v = a.baseInfo.acc201, n.cz29Param.acz01q = e.getStorageSync("userInfo").aab001, 
                                n.cz29Param.acz01r = e.getStorageSync("userInfo").aab004, n.cz29Param.acz01s = "10", 
                                n.cz29Param.acz01x = "查看简历", n.$appStorage.addFootprint(n, n.cz29Param), n.resumeInfo.acb225 = a.baseInfo.aac067 ? a.baseInfo.aac067 : "-", 
                                n.resumeInfo.aae159 = a.baseInfo.aae159 ? a.baseInfo.aae159 : "-", a.baseInfo.aae707 ? n.resumeInfo.imgUrl = n.$previewUrl + a.baseInfo.aae707 : "1" == a.baseInfo.aac004 ? n.resumeInfo.imgUrl = n.$baseImgSrc + "/static/images/head1.png" : n.resumeInfo.imgUrl = n.$baseImgSrc + "/static/images/head0.png", 
                                n.baseInfo = a.baseInfo, n.resumeInfo.aac011_desc = n.baseInfo.aac011 ? n.$utils.getLableByValue("AAC011", n.baseInfo.aac011) : "学历未知", 
                                n.resumeInfo.acc217_desc = n.baseInfo.acc217 ? n.$utils.getLableByValue("ACC217", n.baseInfo.acc217) : "未知经验", 
                                n.baseInfo.age && (n.resumeInfo.age = n.baseInfo.age + "岁"), n.jobIntent = a.jobIntent, 
                                n.resumeInfo.cc24List = a.language, n.cc25List = a.workExperience, n.resumeInfo.cc26List = a.eduExperience, 
                                n.resumeInfo.cc27List = a.trainExperience, n.getCollection(), n.$forceUpdate();
                            } catch (e) {
                                n.$utils.commonTipsModel("查询出错，请联系管理员！");
                            }
                        });
                    },
                    doSendRefuse: function(e) {
                        var t = this;
                        e.aab004 = this.company.aab004;
                        var n = {
                            method: "jy201_hrm108"
                        };
                        n.aac001 = this.resumeInfo.aac001, n.acc200 = this.resumeInfo.acc200, n.acc300 = this.acc300, 
                        n.acc676 = "3", n.acc302 = e.acb221, n = Object.assign(n, e), this.$appRequest.post({
                            data: n
                        }).then(function(e) {
                            try {
                                if ("-1" == e.code) return void t.$utils.showToast(e.message ? e.message : "调用服务异常");
                                t.$utils.showToast("拒绝成功"), t.cz29Param.acz01s = "13", t.$appStorage.addFootprint(t, t.cz29Param);
                            } catch (e) {
                                t.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    doSendInvited: function(e) {
                        this.sendInvited(e);
                    },
                    sendInvited: function(e) {
                        var t = this;
                        this.acc300 ? e.method = "jy201_hrm100" : e.method = "jy201_hrm101", e.aab095 = "0", 
                        e.aab001 = this.company.aab001, e.aab004 = this.company.aab004, e.acc200 = this.resumeInfo.acc200, 
                        e.aac001 = this.resumeInfo.aac001, e.acc300 = this.resumeInfo.acc300, e.acc04v = this.acc04v, 
                        e.acb330 = this.acb330, this.$appRequest.post({
                            data: i(i({}, e), {}, {
                                isJq: !0
                            })
                        }).then(function(e) {
                            try {
                                if (-1 == e.code) return void t.$utils.commonTipsModel(e.message ? e.message : "请求出错，请联系管理员！");
                                t.$utils.commonTipsModel("邀请成功"), t.cz29Param.acz01s = "12", t.$appStorage.addFootprint(t, t.cz29Param);
                            } catch (e) {
                                t.$utils.commonTipsModel("请求出错，请联系管理员！");
                            }
                        });
                    },
                    getCollection: function() {
                        var e = this, t = {
                            method: "jy201_hrm120_1"
                        };
                        t.aab001 = this.company.aab001, t.acc200 = this.resumeInfo.acc200, t.pageSize = 5, 
                        t.pageNumber = 1, this.$appRequest.post({
                            data: i(i({}, t), {}, {
                                isJq: !0
                            })
                        }).then(function(t) {
                            try {
                                if (-1 == t.code) return void e.$utils.commonTipsModel(t.message ? t.message : "查询出错，请联系管理员！");
                                t.pageBean.list && t.pageBean.list.length > 0 ? e.acb230 = t.pageBean.list[0].acb230 : e.acb230 = "";
                            } catch (t) {
                                e.$utils.commonTipsModel("查询出错，请联系管理员！");
                            }
                        });
                    },
                    fnCollect: function() {
                        this.acb230 ? this.delCollection() : this.showCollectionWin();
                    },
                    showCollectionWin: function() {
                        this.acb231 = "", this.showCollection = !0;
                    },
                    closeCollectionWin: function() {
                        this.showCollection = !1;
                    },
                    collectionCancel: function() {
                        this.showCollection = !1;
                    },
                    collection: function() {
                        var e = this, t = {
                            method: "jy201_hrm104"
                        };
                        t.acc200 = this.resumeInfo.acc200, t.aab001 = this.company.aab001, t.acb231 = this.acb231, 
                        this.$appRequest.post({
                            data: i(i({}, t), {}, {
                                isJq: !0
                            })
                        }).then(function(t) {
                            try {
                                if ("-1" == t.code) return void e.$utils.showToast(t.message ? t.message : "请求错误！");
                                e.getCollection(), e.showCollection = !1, e.$utils.showToast("收藏成功"), e.cz29Param.acz01s = "11", 
                                e.$appStorage.addFootprint(e, e.cz29Param);
                            } catch (e) {}
                        });
                    },
                    delCollection: function() {
                        var e = this, t = {
                            method: "jy201_hrm105"
                        };
                        t.acb230 = this.acb230, this.$appRequest.post({
                            data: t
                        }).then(function(t) {
                            try {
                                if ("-1" == t.code) return void e.$utils.showToast(t.message ? t.message : "请求错误");
                                e.getCollection(), e.$utils.showToast("取消成功");
                            } catch (t) {
                                e.$utils.showToast("请求错误");
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default, n(1).default);
    },
    1954: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1955), c = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = c.a;
    },
    1955: function(e, t, n) {}
}, [ [ 1948, "common/runtime", "common/vendor" ] ] ]);