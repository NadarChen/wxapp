require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/oddJob/oddJob" ], {
    1619: function(t, a, e) {
        "use strict";
        (function(t, a) {
            var n = e(4);
            e(26), n(e(25));
            var i = n(e(1620));
            t.__webpack_require_UNI_MP_PLUGIN__ = e, a(i.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    1620: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1621), i = e(1623);
        for (var c in i) [ "default" ].indexOf(c) < 0 && function(t) {
            e.d(a, t, function() {
                return i[t];
            });
        }(c);
        e(1625);
        var r = e(33), o = Object(r.default)(i.default, n.render, n.staticRenderFns, !1, null, "6c5f1a34", null, !1, n.components, void 0);
        o.options.__file = "pages/personPages/oddJob/oddJob.vue", a.default = o.exports;
    },
    1621: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1622);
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
    1622: function(t, a, e) {
        "use strict";
        var n;
        e.r(a), e.d(a, "render", function() {
            return i;
        }), e.d(a, "staticRenderFns", function() {
            return r;
        }), e.d(a, "recyclableRender", function() {
            return c;
        }), e.d(a, "components", function() {
            return n;
        });
        try {
            n = {
                uTabs: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-tabs/u-tabs") ]).then(e.bind(null, 3404));
                },
                ytNone: function() {
                    return e.e("components/yt-none/yt-none").then(e.bind(null, 3355));
                },
                uImage: function() {
                    return e.e("uview-ui/components/u-image/u-image").then(e.bind(null, 3145));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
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
        var i = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(a) {
                t.showScreen = !1;
            });
        }, c = !1, r = [];
        i._withStripped = !0;
    },
    1623: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1624), i = e.n(n);
        for (var c in n) [ "default" ].indexOf(c) < 0 && function(t) {
            e.d(a, t, function() {
                return n[t];
            });
        }(c);
        a.default = i.a;
    },
    1624: function(t, a, e) {
        "use strict";
        (function(t) {
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var e = {
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgSrc,
                        currentTab: 0,
                        page_type: "1",
                        currentNav: 0,
                        tagCurrent: 0,
                        tabList: [ {
                            name: "招聘会"
                        }, {
                            name: "岗位"
                        } ],
                        fairNav: [ {
                            name: "全部"
                        }, {
                            name: "现场招聘会"
                        }, {
                            name: "网络招聘会"
                        } ],
                        fairNav2: [ {
                            name: "全部"
                        }, {
                            name: "扶贫招聘会"
                        }, {
                            name: "高校毕业生巡回招聘会"
                        }, {
                            name: "灵活用工招聘会"
                        } ],
                        jobTabList: [ {
                            name: "推荐"
                        } ],
                        fairList: [],
                        currentPage: "1",
                        pageSize: "8",
                        pageTotal: 0,
                        ycb336: 0,
                        ycb341: 0,
                        showNone: !1,
                        showScreen: !1,
                        keyword: "",
                        jobList: [],
                        acb211: "",
                        city: "",
                        zwlb: "",
                        gzxz: "",
                        gzjy: "",
                        xl: "",
                        acb21l: "",
                        acb21h: "",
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
                        } ]
                    };
                },
                methods: {
                    clickTab: function(t) {
                        this.currentTab != t && (this.page_type = t + 1, this.currentPage = 1, this.pageTotal = 0, 
                        this.currentTab = t, this.currentNav = 0, 0 == t ? (this.ycb336 = 0, this.fairList = [], 
                        this.fnQueryJobFairList()) : (this.jobList = [], this.fnQueryJobList()));
                    },
                    clickNav: function(t) {
                        this.currentNav = t, this.ycb336 != t && (this.ycb336 = t, this.currentPage = "1", 
                        this.pageTotal = "0", this.fairList = [], this.fnQueryJobFairList());
                    },
                    clickTags: function(t) {
                        this.tagCurrent = t, this.ycb341 != t && (this.ycb341 = t, this.currentPage = "1", 
                        this.pageTotal = "0", this.fairList = [], this.fnQueryJobFairList());
                    },
                    clickJobTab: function(t) {
                        this.current != t && (this.current = t, this.currentPage = 1, this.pageTotal = 0, 
                        this.jobList = [], this.fnQueryJobList());
                    },
                    openScreen: function() {
                        this.showScreen = !0;
                    },
                    closeScreen: function(t) {
                        var a = this;
                        this.showScreen = !1, t.length > 0 ? t.forEach(function(t, e) {
                            "acb215" == t.aaa100 ? a.city = t.code : "ycb213" == t.aaa100 ? a.gzxz = t.code : "acc217" == t.aaa100 ? a.gzjy = t.code : "aac011" == t.aaa100 ? a.xl = t.code : "aca111" == t.aaa100 ? a.zwlb = t.code : "acb211" == t.aaa100 ? a.acb211 = t.code : t.acb21l ? a.acb21l = t.acb21l : t.acb21h && (a.acb21h = t.acb21h);
                        }) : (this.city = "", this.gzxz = "", this.gzjy = "", this.xl = "", this.zwlb = "", 
                        this.acb21l = "", this.acb21h = ""), this.current = "0", this.currentPage = 1, this.pageTotal = 0, 
                        this.jobList = [], this.fnQueryJobList();
                    },
                    fnQueryJobFairList: function() {
                        var t = this;
                        this.$appRequest.post({
                            url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "getJobFairListInfo",
                                ycb336: "0" == this.ycb336 ? "" : this.ycb336,
                                ycb341: "3",
                                start: this.currentPage,
                                rows: "8",
                                sort: "3"
                            },
                            loadStyle: !0
                        }).then(function(a) {
                            if (a.data && a.data.resultData && a.data.resultData.data) {
                                var e = a.data.resultData;
                                if ("1" != e.code) return void t.$utils.commonTipsModel(e.msg);
                                t.pageTotal = e.data.pageTotal;
                                var n = JSON.parse(e.data.jobFairList).list;
                                n && n.length > 0 ? (t.showNone = !1, n.forEach(function(a, e) {
                                    a.ycb335 && JSON.parse(a.ycb335).image ? a.imgUrl = "https://117.163.32.61/minifast/upload/downloadFile?fileId=" + JSON.parse(a.ycb335).image : "2" == a.ycb341 ? a.imgUrl = t.$baseImgSrc + "/static/images/graduate_banner.png" : "1" == a.ycb336 ? a.imgUrl = t.$baseImgSrc + "/static/images/jobfair_addr.png" : a.imgUrl = t.$baseImgSrc + "/static/images/jobfair_net.png", 
                                    a.jobfair_date = a.acb333 + "至" + a.acb334;
                                }), t.fairList = t.fairList.concat(n), t.currentPage++) : t.showNone = !0;
                            }
                        });
                    },
                    fnQuery: function() {
                        this.current = "0", this.currentPage = 1, this.pageTotal = 0, this.jobList = [], 
                        this.fnQueryJobList();
                    },
                    fnQueryJobList: function() {
                        var t = this;
                        t.$appRequest.post({
                            url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "getRecommendJobList",
                                currentPage: t.currentPage,
                                pageSize: t.pageSize,
                                keyword: t.keyword,
                                acb211: t.acb211 ? t.acb211 : "3",
                                acb215: t.city ? t.city : "",
                                ycb213: t.gzxz ? t.gzxz : "",
                                acc217: t.gzjy ? t.gzjy : "",
                                aac011: t.xl ? t.xl : "",
                                aca111: t.zwlb ? t.zwlb : "",
                                acb21l: t.acb21l ? t.acb21l : "",
                                acb21h: t.acb21h ? t.acb21h : ""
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
                    dealData: function(t) {
                        if (t.slary = this.$utils.formatSalary(t.acb21l, t.acb21h), t.portrait && "null" != t.portrait) {
                            var a = t.portrait.substr(t.portrait.indexOf("=") + 1, t.portrait.length);
                            t.companyLogo = this.$downLoadImgSrc + "?fileId=" + a;
                        } else t.companyLogo = this.$baseImgSrc + "/static/images/ic_company3.png";
                        return t.acb214 && "null" != t.acb214 ? (t.tags = t.acb214.split(","), t.tags.length > 4 && (t.tags = t.tags.splice(0, 4))) : t.tags = [ "福利面议" ], 
                        t.acb217 && (t.acb217 = t.acb217.substr(6)), t.aab022_dsc = t.aab022_dsc && "null" != t.aab022_dsc && "undefined" != t.aab022_dsc ? t.aab022_dsc : "其他行业", 
                        t.aab056_dsc = t.aab056_dsc && "null" != t.aab056_dsc && "undefined" != t.aab056_dsc ? t.aab056_dsc : "规模未知", 
                        t.aab019_dsc = t.aab019_dsc && "null" != t.aab019_dsc && "undefined" != t.aab019_dsc ? t.aab019_dsc : "企业", 
                        t;
                    },
                    addMore: function() {
                        this.currentPage > this.pageTotal ? this.$utils.showToast("没有更多数据了") : "1" == this.page_type ? this.fnQueryJobFairList() : this.fnQueryJobList();
                    },
                    fnJobFairDetal: function(t, a) {
                        this.$utils.navigateTo("/pages/find/jobFairDetail/jobFairDetail?acb330=" + t + "&ycb336=" + a);
                    },
                    fnJobDetail: function(a) {
                        t.navigateTo({
                            url: "/pages/find/jobDetail/jobDetail?acb210=" + a
                        });
                    },
                    fnToCompanyInfo: function(t) {
                        this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + t);
                    }
                },
                onLoad: function() {
                    this.fnQueryJobFairList();
                }
            };
            a.default = e;
        }).call(this, e(2).default);
    },
    1625: function(t, a, e) {
        "use strict";
        e.r(a);
        var n = e(1626), i = e.n(n);
        for (var c in n) [ "default" ].indexOf(c) < 0 && function(t) {
            e.d(a, t, function() {
                return n[t];
            });
        }(c);
        a.default = i.a;
    },
    1626: function(t, a, e) {}
}, [ [ 1619, "common/runtime", "common/vendor" ] ] ]);