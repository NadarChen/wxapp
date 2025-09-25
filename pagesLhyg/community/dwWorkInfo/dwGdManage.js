(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/dwWorkInfo/dwGdManage" ], {
    2852: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2853));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2853: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2854), i = n(2856);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        n(2858);
        var c = n(33), r = Object(c.default)(i.default, a.render, a.staticRenderFns, !1, null, "b60e9fe6", null, !1, a.components, void 0);
        r.options.__file = "pagesLhyg/community/dwWorkInfo/dwGdManage.vue", t.default = r.exports;
    },
    2854: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2855);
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
    2855: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return c;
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
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uDropdown: function() {
                    return n.e("uview-ui/components/u-dropdown/u-dropdown").then(n.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return n.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(n.bind(null, 3460));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                tabBarXflDwIndex: function() {
                    return n.e("components/tabBar-xflDwIndex/tabBar-xflDwIndex").then(n.bind(null, 3772));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.ygcList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    f0: 0 == e.current ? e._f("textChange")(t.acb2b7, t.acb01d, e.isSign) : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, o = !1, c = [];
        i._withStripped = !0;
    },
    2856: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2857), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2857: function(e, t, n) {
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
            function c(e) {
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
            var r = {
                data: function() {
                    return {
                        baseInfo: {},
                        imgIcon: this.$baseImgSrc + "/lhygStatic/images/index/pic_yaoq.png",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        tabsList: [ {
                            cate_name: "全部"
                        }, {
                            cate_name: "进行中"
                        }, {
                            cate_name: "已完成"
                        }, {
                            cate_name: "未完成"
                        } ],
                        current: 0,
                        acb2b7: "",
                        ygcList: [],
                        pageNumberc: 1,
                        pageSizec: 10,
                        pageTotalc: 0,
                        ygcListShow: !0,
                        customStyle: {
                            width: "168rpx",
                            height: "68rpx"
                        },
                        customStyleActive: {
                            width: "168rpx",
                            height: "68rpx",
                            background: "#ffffff",
                            color: "#0453F5"
                        },
                        moreBox: !1,
                        listItem: {},
                        refuse: "",
                        aae707: "",
                        isSign: ""
                    };
                },
                onLoad: function(t) {
                    this.baseInfo = e.getStorageSync("userInfo");
                },
                onShow: function() {
                    this.getSign(), this.tabsChange(this.current);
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
                            t.result && (e.isSign = t.result.isSign);
                        });
                    },
                    tabsChange: function(e) {
                        this.current = e, 0 == e ? this.acb2b7 = "" : 1 == e ? this.acb2b7 = "0" : 2 == e ? this.acb2b7 = "1" : 3 == e && (this.acb2b7 = "2"), 
                        this.handleSearchPc();
                    },
                    handleSearchPc: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotalc;
                        if (n <= (this.pageNumberc - 1) * this.pageSizec && t) this.$utils.showToast("无更多签约人员信息！"); else {
                            t || (this.pageSizec = 10, this.pageNumberc = 1, this.pageTotalc = 0, this.ygcList = []);
                            var a = {
                                method: "jy217_flex154",
                                pageSize: this.pageSizec,
                                pageNumber: this.pageNumberc,
                                acb2b7: this.acb2b7,
                                acb2b3: this.baseInfo.aab001,
                                bcb01e: "1"
                            };
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    if (0 == t.pageBean.list.length) return e.$utils.showToast("没有更多数据"), void (e.ygcListShow = !0);
                                    1 == e.pageNumberc && (e.pageTotalc = t.pageBean.total), e.ygcList = e.ygcList.concat(t.pageBean.list), 
                                    e.pageNumberc++, e.ygcList.length ? e.ygcListShow = !1 : e.ygcListShow = !0;
                                } else -1 == t.code && e.$utils.commonTipsModel(t.message);
                            });
                        }
                    },
                    handleRyDetails: function(e, t) {
                        var n = "/pagesLhyg/workSheet/personnelDetails/index?aac001=" + e.aac001 + "&disabledYQ=true";
                        this.$utils.navigateTo(n);
                    },
                    handleTs: function(e) {
                        var t = {
                            acc3b0: e.acb2a0,
                            acc3z1: e.aac001,
                            acc3z2: e.aac003
                        };
                        this.$utils.navigateTo("/pagesLhyg/workSheet/problemFeedback/problemFeedback?gdDetail=" + JSON.stringify(t));
                    },
                    priPdf: function(t) {
                        var n = {
                            method: "jy217_flex233",
                            acb2b0: t.acb2b0
                        }, a = this;
                        e.showModal({
                            title: "下载提示",
                            content: "是否下载并打开灵活用工用户协议合同?",
                            success: function(t) {
                                t.confirm && (e.showLoading({
                                    title: "系统正在下载中"
                                }), a.$appRequest.post({
                                    data: n,
                                    loadStyle: !0
                                }).then(function(t) {
                                    t.result && t.result.aae707 ? (a.webSrc = a.$downloadUrl + t.result.aae707, a.aae707 = t.result.aae707, 
                                    e.downloadFile({
                                        url: a.webSrc,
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
                                    })) : -1 == t.code && a.$utils.commonTipsModel(t.message);
                                }));
                            }
                        });
                    },
                    htSign: function(e) {
                        var t = "/pagesLhyg/personPages/handwriting/handwriting?ygData=" + JSON.stringify(e) + "&type=1";
                        this.$utils.navigateTo(t);
                    },
                    handleRefuse: function(e, t) {
                        this.refuse = "甲乙双方一致同意解除工单", this.$refs.popup.open(), this.listItem = e;
                    },
                    handleSureRefuse: function() {
                        "" != this.refuse ? (this.$refs.popup.close(), this.handleFinish(this.listItem, 2)) : this.$utils.showToast("请输入工单解除原因！");
                    },
                    handleFinish: function(t, n) {
                        var a = this, i = {
                            method: "jy217_flex162",
                            acb2b0: t.acb2b0,
                            acb2a0: t.acb2a0,
                            acb2b7: n,
                            acb2b8: this.refuse,
                            acb2b9: "1"
                        };
                        this.$appRequest.post({
                            data: c(c({}, i), {}, {
                                loadStyle: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? a.$utils.showToast(t.message) : e.showModal({
                                content: 1 == n ? "工单完成已确认" : "解除成功",
                                showCancel: !1,
                                success: function(e) {
                                    e.confirm && a.handleSearchPc();
                                }
                            });
                        });
                    },
                    handlePj: function(e) {
                        this.$utils.navigateTo("/pagesLhyg/pagesZg/workSheetEvaluation/workSheetEvaluation?gdDetail=" + JSON.stringify(e));
                    },
                    openUimBox: function(e) {
                        var t = this.baseInfo, n = {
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
                    }
                }
            };
            t.default = r;
        }).call(this, n(2).default);
    },
    2858: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2859), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    2859: function(e, t, n) {}
}, [ [ 2852, "common/runtime", "common/vendor" ] ] ]);