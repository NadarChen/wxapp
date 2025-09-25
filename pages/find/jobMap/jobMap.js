(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/jobMap/jobMap" ], {
    1327: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var a = i(4);
            i(26), a(i(25));
            var n = a(i(1328));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(n.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    1328: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1329), n = i(1331);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(o);
        i(1333);
        var r = i(33), s = Object(r.default)(n.default, a.render, a.staticRenderFns, !1, null, "66ce4df2", null, !1, a.components, void 0);
        s.options.__file = "pages/find/jobMap/jobMap.vue", e.default = s.exports;
    },
    1329: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1330);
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
    1330: function(t, e, i) {
        "use strict";
        var a;
        i.r(e), i.d(e, "render", function() {
            return n;
        }), i.d(e, "staticRenderFns", function() {
            return r;
        }), i.d(e, "recyclableRender", function() {
            return o;
        }), i.d(e, "components", function() {
            return a;
        });
        try {
            a = {
                uSearch: function() {
                    return i.e("uview-ui/components/u-search/u-search").then(i.bind(null, 3241));
                },
                screen: function() {
                    return i.e("components/screen/screen").then(i.bind(null, 3418));
                },
                uTabsSwiper: function() {
                    return Promise.all([ i.e("common/vendor"), i.e("uview-ui/components/u-tabs-swiper/u-tabs-swiper") ]).then(i.bind(null, 3517));
                },
                ytNone: function() {
                    return i.e("components/yt-none/yt-none").then(i.bind(null, 3355));
                },
                uIcon: function() {
                    return i.e("uview-ui/components/u-icon/u-icon").then(i.bind(null, 3180));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var n = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(e) {
                t.show = !1;
            });
        }, o = !1, r = [];
        n._withStripped = !0;
    },
    1331: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1332), n = i.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = n.a;
    },
    1332: function(t, e, i) {
        "use strict";
        (function(t) {
            var a = i(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = a(i(11));
            function o(t, e) {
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
                    e % 2 ? o(Object(i), !0).forEach(function(e) {
                        (0, n.default)(t, e, i[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : o(Object(i)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e));
                    });
                }
                return t;
            }
            var s = {
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc + "/static/images",
                        latitude: "34.259458",
                        longitude: "108.947001",
                        myLocation: {},
                        myCoverId: 1,
                        covers: [],
                        includePoints: [],
                        isSpread: !1,
                        isNeedBack: !1,
                        isJobFistLoad: !0,
                        isOrgFistLoad: !1,
                        list: [],
                        current: 0,
                        swiperCurrent: 0,
                        show: !1,
                        screenCodeList: [],
                        range: 0,
                        maxRange: 0,
                        topDistance: "64vh",
                        startY: "",
                        endY: "",
                        animationData: {
                            top: "86vh"
                        },
                        jobfairList: [],
                        jobFairCurrentPage: 1,
                        jobFairPageTotal: 0,
                        jobFairPageSize: 7,
                        showJobFairNone: !0,
                        jobList: [],
                        jobCurrentPage: 1,
                        jobPageTotal: 0,
                        jobPageSize: 10,
                        showJobNone: !0,
                        serviceOrgList: [],
                        serviceOrgCurrentPage: 1,
                        serviceOrgPageTotal: 0,
                        serviceOrgPageSize: 7,
                        showOrgNone: !0,
                        keyword: ""
                    };
                },
                onLoad: function(t) {
                    t && t.params && ("gf" == JSON.parse(t.params).fromPage && (this.isNeedBack = !0));
                    this.getMyLocation();
                },
                created: function() {
                    this.list = [ {
                        name: "现场招聘会"
                    }, {
                        name: "招聘岗位"
                    }, {
                        name: "服务网点"
                    } ];
                    this.screenCodeList[0] = {
                        title: "距我范围",
                        aaa100: "distance_flag",
                        group: [ {
                            id: 0,
                            label: "不限",
                            value: 0
                        }, {
                            id: 1,
                            label: "1公里",
                            value: 1e3
                        }, {
                            id: 2,
                            label: "5公里",
                            value: 5e3
                        }, {
                            id: 3,
                            label: "10公里",
                            value: 1e4
                        } ]
                    }, this.fnQueryJobfairListForMap();
                },
                methods: {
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
                    back: function() {
                        window.history.back(-1);
                    },
                    tabsChange: function(t) {
                        this.covers = [], this.swiperCurrent = t, this.keyword = "", this.search();
                    },
                    transition: function(t) {
                        var e = t.detail.dx;
                        this.$refs.uTabs.setDx(e);
                    },
                    animationfinish: function(t) {
                        var e = t.detail.current;
                        this.$refs.uTabs.setFinishCurrent(e), this.swiperCurrent = e, this.current = e, 
                        this.keyword = "", this.isOrgFistLoad && (this.search(), this.isOrgFistLoad = !1), 
                        this.isJobFistLoad && (this.search(), this.isJobFistLoad = !1, this.isOrgFistLoad = !0);
                    },
                    getMyLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "wgs84",
                            success: function(t) {
                                e.myLocation.longitude = parseFloat(t.longitude), e.myLocation.latitude = parseFloat(t.latitude), 
                                e.longitude = t.longitude, e.latitude = t.latitude, e.includePoints.push(e.myLocation), 
                                e.covers[0] = e.myLocation, e.covers[0].id = e.myCoverId, e.covers[0].width = 20, 
                                e.covers[0].height = 30, e.covers[0].iconPath = e.$baseImgSrc + "/static/images/ic_seat.png", 
                                e.covers[0].label = {
                                    content: "我",
                                    color: "#333333",
                                    fontSize: 12,
                                    padding: 10,
                                    borderRadius: 10,
                                    anchorX: 20,
                                    anchorY: -30,
                                    bgColor: "#ffffff",
                                    border: "1px solid whitesmoke",
                                    display: "ALWAYS"
                                };
                            },
                            fail: function() {
                                e.myLocation.longitude = parseFloat(e.longitude), e.myLocation.latitude = parseFloat(e.latitude);
                            }
                        });
                    },
                    setMyLocation: function() {
                        var t = this;
                        t.includePoints = [], t.includePoints.push(t.myLocation), t.covers[0] = t.myLocation, 
                        t.covers[0].id = t.myCoverId, t.covers[0].width = 30, t.covers[0].height = 30, t.covers[0].iconPath = t.$baseImgSrc + "/static/images/ic_seat.png", 
                        t.covers[0].label = {
                            content: "我的位置",
                            color: "#333333",
                            fontSize: 12,
                            padding: 10,
                            borderRadius: 10,
                            anchorX: 20,
                            anchorY: -30,
                            bgColor: "#ffffff",
                            border: "1px solid whitesmoke",
                            display: "ALWAYS"
                        };
                    },
                    showScreen: function() {
                        this.show = !0;
                    },
                    closeScreen: function(t) {
                        var e = this;
                        this.show = !1, t.length > 0 ? (t.forEach(function(t) {
                            "distance_flag" == t.aaa100 && (e.range = parseInt(t.value / 1e3));
                        }), this.search()) : this.range = this.maxRange;
                    },
                    touchStart: function(t) {
                        this.startY = t.changedTouches[0].clientY;
                    },
                    touchMove: function(t) {},
                    touchEnd: function(t) {
                        if (this.endY = t.changedTouches[0].clientY, this.startY != this.endY) {
                            var e = this.startY - this.endY > 0;
                            this.topDistance = e ? "20vh" : "64vh";
                        }
                    },
                    searchFocus: function() {
                        this.topDistance = "20vh";
                    },
                    search: function() {
                        this.includePoints = [], this.covers = [], this.setMyLocation(), 0 == this.current ? (this.jobFairCurrentPage = 1, 
                        this.jobfairList = [], this.fnQueryJobfairListForMap()) : 1 == this.current ? (this.jobCurrentPage = 1, 
                        this.jobList = [], this.fnQueryJobListForMap()) : 2 == this.current && (this.serviceOrgCurrentPage = 1, 
                        this.serviceOrgList = [], this.fnQueryServiceOrgForMap());
                    },
                    clear: function() {
                        this.search();
                    },
                    fnQueryJobfairListForMap: function() {
                        var e = this;
                        t.showLoading({
                            title: "加载中",
                            mask: !0
                        });
                        var i = {
                            method: "jy204_hrm100",
                            acb481: "1"
                        };
                        i.key_words = this.keyword, i.pageSize = this.jobFairPageSize, i.pageNumber = this.jobFairCurrentPage, 
                        this.$appRequest.post({
                            data: i,
                            loadStyle: !1
                        }).then(function(i) {
                            if (i.serviceSuccess) {
                                e.jobFairPageTotal = i.data.pageBean.pages;
                                var a = i.data.pageBean.list;
                                if (a && a.length > 0) {
                                    e.showJobFairNone = !1;
                                    var n = a.map(function(t) {
                                        return e.handleSetData(t, parseInt(t.acb330), t.acb331, t.acb303);
                                    });
                                    Promise.all(n).then(function(i) {
                                        0 != e.range && e.range != e.maxRange ? (e.jobfairList = e.jobfairList.concat(i.filter(function(t) {
                                            return t.seat && parseFloat(t.seat) <= e.range;
                                        })), e.jobFairPageTotal > e.jobFairCurrentPage && e.jobfairList.length < 7 ? (e.jobFairCurrentPage++, 
                                        e.fnQueryJobfairListForMap()) : t.hideLoading()) : (e.jobfairList = e.jobfairList.concat(i), 
                                        t.hideLoading());
                                    });
                                } else 1 == e.jobFairCurrentPage && (e.showNone = !0), t.hideLoading();
                            } else e.$utils.showToast(i.errors[0].msg), t.hideLoading();
                        });
                    },
                    fnQueryJobListForMap: function() {
                        var e = this;
                        t.showLoading({
                            title: "加载中",
                            mask: !0
                        });
                        var i = this, a = {
                            method: "jy202_hrm101"
                        };
                        a.key_words = this.keyword, a.pageSize = this.jobPageSize, a.pageNumber = this.jobCurrentPage, 
                        this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(a) {
                            if (a.serviceSuccess) {
                                i.jobPageTotal = a.data.pageBean.pages;
                                var n = a.data.pageBean.list;
                                if (n && n.length > 0) {
                                    e.showJobNone = !1;
                                    var o = (n = n.map(function(t) {
                                        return t.slary = e.$utils.formatSalary(t.acb21h, t.acb21j), t;
                                    })).map(function(t) {
                                        return e.handleSetData(t, parseInt(t.acb210), t.acb213, t.acb261);
                                    });
                                    Promise.all(o).then(function(a) {
                                        0 != i.range && i.range != i.maxRange ? (i.jobList = i.jobList.concat(a.filter(function(t) {
                                            return t.seat && parseFloat(t.seat) <= e.range;
                                        })), i.jobPageTotal > i.jobCurrentPage && i.jobList.length < 10 ? (i.jobCurrentPage++, 
                                        i.fnQueryJobListForMap()) : t.hideLoading()) : (i.jobList = i.jobList.concat(a), 
                                        t.hideLoading());
                                    });
                                } else 1 == e.jobCurrentPage && (e.showNone = !0), t.hideLoading();
                            } else e.$utils.showToast(a.errors[0].msg), t.hideLoading();
                        });
                    },
                    fnQueryServiceOrgForMap: function() {
                        var e = this, i = {}, a = this, n = {};
                        n.outletsName = this.keyword, n.pageNo = this.serviceOrgCurrentPage, t.request({
                            url: "https://ggfwpt.xars12333.cn/api/map/queryMapInfoPage.do",
                            method: "POST",
                            data: n,
                            header: {
                                channelCode: "gzw610100"
                            },
                            success: function(t) {
                                if (t.data.serviceSuccess) {
                                    a.serviceOrgPageTotal = t.data.lists.gridId.total;
                                    var n = t.data.lists.gridId.list;
                                    n && n.length > 0 && (a.showOrgNone = !1, n.forEach(function(t, e) {
                                        i.latitude = t.outletsLatitude, i.longitude = t.outletsLongitude, t.location = i, 
                                        a.getDistance(t, a.getRandomNum(), t.outletsName, i);
                                    }), setTimeout(function() {
                                        a.range != a.maxRange ? (a.serviceOrgList = a.serviceOrgList.concat(n.filter(function(t) {
                                            return t.seat;
                                        })), a.serviceOrgPageTotal > a.serviceOrgCurrentPage && a.serviceOrgList.length < 7 && (a.serviceOrgCurrentPage++, 
                                        a.fnQueryServiceOrgForMap())) : e.serviceOrgList = e.serviceOrgList.concat(n);
                                    }, 500));
                                } else e.$utils.showToast("接口异常");
                            }
                        });
                    },
                    getRandomNum: function() {
                        return Math.random().toString();
                    },
                    handleSetData: function(t, e, i, a) {
                        var n = this;
                        return new Promise(function(o, s) {
                            if (t.acb475 && t.acb476) {
                                var c = {};
                                c.longitude = t.acb475, c.latitude = t.acb476;
                                var u = n.calculateDistance(n.latitude, n.longitude, c.latitude, c.longitude);
                                0 != n.range && parseFloat(u) <= n.range && n.fnSetCovers(c, e, i), o(r(r({}, t), {}, {
                                    location: c,
                                    seat: u
                                }));
                            } else n.$appRequest.geocoder(a, n).then(function(a) {
                                if (a && a.lat && a.lng) {
                                    var s = {};
                                    s.latitude = a.lat, s.longitude = a.lng;
                                    var c = n.calculateDistance(n.latitude, n.longitude, s.latitude, s.longitude);
                                    0 != n.range && n.range != n.maxRange ? parseFloat(c) <= n.range && n.fnSetCovers(s, e, i) : n.fnSetCovers(s, e, i), 
                                    o(r(r({}, t), {}, {
                                        location: s,
                                        seat: c
                                    }));
                                } else o(r({}, t));
                            }).catch(function(t) {
                                s(t);
                            });
                        });
                    },
                    initMaker: function(t, e, i, a) {
                        var n = this;
                        if (t.acb475 && t.acb476) {
                            var o = {};
                            o.longitude = t.acb475, o.latitude = t.acb476, n.$set(t, "location", o), n.getDistance(t, e, i, o);
                        } else this.$appRequest.geocoder(a, n).then(function(a) {
                            if (a.lat && a.lng) {
                                var o = {};
                                o.latitude = a.lat, o.longitude = a.lng, n.$set(t, "location", o), n.getDistance(t, e, i, o);
                            }
                        }).catch(function(t) {});
                    },
                    getDistance: function(t, e, i, a) {
                        var n = this, o = this.calculateDistance(n.latitude, n.longitude, a.latitude, a.longitude);
                        parseFloat(o) <= n.range && (n.$set(t, "seat", o), n.fnSetCovers(a, e, i));
                    },
                    Rad: function(t) {
                        return t * Math.PI / 180;
                    },
                    calculateDistance: function(t, e, i, a) {
                        var n = this.Rad(t), o = this.Rad(i), r = n - o, s = this.Rad(e) - this.Rad(a), c = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(r / 2), 2) + Math.cos(n) * Math.cos(o) * Math.pow(Math.sin(s / 2), 2)));
                        return c *= 6378.137, c = (c = Math.round(1e4 * c) / 1e4).toFixed(2);
                    },
                    fnSetCovers: function(t, e, i) {
                        this.covers.push({
                            id: e,
                            latitude: t.latitude,
                            longitude: t.longitude,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png",
                            width: 24,
                            height: 24,
                            label: {
                                content: i,
                                color: "#333333",
                                fontSize: 12,
                                padding: 10,
                                borderRadius: 10,
                                anchorX: 20,
                                anchorY: -30,
                                bgColor: "#ffffff",
                                border: "1px solid whitesmoke",
                                display: "ALWAYS"
                            }
                        });
                    },
                    addMore: function() {
                        if (0 == this.current) {
                            if (this.jobFairCurrentPage++, this.jobFairCurrentPage > this.jobFairPageTotal) return void this.$utils.showToast("我是有底线的~");
                            this.fnQueryJobfairListForMap();
                        } else if (1 == this.current) {
                            if (this.jobCurrentPage++, this.jobCurrentPage > this.jobPageTotal) return void this.$utils.showToast("我是有底线的~");
                            this.fnQueryJobListForMap();
                        } else if (2 == this.current) {
                            if (this.serviceOrgCurrentPage++, this.serviceOrgCurrentPage > this.serviceOrgPageTotal) return void this.$utils.showToast("我是有底线的~");
                            this.fnQueryServiceOrgForMap();
                        }
                    },
                    fnShowPoint: function(t) {
                        t.location ? (this.latitude = t.location.latitude, this.longitude = t.location.longitude, 
                        this.covers = [], this.setMyLocation(), this.covers[1] = [ {
                            id: parseInt(t.acb210) ? parseInt(t.acb210) : parseInt(t.acb330),
                            latitude: t.location.latitude,
                            longitude: t.location.longitude,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png",
                            width: 24,
                            height: 24,
                            label: {
                                content: t.acb213 ? t.acb213 : t.acb331,
                                color: "#333333",
                                fontSize: 12,
                                padding: 10,
                                borderRadius: 10,
                                anchorX: 20,
                                anchorY: -30,
                                bgColor: "#ffffff",
                                border: "1px solid whitesmoke",
                                display: "ALWAYS"
                            }
                        } ]) : this.$utils.showToast("地址未知~");
                    },
                    fnShowServicePoint: function(t) {
                        this.latitude = t.outletsLatitude, this.longitude = t.outletsLongitude, this.covers = [], 
                        this.setMyLocation(), this.covers[1] = [ {
                            id: parseInt(t.areaCode),
                            latitude: t.outletsLatitude,
                            longitude: t.outletsLongitude,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png",
                            width: 24,
                            height: 24,
                            label: {
                                content: t.outletsName,
                                color: "#333333",
                                fontSize: 12,
                                padding: 10,
                                borderRadius: 10,
                                anchorX: 20,
                                anchorY: -30,
                                bgColor: "#ffffff",
                                border: "1px solid whitesmoke",
                                display: "ALWAYS"
                            }
                        } ];
                    }
                }
            };
            e.default = s;
        }).call(this, i(2).default);
    },
    1333: function(t, e, i) {
        "use strict";
        i.r(e);
        var a = i(1334), n = i.n(a);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(o);
        e.default = n.a;
    },
    1334: function(t, e, i) {}
}, [ [ 1327, "common/runtime", "common/vendor" ] ] ]);