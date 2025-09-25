(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/cloud/teacherResDetails" ], {
    269: function(e, t, o) {
        "use strict";
        (function(e, t) {
            var a = o(4);
            o(26), a(o(25));
            var s = a(o(270));
            e.__webpack_require_UNI_MP_PLUGIN__ = o, t(s.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    270: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(271), s = o(273);
        for (var n in s) [ "default" ].indexOf(n) < 0 && function(e) {
            o.d(t, e, function() {
                return s[e];
            });
        }(n);
        o(275);
        var i = o(33), r = Object(i.default)(s.default, a.render, a.staticRenderFns, !1, null, "3dcd0a54", null, !1, a.components, void 0);
        r.options.__file = "pagesJs/student/cloud/teacherResDetails.vue", t.default = r.exports;
    },
    271: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(272);
        o.d(t, "render", function() {
            return a.render;
        }), o.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), o.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), o.d(t, "components", function() {
            return a.components;
        });
    },
    272: function(e, t, o) {
        "use strict";
        var a;
        o.r(t), o.d(t, "render", function() {
            return s;
        }), o.d(t, "staticRenderFns", function() {
            return i;
        }), o.d(t, "recyclableRender", function() {
            return n;
        }), o.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uIcon: function() {
                    return o.e("uview-ui/components/u-icon/u-icon").then(o.bind(null, 3180));
                },
                uLoadmore: function() {
                    return o.e("uview-ui/components/u-loadmore/u-loadmore").then(o.bind(null, 3248));
                },
                uInput: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-input/u-input") ]).then(o.bind(null, 3210));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var s = function() {
            var e = this, t = (e.$createElement, e._self._c, 0 === e.currentIndex ? e.courseList.length : null), o = 0 === e.currentIndex && t > 0 ? e.__map(e.courseList, function(t, o) {
                var a = e.__get_orig(t), s = t.children && t.children.length > 0, n = t.isShow && t.children && t.children.length > 0, i = e.__map(t.children, function(t, o) {
                    return {
                        $orig: e.__get_orig(t),
                        g3: n ? t.children && t.children.length > 0 : null,
                        l1: n ? e.__map(t.children, function(o, a) {
                            var s = e.__get_orig(o), n = t.isShow && t.children && t.children.length > 0;
                            return {
                                $orig: s,
                                g4: n,
                                g5: n ? o.children && o.children.length > 0 : null,
                                l0: n ? e.__map(o.children, function(t, a) {
                                    return {
                                        $orig: e.__get_orig(t),
                                        g6: o.isShow && o.children && o.children.length > 0
                                    };
                                }) : null
                            };
                        }) : null
                    };
                });
                return {
                    $orig: a,
                    g1: s,
                    g2: n,
                    l2: i
                };
            }) : null, a = 1 === e.currentIndex ? e.list.length : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    l3: o,
                    g7: a
                }
            });
        }, n = !1, i = [];
        s._withStripped = !0;
    },
    273: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(274), s = o.n(a);
        for (var n in a) [ "default" ].indexOf(n) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(n);
        t.default = s.a;
    },
    274: function(e, t, o) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = {
                data: function() {
                    return {
                        scrollTop: 0,
                        toViewId: "",
                        tabList: [ {
                            name: "课程目录",
                            id: 0
                        }, {
                            name: "课程互动",
                            id: 1
                        } ],
                        currentIndex: 0,
                        total: 0,
                        list: [],
                        queryPm: {
                            pageSize: 10,
                            pageIndex: 1,
                            de002: ""
                        },
                        isNull: !1,
                        isLoad: !0,
                        status: "loading",
                        loadText: {
                            loadmore: "点击加载更多",
                            loading: "正在加载...",
                            nomore: "没有更多了"
                        },
                        placeholder: "我要留言",
                        applyVlue: "",
                        isApply: !1,
                        autoHeight: !0,
                        height: 30,
                        catalogList: [],
                        form: {},
                        applyIndex: "",
                        staticSrc01: this.$baseImgTwoSrc + "/images/stu-schedule.icon01.png",
                        nullSrc02: this.$baseImgTwoSrc + "/images/stu-null-icon02.png",
                        bgScr: this.$baseImgTwoSrc + "/images/stu-famousTeacher-icon04.png",
                        headScr02: this.$baseImgTwoSrc + "/images/stu-course-icon03.png",
                        courseScr03: this.$baseImgTwoSrc + "/images/stu-course-icon01.png",
                        courseScr04: this.$baseImgTwoSrc + "/images/stu-course-icon02.png",
                        commentScr01: this.$baseImgTwoSrc + "/images/stu-course-icon03.png",
                        info: {},
                        collectIcon01: this.$baseImgTwoSrc + "/images/stu-collect-icon01.png",
                        collectIcon02: this.$baseImgTwoSrc + "/images/stu-collect-icon02.png",
                        iscollect: 0,
                        bde009Url: "",
                        courseTotal: 0,
                        courseList: [],
                        courseQueryPm: {
                            pageSize: 10,
                            pageIndex: 1,
                            bde002: ""
                        },
                        courseIsNull: !1,
                        courseIsLoad: !0,
                        courseIstatus: "loading",
                        collectParams: {
                            de002: 1,
                            de003: "",
                            aac044: ""
                        },
                        userToken: "",
                        roleObj: {},
                        isPurchase: 0
                    };
                },
                onShow: function() {
                    console.log("瞎说--------------------------------------");
                    var t = e.getStorageSync("xas-token");
                    e.getStorageSync("userInfo"), this.userToken = t, this.roleObj = e.getStorageSync("roleObj"), 
                    t && t && (this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? this.isGetPage() : this.getPersonSignStar());
                },
                onLoad: function(e) {
                    console.log(e, "e--------------------------------------"), this.info = e, e.bde001 && (this.collectParams.de003 = e.bde001, 
                    this.showPage(), this.courseQueryPm.bde002 = this.info.bde001, this.courseQueryPm.pageIndex = 1, 
                    this.coursePage(), this.queryPm.de002 = this.info.bde001, this.queryPm.pageIndex = 1, 
                    this.showListPgae());
                },
                methods: {
                    getPersonSignStar: function() {
                        var t = this;
                        console.log(this.userToken, "this.userToken-----------------"), this.$appRequest.post({
                            url: "/app-api/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656897581466632194"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(o) {
                            "0" === o.appcode ? o.data.userAccount && null !== o.data.userAccount && "" !== o.data.userAccount ? (e.setStorageSync("roleObj", {
                                userAccount: o.data.userAccount,
                                userName: o.data.userName,
                                userCode: o.data.userCode,
                                accessToken: o.data.accessToken,
                                refreshToken: o.data.refreshToken,
                                isIn: o.data.isIn,
                                bdc026: o.data.bdc026,
                                bdc002: o.data.bdc002
                            }), t.roleObj = o.data, t.isGetPage()) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === o.appcode && t.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(o) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                t.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    setDatePage: function(e) {
                        var t = this;
                        e.forEach(function(e) {
                            e.isShow = !1, e.children && e.children.length > 0 && t.setDatePage(e.children);
                        });
                    },
                    coursePage: function() {
                        var e = this;
                        this.courseIsNull = !1, this.courseIsLoad = !0, this.courseIstatus = "loading", 
                        console.log(this.courseQueryPm, "this.courseQueryPm群---------------"), this.$appRequest.post({
                            url: "/app-api/approval/teachingResource/listChapter",
                            data: this.courseQueryPm,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (t.data.data && null !== t.data.data && t.data.data.length > 0 && t.data.data.forEach(function(t) {
                                t.isShow = !1, t.children && t.children.length > 0 && e.setDatePage(t.children);
                            }), e.courseQueryPm.pageIndex < 2 ? (e.courseList = [], t.data.data && null !== t.data.data && t.data.data.length > 0 && (e.courseList = t.data.data)) : t.data.data && null !== t.data.data && t.data.data.length > 0 && e.courseList.push.apply(e.courseList, t.data.data), 
                            e.courseTotal = t.data.total, e.courseList.length < e.courseTotal ? (console.log(e.courseList, "loadmore"), 
                            e.courseIstatus = "loadmore") : (console.log(e.courseList, "nomore"), e.courseIstatus = "nomore"), 
                            0 === e.courseList.length ? (e.courseIsNull = !0, e.courseIsLoad = !1) : e.courseIsNull = !1, 
                            console.log(e.courseList, "courseList"), console.log(e.courseIstatus, "status-------------------"));
                        });
                    },
                    collectPage: function() {
                        this.collectParams.aac044 = this.roleObj.userAccount, this.collectParams.de002 = 2, 
                        this.getResourcePage(2);
                    },
                    isGetPage: function() {
                        var e = this;
                        console.log(this.roleObj.userAccount, "this.roleObj.userAccount-------------"), 
                        console.log(this.info.bde001, "this.roleObj.bde001"), this.$appRequest.post({
                            url: "/app-api/approval/teachingResource/isCollect",
                            data: {
                                aac044: this.roleObj.userAccount,
                                de003: this.info.bde001
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            "0" === t.appcode && (e.iscollect = 0, e.isPurchase = 0, t.data.collect && (e.iscollect = 1), 
                            t.data.purchase && (e.isPurchase = 1));
                        });
                    },
                    getResourcePage: function() {
                        var t = this;
                        console.log(this.collectParams, "this.collectParams-----------------"), this.$appRequest.post({
                            url: "/app-api/approval/teachingResource/addCollect",
                            data: this.collectParams,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(o) {
                            "0" === o.appcode && (o.data ? e.showToast({
                                title: "操作成功！",
                                icon: "none"
                            }) : e.showToast({
                                title: "操作失败！",
                                icon: "none"
                            }), t.isGetPage());
                        });
                    },
                    isRegisterPage: function(t) {
                        console.log(t, "isRegisterPage------------");
                        var o = e.getStorageSync("xas-token"), a = e.getStorageSync("userInfo");
                        if (this.userToken = o, this.roleObj = e.getStorageSync("roleObj"), o && a) this.roleObj.userName && null !== this.roleObj.userName && "" !== this.roleObj.userName && this.roleObj.userAccount && null !== this.roleObj.userAccount && "" !== this.roleObj.userAccount ? 1 === t ? (this.collectParams.aac044 = this.roleObj.userAccount, 
                        this.collectParams.de002 = 1, 0 === this.isPurchase && this.getResourcePage(1)) : 2 === t ? this.applySubmitPage() : 3 === t && this.collectPage() : this.getPersonSign(t); else {
                            var s = this;
                            e.showModal({
                                title: "提示",
                                content: "无登录信息，请重新登录",
                                success: function(t) {
                                    t.confirm ? (console.log("用户点击确定"), e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), 
                                    e.removeStorageSync("roleObj"), s.$utils.navigateTo("/pages/personPages/logins/login/login")) : t.cancel && console.log("用户点击取消");
                                }
                            });
                        }
                    },
                    getPersonSign: function(t, o) {
                        var a = this;
                        console.log(this.userToken, "this.userToken-----------------"), this.$appRequest.post({
                            url: "/app-api/uc/auth/wxappAuthentication",
                            data: {
                                token: this.userToken,
                                userTypeCode: "1656897581466632194"
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            "0" === t.appcode ? t.data.userAccount && null !== t.data.userAccount && "" !== t.data.userAccount ? (e.setStorageSync("roleObj", {
                                userAccount: t.data.userAccount,
                                userName: t.data.userName,
                                userCode: t.data.userCode,
                                accessToken: t.data.accessToken,
                                refreshToken: t.data.refreshToken,
                                isIn: t.data.isIn,
                                bdc026: t.data.bdc026,
                                bdc002: t.data.bdc002
                            }), a.roleObj = t.data, 1 === o ? (a.collectParams.aac044 = a.roleObj.userAccount, 
                            a.collectParams.de002 = 1, 0 === a.isPurchase && a.getResourcePage(1)) : 2 === o ? a.applySubmitPage() : 3 === o && a.collectPage()) : e.showToast({
                                title: "您还不是学员，请报名参加培训吧！",
                                icon: "none",
                                duration: 4e3
                            }) : "1008611" === t.appcode && a.$utils.showModalOnce("提示", "登录过期，请重新登录", !1, function(t) {
                                e.removeStorageSync("xas-token"), e.removeStorageSync("userInfo"), e.removeStorageSync("roleObj"), 
                                a.$utils.navigateTo("/pages/personPages/logins/login/login");
                            });
                        });
                    },
                    applySubmitPage: function() {
                        var t = this;
                        console.log(this.applyVlue, "applyVlue---------------------------------------------------"), 
                        null !== this.applyVlue && "" !== this.applyVlue ? this.$appRequest.post({
                            url: "/app-api/approval/messageBoard/leaveWord",
                            data: {
                                de002: this.info.bde001,
                                de004: this.applyVlue,
                                de005: e.getStorageSync("roleObj").userAccount,
                                de006: e.getStorageSync("roleObj").userName
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(o) {
                            "0" === o.appcode && (t.applyVlue = "", t.queryPm.pageIndex = 1, t.showListPgae(), 
                            e.showToast({
                                title: "留言成功！",
                                icon: "none"
                            }));
                        }) : e.showToast({
                            title: "请输入留言内容！",
                            icon: "none"
                        });
                    },
                    loadMoreData: function() {
                        this.list.length < this.total && (this.queryPm.pageIndex++, this.showListPgae());
                    },
                    showListPgae: function() {
                        var e = this;
                        this.isNull = !1, this.isLoad = !0, this.status = "loading", console.log(this.queryPm, "this.queryPm群---------------"), 
                        this.$appRequest.post({
                            url: "/app-api/approval/messageBoard/leaveWordPage",
                            data: this.queryPm,
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.queryPm.pageIndex < 2 ? (e.list = [], 
                            t.data.data && null !== t.data.data && t.data.data.length > 0 && (e.list = t.data.data)) : t.data.data && null !== t.data.data && t.data.data.length > 0 && e.list.push.apply(e.list, t.data.data), 
                            e.total = t.data.total, e.list.length < e.total ? (console.log(e.list, "loadmore"), 
                            e.status = "loadmore") : (console.log(e.list, "nomore"), e.status = "nomore"), 0 === e.list.length ? (e.isNull = !0, 
                            e.isLoad = !1) : e.isNull = !1, console.log(e.list, "List"), console.log(e.status, "status-------------------"));
                        });
                    },
                    showPage: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: "/app-api/approval/teachingResource/detail",
                            data: {
                                de001: this.info.bde001
                            },
                            loadStyle: !0,
                            headToken: !0
                        }).then(function(t) {
                            console.log(t, "res----------------------------------"), "0" === t.appcode && (e.bde009Url = "", 
                            t.data.bde009 && null !== t.data.bde009 && "" !== t.data.bde009 && (t.data.bde009Obj = JSON.parse(t.data.bde009), 
                            e.bde009Url = t.data.bde009Obj.fileBase64 && null !== t.data.bde009Obj.fileBase64 && "" !== t.data.bde009Obj.fileBase64 ? t.data.bde009Obj.fileBase64 : ""), 
                            e.form = t.data);
                        });
                    },
                    getData: function(e) {
                        var t = this;
                        e.forEach(function(e) {
                            e.isShow = !1, e.children && null !== e.children && e.children.length > 0 && t.getData(e.children);
                        });
                    },
                    catalogChange: function(e) {
                        this.courseList[e].isShow = !this.courseList[e].isShow, this.$forceUpdate();
                    },
                    catalogChangeTwo: function(e, t) {
                        this.courseList[e].children[t].isShow = !this.courseList[e].children[t].isShow, 
                        this.$forceUpdate();
                    },
                    catalogChangeThree: function(e, t, o) {
                        this.courseList[e].children[t].children[o].isShow = !this.courseList[e].children[t].children[o].isShow, 
                        this.$forceUpdate();
                    },
                    delPage: function(t) {
                        var o = this;
                        e.showModal({
                            title: "温馨提示",
                            content: "确定要删除该留言吗？",
                            success: function(a) {
                                a.confirm ? (console.log("用户点击确定"), o.$appRequest.post({
                                    url: "/app-api/approval/messageBoard/deleteOne",
                                    data: {
                                        de001: t.de001
                                    },
                                    loadStyle: !0,
                                    headToken: !0
                                }).then(function(t) {
                                    "0" === t.appcode && (o.queryPm.pageIndex = 1, o.showListPgae(), e.showToast({
                                        title: "删除成功！",
                                        icon: "none"
                                    }));
                                })) : a.cancel && console.log("用户点击取消");
                            }
                        });
                    },
                    applyPage: function(e, t) {
                        this.de001 = e.de001, this.applyVlue = "", this.isApply = !this.isApply, this.applyIndex = "", 
                        this.isApply && (this.applyIndex = t);
                    },
                    tabChange: function(e, t) {
                        console.log("tab-----------item", e), this.currentIndex = e.id;
                    }
                }
            };
            t.default = o;
        }).call(this, o(2).default);
    },
    275: function(e, t, o) {
        "use strict";
        o.r(t);
        var a = o(276), s = o.n(a);
        for (var n in a) [ "default" ].indexOf(n) < 0 && function(e) {
            o.d(t, e, function() {
                return a[e];
            });
        }(n);
        t.default = s.a;
    },
    276: function(e, t, o) {}
}, [ [ 269, "common/runtime", "common/vendor" ] ] ]);