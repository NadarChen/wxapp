require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/shareEmployManage/agreementFiling" ], {
    2165: function(t, a, e) {
        "use strict";
        (function(t, a) {
            var i = e(4);
            e(26), i(e(25));
            var n = i(e(2166));
            t.__webpack_require_UNI_MP_PLUGIN__ = e, a(n.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    2166: function(t, a, e) {
        "use strict";
        e.r(a);
        var i = e(2167), n = e(2169);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return n[t];
            });
        }(s);
        e(2171);
        var c = e(33), o = Object(c.default)(n.default, i.render, i.staticRenderFns, !1, null, null, null, !1, i.components, void 0);
        o.options.__file = "pages/unitPages/shareEmployManage/agreementFiling.vue", a.default = o.exports;
    },
    2167: function(t, a, e) {
        "use strict";
        e.r(a);
        var i = e(2168);
        e.d(a, "render", function() {
            return i.render;
        }), e.d(a, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), e.d(a, "recyclableRender", function() {
            return i.recyclableRender;
        }), e.d(a, "components", function() {
            return i.components;
        });
    },
    2168: function(t, a, e) {
        "use strict";
        var i;
        e.r(a), e.d(a, "render", function() {
            return n;
        }), e.d(a, "staticRenderFns", function() {
            return c;
        }), e.d(a, "recyclableRender", function() {
            return s;
        }), e.d(a, "components", function() {
            return i;
        });
        try {
            i = {
                uSteps: function() {
                    return e.e("uview-ui/components/u-steps/u-steps").then(e.bind(null, 3524));
                },
                uInput: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-input/u-input") ]).then(e.bind(null, 3210));
                },
                ytNone: function() {
                    return e.e("components/yt-none/yt-none").then(e.bind(null, 3355));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                },
                miniWorkType: function() {
                    return e.e("components/mini-workType/mini-workType").then(e.bind(null, 3545));
                },
                uCalendar: function() {
                    return e.e("uview-ui/components/u-calendar/u-calendar").then(e.bind(null, 3217));
                },
                uButton: function() {
                    return e.e("uview-ui/components/u-button/u-button").then(e.bind(null, 3283));
                },
                uPopup: function() {
                    return e.e("uview-ui/components/u-popup/u-popup").then(e.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            var t = this, a = (t.$createElement, t._self._c, t.limitList.length), e = t.stepList.length, i = t.stepList.length, n = !t.SearchcompanyList || 0 == t.SearchcompanyList.length, s = t.__map(t.SearchcompanyList, function(a, e) {
                return {
                    $orig: t.__get_orig(a),
                    g4: a.aab022 ? t.$utils.getLableByValue("AAB022", a.aab022) : null
                };
            });
            t._isMounted || (t.e0 = function(a) {
                t.aae030Show = !0;
            }, t.e1 = function(a) {
                t.aae031Show = !0;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: a,
                    g1: e,
                    g2: i,
                    g3: n,
                    l0: s
                }
            });
        }, s = !1, c = [];
        n._withStripped = !0;
    },
    2169: function(t, a, e) {
        "use strict";
        e.r(a);
        var i = e(2170), n = e.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return i[t];
            });
        }(s);
        a.default = n.a;
    },
    2170: function(t, a, e) {
        "use strict";
        (function(t) {
            var i = e(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var n = i(e(11));
            function s(t, a) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    a && (i = i.filter(function(a) {
                        return Object.getOwnPropertyDescriptor(t, a).enumerable;
                    })), e.push.apply(e, i);
                }
                return e;
            }
            function c(t) {
                for (var a = 1; a < arguments.length; a++) {
                    var e = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? s(Object(e), !0).forEach(function(a) {
                        (0, n.default)(t, a, e[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : s(Object(e)).forEach(function(a) {
                        Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a));
                    });
                }
                return t;
            }
            var o = {
                onLoad: function(a) {
                    this.company = t.getStorageSync("userInfo"), a.cc3mInfo && (this.cc3mInfo = JSON.parse(decodeURIComponent(a.cc3mInfo)), 
                    this.dataList.push(this.cc3mInfo), this.init()), this.modalType = a.modalType, "1" == this.modalType && (this.stepList = [ {
                        name: "富余劳动力人员信息"
                    }, {
                        name: "签约记录"
                    }, {
                        name: "续签协议信息"
                    } ], this.searchLimit(this.cc3mInfo.acb610));
                },
                mounted: function() {
                    this.initDate();
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        stepCurrent: 0,
                        status: "loadmore",
                        stepList: [ {
                            name: "富余劳动力人员信息"
                        }, {
                            name: "单位信息"
                        }, {
                            name: "协议信息"
                        } ],
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#666666",
                            textAlign: "right"
                        },
                        cc3mInfo: {},
                        show: !1,
                        SearchcompanyList: [],
                        aae031Show: !1,
                        aae030Show: !1,
                        aab001s: "",
                        aab004s: "",
                        aac002: "",
                        aac003: "",
                        aac004: "",
                        aac004_dsc: "",
                        aae005: "",
                        aab998: "",
                        aab004: "",
                        aab001: "",
                        aab022_dsc: "",
                        aab022: "",
                        aab502: "",
                        aab013: "",
                        acb603: "",
                        acb603Desc: "",
                        acb00x: "",
                        maxDate: "",
                        aae031: "",
                        aae030: "",
                        minDate: "",
                        aae013: "",
                        dataList: [],
                        modalType: !0,
                        acb2b3: "",
                        acb2b4: "",
                        acb00xs: "",
                        acb603Descs: "",
                        aae030s: "",
                        aae031s: "",
                        acb00y: "",
                        acb00z: "",
                        limitList: []
                    };
                },
                watch: {},
                methods: {
                    searchCompany: function() {
                        var t = this;
                        if ("" == this.aab004 || null == this.aab004) this.$utils.showToast("请输入单位名称"); else {
                            var a = {};
                            this.SearchcompanyList = [], a.method = "jy201_hrm501_1", a.aab004 = this.aab004, 
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(a) {
                                try {
                                    if ("-1" == a.code) return void t.$utils.commonTipsModel(a.message ? a.message : "请求异常！");
                                    t.SearchcompanyList = a.ab01List || [], t.show = !0;
                                } catch (a) {
                                    t.$utils.commonTipsModel("调用服务异常");
                                }
                            }).catch(function(t) {});
                        }
                    },
                    searchLimit: function(t) {
                        var a = this;
                        this.limitList = [];
                        var e = {
                            method: "jy217_flex250",
                            acb610: t
                        };
                        this.$appRequest.post({
                            data: e
                        }).then(function(t) {
                            try {
                                if ("-1" == t.code) return void a.$utils.commonTipsModel(t.message ? t.message : "请求异常！");
                                var e = t.cb61_1List;
                                a.limitList = e, a.limitList.forEach(function(t) {
                                    t.aae163 && (t.aae163 = a.$utils.dateFormats("YYYY-mm-dd", new Date(t.aae163))), 
                                    t.aae030 && (t.aae030 = a.$utils.dateFormats("YYYY-mm-dd", new Date(t.aae030))), 
                                    t.aae031 && (t.aae031 = a.$utils.dateFormats("YYYY-mm-dd", new Date(t.aae031)));
                                });
                            } catch (t) {
                                a.$utils.commonTipsModel("调用服务异常");
                            }
                        }).catch(function(t) {});
                    },
                    init: function() {
                        this.aab001s = this.cc3mInfo.aab001Cc3m, this.aab004s = this.cc3mInfo.aab004Cc3m, 
                        this.aac001 = this.cc3mInfo.aac001, this.aac002 = this.cc3mInfo.aac002, this.aac003 = this.cc3mInfo.aac003, 
                        this.aac004 = this.cc3mInfo.aac004, this.aac004_dsc = this.$utils.getLableByValue("AAC004", this.cc3mInfo.aac004), 
                        this.aae005 = this.cc3mInfo.aae005, this.acb2b3 = this.cc3mInfo.acb2b3, this.acb2b4 = this.cc3mInfo.acb2b4, 
                        this.acb00xs = this.cc3mInfo.acb00x, this.acb603Descs = this.cc3mInfo.acb603Desc, 
                        this.aae030s = this.cc3mInfo.aae030, this.aae031s = this.cc3mInfo.aae031, this.acb00y = this.cc3mInfo.acb00y, 
                        this.acb00z = this.cc3mInfo.acb00z ? this.cc3mInfo.acb00z : 0;
                    },
                    selectedCompany: function(t) {
                        this.aab001 = t.aab001, this.aab004 = t.aab004, this.aab998 = t.aab998, this.aab022 = t.aab022, 
                        this.aab013 = t.aab013, this.aab502 = t.aab502, this.aab022_dsc = this.$utils.getLableByValue("AAB022", t.aab022), 
                        this.show = !1;
                    },
                    changeWorkType: function(t) {
                        this.acb603 = t.aca111, this.acb603Desc = t.aca112, this.acb603Desc = t.aca112;
                    },
                    validateNumAcb00w: function(t) {
                        t && (this.$check.onlyNum(t) || (this.acb00w = ""));
                    },
                    changeAae031: function(t) {
                        if (this.aae030) {
                            var a = new Date(this.aae030);
                            if (new Date(t.result).getTime() < a.getTime()) return void this.$utils.showToast("协议结束日期必须大于等于协议开始日期");
                        }
                        this.aae031 = t.result;
                    },
                    changeAae030: function(t) {
                        if (this.aae031) {
                            var a = new Date(t.result);
                            if (new Date(this.aae031).getTime() < a.getTime()) return void this.$utils.showToast("协议开始日期必须小于等于协议结束日期");
                        }
                        this.aae030 = t.result;
                    },
                    aae013Ready: function() {
                        var a = this;
                        t.createSelectorQuery().select("#editor").context(function(t) {
                            t.context.setContents({
                                html: a.aae013
                            });
                        }).exec();
                    },
                    aae013Change: function(t) {
                        this.aae013 = t.detail.html;
                    },
                    initDate: function() {
                        var t = new Date();
                        this.minDate = this.$utils.dateFormats("YYYY-mm-dd", new Date()), this.maxDate = "".concat(t.getFullYear() + 10, "-").concat(t.getMonth() + 1, "-").concat(t.getDate());
                    },
                    prehandle: function() {
                        this.stepCurrent--;
                    },
                    nexthandle: function() {
                        if (0 == this.stepCurrent) {
                            if (!this.aab001s) return void this.$utils.showToast("原单位信息不能为空");
                            if (!this.aac001 || !this.aac002 || !this.aac003) return void this.$utils.showToast("人员信息不能为空");
                        }
                        if (1 == this.stepCurrent && 0 == this.modalType) {
                            if (!this.aab001) return void this.$utils.showToast("单位编号不能为空");
                            if (!this.aab004) return void this.$utils.showToast("单位名称不能为空");
                        }
                        this.stepCurrent++;
                    },
                    handleSave: function() {
                        var t = this;
                        if (this.acb603) if (this.acb603Desc) if (this.acb00x) if (this.aae030) if (this.aae031) if (this.aae013) if (null != this.aae013 && this.aae013.length > 300) this.$utils.showToast("备注信息字数不能超过300！"); else {
                            this.saveDisabled = !0;
                            var a = {
                                aab998: this.aab998,
                                acb2b3: this.aab001,
                                acb2b4: this.aab004,
                                aab022: this.aab022,
                                aab013: this.aab013,
                                aab502: this.aab502,
                                aab001: this.aab001s,
                                aab004: this.aab004s,
                                aac001: this.aac001,
                                aac002: this.aac002,
                                aac003: this.aac003,
                                aac004: this.aac004,
                                aae005: this.aae005,
                                acb603: this.acb603,
                                acb603Desc: this.acb603Desc,
                                acb00x: this.acb00x,
                                aae030: this.aae030,
                                aae031: this.aae031,
                                aae013: this.aae013
                            };
                            0 == this.modalType ? (a.acb2b3 = this.aab001, a.acb2b4 = this.aab004, a.method = "jy217_flex247") : a.method = "jy217_flex248", 
                            a.cc3mListJson = JSON.stringify(this.dataList), this.$appRequest.post({
                                data: c({}, a),
                                loadStyle: !0
                            }).then(function(a) {
                                try {
                                    if (-1 == a.code) return t.saveDisabled = !1, void t.$utils.commonTipsModel(a.message ? a.message : "请求异常！");
                                    t.$utils.showModal("提示", "协议签订成功", !1, function(a) {
                                        t.$utils.navigateTo("/pages/unitPages/shareEmployManage/shareEmployManage");
                                    }, function(t) {});
                                } catch (a) {
                                    t.$utils.commonTipsModel("请求异常！");
                                }
                            });
                        } else this.$utils.showToast("备注信息不能为空"); else this.$utils.showToast("协议结束时间不能为空"); else this.$utils.showToast("协议开始时间不能为空"); else this.$utils.showToast("平均月薪不能为空"); else this.$utils.showToast("岗位名称不能为空"); else this.$utils.showToast("岗位类型不能为空");
                    }
                }
            };
            a.default = o;
        }).call(this, e(2).default);
    },
    2171: function(t, a, e) {
        "use strict";
        e.r(a);
        var i = e(2172), n = e.n(i);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return i[t];
            });
        }(s);
        a.default = n.a;
    },
    2172: function(t, a, e) {}
}, [ [ 2165, "common/runtime", "common/vendor" ] ] ]);