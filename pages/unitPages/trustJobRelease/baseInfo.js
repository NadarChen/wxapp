require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/trustJobRelease/baseInfo" ], {
    3587: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(3588), a = n(3590);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        n(3592);
        var i = n(33), s = Object(i.default)(a.default, c.render, c.staticRenderFns, !1, null, "25b44058", null, !1, c.components, void 0);
        s.options.__file = "pages/unitPages/trustJobRelease/baseInfo.vue", e.default = s.exports;
    },
    3588: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(3589);
        n.d(e, "render", function() {
            return c.render;
        }), n.d(e, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return c.recyclableRender;
        }), n.d(e, "components", function() {
            return c.components;
        });
    },
    3589: function(t, e, n) {
        "use strict";
        var c;
        n.r(e), n.d(e, "render", function() {
            return a;
        }), n.d(e, "staticRenderFns", function() {
            return i;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {
            return c;
        });
        try {
            c = {
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                miniWorkType: function() {
                    return n.e("components/mini-workType/mini-workType").then(n.bind(null, 3545));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                ytAddress: function() {
                    return n.e("components/yt-address/yt-address").then(n.bind(null, 3467));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(n.bind(null, 3481));
                },
                uCheckbox: function() {
                    return n.e("uview-ui/components/u-checkbox/u-checkbox").then(n.bind(null, 3269));
                },
                uCalendar: function() {
                    return n.e("uview-ui/components/u-calendar/u-calendar").then(n.bind(null, 3217));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var t = this, e = (t.$createElement, t._self._c, t.$utils.getCollection("YCB213"));
            t._isMounted || (t.e0 = function(e) {
                t.showObj.contactcode = !0;
            }, t.e1 = function(e) {
                t.showObj.ycb213 = !0;
            }, t.e2 = function(e) {
                t.calenderShow = !0;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e
                }
            });
        }, o = !1, i = [];
        a._withStripped = !0;
    },
    3590: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(3591), a = n.n(c);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(o);
        e.default = a.a;
    },
    3591: function(t, e, n) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                name: "baseInfo",
                mounted: function() {
                    this.company = t.getStorageSync("userInfo");
                    var e = this.$utils.getCollection("ACB211");
                    e.forEach(function(t) {
                        t.name = t.label, t.checked = !1;
                    }), this.acb211List = e, this.initMaxDate(), this.queryContact(), this.getLocation();
                },
                props: {
                    companyA: {
                        type: Object,
                        default: function() {
                            return {};
                        }
                    }
                },
                data: function() {
                    return {
                        company: {},
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#999999",
                            textAlign: "right"
                        },
                        showObj: {
                            post_type: !1,
                            ycb213: !1,
                            ycb211: !1,
                            acb21h: !1,
                            acb21l: !1,
                            aac011: !1,
                            acb997: !1,
                            acc217: !1,
                            acb215: !1,
                            contactcode: !1
                        },
                        acb213: "",
                        aca111: "",
                        aca112: "",
                        post_type: "",
                        post_type_dsc: "",
                        acb215: "",
                        acb217: "",
                        ycb213: "",
                        ycb213_dsc: "",
                        ycb211: "0",
                        ycb211_dsc: "上线",
                        acb211: [],
                        acb211List: [],
                        calenderShow: !1,
                        maxDate: "",
                        aae045: "",
                        acb218: "0",
                        acb21g: 0,
                        acb475: 0,
                        acb476: 0,
                        acb303: "",
                        contactList: [],
                        contactcode: "",
                        contactcode_dsc: "",
                        covers: [],
                        myLocation: {}
                    };
                },
                methods: {
                    initMaxDate: function() {
                        var t = new Date();
                        this.maxDate = "".concat(t.getFullYear() + 10, "-").concat(t.getMonth(), "-").concat(t.getDate());
                    },
                    getLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                e.myLocation.longitude = t.longitude, e.myLocation.latitude = t.latitude, e.fnSetCover(t.longitude, t.latitude, "");
                            },
                            fail: function() {
                                e.myLocation.longitude = "108.947001", e.myLocation.latitude = "34.259458";
                            }
                        });
                    },
                    regionchange: function(t) {
                        "end" == t.type && this.getCenterLanLat();
                    },
                    getCenterLanLat: function() {
                        var e = this;
                        e.mapContext = t.createMapContext("map", e), e.mapContext.getCenterLocation({
                            success: function(t) {
                                var n = {};
                                n.longitude = t.longitude, n.latitude = t.latitude, e.fnSetCover(t.longitude, t.latitude, e.acb303), 
                                e.acb475 = t.longitude, e.acb476 = t.latitude;
                            }
                        });
                    },
                    fnSetCover: function(t, e, n) {
                        var c = this;
                        c.covers[0] = {}, c.covers[0].longitude = t, c.covers[0].latitude = e, c.covers[0].id = 1, 
                        c.covers[0].width = 20, c.covers[0].height = 20, c.covers[0].iconPath = c.$baseImgSrc + "/static/images/ic_seat_red.png", 
                        c.covers[0].label = {}, c.covers[0].label = {
                            content: n,
                            color: "#333333",
                            fontSize: 12,
                            padding: 10,
                            borderRadius: 10,
                            anchorX: 20,
                            anchorY: -30,
                            bgColor: "#ffffff",
                            border: "1px solid whitesmoke",
                            display: "ALWAYS"
                        }, this.$forceUpdate();
                    },
                    changeAae045: function(t) {
                        var e = new Date(), n = e.getFullYear(), c = e.getMonth() + 1, a = e.getDate();
                        e = new Date(n + "-" + (c >= 10 ? c : "0" + c) + "-" + (a >= 10 ? a : "0" + a));
                        var o = new Date(t.result);
                        e.getTime() >= o.getTime() ? this.$utils.showToast("截止日期必须大于当前日期") : this.aae045 = t.result;
                    },
                    changeWorkType: function(t) {
                        this.aca111 = t.aca111, this.aca112 = t.aca112;
                    },
                    confirmPost_type: function(t) {
                        this.post_type = t[0].value, this.post_type_dsc = t[0].label;
                    },
                    confirmAddress: function(t) {
                        this.acb215 = t.areaid, this.acb217 = t.namepath, this.acb303 = t.namepath;
                    },
                    confirmYcb213: function(t) {
                        this.ycb213 = t[0].value, this.ycb213_dsc = t[0].label;
                    },
                    confirmYcb211: function(t) {
                        this.ycb211 = t[0].value, this.ycb211_dsc = t[0].label;
                    },
                    checkboxGroupChange: function(t) {
                        var e = this;
                        this.acb211 = [], this.acb211List.forEach(function(t) {
                            1 == t.checked && e.acb211.push(t.value);
                        });
                    },
                    validateNum: function(t) {
                        t && this.$check.onlyNum(t);
                    },
                    confirmContact: function(t) {
                        this.contactcode = t[0].value, this.contactcode_dsc = t[0].label;
                    },
                    queryContact: function() {
                        var t = this, e = {
                            method: "jy002_base107"
                        };
                        e.aab001 = this.company.aab001, e.pageSize = 100, e.pageNumber = 1, this.$appRequest.post({
                            data: e
                        }).then(function(e) {
                            if (e.serviceSuccess) {
                                var n = e.data.pageBean.list;
                                n.forEach(function(t) {
                                    t.label = t.acb224 + "：" + t.acb225, t.value = t.acb00p;
                                }), t.contactList = [], t.contactList = n;
                            } else t.$utils.showToast("请求异常");
                        });
                    },
                    checkData: function() {
                        if (this.acb213) if (this.aca112) if (this.contactcode) if (this.acb215) if (this.ycb211) if (!this.acb211 || this.acb211.length <= 0) this.$utils.showToast("请选择招聘类型"); else if (this.aae045) {
                            var t = new Date(), e = t.getFullYear(), n = t.getMonth() + 1, c = t.getDate();
                            t = new Date(e + "-" + (n >= 10 ? n : "0" + n) + "-" + (c >= 10 ? c : "0" + c));
                            var a = new Date(this.aae045);
                            if (t.getTime() >= a.getTime()) this.$utils.showToast("截止日期必须大于当前日期"); else if (this.acb21g) {
                                if (this.$check.onlyNum(this.acb21g)) if (this.acb303) if (this.acb475 && this.acb476) {
                                    var o = {};
                                    o.acb213 = this.acb213, o.aca111 = this.aca111, o.aca112 = this.aca112, o.post_type = this.post_type, 
                                    o.post_type_dsc = this.post_type_dsc, o.acb215 = this.acb215, o.acb217 = this.acb217, 
                                    o.ycb213 = this.ycb213, o.ycb213_dsc = this.ycb213_dsc, o.ycb211 = this.ycb211, 
                                    o.ycb211_dsc = this.ycb211_dsc, o.acb211 = this.acb211.toString(), o.acb218 = this.acb218, 
                                    o.acb21g = this.acb21g, o.acb303 = this.acb303, o.aae045 = this.aae045, o.contactcode = this.contactcode, 
                                    o.contactcode_dsc = this.contactcode_dsc, o.acb475 = this.acb475, o.acb476 = this.acb476, 
                                    this.$emit("saveBaseInfo", o);
                                } else this.$utils.showToast("请滑动地图选择地址"); else this.$utils.showToast("请填写详细地址");
                            } else this.$utils.showToast("请输入招聘总人数");
                        } else this.$utils.showToast("请选择截止日期"); else this.$utils.showToast("请选择招聘状态"); else this.$utils.showToast("请选择工作地点"); else this.$utils.showToast("请选择联系人"); else this.$utils.showToast("请选择岗位类别"); else this.$utils.showToast("请输入岗位名称");
                    }
                }
            };
            e.default = n;
        }).call(this, n(2).default);
    },
    3592: function(t, e, n) {
        "use strict";
        n.r(e);
        var c = n(3593), a = n.n(c);
        for (var o in c) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return c[t];
            });
        }(o);
        e.default = a.a;
    },
    3593: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "pages/unitPages/trustJobRelease/baseInfo-create-component", {
    "pages/unitPages/trustJobRelease/baseInfo-create-component": function(t, e, n) {
        n("2").createComponent(n(3587));
    }
}, [ [ "pages/unitPages/trustJobRelease/baseInfo-create-component" ] ] ]);