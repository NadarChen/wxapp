(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/personPages/personCenter/personCenter" ], {
    2372: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2373));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2373: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2374), i = n(2376);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(s);
        n(2378);
        var o = n(33), r = Object(o.default)(i.default, a.render, a.staticRenderFns, !1, null, "57d10f50", null, !1, a.components, void 0);
        r.options.__file = "pagesLhyg/personPages/personCenter/personCenter.vue", t.default = r.exports;
    },
    2374: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2375);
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
    2375: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return o;
        }), n.d(t, "recyclableRender", function() {
            return s;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uSection: function() {
                    return n.e("uview-ui/components/u-section/u-section").then(n.bind(null, 3676));
                },
                uCellGroup: function() {
                    return n.e("uview-ui/components/u-cell-group/u-cell-group").then(n.bind(null, 3716));
                },
                uCellItem: function() {
                    return n.e("uview-ui/components/u-cell-item/u-cell-item").then(n.bind(null, 3723));
                },
                tabBarLgindex: function() {
                    return n.e("components/tabBar-lgindex/tabBar-lgindex").then(n.bind(null, 3697));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(t) {
                e.showPop = !0;
            });
        }, s = !1, o = [];
        i._withStripped = !0;
    },
    2376: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2377), i = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = i.a;
    },
    2377: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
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
            function o(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var r = {
                data: function() {
                    return {
                        aac001PassEmpIng: "",
                        aac001PassOddJobIng: "",
                        aab001PassEmpIng: "",
                        baseInfo: {},
                        showPop: !1,
                        radiovalue: "",
                        pic: this.$baseImgSrc + "/lhygStatic/images/index/ic_portrait.png",
                        itemList: [],
                        empItemList: [ {
                            itemName: "单位信息维护",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pages/unitPages/unitCenter/unitInfo"
                        }, {
                            itemName: "扫码接单",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_scan.png",
                            imgwidth: "40",
                            imgHeight: "40",
                            toPage: "scan"
                        }, {
                            itemName: "找雇员",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_scan.png",
                            imgwidth: "40",
                            imgHeight: "40",
                            toPage: "/pagesLhyg/findEmployees/findEmployees"
                        }, {
                            itemName: "服务满意度评价",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pagesLhyg/pagesZg/evaluation/index"
                        }, {
                            itemName: "我的收藏",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_collect.png",
                            promptCount: "5",
                            toPage: "/pagesLhyg/pagesZg/orderManage/wdsc"
                        }, {
                            itemName: "我的足迹",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_help.png",
                            toPage: "/pagesLhyg/personPages/personCenter/myFootSteps"
                        }, {
                            itemName: "账号管理",
                            imgSrc: this.$baseImgSrc + "/static/images/ic_set.png",
                            toPage: "/pages/setting/setting"
                        } ],
                        oddJobItemList: [ {
                            itemName: "个人信息维护",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pages/personPages/personInfo/personInfo"
                        }, {
                            itemName: "我的意向",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pagesLhyg/pagesZh/intention/intention"
                        }, {
                            itemName: "我的收藏",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_collect.png",
                            promptCount: "5",
                            toPage: "/pagesLhyg/pagesZh/wdsc/index"
                        }, {
                            itemName: "服务满意度评价",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pagesLhyg/pagesZh/evaluation/indexZh"
                        }, {
                            itemName: "维权记录",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_feedback.png",
                            toPage: "/pagesLhyg/workSheet/problemFeedback/rightsProtectionRecords"
                        }, {
                            itemName: "我的足迹",
                            imgSrc: this.$baseImgSrc + "/lhygStatic/images/personCenter/ic_help.png",
                            toPage: "/pagesLhyg/personPages/personCenter/myFootSteps"
                        }, {
                            itemName: "线下零工管理",
                            imgSrc: this.$baseImgSrc + "/static/images/ic_set.png",
                            toPage: "/pagesLhyg/offlineOddJobs/offlineOddJobs"
                        }, {
                            itemName: "账号管理",
                            imgSrc: this.$baseImgSrc + "/static/images/ic_set.png",
                            toPage: "/pages/setting/setting"
                        } ]
                    };
                },
                onLoad: function() {
                    var t, n;
                    this.baseInfo = e.getStorageSync("userInfo"), this.baseInfo.aae005 = null === (t = e.getStorageSync("userInfo")) || void 0 === t || null === (n = t.naturalBo) || void 0 === n ? void 0 : n.mobile, 
                    this.baseInfo.aac001 ? this.itemList = this.oddJobItemList : this.baseInfo.aab001 && (this.itemList = this.empItemList), 
                    this.getUserDetail();
                },
                methods: {
                    getUserDetail: function() {
                        var e = this, t = {};
                        this.baseInfo.aac001 && (t = {
                            method: "jy202_hrm120",
                            aac001: this.baseInfo.aac001
                        }), this.baseInfo.aab001 && (t = {
                            method: "jy202_hrm111",
                            aab001: this.baseInfo.aab001
                        }), this.$appRequest.post({
                            data: o({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            var n = t.ac01VO || t.ab01VO;
                            n && "{}" != JSON.stringify(n) ? e.baseInfo = o(o({}, e.baseInfo), n) : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    toWdpjPerson: function() {
                        this.$utils.navigateTo("/pagesLhyg/pagesZh/evaluation/indexZh");
                    },
                    toWdpjCompany: function() {
                        this.$utils.navigateTo("/pagesLhyg/pagesZg/evaluation/index");
                    },
                    toTdwd: function() {
                        this.$utils.navigateTo("/pagesLhyg/pagesZg/orderManage/tdwd");
                    },
                    toTdjl: function() {
                        this.$utils.navigateTo("/pagesLhyg/pagesZh/workSheetManage/tdjl");
                    },
                    fnLoginOut: function() {
                        var t = this;
                        this.$utils.showModal("提示", "是否确定退出登录", !0, function(n) {
                            e.removeStorageSync("userInfo"), t.$utils.navigateTo("/pages/personPages/personCenter/personCenter");
                        }, function(e) {});
                    },
                    cellChange: function(e, t) {
                        "scan" == e.toPage ? this.scan() : this.$utils.navigateTo(e.toPage);
                    },
                    scan: function() {
                        var t = this;
                        this.$utils.scan().then(function(n) {
                            if (n.result) {
                                var a = JSON.parse(n.result), i = "是否确认接单此人？姓名：" + a.aac003;
                                a.method = "jy217_flex159", a.acb2b3 = t.baseInfo.aac001 ? t.baseInfo.aac001 : t.baseInfo.aab001, 
                                a.acb2b4 = t.baseInfo.aac003 ? t.baseInfo.aac003 : t.baseInfo.aab004, t.$utils.showModal("提示", i, !0, function(n) {
                                    t.$appRequest.post({
                                        data: o({}, a),
                                        loadStyle: !0
                                    }).then(function(n) {
                                        -1 == n.code ? t.$utils.commonTipsModel(n.message) : e.showModal({
                                            content: "接单成功",
                                            showCancel: !1,
                                            success: function(e) {
                                                e.confirm;
                                            }
                                        });
                                    });
                                }, function(e) {});
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default);
    },
    2378: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2379), i = n.n(a);
        for (var s in a) [ "default" ].indexOf(s) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(s);
        t.default = i.a;
    },
    2379: function(e, t, n) {}
}, [ [ 2372, "common/runtime", "common/vendor" ] ] ]);