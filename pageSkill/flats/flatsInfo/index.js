(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/flats/flatsInfo/index" ], {
    3060: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var r = n(4);
            n(26), r(n(25));
            var a = r(n(3061));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(a.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    3061: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3062), a = n(3064);
        for (var o in a) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return a[e];
            });
        }(o);
        n(3066);
        var c = n(33), i = Object(c.default)(a.default, r.render, r.staticRenderFns, !1, null, "0c4c290b", null, !1, r.components, void 0);
        i.options.__file = "pageSkill/flats/flatsInfo/index.vue", t.default = i.exports;
    },
    3062: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3063);
        n.d(t, "render", function() {
            return r.render;
        }), n.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(t, "components", function() {
            return r.components;
        });
    },
    3063: function(e, t, n) {
        "use strict";
        var r;
        n.r(t), n.d(t, "render", function() {
            return a;
        }), n.d(t, "staticRenderFns", function() {
            return c;
        }), n.d(t, "recyclableRender", function() {
            return o;
        }), n.d(t, "components", function() {
            return r;
        });
        try {
            r = {
                uIcon: function() {
                    return n.e("uview-ui/components/u-icon/u-icon").then(n.bind(null, 3180));
                },
                customBar: function() {
                    return n.e("components/custom-bar/custom-bar").then(n.bind(null, 3779));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var a = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, c = [];
        a._withStripped = !0;
    },
    3064: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3065), a = n.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = a.a;
    },
    3065: function(e, t, n) {
        "use strict";
        (function(e) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var a = r(n(11)), o = n(1110);
            function c(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, r);
                }
                return n;
            }
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(n), !0).forEach(function(t) {
                        (0, a.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        mybg: o.examPlan.mybg,
                        avatar: o.examPlan.avatar,
                        flats: "",
                        roleObject: {},
                        roleObj: {},
                        info: {},
                        list: [ {
                            pathUrl: "/pageSkill/flats/flatsInfo/flatsInfo",
                            label: "机构信息",
                            icon: o.examPlan.myIcon1
                        } ]
                    };
                },
                onLoad: function() {
                    switch (this.roleObj = e.getStorageSync("roleObj"), this.getDetail(), this.roleObject.id) {
                      case "1":
                        this.flats = o.examPlan.ddyIco;
                        break;

                      case "2":
                        this.flats = o.examPlan.kwryIco;
                        break;

                      case "3":
                        this.flats = o.examPlan.kpyIco;
                        break;

                      case "4":
                        this.flats = o.examPlan.wbddyIco;
                        break;

                      case "5":
                        this.flats = o.examPlan.jkyIco;
                        break;

                      case "6":
                        this.flats = o.examPlan.ksIco;
                        break;

                      default:
                        this.flats = o.examPlan.flats;
                    }
                },
                methods: {
                    changeUser: function() {
                        e.reLaunch({
                            url: "/pageSkill/examinee/chooseRole"
                        });
                    },
                    getDetail: function(e) {
                        var t = this, n = {
                            bdz009: this.roleObj.orgCode
                        };
                        this.$appRequest.post({
                            url: o.reqPrefix + "/sa/skillPlan/detailUnitInfo",
                            data: i({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            0 == e.appcode && (t.info = e.data);
                        });
                    },
                    toPath: function(t) {
                        e.navigateTo({
                            url: "".concat(t.pathUrl, "?info=").concat(encodeURIComponent(JSON.stringify(this.info)))
                        });
                    }
                }
            };
            t.default = s;
        }).call(this, n(2).default);
    },
    3066: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3067), a = n.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(o);
        t.default = a.a;
    },
    3067: function(e, t, n) {}
}, [ [ 3060, "common/runtime", "common/vendor" ] ] ]);