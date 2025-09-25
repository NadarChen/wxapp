require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/shareEmploy/releaseEmploy" ], {
    2173: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var i = n(4);
            n(26), i(n(25));
            var a = i(n(2174));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2174: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2175), a = n(2177);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return a[t];
            });
        }(o);
        n(2179);
        var s = n(33), c = Object(s.default)(a.default, i.render, i.staticRenderFns, !1, null, null, null, !1, i.components, void 0);
        c.options.__file = "pages/unitPages/shareEmploy/releaseEmploy.vue", e.default = c.exports;
    },
    2175: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2176);
        n.d(e, "render", function() {
            return i.render;
        }), n.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(e, "components", function() {
            return i.components;
        });
    },
    2176: function(t, e, n) {
        "use strict";
        var i;
        n.r(e), n.d(e, "render", function() {
            return a;
        }), n.d(e, "staticRenderFns", function() {
            return s;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                uSteps: function() {
                    return n.e("uview-ui/components/u-steps/u-steps").then(n.bind(null, 3524));
                },
                miniWorkType: function() {
                    return n.e("components/mini-workType/mini-workType").then(n.bind(null, 3545));
                },
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                uCalendar: function() {
                    return n.e("uview-ui/components/u-calendar/u-calendar").then(n.bind(null, 3217));
                },
                ytAddress: function() {
                    return n.e("components/yt-address/yt-address").then(n.bind(null, 3467));
                },
                uImage: function() {
                    return n.e("uview-ui/components/u-image/u-image").then(n.bind(null, 3145));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uModal: function() {
                    return n.e("uview-ui/components/u-modal/u-modal").then(n.bind(null, 3159));
                },
                addPerson: function() {
                    return n.e("components/add-person/add-person").then(n.bind(null, 3683));
                }
            };
        } catch (t) {
            if (-1 === t.message.indexOf("Cannot find module") || -1 === t.message.indexOf(".vue")) throw t;
            console.error(t.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            var t = this, e = (t.$createElement, t._self._c, t.$utils.getCollection("ACB604")), n = t.personList.length, i = n > 0 ? t.__map(t.personList, function(e, n) {
                return {
                    $orig: t.__get_orig(e),
                    g2: e.aac004 ? t.$utils.getLableByValue("AAC004", e.aac004) : null
                };
            }) : null, a = t.stepList.length, o = t.stepList.length;
            t._isMounted || (t.e0 = function(e) {
                t.showObj.acb604 = !0;
            }, t.e1 = function(e) {
                t.calenderShow = !0;
            }, t.e2 = function(e) {
                t.showObj.acb607 = !0;
            }), t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e,
                    g1: n,
                    l0: i,
                    g3: a,
                    g4: o
                }
            });
        }, o = !1, s = [];
        a._withStripped = !0;
    },
    2177: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2178), a = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(o);
        e.default = a.a;
    },
    2178: function(t, e, n) {
        "use strict";
        (function(t) {
            var i = n(4);
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var a = i(n(11));
            function o(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(t);
                    e && (i = i.filter(function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable;
                    })), n.push.apply(n, i);
                }
                return n;
            }
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? o(Object(n), !0).forEach(function(e) {
                        (0, a.default)(t, e, n[e]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
                }
                return t;
            }
            var c = {
                onLoad: function(e) {
                    this.company = t.getStorageSync("userInfo"), this.queryContact(), this.initList(), 
                    this.initMaxDate(), e.employInfo ? (this.employInfo = JSON.parse(decodeURIComponent(e.employInfo)), 
                    this.init(this.employInfo)) : this.getLocation();
                },
                data: function() {
                    return {
                        baseImgUrl: this.$baseImgSrc,
                        company: {},
                        stepCurrent: 0,
                        status: "loadmore",
                        stepList: [ {
                            name: "用工信息"
                        }, {
                            name: "单位信息"
                        } ],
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
                            acb604: !1,
                            acb607: !1,
                            acc217: !1
                        },
                        acb603Desc: "",
                        acb608: "",
                        acb604: "",
                        acb00w: "",
                        acb602: "",
                        acb601: "",
                        acb607: "",
                        acb606: "",
                        acb603: "",
                        acb605: "",
                        acb215: "",
                        acb217: "",
                        acb699: "",
                        maxDate: "",
                        acb604_dsc: "",
                        calenderShow: !1,
                        saveDisabled: !1,
                        covers: [],
                        markers: [],
                        contactList: [],
                        myLocation: {},
                        showModal: !1,
                        tipContent: "请确认贵单位发布的岗位信息是否符实，如有不符将自愿承担法律责任，点击“是”则确认发布，“否”则取消。",
                        editorCtx: {},
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        personList: [],
                        employInfo: {},
                        acb600: "",
                        _ignoreAddressChange: !1
                    };
                },
                watch: {
                    acb605: function(t, e) {
                        t && t !== e && !this._ignoreAddressChange && this.getlatlng(t);
                    }
                },
                methods: {
                    acb608Ready: function() {
                        var e = this;
                        t.createSelectorQuery().select("#editor").context(function(t) {
                            t.context.setContents({
                                html: e.acb608
                            });
                        }).exec();
                    },
                    acb608Change: function(t) {
                        this.acb608 = t.detail.html;
                    },
                    changeAcb605: function(t) {
                        this.acb605 = t;
                    },
                    getlatlng: function(t) {
                        var e = this;
                        new this.$QQMapWX({
                            key: this.$QQMapKey
                        }).geocoder({
                            address: t,
                            complete: function(t) {
                                var n = t.result.location;
                                e.myLocation.longitude = n.lng, e.myLocation.latitude = n.lat, e.fnSetCover(n.lng, n.lat, "");
                            }
                        });
                    },
                    getLocation: function() {
                        var e = this;
                        t.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                e.myLocation.longitude = t.longitude, e.myLocation.latitude = t.latitude, e.fnSetCover(t.longitude, t.latitude, "");
                            },
                            fail: function() {
                                e.myLocation.longitude = "102.740566", e.myLocation.latitude = "25.015144";
                            }
                        });
                    },
                    fnSetCover: function(t, e, n) {
                        this.covers = [], this.covers.push({
                            id: 1,
                            latitude: e,
                            longitude: t,
                            width: 30,
                            height: 30,
                            iconPath: this.$baseImgSrc + "/static/images/ic_seat_red.png",
                            callout: {
                                content: n || "所选位置",
                                color: "#333333",
                                fontSize: 13,
                                borderRadius: 5,
                                bgColor: "#ffffff",
                                padding: 10,
                                display: "ALWAYS",
                                textAlign: "center"
                            }
                        });
                    },
                    changeAddress: function() {
                        this.getCenterLanLat();
                    },
                    getCenterLanLat: function() {
                        this.acb605 && this.getlatlng(this.acb605);
                    },
                    addPerson: function(t) {
                        var e = this, n = !0;
                        this.personList.forEach(function(i) {
                            i.aac001 == t.aac001 && (n = !1, e.$utils.showToast("人员信息不能重复"));
                        }), n && this.personList.unshift(t);
                    },
                    deletePerson: function(t) {
                        this.personList = this.personList.filter(function(e) {
                            if (e.aac001 !== t.aac001) return e;
                        });
                    },
                    initList: function() {
                        this.$utils.getCollection("ACB211").forEach(function(t) {
                            t.name = t.label, t.checked = !1;
                        });
                    },
                    init: function(t) {
                        this.acb600 = t.acb600, this.acb603Desc = t.acb603Desc, this.acb603 = t.acb603, 
                        this.acb604 = t.acb604, this.acb604_dsc = this.$utils.getLableByValue("ACB604", this.acb604), 
                        this.acb00w = t.acb00w, this.acb602 = t.acb602, this.acb601 = t.acb601, this.acb607 = t.acb607, 
                        this.acb606 = t.acb606, this.acb217 = t.aab301_desc, this.acb215 = t.aab301, this.acb605 = t.acb605, 
                        this.acb608 = this.$utils.htmlDecode2(t.acb608), 0 == this.acb604 ? (this.stepList = [ {
                            name: "用工信息"
                        }, {
                            name: "单位信息"
                        }, {
                            name: "富余人员列表"
                        } ], this.loadPersonList(this.acb600)) : this.stepList = [ {
                            name: "用工信息"
                        }, {
                            name: "单位信息"
                        } ];
                    },
                    loadPersonList: function(t) {
                        var e = this;
                        if (t) {
                            var n = {
                                method: "jy217_flex219",
                                acb600: t
                            };
                            this.$appRequest.post({
                                loadStyle: !0,
                                data: n
                            }).then(function(t) {
                                try {
                                    if ("-1" == t.code) return void e.$utils.showToast(t.message || "获取人员列表失败");
                                    t.personList && Array.isArray(t.personList) && (e.personList = t.personList);
                                } catch (t) {
                                    e.$utils.showToast("获取人员列表异常");
                                }
                            });
                        }
                    },
                    queryContact: function() {
                        var t = this, e = {
                            method: "jy201_hrm503"
                        };
                        e.aab001 = this.company.aab001, e.pageSize = 100, e.pageNumber = 1, this.$appRequest.post({
                            loadStyle: !0,
                            data: s({}, e)
                        }).then(function(e) {
                            try {
                                if ("-1" == e.code) return void t.$utils.commonTipsModel(e.message ? e.message : "服务调用异常！");
                                var n = e.pageBean.list;
                                n.forEach(function(t) {
                                    t.label = t.acb224 + "-" + t.acb225, t.value = t.acb225;
                                }), t.contactList = [], t.contactList = n;
                            } catch (e) {
                                t.$utils.commonTipsModel("服务调用异常！");
                            }
                        });
                    },
                    prehandle: function() {
                        this.stepCurrent--;
                    },
                    nexthandle: function() {
                        if (0 == this.stepCurrent) {
                            if (!this.acb603Desc) return void this.$utils.showToast("请选择岗位类型并输入岗位名称");
                            if (!this.acb603) return void this.$utils.showToast("请选择岗位类别");
                            if (!this.acb604) return void this.$utils.showToast("请选择用工类型");
                            if (!this.acb00w) return void this.$utils.showToast("请输入平均月薪");
                            if (!this.acb601) return void this.$utils.showToast("请输入需求人数");
                            if (!this.$check.onlyNum(this.acb601)) return;
                            if (!this.acb602) return void this.$utils.showToast("请选择截止日期");
                            var t = new Date(), e = t.getFullYear(), n = t.getMonth() + 1, i = t.getDate();
                            t = new Date(e + "-" + (n >= 10 ? n : "0" + n) + "-" + (i >= 10 ? i : "0" + i));
                            var a = new Date(this.acb602);
                            if (t.getTime() >= a.getTime()) return void this.$utils.showToast("截止日期必须大于当前日期");
                            if (!this.acb608) return void this.$utils.showToast("请填写用工描述");
                            if (this.getTextFromHtml(this.acb608).length > 60) return void this.$utils.showToast("用工描述字数不能超过60！");
                        }
                        if (1 == this.stepCurrent) {
                            if (!this.acb607) return void this.$utils.showToast("请选择联系人");
                            if (!this.acb606) return void this.$utils.showToast("请输入联系电话");
                            if (!this.acb217) return void this.$utils.showToast("请选择工作区域");
                            if (!this.acb605) return void this.$utils.showToast("请输入详细地址");
                        }
                        this.stepCurrent++;
                    },
                    validateDate: function(t) {
                        var e = this.formatToDate(new Date()), n = new Date(t);
                        return e.getTime() < n.getTime();
                    },
                    getTextFromHtml: function(t) {
                        return t ? t.replace(/<[^>]+>/g, "") : "";
                    },
                    changeWorkType: function(t) {
                        this.acb603 = t.aca111, this.acb603Desc = t.aca112;
                    },
                    confirmContact: function(t, e) {
                        this.acb607 = t[0].label.split("-")[0], this.acb606 = t[0].value;
                    },
                    confirmAcb604: function(t) {
                        this.acb604 = t[0].value, this.acb604_dsc = t[0].label, 0 == this.acb604 ? this.stepList = [ {
                            name: "用工信息"
                        }, {
                            name: "单位信息"
                        }, {
                            name: "富余人员列表"
                        } ] : this.stepList = [ {
                            name: "用工信息"
                        }, {
                            name: "单位信息"
                        } ];
                    },
                    confirmAddress: function(t) {
                        this.acb215 = t.areaid, this.acb217 = t.namepath, this.acb605 = t.namepath.replace(/\//g, "");
                    },
                    changeAcb602: function(t) {
                        var e = new Date(), n = e.getFullYear(), i = e.getMonth() + 1, a = e.getDate();
                        e = new Date(n + "-" + (i >= 10 ? i : "0" + i) + "-" + (a >= 10 ? a : "0" + a));
                        var o = new Date(t.result);
                        e.getTime() >= o.getTime() ? this.$utils.showToast("截止日期必须大于当前日期") : this.acb602 = t.result;
                    },
                    validateNumAcb00w: function(t) {
                        this.validateNumField("acb00w", t);
                    },
                    validateNumAcb601: function(t) {
                        this.validateNumField("acb601", t);
                    },
                    handleMapTap: function(t) {
                        var e = t.detail.latitude, n = t.detail.longitude;
                        this.myLocation.latitude = e, this.myLocation.longitude = n, this.fnSetCover(n, e, ""), 
                        this.getAddressFromLocationSilent(n, e);
                    },
                    regionchange: function(e) {
                        var n = this;
                        "end" === e.type && "drag" === e.causedBy && t.createMapContext("map").getCenterLocation({
                            success: function(t) {
                                n.myLocation.latitude = t.latitude, n.myLocation.longitude = t.longitude, n.fnSetCover(t.longitude, t.latitude, ""), 
                                n.getAddressFromLocationSilent(t.longitude, t.latitude);
                            }
                        });
                    },
                    getAddressFromLocationSilent: function(t, e) {
                        var n = this;
                        new this.$QQMapWX({
                            key: this.$QQMapKey
                        }).reverseGeocoder({
                            location: {
                                latitude: e,
                                longitude: t
                            },
                            success: function(t) {
                                if (0 === t.status && t.result) {
                                    var e = t.result.address;
                                    n._ignoreAddressChange = !0, n.acb605 = e, setTimeout(function() {
                                        n._ignoreAddressChange = !1;
                                    }, 50);
                                }
                            },
                            fail: function(t) {
                                console.error("获取地址信息失败", t);
                            }
                        });
                    },
                    getAddressFromLocation: function(t, e) {
                        var n = this;
                        new this.$QQMapWX({
                            key: this.$QQMapKey
                        }).reverseGeocoder({
                            location: {
                                latitude: e,
                                longitude: t
                            },
                            success: function(i) {
                                if (0 === i.status && i.result) {
                                    var a = i.result.address;
                                    n.acb605 = a, n.fnSetCover(t, e, a);
                                }
                            },
                            fail: function(t) {
                                console.error("获取地址信息失败", t);
                            }
                        });
                    },
                    initMaxDate: function() {
                        this.maxDate = this.addOneMonth(new Date()), console.log(this.maxDate, "---日期");
                    },
                    addOneMonth: function(t) {
                        var e = new Date(t);
                        e.setMonth(e.getMonth() + 1);
                        var n = e.getFullYear(), i = (e.getMonth() + 1).toString().padStart(2, "0"), a = e.getDate().toString().padStart(2, "0");
                        return "".concat(n, "-").concat(i, "-").concat(a);
                    },
                    handleSave: function() {
                        0 != this.acb604 || 0 != this.personList.length ? this.showModal = !0 : this.$utils.showToast("用工人员列表不能为空");
                    },
                    addPersonInfo: function() {
                        this.$refs.addModal.open();
                    },
                    confirm: function() {
                        this.saveDisabled || (this.saveDisabled = !0, this.saveEmploy());
                    },
                    saveEmploy: function() {
                        var t = this, e = {
                            method: "jy217_flex116",
                            aab001: this.company.aab001,
                            aab004: this.company.aab004,
                            acb603: this.acb603,
                            acb603Desc: this.acb603Desc,
                            acb00w: this.acb00w,
                            acb601: this.acb601,
                            acb602: this.acb602,
                            acb604: this.acb604,
                            acb608: this.$utils.htmlDecode2(this.acb608),
                            acb607: this.acb607,
                            acb606: this.acb606,
                            acb605: this.acb605,
                            acb217: this.acb217,
                            acb215: this.acb215,
                            aae400: "10"
                        };
                        if ("0" === e.acb604) {
                            if (e.method = "jy217_flex217", 0 === this.personList.length) return void this.$utils.showToast("发布富余用工需要勾选本单位人员列表");
                            e.personListJson = JSON.stringify(this.personList);
                        }
                        this.$appRequest.post({
                            loadStyle: !0,
                            data: s({}, e)
                        }).then(function(e) {
                            try {
                                if (-1 == e.code) return t.saveDisabled = !1, void t.$utils.commonTipsModel(e.message ? e.message : "服务调用异常！");
                                t.saveDisabled = !0;
                                t.closeModal(), t.$utils.showModal("提示", "共享用工信息发布成功，请耐心等待后台审核", !1, function(e) {
                                    t.$utils.navigateTo("/pages/unitPages/shareEmployManage/shareEmployManage");
                                }, function(t) {});
                            } catch (e) {
                                t.saveDisabled = !1, t.$utils.commonTipsModel("服务调用异常！");
                            }
                        }).catch(function(e) {
                            t.saveDisabled = !1, t.$utils.commonTipsModel("网络请求失败！");
                        });
                    },
                    validateNumField: function(t, e) {
                        return !(e && !this.$check.onlyNum(e) && (this[t] = "", 1));
                    },
                    cancel: function() {
                        this.closeModal();
                    },
                    closeModal: function() {
                        this.showModal = !1;
                    }
                }
            };
            e.default = c;
        }).call(this, n(2).default);
    },
    2179: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(2180), a = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(o);
        e.default = a.a;
    },
    2180: function(t, e, n) {}
}, [ [ 2173, "common/runtime", "common/vendor" ] ] ]);