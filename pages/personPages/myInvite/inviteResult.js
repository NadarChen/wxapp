require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/myInvite/inviteResult" ], {
    1652: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var o = a(n(1653));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1653: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1654), o = n(1656);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(r);
        n(1658);
        var c = n(33), i = Object(c.default)(o.default, a.render, a.staticRenderFns, !1, null, "448f52b7", null, !1, a.components, void 0);
        i.options.__file = "pages/personPages/myInvite/inviteResult.vue", t.default = i.exports;
    },
    1654: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1655);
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
    1655: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return c;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var e = this, t = (e.$createElement, e._self._c, e.rateList.length), n = e.rateList.length;
            e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: n
                }
            });
        }, r = !1, c = [];
        o._withStripped = !0;
    },
    1656: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1657), o = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = o.a;
    },
    1657: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = a(n(110)), r = {
                onLoad: function(e) {
                    this.acc310 = e.acc310, this.fnGetInviteDetail();
                    var t = JSON.parse(decodeURIComponent(e.item));
                    this.init(t);
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        latitude: 23.099994,
                        longitude: 113.32452,
                        showMap: !1,
                        covers: [],
                        rateCur: 1,
                        rateList: [ {
                            name: "即将面试",
                            decr: "即将开始面试"
                        }, {
                            name: "接受面试",
                            decr: "开始面试，此时不能取消面试。"
                        }, {
                            name: "面试结果",
                            decr: "完成面试，恭喜您，通过面试，欢迎加入本公司！"
                        } ],
                        cc31Info: {}
                    };
                },
                methods: {
                    init: function(e) {
                        var t = e;
                        t.aae707 && "null" != t.aae707 ? t.companyLogo = this.$downLoadImgSrc + t.aae707 : t.companyLogo = this.$baseImgSrc + "/static/images/ic_company3.png", 
                        t.slary = this.$utils.formatSalary(t.acb21l, t.acb21h), "0" == t.acc312 ? this.rateCur = 1 : "1" == t.acc312 ? this.rateCur = 3 : "2" == t.acc312 && (this.rateList[2].decr = "很抱歉，面试失败！人生如逆旅，我亦是行人。", 
                        this.rateCur = 3), this.cc31Info = t;
                    },
                    fnGetInviteDetail: function() {
                        var e = this, t = {
                            method: "jy202_hrm126_2"
                        };
                        t.acc310 = this.acc310, t.pageSize = "1", t.pageNumber = "1", this.$appRequest.post({
                            data: t
                        }).then(function(t) {
                            if (t.pageBean) {
                                var n = t.pageBean.list[0];
                                n.aae707 && "null" != n.aae707 ? n.companyLogo = e.$previewUrl + n.aae707 : n.companyLogo = e.$baseImgSrc + "/static/images/ic_company3.png", 
                                n.slary = e.$utils.formatSalary(n.acb21l, n.acb21h), "0" == n.acc312 ? e.rateCur = 1 : "1" == n.acc312 ? e.rateCur = 3 : "2" == n.acc312 && (e.rateList[2].decr = "很抱歉，面试失败！", 
                                e.rateCur = 3), e.cc31Info = n;
                            } else -1 == t.code && e.$utils.showToast(t.message);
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
                            var t = new o.default({
                                key: this.$QQMapKey
                            }), n = this;
                            t.geocoder({
                                address: e,
                                success: function(e) {
                                    e = e.result, n.latitude = e.location.lat, n.longitude = e.location.lng, n.covers.push({
                                        latitude: e.location.lat,
                                        longitude: e.location.lng,
                                        iconPath: n.$baseImgSrc + "/static/images/ic_seat_red.png",
                                        width: 24,
                                        height: 24
                                    });
                                },
                                fail: function(e) {
                                    n.showMap = !1;
                                },
                                complete: function(e) {}
                            });
                        } else this.showMap = !1;
                    }
                }
            };
            t.default = r;
        }).call(this, n(1).default);
    },
    1658: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(1659), o = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = o.a;
    },
    1659: function(e, t, n) {}
}, [ [ 1652, "common/runtime", "common/vendor" ] ] ]);