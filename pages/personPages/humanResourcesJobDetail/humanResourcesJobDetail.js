require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/humanResourcesJobDetail/humanResourcesJobDetail" ], {
    1684: function(t, e, a) {
        "use strict";
        (function(t, e) {
            var n = a(4);
            a(26), n(a(25));
            var o = n(a(1685));
            t.__webpack_require_UNI_MP_PLUGIN__ = a, e(o.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    1685: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1686), o = a(1688);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return o[t];
            });
        }(i);
        a(1690);
        var s = a(33), c = Object(s.default)(o.default, n.render, n.staticRenderFns, !1, null, "a9f298d8", null, !1, n.components, void 0);
        c.options.__file = "pages/personPages/humanResourcesJobDetail/humanResourcesJobDetail.vue", 
        e.default = c.exports;
    },
    1686: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1687);
        a.d(e, "render", function() {
            return n.render;
        }), a.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), a.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), a.d(e, "components", function() {
            return n.components;
        });
    },
    1687: function(t, e, a) {
        "use strict";
        var n;
        a.r(e), a.d(e, "render", function() {
            return o;
        }), a.d(e, "staticRenderFns", function() {
            return s;
        }), a.d(e, "recyclableRender", function() {
            return i;
        }), a.d(e, "components", function() {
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
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                },
                uPopup: function() {
                    return a.e("uview-ui/components/u-popup/u-popup").then(a.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    1688: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1689), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = o.a;
    },
    1689: function(t, e, a) {
        "use strict";
        (function(t) {
            var n = a(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = n(a(110)), i = {
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        manInfo: {
                            headUrl: this.$baseImgSrc + "/static/images/head1.png",
                            name: "--",
                            status: "",
                            company: "--"
                        },
                        jobItem: {},
                        isShare: !1,
                        isCollect: !1,
                        isApply: !1,
                        applyShow: !1,
                        resume: {},
                        userInfo: {},
                        showMap: !0,
                        covers: [],
                        latitude: 23.099994,
                        longitude: 113.32452,
                        coversa: [],
                        latitudea: 23.099994,
                        longitudea: 113.32452
                    };
                },
                mounted: function() {},
                methods: {
                    queryJobInfo: function(t) {
                        var e = this;
                        this.$appRequest.post({
                            url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                            data: {
                                method: "getJobInfoByAac001AndAcb210",
                                acb210: t
                            },
                            loadStyle: !0
                        }).then(function(t) {
                            if (t.data && t.data.resultData && t.data.resultData.data) {
                                var a = t.data.resultData.data;
                                if ("1" != a.code) return void e.$utils.commonTipsModel(a.message);
                                var n = JSON.parse(a.jobMap)[0];
                                n.acc320 && (e.isCollect = !0), n.acc300 && (e.isApply = !0), e.resume = a.resume, 
                                e.manInfo.company = n.aab004 + "  HR", e.manInfo.name = null == n.contactname ? "--" : n.contactname, 
                                n.acb217 && (n.acb217 = n.acb217.substr(3)), item.slary = this.$utils.formatSalary(n.acb21l, n.acb21h), 
                                "不限" == n.ycb213_dsc && (n.ycb213_dsc = "工作方式不限");
                                var o = n.acb214;
                                if (o && "null" != o && (n.acb214_tags = n.acb214.split(",")), n.acb216 && (n.acb216 = n.acb216.replaceAll("\\t", "").replaceAll("\\n", "").replaceAll("\\r", "").replaceAll("\\", "")), 
                                n.portrait && "null" != n.portrait) {
                                    var i = n.portrait.substr(n.portrait.indexOf("=") + 1, n.portrait.length);
                                    n.companyLogo = e.$downLoadImgSrc + "?fileId=" + i;
                                } else n.companyLogo = e.$baseImgSrc + "/static/images/ic_company3.png";
                                if (n.portraita && "null" != n.portraita) {
                                    var s = n.portraita.substr(n.portraita.indexOf("=") + 1, n.portraita.length);
                                    n.companyLogoa = e.$downLoadImgSrc + "?fileId=" + s;
                                } else n.companyLogoa = e.$baseImgSrc + "/static/images/ic_company3.png";
                                n.aab301_dsc = "null" == n.aab301_dsc ? "" : n.aab301_dsc;
                                var c = n.aab301_dsc;
                                if (n.addr = c, e.fnGetLocation(c, 0), n.aab301_dsca) {
                                    n.aab301_dsca = "null" == n.aab301_dsca ? "" : n.aab301_dsca;
                                    var r = n.aab301_dsca;
                                    n.addra = r, e.fnGetLocation(r, 1);
                                }
                                e.jobItem = n;
                            }
                        });
                    },
                    fnGetLocation: function(t, e) {
                        if (t) {
                            this.showMap = !0;
                            var a = new o.default({
                                key: this.$QQMapKey
                            }), n = this;
                            a.geocoder({
                                address: t,
                                success: function(t) {
                                    t = t.result, 0 == e ? (n.latitude = t.location.lat, n.longitude = t.location.lng, 
                                    n.covers.push({
                                        latitude: t.location.lat,
                                        longitude: t.location.lng,
                                        iconPath: n.$baseImgSrc + "/static/images/ic_seat_red.png",
                                        width: 24,
                                        height: 24
                                    })) : 1 == e && (n.latitudea = t.location.lat, n.longitudea = t.location.lng, n.coversa.push({
                                        latitude: t.location.lat,
                                        longitude: t.location.lng,
                                        iconPath: n.$baseImgSrc + "/static/images/ic_seat_red.png",
                                        width: 24,
                                        height: 24
                                    }));
                                },
                                fail: function(t) {
                                    n.showMap = !1;
                                },
                                complete: function(t) {}
                            });
                        } else this.showMap = !1;
                    },
                    fnCollect: function() {
                        if (this.$utils.checkLogin("10")) {
                            t.showLoading({
                                title: "加载中"
                            });
                            var e = this;
                            if (this.userInfo) if (this.userInfo.aac001) {
                                if (this.isCollect) return void t.hideLoading();
                                this.$appRequest.post({
                                    url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                                    data: {
                                        method: "collectionJob",
                                        acb210: this.jobItem.acb210,
                                        aac001: this.userInfo.aac001,
                                        yae100: "10"
                                    },
                                    loadStyle: !0
                                }).then(function(a) {
                                    if (t.hideLoading(), a.data && a.data.resultData && a.data.resultData.data) {
                                        if ("1" != a.data.resultData.data.code) return void e.$utils.commonTipsModel("简历收藏失败,请稍后再试");
                                        e.$utils.commonTipsModel("收藏成功!"), e.isCollect = !0;
                                    }
                                });
                            } else t.hideLoading(), this.$utils.commonTipsModel("单位用户无法收藏岗位!"); else t.hideLoading(), 
                            this.$utils.commonTipsModel("你还未登录,请先登录!");
                        }
                    },
                    fnApplyOpen: function() {
                        this.$utils.checkLogin("10") && !this.isApply && (this.resume ? this.fnApply() : this.$utils.commonTipsModel("您还未创建简历,请先编辑简历后再试!"));
                    },
                    radioGroupChange: function(t) {
                        this.acc200 = t;
                    },
                    fnClose: function() {
                        this.applyShow = !1;
                    },
                    fnApply: function() {
                        this.applyShow = !1, t.showLoading({
                            title: "加载中"
                        });
                        var e = this;
                        if (this.userInfo) if (this.userInfo.aac001) {
                            if (this.isApply) return void t.hideLoading();
                            this.$appRequest.post({
                                url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                                data: {
                                    method: "saveResumeSend",
                                    acb210: this.jobItem.acb210,
                                    aac001: this.userInfo.aac001,
                                    acc200: this.acc200,
                                    yae100: "10"
                                },
                                loadStyle: !0
                            }).then(function(a) {
                                if (t.hideLoading(), a.data && a.data.resultData && a.data.resultData.data) {
                                    var n = a.data.resultData.data;
                                    if ("1" != n.code) return void e.$utils.commonTipsModel(n.message);
                                    e.$utils.commonTipsModel("简历投递成功!"), e.isApply = !0;
                                }
                            });
                        } else t.hideLoading(), this.$utils.commonTipsModel("单位用户无法申请岗位!"); else t.hideLoading(), 
                        this.$utils.commonTipsModel("你还未登录,请先登录!");
                    },
                    fnToCompanyDetail: function(t) {
                        this.$utils.navigateTo("/pages/find/companyDetail/companyDetail?aab001=" + t);
                    }
                },
                onLoad: function(e) {
                    var a = e.acb210;
                    this.userInfo = t.getStorageSync("userInfo"), this.queryJobInfo(a), this.$utils.share();
                }
            };
            e.default = i;
        }).call(this, a(2).default);
    },
    1690: function(t, e, a) {
        "use strict";
        a.r(e);
        var n = a(1691), o = a.n(n);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(t) {
            a.d(e, t, function() {
                return n[t];
            });
        }(i);
        e.default = o.a;
    },
    1691: function(t, e, a) {}
}, [ [ 1684, "common/runtime", "common/vendor" ] ] ]);