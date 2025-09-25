require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/unitCenter/serviceOrganization" ], {
    1892: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var i = r(t(1893));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(i.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1893: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1894), i = t(1896);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return i[e];
            });
        }(o);
        t(1898);
        var u = t(33), c = Object(u.default)(i.default, r.render, r.staticRenderFns, !1, null, "661d868c", null, !1, r.components, void 0);
        c.options.__file = "pages/unitPages/unitCenter/serviceOrganization.vue", n.default = c.exports;
    },
    1894: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1895);
        t.d(n, "render", function() {
            return r.render;
        }), t.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), t.d(n, "components", function() {
            return r.components;
        });
    },
    1895: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return i;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, u = [];
        i._withStripped = !0;
    },
    1896: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1897), i = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = i.a;
    },
    1897: function(e, n, t) {
        "use strict";
        (function(e, r) {
            var i = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = i(t(110)), u = {
                data: function() {
                    return {
                        imgSrc: this.$baseImgSrc + "/static/images/",
                        itemList: [],
                        keyword: "",
                        current: 0,
                        currentPage: 1,
                        pageSize: 8,
                        pageTotal: 0
                    };
                },
                onLoad: function() {},
                methods: {
                    queryOrgInfo: function() {
                        var e = this, n = {
                            method: "getServicePointList"
                        };
                        n.key_word = this.keyword, n.start = this.currentPage, n.rows = this.pageSize, this.$utils.request(n, function(n) {
                            if ("-1" !== n.code) {
                                var t = JSON.parse(n.data.servicePointList);
                                e.pageTotal = t.total;
                                var r = t.list;
                                1 == e.currentPage && (e.itemList = []), r && r.length > 0 ? (e.itemList = e.itemList.concat(r), 
                                e.currentPage++) : e.$utils.showToast("没有更多就业服务管理机构信息!");
                            } else e.$utils.showToast("调用服务器异常");
                        });
                    },
                    fnQuery: function() {
                        this.currentPage = 0, this.itemList = [], this.queryOrgInfo();
                    },
                    addMore: function() {
                        this.queryOrgInfo();
                    },
                    phoneCall: function(n) {
                        e.makePhoneCall({
                            phoneNumber: n + ""
                        });
                    },
                    fnToAddress: function(e) {
                        e || this.$utils.commonTipsModel("职位的招聘详细地址异常,请更换其他心仪职位,谢谢");
                        var n = new o.default({
                            key: this.$QQMapKey
                        });
                        this.$utils.showModal("提示", "是否导航前往该地？", !0, function(t) {
                            n.geocoder({
                                address: e,
                                success: function(e) {
                                    var n = (e = e.result).location.lat, t = e.location.lng;
                                    r.openLocation({
                                        latitude: n,
                                        longitude: t,
                                        success: function() {}
                                    });
                                },
                                fail: function(e) {},
                                complete: function(e) {}
                            });
                        }, function(e) {});
                    }
                }
            };
            n.default = u;
        }).call(this, t(1).default, t(2).default);
    },
    1898: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1899), i = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = i.a;
    },
    1899: function(e, n, t) {}
}, [ [ 1892, "common/runtime", "common/vendor" ] ] ]);