(global.webpackJsonp = global.webpackJsonp || []).push([ [ "components/custom-bar/custom-bar" ], {
    3779: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(3780), n = a(3782);
        for (var i in n) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return n[e];
            });
        }(i);
        a(3784);
        var o = a(33), l = Object(o.default)(n.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        l.options.__file = "components/custom-bar/custom-bar.vue", t.default = l.exports;
    },
    3780: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(3781);
        a.d(t, "render", function() {
            return r.render;
        }), a.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), a.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), a.d(t, "components", function() {
            return r.components;
        });
    },
    3781: function(e, t, a) {
        "use strict";
        a.r(t), a.d(t, "render", function() {
            return r;
        }), a.d(t, "staticRenderFns", function() {
            return i;
        }), a.d(t, "recyclableRender", function() {
            return n;
        }), a.d(t, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, n = !1, i = [];
        r._withStripped = !0;
    },
    3782: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(3783), n = a.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(i);
        t.default = n.a;
    },
    3783: function(e, t, a) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var r = a(1110), n = {
                props: {
                    selected: {
                        type: Number,
                        default: 0,
                        require: !0
                    },
                    from: {
                        type: Number,
                        default: 0
                    }
                },
                data: function() {
                    return {
                        color: "#a6a6a6",
                        selectedColor: "#054ae3",
                        list: [],
                        list1: [ {
                            text: "首页",
                            pagePath: "/pageSkill/examinee/examineeHome/index",
                            icon: "home",
                            imageUrl: r.tabbar.bar1,
                            CimageUrl: r.tabbar.bar2
                        }, {
                            text: "考试计划",
                            pagePath: "/pageSkill/examinee/examPlan/index",
                            icon: "list",
                            imageUrl: r.tabbar.bar3,
                            CimageUrl: r.tabbar.bar4
                        }, {
                            text: "我的",
                            pagePath: "/pageSkill/examinee/myInfo/index",
                            icon: "person",
                            imageUrl: r.tabbar.bar5,
                            CimageUrl: r.tabbar.bar6
                        } ],
                        list2: [ {
                            text: "首页",
                            pagePath: "/pageSkill/work/workHome/index",
                            icon: "home",
                            imageUrl: r.tabbar.bar1,
                            CimageUrl: r.tabbar.bar2
                        }, {
                            text: "我的",
                            pagePath: "/pageSkill/work/workInfo/index",
                            icon: "person",
                            imageUrl: r.tabbar.bar5,
                            CimageUrl: r.tabbar.bar6
                        } ],
                        list3: [ {
                            text: "首页",
                            pagePath: "/pageSkill/flats/flatsHome/index",
                            icon: "home",
                            imageUrl: r.tabbar.bar1,
                            CimageUrl: r.tabbar.bar2
                        }, {
                            text: "考试计划",
                            pagePath: "/pageSkill/flats/flatsPlan/index",
                            icon: "list",
                            imageUrl: r.tabbar.bar3,
                            CimageUrl: r.tabbar.bar4
                        }, {
                            text: "我的",
                            pagePath: "/pageSkill/flats/flatsInfo/index",
                            icon: "person",
                            imageUrl: r.tabbar.bar5,
                            CimageUrl: r.tabbar.bar6
                        } ],
                        list4: [ {
                            text: "首页",
                            pagePath: "/pageSkill/Invigilator/InvigilatorHome/index",
                            icon: "home",
                            imageUrl: r.tabbar.bar1,
                            CimageUrl: r.tabbar.bar2
                        }, {
                            text: "我的",
                            pagePath: "/pageSkill/Invigilator/InvigilatorInfo/index",
                            icon: "person",
                            imageUrl: r.tabbar.bar5,
                            CimageUrl: r.tabbar.bar6
                        } ]
                    };
                },
                onReady: function() {
                    switch (console.log(this.from, "from"), this.from) {
                      case 1:
                        this.list = this.list1;
                        break;

                      case 2:
                        this.list = this.list2;
                        break;

                      case 3:
                        this.list = this.list3;
                        break;

                      default:
                        this.list = this.list4;
                    }
                },
                methods: {
                    switchTab: function(t, a) {
                        this.selected != a && e.navigateTo({
                            url: t
                        });
                    }
                }
            };
            t.default = n;
        }).call(this, a(2).default);
    },
    3784: function(e, t, a) {
        "use strict";
        a.r(t);
        var r = a(3785), n = a.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            a.d(t, e, function() {
                return r[e];
            });
        }(i);
        t.default = n.a;
    },
    3785: function(e, t, a) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "components/custom-bar/custom-bar-create-component", {
    "components/custom-bar/custom-bar-create-component": function(e, t, a) {
        a("2").createComponent(a(3779));
    }
}, [ [ "components/custom-bar/custom-bar-create-component" ] ] ]);