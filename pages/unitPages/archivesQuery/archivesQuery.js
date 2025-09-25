require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/archivesQuery/archivesQuery" ], {
    2107: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var i = n(4);
            n(26), i(n(25));
            var u = i(n(2108));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(u.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2108: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(2109), u = n(2111);
        for (var o in u) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return u[e];
            });
        }(o);
        n(2113);
        var s = n(33), r = Object(s.default)(u.default, i.render, i.staticRenderFns, !1, null, "e3c68df2", null, !1, i.components, void 0);
        r.options.__file = "pages/unitPages/archivesQuery/archivesQuery.vue", t.default = r.exports;
    },
    2109: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(2110);
        n.d(t, "render", function() {
            return i.render;
        }), n.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(t, "components", function() {
            return i.components;
        });
    },
    2110: function(e, t, n) {
        "use strict";
        var i;
        n.r(t), n.d(t, "render", function() {
            return u;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return i;
        });
        try {
            i = {
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                uSelect: function() {
                    return n.e("uview-ui/components/u-select/u-select").then(n.bind(null, 3234));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                },
                uTable: function() {
                    return n.e("uview-ui/components/u-table/u-table").then(n.bind(null, 3608));
                },
                uTr: function() {
                    return n.e("uview-ui/components/u-tr/u-tr").then(n.bind(null, 3615));
                },
                uTh: function() {
                    return n.e("uview-ui/components/u-th/u-th").then(n.bind(null, 3622));
                },
                uTd: function() {
                    return n.e("uview-ui/components/u-td/u-td").then(n.bind(null, 3629));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var u = function() {
            var e = this;
            e.$createElement;
            e._self._c, e._isMounted || (e.e0 = function(t) {
                e.show = !0;
            });
        }, o = !1, s = [];
        u._withStripped = !0;
    },
    2111: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(2112), u = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        t.default = u.a;
    },
    2112: function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        t.default = {
            data: function() {
                return {
                    customStyle: {
                        color: "#999999"
                    },
                    archivesNav: [ {
                        name: "档案状态查询"
                    }, {
                        name: "档案到档查询"
                    } ],
                    current: 0,
                    show: !1,
                    AuditOrgList: [],
                    AuditOrgInfoList: [],
                    cCode: "",
                    cName: "",
                    name: "",
                    idCard: "",
                    unitName: "",
                    foundId: "",
                    areaName: "",
                    response: "",
                    showTable: !1
                };
            },
            onLoad: function(e) {},
            methods: {
                getAuditOrg: function() {
                    var e = this;
                    this.$utils.request({
                        method: "getAuditOrg"
                    }, function(t) {
                        if ("-1" === t.code) e.$utils.showToast("调用服务异常"); else {
                            var n = t.data;
                            if ("-1" == n.code) e.$utils.showToast(n.msg); else n.response.forEach(function(t, n) {
                                e.AuditOrgList.push({
                                    value: t.cCode,
                                    label: t.cName
                                }), e.AuditOrgInfoList.push({
                                    cName: t.cName,
                                    cAreaName: t.cAreaName,
                                    cCode: t.cCode,
                                    cFondsId: t.cFondsId,
                                    cTel: t.cTel
                                });
                            });
                        }
                    });
                },
                confirm: function(e) {
                    this.checkAuditOrg(e);
                },
                checkAuditOrg: function(e) {
                    var t = this, n = {};
                    n.code = e[0].value, n.typeId = "WB14", n.method = "checkAuditOrg", this.$utils.request(n, function(n) {
                        if ("-1" === n.code) t.$utils.showToast("调用服务异常"); else {
                            var i = n.data;
                            "-1" == i.code ? t.$utils.showToast(i.msg) : "-16" == i.code ? (t.$utils.showToast(i.msg), 
                            t.cCode = "", t.cName = "", t.foundId = "", t.areaName = "") : (t.cCode = e[0].value, 
                            t.cName = e[0].label, t.AuditOrgInfoList.forEach(function(n, i) {
                                n.cCode == e[0].value && (t.foundId = n.cFondsId, t.areaName = n.cAreaName);
                            }));
                        }
                    });
                },
                query: function() {
                    "0" == this.current ? this.queryReceive() : "1" == this.current && this.queryPreReceive();
                },
                queryReceive: function() {
                    var e = this;
                    if (this.checkFields()) {
                        this.showTable = !1;
                        var t = {};
                        t.name = this.name, t.idCard = this.idCard, t.foundId = this.foundId, t.method = "queryReceive", 
                        this.$utils.request(t, function(t) {
                            if ("-1" === t.code) e.$utils.showToast("调用服务异常"); else {
                                var n = t.data;
                                "-1" == n.code ? (e.$utils.showToast(n.msg), e.response = n.msg, e.showTable = !0) : e.response = n.response;
                            }
                        });
                    }
                },
                queryPreReceive: function() {
                    var e = this;
                    if (this.checkFields()) {
                        this.showTable = !1;
                        var t = {};
                        t.name = this.name, t.unitName = this.unitName, t.foundId = this.foundId, t.method = "queryPreReceive", 
                        this.$utils.request(t, function(t) {
                            if ("-1" === t.code) e.$utils.showToast("调用服务异常"); else {
                                var n = t.data;
                                "-1" == n.code ? (e.$utils.showToast(n.msg), e.response = n.msg, e.showTable = !0) : e.response = n.response[0];
                            }
                        });
                    }
                },
                checkFields: function() {
                    if (!this.name) return this.$utils.commonTipsModel("请输入姓名信息"), !1;
                    if ("0" == this.current && !this.idCard) return this.$utils.commonTipsModel("请输入身份证号"), 
                    !1;
                    var e = this.$check.getIdCardMsg(this.idCard);
                    return "0" != this.current || e.pass ? !!this.foundId || (this.$utils.commonTipsModel("请选择受理机构"), 
                    !1) : (this.$utils.commonTipsModel("身份证号码不合法"), !1);
                },
                fnAac002Blur: function(e) {
                    e && (this.$check.getIdCardMsg(e).pass || this.$utils.commonTipsModel("身份证号码不合法"));
                },
                clickTab: function(e) {
                    this.current != e && (this.current = e, this.cCode = "", this.cName = "", this.name = "", 
                    this.idCard = "", this.unitName = "", this.foundId = "", this.areaName = "", this.response = "", 
                    this.showTable = !1);
                }
            }
        };
    },
    2113: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(2114), u = n.n(i);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(o);
        t.default = u.a;
    },
    2114: function(e, t, n) {}
}, [ [ 2107, "common/runtime", "common/vendor" ] ] ]);