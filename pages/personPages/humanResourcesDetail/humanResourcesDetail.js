require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/humanResourcesDetail/humanResourcesDetail" ], {
    1676: function(t, a, e) {
        "use strict";
        (function(t, a) {
            var n = e(4);
            e(26), n(e(25));
            var o = n(e(1677));
            t.__webpack_require_UNI_MP_PLUGIN__ = e, a(o.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    1677: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1678), o = e(1680);
        for (var s in o) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return o[t];
            });
        }(s);
        e(1682);
        var i = e(33), r = Object(i.default)(o.default, n.render, n.staticRenderFns, !1, null, "6bbb8786", null, !1, n.components, void 0);
        r.options.__file = "pages/personPages/humanResourcesDetail/humanResourcesDetail.vue", 
        a.default = r.exports;
    },
    1678: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1679);
        e.d(a, "render", function() {
            return n.render;
        }), e.d(a, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), e.d(a, "recyclableRender", function() {
            return n.recyclableRender;
        }), e.d(a, "components", function() {
            return n.components;
        });
    },
    1679: function(t, a, e) {
        "use strict";
        var n;
        e.r(a), e.d(a, "render", function() {
            return o;
        }), e.d(a, "staticRenderFns", function() {
            return i;
        }), e.d(a, "recyclableRender", function() {
            return s;
        }), e.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                uTabs: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-tabs/u-tabs") ]).then(e.bind(null, 3404));
                },
                uInput: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-input/u-input") ]).then(e.bind(null, 3210));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                },
                ytNone: function() {
                    return e.e("components/yt-none/yt-none").then(e.bind(null, 3355));
                },
                uImage: function() {
                    return e.e("uview-ui/components/u-image/u-image").then(e.bind(null, 3145));
                },
                uParse: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-parse/u-parse") ]).then(e.bind(null, 3488));
                },
                screen: function() {
                    return e.e("components/screen/screen").then(e.bind(null, 3418));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(a) {
                t.showScreen = !1;
            });
        }, s = !1, i = [];
        o._withStripped = !0;
    },
    1680: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1681), o = e.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return n[t];
            });
        }(s);
        a.default = o.a;
    },
    1681: function(t, a, e) {
        "use strict";
        Object.defineProperty(a, "__esModule", {
            value: !0
        }), a.default = void 0;
        var n = {
            onLoad: function(t) {
                var a = JSON.parse(decodeURIComponent(t.ab01));
                this.ab01 = a, a.aab092 || (this.showNone2 = !0), this.content = a.aab092;
            },
            onShow: function() {
                this.currentPage = 1, this.pageTotal = 0, this.jobList = [], "0" == this.current ? this.fnQueryJobList() : "1" == this.current ? this.fnQueryNewJobList() : "2" == this.current && this.fnQueryHotJobList();
            },
            data: function() {
                return {
                    baseImgSrc: this.$baseImgSrc,
                    ab01: {},
                    tabCur: 0,
                    navList: [ {
                        name: "职位"
                    }, {
                        name: "委托企业"
                    }, {
                        name: "机构介绍"
                    } ],
                    showNone: !1,
                    jobCur: 0,
                    jobNavList: [ {
                        name: "推荐"
                    }, {
                        name: "最新"
                    }, {
                        name: "最热"
                    } ],
                    showScreen: !1,
                    keyword: "",
                    city: "",
                    zwlb: "",
                    gzxz: "",
                    gzjy: "",
                    xl: "",
                    screenCodeList: [ {
                        title: "工作区域",
                        aaa100: "acb215"
                    }, {
                        title: "工作方式",
                        aaa100: "ycb213"
                    }, {
                        title: "工作经验",
                        aaa100: "acc217"
                    }, {
                        title: "学历要求",
                        aaa100: "aac011"
                    }, {
                        title: "职位类别",
                        aaa100: "aca111"
                    } ],
                    jobList: [],
                    current: 0,
                    currentPage: 1,
                    pageSize: 8,
                    pageTotal: 0,
                    showNone1: !1,
                    unitWord: "",
                    unitList: [],
                    showNone2: !1,
                    content: ""
                };
            },
            methods: {
                tabChange: function(t) {
                    this.tabCur = t, 1 == t && this.fnQueryEntrustCom();
                },
                jobNavChange: function(t) {
                    this.jobCur = t, this.current != t && (this.current = t, this.currentPage = 1, this.pageTotal = 0, 
                    this.jobList = [], "0" == t ? this.fnQueryJobList() : "1" == t ? this.fnQueryNewJobList() : "2" == t && this.fnQueryHotJobList());
                },
                openScreen: function() {
                    this.showScreen = !0;
                },
                closeScreen: function(t) {
                    var a = this;
                    this.showScreen = !1, t.length > 0 ? t.forEach(function(t, e) {
                        "acb215" == t.aaa100 ? a.city = t.code : "ycb213" == t.aaa100 ? a.gzxz = t.code : "acc217" == t.aaa100 ? a.gzjy = t.code : "aac011" == t.aaa100 ? a.xl = t.code : "aca111" == t.aaa100 && (a.zwlb = t.code);
                    }) : (this.city = "", this.gzxz = "", this.gzjy = "", this.xl = "", this.zwlb = ""), 
                    this.jobCur = 0, this.current = "0", this.currentPage = 1, this.pageTotal = 0, this.jobList = [], 
                    this.fnQueryJobList();
                },
                fnQuery: function() {
                    this.jobCur = 0, this.current = "0", this.currentPage = 1, this.pageTotal = 0, this.jobList = [], 
                    this.fnQueryJobList();
                },
                fnQueryJobList: function() {
                    var t = this;
                    this.$appRequest.post({
                        url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            method: "getRecommendJobList",
                            aab001: this.ab01.aab001,
                            currentPage: this.currentPage,
                            pageSize: this.pageSize,
                            keyword: this.keyword,
                            acb215: this.city ? this.city : "",
                            ycb213: this.gzxz ? this.gzxz : "",
                            acc217: this.gzjy ? this.gzjy : "",
                            aac011: this.xl ? this.xl : "",
                            aca111: this.zwlb ? this.zwlb : ""
                        },
                        loadStyle: !0
                    }).then(function(a) {
                        if (a.data && a.data.resultData) {
                            var e = a.data.resultData;
                            if ("1" != e.code) return void t.$utils.commonTipsModel(e.msg);
                            if (e.data.pageTotal) {
                                t.pageTotal = e.data.pageTotal;
                                var n = JSON.parse(e.data.list);
                                n && n.length > 0 ? (t.showNone = !1, n.forEach(function(a, e) {
                                    a = t.dealData(a), t.jobList.push(a);
                                }), t.currentPage++) : t.showNone = !0;
                            } else t.showNone = !0;
                            t.$forceUpdate();
                        }
                    });
                },
                fnQueryNewJobList: function() {
                    var t = this;
                    this.$appRequest.post({
                        url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            method: "getJobList",
                            aab001: t.ab01.aab001,
                            ycb211: "0",
                            aae100: "0",
                            audit_status: "0",
                            overtime: "0",
                            start: t.currentPage,
                            rows: t.pageSize,
                            acb215: ""
                        },
                        loadStyle: !0
                    }).then(function(a) {
                        if (a.data && a.data.resultData) {
                            var e = a.data.resultData;
                            if ("1" != e.code) return void t.$utils.commonTipsModel(e.msg);
                            if (a.data.resultData.data.pageTotal) {
                                t.pageTotal = a.data.resultData.data.pageTotal;
                                var n = JSON.parse(e.data.jobList);
                                n.list && n.list.length > 0 ? (t.showNone = !1, n.list.forEach(function(a, e) {
                                    a = t.dealData(a), t.jobList.push(a);
                                }), t.currentPage++) : t.showNone = !0;
                            } else t.showNone = !0;
                        }
                    });
                },
                fnQueryHotJobList: function() {
                    var t = this;
                    this.$appRequest.post({
                        url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            method: "getHotJobList",
                            aab001: t.ab01.aab001,
                            start: t.currentPage,
                            rows: t.pageSize,
                            acb215: ""
                        },
                        loadStyle: !0
                    }).then(function(a) {
                        if (a.data && a.data.resultData) {
                            var e = a.data.resultData.data;
                            if ("1" != e.code) return void t.$utils.commonTipsModel(e.msg);
                            if (e.pageTotal) {
                                t.pageTotal = e.pageTotal;
                                var n = JSON.parse(e.jobList);
                                n.list && n.list.length > 0 ? (t.showNone = !1, n.list.forEach(function(a, e) {
                                    a = t.dealData(a), t.jobList.push(a);
                                }), t.currentPage++) : t.showNone = !0;
                            } else t.showNone = !0;
                        }
                    });
                },
                dealData: function(t) {
                    if (t.slary = this.$utils.formatSalary(t.acb21l, t.acb21h), t.acb214 && "null" != t.acb214 ? (t.tags = t.acb214.split(","), 
                    t.tags.length > 4 && (t.tags = t.tags.splice(0, 4))) : t.tags = [ "福利面议" ], t.acb217 && (t.acb217 = t.acb217.substr(6)), 
                    t.aab001 = t.aab001a ? t.aab001a : t.aab001, t.aab004 = t.aab004a ? t.aab004a : t.aab004, 
                    t.aab022_dsc = t.aab022_dsca ? t.aab022_dsca : t.aab022_dsc ? t.aab022_dsc : "其他行业", 
                    t.aab056_dsc = t.aab056_dsca ? t.aab056_dsca : t.aab056_dsc ? t.aab056_dsc : "规模未知", 
                    t.aab019_dsc = t.aab019_dsca ? t.aab019_dsca : t.aab019_dsc ? t.aab019_dsc : "企业", 
                    t.portrait = t.portraita ? t.portraita : t.portrait, t.portrait && "null" != t.portrait) {
                        var a = t.portrait.substr(t.portrait.indexOf("=") + 1, t.portrait.length);
                        t.companyLogo = this.$downLoadImgSrc + "?fileId=" + a;
                    } else t.companyLogo = this.$baseImgSrc + "/static/images/ic_company3.png";
                    return t;
                },
                addMore: function() {
                    this.currentPage > this.pageTotal ? this.$utils.commonTipsModel("没有更多数据了") : "0" == this.current ? this.fnQueryJobList() : "1" == this.current ? this.fnQueryNewJobList() : "2" == this.current && this.fnQueryHotJobList();
                },
                fnQueryEntrustCom: function() {
                    var t = this;
                    this.$appRequest.post({
                        url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            method: "queryAb01ListByAab001",
                            aab001: t.ab01.aab001,
                            aab004: t.unitWord,
                            aab095: "0",
                            yae421: "01"
                        },
                        loadStyle: !0
                    }).then(function(a) {
                        if (a.data && a.data.resultData) {
                            t.unitList = [];
                            var e = a.data.resultData.data;
                            if ("1" != e.code) return void t.$utils.commonTipsModel(e.msg);
                            var n = JSON.parse(e.ab01List);
                            n.length > 0 ? (n.forEach(function(a, e) {
                                t.dealData(a);
                            }), t.unitList = n) : t.showNone = !0;
                        }
                    });
                },
                fnJobDetail: function(t) {
                    this.$utils.navigateTo("/pages/personPages/humanResourcesJobDetail/humanResourcesJobDetail?acb210=" + t);
                },
                fnToCompanyInfo: function(t) {
                    this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + t);
                }
            }
        };
        a.default = n;
    },
    1682: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1683), o = e.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(t) {
            e.d(a, t, function() {
                return n[t];
            });
        }(s);
        a.default = o.a;
    },
    1683: function(t, a, e) {}
}, [ [ 1676, "common/runtime", "common/vendor" ] ] ]);