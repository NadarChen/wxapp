(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/personalCenter" ], {
    2684: function(n, e, t) {
        "use strict";
        (function(n, e) {
            var i = t(4);
            t(26), i(t(25));
            var o = i(t(2685));
            n.__webpack_require_UNI_MP_PLUGIN__ = t, e(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    2685: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2686), o = t(2688);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return o[n];
            });
        }(r);
        t(2690);
        var s = t(33), a = Object(s.default)(o.default, i.render, i.staticRenderFns, !1, null, "7ec5652a", null, !1, i.components, void 0);
        a.options.__file = "pagesLhyg/community/personalCenter.vue", e.default = a.exports;
    },
    2686: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2687);
        t.d(e, "render", function() {
            return i.render;
        }), t.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), t.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), t.d(e, "components", function() {
            return i.components;
        });
    },
    2687: function(n, e, t) {
        "use strict";
        var i;
        t.r(e), t.d(e, "render", function() {
            return o;
        }), t.d(e, "staticRenderFns", function() {
            return s;
        }), t.d(e, "recyclableRender", function() {
            return r;
        }), t.d(e, "components", function() {
            return i;
        });
        try {
            i = {
                backIndex: function() {
                    return t.e("components/backIndex/backIndex").then(t.bind(null, 3397));
                },
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                },
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                },
                tabBarXflIndex: function() {
                    return t.e("components/tabBar-xflIndex/tabBar-xflIndex").then(t.bind(null, 3758));
                }
            };
        } catch (n) {
            if (-1 === n.message.indexOf("Cannot find module") || -1 === n.message.indexOf(".vue")) throw n;
            console.error(n.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, s = [];
        o._withStripped = !0;
    },
    2688: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2689), o = t.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return i[n];
            });
        }(r);
        e.default = o.a;
    },
    2689: function(n, e, t) {
        "use strict";
        (function(n) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var t = {
                data: function() {
                    return {
                        identity: "",
                        userTitle: "",
                        baseImgUrl: this.$baseImgSrc,
                        baseInfo: {},
                        list: [],
                        navList1: [ {
                            name: "社区信息维护",
                            icon: "/lhygStatic/images/personCenter/ic_feedback.png",
                            url: "/pagesLhyg/community/communityInfo"
                        }, {
                            name: "基地信息管理",
                            icon: "/lhygStatic/images/personCenter/ic_collect.png",
                            url: "/pagesLhyg/community/baseInfo/list"
                        }, {
                            name: "岗位代发",
                            icon: "/static/images/personCenter/icon_myResume.png",
                            url: "/pagesLhyg/community/jobAgency/list"
                        }, {
                            name: "人员管理",
                            icon: "/static/images/personCenter/icon_xinxi.png",
                            url: "/pagesLhyg/community/staff/list"
                        }, {
                            name: "考勤管理",
                            icon: "/static/images/deliver_record.png",
                            url: "/pagesLhyg/community/attendance/list"
                        } ],
                        navList2: [ {
                            name: "岗位代发",
                            icon: "/static/images/personCenter/icon_myResume.png",
                            url: "/pagesLhyg/community/jobAgency/list"
                        }, {
                            name: "务工人员管理",
                            icon: "/static/images/personCenter/icon_xinxi.png",
                            url: "/pagesLhyg/community/staff/list"
                        }, {
                            name: "考勤管理",
                            icon: "/static/images/deliver_record.png",
                            url: "/pagesLhyg/community/attendance/list"
                        } ],
                        navList3: [ {
                            name: "我的投递",
                            icon: "/static/images/personCenter/icon_xinxi.png",
                            url: "/pagesLhyg/community/myDelivery/list"
                        }, {
                            name: "求职意向维护",
                            icon: "/static/images/personCenter/icon_myResume.png",
                            url: "/pagesLhyg/community/jobIntention"
                        }, {
                            name: "考勤管理",
                            icon: "/static/images/deliver_record.png",
                            url: "/pagesLhyg/community/attendance/attendanceAdd"
                        } ]
                    };
                },
                onLoad: function(e) {
                    this.identity = e.identity, this.baseInfo = n.getStorageSync("userInfo"), this.init();
                },
                methods: {
                    init: function() {
                        "1" == this.identity ? (this.list = this.navList1, this.userTitle = "社区管理员") : "2" == this.identity ? (this.list = this.navList2, 
                        this.userTitle = "基地组长") : "3" == this.identity && (this.list = this.navList3, this.userTitle = this.baseInfo.aac003);
                    },
                    toOtherPage: function(e) {
                        e.url ? n.navigateTo({
                            url: e.url
                        }) : this.$utils.showToast("开发中，敬请期待！");
                    }
                }
            };
            e.default = t;
        }).call(this, t(2).default);
    },
    2690: function(n, e, t) {
        "use strict";
        t.r(e);
        var i = t(2691), o = t.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(n) {
            t.d(e, n, function() {
                return i[n];
            });
        }(r);
        e.default = o.a;
    },
    2691: function(n, e, t) {}
}, [ [ 2684, "common/runtime", "common/vendor" ] ] ]);