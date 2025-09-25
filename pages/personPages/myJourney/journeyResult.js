require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/myJourney/journeyResult" ], {
    1700: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(1701));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1701: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1702), i = a(1704);
        for (var s in i) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return i[e];
            });
        }(s);
        a(1706);
        var r = a(33), o = Object(r.default)(i.default, n.render, n.staticRenderFns, !1, null, "3cc82f19", null, !1, n.components, void 0);
        o.options.__file = "pages/personPages/myJourney/journeyResult.vue", t.default = o.exports;
    },
    1702: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1703);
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
    1703: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return i;
        }), a.d(t, "staticRenderFns", function() {
            return r;
        }), a.d(t, "recyclableRender", function() {
            return s;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uReadMore: function() {
                    return a.e("uview-ui/components/u-read-more/u-read-more").then(a.bind(null, 3425));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.rateList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    g0: t.isShow && 1 == t.isPass ? e.rateList.length : null,
                    g1: t.isShow && 2 == t.isPass ? e.rateList.length : null,
                    g2: t.isShow ? e.rateList.length : null
                };
            }));
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t
                }
            });
        }, s = !1, r = [];
        i._withStripped = !0;
    },
    1704: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1705), i = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = i.a;
    },
    1705: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = n(a(110)), s = {
                onLoad: function(e) {
                    var t = JSON.parse(e.data);
                    this.ywid = t.ywid, this.ywtype = t.ywtype, this.fnGetInviteDetail();
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        shadowStyle: {
                            backgroundImage: "none",
                            borderTop: "1px solid #eeeeee",
                            paddingTop: "24rpx"
                        },
                        latitude: 23.099994,
                        longitude: 113.32452,
                        showMap: !1,
                        covers: [],
                        rateCur: 1,
                        rateList: [ {
                            name: "简历投递",
                            decr: "已经投递简历",
                            time: "",
                            statusText: "已投递",
                            isPass: 1,
                            isShow: !1
                        }, {
                            name: "简历查看",
                            decr: "单位已查看简历",
                            time: "",
                            statusText: "已查看",
                            isPass: 1,
                            isShow: !1
                        }, {
                            name: "回绝简历",
                            decr: "单位回绝简历",
                            time: "",
                            statusText: "已回绝",
                            isPass: 0,
                            isShow: !1
                        }, {
                            name: "面试邀请",
                            decr: "单位发送面试邀请",
                            time: "",
                            statusText: "已邀请",
                            isPass: 1,
                            isShow: !1
                        }, {
                            name: "接受邀请",
                            decr: "接受单位面试邀请",
                            time: "",
                            statusText: "已接受",
                            isPass: 1,
                            isShow: !1
                        }, {
                            name: "拒绝邀请",
                            decr: "拒绝单位面试邀请",
                            time: "",
                            statusText: "已拒绝",
                            isPass: 0,
                            isShow: !1
                        }, {
                            name: "面试结果",
                            decr: "完成面试，恭喜您，通过面试，欢迎加入本公司！",
                            time: "",
                            statusText: "",
                            isPass: 1,
                            isShow: !1
                        } ],
                        ywid: "",
                        ywtype: "",
                        dataMap: ""
                    };
                },
                methods: {
                    fnGetInviteDetail: function() {
                        var e = this;
                        this.$appRequest.post({
                            url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "myCareerInfo",
                                ywid: e.ywid,
                                ywtype: e.ywtype
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.data && t.data.resultData) {
                                var a = t.data.resultData.data;
                                if ("1" != a.code) return void e.$utils.commonTipsModel(a.message);
                                var n = a.dataMap;
                                if (n.portrait && "null" != n.portrait) {
                                    var i = n.portrait.substr(n.portrait.indexOf("=") + 1, n.portrait.length);
                                    n.companyLogo = e.$downLoadImgSrc + "?fileId=" + i;
                                } else n.companyLogo = e.$baseImgSrc + "/static/images/ic_company3.png";
                                n.slary = this.$utils.formatSalary(n.acb21l, n.acb21h);
                                var s = n.careerList[0];
                                s.aae043_cc30 && (e.rateList[0].isShow = !0, e.rateList[0].time = s.aae043_cc30), 
                                s.aae044 && (e.rateList[1].isShow = !0, e.rateList[1].time = s.aae044), s.aae046 && (e.rateList[2].isShow = !0, 
                                e.rateList[2].time = s.aae046), s.aae043_cc31 && (e.rateList[3].isShow = !0, e.rateList[3].time = s.aae043_cc31), 
                                "1" == s.action_status ? e.rateList[4].isShow = !0 : "2" == s.action_status && (e.rateList[5].isShow = !0), 
                                s.acc314 && (e.rateList[6].isShow = !0, e.rateList[6].time = s.acc314, e.rateList[6].decr = n.acc313 ? n.acc313 : "--"), 
                                e.dataMap = n;
                            }
                        });
                    },
                    phoneCall: function(t) {
                        e.makePhoneCall({
                            phoneNumber: t
                        });
                    },
                    fnGetLocation: function(e) {
                        if (e) {
                            this.showMap = !0;
                            var t = new i.default({
                                key: this.$QQMapKey
                            }), a = this;
                            t.geocoder({
                                address: e,
                                success: function(e) {
                                    e = e.result, a.latitude = e.location.lat, a.longitude = e.location.lng, a.covers.push({
                                        latitude: e.location.lat,
                                        longitude: e.location.lng,
                                        iconPath: a.$baseImgSrc + "/static/images/ic_seat_red.png",
                                        width: 24,
                                        height: 24
                                    });
                                },
                                fail: function(e) {
                                    a.showMap = !1;
                                },
                                complete: function(e) {}
                            });
                        } else this.showMap = !1;
                    }
                }
            };
            t.default = s;
        }).call(this, a(1).default);
    },
    1706: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(1707), i = a.n(n);
        for (var s in n) [ "default" ].indexOf(s) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(s);
        t.default = i.a;
    },
    1707: function(e, t, a) {}
}, [ [ 1700, "common/runtime", "common/vendor" ] ] ]);