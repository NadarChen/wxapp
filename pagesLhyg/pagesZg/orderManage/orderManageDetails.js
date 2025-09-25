(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZg/orderManage/orderManageDetails" ], {
    2492: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2493));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2493: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2494), i = n(2496);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        n(2498);
        var s = n(33), c = Object(s.default)(i.default, a.render, a.staticRenderFns, !1, null, "025415b8", null, !1, a.components, void 0);
        c.options.__file = "pagesLhyg/pagesZg/orderManage/orderManageDetails.vue", t.default = c.exports;
    },
    2494: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2495);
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
    2495: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                uSection: function() {
                    return n.e("uview-ui/components/u-section/u-section").then(n.bind(null, 3676));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uDropdown: function() {
                    return n.e("uview-ui/components/u-dropdown/u-dropdown").then(n.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return n.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(n.bind(null, 3460));
                },
                uRate: function() {
                    return n.e("uview-ui/components/u-rate/u-rate").then(n.bind(null, 3276));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                employmentAgreement: function() {
                    return n.e("components/employment-agreement/employment-agreement").then(n.bind(null, 3704));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, 1 != e.gdDetail.aae016 ? e.$utils.getLableByValue("AAE016", e.gdDetail.aae016) : null), n = e.__map(e.ygcList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    f0: e._f("textChange")(t.acb2b7, t.acb01d, e.userInfo.isSign)
                };
            });
            e._isMounted || (e.e0 = function(t) {
                e.showPop = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    l0: n
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2496: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2497), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2497: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
            function o(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? o(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var c = {
                data: function() {
                    return {
                        userInfo: {},
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/index/pic_yaoq.png",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        tabsList: [ {
                            cate_name: "工单详情"
                        }, {
                            cate_name: "签约人员"
                        }, {
                            cate_name: "匹配推荐"
                        } ],
                        gdDetail: {},
                        current: 0,
                        invitation: "",
                        invitedPerson: {},
                        info: {},
                        showPop: !1,
                        refuse: "",
                        listItem: {},
                        ygcList: [],
                        pageNumberc: 1,
                        pageSizec: 10,
                        pageTotalc: 0,
                        ygcListShow: !0,
                        tjList: [],
                        pageNumberTj: 1,
                        pageSizeTj: 10,
                        pageTotalTj: 0,
                        tjListShow: !0,
                        aae707: ""
                    };
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.gdDetail = JSON.parse(t.gdDetail), 
                    this.getSign();
                },
                onShow: function() {
                    this.tabsChange(this.current);
                },
                filters: {
                    textChange: function(e, t, n) {
                        var a = "";
                        switch (e) {
                          case "0":
                            a = t || "1" != n ? "进行中" : "待找活方签字";
                            break;

                          case "1":
                            a = "已完成";
                            break;

                          case "2":
                            a = "未完成";
                            break;

                          default:
                            a = "暂无";
                        }
                        return a;
                    }
                },
                methods: {
                    getSign: function() {
                        var e = this;
                        this.$appRequest.post({
                            data: {
                                method: "jy217_flex102"
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            t.result && (e.userInfo.isSign = t.result.isSign);
                        });
                    },
                    tabsChange: function(e) {
                        this.current = e, 0 == e && (this.gdDetail.acb2a5 = this.gdDetail.acb2a5 ? this.gdDetail.acb2a5.slice(0, 11) : "", 
                        this.gdDetail.acb2a6 = this.gdDetail.acb2a6 ? this.gdDetail.acb2a6.slice(0, 11) : ""), 
                        1 == e && this.handleSearchPc(), 2 == e && this.handleSearchTj();
                    },
                    handleRyDetails: function(e, t) {
                        var n = "/pagesLhyg/workSheet/personnelDetails/index?aac001=" + e.aac001;
                        this.$utils.navigateTo(n);
                    },
                    handleSearchPc: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotalc;
                        if (n <= (this.pageNumberc - 1) * this.pageSizec && t) this.$utils.showToast("无更多签约人员信息！"); else {
                            t || (this.pageSizec = 10, this.pageNumberc = 1, this.pageTotalc = 0, this.ygcList = []);
                            var a = {
                                method: "jy217_flex154",
                                pageSize: this.pageSizec,
                                pageNumber: this.pageNumberc,
                                acb2a0: this.gdDetail.acb2a0
                            };
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(t) {
                                var n = t.pageBean;
                                if (n) {
                                    if (0 == n.list.length) return e.$utils.showToast("没有更多数据"), void (e.ygcListShow = !0);
                                    1 == e.pageNumberc && (e.pageTotalc = n.total), e.ygcList = e.ygcList.concat(n.list), 
                                    e.pageNumberc++, e.ygcList.length ? e.ygcListShow = !1 : e.ygcListShow = !0;
                                } else -1 == t.code && e.$utils.commonTipsModel(t.message);
                            });
                        }
                    },
                    handleTs: function(e) {
                        var t = {
                            acc3b0: this.gdDetail.acb2a0,
                            acc3z1: e.aac001,
                            acc3z2: e.aac003
                        };
                        this.$utils.navigateTo("/pagesLhyg/workSheet/problemFeedback/problemFeedback?gdDetail=" + JSON.stringify(t));
                    },
                    priPdf: function(t) {
                        var n = this, a = {
                            method: "jy217_flex233",
                            acb2b0: t.acb2b0
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(e) {
                            -1 == e.code ? n.$utils.commonTipsModel(e.message) : (n.webSrc = n.$downloadUrl + e.aae707, 
                            n.aae707 = e.aae707);
                        });
                        var i = this;
                        e.showModal({
                            title: "下载提示",
                            content: "是否下载并打开灵活用工用户协议合同?",
                            success: function(t) {
                                t.confirm && (e.showLoading({
                                    title: "系统正在下载中"
                                }), e.downloadFile({
                                    url: i.webSrc,
                                    success: function(t) {
                                        var n = t.tempFilePath;
                                        e.showLoading({
                                            title: "正在打开..."
                                        }), e.openDocument({
                                            fileType: "pdf",
                                            filePath: n,
                                            showMenu: !0,
                                            success: function(e) {},
                                            fail: function(e) {},
                                            complete: function(t) {
                                                e.hideLoading();
                                            }
                                        });
                                    },
                                    fail: function(e) {},
                                    complete: function(t) {
                                        e.hideLoading();
                                    }
                                }));
                            }
                        });
                    },
                    htSign: function(e) {
                        var t = "/pagesLhyg/personPages/handwriting/handwriting?ygData=" + JSON.stringify(e) + "&type=1";
                        this.$utils.navigateTo(t);
                    },
                    handleRefuse: function(e, t) {
                        this.refuse = "甲乙双方一致同意解除工单", this.$refs.popupRefuse.open(), this.listItem = e;
                    },
                    handleSureRefuse: function() {
                        "" != this.refuse ? (this.$refs.popupRefuse.close(), this.handleFinish(this.listItem, 2)) : this.$utils.showToast("请输入工单解除原因！");
                    },
                    handleFinish: function(t, n) {
                        var a = this, i = {
                            method: "jy217_flex162",
                            acb2b0: t.acb2b0,
                            aac001: t.aac001,
                            acb2a0: t.acb2a0,
                            acb2b7: n,
                            acb2b8: this.refuse,
                            acb2b9: "1"
                        };
                        this.$appRequest.post({
                            data: s({}, i),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? a.$utils.showToast(t.message) : e.showModal({
                                content: 1 == n ? "完成" : "解除成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && a.handleSearchPc();
                                }
                            });
                        });
                    },
                    handlePj: function(e) {
                        this.$utils.navigateTo("/pagesLhyg/pagesZg/workSheetEvaluation/workSheetEvaluation?gdDetail=" + JSON.stringify(s(s({}, this.gdDetail), e)));
                    },
                    openUimBox: function(e) {
                        var t = this.userInfo, n = {
                            nowUser: {},
                            communicator: {}
                        };
                        t && "{}" != JSON.stringify(t) ? (n.nowUser.aab001 = t.aab001, n.comInfo = e, n.certificatInfo = {
                            aab001: t.aab001,
                            aab004: t.aab004,
                            aab998: t.aab998,
                            acc05b: "1",
                            acc05c: "2"
                        }, e.aac001 && (n.communicator.aac001 = e.aac001), this.$outerNeed.toOpenLgUimPage(this, n)) : this.$outerNeed.toLoginPage(this);
                    },
                    callHei: function(t) {
                        t ? e.makePhoneCall({
                            phoneNumber: t
                        }) : this.$utils.showToast("电话号为空");
                    },
                    open: function(e, t) {
                        this.invitation = "您很符合此工单", this.invitedPerson = s({}, e), this.$refs.popup.open();
                    },
                    handleSureInvitation: function() {
                        "" != this.invitation ? (this.$refs.popup.close(), this.handleInvitation()) : this.$utils.showToast("请输入邀请信息！");
                    },
                    handleInvitation: function() {
                        var e = this, t = {
                            method: "jy218_flex151",
                            acc3b0: this.gdDetail.acb2b0 ? inJob.acb2b0 : "",
                            acb2a0: this.gdDetail.acb2a0,
                            acb213: this.gdDetail.acb213,
                            aac001: this.invitedPerson.aac001,
                            aac003: this.invitedPerson.aac003,
                            aac004: this.invitedPerson.aac004,
                            aae005: this.invitedPerson.aae005,
                            acc3b1: this.invitation
                        };
                        this.$appRequest.post({
                            data: s({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.commonTipsModel(t.message) : e.$utils.showToast("邀请成功");
                        });
                    },
                    handleSearchTj: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotalTj;
                        if (n <= (this.pageNumberTj - 1) * this.pageSizeTj && t) this.$utils.showToast("无更多匹配人员信息！"); else {
                            t || (this.pageSizeTj = 10, this.pageNumberTj = 1, this.pageTotalTj = 0, this.tjList = []);
                            var a = {
                                method: "jy217_flex114",
                                pageSize: this.pageSizeTj,
                                pageNumber: this.pageNumberTj,
                                acc3c3: this.gdDetail.acb2a1,
                                aab301: this.gdDetail.acb215
                            };
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    if (0 == t.pageBean.list.length) return void e.$utils.showToast("没有更多数据");
                                    1 == e.pageNumberTj && (e.pageTotalTj = t.pageBean.total);
                                    var n = t.pageBean.list;
                                    n = n.map(function(e) {
                                        var t = e.acb2f6 ? (e.acb2f6 / 20).toFixed(1) : 0;
                                        return s(s({}, e), {}, {
                                            star: t
                                        });
                                    }), e.tjList = e.tjList.concat(n), e.pageNumberTj++, e.tjList.length ? e.tjListShow = !1 : e.tjListShow = !0;
                                } else -1 == t.code && e.$utils.commonTipsModel(t.message);
                            });
                        }
                    }
                }
            };
            t.default = c;
        }).call(this, n(2).default);
    },
    2498: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2499), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2499: function(e, t, n) {}
}, [ [ 2492, "common/runtime", "common/vendor" ] ] ]);