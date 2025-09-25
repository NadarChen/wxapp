(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/companyDetail/companyDetail" ], {
    1056: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var o = n(a(1057));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(o.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1057: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1058), o = a(1060);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return o[e];
            });
        }(i);
        a(1062);
        var c = a(33), s = Object(c.default)(o.default, n.render, n.staticRenderFns, !1, null, "38a911b0", null, !1, n.components, void 0);
        s.options.__file = "pages/find/companyDetail/companyDetail.vue", t.default = s.exports;
    },
    1058: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1059);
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
    1059: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return o;
        }), a.d(t, "staticRenderFns", function() {
            return c;
        }), a.d(t, "recyclableRender", function() {
            return i;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uAvatar: function() {
                    return a.e("uview-ui/components/u-avatar/u-avatar").then(a.bind(null, 3439));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uRate: function() {
                    return a.e("uview-ui/components/u-rate/u-rate").then(a.bind(null, 3276));
                },
                slideTop: function() {
                    return a.e("components/slideTop/slideTop").then(a.bind(null, 3446));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.companyInfo.acb00s_desc && e.companyInfo.acb00s_desc.length > 0), a = t ? e.companyInfo.acb00s_desc.length : null, n = e.$utils.htmlDecode2(e.companyInfo.aab092 || "暂无公司简介"), o = e.companyImgList.length, i = e.interviewAccecc.length, c = i > 0 ? e.interviewAccecc.length : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: a,
                    g2: n,
                    g3: o,
                    g4: i,
                    g5: c
                }
            });
        }, i = !1, c = [];
        o._withStripped = !0;
    },
    1060: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1061), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = o.a;
    },
    1061: function(e, t, a) {
        "use strict";
        (function(e, n) {
            var o = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = o(a(18)), c = {
                data: function() {
                    return {
                        totalList: 0,
                        pageNumber: 1,
                        status: "loadmore",
                        countStart: 0,
                        aab001: "",
                        baseImgUrl: this.$baseImgSrc,
                        interviewAccecc: [],
                        companyInfo: {},
                        companyImgList: [],
                        welfareList: [],
                        current: 0,
                        jobNav: [],
                        jobList: [],
                        currentPage: 1,
                        totalPage: 0,
                        showNone: !0,
                        acb330: "",
                        videoInfo: {},
                        showVideo: !1,
                        videoUrl: "",
                        secondNav: [ {
                            title: "推荐职位",
                            id: "0"
                        }, {
                            title: "最新职位",
                            id: "1"
                        }, {
                            title: "最热职位",
                            id: "2"
                        } ]
                    };
                },
                created: function() {
                    this.jobNav = e.getStorageSync("jobListYJ"), this.jobNav.unshift({
                        aca112: "全部",
                        aca111: ""
                    });
                },
                onLoad: function(e) {
                    e.scene && Object.assign(e, this.getScene(e.scene)), e.q && Object.assign(e, this.getScene(decodeURIComponent(e.q).split("?")[1]));
                    var t = e.aab001;
                    this.acb330 = e.acb330, this.aab001 = t, this.queryComInfo(t), this.queryEvaluate();
                },
                methods: {
                    sanitizeHTML: function(e) {
                        return e ? e.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").replace(/on\w+="[^"]*"/g, "").replace(/javascript:[^"']*/g, "") : "";
                    },
                    getQ: function() {},
                    loadFinished: function() {
                        this.$refs.slideTop.loadMore();
                    },
                    previewImg: function(t, a) {
                        e.previewImage({
                            urls: a,
                            current: t
                        });
                    },
                    navTo: function() {
                        var t = this;
                        t.$appRequest.geocoder(t.companyInfo.aae006, t).then(function(t) {
                            t && t.lat && t.lng ? e.openLocation({
                                latitude: parseFloat(t.lat),
                                longitude: parseFloat(t.lng),
                                success: function() {}
                            }) : e.showToast({
                                title: "公司地址不精确,地址解析失败",
                                duration: 3e3,
                                icon: "none"
                            });
                        });
                    },
                    clickTab: function(e) {
                        this.current = e;
                    },
                    phoneCall: function(e) {
                        n.makePhoneCall({
                            phoneNumber: e + ""
                        });
                    },
                    fnQueryJobList: function(e) {
                        var t = this;
                        if (e.isInit && (this.status = "loadmore", this.jobList = []), "nomore" != this.status) {
                            var a = {};
                            this.pageNumber = e.pageNum, a.aab001 = this.aab001, a.keyWords = e.keyword.trim(), 
                            a.method = "jy202_hrm101_2", a.pageNumber = this.pageNumber, a.pageSize = 10, a.cb21Sort = e.secondNavCurrent, 
                            a.aca111 = e.aca111 || "", this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(e) {
                                if (e.pageBean) {
                                    var a, n = e.pageBean;
                                    1 == t.pageNumber && (t.totalList = n.total), t.totalList > 0 ? t.pageNumber <= n.pages ? (t.pages = n.pages, 
                                    n.list.forEach(function(e) {
                                        e.aac011_dsc = e.aac011 ? t.$utils.getLableByValue("AAC011", e.aac011) : "暂无", e.acb214_desc = e.acb214, 
                                        e.acc217_dsc = e.acc217 ? t.$utils.getLableByValue("ACC217", e.acc217) : "暂无", e.companyLogo = e.aae707 ? t.$previewUrl + e.aae707 : t.$baseImgSrc + "/static/images/ic_company3.png";
                                    }), t.pageNumber++, (a = t.jobList).push.apply(a, (0, i.default)(n.list)), t.status = "loadMore", 
                                    t.$forceUpdate()) : t.status = "nomore" : (t.showNone = !0, t.status = "nomore");
                                } else t.$utils.showToast(e.message), t.status = "nomore";
                            }).catch(function(e) {
                                t.status = "nomore";
                            });
                        }
                    },
                    queryEvaluate: function() {
                        var e = this, t = {
                            method: "jy202_hrm112",
                            pageSize: "5",
                            pageNumber: "1",
                            aab001: this.aab001,
                            acc301: "1"
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            t.pageBean ? t.pageBean.list.length > 0 && (e.interviewAccecc = t.pageBean.list, 
                            e.interviewAccecc.forEach(function(e) {
                                e.countStart = parseInt(e.aae572 / 20), e.name = e.aac003 ? e.aac003.charAt(0) + ("1" == e.aac004 ? "先生" : "女生") : "匿名用户";
                            })) : e.$utils.showToast(t.message);
                        }).catch(function(t) {
                            e.$utils.showToast("调用服务器异常");
                        });
                    },
                    queryComInfo: function(e) {
                        var t = this, a = {
                            method: "jy202_hrm111_1"
                        };
                        a.aab001 = e, this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(e) {
                            if (e.ab01VO && "{}" != JSON.stringify(e.aab01VO)) {
                                var a = e.ab01VO;
                                a.comtags = a.aab022 ? t.$utils.getLableByValue("AAB022", a.aab022) : "未知行业", a.comtags += " | " + (a.aab056 ? t.$utils.getLableByValue("AAB056", a.aab056) : "未知规模");
                                var n = a.acb00s ? a.acb00s.split(",") : null;
                                a.acb00s_desc = [], null != n ? n.forEach(function(e) {
                                    a.acb00s_desc.push({
                                        title: t.$utils.getLableByValue("ACB00S", e),
                                        img: "click-fill"
                                    });
                                }) : a.acb00s_desc = [], a.companyLogo = a.aae707 ? t.$previewUrl + a.aae707 : t.$baseImgSrc + "/static/images/ic_company3.png", 
                                a.ce23List.length > 0 && a.ce23List.forEach(function(e) {
                                    t.companyImgList.push(t.$previewUrl + e.aae707);
                                }), a.aab092 = t.$utils.htmlDecode(a.aab092), t.companyInfo = a;
                            } else t.$utils.showToast(e.message);
                        });
                    },
                    queryVideoInfo: function(e) {
                        var t = this, a = {
                            method: "queryVideoInfoByAab001"
                        };
                        a.aab001 = e, this.$utils.request(a, function(e) {
                            "-1" != e.code ? e.data.videoInfo && (t.videoInfo = e.data.videoInfo, t.videoInfo.audit_state && "0" == t.videoInfo.audit_state && t.videoInfo.fileid && (t.videoUrl = t.$downLoadImgSrc + "?fileId=" + t.videoInfo.fileid, 
                            t.showVideo = !0), t.videoInfo.audit_state && "2" == t.videoInfo.audit_state && t.videoInfo.old_fileid && (t.videoUrl = t.$downLoadImgSrc + "?fileId=" + t.videoInfo.old_fileid, 
                            t.showVideo = !0)) : t.$utils.showToast("调用服务器异常");
                        });
                    },
                    fnToJobDetail: function(e) {
                        this.$utils.navigateTo("/pages/find/jobDetail/jobDetail?acb210=" + e.acb210);
                    },
                    getScene: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                        if ("" == e) return {};
                        var t = {}, a = decodeURIComponent(e).split("&");
                        return a.forEach(function(e) {
                            var a = e.split("=");
                            t[a[0]] = a[1];
                        }), t;
                    }
                }
            };
            t.default = c;
        }).call(this, a(2).default, a(1).default);
    },
    1062: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1063), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = o.a;
    },
    1063: function(e, t, a) {}
}, [ [ 1056, "common/runtime", "common/vendor" ] ] ]);