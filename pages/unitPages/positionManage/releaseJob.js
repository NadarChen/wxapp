require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/positionManage/releaseJob" ], {
    1924: function(t, a, e) {
        "use strict";
        (function(t, a) {
            var c = e(4);
            e(26), c(e(25));
            var i = c(e(1925));
            t.__webpack_require_UNI_MP_PLUGIN__ = e, a(i.default);
        }).call(this, e(1).default, e(2).createPage);
    },
    1925: function(t, a, e) {
        "use strict";
        e.r(a);
        var c = e(1926), i = e(1928);
        for (var n in i) [ "default" ].indexOf(n) < 0 && function(t) {
            e.d(a, t, function() {
                return i[t];
            });
        }(n);
        e(1930);
        var o = e(33), s = Object(o.default)(i.default, c.render, c.staticRenderFns, !1, null, null, null, !1, c.components, void 0);
        s.options.__file = "pages/unitPages/positionManage/releaseJob.vue", a.default = s.exports;
    },
    1926: function(t, a, e) {
        "use strict";
        e.r(a);
        var c = e(1927);
        e.d(a, "render", function() {
            return c.render;
        }), e.d(a, "staticRenderFns", function() {
            return c.staticRenderFns;
        }), e.d(a, "recyclableRender", function() {
            return c.recyclableRender;
        }), e.d(a, "components", function() {
            return c.components;
        });
    },
    1927: function(t, a, e) {
        "use strict";
        var c;
        e.r(a), e.d(a, "render", function() {
            return i;
        }), e.d(a, "staticRenderFns", function() {
            return o;
        }), e.d(a, "recyclableRender", function() {
            return n;
        }), e.d(a, "components", function() {
            return c;
        });
        try {
            c = {
                uSteps: function() {
                    return e.e("uview-ui/components/u-steps/u-steps").then(e.bind(null, 3524));
                },
                uInput: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-input/u-input") ]).then(e.bind(null, 3210));
                },
                uIcon: function() {
                    return e.e("uview-ui/components/u-icon/u-icon").then(e.bind(null, 3180));
                },
                uSelect: function() {
                    return e.e("uview-ui/components/u-select/u-select").then(e.bind(null, 3234));
                },
                ytAddress: function() {
                    return e.e("components/yt-address/yt-address").then(e.bind(null, 3467));
                },
                yhAddress: function() {
                    return e.e("components/yh-address/yh-address").then(e.bind(null, 3580));
                },
                uCalendar: function() {
                    return e.e("uview-ui/components/u-calendar/u-calendar").then(e.bind(null, 3217));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ e.e("common/vendor"), e.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(e.bind(null, 3481));
                },
                uCheckbox: function() {
                    return e.e("uview-ui/components/u-checkbox/u-checkbox").then(e.bind(null, 3269));
                },
                uButton: function() {
                    return e.e("uview-ui/components/u-button/u-button").then(e.bind(null, 3283));
                },
                uModal: function() {
                    return e.e("uview-ui/components/u-modal/u-modal").then(e.bind(null, 3159));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var t = this, a = (t.$createElement, t._self._c, t.$utils.getCollection("ACB469")), e = t.$utils.getCollection("AAC011"), c = t.$utils.getCollection("ACC217"), i = t.stepList.length, n = t.stepList.length;
            t._isMounted || (t.e0 = function(a) {
                t.showObj.acb224 = !0;
            }, t.e1 = function(a) {
                t.calenderShow = !0;
            }, t.e2 = function(a) {
                t.showObj.acb469 = !0;
            }, t.e3 = function(a) {
                t.showObj.aac011 = !0;
            }, t.e4 = function(a) {
                t.showObj.acc217 = !0;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: a,
                    g1: e,
                    g2: c,
                    g3: i,
                    g4: n
                }
            });
        }, n = !1, o = [];
        i._withStripped = !0;
    },
    1928: function(t, a, e) {
        "use strict";
        e.r(a);
        var c = e(1929), i = e.n(c);
        for (var n in c) [ "default" ].indexOf(n) < 0 && function(t) {
            e.d(a, t, function() {
                return c[t];
            });
        }(n);
        a.default = i.a;
    },
    1929: function(t, a, e) {
        "use strict";
        (function(t) {
            var c = e(4);
            Object.defineProperty(a, "__esModule", {
                value: !0
            }), a.default = void 0;
            var i = c(e(121)), n = c(e(11)), o = c(e(123));
            function s(t, a) {
                var e = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                if (!e) {
                    if (Array.isArray(t) || (e = function(t, a) {
                        if (t) {
                            if ("string" == typeof t) return r(t, a);
                            var e = Object.prototype.toString.call(t).slice(8, -1);
                            return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? r(t, a) : void 0;
                        }
                    }(t)) || a && t && "number" == typeof t.length) {
                        e && (t = e);
                        var c = 0, i = function() {};
                        return {
                            s: i,
                            n: function() {
                                return c >= t.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: t[c++]
                                };
                            },
                            e: function(t) {
                                throw t;
                            },
                            f: i
                        };
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                var n, o = !0, s = !1;
                return {
                    s: function() {
                        e = e.call(t);
                    },
                    n: function() {
                        var t = e.next();
                        return o = t.done, t;
                    },
                    e: function(t) {
                        s = !0, n = t;
                    },
                    f: function() {
                        try {
                            o || null == e.return || e.return();
                        } finally {
                            if (s) throw n;
                        }
                    }
                };
            }
            function r(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, c = new Array(a); e < a; e++) c[e] = t[e];
                return c;
            }
            function u(t, a) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var c = Object.getOwnPropertySymbols(t);
                    a && (c = c.filter(function(a) {
                        return Object.getOwnPropertyDescriptor(t, a).enumerable;
                    })), e.push.apply(e, c);
                }
                return e;
            }
            function b(t) {
                for (var a = 1; a < arguments.length; a++) {
                    var e = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? u(Object(e), !0).forEach(function(a) {
                        (0, n.default)(t, a, e[a]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : u(Object(e)).forEach(function(a) {
                        Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a));
                    });
                }
                return t;
            }
            var h = {
                onLoad: function(a) {
                    var e = this;
                    return (0, o.default)(i.default.mark(function c() {
                        var n, o, s;
                        return i.default.wrap(function(c) {
                            for (;;) switch (c.prev = c.next) {
                              case 0:
                                return e.company = t.getStorageSync("userInfo"), e.cz29Param.acz01q = t.getStorageSync("userInfo").aab001, 
                                e.cz29Param.acz01r = t.getStorageSync("userInfo").aab004, e.queryContact(), c.next = 6, 
                                e.initList();

                              case 6:
                                e.initMaxDate(), e.acb215 = t.getStorageSync("userInfo").aab508, e.acb217 = t.getStorageSync("userInfo").aab601, 
                                e.acb01g = t.getStorageSync("userInfo").aab508, e.acb303 = t.getStorageSync("userInfo").aab601.split("/").join(""), 
                                n = t.getStorageSync("userInfo").aab601, o = t.getStorageSync("userInfo").aab508, 
                                e.acb212Desc = e.extractDistrictFromAddress(n), e.acb212 = e.extractDistrictCode(o), 
                                a.item && (e.companyA = JSON.parse(decodeURIComponent(a.item)), e.acb466 = 1), a.jobInfo ? (s = JSON.parse(decodeURIComponent(a.jobInfo))).acb210 && e.queryCb21Info(s.acb210) : e.getLocation(), 
                                e.queryMinSalary();

                              case 18:
                              case "end":
                                return c.stop();
                            }
                        }, c);
                    }))();
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        company: {},
                        companyA: {},
                        acb466: "",
                        stepCurrent: 0,
                        stepList: [ {
                            name: "职位基本信息"
                        }, {
                            name: "职位要求"
                        }, {
                            name: "职位薪酬福利"
                        } ],
                        acb211List: [],
                        acb214List: [],
                        customStyle: {
                            fontSize: "28rpx",
                            color: "#666666",
                            textAlign: "right"
                        },
                        customCenterStyle: {
                            fontSize: "28rpx",
                            color: "#666666",
                            textAlign: "center"
                        },
                        feedbackTextarea: {
                            fontSize: "28rpx",
                            borderRadius: "2rpx",
                            padding: "24rpx 4rpx"
                        },
                        showObj: {
                            post_type: !1,
                            acb469: !1,
                            ycb21j: !1,
                            acb21h: !1,
                            acb21j: !1,
                            aac011: !1,
                            acb997: !1,
                            acc217: !1,
                            acb215: !1,
                            acb224: !1
                        },
                        acb210: "",
                        acb213: "",
                        aca111: "",
                        aca112: "",
                        post_type: "",
                        post_type_dsc: "",
                        acb469: "",
                        acb469_dsc: "",
                        ycb211: "0",
                        ycb211_dsc: "上线",
                        acb215: "",
                        acb217: "",
                        acb01g: "",
                        acb212: "",
                        acb212Desc: "",
                        acb212_2: "",
                        acb2122Desc: "",
                        acb212_3: "",
                        acb2123Desc: "",
                        limitProvice: "云南省",
                        limitFloor: 3,
                        acb211: [],
                        acb21g: "",
                        acb251: "",
                        acb252: "",
                        aae045: "",
                        acb303: "",
                        acb218: "0",
                        acb214: [],
                        acb21j: "",
                        acb21h: "",
                        acb253: "",
                        acb254: "",
                        aac011: "",
                        aac011_dsc: "",
                        acc217: "",
                        acc217_dsc: "",
                        acb997: "",
                        acb997_dsc: "",
                        acb216: "",
                        maxDate: "",
                        minDate: "",
                        calenderShow: !1,
                        saveDisabled: !1,
                        contactList: [],
                        acb224: "",
                        acb225: "",
                        acb475: 0,
                        acb476: 0,
                        covers: [],
                        myLocation: {
                            longitude: "",
                            latitude: ""
                        },
                        showModal: !1,
                        tipContent: "请确认贵单位发布的岗位信息是否符实，如有不符将自愿承担法律责任，点击“是”则确认发布，“否”则取消。",
                        editorCtx: {},
                        cz29Param: {
                            method: "jy202_hrm109",
                            acz01p: "2",
                            acz01s: "14",
                            acz01t: "0"
                        },
                        minSalary: 0,
                        minSalaryLoaded: !1,
                        maxAllowedDays: 15
                    };
                },
                methods: {
                    extractDistrictCode: function(t) {
                        if (!t || "string" != typeof t) return "";
                        if (t.length < 6) return t;
                        var a = t.substring(0, 6);
                        return a + "000000".substring(0, 12 - a.length);
                    },
                    extractDistrictFromAddress: function(t) {
                        if (!t) return "";
                        var a = t.split("/");
                        return a.length >= 3 ? a.slice(0, 3).join("/") : t;
                    },
                    queryMinSalary: function() {
                        var t = this;
                        this.$appRequest.post({
                            data: {
                                method: "jy204_hrm161"
                            }
                        }).then(function(a) {
                            try {
                                if ("-1" == (null == a ? void 0 : a.code)) return void t.$utils.commonTipsModel(a.message || "查询最低工资标准失败");
                                a && a.lowMoney ? (t.minSalary = parseInt(a.lowMoney), t.minSalaryLoaded = !0) : (t.minSalary = 1770, 
                                t.minSalaryLoaded = !0), a && a.day ? t.maxAllowedDays = parseInt(a.day) : t.maxAllowedDays = 15;
                            } catch (a) {
                                console.error("查询最低工资异常:", a), t.minSalary = 1770, t.maxAllowedDays = 15, t.minSalaryLoaded = !0, 
                                t.updateMaxDate();
                            }
                        }).catch(function(a) {
                            console.error("请求失败:", a), t.minSalary = 1770, t.maxAllowedDays = 15, t.minSalaryLoaded = !0, 
                            t.updateMaxDate();
                        });
                    },
                    updateMaxDate: function() {
                        var t = new Date(), a = new Date(t);
                        a.setDate(t.getDate() + this.maxAllowedDays), this.maxDate = "".concat(a.getFullYear(), "-").concat(String(a.getMonth() + 1).padStart(2, "0"), "-").concat(String(a.getDate()).padStart(2, "0"));
                    },
                    acb216Ready: function() {
                        var a = this;
                        t.createSelectorQuery().select("#editor").context(function(t) {
                            if (t && t.context) {
                                var e = t.context;
                                a.editorCtx = e, setTimeout(function() {
                                    var t = a.acb216 && "" !== a.acb216.trim() ? a.acb216 : "<p>请输入岗位详细描述</p>";
                                    e.setContents({
                                        html: t
                                    });
                                }, 1e3);
                            }
                        }).exec();
                    },
                    acb216Change: function(t) {
                        this.acb216 = t.detail.html;
                    },
                    toSearch: function() {
                        t.navigateTo({
                            url: "./search"
                        });
                    },
                    getLocation: function() {
                        var a = this;
                        t.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                a.fnSetCover(t.longitude, t.latitude, "");
                            },
                            fail: function() {
                                a.myLocation.longitude = "102.7437", a.myLocation.latitude = "25.01503";
                            }
                        });
                    },
                    getNewLocation: function(t) {
                        var a = this;
                        new this.$QQMapWX({
                            key: this.$QQMapKey
                        }).geocoder({
                            address: t,
                            complete: function(t) {
                                var e = t.result.location;
                                a.fnSetCover(e.lng, e.lat, a.acb303);
                            },
                            fail: function(t) {}
                        });
                    },
                    handleMapTap: function(t) {
                        var a = t.detail.latitude, e = t.detail.longitude;
                        this.acb475 = e, this.acb476 = a, this.covers = [], this.reverseGeocoder(a, e);
                    },
                    reverseGeocoder: function(a, e) {
                        var c = this;
                        t.showLoading({
                            title: "获取地址中..."
                        }), new this.$QQMapWX({
                            key: this.$QQMapKey
                        }).reverseGeocoder({
                            location: {
                                latitude: a,
                                longitude: e
                            },
                            success: function(i) {
                                t.hideLoading();
                                var n = i.result.address;
                                c.acb303 = n, c.fnSetCover(e, a, n);
                            },
                            fail: function(i) {
                                t.hideLoading(), t.showToast({
                                    title: "获取地址失败",
                                    icon: "none"
                                }), console.error("逆地址解析失败:", i), c.fnSetCover(e, a, "未知地址");
                            }
                        });
                    },
                    regionchange: function(a) {
                        var e = this;
                        "end" === a.type && "drag" === a.causedBy && t.createMapContext("map", this).getCenterLocation({
                            success: function(t) {
                                e.myLocation.latitude = t.latitude, e.myLocation.longitude = t.longitude;
                            }
                        });
                    },
                    fnSetCover: function(t, a, e) {
                        this.covers = [], this.myLocation.longitude = t, this.myLocation.latitude = a, this.acb475 = t, 
                        this.acb476 = a, this.covers.push({
                            id: 1,
                            latitude: a,
                            longitude: t,
                            width: 30,
                            height: 30,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png",
                            callout: {
                                content: e || "所选位置",
                                color: "#333333",
                                fontSize: 13,
                                borderRadius: 5,
                                bgColor: "#ffffff",
                                padding: 10,
                                display: "ALWAYS",
                                textAlign: "center"
                            }
                        }), this.$forceUpdate();
                    },
                    initList: function() {
                        var t = this;
                        return (0, o.default)(i.default.mark(function a() {
                            var e, c, n, o;
                            return i.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    return (e = t.$utils.getCollection("ACB211")).forEach(function(t) {
                                        t.name = t.label, t.checked = !1;
                                    }), t.acb211List = e, t.acb214List = [], c = t.$utils.getCollection("ACB00S"), a.next = 7, 
                                    t.queryCompany();

                                  case 7:
                                    n = a.sent, o = n.split(","), c.forEach(function(a, e) {
                                        var c = {};
                                        c.name = a.label, c.value = a.value, c.checked = !1, o.forEach(function(t, e) {
                                            t == a.value && (c.checked = !0);
                                        }), t.acb214List.push(c);
                                    });

                                  case 10:
                                  case "end":
                                    return a.stop();
                                }
                            }, a);
                        }))();
                    },
                    queryCompany: function() {
                        var a = this;
                        return new Promise(function(e, c) {
                            var i = t.getStorageSync("userInfo").aab001, n = {
                                method: "jy201_hrm500_2"
                            };
                            n.aab001 = i, a.$appRequest.post({
                                data: b(b({}, n), {}, {
                                    isJq: !0
                                }),
                                loadStyle: !0
                            }).then(function(t) {
                                t.ab01HrmVO && t.ab01HrmVO.acb00s ? e(t.ab01HrmVO.acb00s) : e("");
                            }).catch(function(t) {
                                e("");
                            });
                        });
                    },
                    queryCb21Info: function(t) {
                        var a = this, e = {
                            method: "jy201_hrm113_3"
                        };
                        e.acb210 = t, 1 == this.company.aab095 ? e.aaf001 = this.company.aab001 : e.aab001 = this.company.aab001, 
                        e.pageSize = 1, e.pageNumber = 1, this.$appRequest.post({
                            data: e
                        }).then(function(t) {
                            try {
                                if ("-1" == (null == t ? void 0 : t.code)) return void a.$utils.commonTipsModel(t.message ? t.message : "调用服务器异常！");
                                a.init(t.pageBean.list[0]);
                            } catch (t) {
                                a.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    init: function(t) {
                        var a = this;
                        return (0, o.default)(i.default.mark(function e() {
                            var c, n, o, r, u, b;
                            return i.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (a.acb466 = t.acb466 ? t.acb466 : "", "1" == a.acb466 && (a.companyA.aab001 = t.aab001, 
                                    a.companyA.aab004 = t.aab004), a.acb210 = t.acb210, a.acb213 = t.acb213, a.aca111 = t.aca111, 
                                    a.aca112 = t.aca112, a.acb224 = t.acb224, a.acb225 = t.acb225, a.acb469 = t.acb469, 
                                    a.acb469_dsc = a.$utils.getLableByValue("ACB469", a.acb469), a.ycb211 = t.ycb211, 
                                    a.ycb211_dsc = a.$utils.getLableByValue("YCB211", a.ycb211), a.acb215 = t.acb215, 
                                    a.acb217 = t.acb217, a.acb212 = t.acb212, a.acb212Desc = t.acb212Desc, t.acb01g && (c = t.acb01g.split(","), 
                                    n = t.acb01gDesc ? t.acb01gDesc.split(",") : [], c.length > 1 && c[1] && (a.acb212_2 = c[1], 
                                    a.acb2122Desc = n.length > 1 ? n[1] : ""), c.length > 2 && c[2] && (a.acb212_3 = c[2], 
                                    a.acb2123Desc = n.length > 2 ? n[2] : "")), t.acb211 && (a.acb211 = t.acb211.split(","), 
                                    a.acb211.forEach(function(t) {
                                        a.acb211List.forEach(function(a) {
                                            t == a.value && (a.checked = !0);
                                        });
                                    })), a.acb21g = t.acb21g, a.acb251 = t.acb251, a.acb252 = t.acb252, a.aae045 = t.aae045, 
                                    a.acb303 = t.acb303, a.acb218 = t.acb218, a.acb475 = t.acb475, a.acb476 = t.acb476, 
                                    a.myLocation.longitude = t.acb475, a.myLocation.latitude = t.acb476, t.acb475 && t.acb476 && a.fnSetCover(t.acb475, t.acb476, t.acb303), 
                                    t.acb214) {
                                        a.acb214List = [], a.$utils.getCollection("ACB00S").forEach(function(t, e) {
                                            var c = {};
                                            c.name = t.label, c.value = t.value, c.checked = !1, a.acb214List.push(c);
                                        }), a.acb214 = t.acb214.split(","), o = s(a.acb214);
                                        try {
                                            for (o.s(); !(r = o.n()).done; ) for (b in u = r.value, a.acb214List) u == a.acb214List[b].name && (a.acb214List[b].checked = !0);
                                        } catch (t) {
                                            o.e(t);
                                        } finally {
                                            o.f();
                                        }
                                    }
                                    a.acb21h = t.acb21h ? parseFloat(t.acb21h) : "", a.acb21j = t.acb21j ? parseFloat(t.acb21j) : "", 
                                    a.aac011 = t.aac011, a.aac011_dsc = a.$utils.getLableByValue("AAC011", a.aac011), 
                                    a.acc217 = t.acc217, a.acc217_dsc = a.$utils.getLableByValue("ACC217", a.acc217), 
                                    a.acb253 = t.acb253, a.acb254 = t.acb254, a.acb997 = t.acb997, a.acb997_dsc = a.$utils.getLableByValue("ACB997", a.acb997), 
                                    a.acb216 = t.acb216;

                                  case 41:
                                  case "end":
                                    return e.stop();
                                }
                            }, e);
                        }))();
                    },
                    queryContact: function() {
                        var t = this, a = {
                            method: "jy201_hrm503"
                        };
                        a.aab001 = this.company.aab001, a.pageSize = 100, a.pageNumber = 1, this.$appRequest.post({
                            data: b(b({}, a), {}, {
                                isJq: !0,
                                paginationModel: "mostCount"
                            })
                        }).then(function(a) {
                            try {
                                if ("-1" == (null == a ? void 0 : a.code)) return void t.$utils.commonTipsModel(a.message ? a.message : "调用服务器异常！");
                                var e = a.pageBean.list;
                                if (e.forEach(function(t) {
                                    t.label = t.acb224 + "-" + t.acb225, t.value = t.acb225;
                                }), t.contactList = [], t.contactList = e, 1 === t.contactList.length) {
                                    var c = t.contactList[0];
                                    t.acb224 = c.acb224, t.acb225 = c.value;
                                }
                            } catch (a) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    prehandle: function() {
                        this.stepCurrent--;
                    },
                    nexthandle: function() {
                        if (0 == this.stepCurrent) {
                            if (!this.acb213) return void this.$utils.showToast("请输入职位名称");
                            if (!this.aca112) return void this.$utils.showToast("请选择岗位名称");
                            if (!this.acb224) return void this.$utils.showToast("请选择联系人");
                            if (!this.acb215) return void this.$utils.showToast("请选择工作地点");
                            if (!this.acb303) return void this.$utils.showToast("请填写详细地址");
                            if (!this.acb212) return void this.$utils.showToast("请选择岗位发布地1");
                            if (this.acb251 && !this.$check.onlyNum(this.acb251)) return void this.$utils.showToast("招聘男性人数必须为数字");
                            if (this.acb252 && !this.$check.onlyNum(this.acb252)) return void this.$utils.showToast("招聘女性人数必须为数字");
                            if (!this.acb21g) return void this.$utils.showToast("请输入招聘总人数");
                            if (!this.$check.onlyNum(this.acb21g)) return;
                            if (+this.acb21g < 1) return void this.$utils.showToast("招聘总人数不能小于1人");
                            if (+this.acb21g > 100 || +this.acb251 + +this.acb252 > 100) return void this.$utils.showToast("招聘总人数不能大于100人");
                            if (!this.aae045) return void this.$utils.showToast("请选择截止日期");
                            var t = new Date(), a = t.getFullYear(), e = t.getMonth() + 1, c = t.getDate();
                            t = new Date(a + "-" + (e >= 10 ? e : "0" + e) + "-" + (c >= 10 ? c : "0" + c));
                            var i = new Date(this.aae045);
                            if (t.getTime() >= i.getTime()) return void this.$utils.showToast("截止日期必须大于当前日期");
                            var n = Math.abs(i.getTime() - t.getTime());
                            if (Math.ceil(n / 864e5) > this.maxAllowedDays) return void this.$utils.showToast("截止日期不能超过当前日期后".concat(this.maxAllowedDays, "天"));
                            if (!this.acb469) return void this.$utils.showToast("请选择工作性质");
                            if (!this.acb475) return void this.$utils.showToast("请滑动地图选择地址");
                        }
                        if (1 == this.stepCurrent) {
                            if (!this.aac011) return void this.$utils.showToast("请选择学历");
                            if (!this.acc217) return void this.$utils.showToast("请选择工作年限");
                        }
                        this.stepCurrent++;
                    },
                    checkboxGroupChange: function(t) {
                        var a = this;
                        this.acb211 = [], this.acb211List.forEach(function(t) {
                            1 == t.checked && a.acb211.push(t.value);
                        });
                    },
                    checkboxGroupACB214: function(t) {
                        this.acb214 = t.join(",");
                    },
                    changeWorkType: function(t) {
                        this.aca111 = t.aca111, this.aca112 = t.aca112;
                    },
                    confirmPost_type: function(t) {
                        this.post_type = t[0].value, this.post_type_dsc = t[0].label;
                    },
                    confirmContact: function(t, a) {
                        this.acb224 = t[0].label.split("-")[0], this.acb225 = t[0].value;
                    },
                    confirmYcb213: function(t) {
                        this.acb469 = t[0].value, this.acb469_dsc = t[0].label;
                    },
                    confirmYcb211: function(t) {
                        this.ycb211 = t[0].value, this.ycb211_dsc = t[0].label;
                    },
                    confirmAddress: function(t) {
                        if (!(t.length < 1)) if (t.length > 5) this.$utils.showToast("最多可选择5个工作区域"); else {
                            var a, e = [], c = [], i = [], n = s(t);
                            try {
                                for (n.s(); !(a = n.n()).done; ) {
                                    var o = a.value;
                                    e.push(o.areaname), c.push(o.areaid), i.push(o.namepath);
                                }
                            } catch (t) {
                                n.e(t);
                            } finally {
                                n.f();
                            }
                            this.acb215 = c[0], this.acb217 = e.join(","), this.acb01g = c.join(","), this.acb303 = i[t.length - 1].split("/").join(""), 
                            this.getNewLocation(this.acb303);
                        }
                    },
                    confirmAddressAcb212: function(t) {
                        var a = this;
                        this.$nextTick(function() {
                            return t.areaid == a.acb212_2 ? (a.acb212Desc = "", a.acb212 = "", a.$utils.showToast("岗位发布地1不能与岗位发布地2相同"), 
                            void a.$forceUpdate()) : t.areaid == a.acb212_3 ? (a.acb212Desc = "", a.acb212 = "", 
                            a.$utils.showToast("岗位发布地1不能与岗位发布地3相同"), void a.$forceUpdate()) : (a.acb212Desc = t.namepath, 
                            a.acb212 = t.areaid, void a.$forceUpdate());
                        });
                    },
                    confirmAddressAcb212_2: function(t) {
                        var a = this;
                        this.$nextTick(function() {
                            return t.areaid == a.acb212 ? (a.acb2122Desc = "", a.acb212_2 = "", a.$utils.showToast("岗位发布地2不能与岗位发布地1相同"), 
                            void a.$forceUpdate()) : t.areaid == a.acb212_3 ? (a.acb2122Desc = "", a.acb212_2 = "", 
                            a.$utils.showToast("岗位发布地2不能与岗位发布地3相同"), void a.$forceUpdate()) : (a.acb2122Desc = t.namepath, 
                            a.acb212_2 = t.areaid, void a.$forceUpdate());
                        });
                    },
                    confirmAddressAcb212_3: function(t) {
                        var a = this;
                        this.$nextTick(function() {
                            return t.areaid == a.acb212 ? (a.acb2123Desc = "", a.acb212_3 = "", a.$utils.showToast("岗位发布地3不能与岗位发布地1相同"), 
                            void a.$forceUpdate()) : t.areaid == a.acb212_2 ? (a.acb2123Desc = "", a.acb212_3 = "", 
                            a.$utils.showToast("岗位发布地3不能与岗位发布地2相同"), void a.$forceUpdate()) : (a.acb2123Desc = t.namepath, 
                            a.acb212_3 = t.areaid, void a.$forceUpdate());
                        });
                    },
                    confirmAac011: function(t) {
                        this.aac011 = t[0].value, this.aac011_dsc = t[0].label;
                    },
                    confirmAcc217: function(t) {
                        this.acc217 = t[0].value, this.acc217_dsc = t[0].label;
                    },
                    confirmAcb997: function(t) {
                        this.acb997 = t[0].value, this.acb997_dsc = t[0].label;
                    },
                    changeAae045: function(t) {
                        var a = new Date(), e = a.getFullYear(), c = a.getMonth() + 1, i = a.getDate();
                        a = new Date(e + "-" + (c >= 10 ? c : "0" + c) + "-" + (i >= 10 ? i : "0" + i));
                        var n = new Date(t.result);
                        if (a.getTime() >= n.getTime()) this.$utils.showToast("截止日期必须大于当前日期"); else {
                            var o = Math.abs(n.getTime() - a.getTime());
                            Math.ceil(o / 864e5) > this.maxAllowedDays ? this.$utils.showToast("截止日期不能超过当前日期后".concat(this.maxAllowedDays, "天")) : this.aae045 = t.result;
                        }
                    },
                    acb254Validate: function(t) {
                        return this.$check.onlyNum(t) || (this.acb254 = ""), parseInt(t) > 60 ? (this.$utils.showToast("年龄上限必须小于60岁"), 
                        void (this.acb254 = "")) : parseInt(t) < parseInt(this.acb253) ? (this.$utils.showToast("年龄上限必须大于年龄下限"), 
                        void (this.acb254 = "")) : void 0;
                    },
                    acb21hValidate: function(t) {
                        this.$check.onlyNum(t), parseInt(t) < parseInt(this.acb21j) && this.$utils.showToast("最高月薪必须大于最低月薪");
                    },
                    validateNumAcb253: function(t) {
                        return t && (this.$check.onlyNum(t) || (this.acb253 = "")), parseInt(t) < 16 ? (this.$utils.showToast("年龄下限必须大于中国合法工作年龄16岁"), 
                        void (this.acb253 = "")) : parseInt(t) > parseInt(this.acb254) ? (this.$utils.showToast("年龄上限必须大于年龄下限"), 
                        void (this.acb253 = "")) : void 0;
                    },
                    validateNumAcb21g: function(t) {
                        t && (this.$check.onlyNum(t) || (this.acb21g = ""));
                    },
                    validateNumAcb251: function(t) {
                        t && (this.$check.onlyNum(t) || (this.acb251 = ""));
                    },
                    validateNumAcb252: function(t) {
                        t && (this.$check.onlyNum(t) || (this.acb252 = ""));
                    },
                    validateNumAcb21h: function(t) {
                        if (t) {
                            if (!this.$check.onlyNum(t)) return this.$utils.showToast("请输入有效的数字"), void (this.acb21h = "");
                            this.minSalaryLoaded || this.queryMinSalary(), parseInt(t) < this.minSalary && (this.$utils.showToast("最低月薪不能低于地区最低工资标准: ".concat(this.minSalary, "元")), 
                            this.acb21h = this.minSalary);
                        }
                    },
                    initMaxDate: function() {
                        var t = new Date();
                        this.minDate = this.$utils.dateFormats("YYYY-mm-dd", new Date());
                        var a = new Date(t);
                        a.setDate(t.getDate() + this.maxAllowedDays), this.maxDate = "".concat(a.getFullYear(), "-").concat(String(a.getMonth() + 1).padStart(2, "0"), "-").concat(String(a.getDate()).padStart(2, "0"));
                    },
                    onKeyInput: function(t) {
                        var a = this;
                        t.length > 4e3 && this.$utils.showToast("岗位描述文本过长，请简化岗位描述!"), a.covers[0].label = {}, 
                        a.covers[0].label = {
                            content: a.acb303,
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
                    handleSave: function() {
                        this.acb21h ? this.$check.onlyNum(this.acb21h) && (this.acb21j ? this.$check.onlyNum(this.acb21j) && (parseInt(this.acb21j) < parseInt(this.acb21h) ? this.$utils.showToast("最高月薪必须大于最低月薪") : this.acb216 ? (this.acb210 && (this.tipContent = "请确认贵单位修改的岗位信息是否符实，如有不符将自愿承担法律责任，点击“是”则确认发布，“否”则取消。"), 
                        this.showModal = !0) : this.$utils.showToast("请填写岗位描述信息")) : this.$utils.showToast("请输入月薪")) : this.$utils.showToast("请输入月薪");
                    },
                    confirm: function() {
                        this.saveJob(), this.closeModal();
                    },
                    saveJob: function() {
                        var t = this, a = {};
                        this.acb210 ? (a.method = "jy201_hrm115", "1" == this.acb466 ? (a.aaf001 = this.company.aab001, 
                        a.aab001 = this.companyA.aab001, a.isJq = !0, a.jqFilterFlag = "1") : (a.aab001 = this.company.aab001, 
                        a.isJq = !0)) : (a.method = "jy201_hrm114", a.yae100 = "10", "1" == this.acb466 ? (a.acb466 = "1", 
                        a.aaf001 = this.company.aab001, a.aab001 = this.companyA.aab001, a.isJq = !0, a.jqFilterFlag = "1") : (a.aab001 = this.company.aab001, 
                        a.isJq = !0)), a.acb210 = this.acb210, a.acb213 = this.acb213, a.aca111 = this.aca111, 
                        a.aca112 = this.aca112, a.post_type = this.post_type, a.post_type_dsc = this.post_type_dsc, 
                        a.ycb213 = this.ycb213, a.ycb213_dsc = this.ycb213_dsc, a.ycb211 = this.ycb211, 
                        a.ycb211_dsc = this.ycb211_dsc;
                        var e = new Set();
                        this.acb212 && e.add(this.acb212), this.acb212_2 && this.acb212_2 !== this.acb212 && e.add(this.acb212_2), 
                        this.acb212_3 && this.acb212_3 !== this.acb212 && this.acb212_3 !== this.acb212_2 && e.add(this.acb212_3);
                        var c = Array.from(e);
                        a.acb215 = this.acb215, a.acb217 = this.acb217, a.acb01g = c.join(","), a.acb211 = this.acb211.toString(), 
                        a.acb21g = this.acb21g, a.acb251 = this.acb251, a.acb252 = this.acb252, a.aae045 = this.aae045, 
                        a.acb303 = this.acb303, a.acb261 = this.acb303, a.acb218 = this.acb218, a.acb214 = this.acb214.toString(), 
                        a.acb469 = this.acb469, a.acb469_dsc = this.acb469_dsc, a.acb21h = this.acb21h, 
                        a.acb21j = this.acb21j, a.acb253 = this.acb253, a.acb254 = this.acb254, a.aac011 = this.aac011, 
                        a.aac011_dsc = this.aac011_dsc, a.acc217 = this.acc217, a.acc217_dsc = this.acc217_dsc, 
                        a.acb997 = this.acb997, a.acb997_dsc = this.acb997_dsc, a.acb216 = this.acb216.replace(/<p>(.*?)<\/p>/g, "$1"), 
                        a.acb224 = this.acb224, a.acb225 = this.acb225, a.acb475 = this.acb475, a.acb476 = this.acb476, 
                        a.audit_status = "2", a.acb212 = this.acb212, this.$appRequest.post({
                            data: a,
                            loadStyle: !0
                        }).then(function(e) {
                            try {
                                if ("-1" == (null == e ? void 0 : e.code)) return t.saveDisabled = !1, void t.$utils.commonTipsModel(e.message ? e.message : "调用服务器异常！");
                                var c;
                                a.acb210 ? (c = "职位更新成功,请耐心等待招聘管理人员审核", t.cz29Param.acz01u = a.acb210, t.cz29Param.acz01w = a.acb210, 
                                t.cz29Param.acz01v = a.acb213, t.cz29Param.acz01x = "职位更新", t.$appStorage.addFootprint(t, t.cz29Param)) : c = "职位发布成功,请耐心等待招聘管理人员审核", 
                                t.$utils.showModal("提示", c, !1, function(a) {
                                    t.$utils.navigateTo("/pages/unitPages/positionManage/positionManage");
                                }), t.saveDisabled = !0;
                            } catch (a) {
                                t.$utils.commonTipsModel("调用服务器异常");
                            }
                        });
                    },
                    cancel: function() {
                        this.closeModal();
                    },
                    closeModal: function() {
                        this.showModal = !1;
                    }
                },
                beforeMount: function() {
                    var t = this, a = this;
                    this.$eventBus.$on("sendWorkInfo", function(e) {
                        a.aca111 = e.aca111, a.aca112 = e.aca112, t.$forceUpdate();
                    });
                }
            };
            a.default = h;
        }).call(this, e(2).default);
    },
    1930: function(t, a, e) {
        "use strict";
        e.r(a);
        var c = e(1931), i = e.n(c);
        for (var n in c) [ "default" ].indexOf(n) < 0 && function(t) {
            e.d(a, t, function() {
                return c[t];
            });
        }(n);
        a.default = i.a;
    },
    1931: function(t, a, e) {}
}, [ [ 1924, "common/runtime", "common/vendor" ] ] ]);