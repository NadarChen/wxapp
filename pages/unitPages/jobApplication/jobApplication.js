require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/jobApplication/jobApplication" ], {
    1965: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var c = n(a(1966));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(c.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1966: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1967), c = a(1969);
        for (var i in c) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return c[e];
            });
        }(i);
        a(1971);
        var s = a(33), o = Object(s.default)(c.default, n.render, n.staticRenderFns, !1, null, "1fe61ff7", null, !1, n.components, void 0);
        o.options.__file = "pages/unitPages/jobApplication/jobApplication.vue", t.default = o.exports;
    },
    1967: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1968);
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
    1968: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return c;
        }), a.d(t, "staticRenderFns", function() {
            return s;
        }), a.d(t, "recyclableRender", function() {
            return i;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                navBarIndex: function() {
                    return a.e("components/navBar-index/navBar-index").then(a.bind(null, 3138));
                },
                ytNone: function() {
                    return a.e("components/yt-none/yt-none").then(a.bind(null, 3355));
                },
                uAvatar: function() {
                    return a.e("uview-ui/components/u-avatar/u-avatar").then(a.bind(null, 3439));
                },
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                tabBarIndex: function() {
                    return a.e("components/tabBar-index/tabBar-index").then(a.bind(null, 3152));
                },
                sendInvitedModal: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("components/send-invited-modal/send-invited-modal") ]).then(a.bind(null, 3573));
                },
                uPopup: function() {
                    return a.e("uview-ui/components/u-popup/u-popup").then(a.bind(null, 3173));
                },
                uRadioGroup: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(a.bind(null, 3255));
                },
                uRadio: function() {
                    return a.e("uview-ui/components/u-radio/u-radio").then(a.bind(null, 3262));
                },
                uInput: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-input/u-input") ]).then(a.bind(null, 3210));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var c = function() {
            var e = this, t = (e.$createElement, e._self._c, {}), a = 2 == e.current ? e.__map(e.callList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    m0: e.getHeadImg(t),
                    g0: t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null,
                    g1: t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) : null
                };
            }) : null, n = 0 == e.current || 1 == e.current ? e.__map(e.deliverList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    m1: e.getHeadImg(t),
                    g2: t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null,
                    g3: t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) : null
                };
            }) : null, c = 3 == e.current ? e.__map(e.refuseList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    m2: e.getHeadImg(t),
                    g4: t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null,
                    g5: t.acc217 ? e.$utils.getLableByValue("ACC217", t.acc217) : null
                };
            }) : null, i = String(e.company.aab001), s = String(e.company.aab001);
            e.$mp.data = Object.assign({}, {
                $root: {
                    a0: t,
                    l0: a,
                    l1: n,
                    l2: c,
                    m3: i,
                    m4: s
                }
            });
        }, i = !1, s = [];
        c._withStripped = !0;
    },
    1969: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1970), c = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = c.a;
    },
    1970: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var c = n(a(11));
            function i(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? i(Object(a), !0).forEach(function(t) {
                        (0, c.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : i(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var o = [ {
                code: "7",
                name: "通过面试",
                disabled: !1
            }, {
                code: "8",
                name: "未通过面试",
                disabled: !1
            } ], r = [ {
                title: "发函时间",
                aaa100: "aae043",
                dict: [ {
                    code: "1",
                    name: "当天"
                }, {
                    code: "2",
                    name: "三天内"
                }, {
                    code: "3",
                    name: "一周内"
                }, {
                    code: "4",
                    name: "一周前"
                } ]
            } ], u = [ {
                title: "简历状态",
                aaa100: "jlzt",
                dict: [ {
                    code: "0",
                    name: "未查看"
                }, {
                    code: "1",
                    name: "已查看"
                } ]
            }, {
                title: "工作经验",
                aaa100: "acc217"
            }, {
                title: "最低学历",
                aaa100: "aac011"
            }, {
                title: "排序方式",
                aaa100: "pxlb",
                dict: [ {
                    code: "1",
                    name: "按投递时间"
                }, {
                    code: "2",
                    name: "按简历完整度"
                }, {
                    code: "3",
                    name: "按工作经验"
                } ]
            } ], l = [ {
                title: "面试时间",
                aaa100: "acb222",
                dict: [ {
                    code: "1",
                    name: "今天及以后"
                }, {
                    code: "2",
                    name: "三天内"
                }, {
                    code: "3",
                    name: "一周内"
                }, {
                    code: "4",
                    name: "一周前"
                } ]
            } ], d = [ {
                title: "工作经验",
                aaa100: "acc217"
            }, {
                title: "最低学历",
                aaa100: "aac011"
            } ], h = {
                data: function() {
                    return {
                        company: "",
                        resumeInfo: {},
                        baseImgUrl: this.$baseImgSrc,
                        navBackGround: this.$baseImgSrc + "/static/images/ic_help_banner.png",
                        navBackGroundType: "UT02",
                        current: 0,
                        showScreen: !1,
                        showNone: !1,
                        showFeedBack: !1,
                        showFeedBacked: !1,
                        screenCodeList: r,
                        sendInvitateCondition: r,
                        unlookCondition: u,
                        waitInterviewCondition: l,
                        refuseCondition: d,
                        helpNav: [ {
                            name: "最新投递"
                        }, {
                            name: "已查看"
                        }, {
                            name: "已邀请"
                        }, {
                            name: "已回绝"
                        } ],
                        currentPage: 1,
                        pageSize: 5,
                        pageTotal: 0,
                        currentParam: null,
                        end: !1,
                        callList: [],
                        deliverList: [],
                        refuseList: [],
                        showAcc312: !1,
                        acc312: "",
                        acc312_dsc: "",
                        acc313: "",
                        reapp: {},
                        feedback: {},
                        params: {
                            year: !0,
                            month: !0,
                            day: !0,
                            hour: !0,
                            minute: !0,
                            second: !1
                        },
                        template: "1v1",
                        debugMode: !1,
                        cloudenv: "PRO",
                        evnArray: [ {
                            value: "PRO",
                            title: "PRO"
                        }, {
                            value: "CCC",
                            title: "CCC"
                        }, {
                            value: "DEV",
                            title: "DEV"
                        }, {
                            value: "UAT",
                            title: "UAT"
                        } ],
                        tapTime: "",
                        headerHeight: getApp().globalData.headerHeight,
                        statusBarHeight: getApp().globalData.statusBarHeight,
                        acc312List: o,
                        feedbackTextarea: {
                            background: "#F0F4F9",
                            borderRadius: "12rpx",
                            padding: "25rpx 30rpx"
                        },
                        acc315: "",
                        acb223: "",
                        acb221: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "2",
                            acz01t: "5"
                        }
                    };
                },
                onLoad: function(t) {
                    var a = this;
                    this.company = e.getStorageSync("userInfo"), this.company.aab001 ? (this.clickTab(this.helpNav[this.current], this.current), 
                    this.cz29Param.acz01q = this.company.aab001, this.cz29Param.acz01r = this.company.aab004) : this.$utils.showModal("提示", "未获取到单位信息,请重新登录！", !1, function(e) {
                        a.$utils.navigateTo("/pages/personPages/logins/login/login");
                    });
                },
                methods: {
                    radioGroupChange: function(e) {
                        this.acc312 = e;
                    },
                    viewResume: function(e) {
                        var t = this, a = {
                            method: "jy201_hrm108"
                        };
                        a.acc300 = e.acc300, a.acc676 = "1", this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(a) {
                            try {
                                if ("-1" == a.code) return void t.$utils.showToast(a.message ? a.message : "调用服务异常");
                                t.toResumeDetail(e);
                            } catch (e) {
                                t.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    toResumeDetail: function(e) {
                        this.$utils.navigateTo("/pages/unitPages/showResume/myResume?showButtom=0&item=" + encodeURIComponent(JSON.stringify(e)));
                    },
                    addMore: function() {
                        this.currentPage++, this.pageTotal < this.currentPage ? this.$utils.showToast("我是有底线的") : 0 == this.current || 1 == this.current ? this.getDeliverResumes() : 2 == this.current ? this.getCallResumes() : 3 == this.current && this.getRefuseResumes();
                    },
                    initCondition: function(e) {
                        this.currentPage = 1, this.pageTotal = 0, this.end = !1, this.showNone = !1, this.callList = [], 
                        this.deliverList = [], this.refuseList = [], this.current != e && (this.currentParam = {});
                    },
                    clickTab: function(e, t) {
                        this.current = t, this.initCondition(t), "已邀请" == e.name ? (this.screenCodeList = this.sendInvitateCondition, 
                        this.getCallResumes()) : "最新投递" == e.name || "已查看" == e.name ? (this.screenCodeList = this.unlookCondition, 
                        this.getDeliverResumes()) : "已回绝" == e.name && (this.screenCodeList = this.refuseCondition, 
                        this.getRefuseResumes());
                    },
                    getCallResumes: function() {
                        var e = this, t = {
                            method: "jy201_hrm116_1",
                            acc676: "2"
                        };
                        t.aab001 = this.company.aab001, t.pageSize = this.pageSize, t.pageNumber = this.currentPage, 
                        this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                e.pageTotal = t.pageBean.pages;
                                var a = t.pageBean.list;
                                a && a.length > 0 ? (e.callList = e.callList.concat(a), e.showNone = !1) : 1 == e.currentPage && (e.showNone = !0);
                            } catch (t) {
                                e.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    getDeliverResumes: function() {
                        var e = this, t = {
                            method: "jy201_hrm116_1"
                        };
                        t.aab001 = this.company.aab001, 0 == this.current ? t.acc676 = "0" : 1 == this.current && (t.acc676 = "1"), 
                        t.pageSize = this.pageSize, t.pageNumber = this.currentPage, this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                e.pageTotal = t.pageBean.pages;
                                var a = t.pageBean.list;
                                a && a.length > 0 ? (e.deliverList = e.deliverList.concat(a), e.showNone = !1) : 1 == e.currentPage && (e.showNone = !0);
                            } catch (t) {
                                e.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    getRefuseResumes: function() {
                        var e = this, t = {
                            method: "jy201_hrm116_1"
                        };
                        t.aab001 = this.company.aab001, t.acc676 = "3", t.pageSize = this.pageSize, t.pageNumber = this.currentPage, 
                        this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                e.pageTotal = t.pageBean.pages;
                                var a = t.pageBean.list;
                                a && a.length > 0 ? (e.refuseList = e.refuseList.concat(a), e.showNone = !1) : e.showNone = !0;
                            } catch (t) {
                                e.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    sendInvited: function(e) {
                        this.resumeInfo = e, this.cz29Param.acz01u = e.acc200, this.cz29Param.acz01w = e.acc200, 
                        this.cz29Param.acz01v = e.acc201, this.cz29Param.acz01s = "12", this.$refs.modalApply.open(e);
                    },
                    doSendInvited: function(e) {
                        var t = this;
                        e.aab004 = this.company.aab004, e.method = "jy201_hrm100", e.aab095 = "0", e.aab001 = this.company.aab001, 
                        e.aab004 = this.company.aab004, e.acc200 = this.resumeInfo.acc200s, e.aac001 = this.resumeInfo.aac001, 
                        e.acc300 = this.resumeInfo.acc300, e.acc04v = this.acc04v, e.yae100 = "10", this.$appRequest.post({
                            data: s(s({}, e), {}, {
                                isJq: !0,
                                jqFilterFlag: "1"
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == e.code) return void t.$utils.showToast(e.message ? e.message : "调用服务异常");
                                t.$utils.commonTipsModel("邀请成功").then(function() {
                                    t.clickTab(t.helpNav[t.current], t.current), t.company.aab001 && (t.cz29Param.acz01x = "邀请求职人员", 
                                    t.$appStorage.addFootprint(t, t.cz29Param));
                                });
                            } catch (e) {
                                t.$utils.showToast("调用服务异常");
                            }
                        });
                    },
                    refuseInvited: function(e) {
                        this.resumeInfo = e, this.cz29Param.acz01u = e.acc200, this.cz29Param.acz01w = e.acc200, 
                        this.cz29Param.acz01v = e.acc201, this.cz29Param.acz01s = "13", this.$refs.modalRefuse.open();
                    },
                    doSendRefuse: function(e) {
                        var t = this;
                        e.aab004 = this.company.aab004;
                        var a = {
                            method: "jy201_hrm108"
                        };
                        a.aac001 = this.resumeInfo.aac001, a.acc200 = this.resumeInfo.acc200s, a.acc300 = this.resumeInfo.acc300, 
                        a.acc676 = "3", a.acc302 = e.acb221, e.acb221 ? (a = Object.assign(a, e), this.$appRequest.post({
                            data: s(s({}, a), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == e.code) return void t.$utils.showToast(e.message ? e.message : "调用服务异常");
                                t.$utils.commonTipsModel("已拒绝").then(function() {
                                    t.clickTab(t.helpNav[t.current], t.current), t.company.aab001 && (t.cz29Param.acz01x = "拒绝求职人员", 
                                    t.$appStorage.addFootprint(t, t.cz29Param));
                                });
                            } catch (e) {
                                t.$utils.showToast("调用服务异常");
                            }
                            t.$refs.modalRefuse.close();
                        }).catch(function(e) {
                            t.$utils.showToast("调用服务异常!"), t.$refs.modalRefuse.close();
                        })) : this.$utils.showToast("请输入拒绝说明");
                    },
                    showFeedback: function(e) {
                        "7" == e.acc312 || "8" == e.acc312 ? (this.acc312 = e.acc312, this.acc312_dsc = this.$utils.queryCodeDesc("acc312", this.acc312), 
                        this.acc313 = e.acc313, this.showFeedBacked = !0) : "0" == e.acc312 && (this.feedback = e, 
                        this.showFeedBack = !0);
                    },
                    sendFeedback: function() {
                        var e = this, t = {
                            method: "updateCc31ByPerson"
                        };
                        t.acc310 = this.feedback.acc310, t.action_status = this.feedback.action_status, 
                        this.acc312 ? (t.acc312 = this.acc312, t.acc313 = this.acc313, t.acc314 = "", this.$utils.request(t, function(t) {
                            "-1" !== t.code ? (e.$utils.showToast("反馈成功"), setTimeout(function() {
                                e.closeFeedBack();
                            }, 500)) : e.$utils.showToast("调用服务异常");
                        })) : this.$utils.showToast("请选择反馈状态");
                    },
                    closeFeedBack: function() {
                        this.showFeedBack = !1, this.showAcc312 = !1, this.feedback = {}, this.acc312 = "", 
                        this.acc312_dsc = "", this.acc313 = "";
                    },
                    closeFeedBacked: function() {
                        this.showFeedBacked = !1;
                    },
                    confirmAcc312: function(e) {
                        this.acc312 = e[0].value, this.acc312_dsc = e[0].label;
                    },
                    deleteRefuseResume: function(e) {
                        var t = this;
                        this.$utils.showModal("提示", "确认删除此条简历信息吗？", !0, function(a) {
                            var n = {
                                method: "delCc30ByAcc300"
                            };
                            n.acc300 = e.acc300, t.$utils.request(n, function(e) {
                                "-1" !== e.code ? (t.$utils.showToast("删除成功"), setTimeout(function() {
                                    t.clickTab(t.helpNav[t.current], t.current);
                                }, 500)) : t.$utils.showToast("调用服务异常");
                            });
                        }, function(e) {});
                    },
                    getHeadImg: function(e) {
                        return e.aae707 ? this.$previewUrl + e.aae707 : "1" == e.aac004 ? this.$baseImgSrc + "/static/images/head1.png" : this.$baseImgSrc + "/static/images/head0.png";
                    },
                    handleChat: function(t) {
                        var a = this, n = {
                            method: "jy002_base104",
                            user_type: "3"
                        };
                        n.aac001 = t.aac001, this.$appRequest.post({
                            data: s(s({}, n), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.serviceSuccess) {
                                var n = t.data.user_id, c = "/pages/uim/chatOnline/index?loginId=" + e.getStorageSync("userInfo").user_id + "&chatId=" + n;
                                a.$utils.navigateTo(c);
                            } else a.$utils.showToast(t.errors[0].msg);
                        });
                    },
                    intoRoom: function(e) {
                        this.$utils.showToast("正在开发");
                    }
                }
            };
            t.default = h;
        }).call(this, a(2).default);
    },
    1971: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1972), c = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        t.default = c.a;
    },
    1972: function(e, t, a) {}
}, [ [ 1965, "common/runtime", "common/vendor" ] ] ]);