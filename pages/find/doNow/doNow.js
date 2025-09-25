(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/doNow/doNow" ], {
    1004: function(t, e, i) {
        "use strict";
        (function(t, e) {
            var n = i(4);
            i(26), n(i(25));
            var o = n(i(1005));
            t.__webpack_require_UNI_MP_PLUGIN__ = i, e(o.default);
        }).call(this, i(1).default, i(2).createPage);
    },
    1005: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1006), o = i(1008);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return o[t];
            });
        }(a);
        i(1010);
        var s = i(33), c = Object(s.default)(o.default, n.render, n.staticRenderFns, !1, null, "383e4e2a", null, !1, n.components, void 0);
        c.options.__file = "pages/find/doNow/doNow.vue", e.default = c.exports;
    },
    1006: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1007);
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
    1007: function(t, e, i) {
        "use strict";
        var n;
        i.r(e), i.d(e, "render", function() {
            return o;
        }), i.d(e, "staticRenderFns", function() {
            return s;
        }), i.d(e, "recyclableRender", function() {
            return a;
        }), i.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uImage: function() {
                    return i.e("uview-ui/components/u-image/u-image").then(i.bind(null, 3145));
                },
                ytNone: function() {
                    return i.e("components/yt-none/yt-none").then(i.bind(null, 3355));
                },
                uPopup: function() {
                    return i.e("uview-ui/components/u-popup/u-popup").then(i.bind(null, 3173));
                },
                uButton: function() {
                    return i.e("uview-ui/components/u-button/u-button").then(i.bind(null, 3283));
                },
                uSearch: function() {
                    return i.e("uview-ui/components/u-search/u-search").then(i.bind(null, 3241));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(e) {
                t.showFilterPop = !1;
            }, t.e1 = function(e) {
                t.showSearchPop = !1;
            });
        }, a = !1, s = [];
        o._withStripped = !0;
    },
    1008: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1009), o = i.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = o.a;
    },
    1009: function(t, e, i) {
        "use strict";
        (function(t) {
            var n = i(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = n(i(11));
            function a(t, e) {
                var i = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), i.push.apply(i, n);
                }
                return i;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var i = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? a(Object(i), !0).forEach(function(e) {
                        (0, o.default)(t, e, i[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : a(Object(i)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e));
                    });
                }
                return t;
            }
            var c = [ {
                active: !1,
                label: "昆明市",
                value: 5301
            }, {
                active: !1,
                label: "曲靖市",
                value: 5303
            }, {
                active: !1,
                label: "玉溪市",
                value: 5304
            }, {
                active: !1,
                label: "昭通市",
                value: 5305
            }, {
                active: !1,
                label: "保山市",
                value: 5306
            }, {
                active: !1,
                label: "丽江市",
                value: 5307
            }, {
                active: !1,
                label: "普洱市",
                value: 5308
            }, {
                active: !1,
                label: "临沧市",
                value: 5309
            }, {
                active: !1,
                label: "德宏傣族景颇族自治州",
                value: 5331
            }, {
                active: !1,
                label: "怒江傈僳族自治州",
                value: 5333
            }, {
                active: !1,
                label: "迪庆藏族自治州",
                value: 5334
            }, {
                active: !1,
                label: "大理白族自治州",
                value: 5329
            }, {
                active: !1,
                label: "楚雄彝族自治州",
                value: 5323
            }, {
                active: !1,
                label: "红河哈尼族彝族自治州",
                value: 5325
            }, {
                active: !1,
                label: "文山壮族苗族自治州",
                value: 5326
            }, {
                active: !1,
                label: "西双版纳傣族自治州",
                value: 5328
            } ], r = {
                components: {},
                data: function() {
                    return {
                        cityList: c,
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        actionStyle: {
                            borderRadius: "0 12rpx 12rpx 0",
                            background: "#145eff",
                            color: "#fff",
                            height: "64rpx",
                            lineHeight: "64rpx",
                            marginLeft: 0
                        },
                        titleMsg: "零工市场",
                        baseImgSrc: this.$baseImgSrc,
                        latitude: 25.045806,
                        longitude: 102.710002,
                        covers: [],
                        includePoints: [],
                        scale: 6,
                        myLocation: {},
                        myCity: {},
                        keyword: "",
                        active: -1,
                        navList: [ {
                            name: "公共就业就业服务机构网点",
                            src: "ggjyfwjg-icon.png",
                            id: 1
                        }, {
                            name: "零工市场",
                            src: "lgsc-icon.png",
                            id: 0
                        }, {
                            name: "云南省高校毕业生就业创业政策",
                            src: "yn-icon.png",
                            id: 3
                        }, {
                            name: "各地高校毕业生就业创业政策",
                            src: "gd-icon.png",
                            id: 2
                        } ],
                        showPop: !1,
                        isShow: !1,
                        msgList: [],
                        pointList: [],
                        showFilterPop: !1,
                        showSearchPop: !1,
                        filterArr: [ {
                            title: "距离",
                            key: "distance",
                            filterList: [ {
                                value: 3,
                                label: "3km",
                                active: !1
                            }, {
                                value: 5,
                                label: "5km",
                                active: !0
                            }, {
                                value: 10,
                                label: "10km",
                                active: !1
                            } ]
                        } ],
                        clickInView: !1,
                        setTimer: null,
                        updateTimer: null,
                        stopSearch: !1,
                        operaStop: !1
                    };
                },
                mounted: function() {},
                watch: {
                    showFilterPop: function(t) {
                        !t && this.handleSetFlag();
                    },
                    showSearchPop: function(t) {
                        !t && this.handleSetFlag();
                    }
                },
                methods: {
                    getMyLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "gcj02",
                            isHighAccuracy: !0,
                            success: function(t) {
                                new e.$QQMapWX({
                                    key: e.$QQMapKey
                                }).reverseGeocoder({
                                    sig: e.$QQMapKey,
                                    location: {
                                        latitude: t.latitude,
                                        longitude: t.longitude
                                    },
                                    success: function(t) {
                                        e.myCity = t.result.ad_info;
                                        var i = !1;
                                        e.cityList.forEach(function(t) {
                                            t.label == e.myCity.city && (t.active = !0, i = !0);
                                        }), i ? e.querySearch() : e.$utils.commonTipsModel("您当前不在云南省范围！");
                                    },
                                    fail: function(t) {},
                                    complete: function() {}
                                }), e.myLocation.longitude = t.longitude, e.myLocation.latitude = t.latitude;
                            },
                            fail: function() {}
                        });
                    },
                    showFilterDistance: function() {
                        this.handleSetFlag(), -1 != this.active ? this.showFilterPop = !0 : this.$utils.commonTipsModel("请先选择要查询的业务！");
                    },
                    showSearch: function() {
                        this.handleSetFlag(), -1 != this.active ? this.showSearchPop = !0 : this.$utils.commonTipsModel("请先选择要查询的业务！");
                    },
                    mapUpdated: function(t) {
                        var e = this;
                        if ((this.myLocation.latitude && 0 == this.active || this.myLocation.latitude && 1 == this.active) && (t.type, 
                        "end" == t.type)) {
                            if (this.stopSearch) return;
                            if (this.operaStop) return void (this.operaStop = !1);
                            var i = t.target.centerLocation;
                            this.updateTimer && clearTimeout(this.updateTimer), this.updateTimer = setTimeout(function() {
                                e.querySearch("", i);
                            }, 1500);
                        }
                    },
                    handleCityLi: function(t) {
                        var e = this.cityList[t].active;
                        this.cityList.forEach(function(t) {
                            t.active = !1;
                        }), this.$set(this.cityList[t], "active", !e);
                    },
                    setLocation: function() {
                        if (this.handleSetFlag(), this.myLocation.latitude) {
                            var t = JSON.parse(JSON.stringify(this.covers));
                            this.covers = [], this.covers = t;
                            var e = {
                                id: 999999,
                                latitude: this.myLocation.latitude,
                                longitude: this.myLocation.longitude,
                                iconPath: this.$baseImgSrc + "/static/images/icon_position.png",
                                width: 24,
                                height: 24
                            };
                            this.covers.push(e), this.scale = 16, this.operaStop = !0, this.latitude = this.myLocation.latitude, 
                            this.longitude = this.myLocation.longitude;
                        } else this.$utils.commonTipsModel("未获取到当前定位信息，请打开定位设置重新进入！");
                    },
                    querySearch2: function() {
                        this.querySearch("", "", !0);
                    },
                    querySearch: function() {
                        var t = this, e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        if (console.log(e, "============"), this.showSearchPop = !1, this.myCity.province) if ("云南省" == this.myCity.province) {
                            var o = {};
                            this.filterArr.forEach(function(t) {
                                t.filterList.forEach(function(e) {
                                    e.active && (o[t.key] = e.value);
                                });
                            }), 0 != this.active && 1 != this.active || this.clearMarkers();
                            var a = s({
                                method: "jy223_hrm103",
                                condition: this.keyword,
                                cityName: e ? e.label : this.myCity.city,
                                type: this.active + 1,
                                latitude: i ? i.latitude : this.myLocation.latitude,
                                longitude: i ? i.longitude : this.myLocation.longitude
                            }, o);
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(e) {
                                0 == t.active ? (t.pointList = e.data.market, t.pointList.length > 0 && t.handleAddMapPoint(o, i, n)) : 1 == t.active ? (t.pointList = e.data.station, 
                                t.pointList.forEach(function(t) {
                                    t.marketId = t.stationId;
                                }), t.pointList.length > 0 && t.handleAddMapPoint(o, i, n)) : 2 == t.active ? (t.msgList = e.data.empPolicy, 
                                t.showPop = !0, t.msgList.length > 0 ? t.isShow = !1 : t.isShow = !0) : 3 == t.active && (t.msgList = e.data.graPolicy, 
                                t.showPop = !0, t.msgList.length > 0 ? t.isShow = !1 : t.isShow = !0);
                            }).catch(function(t) {});
                        } else this.$utils.commonTipsModel("您当前不在云南省！"); else this.$utils.commonTipsModel("未获取到当前定位信息，请打开定位设置重新进入！");
                    },
                    handleMapSize: function(t) {
                        this.handleSetFlag(), this.scale > 20 && t > 0 || this.scale < 6 && t < 0 || (this.operaStop = !0, 
                        this.scale = this.scale + t);
                    },
                    handleAddMapPoint: function(t) {
                        var e = this, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", n = arguments.length > 2 ? arguments[2] : void 0;
                        t.distance && 0 == this.active ? t.distance > 5 ? this.scale = 12 : this.scale = 14 : 1 == this.active ? this.scale = 14 : this.scale = 10, 
                        this.stopSearch = !0, setTimeout(function() {
                            e.stopSearch = !1;
                        }, 1e3), n ? (this.latitude = this.pointList[0].latitude, this.longitude = this.pointList[0].longitude) : i ? (this.latitude = i.latitude, 
                        this.longitude = i.longitude) : (this.latitude = this.myLocation.latitude, this.longitude = this.myLocation.longitude), 
                        this.pointList.forEach(function(t, i) {
                            var n = {
                                id: Number(t.marketId),
                                latitude: t.latitude,
                                longitude: t.longitude,
                                iconPath: e.$baseImgSrc + "/static/images/ic_seat_red.png",
                                width: 24,
                                height: 24,
                                label: {
                                    content: t.name,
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
                            };
                            e.covers.push(n);
                        });
                    },
                    changeType: function(t, e) {
                        this.active = t, this.titleMsg = e, this.clearCity(), this.myLocation.latitude && this.myLocation.longitude ? (this.handleSetFlag(), 
                        this.keyword = "", this.showPop = !1, this.isShow = !1, this.querySearch()) : this.getMyLocation();
                    },
                    handleSetFlag: function() {
                        var t = this;
                        this.setTimer && clearTimeout(this.setTimer), this.clickInView = !0, this.setTimer = setTimeout(function() {
                            t.clickInView = !1;
                        }, 350);
                    },
                    clearMarkers: function() {
                        this.covers = [];
                    },
                    clearCity: function() {
                        var t = this;
                        this.cityList.forEach(function(e) {
                            var i, n;
                            null !== (i = t.myCity) && void 0 !== i && i.city && (null === (n = t.myCity) || void 0 === n ? void 0 : n.city) == e.label ? e.active = !0 : e.active = !1;
                        });
                    },
                    labeltap: function(t) {
                        var e = this;
                        this.clickInView || 999999 != t.markerId && this.$utils.showModal("提示", "即将跳转到外部链接，是否继续？", !0, function() {
                            e.handleNav(t);
                        });
                    },
                    markertap: function(t) {
                        var e = this;
                        this.clickInView || 999999 != t.markerId && this.$utils.showModal("提示", "即将跳转到外部链接，是否继续？", !0, function() {
                            e.handleNav(t);
                        });
                    },
                    handleNav: function(e) {
                        var i = e.mp.detail.markerId, n = "";
                        this.pointList.forEach(function(t) {
                            t.marketId == i && (n = t);
                        });
                        var o = n.latitude, a = n.longitude;
                        t.openLocation({
                            latitude: o,
                            longitude: a,
                            name: n.name,
                            address: n.address,
                            success: function() {}
                        });
                    },
                    pointReset: function(t, e) {
                        var i = 52.35987755982988, n = e - .0065, o = t - .006, a = Math.sqrt(n * n + o * o) - 2e-5 * Math.sin(o * i), s = Math.atan2(o, n) - 3e-6 * Math.cos(n * i), c = a * Math.cos(s);
                        return {
                            lat: a * Math.sin(s),
                            lon: c
                        };
                    },
                    handleFilterLi: function(t, e) {
                        var i = this.filterArr[t].filterList[e].active;
                        this.filterArr[t].filterList.forEach(function(t) {
                            t.active = !1;
                        }), this.$set(this.filterArr[t].filterList[e], "active", !i);
                    },
                    handleConfirm: function() {
                        if (this.handleSetFlag(), this.showFilterPop = !1, console.log(this.active, "kkkk"), 
                        2 != this.active) this.querySearch(); else {
                            var t = this.cityList.filter(function(t) {
                                return t.active;
                            });
                            if (0 == t.length) return void this.$utils.commonTipsModel("请选择州市！");
                            var e = t[0];
                            this.querySearch(e);
                        }
                    },
                    handleDetails: function(t) {
                        this.handleSetFlag(), this.$utils.navigateTo("/pages/find/doNowDetails/doNowDetails?policyId=" + t.policyId);
                    }
                }
            };
            e.default = r;
        }).call(this, i(2).default);
    },
    1010: function(t, e, i) {
        "use strict";
        i.r(e);
        var n = i(1011), o = i.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            i.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = o.a;
    },
    1011: function(t, e, i) {}
}, [ [ 1004, "common/runtime", "common/vendor" ] ] ]);