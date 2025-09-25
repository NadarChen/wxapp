(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/pagesZg/mapWork/mapWork" ], {
    2468: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2469));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2469: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2470), i = n(2472);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        n(2474);
        var o = n(33), s = Object(o.default)(i.default, a.render, a.staticRenderFns, !1, null, "26052864", null, !1, a.components, void 0);
        s.options.__file = "pagesLhyg/pagesZg/mapWork/mapWork.vue", e.default = s.exports;
    },
    2470: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2471);
        n.d(e, "render", function() {
            return a.render;
        }), n.d(e, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(e, "components", function() {
            return a.components;
        });
    },
    2471: function(t, e, n) {
        "use strict";
        var a;
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return o;
        }), n.d(e, "recyclableRender", function() {
            return r;
        }), n.d(e, "components", function() {
            return a;
        });
        try {
            a = {
                navBarMap: function() {
                    return n.e("components/navBar-map/navBar-map").then(n.bind(null, 3690));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                uRate: function() {
                    return n.e("uview-ui/components/u-rate/u-rate").then(n.bind(null, 3276));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                ytIndustry: function() {
                    return n.e("components/yt-industry/yt-industry").then(n.bind(null, 3737));
                },
                tabBarIndex: function() {
                    return n.e("components/tabBar-index/tabBar-index").then(n.bind(null, 3152));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this;
            t.$createElement;
            t._self._c, t._isMounted || (t.e0 = function(e) {
                e.stopPropagation(), t.$refs.industry.showIndustry = !0;
            }, t.e1 = function(e) {
                t.$refs.industry.showIndustry = !0;
            });
        }, r = !1, o = [];
        i._withStripped = !0;
    },
    2472: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2473), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(r);
        e.default = i.a;
    },
    2473: function(t, e, n) {
        "use strict";
        (function(t) {
            var a = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = a(n(121)), r = a(n(11)), o = a(n(123));
            function s(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, a);
                }
                return n;
            }
            function c(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? s(Object(n), !0).forEach(function(e) {
                        (0, r.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var u = {
                data: function() {
                    return {
                        baseInfo: {},
                        current: 0,
                        baseImgUrl: this.$baseImgSrc + "/static/images",
                        seatWhite: this.$baseImgSrc + "/lhygStatic/images/findJob/ic_seat_white.png",
                        malePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait4.png",
                        femalePic: this.$baseImgSrc + "/lhygStatic/images/index/icon_portrait3.png",
                        qqMap: "",
                        searchWord: "",
                        perVal: "",
                        acc3c3Search: {
                            aca111: "",
                            aca112: ""
                        },
                        area: {
                            value: "",
                            code: ""
                        },
                        latitude: 31.194324,
                        longitude: 107.510339,
                        locallat: 0,
                        locallng: 0,
                        mapScale: 10,
                        zoom: 0,
                        maFlooor: 1,
                        covers: [],
                        personList: {},
                        detailShow: !1,
                        showPerson: !0,
                        ygList: [],
                        pageSize: 10,
                        pageNumber: 1,
                        pageTotal: 0,
                        ygFilterCurrent: 1,
                        servicenum: "",
                        distance: "",
                        indexValue: {
                            aca111: "",
                            aca112: ""
                        }
                    };
                },
                components: {},
                computed: {},
                watch: {
                    zoom: function(t, e) {}
                },
                onLoad: function(e) {
                    this.baseInfo = t.getStorageSync("userInfo"), e.aca111 && (this.indexValue.aca111 = e.aca111, 
                    this.indexValue.aca112 = e.aca112, this.current = 1);
                },
                onReady: function() {
                    this.$nextTick(function() {
                        this.$refs.indexNavbar.current = this.current, this.tabsChange(this.current);
                    });
                },
                mounted: function() {
                    this.qqMap = new this.$QQMapWX({
                        key: this.$QQMapKey
                    }), this.initLocation();
                },
                methods: {
                    tabsChange: function(t) {
                        this.current = t, 0 == this.current && this.industryChange(this.acc3c3Search), 1 == this.current && (this.detailShow = !1, 
                        "" != this.indexValue.aca111 && (this.acc3c3Search.aca111 = this.indexValue.aca111, 
                        this.acc3c3Search.aca112 = this.indexValue.aca112), this.handleSearch());
                    },
                    industryChange: function(t) {
                        this.indexValue.aca111 = "", this.acc3c3Search = t, this.acc3c3Search.aca111 ? 0 == this.current ? this.queryAllPersons() : this.handleSearch() : 0 == this.current ? this.handleBack() : (this.acc3c3Search = {
                            aca111: "",
                            aca112: ""
                        }, this.handleSearch());
                    },
                    handleBack: function() {
                        this.detailShow = !1, this.acc3c3Search = {
                            aca111: "",
                            aca112: ""
                        }, this.mapScale = 10, this.maFlooor = 1, this.covers = [], this.initLocation();
                    },
                    regionchange: function(t) {},
                    minusAndplus: function(t) {
                        switch (t) {
                          case 1:
                            this.mapScale++;
                            break;

                          case 2:
                            this.mapScale--;
                        }
                    },
                    labeltap: function(t) {},
                    markertap: function(t) {},
                    callouttap: function(t) {
                        var e = t.mp.detail.markerId;
                        if (1 == this.maFlooor) {
                            var n = this.covers.find(function(t, n) {
                                return t.id == e;
                            });
                            return this.locallat = n.latitude, this.locallng = n.longitude, this.area.code = n.cityInfo.aab301, 
                            void this.queryAllPersons();
                        }
                        if (2 == this.maFlooor) {
                            var a = this.covers.find(function(t, n) {
                                return t.id == e;
                            });
                            this.detailShow = !0, this.handleSearchDetails(a.pInfo.aac001);
                        }
                    },
                    initLocation: function() {
                        var e = this;
                        this.locallat = 0, this.locallng = 0, this.latitude = 0, this.longitude = 0, t.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                e.locallat = t.latitude, e.locallng = t.longitude, e.latitude = t.latitude, e.longitude = t.longitude, 
                                e.queryInit();
                            },
                            fail: function(e) {
                                "getLocation:fail auth deny" == e.errMsg && t.showToast({
                                    title: "未获取到位置权限！",
                                    icon: "none"
                                });
                            }
                        });
                    },
                    queryInit: function() {
                        var t = this;
                        this.qqMap.reverseGeocoder({
                            location: {
                                latitude: this.locallat,
                                longitude: this.locallng
                            },
                            success: function(e) {
                                "云南省" == e.result.address_component.province ? t.queryAllCity("53") : t.$utils.commonTipsModel("您当前不在可查询范围内，请前往列表招工");
                            }
                        });
                    },
                    queryAllCity: function(t) {
                        var e = this, n = {
                            method: "jy218_flex214",
                            aab301: t
                        };
                        this.$appRequest.post({
                            data: n,
                            loadStyle: !0
                        }).then(function(t) {
                            if (1 == t.serviceSuccess) {
                                var n = t.data.personCount;
                                if (!n || 0 == n.length) return e.$utils.showToast("没有查询到相关信息!"), void (e.covers = []);
                                e.getlatlng(n);
                            } else e.$utils.showToast(t.errors[0].msg);
                        });
                    },
                    getlatlng: function(t) {
                        this.covers = [];
                        var e = this;
                        t.forEach(function(t, n) {
                            e.qqMap.geocoder({
                                address: t.acc3c2,
                                complete: function(a) {
                                    if (a.result) {
                                        var i = a.result.location;
                                        0 == n && (e.latitude = i.lat, e.longitude = i.lng), e.covers.push({
                                            latitude: i.lat,
                                            longitude: i.lng,
                                            id: n,
                                            width: 0,
                                            height: 0,
                                            content: "",
                                            customCallout: {
                                                display: "ALWAYS",
                                                anchorX: 0,
                                                anchorY: 50
                                            },
                                            cityInfo: t
                                        });
                                    }
                                }
                            });
                        });
                    },
                    handleGetLatAndLng: function(t) {
                        var e = this;
                        return new Promise(function(n, a) {
                            e.qqMap.geocoder({
                                address: t,
                                complete: function(t) {
                                    0 != t.status ? n() : n(t.result.location);
                                }
                            });
                        });
                    },
                    queryAllPersons: function() {
                        var t = this;
                        this.mapScale = 12, this.maFlooor = 2, this.covers = [], this.detailShow = !1;
                        var e = {
                            method: "jy218_flex215",
                            aab301: this.area.code,
                            acc3c3: this.acc3c3Search.aca111,
                            aac003: this.searchWord
                        };
                        this.$appRequest.post({
                            data: e,
                            loadStyle: !0
                        }).then(function(e) {
                            if (1 == e.serviceSuccess) {
                                var n = e.data.persons;
                                if (!n || 0 == n.length) return void t.$utils.showModal("提示", "没有查询到相关人员！", !1, function(t) {});
                                setTimeout(function() {
                                    n.forEach(function() {
                                        var e = (0, o.default)(i.default.mark(function e(n, a) {
                                            var r;
                                            return i.default.wrap(function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                  case 0:
                                                    if (r = {}, n.latitude && n.longitude) {
                                                        e.next = 7;
                                                        break;
                                                    }
                                                    if (n.acc3c2) {
                                                        e.next = 4;
                                                        break;
                                                    }
                                                    return e.abrupt("return");

                                                  case 4:
                                                    return e.next = 6, t.handleGetLatAndLng(n.acc3c2);

                                                  case 6:
                                                    r = e.sent;

                                                  case 7:
                                                    t.covers.push({
                                                        latitude: n.latitude || r.lat,
                                                        longitude: n.longitude || r.lng,
                                                        id: a,
                                                        width: 24,
                                                        height: 24,
                                                        content: "",
                                                        iconPath: t.$baseImgSrc + "/lhygStatic/images/findJob/ic_seat_blue-per.png",
                                                        bgColor: "#ffffff",
                                                        customCallout: {
                                                            display: "ALWAYS",
                                                            anchorX: 85,
                                                            anchorY: 55
                                                        },
                                                        pInfo: n
                                                    });

                                                  case 8:
                                                  case "end":
                                                    return e.stop();
                                                }
                                            }, e);
                                        }));
                                        return function(t, n) {
                                            return e.apply(this, arguments);
                                        };
                                    }());
                                }, 1e3);
                            } else t.$utils.showToast(e.errors[0].msg);
                        });
                    },
                    handleSearchDetails: function(t) {
                        var e = this, n = {
                            method: "jy218_flex213",
                            aac001: t,
                            acb2f4: t
                        };
                        this.$appRequest.post({
                            data: c(c({}, n), {}, {
                                isJq: !0
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            1 == t.serviceSuccess ? (e.personList = t.data.personInfo, e.personList.star = Number(e.personList.acb2f6) / 20) : e.$utils.showToast(t.errors[0].msg);
                        });
                    },
                    handleYgFilter: function(t) {
                        this.ygFilterCurrent = t, this.servicenum = "", this.distance = "", 2 == this.ygFilterCurrent && (this.servicenum = 1), 
                        3 == this.ygFilterCurrent && (this.distance = 1), this.handleSearch();
                    },
                    handleSearch: function() {
                        var t = this, e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], n = this.pageTotal;
                        if (n <= (this.pageNumber - 1) * this.pageSize && e) this.$utils.showToast("无更多数据！"); else {
                            e || (this.pageSize = 15, this.pageNumber = 1, this.pageTotal = 0, this.ygList = []);
                            var a = {
                                method: "jy218_flex212",
                                pageSize: this.pageSize,
                                pageNumber: this.pageNumber,
                                serviceMax: this.servicenum,
                                distance: this.distance,
                                longitude: this.locallng,
                                latitude: this.locallat,
                                acc3c3: this.acc3c3Search.aca111,
                                aac003: this.perVal
                            };
                            this.$appRequest.post({
                                data: a,
                                loadStyle: !0
                            }).then(function(e) {
                                if (1 == e.serviceSuccess) {
                                    if (0 == e.data.pageBean.list.length) return t.$utils.showToast("没有更多数据"), void (t.showPerson = !0);
                                    var n = e.data.pageBean.list;
                                    n = n.map(function(e) {
                                        var n = e.acb2f6 ? (e.acb2f6 / 20).toFixed(1) : 0, a = t.setPerInfo(e.aac002);
                                        return c(c({}, e), {}, {
                                            star: n,
                                            age: a
                                        });
                                    }), t.ygList = t.ygList.concat(n), t.pageTotal = e.data.pageBean.total, t.pageNumber++, 
                                    t.ygList.length ? t.showPerson = !1 : t.showPerson = !0;
                                } else t.$utils.showToast(e.errors[0].msg);
                            });
                        }
                    },
                    setPerInfo: function(t) {
                        return this.$check.getIdCardMsg(t).age;
                    },
                    handleDetail: function(e) {
                        t.navigateTo({
                            url: "/pagesLhyg/workSheet/personnelDetails/index?aac001=" + e.aac001
                        }), this.detailShow = !1;
                    },
                    callHei: function(e) {
                        e ? t.makePhoneCall({
                            phoneNumber: e
                        }) : this.$utils.showToast("电话号为空");
                    }
                }
            };
            e.default = u;
        }).call(this, n(2).default);
    },
    2474: function(t, e, n) {
        "use strict";
        n.r(e);
        var a = n(2475), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(r);
        e.default = i.a;
    },
    2475: function(t, e, n) {}
}, [ [ 2468, "common/runtime", "common/vendor" ] ] ]);