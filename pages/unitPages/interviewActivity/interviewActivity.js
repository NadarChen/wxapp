require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/interviewActivity/interviewActivity" ], {
    1916: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(1917));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1917: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1918), i = n(1920);
        for (var c in i) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(c);
        n(1922);
        var o = n(33), s = Object(o.default)(i.default, a.render, a.staticRenderFns, !1, null, "9c44af0e", null, !1, a.components, void 0);
        s.options.__file = "pages/unitPages/interviewActivity/interviewActivity.vue", t.default = s.exports;
    },
    1918: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1919);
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
    1919: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return o;
        }), n.d(t, "recyclableRender", function() {
            return c;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                sendInvitedModal: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("components/send-invited-modal/send-invited-modal") ]).then(n.bind(null, 3573));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uRadioGroup: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-radio-group/u-radio-group") ]).then(n.bind(null, 3255));
                },
                uRadio: function() {
                    return n.e("uview-ui/components/u-radio/u-radio").then(n.bind(null, 3262));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPicker: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-picker/u-picker") ]).then(n.bind(null, 3224));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.callList, function(t, n) {
                return {
                    $orig: e.__get_orig(t),
                    g0: "面试反馈" != e.helpNav[e.current].name && "邀请拒绝" != e.helpNav[e.current].name ? "已经同意" == e.helpNav[e.current].name && e.$utils.compareYH(e.nowDate, t.acb222) : null
                };
            })), n = String(e.company.aab001), a = String(e.company.aab001);
            e._isMounted || (e.e0 = function(t) {
                e.showTime = !0;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t,
                    m0: n,
                    m1: a
                }
            });
        }, c = !1, o = [];
        i._withStripped = !0;
    },
    1920: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1921), i = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = i.a;
    },
    1921: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = a(n(11));
            function c(e, t) {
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
                    t % 2 ? c(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = [ {
                code: "1",
                name: "通过面试",
                disabled: !1
            }, {
                code: "2",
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
            } ], h = [ {
                title: "工作经验",
                aaa100: "acc217"
            }, {
                title: "最低学历",
                aaa100: "aac011"
            } ], d = {
                data: function() {
                    return {
                        company: "",
                        resumeInfo: {},
                        baseImgUrl: this.$baseImgSrc,
                        navBackGround: this.$baseImgSrc + "/static/images/ic_help_banner.png",
                        current: 0,
                        showScreen: !1,
                        showNone: !1,
                        showFeedBack: !1,
                        showFeedBacked: !1,
                        showReappointment: !1,
                        showTime: !1,
                        screenCodeList: r,
                        sendInvitateCondition: r,
                        unlookCondition: u,
                        waitInterviewCondition: l,
                        refuseCondition: h,
                        customStyle: {
                            color: "#999999"
                        },
                        helpNav: [ {
                            name: "待同意"
                        }, {
                            name: "已经同意"
                        }, {
                            name: "邀请拒绝"
                        }, {
                            name: "面试反馈"
                        } ],
                        currentPage: 1,
                        pageSize: 5,
                        pageTotal: 0,
                        currentParam: null,
                        end: !1,
                        callList: [],
                        feedbackList: [],
                        showAcc312: !1,
                        acc312: "",
                        acc312_dsc: "",
                        acc313: "",
                        reapp: {},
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
                        acc312List: s,
                        feedbackTextarea: {
                            background: "#F0F4F9",
                            borderRadius: "12rpx",
                            padding: "25rpx 30rpx"
                        },
                        acc315: "",
                        invitedType: [ {
                            name: "线下面试",
                            value: "0"
                        }, {
                            name: "线上面试",
                            value: "1"
                        } ],
                        acb223: "",
                        acb221: "",
                        nowDate: new Date(),
                        timer: null
                    };
                },
                onShow: function(t) {
                    this.company = e.getStorageSync("userInfo"), this.company.aab001 ? this.clickTab(this.helpNav[this.current], this.current) : this.$utils.navigateTo("/pages/personPages/logins/loginAccount/loginAccount");
                },
                watch: {
                    callList: function(e, t) {
                        "已经同意" == this.helpNav[this.current].name ? (this.timer && (clearInterval(this.timer), 
                        this.timer = null), this.timer = setInterval(this.countDown, 1e3)) : this.timer && (clearInterval(this.timer), 
                        this.timer = null);
                    },
                    current: function(e) {
                        "已经同意" == this.helpNav[e].name ? (this.timer && clearInterval(this.timer), this.timer = setInterval(this.countDown, 1e3)) : this.timer && (clearInterval(this.timer), 
                        this.timer = null);
                    }
                },
                beforeDestroy: function() {
                    this.timer && (clearInterval(this.timer), this.timer = null);
                },
                methods: {
                    countDown: function() {
                        var e = this;
                        this.callList.forEach(function(t) {
                            if (t.acb222) {
                                try {
                                    var n = t.acb222.replace(/-/g, "/"), a = new Date(n).getTime(), i = new Date().getTime();
                                    if (a <= i) return void (t.timeDiff = "面试时间已过");
                                    var c = (a - i) / 1e3, o = Math.floor(c / 60 / 60 / 24), s = Math.floor(c / 60 / 60 % 24), r = Math.floor(c / 60 % 60), u = Math.floor(c % 60);
                                    s = s < 10 ? "0" + s : s, r = r < 10 ? "0" + r : r, u = u < 10 ? "0" + u : u, t.timeDiff = "距离面试开始还剩".concat(o, "天").concat(s, "小时").concat(r, "分钟").concat(u, "秒");
                                } catch (e) {
                                    console.error("日期计算错误", e), t.timeDiff = "日期格式错误";
                                }
                                e.$forceUpdate();
                            }
                        });
                    },
                    radioGroupChange: function(e) {
                        this.acc312 = e;
                    },
                    toResumeDetail: function(e) {
                        var t = e;
                        delete t.timeDiff, delete t.acb221, this.$utils.navigateTo("/pages/unitPages/showResume/myResume?type=1&showButtom=0&item=" + JSON.stringify(e));
                    },
                    addMore: function() {
                        this.currentPage++, this.pageTotal < this.currentPage ? this.$utils.showToast("我是有底线的") : 0 == this.current ? this.getCallResumes({
                            acc04z: "0"
                        }) : 1 == this.current ? this.getCallResumes({
                            acc04z: "1"
                        }) : 2 == this.current ? this.getCallResumes({
                            acc04z: "2"
                        }) : 3 == this.current && this.getCallResumes({
                            acc312: "00"
                        });
                    },
                    initCondition: function(e) {
                        this.currentPage = 1, this.pageTotal = 0, this.end = !1, this.showNone = !1, this.callList = [], 
                        this.current != e && (this.currentParam = {});
                    },
                    clickTab: function(e, t) {
                        this.initCondition(t), "待同意" == e.name ? (this.screenCodeList = this.sendInvitateCondition, 
                        this.getCallResumes({
                            acc04z: "0"
                        })) : "已经同意" == e.name ? (this.screenCodeList = this.unlookCondition, this.getCallResumes({
                            acc04z: "1"
                        })) : "邀请拒绝" == e.name ? (this.screenCodeList = this.waitInterviewCondition, this.getCallResumes({
                            acc04z: "2"
                        })) : "面试反馈" == e.name && this.getCallResumes({
                            acc312: "00"
                        }), this.current = t;
                    },
                    getCallResumes: function(e) {
                        var t = this, n = o({}, e);
                        n.method = "jy201_hrm121_1", n.aab001 = this.company.aab001, n.pageSize = this.pageSize, 
                        n.pageNumber = this.currentPage, this.$appRequest.post({
                            data: o(o({}, n), {}, {
                                isJq: !0,
                                paginationModel: "mostCount"
                            }),
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                t.pageTotal = e.pageBean.pages;
                                var n = e.pageBean.list;
                                n && n.length > 0 ? (t.callList = t.callList.concat(n), t.showNone = !1) : 1 == t.currentPage && (t.showNone = !0);
                            } catch (e) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    getFeedback: function() {
                        var e = this, t = {
                            method: "jy201_hrm121"
                        };
                        t.aab001 = this.company.aab001, t.acc312 = "00", t.pageSize = this.pageSize, t.pageNumber = this.currentPage, 
                        this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.serviceSuccess) {
                                e.pageTotal = t.data.pageBean.pages;
                                var n = t.data.pageBean.list;
                                n && n.length > 0 ? (e.feedbackList = e.feedbackList.concat(n), e.showNone = !1) : e.showNone = !0;
                            } else e.$utils.showToast("请求异常");
                        });
                    },
                    invitedTypeChange: function(e) {
                        this.acc315 = e;
                    },
                    sendInvited: function(e) {
                        this.resumeInfo = e, this.$refs.modalApply.open();
                    },
                    doSendInvited: function(e) {
                        var t = this;
                        e.aab004 = this.company.aab004;
                        var n = {
                            method: "updateCc30ByYcc301",
                            yae100: "10",
                            ycc301Type: "2"
                        };
                        n.aac001 = this.resumeInfo.aac001, n.acc200 = this.resumeInfo.acc200, n.acc300 = this.resumeInfo.acc300, 
                        n = Object.assign(n, e), this.$utils.request(n, function(e) {
                            "-1" !== e.code ? t.$utils.showToast("邀请成功") : t.$utils.showToast("调用服务异常");
                        });
                    },
                    refuseInvited: function(e) {
                        this.resumeInfo = e, this.$refs.modalRefuse.open();
                    },
                    doSendRefuse: function(e) {
                        var t = this;
                        e.aab004 = this.company.aab004;
                        var n = {
                            method: "updateCc30ByYcc301",
                            ycc301Type: "3"
                        };
                        n.aac001 = this.resumeInfo.aac001, n.acc200 = this.resumeInfo.acc200, n.acc300 = this.resumeInfo.acc300, 
                        n = Object.assign(n, e), this.$utils.request(n, function(e) {
                            "-1" !== e.code ? t.$utils.showToast("拒绝成功") : t.$utils.showToast("调用服务异常");
                        });
                    },
                    confirmTime: function(e) {
                        this.reapp.acb222s = e.year + "-" + e.month + "-" + e.day + " " + e.hour + ":" + e.minute + ":00";
                    },
                    openReappointment: function(e) {
                        this.reapp = e, this.showReappointment = !0;
                    },
                    closeReappointment: function() {
                        this.showReappointment = !1;
                    },
                    doReappointment: function() {
                        var e = this, t = {
                            method: "jy201_hrm122"
                        };
                        t.acb222 = this.reapp.acb222s, t.acc310 = this.reapp.acc310, t.action_status = this.reapp.action_status, 
                        t.acc315 = this.acc315, t.acb223 = this.acb223, t.acb220 = this.reapp.acb220, t.acb213 = this.reapp.acb213, 
                        t.aac003 = this.reapp.aac003, t.acb224 = this.reapp.acb224, t.acb225 = this.reapp.acb225, 
                        t.acb221 = this.acb221, t.acc315 ? t.acb222 ? "0" != t.acc315 || this.acb223 ? this.acb221 ? this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("重新预约面试成功!").then(function() {
                                    e.clickTab(e.helpNav[e.current], e.current), e.acb221 = "", e.showReappointment = !1;
                                });
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        }).catch(function(t) {
                            e.$utils.commonTipsModel("调用服务异常!"), e.showReappointment = !1;
                        }) : this.$utils.showToast("请输入邀请说明!") : this.$utils.showToast("请输入面试地址!") : this.$utils.showToast("请选择面试时间!") : this.$utils.showToast("请选择面试方式!");
                    },
                    showFeedback: function(e) {
                        "0" == e.acc312 && (this.feedback = e, this.showFeedBack = !0);
                    },
                    sendFeedback: function() {
                        var e = this, t = {
                            method: "jy201_hrm123"
                        };
                        t.acc310 = this.feedback.acc310, this.acc312 ? this.acc313 ? (t.acc312 = this.acc312, 
                        t.acc313 = this.acc313, t.acc314 = "", this.$appRequest.post({
                            data: t,
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void e.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                e.$utils.commonTipsModel("面试反馈成功!").then(function() {
                                    e.clickTab(e.helpNav[e.current], e.current), e.showFeedBack = !1;
                                });
                            } catch (t) {
                                e.$utils.commonTipsModel("调用服务器异常");
                            }
                        }).catch(function(t) {
                            e.$utils.commonTipsModel("调用服务异常!"), e.showFeedBack = !1;
                        })) : this.$utils.showToast("请填写反馈信息") : this.$utils.showToast("请选择反馈状态");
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
                        this.$utils.showModal("提示", "确认删除此条简历信息吗？", !0, function(n) {
                            var a = {
                                method: "delCc30ByAcc300"
                            };
                            a.acc300 = e.acc300, t.$utils.request(a, function(e) {
                                "-1" !== e.code ? (t.$utils.showToast("删除成功"), setTimeout(function() {
                                    t.clickTab(t.helpNav[t.current], t.current);
                                }, 500)) : t.$utils.showToast("调用服务异常");
                            });
                        }, function(e) {});
                    },
                    getHeadImg: function(e) {
                        return e.aae707 ? this.$downLoadImgSrc + e.aae707 : "1" == e.aac004 ? this.$baseImgSrc + "/static/images/head1.png" : this.$baseImgSrc + "/static/images/head0.png";
                    },
                    closeScreen: function(e) {
                        this.initCondition(), this.currentParam = e, this.showScreen = !1, "已邀请" == this.helpNav[this.current].name ? this.getCallResumes() : "新投递" == this.helpNav[this.current].name ? this.getDeliverResumes() : "待面试" == this.helpNav[this.current].name ? this.getinterviewResumes() : "已回绝" == this.helpNav[this.current].name ? this.getRefuseResumes() : "已反馈" == this.helpNav[this.current].name && this.getFeedback();
                    },
                    handleChat: function(e) {
                        var t = {
                            type: "2",
                            id: this.company.aab001,
                            name: this.company.aab004,
                            ctype: "1",
                            cid: e.aac001,
                            cname: e.aac003,
                            flag: 0,
                            groupId: ""
                        };
                        this.$utils.toIM(t);
                    },
                    intoRoom: function(e) {
                        this.$utils.showToast("正在开发");
                    }
                }
            };
            t.default = d;
        }).call(this, n(2).default);
    },
    1922: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1923), i = n.n(a);
        for (var c in a) [ "default" ].indexOf(c) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(c);
        t.default = i.a;
    },
    1923: function(e, t, n) {}
}, [ [ 1916, "common/runtime", "common/vendor" ] ] ]);