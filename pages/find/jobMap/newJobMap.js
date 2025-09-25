(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobMap/newJobMap" ], {
    1335: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var a = i(4);
            i(26), a(i(25));
            var n = a(i(1336));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(n.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    1336: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1337), n = i(1339);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(o);
        i(1341);
        var s = i(33), r = Object(s.default)(n.default, a.render, a.staticRenderFns, !1, null, "19fde8dc", null, !1, a.components, void 0);
        r.options.__file = "pages/find/jobMap/newJobMap.vue", e.default = r.exports;
    },
    1337: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1338);
        i.d(e, "render", function() {
            return a.render;
        }), i.d(e, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), i.d(e, "recyclableRender", function() {
            return a.recyclableRender;
        }), i.d(e, "components", function() {
            return a.components;
        });
    },
    1338: function(t, e, i) {
        "use strict";
        var a;
        i.r(e), i.d(e, "render", function() {
            return n;
        }), i.d(e, "staticRenderFns", function() {
            return s;
        }), i.d(e, "recyclableRender", function() {
            return o;
        }), i.d(e, "components", function() {
            return a;
        });
        try {
            a = {
                uIcon: function() {
                    return i.e("uview-ui/components/u-icon/u-icon").then(i.bind(null, 3180));
                },
                uSearch: function() {
                    return i.e("uview-ui/components/u-search/u-search").then(i.bind(null, 3241));
                },
                ytNone: function() {
                    return i.e("components/yt-none/yt-none").then(i.bind(null, 3355));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            var t = this, e = (t.$createElement, t._self._c, {}), i = 1 === t.tabChecked ? t.jobfairList.length : null, a = 2 === t.tabChecked ? t.jobList.length : null, n = 3 === t.tabChecked ? t.serviceOrgList.length : null, o = 4 === t.tabChecked ? t.serviceOrgList.length : null, s = 5 === t.tabChecked ? t.serviceOrgList.length : null, r = 6 === t.tabChecked ? t.serviceOrgList.length : null;
            t._isMounted || (t.e0 = function(e) {
                t.showList = !t.showList;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    a0: e,
                    g0: i,
                    g1: a,
                    g2: n,
                    g3: o,
                    g4: s,
                    g5: r
                }
            });
        }, o = !1, s = [];
        n._withStripped = !0;
    },
    1339: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1340), n = i.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = n.a;
    },
    1340: function(t, e, i) {
        "use strict";
        (function(t) {
            var a = i(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = a(i(11)), o = a(i(18));
            function s(t, e) {
                var i = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), i.push.apply(i, a);
                }
                return i;
            }
            function r(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var i = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? s(Object(i), !0).forEach(function(e) {
                        (0, n.default)(t, e, i[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : s(Object(i)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e));
                    });
                }
                return t;
            }
            var c = {
                data: function() {
                    return {
                        baseImgSrc: this.$baseImgSrc,
                        latitude: "",
                        longitude: "",
                        covers: [],
                        includePoints: [],
                        tabChecked: 1,
                        jobfairList: [],
                        jobList: [],
                        serviceOrgList: [],
                        trainOrgList: [],
                        dataList: [],
                        showList: !0,
                        myLocation: {},
                        isShowMyLoction: !1,
                        searchValue: {
                            keyword: ""
                        },
                        keyWords: "",
                        scale: 12,
                        showNavList: !1,
                        pageNumber: 1,
                        pageSize: 10,
                        showListTmp: [],
                        isLoading: !1,
                        totalCount: 0,
                        totalPage: 0,
                        isRefreshing: !1
                    };
                },
                onLoad: function() {
                    this.tabChecked = 3, this.initLocation();
                },
                methods: {
                    initLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                null != t && t.latitude && null != t && t.longitude ? (e.latitude = t.latitude, 
                                e.longitude = t.longitude) : (e.latitude = "", e.longitude = "", e.$utils.showToast("获取定位失败，请检查手机设置")), 
                                e.handleGetData();
                            },
                            fail: function(t) {
                                this.$utils.showToast("获取定位失败，请检查手机设置");
                            }
                        });
                    },
                    loadMore: function() {
                        this.isLoading || (this.pageNumber >= this.totalPage ? this.$utils.showToast("没有更多数据了") : (this.pageNumber++, 
                        this.handleGetData()));
                    },
                    refreshData: function() {
                        this.isRefreshing = !0, this.pageNumber = 1, this.handleShow();
                    },
                    handleShow: function() {
                        this.showListTmp = [], this.handleGetData();
                    },
                    handleMapSize: function(t) {
                        this.scale > 20 && t > 0 || this.scale < 6 && t < 0 || (this.scale = this.scale + t);
                    },
                    tabChange: function(t) {
                        this.tabChecked !== t && (this.tabChecked = t, this.keyWords = "", this.pageNumber = 1, 
                        this.showListTmp = [], this.handleGetData());
                    },
                    handleGetData: function() {
                        1 === this.tabChecked && this.fnQueryjobfairListForMap(), 2 === this.tabChecked && this.fnQueryJobListForMap(), 
                        3 === this.tabChecked && this.fnQueryServiceOrgForMap("1"), 4 === this.tabChecked && this.fnQueryServiceOrgForMap("5"), 
                        5 === this.tabChecked && this.fnQueryServiceOrgForMap("6"), 6 === this.tabChecked && this.fnQueryServiceOrgForMap("7");
                    },
                    fnQueryjobfairListForMap: function() {
                        var e, i = this;
                        this.isLoading = !0;
                        var a = {
                            method: "jy204_hrm100_3",
                            acb481: "1",
                            keyWords: this.keyWords,
                            aab301: ((null === (e = t.getStorageSync("city")) || void 0 === e ? void 0 : e.value) || "5301") + "00000000",
                            pageSize: this.pageSize + "",
                            pageNumber: this.pageNumber + "",
                            paginationModel: "mostCount",
                            latitude: this.latitude + "",
                            longitude: this.longitude + ""
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(t) {
                            if (i.isLoading = !1, i.isRefreshing && (i.isRefreshing = !1), t.pageBean) {
                                var e = t.pageBean.list;
                                if (i.totalCount = t.pageBean.total || 0, i.totalPage = t.pageBean.pages || 0, e && e.length > 0) {
                                    var a = e.map(function(t) {
                                        return i.handleSetData(t, t.acb475, t.acb476, t.acb303);
                                    });
                                    Promise.all(a).then(function(t) {
                                        1 === i.pageNumber ? i.jobfairList = t : i.jobfairList = [].concat((0, o.default)(i.jobfairList), (0, 
                                        o.default)(t));
                                        var e = JSON.parse(JSON.stringify(i.jobfairList));
                                        i.fnSetCovers(e, "acb303");
                                    });
                                } else i.jobfairList = [];
                            } else -1 == t.code && i.$utils.showToast(t.message);
                            i.showListTmp = i.jobfairList;
                        }).catch(function(t) {});
                    },
                    fnQueryJobListForMap: function() {
                        var e, i = this;
                        this.isLoading = !0;
                        var a = {
                            method: "jy202_hrm101_3",
                            keyWords: this.keyWords,
                            acb215: ((null === (e = t.getStorageSync("city")) || void 0 === e ? void 0 : e.value) || "5301") + "00000000",
                            pageSize: this.pageSize + "",
                            pageNumber: this.pageNumber + "",
                            paginationModel: "mostCount",
                            latitude: this.latitude + "",
                            longitude: this.longitude + ""
                        };
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(e) {
                            if (i.isLoading = !1, i.isRefreshing && (i.isRefreshing = !1), e.pageBean) {
                                var a = e.pageBean.list;
                                if (i.totalCount = e.pageBean.total || 0, i.totalPage = e.pageBean.pages || 0, a && a.length > 0) {
                                    var n = (a = a.map(function(t) {
                                        return t.slary = i.$utils.formatSalary(t.acb21h, t.acb21j), t;
                                    })).map(function(t) {
                                        return i.handleSetData(t, t.acb475, t.acb476, t.acb303);
                                    });
                                    Promise.all(n).then(function(e) {
                                        1 === i.pageNumber ? i.jobList = e : i.jobList = [].concat((0, o.default)(i.jobList), (0, 
                                        o.default)(e));
                                        var a = JSON.parse(JSON.stringify(i.jobList));
                                        i.fnSetCovers(a, "acb261"), t.hideLoading();
                                    });
                                } else i.jobList = [];
                                i.showListTmp = i.jobList;
                            } else -1 == e.code && i.$utils.showToast(e.message);
                        }).catch(function(t) {});
                    },
                    fnQueryServiceOrgForMap: function(e) {
                        var i, a = this;
                        this.isLoading = !0;
                        var n = {
                            method: "jy223_hrm112_1",
                            keyWords: this.keyWords,
                            aab301: ((null === (i = t.getStorageSync("city")) || void 0 === i ? void 0 : i.value) || "5301") + "00000000",
                            bce301: e,
                            pageSize: this.pageSize + "",
                            pageNumber: this.pageNumber + "",
                            paginationModel: "mostCount",
                            latitude: this.latitude + "",
                            longitude: this.longitude + ""
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(t) {
                            a.isLoading = !1, a.isRefreshing && (a.isRefreshing = !1);
                            var e = t.pageBean.list || [];
                            if (a.totalCount = t.pageBean.total || 0, a.totalPage = t.pageBean.pages || 0, e && e.length > 0) {
                                var i = e.map(function(t) {
                                    return a.handleSetData(t, t.adz227, t.adz228, t.aab502);
                                });
                                Promise.all(i).then(function(t) {
                                    1 === a.pageNumber ? a.serviceOrgList = t : a.serviceOrgList = [].concat((0, o.default)(a.serviceOrgList), (0, 
                                    o.default)(t));
                                    var e = JSON.parse(JSON.stringify(a.serviceOrgList));
                                    a.fnSetCovers(e, "aab502");
                                });
                            } else a.serviceOrgList = [];
                            a.showListTmp = a.serviceOrgList;
                        }).catch(function(t) {});
                    },
                    handleSetData: function(t, e, i, a) {
                        var n = this;
                        return new Promise(function(o, s) {
                            if (e && null != e && i && null != i) {
                                var c = {};
                                c.longitude = Number(e), c.latitude = Number(i);
                                var u = n.calculateDistance(n.latitude, n.longitude, c.latitude, c.longitude);
                                o(r(r({}, t), {}, {
                                    location: c,
                                    seat: u
                                }));
                            } else a && null != a ? n.$appRequest.geocoder(a, n).then(function(e) {
                                if (e && e.lat && e.lng) {
                                    var i = {};
                                    i.latitude = e.lat, i.longitude = e.lng;
                                    var a = n.calculateDistance(n.latitude, n.longitude, i.latitude, i.longitude);
                                    o(r(r({}, t), {}, {
                                        location: i,
                                        seat: a
                                    }));
                                } else o(r({}, t));
                            }).catch(function(t) {
                                s(t);
                            }) : o(r({}, t));
                        });
                    },
                    calculateDistance: function(t, e, i, a) {
                        var n = this.Rad(t), o = this.Rad(i), s = n - o, r = this.Rad(e) - this.Rad(a), c = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(s / 2), 2) + Math.cos(n) * Math.cos(o) * Math.pow(Math.sin(r / 2), 2)));
                        return c *= 6378.137, c = (c = Math.round(1e4 * c) / 1e4).toFixed(2);
                    },
                    Rad: function(t) {
                        return t * Math.PI / 180;
                    },
                    fnSetCovers: function(t, e) {
                        var i = this;
                        this.covers = [], t.forEach(function(t, a) {
                            if (t.location && t.location.latitude && t.location.longitude) {
                                if (parseFloat(t.location.latitude) > 90 || parseFloat(t.location.latitude) < -90 || parseFloat(t.location.longitude) > 180 || parseFloat(t.location.longitude) < 0) return;
                                i.covers.push({
                                    id: a,
                                    latitude: t.location.latitude,
                                    longitude: t.location.longitude,
                                    iconPath: i.$baseImgSrc + "/static/images/ic_seat_red.png",
                                    width: 24,
                                    height: 24,
                                    label: {
                                        content: t[e] ? t[e] : "",
                                        color: "#333333",
                                        fontSize: 12,
                                        padding: 10,
                                        borderRadius: 10,
                                        anchorX: 20,
                                        anchorY: -30,
                                        bgColor: "#ffffff",
                                        border: "1px solid whitesmoke",
                                        display: "BYCLICK"
                                    }
                                });
                            }
                        });
                    },
                    toJobfairDetail: function(e) {
                        t.navigateTo({
                            url: "/pages/find/jobFairDetail/jobFairDetail?acb330=" + e.acb330 + "&acb481=" + e.acb481 + "&aae100=1"
                        });
                    },
                    fnToJobDetail: function(e) {
                        t.navigateTo({
                            url: "/pages/find/jobDetail/jobDetail?acb210=" + e
                        });
                    },
                    fnShowPoint: function(t) {
                        t.location ? (this.latitude = t.location.latitude, this.longitude = t.location.longitude) : this.$utils.showToast("地址未知~");
                    },
                    handleSetLocation: function() {
                        this.isShowMyLoction = !this.isShowMyLoction, this.isShowMyLoction ? this.getMyLocation() : 9999 == this.covers[this.covers.length - 1].id && this.covers.pop();
                    },
                    getMyLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "wgs84",
                            success: function(t) {
                                e.myLocation.longitude = parseFloat(t.longitude), e.myLocation.latitude = parseFloat(t.latitude), 
                                e.longitude = t.longitude, e.latitude = t.latitude, e.includePoints.push(e.myLocation), 
                                e.covers.push({
                                    id: 9999,
                                    latitude: e.myLocation.latitude,
                                    longitude: e.myLocation.longitude,
                                    iconPath: e.$baseImgSrc + "/static/images/icon_position.png",
                                    width: 24,
                                    height: 24
                                });
                            },
                            fail: function() {
                                e.myLocation.longitude = parseFloat(e.longitude), e.myLocation.latitude = parseFloat(e.latitude), 
                                e.includePoints.push(e.myLocation), e.covers.push({
                                    id: 9999,
                                    latitude: e.myLocation.latitude,
                                    longitude: e.myLocation.longitude,
                                    iconPath: e.$baseImgSrc + "/static/images/icon_position.png",
                                    width: 24,
                                    height: 24
                                });
                            }
                        });
                    },
                    openModal: function() {
                        this.showNavList = !this.showNavList;
                    },
                    getFilterData: function() {
                        1 === this.tabChecked && this.fnQueryjobfairListForMap(), 2 === this.tabChecked && this.fnQueryJobListForMap(), 
                        3 === this.tabChecked && this.fnQueryServiceOrgForMap("1"), 4 === this.tabChecked && this.fnQueryServiceOrgForMap("5"), 
                        5 === this.tabChecked && this.fnQueryServiceOrgForMap("6"), 6 === this.tabChecked && this.fnQueryServiceOrgForMap("7");
                    },
                    fnToAddress: function(e, i) {
                        var a = this;
                        if (!i && !e) {
                            var n = "";
                            return 1 === this.tabChecked && (n = "招聘会地址异常，请更换其他心仪招聘会,谢谢"), 2 === this.tabChecked && (n = "岗位地址异常，请更换其他心仪岗位,谢谢"), 
                            3 === this.tabChecked && (n = "服务网点地址异常，请更换其他心仪服务网点,谢谢"), 4 === this.tabChecked && (n = "培训机构地址异常，请更换其他心仪服务网点,谢谢"), 
                            5 === this.tabChecked && (n = "评价机构地址异常，请更换其他心仪服务网点,谢谢"), 6 === this.tabChecked && (n = "幸福里地址异常，请更换其他心仪服务网点,谢谢"), 
                            void this.$utils.commonTipsModel(n);
                        }
                        i && i.latitude && i.longitude ? this.$utils.showModal("提示", "是否导航前往该地？", !0, function(e) {
                            t.openLocation({
                                latitude: parseFloat(i.latitude),
                                longitude: parseFloat(i.longitude),
                                success: function() {}
                            });
                        }, function(t) {}) : e && this.$appRequest.geocoder(e, this).then(function(e) {
                            e && e.lat && e.lng ? t.openLocation({
                                latitude: parseFloat(e.lat),
                                longitude: parseFloat(e.lng),
                                success: function() {}
                            }) : a.$utils.showToast("公司地址不精确");
                        });
                    }
                }
            };
            e.default = c;
        }).call(this, i(2).default);
    },
    1341: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1342), n = i.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = n.a;
    },
    1342: function(t, e, i) {}
}, [ [ 1335, "common/runtime", "common/vendor" ] ] ]);