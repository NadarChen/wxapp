require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/boothReservation/boothReservation" ], {
    2003: function(t, e, o) {
        "use strict";
        (function(t, e) {
            var n = o(4);
            o(26), n(o(25));
            var c = n(o(2004));
            t.__webpack_require_UNI_MP_PLUGIN__ = o, e(c.default);
        }).call(this, o(1).default, o(2).createPage);
    },
    2004: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(2005), c = o(2007);
        for (var a in c) [ "default" ].indexOf(a) < 0 && function(t) {
            o.d(e, t, function() {
                return c[t];
            });
        }(a);
        o(2009);
        var i = o(33), r = Object(i.default)(c.default, n.render, n.staticRenderFns, !1, null, "9410a952", null, !1, n.components, void 0);
        r.options.__file = "pages/unitPages/boothReservation/boothReservation.vue", e.default = r.exports;
    },
    2005: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(2006);
        o.d(e, "render", function() {
            return n.render;
        }), o.d(e, "staticRenderFns", function() {
            return n.staticRenderFns;
        }), o.d(e, "recyclableRender", function() {
            return n.recyclableRender;
        }), o.d(e, "components", function() {
            return n.components;
        });
    },
    2006: function(t, e, o) {
        "use strict";
        var n;
        o.r(e), o.d(e, "render", function() {
            return c;
        }), o.d(e, "staticRenderFns", function() {
            return i;
        }), o.d(e, "recyclableRender", function() {
            return a;
        }), o.d(e, "components", function() {
            return n;
        });
        try {
            n = {
                uImage: function() {
                    return o.e("uview-ui/components/u-image/u-image").then(o.bind(null, 3145));
                },
                uTag: function() {
                    return o.e("uview-ui/components/u-tag/u-tag").then(o.bind(null, 3474));
                },
                uIcon: function() {
                    return o.e("uview-ui/components/u-icon/u-icon").then(o.bind(null, 3180));
                },
                uInput: function() {
                    return Promise.all([ o.e("common/vendor"), o.e("uview-ui/components/u-input/u-input") ]).then(o.bind(null, 3210));
                },
                uPopup: function() {
                    return o.e("uview-ui/components/u-popup/u-popup").then(o.bind(null, 3173));
                },
                uCheckbox: function() {
                    return o.e("uview-ui/components/u-checkbox/u-checkbox").then(o.bind(null, 3269));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var c = function() {
            var t = this, e = (t.$createElement, t._self._c, 0 == t.jobfair.acb307 && !t.unApply || 1 == t.jobfair.acb307 && !t.unApply || !t.unApply ? null : t.currentSelect.length);
            t._isMounted || (t.e0 = function(e) {
                t.previewImg = !0;
            }, t.e1 = function(e) {
                if (e.target !== e.currentTarget) return null;
                t.previewImg = !1;
            }, t.e2 = function(e) {
                t.jobShow = !0;
            }, t.e3 = function(e) {
                t.applyShow = !1;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e
                }
            });
        }, a = !1, i = [];
        c._withStripped = !0;
    },
    2007: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(2008), c = o.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            o.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = c.a;
    },
    2008: function(t, e, o) {
        "use strict";
        (function(t) {
            var n = o(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var c = n(o(11));
            function a(t, e) {
                var o = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), o.push.apply(o, n);
                }
                return o;
            }
            function i(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var o = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? a(Object(o), !0).forEach(function(e) {
                        (0, c.default)(t, e, o[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : a(Object(o)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(o, e));
                    });
                }
                return t;
            }
            var r = {
                data: function() {
                    return {
                        orderInfo: "",
                        currentSelect: [],
                        mySelect: {},
                        selectPlace: [],
                        jobfair: {},
                        cb21List: [],
                        booths: [],
                        acb210s: [],
                        acb273s: [],
                        acb340: "",
                        baseImgSrc: this.$baseImgSrc,
                        boothsStatus: [],
                        boothsBox: {},
                        areaBorder: {},
                        entrance: [],
                        boothsBg: {},
                        areaStyle: {},
                        boothsArr: [],
                        convertT: 0,
                        convertL: 0,
                        num: 0,
                        selectedPerson: 0,
                        isApply: !1,
                        unApply: !0,
                        isDeclare: !0,
                        jobShow: !1,
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#666666",
                            textAlign: "right"
                        },
                        acb347: "1",
                        acb240: "",
                        acb345: "",
                        acb346: "",
                        seatImg: "",
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "2",
                            acz01s: "15",
                            acz01t: "3",
                            acz01x: "现场招聘会预约"
                        },
                        previewImg: "",
                        applyShow: !1,
                        contactPerson: "",
                        contactPhone: ""
                    };
                },
                onLoad: function(e) {
                    this.company = t.getStorageSync("userInfo"), e && (this.jobfair = JSON.parse(decodeURIComponent(e.fairInfo)), 
                    this.cz29Param.acz01q = t.getStorageSync("userInfo").aab001, this.cz29Param.acz01r = t.getStorageSync("userInfo").aab004, 
                    this.cz29Param.acz01u = this.jobfair.acb330, this.cz29Param.acz01w = this.jobfair.acb330, 
                    this.cz29Param.acz01v = this.jobfair.acb331, this.jobfair.acb210s && (this.acb210s = this.jobfair.acb210s.split(",")), 
                    this.queryPosition(), this.jobfair && this.getJobFairBooth(), "" != this.jobfair.acb210s && (this.isApply = !0), 
                    this.unApply = this.jobfair.unApply);
                },
                methods: {
                    showApplyDialog: function() {
                        this.cb21List.filter(function(t) {
                            return 1 == t.checked;
                        }).length <= 0 ? this.$utils.showToast("请至少选择一个在招岗位") : 1 != this.jobfair.acb307 || this.acb347 ? (this.company && (this.contactPerson = this.company.aae004 || "", 
                        this.contactPhone = this.company.aae005 || ""), this.applyShow = !0) : this.$utils.showToast("请填写预约展位数");
                    },
                    changeBooth: function(t, e) {
                        if (!t.selected) {
                            if (null != this.mySelect.key_option) return e == this.mySelect.key_option ? (this.booths[this.mySelect.key_option].checked = !this.booths[this.mySelect.key_option].checked, 
                            this.booths[this.mySelect.key_option].checked ? (this.mySelect = i({
                                key_option: e
                            }, t), void this.$forceUpdate()) : (this.mySelect = {}, void this.$forceUpdate())) : (this.booths[this.mySelect.key_option].checked = !1, 
                            this.mySelect = i({
                                key_option: e
                            }, t), this.booths[e].checked = !0, void this.$forceUpdate());
                            this.mySelect = i({
                                key_option: e
                            }, t), this.booths[e].checked = !0, this.$forceUpdate();
                        }
                    },
                    changeChecked: function(t) {
                        t.checked = !t.checked;
                    },
                    queryPosition: function() {
                        var t = this, e = {
                            method: "jy201_hrm113_1"
                        };
                        e.aab001 = this.company.aab001, e.query_flag = "zzzp", e.pageSize = 100, e.pageNumber = 1, 
                        this.$appRequest.post({
                            data: i({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            if (e.pageBean) {
                                var o = e.pageBean.list;
                                o && o.length > 0 && (o.forEach(function(e) {
                                    var o = {};
                                    o.name = e.acb213, o.acb210 = e.acb210, o.acb21g = e.acb21g, t.acb210s.includes(e.acb210) ? (o.checked = !0, 
                                    o.disabled = !1) : (o.checked = !1, o.disabled = !1), t.cb21List.push(o);
                                }), t.checkboxGroupChange());
                            } else t.$utils.showToast("请求异常");
                        });
                    },
                    getJobFairBooth: function() {
                        var t = this, e = {
                            method: "jy204_hrm104_1"
                        };
                        e.acb300 = this.jobfair.acb300, e.acb330 = this.jobfair.acb330, e.aab001 = this.company.aab001, 
                        this.$appRequest.post({
                            data: i({}, e),
                            loadStyle: !0
                        }).then(function(e) {
                            if (e.cb34VO) {
                                var o = e.cb34VO;
                                if (t.selectPlace = o.allSelect ? o.allSelect : [], t.currentSelect = o.currentSelect ? o.currentSelect : [], 
                                t.orderInfo = o.orderInfo || {}, o.orderInfo && o.orderInfo.acb345 && (t.orderInfo.acb345Arr = t.orderInfo.acb345.split(",")), 
                                o.booths.forEach(function(e, o) {
                                    e.checked = !1, e.selected = !1, t.selectPlace.forEach(function(o) {
                                        e.acb320 == o.acb320 && (e.selected = !0, o.aab001 == t.company.aab001 && (e.isSelectMe = !0));
                                    });
                                }), t.booths = o.booths, o.area && o.area.acb477) {
                                    var n = JSON.parse(o.area.acb477);
                                    n.ycb305url && n.ycb305url.file_url && (t.seatImg = t.$previewUrl + n.ycb305url.file_url);
                                }
                                Object.assign(t.jobfair, o.cb33Info);
                            } else t.$utils.showToast("请求异常");
                        });
                    },
                    checkboxGroupChange: function(t) {
                        var e = this;
                        this.cb21List.length > 0 && (this.acb210s = [], this.acb273s = [], this.num = 0, 
                        this.selectedPerson = 0, this.cb21List.forEach(function(t) {
                            1 == t.checked && (e.num += 1, e.selectedPerson += Number(t.acb21g), e.acb210s.push(t.acb210), 
                            e.acb273s.push(t.name));
                        }));
                    },
                    applyFair: function() {
                        var t = this.cb21List.filter(function(t) {
                            return 1 == t.checked;
                        });
                        this.contactPerson.trim() ? this.contactPhone.trim() ? /^1[3456789]\d{9}$/.test(this.contactPhone) ? this.fnOnSiteBoothResrvation(t) : this.$utils.showToast("请输入正确的联系电话") : this.$utils.showToast("请填写联系电话") : this.$utils.showToast("请填写联系人");
                    },
                    fnOnSiteBoothResrvation: function(t) {
                        var e = this, o = 0, n = (t.length, []), c = [];
                        t.forEach(function(t) {
                            o += t.acb21g, n.push(t.acb210), c.push(t.name);
                        });
                        var a = {};
                        this.jobfair.acb307, a = {
                            method: "jy204_hrm106",
                            aab001: this.company.aab001,
                            aab004: this.company.aab004,
                            acb330: this.jobfair.acb330,
                            acb346: n.join(","),
                            acb345: c.join(","),
                            acb347: this.acb347,
                            acb240: o,
                            aae004: this.contactPerson,
                            aae005: this.contactPhone
                        }, this.$appRequest.post({
                            data: i({}, a),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? e.$utils.showToast(t.message) : (e.applyShow = !1, e.unApply = !0, 
                            e.$utils.commonTipsModel("已预约现场招聘会展位，请耐心等待审核"), e.getJobFairBooth(), e.$appStorage.addFootprint(e, e.cz29Param));
                        });
                    },
                    choiceBooth: function(t, e) {
                        var o = this, n = this.booths.every(function(t) {
                            return 1 != t.type;
                        });
                        this.booths.map(function(e) {
                            if (e.acb32b == t.acb32b) switch (t.type) {
                              case 0:
                                n ? (e.type = 1, o.boothsArr.push(e)) : o.$utils.showToast("目前只能选择一个展位！");
                                break;

                              case 1:
                                e.type = 0, o.boothsArr.splice(o.boothsArr.findIndex(function(t) {
                                    return t.acb32b === e.acb32b;
                                }), 1);
                                break;

                              default:
                                o.$utils.showToast("该展位已被选，请选择其他展位！");
                            }
                        }), this.$forceUpdate();
                    },
                    delBooths: function(t) {
                        this.boothsArr.splice(this.boothsArr.findIndex(function(e) {
                            return e.acb32b === t.acb32b;
                        }), 1), this.booths.map(function(e) {
                            e.acb32b == t.acb32b && (e.type = 0);
                        }), this.$forceUpdate();
                    },
                    checkJob: function() {
                        this.checkboxGroupChange(), this.jobShow = !1;
                    },
                    validateNum: function(t) {
                        t && (this.$check.onlyNum(t) ? parseInt(t) > 3 && (this.acb347 = "", this.$utils.showToast("最多只能申请三个展位号")) : this.acb347 = "");
                    }
                }
            };
            e.default = r;
        }).call(this, o(2).default);
    },
    2009: function(t, e, o) {
        "use strict";
        o.r(e);
        var n = o(2010), c = o.n(n);
        for (var a in n) [ "default" ].indexOf(a) < 0 && function(t) {
            o.d(e, t, function() {
                return n[t];
            });
        }(a);
        e.default = c.a;
    },
    2010: function(t, e, o) {}
}, [ [ 2003, "common/runtime", "common/vendor" ] ] ]);