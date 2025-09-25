require("../common/vendor.js"), (global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/personPages/humanResources/humanResources" ], {
    1668: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(1669));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1669: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1670), o = t(1672);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(1674);
        var i = t(33), s = Object(i.default)(o.default, r.render, r.staticRenderFns, !1, null, "71f842a6", null, !1, r.components, void 0);
        s.options.__file = "pages/personPages/humanResources/humanResources.vue", n.default = s.exports;
    },
    1670: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1671);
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
    1671: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return i;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uInput: function() {
                    return Promise.all([ t.e("common/vendor"), t.e("uview-ui/components/u-input/u-input") ]).then(t.bind(null, 3210));
                },
                ytNone: function() {
                    return t.e("components/yt-none/yt-none").then(t.bind(null, 3355));
                },
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, i = [];
        o._withStripped = !0;
    },
    1672: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1673), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1673: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var r = {
            onLoad: function() {
                this.fnQueryOrgList();
            },
            data: function() {
                return {
                    baseImgUrl: this.$baseImgSrc,
                    keyword: "",
                    orgList: [],
                    currentPage: 1,
                    pageSize: 8,
                    pageTotal: 0
                };
            },
            methods: {
                fnQueryOrgList: function() {
                    var e = this;
                    this.$appRequest.post({
                        url: e.$host + "/frontRestService/frontBcpDataRestService/getBcpData",
                        data: {
                            method: "queryAgencyListForPerson",
                            aab004: e.keyword,
                            start: e.currentPage,
                            rows: e.pageSize
                        },
                        loadStyle: !0
                    }).then(function(n) {
                        if (n.data && n.data.resultData) {
                            var t = n.data.resultData;
                            if ("1" != t.code) return void e.$utils.commonTipsModel(t.message);
                            e.pageTotal = t.data.pageTotal;
                            var r = JSON.parse(t.data.agencyList).list;
                            r && r.length > 0 && (r.forEach(function(n, t) {
                                if (n.portrait && "null" != n.portrait) {
                                    var r = n.portrait.substr(n.portrait.indexOf("=") + 1, n.portrait.length);
                                    n.logo = e.$downLoadImgSrc + "?fileId=" + r;
                                } else n.logo = e.baseImgUrl + "/static/images/company.png";
                            }), e.orgList = e.orgList.concat(r), e.currentPage++), 0 === r.length ? e.showNone = !0 : e.showNone = !1;
                        }
                    });
                },
                changeKey: function() {
                    this.orgList = [], this.currentPage = 1, this.pageTotal = 0, this.fnQueryOrgList();
                },
                addMore: function() {
                    this.currentPage > this.pageTotal ? this.$utils.commonTipsModel("没有更多数据了") : this.fnQueryOrgList();
                },
                fnToDetail: function(e) {
                    this.$utils.navigateTo("/pages/personPages/humanResourcesDetail/humanResourcesDetail?ab01=" + encodeURIComponent(JSON.stringify(e)));
                }
            }
        };
        n.default = r;
    },
    1674: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(1675), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    1675: function(e, n, t) {}
}, [ [ 1668, "common/runtime", "common/vendor" ] ] ]);