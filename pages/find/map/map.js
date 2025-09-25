(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/map/map" ], {
    1096: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var n = i(4);
            i(26), n(i(25));
            var a = n(i(1097));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(a.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    1097: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1098), a = i(1100);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return a[t];
            });
        }(o);
        i(1102);
        var s = i(33), r = Object(s.default)(a.default, n.render, n.staticRenderFns, !1, null, "c5ec1168", null, !1, n.components, void 0);
        r.options.__file = "pages/find/map/map.vue", e.default = r.exports;
    },
    1098: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1099);
        i.d(e, "render", function() {
            return n.render;
        }), i.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), i.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), i.d(e, "components", function() {
            return n.components;
        });
    },
    1099: function(t, e, i) {
        "use strict";
        var n;
        i.r(e), i.d(e, "render", function() {
            return a;
        }), i.d(e, "staticRenderFns", function() {
            return s;
        }), i.d(e, "recyclableRender", function() {
            return o;
        }), i.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uInput: function() {
                    return Promise.all([ i.e("common/vendor"), i.e("uview-ui/components/u-input/u-input") ]).then(i.bind(null, 3210));
                },
                uTabs: function() {
                    return Promise.all([ i.e("common/vendor"), i.e("uview-ui/components/u-tabs/u-tabs") ]).then(i.bind(null, 3404));
                },
                ytNone: function() {
                    return i.e("components/yt-none/yt-none").then(i.bind(null, 3355));
                },
                uIcon: function() {
                    return i.e("uview-ui/components/u-icon/u-icon").then(i.bind(null, 3180));
                },
                uImage: function() {
                    return i.e("uview-ui/components/u-image/u-image").then(i.bind(null, 3145));
                },
                uPopup: function() {
                    return i.e("uview-ui/components/u-popup/u-popup").then(i.bind(null, 3173));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, s = [];
        a._withStripped = !0;
    },
    1100: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1101), a = i.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = a.a;
    },
    1101: function(t, e, i) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0, i(110);
            var n = {
                data: function() {
                    return {
                        isVoiceShow: !1,
                        isVoice: !1,
                        baseImgUrl: this.$baseImgSrc,
                        mapHeight: "100vh",
                        searchMap: !0,
                        voiceText: "",
                        navList: [],
                        distanceNav: [],
                        jobList: [],
                        jobfairList: [],
                        serviceOrgList: [],
                        orgList: [],
                        covers: [],
                        markerId: 1,
                        circles: [],
                        latitude: "34.259458",
                        longitude: "108.947001",
                        currentTabType: -1,
                        currentPage: 1,
                        pageTotal: 0,
                        pageSize: 7,
                        showNone: !1,
                        xzqh: "",
                        tips: "",
                        qqMap: "",
                        scale: 16,
                        myLocation: {},
                        includePoints: [],
                        range: 999999999,
                        maxRange: 999999999,
                        mapContext: {},
                        points: [],
                        distCurrent: 3
                    };
                },
                created: function() {
                    this.navList = [ {
                        name: "招聘岗位",
                        imgUrl: this.$baseImgSrc + "/static/images/ic_zpgw.png",
                        checked: !0
                    }, {
                        name: "现场招聘会",
                        imgUrl: this.$baseImgSrc + "/static/images/index/recuritMeet.png",
                        checked: !1
                    }, {
                        name: "服务网点",
                        imgUrl: this.$baseImgSrc + "/static/images/ic_fwjg.png",
                        checked: !1
                    } ], this.distanceNav = [ {
                        name: "1公里",
                        checked: !1,
                        meter: 1e3
                    }, {
                        name: "5公里",
                        checked: !1,
                        meter: 5e3
                    }, {
                        name: "10公里",
                        checked: !1,
                        meter: 1e4
                    }, {
                        name: "不限",
                        checked: !1,
                        meter: 999999999
                    } ], this.getMyLocation();
                },
                mounted: function() {},
                onReady: function() {
                    this.mapContext = t.createMapContext("map", this);
                },
                methods: {
                    distChange: function(t) {
                        this.distCurrent = t, this.fnQuery(), 0 == t ? (this.scale = 14, this.range = 1) : 1 == t ? (this.scale = 12, 
                        this.range = 5) : 2 == t ? (this.scale = 11, this.range = 10) : 3 == t && (this.scale = 14, 
                        this.range = this.maxRange);
                    },
                    getMyLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "wgs84",
                            success: function(t) {
                                e.myLocation.longitude = parseFloat(t.longitude), e.myLocation.latitude = parseFloat(t.latitude), 
                                e.longitude = t.longitude, e.latitude = t.latitude, e.includePoints.push(e.myLocation), 
                                e.covers[0] = e.myLocation, e.covers[0].id = e.markerId, e.covers[0].width = 20, 
                                e.covers[0].height = 30, e.covers[0].iconPath = e.baseImgUrl + "/static/images/ic_seat.png", 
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
                            fail: function() {}
                        });
                    },
                    setMyLocation: function() {
                        var t = this;
                        t.includePoints = [], t.includePoints.push(t.myLocation), t.covers[0] = t.myLocation, 
                        t.covers[0].id = t.markerId, t.covers[0].width = 30, t.covers[0].height = 30, t.covers[0].iconPath = t.baseImgUrl + "/static/images/ic_seat.png", 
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
                    changeDistance: function(t) {
                        this.distanceNav.forEach(function(t) {
                            t.checked = !1;
                        }), t.checked = !0, this.fnClearData(), this.fnQuery(), 1e3 == t.meter ? (this.scale = 14, 
                        this.range = 1) : 5e3 == t.meter ? (this.scale = 12, this.range = 5) : 1e4 == t.meter ? (this.scale = 11, 
                        this.range = 10) : t.meter == this.maxRange && (this.scale = 14, this.range = this.maxRange);
                    },
                    labeltap: function(e) {
                        this.detailShow = !0;
                        for (var i = e.mp.detail.markerId, n = {}, a = 0; a < this.covers.length; a++) if (this.covers[a].id = i) {
                            n = this.covers[a];
                            break;
                        }
                        t.showModal({
                            title: "提示",
                            content: "是否导航前往该地?",
                            success: function(e) {
                                e.confirm && t.openLocation({
                                    latitude: n.latitude,
                                    longitude: n.longitude,
                                    success: function() {}
                                });
                            }
                        });
                    },
                    callouttap: function(t) {},
                    markertap: function(t) {},
                    inputFocus: function() {
                        this.searchMap = !1, this.mapHeight = "36vh", this.currentTabType = 0, this.fnClearData(), 
                        this.fnQueryJobListForMap();
                    },
                    clearSearch: function() {
                        this.searchMap = !0, this.mapHeight = "100vh", this.covers = [], this.includePoints = [], 
                        this.setMyLocation(), this.voiceText = "", this.navList.forEach(function(t, e) {
                            t.checked = !1;
                        });
                    },
                    clickType: function(t, e, i) {
                        this.navList.forEach(function(t, e) {
                            t.checked = !1;
                        }), t.checked = !0, null != i && 1 == i && (this.searchMap = !1, this.mapHeight = "36vh"), 
                        "0" == e ? (this.currentTabType = e, this.fnClearData(), this.fnQueryJobListForMap()) : "1" == e ? (this.currentTabType = e, 
                        this.fnClearData(), this.fnQueryJobfairListForMap()) : "2" == e && (this.currentTabType = e, 
                        this.fnClearData(), this.fnQueryServiceOrgForMap());
                    },
                    fnClearData: function() {
                        this.jobList = [], this.companyList = [], this.jobfairList = [], this.serviceOrgList = [], 
                        this.covers = [], this.includePoints = [], this.setMyLocation(), this.currentPage = 1, 
                        this.pageTotal = 0;
                    },
                    fnQuery: function() {
                        this.fnClearData(), "0" == this.currentTabType ? this.fnQueryJobListForMap() : "1" == this.currentTabType ? this.fnQueryJobfairListForMap() : "2" == this.currentTabType && this.fnQueryServiceOrgForMap();
                    },
                    fnQueryJobListForMap: function() {
                        var t = this, e = this, i = {
                            method: "jy202_hrm101"
                        };
                        i.key_words = this.voiceText, i.pageSize = this.pageSize, i.pageNumber = this.currentPage, 
                        this.$appRequest.post({
                            data: i,
                            loadStyle: !0
                        }).then(function(i) {
                            if (i.serviceSuccess) {
                                e.pageTotal = i.data.pageBean.pages;
                                var n = i.data.pageBean.list;
                                n && n.length > 0 ? (t.showNone = !1, n.forEach(function(i) {
                                    i.slary = t.$utils.formatSalary(i.acb21h, i.acb21j), e.initMaker(i, parseInt(i.acb210), i.acb213, i.acb261);
                                }), setTimeout(function() {
                                    e.range != e.maxRange ? (e.jobList = e.jobList.concat(n.filter(function(t) {
                                        return t.seat;
                                    })), e.pageTotal > e.currentPage && e.jobList.length < 7 && (e.currentPage++, e.fnQueryJobListForMap())) : e.jobList = e.jobList.concat(n);
                                }, 500)) : 1 == t.currentPage && (t.showNone = !0);
                            } else t.$utils.showToast(i.errors[0].msg);
                        });
                    },
                    fnQueryJobfairListForMap: function() {
                        var t = this, e = {
                            method: "jy204_hrm100",
                            acb481: "1"
                        };
                        e.key_words = this.voiceText, e.pageSize = this.pageSize, e.pageNumber = this.currentPage, 
                        this.$appRequest.post({
                            data: e,
                            loadStyle: !0
                        }).then(function(e) {
                            if (e.serviceSuccess) {
                                t.pageTotal = e.data.pageBean.pages;
                                var i = e.data.pageBean.list;
                                i && i.length > 0 ? (t.showNone = !1, i.forEach(function(e) {
                                    t.initMaker(e, parseInt(e.acb330), e.acb331, e.acb303);
                                }), setTimeout(function() {
                                    t.range != t.maxRange ? (t.jobfairList = t.jobfairList.concat(i.filter(function(t) {
                                        return t.seat;
                                    })), t.pageTotal > _this.currentPage && t.jobfairList.length < 7 && (t.currentPage++, 
                                    t.fnQueryJobfairListForMap())) : t.jobfairList = t.jobfairList.concat(i);
                                }, 500)) : 1 == t.currentPage && (t.showNone = !0);
                            } else t.$utils.showToast(e.errors[0].msg);
                        });
                    },
                    fnQueryServiceOrgForMap: function() {
                        var e = this, i = {}, n = this, a = {};
                        a.outletsName = this.voiceText, a.pageNo = this.currentPage, t.request({
                            url: "https://ggfwpt.xars12333.cn/api/map/queryMapInfoPage.do",
                            method: "POST",
                            data: a,
                            header: {
                                channelCode: "applet001"
                            },
                            success: function(t) {
                                if (t.data.serviceSuccess) {
                                    n.pageTotal = t.data.lists.gridId.total;
                                    var a = t.data.lists.gridId.list;
                                    a && a.length > 0 && (n.showNone = !1, a.forEach(function(t, e) {
                                        i.latitude = t.outletsLatitude, i.longitude = t.outletsLongitude, t.location = i, 
                                        n.getDistance(t, parseFloat(t.outletsLatitude + t.outletsLatitude + e), t.outletsName, i);
                                    }), setTimeout(function() {
                                        n.range != n.maxRange ? (n.serviceOrgList = n.serviceOrgList.concat(a.filter(function(t) {
                                            return t.seat;
                                        })), n.pageTotal > n.currentPage && n.serviceOrgList.length < 7 && (n.currentPage++, 
                                        n.fnQueryServiceOrgForMap())) : e.serviceOrgList = e.serviceOrgList.concat(a);
                                    }, 500));
                                } else e.$utils.showToast("接口异常");
                            }
                        });
                    },
                    fnToJobFairList: function(t) {
                        this.$utils.navigateTo("/pages/find/jobFairDetail/jobFairDetail?acb330=" + t.acb330 + "&acb481=" + t.acb481 + "&aae100=" + t.aae100);
                    },
                    initMaker: function(t, e, i, n) {
                        var a = this;
                        if (t.acb475 && t.acb476) {
                            var o = {};
                            o.longitude = t.acb475, o.latitude = t.acb476, a.$set(t, "location", o), a.getDistance(t, e, i, o);
                        } else this.$appRequest.geocoder(n, a).then(function(n) {
                            if (n.lat && n.lng) {
                                var o = {};
                                o.latitude = n.lat, o.longitude = n.lng, a.$set(t, "location", o), a.getDistance(t, e, i, o);
                            }
                        }).catch(function(t) {});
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
                    getDistance: function(t, e, i, n) {
                        var a = this, o = this.calculateDistance(a.latitude, a.longitude, n.latitude, n.longitude);
                        parseFloat(o) <= a.range && (a.$set(t, "seat", o), a.fnSetCovers(n, e, i), a.includePoints.push(n));
                    },
                    Rad: function(t) {
                        return t * Math.PI / 180;
                    },
                    calculateDistance: function(t, e, i, n) {
                        var a = this.Rad(t), o = this.Rad(i), s = a - o, r = this.Rad(e) - this.Rad(n), c = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(s / 2), 2) + Math.cos(a) * Math.cos(o) * Math.pow(Math.sin(r / 2), 2)));
                        return c *= 6378.137, c = (c = Math.round(1e4 * c) / 1e4).toFixed(2);
                    },
                    fnQueryList: function(t) {},
                    fnShowPoint: function(t) {
                        t.location ? (this.latitude = t.location.latitude, this.longitude = t.location.longitude, 
                        this.covers = [ {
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
                    },
                    regionchange: function(t) {
                        "end" == t.type && this.getCenterLanLat();
                    },
                    getCenterLanLat: function() {
                        var e = this;
                        e.mapContext = t.createMapContext("map", e), e.mapContext.getCenterLocation({
                            success: function(t) {}
                        });
                    },
                    addMore: function() {
                        this.currentPage++, this.currentPage > this.pageTotal ? this.$utils.showToast("我是有底线的~") : "0" == this.currentTabType ? this.fnQueryJobListForMap() : "1" == this.currentTabType ? this.fnQueryJobfairListForMap() : "2" == this.currentTabType && this.fnQueryServiceOrgForMap();
                    },
                    fnToJobDetail: function(t) {
                        t && this.$utils.navigateTo("/pages/find/jobDetail/jobDetail?acb210=" + t);
                    }
                },
                onLoad: function() {}
            };
            e.default = n;
        }).call(this, i(2).default);
    },
    1102: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1103), a = i.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(o);
        e.default = a.a;
    },
    1103: function(t, e, i) {}
}, [ [ 1096, "common/runtime", "common/vendor" ] ] ]);