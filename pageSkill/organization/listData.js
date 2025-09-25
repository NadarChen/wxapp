(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/organization/listData" ], {
    2876: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var a = n(4);
            n(26), a(n(25));
            var i = a(n(2877));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2877: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2878), i = n(2880);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        n(2882);
        var o = n(33), s = Object(o.default)(i.default, a.render, a.staticRenderFns, !1, null, "6ea780d9", null, !1, a.components, void 0);
        s.options.__file = "pageSkill/organization/listData.vue", t.default = s.exports;
    },
    2878: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2879);
        n.d(t, "render", function() {
            return a.render;
        }), n.d(t, "staticRenderFns", function() {
            return a.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return a.recyclableRender;
        }), n.d(t, "components", function() {
            return a.components;
        });
    },
    2879: function(e, t, n) {
        "use strict";
        var a;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return o;
        }), n.d(t, "recyclableRender", function() {
            return r;
        }), n.d(t, "components", function() {
            return a;
        });
        try {
            a = {
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uEmpty: function() {
                    return n.e("uview-ui/components/u-empty/u-empty").then(n.bind(null, 3432));
                },
                uPicker: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-picker/u-picker") ]).then(n.bind(null, 3224));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            var e = this, t = (e.$createElement, e._self._c, e.listData && e.listData.length > 0), n = t ? e.__map(e.listData, function(t, n) {
                var a = e.__get_orig(t), i = t.bdf014 ? e.getLabelsFromTree(t.bdf014, e.regionList) : null, r = t.bdf067List ? t.bdf067List.slice(0, 2).join("、") : null, o = t.bdf067List && t.bdf067List.length > 2;
                return {
                    $orig: a,
                    m0: i,
                    g1: r,
                    g2: o,
                    g3: o ? t.bdf067List.length : null
                };
            }) : null;
            e._isMounted || (e.e0 = function(t) {
                e.show1 = !0;
            }), e.$mp.data = Object.assign({}, {
                $root: {
                    g0: t,
                    l0: n
                }
            });
        }, r = !1, o = [];
        i._withStripped = !0;
    },
    2880: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2881), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = i.a;
    },
    2881: function(e, t, n) {
        "use strict";
        (function(e, a) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = n(1110);
            function r(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = o(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var a = 0, i = function() {};
                        return {
                            s: i,
                            n: function() {
                                return a >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[a++]
                                };
                            },
                            e: function(e) {
                                throw e;
                            },
                            f: i
                        };
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                var r, s = !0, c = !1;
                return {
                    s: function() {
                        n = n.call(e);
                    },
                    n: function() {
                        var e = n.next();
                        return s = e.done, e;
                    },
                    e: function(e) {
                        c = !0, r = e;
                    },
                    f: function() {
                        try {
                            s || null == n.return || n.return();
                        } finally {
                            if (c) throw r;
                        }
                    }
                };
            }
            function o(e, t) {
                if (e) {
                    if ("string" == typeof e) return s(e, t);
                    var n = Object.prototype.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0;
                }
            }
            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = new Array(t); n < t; n++) a[n] = e[n];
                return a;
            }
            var c = {
                data: function() {
                    return {
                        baseImgUrl: i.organization.orgIcon4,
                        baseImgUrl1: i.organization.orgIcon5,
                        searchName: "",
                        areaStr: "请选择州市区县",
                        areaCode: "",
                        show1: !1,
                        active: "job",
                        jobType: "",
                        currentPage: 1,
                        listData: [],
                        regionList: [],
                        pageSize: 4,
                        pageTotal: 0,
                        searchTimer: null,
                        list1: [ {
                            id: 1,
                            name: "按职业",
                            type: "job",
                            active: !1
                        }, {
                            id: 2,
                            name: "按机构",
                            type: "organization",
                            active: !1
                        }, {
                            id: 3,
                            name: "按范围",
                            type: "range",
                            active: !1
                        } ]
                    };
                },
                methods: {
                    findLabel: function(e, t) {
                        var n, a = r(t);
                        try {
                            for (a.s(); !(n = a.n()).done; ) {
                                var i = n.value;
                                if (i.regionCode == e) return i.regionName;
                                if (i.children) {
                                    var o = this.findLabel(e, i.children);
                                    if (o) return o;
                                }
                            }
                        } catch (e) {
                            a.e(e);
                        } finally {
                            a.f();
                        }
                    },
                    getLabelsFromTree: function(e, t) {
                        if (!e) return "";
                        var n, a = [], i = r(e.split("&"));
                        try {
                            for (i.s(); !(n = i.n()).done; ) {
                                var o = n.value, s = this.findLabel(o, t);
                                s && a.push(s);
                            }
                        } catch (e) {
                            i.e(e);
                        } finally {
                            i.f();
                        }
                        return a.join("");
                    },
                    regionConfirm: function(e) {
                        this.listData = [], this.currentPage = 1, this.pageSize = 4, this.pageTotal = 0, 
                        console.log("e", e), this.areaStr = e.province.label + e.city.label + e.area.label;
                        var t = e.province.value + "0000000000", n = e.city.value + "00000000", a = e.area.value + "000000";
                        this.areaCode = t + "&" + n + "&" + a, this.getList();
                    },
                    searchList: function() {
                        var e = this;
                        this.listData = [], this.currentPage = 1, this.pageSize = 4, this.pageTotal = 0, 
                        "job" == this.active && this.searchName.length > 0 ? (this.searchTimer && clearTimeout(this.searchTimer), 
                        this.searchTimer = setTimeout(function() {
                            e.getCode();
                        }, 300)) : (this.searchTimer && clearTimeout(this.searchTimer), this.searchTimer = setTimeout(function() {
                            e.getList();
                        }, 300));
                    },
                    cardClick: function(e) {
                        this.$utils.navigateTo("/pageSkill/organization/dataDetail?bdf001=".concat(e.bdf001, "&bdf100=").concat(e.bdf100, "&bdf002=").concat(e.bdf002));
                    },
                    getCode: function() {
                        var t = this;
                        e.request({
                            url: i.jobCode,
                            method: "post",
                            data: {
                                bde004: this.searchName,
                                bde006: "1",
                                bde010: "1"
                            },
                            header: {
                                Connection: "keep-alive",
                                channelCode: "zpApplet",
                                "TERMINAL-JTOKEN": a.getStorageSync("xas-token")
                            },
                            success: function(e) {
                                console.log("res", e), t.jobType = e.data.data, t.getList();
                            },
                            fail: function(e) {
                                console.log("日志接口错误：", e);
                            }
                        });
                    },
                    getRegion: function() {
                        var t = this;
                        e.request({
                            url: i.regionUrl,
                            method: "get",
                            data: {},
                            header: {
                                Connection: "keep-alive",
                                channelCode: "zpApplet",
                                "TERMINAL-JTOKEN": a.getStorageSync("xas-token")
                            },
                            success: function(e) {
                                t.regionList = e.data.data;
                            },
                            fail: function(e) {
                                console.log("日志接口错误：", e);
                            }
                        });
                    },
                    getList: function() {
                        var t = this;
                        e.request({
                            url: i.orgList,
                            method: "post",
                            data: {
                                bae011: "range" == this.active && this.areaCode.length > 0 ? this.areaCode : void 0,
                                bdf067Str: "job" == this.active && this.searchName.length > 0 ? this.searchName : void 0,
                                bdf067s: "job" == this.active && this.searchName.length > 0 ? this.jobType : void 0,
                                bdf008: "organization" == this.active && this.searchName.length > 0 ? this.searchName : void 0,
                                pageIndex: this.currentPage,
                                pageSize: this.pageSize
                            },
                            header: {
                                Connection: "keep-alive",
                                channelCode: "zpApplet",
                                "TERMINAL-JTOKEN": a.getStorageSync("xas-token")
                            },
                            success: function(e) {
                                t.pageTotal = e.data.data.pageCount, t.listData = t.listData.concat(e.data.data.data), 
                                t.currentPage++;
                            },
                            fail: function(e) {
                                console.log("日志接口错误：", e);
                            }
                        });
                    },
                    tabChange: function(e) {
                        switch (console.log(e), this.active = e.type, this.searchName = "", this.areaStr = "请选择州市区县", 
                        this.areaCode = "", this.listData = [], this.currentPage = 1, this.pageSize = 4, 
                        this.pageTotal = 0, e.type) {
                          case "job":
                          case "organization":
                          case "range":
                            this.getList();
                        }
                    },
                    addMore: function() {
                        console.log("this.currentPage", this.currentPage, this.pageTotal), this.currentPage > this.pageTotal ? this.$utils.commonTipsModel("没有更多数据了") : this.getList();
                    }
                },
                onLoad: function(e) {
                    console.log(e), this.active = e.type, this.currentPage = 1;
                },
                onShow: function() {
                    this.getList(), this.getRegion();
                }
            };
            t.default = c;
        }).call(this, n(1).default, n(2).default);
    },
    2882: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n(2883), i = n.n(a);
        for (var r in a) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(r);
        t.default = i.a;
    },
    2883: function(e, t, n) {}
}, [ [ 2876, "common/runtime", "common/vendor" ] ] ]);