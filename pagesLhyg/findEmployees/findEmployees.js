(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/findEmployees/findEmployees" ], {
    2668: function(e, t, a) {
        "use strict";
        (function(e, t) {
            var n = a(4);
            a(26), n(a(25));
            var i = n(a(2669));
            e.__webpack_require_UNI_MP_PLUGIN__ = a, t(i.default);
        }).call(this, a(1).default, a(2).createPage);
    },
    2669: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2670), i = a(2672);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return i[e];
            });
        }(o);
        a(2674);
        var s = a(33), r = Object(s.default)(i.default, n.render, n.staticRenderFns, !1, null, "368ffb0a", null, !1, n.components, void 0);
        r.options.__file = "pagesLhyg/findEmployees/findEmployees.vue", t.default = r.exports;
    },
    2670: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2671);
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
    2671: function(e, t, a) {
        "use strict";
        var n;
        a.r(t), a.d(t, "render", function() {
            return i;
        }), a.d(t, "staticRenderFns", function() {
            return s;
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
                uImage: function() {
                    return a.e("uview-ui/components/u-image/u-image").then(a.bind(null, 3145));
                },
                uIcon: function() {
                    return a.e("uview-ui/components/u-icon/u-icon").then(a.bind(null, 3180));
                },
                screen: function() {
                    return a.e("components/screen/screen").then(a.bind(null, 3418));
                },
                ytNone: function() {
                    return a.e("components/yt-none/yt-none").then(a.bind(null, 3355));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.gdObj.aac003 ? e.gdObj.aac003.charAt(0) : null), a = e.gdObj.aac004 ? e.$utils.getLableByValue("AAC004", e.gdObj.aac004) : null, n = e.gdObj.aac011 ? e.$utils.getLableByValue("AAC011", e.gdObj.aac011) : null, i = e.__map(e.personList, function(t, a) {
                return {
                    $orig: e.__get_orig(t),
                    g3: !e.showNone && t.aac003 ? t.aac003.charAt(0) : null,
                    g4: !e.showNone && t.aac004 ? e.$utils.getLableByValue("AAC004", t.aac004) : null,
                    g5: !e.showNone && t.aac011 ? e.$utils.getLableByValue("AAC011", t.aac011) : null
                };
            });
            e._isMounted || (e.e0 = function(t) {
                e.showScreen = !1;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    g1: a,
                    g2: n,
                    l0: i
                }
            });
        }, o = !1, s = [];
        i._withStripped = !0;
    },
    2672: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2673), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = i.a;
    },
    2673: function(e, t, a) {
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
            function s(e) {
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
            var r = {
                data: function() {
                    return {
                        userInfo: {},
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
                        sex: "",
                        xl: "",
                        personList: [],
                        showNone: !0,
                        pageSize: 10,
                        pageNumber: 1,
                        pageTotal: 0,
                        tabList: [ {
                            name: "找雇员"
                        } ],
                        showScreen: !1,
                        screenCodeList: [ {
                            title: "性别",
                            aaa100: "AAC004"
                        }, {
                            title: "学历要求",
                            aaa100: "AAC011"
                        } ],
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "2",
                            acz01t: "5",
                            acz01s: "11"
                        }
                    };
                },
                watch: {
                    filterRange: {
                        deep: !0,
                        handler: function(e) {
                            var t = this;
                            e.lnla && this.filterOptionsAddress.forEach(function(a) {
                                a.value == e.lnla && (t.latitude = a.value_dsc[1], t.longitude = a.value_dsc[0]);
                            }), this.handleSearch();
                        }
                    }
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.getConditionCode();
                },
                onReady: function() {
                    this.$nextTick(function() {
                        this.$refs.indexNavbar.tabsChange(this.current);
                    });
                },
                methods: {
                    getConditionCode: function() {
                        for (var e = 0; e < this.screenCodeList.length; e++) this.screenCodeList[e].group = this.$utils.getCollection(this.screenCodeList[e].aaa100), 
                        "AAC004" == this.screenCodeList[e].aaa100 && (this.screenCodeList[e].group[2].label = "不限");
                    },
                    fnCollect: function(e, t) {
                        var a = this;
                        if (e.acb2k0) {
                            var n = {
                                method: "jy217_flex208"
                            };
                            n.acb2k0 = e.acb2k0, this.$appRequest.post({
                                data: n
                            }).then(function(e) {
                                -1 == e.code ? a.$utils.showToast(e.message) : (0 == a.current ? delete a.gdObj.acb2k0 : 1 == a.current && delete a.personList[t].acb2k0, 
                                a.$forceUpdate(), a.$utils.showToast("取消成功"));
                            });
                        } else this.cz29Param.acz01u = e.acc200, this.cz29Param.acz01w = e.acc200, this.cz29Param.acz01v = e.acc201, 
                        this.collection(e, t);
                    },
                    collection: function(e, t) {
                        var a = this, n = {
                            method: "jy217_flex207"
                        };
                        n.acc3c0 = e.acc3c0, n.acc04x = e.aac001, n.aab001 = this.userInfo.aab001, this.$appRequest.post({
                            data: s({}, n)
                        }).then(function(e) {
                            -1 == e.code ? a.$utils.showToast(e.message) : (a.$utils.showToast("收藏成功"), 0 == a.current ? a.gdObj.acb2k0 = e.result.acb2k0 : 1 == a.current && (a.personList[t].acb2k0 = e.result.acb2k0), 
                            a.$forceUpdate(), a.cz29Param.acz01q && a.$appStorage.addFootprint(a, a.cz29Param));
                        });
                    },
                    openScreen: function() {
                        this.showScreen = !0;
                    },
                    closeScreen: function(e) {
                        var t = this;
                        this.sex = "", this.xl = "", this.showScreen = !1, e.length > 0 && e.forEach(function(e, a) {
                            "AAC004" == e.aaa100 ? t.sex = e.value : "AAC011" == e.aaa100 && "0" != e.value && (t.xl = e.value);
                        }), this.initSearch();
                    },
                    initSearch: function() {
                        this.pageNumber = 1, this.pageTotal = 0, this.personList = [], this.handleSearchPerson();
                    },
                    fnToShowResumePage: function(e) {
                        if (this.$utils.checkLogin("20")) {
                            var t = "/pagesLhyg/workSheet/personnelDetails/index?aac001=" + e.aac001 + "&disabledYQ=true";
                            this.$utils.navigateTo(t);
                        }
                    },
                    tabsChange: function(e) {
                        this.gdObj = {}, this.current = e, this.detailShow = !1, 0 == this.current ? this.getMyLocation() : 1 == this.current && this.handleSearchPerson();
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
                            method: "jy218_flex160",
                            longitude: this.longitude,
                            latitude: this.latitude,
                            distance: t,
                            keyWords: this.searchWord,
                            aab001: this.userInfo.aab001
                        };
                        this.$appRequest.post({
                            data: s({}, a),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t && t.result) {
                                var a = t.result;
                                if (!a || 0 == a.length) return e.$utils.showModal("提示", "周围没有查询到人员信息！", !1, function(e) {}), 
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
                                height: 24,
                                content: "",
                                iconPath: t.$baseImgSrc + "/lhygStatic/images/findJob/ic_seat_blue.png",
                                bgColor: "#ffffff",
                                customCallout: {
                                    display: "ALWAYS",
                                    anchorX: 85,
                                    anchorY: 55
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
                        this.detailShow = !0, console.log("markers上描述的点击事件触发", this.detailShow), null != e.markerId ? (this.gdObj = this.covers[e.markerId].jobInfo, 
                        console.log("in", this.gdObj), this.gdObj.aae707 ? this.gdObj.imgUrl = this.$previewUrl + this.gdObj.aae707 : "1" == this.gdObj.aac004 ? this.gdObj.imgUrl = this.$baseImgSrc + "/static/images/head1.png" : this.gdObj.imgUrl = this.$baseImgSrc + "/static/images/head0.png") : this.gdObj = {};
                    },
                    scrollList: function() {
                        this.pageNumber > this.pageTotal ? this.$utils.showToast("没有更多信息了") : this.handleSearchPerson();
                    },
                    handleSearchPerson: function() {
                        var e = this, t = {
                            method: "jy218_flex161"
                        };
                        t.keyWords = this.filterName, t.aab001 = this.userInfo.aab001, t.aac011 = this.xl, 
                        t.aac004 = "9" == this.sex ? "" : this.sex, t.pageNumber = 2, t.pageSize = this.pageSize, 
                        this.$appRequest.post({
                            data: s(s({}, t), {}, {
                                paginationModel: "mostCount"
                            }),
                            loadStyle: !0
                        }).then(function(t) {
                            try {
                                if (-1 == t.code) return void e.$utils.commonTipsModel(t.message ? t.message : "查询出错，请联系管理员！");
                                e.pageTotal = t.pageBean.pages;
                                var a = t.pageBean.list;
                                1 == e.pageNumber && (e.personList = []), 0 == t.pageBean.total && (e.showNone = !0), 
                                a && a.length > 0 && (e.showNone = !1, a.forEach(function(t) {
                                    t.aae707 ? t.imgUrl = e.$previewUrl + t.aae707 : "1" == t.aac004 ? t.imgUrl = e.$baseImgSrc + "/static/images/head1.png" : t.imgUrl = e.$baseImgSrc + "/static/images/head0.png", 
                                    e.personList.push(t);
                                }), e.pageNumber++);
                            } catch (t) {
                                e.$utils.commonTipsModel("查询出错，请联系管理员！");
                            }
                        });
                    }
                }
            };
            t.default = r;
        }).call(this, a(2).default);
    },
    2674: function(e, t, a) {
        "use strict";
        a.r(t);
        var n = a(2675), i = a.n(n);
        for (var o in n) [ "default" ].indexOf(o) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(o);
        t.default = i.a;
    },
    2675: function(e, t, a) {}
}, [ [ 2668, "common/runtime", "common/vendor" ] ] ]);