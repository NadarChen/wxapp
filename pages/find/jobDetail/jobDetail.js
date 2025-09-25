(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobDetail/jobDetail" ], {
    1048: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var i = a(4);
            a(26), i(a(25));
            var o = i(a(1049));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(o.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1049: function(t, e, a) {
        "use strict";
        a.r(e);
        var i = a(1050), o = a(1052);
        for (var n in o) [ "default" ].indexOf(n) < 0 && function(t) {
            a.d(e, t, function() {
                return o[t];
            });
        }(n);
        a(1054);
        var s = a(33), c = Object(s.default)(o.default, i.render, i.staticRenderFns, !1, null, "87283aa0", null, !1, i.components, void 0);
        c.options.__file = "pages/find/jobDetail/jobDetail.vue", e.default = c.exports;
    },
    1050: function(t, e, a) {
        "use strict";
        a.r(e);
        var i = a(1051);
        a.d(e, "render", function() {
            return i.render;
        }), a.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), a.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), a.d(e, "components", function() {
            return i.components;
        });
    },
    1051: function(t, e, a) {
        "use strict";
        var i;
        a.r(e), a.d(e, "render", function() {
            return o;
        }), a.d(e, "staticRenderFns", function() {
            return s;
        }), a.d(e, "recyclableRender", function() {
            return n;
        }), a.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                backIndex: function() {
                    return a.e("components/backIndex/backIndex").then(a.bind(null, 3397));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uReadMore: function() {
                    return a.e("uview-ui/components/u-read-more/u-read-more").then(a.bind(null, 3425));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
                },
                uEmpty: function() {
                    return a.e("uview-ui/components/u-empty/u-empty").then(a.bind(null, 3432));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                },
                uPopup: function() {
                    return a.e("uview-ui/components/u-popup/u-popup").then(a.bind(null, 3173));
                },
                uModal: function() {
                    return a.e("uview-ui/components/u-modal/u-modal").then(a.bind(null, 3159));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this, e = (t.$createElement, t._self._c, t.jobItem.acb214 ? t.jobItem.acb214.split(",") : null), a = t.jobList.length, i = a > 0 ? t.__map(t.jobList, function(e, a) {
                return {
                    $orig: t.__get_orig(e),
                    g1: t.$utils.getLableByValue("AAB056", e.aab056)
                };
            }) : null, o = t.__map(t.resumeList, function(e, a) {
                return {
                    $orig: t.__get_orig(e),
                    g2: e.cc21List && 0 !== e.cc21List.length
                };
            });
            t._isMounted || (t.e0 = function(e, a) {
                var i = arguments[arguments.length - 1].currentTarget.dataset, o = i.eventParams || i["event-params"];
                return a = o.item, t.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + a.aab001);
            }, t.e1 = function(e) {
                !t.isApply && t.fnApplyOpen();
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    l0: e,
                    g0: a,
                    l1: i,
                    l2: o
                }
            });
        }, n = !1, s = [];
        o._withStripped = !0;
    },
    1052: function(t, e, a) {
        "use strict";
        a.r(e);
        var i = a(1053), o = a.n(i);
        for (var n in i) [ "default" ].indexOf(n) < 0 && function(t) {
            a.d(e, t, function() {
                return i[t];
            });
        }(n);
        e.default = o.a;
    },
    1053: function(t, e, a) {
        "use strict";
        (function(t, i) {
            var o = a(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = o(a(11));
            function s(t, e) {
                var a = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    e && (i = i.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), a.push.apply(a, i);
                }
                return a;
            }
            function c(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var a = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? s(Object(a), !0).forEach(function(e) {
                        (0, n.default)(t, e, a[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a)) : s(Object(a)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(a, e));
                    });
                }
                return t;
            }
            o(a(110));
            var r = getApp().globalData, u = {
                data: function() {
                    return {
                        jobNav: [],
                        scrollTop: 0,
                        jobActive: 0,
                        slideStartPoint: "",
                        slideEndPoint: "",
                        jobList: [],
                        baseImgUrl: this.$baseImgSrc,
                        headUrl: this.$baseImgSrc + "/static/images/head1.png",
                        phoneImg: this.$baseImgSrc + "static/images/trtc-room/static/phone.png",
                        jobItem: {},
                        latitude: "30.659462",
                        longitude: "104.065735",
                        showMap: !1,
                        isShare: !1,
                        isCollect: !1,
                        isApply: !1,
                        resume: {},
                        resumeList: [],
                        showDelivePopup: !1,
                        covers: [],
                        userInfo: {},
                        showModal: !1,
                        tipContent: "请确认是否要对该岗位投递简历信息，谨防网络诈骗，甄别不良信息，不轻信轻松高回报的存疑岗位。点击“是”则确认投递，“否”则取消投递。",
                        detailItemH: [],
                        acb210: "",
                        aab001: "",
                        aca111: "",
                        aca112: "",
                        acc04u: "0",
                        acb330: "",
                        shadowStyle: {},
                        isClickScroll: !1,
                        resumeBaseInfo: {},
                        intoIndex: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "1",
                            acz01t: "0",
                            acz01x: "查看职位"
                        }
                    };
                },
                created: function() {
                    this.jobNav = [ {
                        id: 0,
                        title: "职位介绍"
                    }, {
                        id: 1,
                        title: "工作地点"
                    }, {
                        id: 2,
                        title: "公司信息"
                    }, {
                        id: 3,
                        title: "精选职位"
                    } ];
                },
                onShareAppMessage: function(t) {},
                onShareTimeline: function(t) {},
                onLoad: function(e) {
                    var a = this;
                    this.userInfo = t.getStorageSync("userInfo"), this.userInfo.aac001 && (this.cz29Param.acz01u = e.acb210, 
                    this.cz29Param.acz01w = e.acb210, this.cz29Param.acz01q = t.getStorageSync("userInfo").aac001, 
                    this.cz29Param.acz01r = t.getStorageSync("userInfo").aac003, this.cz29Param.acz01s = "0"), 
                    Object.defineProperty(r, "isLoginSuccess", {
                        set: function(e) {
                            a.userInfo = t.getStorageSync("userInfo");
                        }
                    }), e.q && Object.assign(e, this.getScene(decodeURIComponent(e.q).split("?")[1]));
                    var i = e.acb210;
                    if (this.acb210 = e.acb210, e.acc04u && (this.acc04u = e.acc04u), e.acb330 && (this.acb330 = e.acb330), 
                    e.params) {
                        var o = JSON.parse(decodeURIComponent(e.params));
                        o.token && t.setStorageSync("xas-token", o.token);
                    }
                    this.queryJobInfo(i), this.updateNumberOfView();
                },
                mounted: function() {
                    var e = this, a = t.createSelectorQuery();
                    a.selectAll(".detail-item").boundingClientRect(), a.exec(function(t) {
                        e.detailItemH = [ t[0][0].height, t[0][1].height, t[0][2].height ];
                    });
                },
                methods: {
                    handleChat: function() {
                        var t = {
                            type: "1",
                            id: this.userInfo.aac001,
                            name: this.userInfo.aac003,
                            ctype: "2",
                            cid: this.jobItem.aab001,
                            cname: this.jobItem.aab004,
                            flag: "0",
                            groupId: ""
                        };
                        this.$utils.toIM(t);
                    },
                    updateNumberOfView: function() {
                        var t = this, e = {
                            method: "jy201_hrm112"
                        };
                        e.acb210 = this.acb210, this.$appRequest.post({
                            data: c({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    getScene: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                        if ("" == t) return {};
                        var e = {}, a = decodeURIComponent(t).split("&");
                        return a.forEach(function(t) {
                            var a = t.split("=");
                            e[a[0]] = a[1];
                        }), e;
                    },
                    toWebView: function() {
                        var e = this;
                        if (this.userInfo && this.userInfo.realFlag) if (0 != this.resumeList.length) {
                            var a = this;
                            t.showActionSheet({
                                itemList: [ "岗位已过期", "联系电话不通", "岗位已招满", "信息不真实" ],
                                success: function(t) {
                                    var e = {
                                        method: "jy201_hrm400"
                                    };
                                    e.aac001 = a.userInfo.aac001, e.acb210 = a.acb210, e.acb2m1 = t.tapIndex + 1, e.aab001 = a.aab001, 
                                    a.$appRequest.post({
                                        data: c({}, e),
                                        loadStyle: !0
                                    }).then(function(t) {
                                        -1 == t.code ? a.$utils.showToast(t.message) : a.$utils.showToast("投诉成功,请等待处理！");
                                    });
                                },
                                fail: function(t) {
                                    console.log(t.errMsg);
                                }
                            });
                        } else {
                            this.$utils.showModal("提示", "您还未创建简历,是否跳转到状态栏[我的]页面完善个人简历信息？", !0, function(t) {
                                e.$utils.navigateTo("/pages/personPages/myResume/myResume");
                            }, function(t) {});
                        } else this.$outerNeed.toLoginPage(this);
                    },
                    touchStart: function(t) {
                        this.slideStartPoint = t.changedTouches[0].clientX;
                    },
                    touchEnd: function(e) {
                        if (this.isClickScroll = !1, this.slideEndPoint = e.changedTouches[0].clientX, this.slideEndPoint - this.slideStartPoint < 0 && Math.abs(this.slideEndPoint - this.slideStartPoint) > 1 / 4 * t.getWindowInfo().screenWidth) {
                            if (this.jobActive == this.jobNav.length - 1) {
                                for (var a = 0; a < this.jobNav.length - 1; a++) this.detailItemH[a];
                                return;
                            }
                            this.jobActive++;
                        } else if (this.slideEndPoint - this.slideStartPoint > 0 && Math.abs(this.slideEndPoint - this.slideStartPoint) > 1 / 4 * t.getWindowInfo().screenWidth) {
                            if (0 == this.jobActive) return void (this.scrollTop = 0);
                            this.jobActive--;
                        }
                        this.scrollTop = 0;
                        for (var i = 0; i < this.jobActive; i++) this.scrollTop += this.detailItemH[i];
                    },
                    changeScrollTop: function(t) {
                        this.isClickScroll = !0, this.jobActive = t, this.intoIndex = "scroll" + t;
                    },
                    scroll: function(t) {
                        if (!this.isClickScroll) {
                            var e = t.target.scrollTop;
                            e < this.detailItemH[0] - 50 ? this.jobActive = 0 : e < this.detailItemH[0] + this.detailItemH[1] - 50 ? this.jobActive = 1 : e < this.detailItemH[0] + this.detailItemH[1] + this.detailItemH[2] - 100 ? this.jobActive = 2 : e > this.detailItemH[0] + this.detailItemH[1] + this.detailItemH[2] - 50 && (this.jobActive = 3);
                        }
                    },
                    queryJobInfo: function(t) {
                        var e, a = this, i = {
                            method: "jy202_hrm102_1"
                        };
                        i.acb210 = t, null !== (e = this.userInfo) && void 0 !== e && e.aac001 && (i.aac001 = this.userInfo.aac001), 
                        this.$appRequest.post({
                            data: i,
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.cb21VO) {
                                if (!t.cb21VO || "{}" == JSON.stringify(t.cb21VO)) return void a.$utils.showToast("暂无职位信息");
                                var e = t.cb21VO;
                                e.slary = a.$utils.formatSalary(e.acb21h, e.acb21j), e.companyLogo = e.aae707 ? a.$previewUrl + e.aae707 : a.$baseImgSrc + "/static/images/ic_company3.png", 
                                e.cc34Count > 0 && (a.isCollect = !0), e.cc30Count > 0 && (a.isApply = !0), e.acb216 = a.$utils.htmlDecode(e.acb216), 
                                e.addr = e.acb303 || e.acb261, a.jobItem = e, a.jobItem.acb225_t = a.jobItem.acb225 ? a.jobItem.acb225.replace(/(\d{3})\d*(\d{4})/, "$1****$2") : "电话未知", 
                                a.aab001 = e.aab001, a.queryOtherJob(a.jobItem), a.userInfo.aac001 && (a.cz29Param.acz01v = e.acb213, 
                                a.$appStorage.addFootprint(a, a.cz29Param)), e.acb475 && e.acb476 ? a.fnGetLocation(e.acb475, e.acb476) : e.addr;
                            } else -1 == t.code && a.$utils.showToast(t.message);
                        });
                    },
                    queryResume: function() {
                        var t = this, e = {
                            method: "jy201_hrm134"
                        };
                        e.aac001 = this.userInfo.aac001, this.$appRequest.post({
                            data: c({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            if (-1 == e.code) t.$utils.showToast(e.message); else {
                                if (0 == e.cc20VOList.length) {
                                    return void t.$utils.showModal("提示", "您还未创建简历,是否跳转到状态栏[我的]页面完善个人简历信息？", !0, function(e) {
                                        t.$utils.navigateTo("/pages/personPages/myResume/myResume");
                                    }, function(t) {});
                                }
                                t.resumeList = e.cc20VOList;
                            }
                        });
                    },
                    setAcc200: function(t) {
                        this.fnApply(t), this.showDelivePopup = !1;
                    },
                    phoneCall: function() {
                        this.jobItem.acb225 ? i.makePhoneCall({
                            phoneNumber: this.jobItem.acb225 + ""
                        }) : this.$utils.showToast("电话号码不存在");
                    },
                    fnGetLocation: function(t, e) {
                        this.showMap = !0, this.covers.push({
                            id: 1,
                            latitude: e,
                            longitude: t,
                            width: 20,
                            height: 20,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png"
                        }), this.latitude = e, this.longitude = t, this.$forceUpdate();
                    },
                    fnToAddress: function() {
                        var e = this, a = this.jobItem, i = a.acb261;
                        i || a.acb476 && a.acb475 ? this.$utils.showModal("提示", "是否导航前往该地？", !0, function(o) {
                            a.acb475 && a.acb476 ? t.openLocation({
                                latitude: parseFloat(a.acb476),
                                longitude: parseFloat(a.acb475),
                                success: function() {}
                            }) : e.$appRequest.geocoder(i, e).then(function(a) {
                                a && a.lat && a.lng ? t.openLocation({
                                    latitude: parseFloat(a.lat),
                                    longitude: parseFloat(a.lng),
                                    success: function() {}
                                }) : e.$utils.showToast("公司地址不精确");
                            });
                        }, function(t) {}) : this.$utils.commonTipsModel("职位的招聘详细地址异常,请更换其他心仪职位,谢谢");
                    },
                    handleCollection: function() {
                        this.isCollect ? this.isCollect && this.cancelCollection() : this.fnCollect();
                    },
                    fnCollect: function() {
                        var t = this;
                        if (this.userInfo.realFlag) {
                            var e = {
                                method: "jy202_hrm103"
                            };
                            e.aac001 = this.userInfo.aac001, e.acb210 = this.jobItem.acb210, e.aca111 = this.jobItem.aca111, 
                            this.$appRequest.post({
                                data: c({}, e),
                                loadStyle: !0
                            }).then(function(e) {
                                -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.commonTipsModel("收藏成功"), 
                                t.isCollect = !0, t.cz29Param.acz01s = "2", t.$appStorage.addFootprint(t, t.cz29Param));
                            });
                        } else this.$outerNeed.toLoginPage(this);
                    },
                    cancelCollection: function() {
                        var t = this;
                        if (this.userInfo.realFlag) {
                            var e = {
                                method: "jy202_hrm104"
                            };
                            e.aac001 = this.userInfo.aac001, e.acb210 = this.jobItem.acb210, this.$appRequest.post({
                                data: c({}, e),
                                loadStyle: !0
                            }).then(function(e) {
                                -1 == e.code ? t.$utils.showToast(e.message) : (t.$utils.commonTipsModel("取消成功"), 
                                t.isCollect = !1);
                            });
                        } else this.$outerNeed.toLoginPage(this);
                    },
                    fnApplyOpen: function() {
                        this.userInfo.realFlag ? (this.queryResume(), this.showModal = !0) : this.$outerNeed.toLoginPage(this);
                    },
                    confirm: function() {
                        this.closeModal(), this.showDelivePopup = !0;
                    },
                    cancel: function() {
                        this.closeModal();
                    },
                    closeModal: function() {
                        this.showModal = !1;
                    },
                    fnClose: function() {
                        this.applyShow = !1;
                    },
                    fnApply: function(t) {
                        var e = this;
                        if (0 != t.cc21List.length) {
                            var a = {
                                method: "jy202_hrm100"
                            };
                            a.aac001 = this.userInfo.aac001, a.acb210 = this.jobItem.acb210, a.aab001 = this.jobItem.aab001, 
                            a.acc200 = t.acc200, this.$appRequest.post({
                                data: c({}, a),
                                loadStyle: !0
                            }).then(function(t) {
                                -1 == t.code ? e.$utils.showToast(t.message) : (e.$utils.commonTipsModel("投递成功"), 
                                e.isApply = !0, e.cz29Param.acz01s = "1", e.$appStorage.addFootprint(e, e.cz29Param));
                            });
                        } else {
                            this.$utils.showModal("提示", "简历未完善，请完善简历后再投递!", !0, function(a) {
                                e.$utils.navigateTo("/pages/personPages/myResume/myResume?acc200=" + t.acc200);
                            }, function(t) {});
                        }
                    },
                    fnToCompanyDetail: function(t) {
                        this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + t);
                    },
                    queryOtherJob: function(t) {
                        var e = this;
                        this.$appRequest.post({
                            data: {
                                method: "jy202_hrm116_1",
                                pageSize: 4,
                                pageNumber: 1
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.pageBean) {
                                var a = t.pageBean.list;
                                a.forEach(function(t) {
                                    t.aae707 = t.aae707 ? e.$previewUrl + t.aae707 : e.$baseImgSrc + "/static/images/ic_company3.png", 
                                    t.salary = e.$utils.formatSalary(t.acb21h, t.acb21j);
                                    var a = t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) || "" : "学历不限", i = t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) || "" : "经验不限";
                                    t.require = a + " | " + i;
                                }), a = a.filter(function(t) {
                                    return t.acb210 != e.jobItem.acb210;
                                }), e.jobList = a;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    fnToJobDetail: function(t) {
                        this.$utils.navigateTo("/pages/find/jobDetail/jobDetail?acb210=" + t);
                    }
                }
            };
            e.default = u;
        }).call(this, a(2).default, a(1).default);
    },
    1054: function(t, e, a) {
        "use strict";
        a.r(e);
        var i = a(1055), o = a.n(i);
        for (var n in i) [ "default" ].indexOf(n) < 0 && function(t) {
            a.d(e, t, function() {
                return i[t];
            });
        }(n);
        e.default = o.a;
    },
    1055: function(t, e, a) {}
}, [ [ 1048, "common/runtime", "common/vendor" ] ] ]);