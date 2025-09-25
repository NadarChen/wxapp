(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobFairDetail/jobFairDetail" ], {
    1072: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(1073));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1073: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1074), i = a(1076);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return i[e];
            });
        }(s);
        a(1078);
        var o = a(33), c = Object(o.default)(i.default, n.render, n.staticRenderFns, !1, null, "2651ce90", null, !1, n.components, void 0);
        c.options.__file = "pages/find/jobFairDetail/jobFairDetail.vue", t.default = c.exports;
    },
    1074: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1075);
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
    1075: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return i;
        }), a.d(t, "staticRenderFns", function() {
            return o;
        }), a.d(t, "recyclableRender", function() {
            return s;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                backIndex: function() {
                    return a.e("components/backIndex/backIndex").then(a.bind(null, 3397));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uTag: function() {
                    return a.e("uview-ui/components/u-tag/u-tag").then(a.bind(null, 3474));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                },
                uSearch: function() {
                    return a.e("uview-ui/components/u-search/u-search").then(a.bind(null, 3241));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
                },
                uLoadmore: function() {
                    return a.e("uview-ui/components/u-loadmore/u-loadmore").then(a.bind(null, 3248));
                },
                uPopup: function() {
                    return a.e("uview-ui/components/u-popup/u-popup").then(a.bind(null, 3173));
                },
                ytAddress: function() {
                    return a.e("components/yt-address/yt-address").then(a.bind(null, 3467));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(a.bind(null, 3481));
                },
                uCheckbox: function() {
                    return a.e("uview-ui/components/u-checkbox/u-checkbox").then(a.bind(null, 3269));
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
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, 0 == e.isUnitOrPerson || 1 == e.isUnitOrPerson ? Number(e.decrList[1].number) : null), a = 0 == e.isUnitOrPerson || 1 == e.isUnitOrPerson ? e.comList.length : null, n = (0 == e.isUnitOrPerson || 1 == e.isUnitOrPerson) && a > 0 ? e.__map(e.comList, function(t, a) {
                var n = e.__get_orig(t), i = t.acb00sList ? t.acb00sList.length : null, s = !t.acb00sList || i < 3 ? null : t.acb00sList.slice(0, 2), o = t.cb21List && t.cb21List.length <= 2, c = t.cb21List && t.cb21List.length <= 4, r = t.cb21List && t.cb21List.length > 4;
                return {
                    $orig: n,
                    g1: i,
                    l0: s,
                    g2: o,
                    g3: c,
                    g4: r,
                    l1: r ? t.cb21List.slice(0, 4) : null,
                    g5: t.cb21List.length
                };
            }) : null, i = 0 == e.isUnitOrPerson || 1 == e.isUnitOrPerson ? e.comList.length : null, s = 2 == e.isUnitOrPerson ? e.personList.length : null, o = 2 == e.isUnitOrPerson && s > 0 ? e.__map(e.personList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    g8: t.expectArea && t.expectArea.length > 0
                };
            }) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    m0: t,
                    g0: a,
                    l2: n,
                    g6: i,
                    g7: s,
                    l3: o
                }
            });
        }, s = !1, o = [];
        i._withStripped = !0;
    },
    1076: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1077), i = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = i.a;
    },
    1077: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = n(a(11));
            function s(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function o(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(a), !0).forEach(function(t) {
                        (0, i.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : s(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var c = getApp().globalData, r = {
                data: function() {
                    return {
                        jobList: [],
                        chooseCompanyName: "",
                        previewInfo: "",
                        isChooseCompany: !1,
                        key_words: "",
                        pageNum: 1,
                        isUnitOrPerson: 0,
                        baseImgSrc: this.$baseImgSrc,
                        status: "loadmore",
                        userInfo: {},
                        fairInfo: {},
                        end_flag: !1,
                        person_end_flag: !1,
                        showNone: !1,
                        is_apply: !1,
                        acb481: "",
                        isDeclare: !0,
                        cb21List: [],
                        current: 0,
                        decrList: [ {
                            number: "0",
                            title: "展位数"
                        }, {
                            number: "0",
                            title: "报名企业"
                        }, {
                            number: "0",
                            title: "招聘岗位"
                        }, {
                            number: "0",
                            title: "招聘人数"
                        } ],
                        comList: [],
                        personList: [],
                        currentPage: "1",
                        pageSize: "8",
                        pageTotal: 0,
                        acb330: "",
                        acb210s: [],
                        acb273s: [],
                        acb32b: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01x: "查看招聘会详情"
                        },
                        acb215: "",
                        acb217: "",
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#666666",
                            textAlign: "right"
                        },
                        isScan: !1
                    };
                },
                onLoad: function(t) {
                    var a = this;
                    if (this.userInfo = e.getStorageSync("userInfo"), t.acb330 || t.acb481 || t.aae100) this.acb330 = t.acb330, 
                    this.acb481 = t.acb481, this.aae100 = t.aae100; else if (t && t.scene) {
                        var n = {};
                        t.scene && Object.assign(n, this.getScene(t.scene)), this.acb330 = n.a3, this.acb481 = n.a4, 
                        this.isScan = !0;
                    }
                    this.fnQueryFairDetal(), this.initFairData(), Object.defineProperty(c, "isLoginSuccess", {
                        set: function(t) {
                            a.userInfo = e.getStorageSync("userInfo"), a.initFairData();
                        }
                    });
                },
                onShow: function() {
                    this.userInfo.aab001 && this.acb330 && this.fnQueryCompanyIsApply();
                },
                methods: {
                    initFairData: function() {
                        this.userInfo && (this.userInfo.aab001 ? (this.cz29Param.acz01p = "2", this.cz29Param.acz01q = e.getStorageSync("userInfo").aab001, 
                        this.cz29Param.acz01r = e.getStorageSync("userInfo").aab004, this.isUnitOrPerson = 2, 
                        this.fnQueryCompanyIsApply(), this.queryPosition(), 2 != this.acb481 && this.queryRecuritPerson()) : this.userInfo.aac001 && (this.isUnitOrPerson = 1, 
                        this.isApply(), this.cz29Param.acz01p = "1", this.cz29Param.acz01q = e.getStorageSync("userInfo").aac001, 
                        this.cz29Param.acz01r = e.getStorageSync("userInfo").aac003), 1 == this.acb481 ? (this.cz29Param.acz01s = "8", 
                        this.cz29Param.acz01t = "3") : 2 == this.acb481 && (this.cz29Param.acz01s = "7", 
                        this.cz29Param.acz01t = "2"), this.cz29Param.acz01u = this.acb330, this.cz29Param.acz01w = this.acb330), 
                        1 != this.isUnitOrPerson && 0 != this.isUnitOrPerson || this.fnGetJobFairComList();
                    },
                    toResumeDetail: function(e) {
                        this.$utils.navigateTo("/pages/unitPages/showResume/myResume?acc04v=1&acb330=" + this.acb330 + "&item=" + encodeURIComponent(JSON.stringify(e)));
                    },
                    toWebView: function(e) {
                        var t = {
                            isCompany: !0,
                            aac001: e.aac001,
                            aab001: this.userInfo.aab001,
                            commInfo: {
                                about: {
                                    resumInfo: e
                                }
                            }
                        };
                        this.$outerNeed.toOpenUimPage(this, t);
                    },
                    fnToJobDetail: function(e) {
                        this.$utils.navigateTo("/pages/find/jobDetail/jobDetail?acb210=" + e.acb210 + "&acb330=" + this.acb330 + "&acc04u=1");
                    },
                    closeWin: function() {
                        this.isChooseCompany = !1, this.jobList = [], this.chooseCompanyName = "";
                    },
                    fnApplyOpen: function(e) {
                        this.jobList = e.cb21List, this.chooseCompanyName = e.aab004, this.isChooseCompany = !0;
                    },
                    queryRecuritPerson: function() {
                        var e = this, t = {
                            acb330: this.acb330,
                            method: "jy204_hrm114",
                            pageNumber: this.pageNum,
                            pageSize: 10
                        };
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.pageBean) {
                                var a = t.pageBean;
                                1 == e.pageNum && 0 == a.total ? (e.showNone = !0, e.status = "nomore") : (e.showNone = !1, 
                                a.list.forEach(function(t) {
                                    var a;
                                    if (a = "男" == t.aac004Desc ? e.$baseImgSrc + "/static/images/default_man.png" : e.$baseImgSrc + "/static/images/default_woman.png", 
                                    t.personLogo = t.aae707 ? e.$previewUrl + t.aae707 : a, t.aab301Desc) {
                                        var n = t.aab301Desc.split("/");
                                        n.length >= 1 ? t.expectArea = "".concat(n[1], " ").concat(n[2] ? n[2] : "") : t.expectArea = "";
                                    }
                                }), e.personList = e.personList.concat(a.list), a.pageNum == e.pageNum ? e.status = "nomore" : e.pageNum++);
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        }).catch(function(t) {
                            e.$utils.showToast("请求异常");
                        });
                    },
                    searchCompany: function() {
                        this.comList = [], this.pageNum = 1, this.status = "loadmore", this.showNone = !1, 
                        this.fnGetJobFairComList();
                    },
                    toLogin: function() {
                        this.userInfo.realFlag || this.$outerNeed.toLoginPage(this);
                    },
                    toCompanyDetail: function(e) {
                        this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + e.aab001 + "&acb330=" + this.acb330);
                    },
                    confirmAddress: function(e) {
                        this.acb215 = e.areaid, this.acb217 = e.namepath, this.cb21List = [], this.queryPosition();
                    },
                    queryPosition: function() {
                        var e = this, t = {
                            method: "jy201_hrm113_1"
                        };
                        t.aab001 = this.userInfo.aab001, t.acb215 = this.acb215 ? this.acb215.replace(/0+$/, "") : "", 
                        t.queryFlag = "zzzp", t.pageSize = 100, t.pageNumber = 1, this.$appRequest.post({
                            data: o({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.pageBean) {
                                var a = t.pageBean.list;
                                a && a.length > 0 && (a.forEach(function(t) {
                                    var a = {};
                                    a.name = t.acb213, a.acb210 = t.acb210, a.acb21g = t.acb21g, e.acb210s.includes(t.acb210) ? (a.checked = !0, 
                                    a.disabled = !1) : (a.checked = !1, a.disabled = !1), e.cb21List.push(a);
                                }), e.checkboxGroupChange());
                            } else e.$utils.showToast("请求异常");
                        });
                    },
                    onReachBottom: function() {
                        "nomore" != this.status && (2 != this.isUnitOrPerson ? this.fnGetJobFairComList() : this.queryRecuritPerson());
                    },
                    closeReappointment: function() {
                        this.$refs.job.close();
                    },
                    checkboxGroupChange: function(e) {
                        var t = this;
                        this.acb210s = [], this.acb273s = [], this.cb21List.length > 0 && this.cb21List.forEach(function(e) {
                            1 == e.checked && (t.acb210s.push(e.acb210), t.acb273s.push(e.name));
                        });
                    },
                    clickTab: function(e) {
                        this.current = e;
                    },
                    isApply: function() {
                        var e = this, t = {
                            method: "jy204_hrm113"
                        };
                        t.aac001 = this.userInfo.aac001, t.acb330 = this.acb330, this.$appRequest.post({
                            data: o({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            t.type ? e.is_apply = "0" != t.type : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    fnQueryCompanyIsApply: function() {
                        var e = this, t = {};
                        t.aab001 = this.userInfo.aab001, t.acb330 = this.acb330, t.aae100 = "1", t.pageSize = 1, 
                        t.pageNumber = 1, "1" == this.acb481 && (t.method = "jy204_hrm111_1"), "2" == this.acb481 && (t.method = "jy204_hrm112_1"), 
                        this.$appRequest.post({
                            data: o({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            t.pageBean ? t.pageBean.list.length > 0 && (e.previewInfo = t.pageBean.list[0], 
                            1 == e.previewInfo.aae016 || 99 == e.previewInfo.aae016 ? (e.is_apply = !0, e.fairInfo.unApply = !0) : e.is_apply = !1) : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    fnQueryFairDetal: function() {
                        var e = this, t = {
                            method: "jy204_hrm101_1"
                        };
                        t.acb330 = this.acb330, this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.cb33VO) {
                                var a = t.cb33VO;
                                e.cz29Param.acz01v = a.acb331, e.$appStorage.addFootprint(e, e.cz29Param), a.acb481_desc = e.$utils.getLableByValue("ACB481", a.acb481), 
                                a.acb487_desc = e.$utils.getLableByValue("ACB487", a.acb487), a.jobfair_date = a.acb333 + "至" + a.acb334, 
                                a.ce23List ? a.imgUrl = e.$previewUrl + a.ce23List[0].aae707 : "2" == a.acb487 ? a.imgUrl = e.$baseImgSrc + "/static/images/graduate_banner.png" : "1" == a.acb481 ? a.imgUrl = e.$baseImgSrc + "/static/images/jobfair_addr.png" : a.imgUrl = e.$baseImgSrc + "/static/images/jobfair_net.png", 
                                e.acb481 = a.acb481;
                                var n = new Date(a.acb338), i = new Date();
                                e.end_flag = i > n;
                                var s = new Date(a.acb334);
                                console.log("current_time", i), console.log("personEnd", s), console.log("res", i > s), 
                                e.person_end_flag = i > s, e.fairInfo = a, e.decrList[0].number = a.boothCount, 
                                e.decrList[2].number = a.jobCount, e.decrList[3].number = a.personCount, "2" == a.acb481 && e.decrList.shift();
                            } else e.$utils.showToast(t.message);
                        });
                    },
                    fnGetJobFairComList: function() {
                        var e = this, t = {
                            method: "jy204_hrm102_1"
                        };
                        t.acb330 = this.acb330, t.pageNumber = this.pageNum, t.pageSize = 10, t.keyWords = this.key_words, 
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            var a = t.pageBean;
                            1 == e.pageNum && 0 == a.total ? (e.showNone = !0, e.status = "nomore") : (e.showNone = !1, 
                            a.list.forEach(function(t) {
                                t.unitLogo = t.aae707 ? e.$previewUrl + t.aae707 : e.$baseImgSrc + "/static/images/ic_company3.png", 
                                t.cb21List.forEach(function(t) {
                                    t.aac011Desc = e.$utils.getLableByValue("AAC011", t.aac011), t.acc217_dsc = e.$utils.getLableByValue("ACC217", t.acc217), 
                                    t.acb214_desc = t.acb214, t.companyLogo = t.aae707 ? e.$previewUrl + t.aae707 : e.$baseImgSrc + "/static/images/ic_company3.png";
                                }), t.acb00sList = t.acb00s ? t.acb00s.split(",") : [];
                            }), e.decrList.forEach(function(e) {
                                "报名企业" == e.title && (e.number = a.list.length);
                            }), e.comList = a.list, a.pages == e.pageNum ? e.status = "nomore" : e.pageNum++);
                        }).catch(function(e) {});
                    },
                    fnApplyPerson: function() {
                        var e = this, t = {
                            method: "jy204_hrm110"
                        };
                        t.aac001 = this.userInfo.aac001, t.aac003 = this.userInfo.aac003, t.acb330 = this.acb330, 
                        t.acb3b1 = "0", this.$appRequest.post({
                            data: o({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : (e.$utils.commonTipsModel("签到成功"), 
                            e.is_apply = !0);
                        });
                    },
                    fnToJobAddPage: function() {
                        e.reLaunch({
                            url: "/pages/unitPages/positionManage/positionManage"
                        });
                    },
                    fnApply: function() {
                        this.cb21List.length <= 0 ? e.showModal({
                            title: "温馨提示",
                            content: "您未添加招聘岗位，请先添加",
                            success: function(t) {
                                t.confirm && e.reLaunch({
                                    url: "/pages/unitPages/positionManage/positionManage"
                                });
                            }
                        }) : "1" == this.acb481 ? (this.fairInfo.acb210s = this.acb210s.toString(), this.fairInfo.acb32b = this.acb32b, 
                        this.is_apply ? (this.fairInfo.unApply = !0, this.$utils.navigateTo("/pages/unitPages/boothReservation/boothReservation?fairInfo=" + encodeURIComponent(JSON.stringify(this.fairInfo)))) : (this.fairInfo.unApply = !1, 
                        this.$utils.navigateTo("/pages/unitPages/boothReservation/boothReservation?fairInfo=" + encodeURIComponent(JSON.stringify(this.fairInfo))))) : this.$refs.job.open();
                    },
                    clickJob: function(e) {
                        this.userInfo.aab001 || this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + e + "&acb330=" + this.fairInfo.acb330);
                    },
                    fnBack: function() {
                        e.navigateBack({
                            delta: 1
                        });
                    },
                    doReappointment: function() {
                        var e = this, t = this.cb21List.filter(function(e) {
                            return 1 == e.checked;
                        });
                        if (t.length <= 0) this.$utils.showToast("请至少选择一个岗位"); else {
                            var a = [], n = [], i = 0;
                            t.forEach(function(e) {
                                a.push(e.acb210), n.push(e.name), i += e.acb21g;
                            });
                            var s = {
                                method: "jy204_hrm107",
                                aab001: this.userInfo.aab001,
                                aab004: this.userInfo.aab004,
                                acb330: this.fairInfo.acb330,
                                acb240: i,
                                acb346: a.join(","),
                                acb345: n.join(",")
                            };
                            this.$appRequest.post({
                                url: null,
                                data: o({}, s),
                                loadStyle: !0
                            }).then(function(t) {
                                -1 == t.code ? e.$utils.showToast(t.message) : (e.$utils.commonTipsModel("预约成功"), 
                                e.fnQueryCompanyIsApply(), e.$refs.job.close(), e.is_apply = !0, e.cz29Param.acz01s = "16", 
                                e.cz29Param.acz01t = "2", e.cz29Param.acz01s = "10", e.cz29Param.acz01x = "查看招聘会", 
                                e.$appStorage.addFootprint(e, e.cz29Param));
                            });
                        }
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
            t.default = r;
        }).call(this, a(2).default);
    },
    1078: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1079), i = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = i.a;
    },
    1079: function(e, t, a) {}
}, [ [ 1072, "common/runtime", "common/vendor" ] ] ]);