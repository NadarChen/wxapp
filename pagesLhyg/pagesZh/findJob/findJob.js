(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZh/findJob/findJob" ], {
    2269: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(2270));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2270: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2271), i = a(2273);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return i[e];
            });
        }(o);
        a(2275);
        var r = a(33), s = Object(r.default)(i.default, n.render, n.staticRenderFns, !1, null, "4fb37cbd", null, !1, n.components, void 0);
        s.options.__file = "pagesLhyg/pagesZh/findJob/findJob.vue", t.default = s.exports;
    },
    2271: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2272);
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
    2272: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return i;
        }), a.d(t, "staticRenderFns", function() {
            return r;
        }), a.d(t, "recyclableRender", function() {
            return o;
        }), a.d(t, "components", function() {
            return n;
        });
        try {
            n = {
                navBarMap: function() {
                    return a.e("components/navBar-map/navBar-map").then(a.bind(null, 3690));
                },
                uInput: function() {
                    return Promise.all([ a.e("common/vendor"), a.e("uview-ui/components/u-input/u-input") ]).then(a.bind(null, 3210));
                },
                uDropdown: function() {
                    return a.e("uview-ui/components/u-dropdown/u-dropdown").then(a.bind(null, 3453));
                },
                uDropdownItem: function() {
                    return a.e("uview-ui/components/u-dropdown-item/u-dropdown-item").then(a.bind(null, 3460));
                },
                uButton: function() {
                    return a.e("uview-ui/components/u-button/u-button").then(a.bind(null, 3283));
                },
                ytNone: function() {
                    return a.e("components/yt-none/yt-none").then(a.bind(null, 3355));
                },
                ytAddress: function() {
                    return a.e("components/yt-address/yt-address").then(a.bind(null, 3467));
                },
                tabBarLgindex: function() {
                    return a.e("components/tabBar-lgindex/tabBar-lgindex").then(a.bind(null, 3697));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.__map(e.covers, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    m0: e.formatSalary(t.jobInfo.acb2a3)
                };
            })), a = e.filterArr.acb2a1 ? this.getAcbDesc(e.filterArr.acb2a1, e.options2) : null, n = e.filterArr.acb2a4 ? this.getAcbDesc(e.filterArr.acb2a4, e.options3) : null;
            e.$mp.data = Object.assign({}, {
                $root: {
                    l0: t,
                    g0: a,
                    g1: n
                }
            });
        }, o = !1, r = [];
        i._withStripped = !0;
    },
    2273: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2274), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = i.a;
    },
    2274: function(e, t, a) {
        "use strict";
        (function(e) {
            var n = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = n(a(11));
            function o(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? o(Object(a), !0).forEach(function(t) {
                        (0, i.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : o(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        userInfo: {},
                        customStyle: {
                            width: "106rpx",
                            height: "52rpx"
                        },
                        customStyle1: {
                            width: "106rpx",
                            height: "52rpx"
                        },
                        current: 0,
                        baseImgUrl: this.$baseImgSrc,
                        searchWord: "",
                        filterRange: {
                            distance: 50,
                            lnla: ""
                        },
                        filterOptions: [ {
                            label: "5km",
                            value: 5
                        }, {
                            label: "10km",
                            value: 10
                        }, {
                            label: "30km",
                            value: 30
                        }, {
                            label: "50km",
                            value: 50
                        } ],
                        filterOptionsAddress: [ {
                            label: "昆明市",
                            value: 1,
                            value_dsc: [ 102.7437, 25.01503 ]
                        }, {
                            label: "曲靖市",
                            value: 2,
                            value_dsc: [ 103.800711, 25.496146 ]
                        }, {
                            label: "玉溪市",
                            value: 3,
                            value_dsc: [ 102.552982, 24.359027 ]
                        }, {
                            label: "保山市",
                            value: 4,
                            value_dsc: [ 99.16859, 25.118642 ]
                        }, {
                            label: "昭通市",
                            value: 5,
                            value_dsc: [ 103.72466, 27.345367 ]
                        }, {
                            label: "丽江市",
                            value: 6,
                            value_dsc: [ 100.233037, 26.86143 ]
                        }, {
                            label: "普洱市",
                            value: 7,
                            value_dsc: [ 100.973717, 22.831244 ]
                        }, {
                            label: "临沧市",
                            value: 8,
                            value_dsc: [ 100.096018, 23.890732 ]
                        }, {
                            label: "楚雄彝族自治州",
                            value: 9,
                            value_dsc: [ 101.535562, 25.052035 ]
                        }, {
                            label: "红河哈尼族彝族自治州",
                            value: 10,
                            value_dsc: [ 103.379827, 23.375569 ]
                        }, {
                            label: "文山壮族苗族自治州",
                            value: 11,
                            value_dsc: [ 104.223148, 23.411036 ]
                        }, {
                            label: "西双版纳傣族自治州",
                            value: 12,
                            value_dsc: [ 100.802293, 22.019766 ]
                        }, {
                            label: "大理白族自治州",
                            value: 13,
                            value_dsc: [ 100.274583, 25.611868 ]
                        }, {
                            label: "德宏傣族景颇族自治州",
                            value: 14,
                            value_dsc: [ 98.591356, 24.445117 ]
                        }, {
                            label: "怒江傈僳族自治州",
                            value: 15,
                            value_dsc: [ 98.862716, 25.829692 ]
                        }, {
                            label: "迪庆藏族自治州",
                            value: 16,
                            value_dsc: [ 99.710681, 27.824929 ]
                        } ],
                        covers: [],
                        markerId: 1,
                        circles: [],
                        latitude: "25.01503",
                        longitude: "102.7437",
                        scale: 10,
                        detailShow: !1,
                        gdObj: {},
                        filterName: "",
                        acb215Areaname: "",
                        filterArr: {
                            acb215: "",
                            acb2a1: "",
                            acb2a4: "",
                            isOnline: ""
                        },
                        options2: [],
                        options3: [ {
                            label: "不限",
                            value: ""
                        }, {
                            label: "小时结",
                            value: "0"
                        }, {
                            label: "日结",
                            value: "1"
                        }, {
                            label: "周结",
                            value: "2"
                        }, {
                            label: "月结",
                            value: "3"
                        }, {
                            label: "完工结",
                            value: "4"
                        } ],
                        zgList: [],
                        showZglist: !0,
                        pageSizeList: 10,
                        pageNumberList: 1,
                        pageTotal: 0,
                        indexValue: {
                            aca111: "",
                            aca112: ""
                        },
                        mapArea: "",
                        mapDistance: ""
                    };
                },
                watch: {
                    filterArr: {
                        deep: !0,
                        handler: function(e) {
                            this.handleSearchJob();
                        }
                    },
                    filterRange: {
                        deep: !0,
                        handler: function(e) {
                            var t = this;
                            this.mapDistance = e.distance + "km", e.lnla && this.filterOptionsAddress.forEach(function(a) {
                                a.value == e.lnla && (t.mapArea = a.label, t.latitude = a.value_dsc[1], t.longitude = a.value_dsc[0]);
                            }), this.handleSearch();
                        }
                    }
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.handleGetIndustry(), this.getUserDetail(), 
                    t.aca111 && (this.indexValue.aca111 = t.aca111, this.indexValue.aca112 = t.aca112, 
                    this.current = 1);
                },
                onReady: function() {
                    this.$nextTick(function() {
                        this.$refs.indexNavbar.tabsChange(this.current);
                    });
                },
                methods: {
                    formatSalary: function(e) {
                        return e.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                    },
                    getUserDetail: function() {
                        var e = this, t = {
                            method: "jy202_hrm120",
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: r({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            t.ac01VO && "{}" != JSON.stringify(t.ac01VO) ? e.userInfo = t.ac01VO : -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    tabsChange: function(e) {
                        this.gdObj = {}, this.current = e, this.detailShow = !1, 0 == this.current ? this.getMyLocation() : 1 == this.current && this.handleSearchJob();
                    },
                    getMyLocation: function() {
                        var t = this;
                        e.getLocation({
                            type: "gcj02",
                            success: function(e) {
                                t.longitude = e.longitude, t.latitude = e.latitude, t.handleSearch();
                            },
                            fail: function(t) {
                                "getLocation:fail auth deny" == t.errMsg && e.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    handleSearch: function() {
                        var e = this;
                        this.detailShow = !1;
                        var t = this.filterRange.distance, a = {
                            method: "jy217_flex156",
                            longitude: this.longitude,
                            latitude: this.latitude,
                            distance: t,
                            acb213: this.searchWord,
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: r({}, a),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t && t.findJobs) {
                                var a = t.findJobs;
                                if (!a || 0 == a.length) return e.$utils.showModal("提示", "周围没有查询到工单信息！", !1, function(e) {}), 
                                void (e.covers = []);
                                e.getlatlng(a);
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    getlatlng: function(e) {
                        var t = this;
                        this.covers = [], e.forEach(function(e, a) {
                            t.covers.push({
                                latitude: e.latitude,
                                longitude: e.longitude,
                                id: a,
                                width: 24,
                                height: 32,
                                content: "",
                                iconPath: t.$baseImgSrc + "/lhygStatic/images/findJob/ic_seat_blue.png",
                                bgColor: "#ffffff",
                                customCallout: {
                                    display: "ALWAYS",
                                    anchorX: 90,
                                    anchorY: 56
                                },
                                jobInfo: e
                            });
                        });
                    },
                    minusAndplus: function(e) {
                        switch (e) {
                          case 1:
                            this.scale++;
                            break;

                          case 2:
                            this.scale--;
                        }
                    },
                    regionchange: function(e) {},
                    markertap: function(e) {
                        this.callouttap(e);
                    },
                    labeltap: function(e) {
                        this.callouttap(e);
                    },
                    callouttap: function(e) {
                        var t = this;
                        this.detailShow = !0;
                        var a = {
                            method: "jy218_flex203",
                            acb2a0: (null != e.markerId ? this.covers[e.markerId].jobInfo : e).acb2a0,
                            aac001: this.userInfo.aac001
                        };
                        this.$appRequest.post({
                            data: r({}, a),
                            loadStyle: !0
                        }).then(function(e) {
                            e.job && "{}" != JSON.stringify(e.job) ? t.gdObj = e.job : -1 == e.code && t.$utils.showToast(e.message);
                        });
                    },
                    applicationJob: function(t) {
                        var a = this, n = {
                            aac001: this.userInfo.aac001,
                            aac003: this.userInfo.aac003,
                            aac004: this.userInfo.aac004,
                            acb501: this.userInfo.aae005,
                            aab001: t.aab001 ? t.aab001 : "",
                            acb2a0: t.acb2a0,
                            acb213: t.acb213 ? t.acb213 : "",
                            method: "jy217_flex110",
                            acc3a0: t.acc3a0 ? t.acc3a0 : ""
                        };
                        this.$appRequest.post({
                            data: r({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            -1 == n.code ? "[418]你没有用工意愿，请新增！" == n.message ? e.showModal({
                                content: "当前人员没有用工意愿，是否新增",
                                showCancel: !0,
                                success: function(t) {
                                    t.confirm && e.navigateTo({
                                        url: "/pagesLhyg/pagesZh/intention/intention"
                                    });
                                }
                            }) : a.$utils.showModal("提示", n.message, !1, function(e) {}) : a.$utils.showModal("提示", "抢单成功，待对方确认！", !1, function(e) {
                                0 == a.current ? (a.detailShow = !1, a.callouttap(t)) : 1 == a.current && a.handleSearchJob();
                            });
                        });
                    },
                    handleGetIndustry: function() {
                        var t = e.getStorageSync("jobListLG") || [];
                        t.unshift({
                            label: "不限",
                            value: ""
                        }), this.options2 = t;
                    },
                    getAcbDesc: function(e, t) {
                        return t.find(function(t) {
                            return t.value === e;
                        }).label;
                    },
                    changeAcb2a1: function(e) {
                        this.indexValue.aca111 = "", this.filterArr.acb2a1 = e;
                    },
                    changeAab301: function(e) {
                        0 == e && (this.$refs.address.showAddress = !0);
                    },
                    confirmAddress: function(e) {
                        this.filterArr.acb215 = e.areaid ? e.areaid : "", this.acb215Areaname = e.areaname ? e.areaname : "", 
                        this.$refs.uDropdown.close();
                    },
                    scrollList: function() {
                        this.handleSearchJob(!0);
                    },
                    handleSearchJob: function() {
                        var e = this, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], a = this.pageTotal;
                        if (a <= (this.pageNumberList - 1) * this.pageSizeList && t) this.$utils.showToast("无更多工单信息！"); else {
                            t || (this.pageSizeList = 10, this.pageNumberList = 1, this.pageTotal = 0, this.zgList = []);
                            var n = this.filterArr.acb215 ? this.filterArr.acb215.replace(/0+$/, "") : "", i = this.filterArr.acb2a1.replace(/0+$/, ""), o = {
                                method: "jy218_flex208",
                                pageSize: this.pageSizeList,
                                pageNumber: this.pageNumberList,
                                acb213: this.filterName,
                                acb2a1: i,
                                acb2a4: this.filterArr.acb2a4,
                                acb215: n,
                                aac001_cc3a: this.userInfo.aac001,
                                aac001: this.userInfo.aac001,
                                bcb01e: "0"
                            };
                            this.$appRequest.post({
                                data: r({}, o),
                                loadStyle: !0
                            }).then(function(t) {
                                if (t.pageBean) {
                                    if (0 == t.pageBean.list.length) return e.$utils.showToast("没有更多数据！"), void (e.showZglist = !0);
                                    1 == e.pageNumberList && (e.pageTotal = t.pageBean.total), e.zgList = e.zgList.concat(t.pageBean.list), 
                                    e.pageNumberList++, e.zgList.length ? e.showZglist = !1 : e.showZglist = !0;
                                } else -1 == t.code && e.$utils.showToast(t.message);
                            });
                        }
                    },
                    handleDetail: function(t) {
                        this.detailShow = !1, e.navigateTo({
                            url: "/pagesLhyg/pagesZh/empDetails/empDetails?gdDetail=" + JSON.stringify(t)
                        });
                    },
                    openUimBox: function(e) {
                        var t = this.userInfo, a = {
                            nowUser: {},
                            communicator: {}
                        };
                        t && "{}" != JSON.stringify(t) && t.realFlag ? (a.nowUser.aac001 = t.aac001, a.comInfo = e, 
                        a.certificatInfo = {
                            aac001: t.aac001,
                            aac002: t.aac002,
                            aac003: t.aac003,
                            acc05b: "2",
                            acc05c: "1"
                        }, e.aab001 && (a.communicator.aab001 = e.aab001), e.aac001 && (a.communicator.aac001 = e.aac001), 
                        this.$outerNeed.toOpenLgUimPage(this, a)) : this.$outerNeed.toLoginPage(this);
                    }
                }
            };
            t.default = s;
        }).call(this, a(2).default);
    },
    2275: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2276), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = i.a;
    },
    2276: function(e, t, a) {}
}, [ [ 2269, "common/runtime", "common/vendor" ] ] ]);