(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobFairSignIn/jobFairSignIn" ], {
    1153: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(1154));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1154: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1155), i = n(1157);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        n(1317);
        var s = n(33), r = Object(s.default)(i.default, a.render, a.staticRenderFns, !1, null, "23eb04da", null, !1, a.components, void 0);
        r.options.__file = "pages/find/jobFairSignIn/jobFairSignIn.vue", t.default = r.exports;
    },
    1155: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1156);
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
    1156: function(e, t, n) {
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
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uPopup: function() {
                    return n.e("uview-ui/components/u-popup/u-popup").then(n.bind(null, 3173));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(n.bind(null, 3481));
                },
                uCheckbox: function() {
                    return n.e("uview-ui/components/u-checkbox/u-checkbox").then(n.bind(null, 3269));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.fairInfo.ycb336 ? e.$utils.queryCodeDesc("ycb336", e.fairInfo.ycb336) : null), n = e.fairInfo.ycb341 ? e.$utils.queryCodeDesc("ycb341", e.fairInfo.ycb341) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    1157: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1158), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    1158: function(e, t, n) {
        "use strict";
        (function(e, a) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = {
                onLoad: function(t) {
                    t.scene && Object.assign(t, this.getScene(t.scene)), this.acb330 = t.acb330, this.ycb336 = t.ycb336, 
                    this.userInfo = e.getStorageSync("userInfo"), this.fnQueryFairDetal(), this.fnGetJobFairComList(), 
                    this.$utils.share();
                },
                onShow: function() {
                    this.checkSession();
                },
                data: function() {
                    return {
                        userInfo: {},
                        fairInfo: {},
                        end_flag: !1,
                        showNone: !1,
                        is_apply: !1,
                        liveShow: !1,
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
                        acb339: "",
                        comList: [],
                        currentPage: "1",
                        pageSize: "8",
                        pageTotal: 0,
                        acb330: "",
                        aab001: "",
                        ycb336: "",
                        acb210s: [],
                        acb273s: [],
                        acb32b: "",
                        loginFlag: -1
                    };
                },
                methods: {
                    getScene: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                        if ("" == e) return {};
                        var t = {}, n = decodeURIComponent(e).split("&");
                        return n.forEach(function(e) {
                            var n = e.split("=");
                            t[n[0]] = n[1];
                        }), t;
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
                    checkSession: function() {
                        var t = this;
                        e.getStorageSync("wxTel") ? t.getPersonBaseInfo() : (t.getOpenid(), t.userInfo = {}, 
                        t.$forceUpdate());
                    },
                    getOpenid: function() {
                        var t = this;
                        a.login({
                            success: function(n) {
                                if (n.code) {
                                    var a = {
                                        code: n.code
                                    };
                                    t.$appRequest.post({
                                        url: t.$host + "/frontRestService/frontLoginRestService/getOpenId",
                                        data: a,
                                        loadStyle: !0
                                    }).then(function(t) {
                                        if (t.data && t.data.resultData && t.data.resultData.data) {
                                            var n = t.data.resultData.data;
                                            e.setStorageSync("session_key", n.session_key), e.setStorageSync("openid", n.openid);
                                        } else e.showModal({
                                            title: "提示",
                                            showCancel: !1,
                                            content: "服务器出错，获取登录信息openid失败",
                                            success: function(e) {}
                                        });
                                    });
                                }
                            },
                            fail: function(e) {}
                        });
                    },
                    getPhoneNumber: function(t) {
                        var a = e.getStorageSync("session_key"), i = t.mp.detail.encryptedData, o = t.mp.detail.iv;
                        if (a || i || o) {
                            var s = new (n(1159))(e.getAccountInfoSync().miniProgram.appId, a).decryptData(i, o);
                            "getPhoneNumber:ok" == t.mp.detail.errMsg ? (e.setStorageSync("wxTel", s.phoneNumber), 
                            this.login()) : this.$utils.showToast("获取手机号失败，请刷新重试");
                        } else this.$utils.showToast("未获取到关键信息，不可登录");
                    },
                    login: function() {
                        var t = this, n = e.getStorageSync("wxTel"), a = e.getStorageSync("openid");
                        n ? t.$appRequest.post({
                            url: t.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "wxLoginForPerson",
                                openid: a,
                                phone_mob: n
                            },
                            loadStyle: !0
                        }).then(function(n) {
                            if (n.data && n.data.resultData) {
                                var a = n.data.resultData;
                                if ("1" != a.code) return void t.$utils.commonTipsModel(a.message);
                                var i = JSON.parse(a.data.accountInfo);
                                e.setStorageSync("memberId", i.user_id), e.setStorageSync("user_id", i.user_id), 
                                t.userInfo.user_id = i.user_id, t.getPersonBaseInfo();
                            }
                        }) : this.$utils.showToast("未获取到有效手机号");
                    },
                    getPersonBaseInfo: function() {
                        var t = this, n = e.getStorageSync("memberId");
                        n && this.$appRequest.post({
                            url: this.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "getPerInfoByAac002",
                                user_id: n
                            },
                            loadStyle: !0
                        }).then(function(n) {
                            if (n.data && n.data.resultData) {
                                var a = n.data.resultData;
                                if ("1" == a.code) {
                                    var i = a.data.ac01;
                                    i && (e.getStorageSync("userInfo") && e.getStorageSync("userInfo").expert && (i.expert = e.getStorageSync("userInfo").expert), 
                                    e.setStorageSync("userInfo", i), t.userInfo = i), t.loginFlag = "1", t.signInCheck();
                                } else t.loginFlag = "0", t.signInCheck();
                                t.$forceUpdate();
                            } else t.$utils.commonTipsModel(n.data.resultData.message);
                        });
                    },
                    fnQueryFairDetal: function() {
                        var e = {}, t = this;
                        e.method = "getJobFairInfoById", e.acb330 = this.acb330, this.userInfo.aab001 && (t.aab001 = this.userInfo.aab001, 
                        e.aab001 = this.userInfo.aab001, e.flag = "1"), this.userInfo.aac001 && (e.aac001 = this.userInfo.aac001, 
                        this.liveShow = !0), this.$utils.request(e, function(e) {
                            if ("-1" != e.code) {
                                var n = e.data.jobFairMap, a = t.$utils.dateFormat(new Date(n.acb333)), i = t.$utils.dateFormat(new Date(n.acb334)), o = t.$utils.dateFormat();
                                t.end_flag = !(o > a && o < i), n.ycb335 && JSON.parse(n.ycb335).image ? n.imgUrl = t.$host + "/upload/downloadFile?fileId=" + JSON.parse(n.ycb335).image : "2" == n.ycb341 ? n.imgUrl = t.$baseImgSrc + "/static/images/graduate_banner.png" : "1" == n.ycb336 ? n.imgUrl = t.$baseImgSrc + "/static/images/jobfair_addr.png" : n.imgUrl = t.$baseImgSrc + "/static/images/jobfair_net.png", 
                                n.jobfair_date = n.acb333 + "至" + n.acb334, n.ycb337 && (n.ycb337 = n.ycb337.replaceAll("\\r", "").replaceAll("\\n", "").replaceAll("\\t", "").replace(/<img/g, '< img class="richImg"').replaceAll("\\", "")), 
                                t.fairInfo = n, t.acb339 = n.acb339, t.userInfo.aab001 && t.queryPosition(), t.decrList[0].number = t.fairInfo.ycb301;
                            } else t.$utils.showToast("调用服务器异常");
                        });
                    },
                    fnGetJobFairComList: function() {
                        var e = this, t = {
                            method: "getJobFairComById"
                        };
                        t.acb330 = this.acb330, t.start = this.currentPage, t.rows = "999", t.aae100 = "0", 
                        this.userInfo.aab001 || (t.aae033 = "0"), this.$utils.request(t, function(t) {
                            if ("-1" == t.code) return e.$utils.showToast("调用服务器异常"), void (e.showNone = !0);
                            var n = JSON.parse(t.data.jobFairComList);
                            if (n.list && n.list.length > 0) {
                                e.showNone = !1, e.comList = n.list;
                                var a = 0, i = 0;
                                e.comList.forEach(function(t) {
                                    a += Number(t.acb343), i += Number(t.jobs), t.fileid ? t.unitLogo = e.$host + "/upload/downloadFile?fileId=" + t.fileid : t.unitLogo = e.$baseImgSrc + "/static/images/ic_company3.png", 
                                    e.userInfo.aab001 && (t.aab001 == e.userInfo.aab001 && t.acb346 && (e.acb210s = t.acb346.split(",")), 
                                    t.aab001 == e.userInfo.aab001 && t.acb32b && (e.acb32b = t.acb32b));
                                }), e.decrList[1].number = e.comList.length, e.decrList[2].number = i, e.decrList[3].number = a;
                            } else e.showNone = !0;
                        });
                    },
                    queryPosition: function() {
                        var e = this, t = {
                            method: "getJobInfo"
                        };
                        t.aab001 = this.userInfo.aab001, t.ycb211 = "0", t.start = "1", t.rows = "99", t.audit_status = "0", 
                        this.$utils.request(t, function(t) {
                            if ("-1" != t.code) {
                                var n = JSON.parse(t.data.jobList);
                                if (n && n.list.length > 0) n.list.forEach(function(t) {
                                    var n = {};
                                    n.name = t.acb213, n.acb210 = t.acb210, n.checked = !1, n.disabled = !1, e.cb21List.push(n);
                                }); else {
                                    e.isDeclare = !1, e.$utils.showModal("提示", "尚未发布岗位信息,无法预约该招聘会!", !1, function(e) {}, function(e) {});
                                }
                            } else e.$utils.showToast("调用服务器异常");
                        });
                    },
                    clickJob: function(e) {
                        this.userInfo.aab001 || this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + e + "&acb330=" + this.acb330);
                    },
                    fnBack: function() {
                        e.navigateBack({
                            delta: 1
                        });
                    },
                    fnPersonSignIn: function() {
                        var e = {}, t = this;
                        e.method = "jobFairSignInOfPerson", e.acb330 = this.acb330, e.acb3b1 = "1", this.userInfo.aac001 && (e.aac001 = this.userInfo.aac001, 
                        e.aac003 = this.userInfo.aac003), e.user_id = this.userInfo.user_id, this.$utils.request(e, function(e) {
                            if ("1" == e.code) {
                                t.is_apply = !0;
                                t.$utils.showModal("提示", "签到成功,当前登录为游客模式,是否进行实名认证", !0, function(e) {}, function(e) {});
                            } else t.$utils.showToast(e.message);
                        });
                    },
                    signInCheck: function() {
                        var e = this, t = {}, n = this;
                        t.method = "jobFairSignInCheck", t.user_id = this.userInfo.user_id, t.acb330 = this.acb330, 
                        this.$utils.request(t, function(t) {
                            if ("-1" != t.code) {
                                var a = t.data.signInCheck;
                                a && a.length > 0 ? n.is_apply = !0 : n.is_apply = !1;
                            } else e.$utils.showToast("调用服务器异常111");
                        });
                    },
                    fnUnitSignIn: function() {
                        var e = this;
                        if ("1" == this.fairInfo.ycb336) if (this.fairInfo.acb210s = this.acb210s.toString(), 
                        this.fairInfo.acb32b = this.acb32b, this.is_apply) this.fairInfo.unApply = !0, this.$utils.navigateTo("/pages/unitPages/boothReservation/boothReservation?fairInfo=" + encodeURIComponent(JSON.stringify(this.fairInfo))); else {
                            var t = {
                                method: "queryMemberShipInfo"
                            };
                            t.aab001 = this.userInfo.aab001, this.$utils.request(t, function(t) {
                                if ("-1" != t.code) {
                                    var n = t.data.availablecb35count;
                                    if (parseInt(n) < 1) e.$utils.showModal("提示", "当前报名次数已达上限，不可继续预约！", !1, function(e) {}, function(e) {}); else {
                                        if (!e.isDeclare) return void e.$utils.showModal("提示", "无法预约招聘会展位信息[请核查是否发布职位/职位审核是否通过]！", !1, function(e) {}, function(e) {});
                                        e.fairInfo.unApply = !1;
                                        var a = e.fairInfo.due_date, i = new Date(), o = i.getFullYear() + "-" + ((i.getMonth() + 1 < 10 ? "0" + (i.getMonth() + 1) : i.getMonth() + 1) + "-") + ((i.getDate() < 10 ? "0" + i.getDate() : i.getDate()) + "");
                                        e.$utils.dateDiff(o, a) > 0 ? e.$utils.showModal("提示", "当前时间大于报名截止日期，不能预约展位申报招聘会！", !1, function(e) {}, function(e) {}) : e.$utils.navigateTo("/pages/unitPages/boothReservation/boothReservation?fairInfo=" + encodeURIComponent(JSON.stringify(e.fairInfo)));
                                    }
                                } else e.$utils.showToast(t.message);
                            });
                        } else this.$refs.job.open();
                    },
                    doReappointment: function() {
                        var e = this, t = {
                            method: "attendJobFairs"
                        };
                        t.acb330 = this.acb330, t.aab001 = this.userInfo.aab001, t.aab004 = this.userInfo.aab004, 
                        t.acb210s = this.acb210s.toString(), t.acb273s = this.acb273s.toString(), t.flag = "0", 
                        this.$utils.request(t, function(t) {
                            e.$refs.job.close(), "-1" != t.code ? (e.$utils.showToast("报名成功"), e.is_apply = !0, 
                            e.fnGetJobFairComList()) : e.$utils.showToast(t.message);
                        });
                    },
                    fnLiveFair: function(e) {
                        e ? a.navigateToMiniProgram({
                            appId: "wx92d650b253f8f2e3",
                            path: "pages/auction/index?tpid=" + e,
                            extraData: {
                                foo: "bar"
                            },
                            envVersion: "release",
                            success: function(e) {}
                        }) : this.$utils.showModal("提示", "该招聘会尚未设置直播信息,敬请期待!", !1, function(e) {}, function(e) {});
                    }
                }
            };
            t.default = i;
        }).call(this, n(2).default, n(1).default);
    },
    1317: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1318), i = n.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        t.default = i.a;
    },
    1318: function(e, t, n) {}
}, [ [ 1153, "common/runtime", "common/vendor" ] ] ]);