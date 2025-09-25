(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/jobAgency/dispatchWork" ], {
    2732: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var o = n(4);
            n(26), o(n(25));
            var i = o(n(2733));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(i.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2733: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2734), i = n(2736);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(a);
        n(2738);
        var r = n(33), s = Object(r.default)(i.default, o.render, o.staticRenderFns, !1, null, "387f396d", null, !1, o.components, void 0);
        s.options.__file = "pagesLhyg/community/jobAgency/dispatchWork.vue", t.default = s.exports;
    },
    2734: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2735);
        n.d(t, "render", function() {
            return o.render;
        }), n.d(t, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return o.recyclableRender;
        }), n.d(t, "components", function() {
            return o.components;
        });
    },
    2735: function(e, t, n) {
        "use strict";
        var o;
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return a;
        }), n.d(t, "components", function() {
            return o;
        });
        try {
            o = {
                uSearch: function() {
                    return n.e("uview-ui/components/u-search/u-search").then(n.bind(null, 3241));
                },
                uTabs: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-tabs/u-tabs") ]).then(n.bind(null, 3404));
                },
                ytNone: function() {
                    return n.e("components/yt-none/yt-none").then(n.bind(null, 3355));
                },
                uModal: function() {
                    return n.e("uview-ui/components/u-modal/u-modal").then(n.bind(null, 3159));
                },
                uCheckboxGroup: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-checkbox-group/u-checkbox-group") ]).then(n.bind(null, 3481));
                },
                uCheckbox: function() {
                    return n.e("uview-ui/components/u-checkbox/u-checkbox").then(n.bind(null, 3269));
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
        }, a = !1, r = [];
        i._withStripped = !0;
    },
    2736: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2737), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    2737: function(e, t, n) {
        "use strict";
        (function(e) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = o(n(11));
            function a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, o);
                }
                return n;
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? a(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        bcb2p0: "",
                        userInfo: {},
                        jobInfo: {},
                        keyword: "",
                        scrollTopDistance: 0,
                        noData: !1,
                        list: [],
                        pages: 0,
                        pageSize: 10,
                        pageNumber: 1,
                        tabList: [ {
                            name: "已派工"
                        } ],
                        current: 0,
                        modalShow: !1,
                        noDataAll: !1,
                        pagesAll: 0,
                        pageSizeAll: 10,
                        pageNumberAll: 1,
                        disWorkList: []
                    };
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), "2" == this.userInfo.bcb01d && (this.bcb2p0 = this.userInfo.bcb2p0);
                    var n = JSON.parse(decodeURIComponent(t.item));
                    this.jobInfo = n, this.getElementPosition();
                },
                onShow: function() {
                    this.getData();
                },
                methods: {
                    init: function() {
                        this.pages = 0, this.pageNumber = 1, this.list = [], this.getData();
                    },
                    getElementPosition: function() {
                        var t = this;
                        e.createSelectorQuery().in(this).select("#scroll").boundingClientRect(function(e) {
                            e && (t.scrollTopDistance = e.top);
                        }).exec();
                    },
                    getData: function() {
                        var e = this, t = {
                            method: "jy221_flex145",
                            pageNumber: this.pageNumber,
                            pageSize: this.pageSize,
                            acb2a0: this.jobInfo.acb2a0,
                            aac003: this.keyword,
                            aae100: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: r({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t) {
                                if (1 == e.pageNumber && 0 == t.pageBean.total) return void (e.noData = !0);
                                e.noData = !1, e.pages = t.pageBean.pages, e.list = e.list.concat(t.pageBean.list), 
                                e.pageNumber++;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        });
                    },
                    handleScroll: function() {
                        this.pageNumber > this.pages ? this.$utils.showToast("没有更多了~") : this.getData();
                    },
                    handleSearch: function() {
                        this.init();
                    },
                    tabChange: function(e) {},
                    initAll: function() {
                        this.pagesAll = 0, this.pageNumberAll = 1, this.disWorkList = [], this.handleOk();
                    },
                    handleOk: function() {
                        var e = this, t = {
                            method: "jy221_flex132",
                            pageNumber: this.pageNumberAll,
                            pageSize: this.pageSizeAll,
                            bcb2n0: this.userInfo.bcb2n0,
                            bcb01d: this.userInfo.bcb01d,
                            bcb2p0: this.bcb2p0,
                            aae100: "1",
                            paginationModel: "mostCount"
                        };
                        this.$appRequest.post({
                            data: r({}, t),
                            loadStyle: !0
                        }).then(function(t) {
                            if (t) {
                                if (1 == e.pageNumberAll && 0 == t.pageBean.total) return void (e.noDataAll = !0);
                                e.noDataAll = !1, e.pagesAll = t.pageBean.pages, e.disWorkList = e.disWorkList.concat(t.pageBean.list), 
                                e.pageNumberAll++;
                            } else -1 == t.code && e.$utils.showToast(t.message);
                        }), this.modalShow = !0;
                    },
                    handleScrollModal: function() {
                        this.pageNumberAll > this.pagesAll ? this.$utils.showToast("没有更多了~") : this.handleOk();
                    },
                    confirm: function() {
                        var e = this, t = this.disWorkList.filter(function(e) {
                            return e.checked;
                        });
                        if (0 == t.length) return this.$utils.showToast("请选择至少一条数据！"), void this.$refs.uModal.clearLoading();
                        var n = {
                            method: "jy221_flex137",
                            cc40ListJson: t,
                            acb2b3: this.jobInfo.aab001,
                            acb2b4: this.jobInfo.aab004,
                            acb2a0: this.jobInfo.acb2a0,
                            acb213: this.jobInfo.acb213
                        };
                        this.$appRequest.post({
                            data: r({}, n),
                            loadStyle: !0
                        }).then(function(t) {
                            -1 == t.code ? (e.$utils.showToast(t.message), e.$refs.uModal.clearLoading()) : (e.$utils.showToast("保存成功"), 
                            e.modalShow = !1);
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    2738: function(e, t, n) {
        "use strict";
        n.r(t);
        var o = n(2739), i = n.n(o);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        t.default = i.a;
    },
    2739: function(e, t, n) {}
}, [ [ 2732, "common/runtime", "common/vendor" ] ] ]);