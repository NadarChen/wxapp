(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/work/workInfo/index" ], {
    3012: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(3013));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    3013: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3014), o = t(3016);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(3018);
        var c = t(33), i = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, "0b690c35", null, !1, r.components, void 0);
        i.options.__file = "pageSkill/work/workInfo/index.vue", n.default = i.exports;
    },
    3014: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3015);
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
    3015: function(e, n, t) {
        "use strict";
        var r;
        t.r(n), t.d(n, "render", function() {
            return o;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return a;
        }), t.d(n, "components", function() {
            return r;
        });
        try {
            r = {
                uIcon: function() {
                    return t.e("uview-ui/components/u-icon/u-icon").then(t.bind(null, 3180));
                },
                customBar: function() {
                    return t.e("components/custom-bar/custom-bar").then(t.bind(null, 3779));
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
        }, a = !1, c = [];
        o._withStripped = !0;
    },
    3016: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3017), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    3017: function(e, n, t) {
        "use strict";
        (function(e) {
            var r = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var o = r(t(11)), a = t(1110);
            function c(e, n) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    n && (r = r.filter(function(n) {
                        return Object.getOwnPropertyDescriptor(e, n).enumerable;
                    })), t.push.apply(t, r);
                }
                return t;
            }
            function i(e) {
                for (var n = 1; n < arguments.length; n++) {
                    var t = null != arguments[n] ? arguments[n] : {};
                    n % 2 ? c(Object(t), !0).forEach(function(n) {
                        (0, o.default)(e, n, t[n]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : c(Object(t)).forEach(function(n) {
                        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                    });
                }
                return e;
            }
            var s = {
                data: function() {
                    return {
                        mybg: a.examPlan.mybg,
                        avatar: a.examPlan.avatar,
                        flats: "",
                        roleObj: {},
                        info: {},
                        list: [ {
                            pathUrl: "/pageSkill/work/workInfo/myInfo",
                            label: "个人信息",
                            icon: a.examPlan.myIcon1
                        } ]
                    };
                },
                onLoad: function() {
                    this.roleObj = e.getStorageSync("roleObject");
                    var n = "";
                    switch (this.roleObj.id) {
                      case "3":
                        n = "/sa/skillPlan/valuatorInfoDetail";
                        break;

                      case "1":
                      case "4":
                        n = "/sa/skillPlan/supervisorInfoDetail";
                        break;

                      default:
                        n = "/sa/skillPlan/examinerWorkInfoDetail";
                    }
                    switch (this.getDetail(n), this.roleObj.id) {
                      case "1":
                        this.flats = a.examPlan.ddyIco;
                        break;

                      case "2":
                        this.flats = a.examPlan.kwryIco;
                        break;

                      case "3":
                        this.flats = a.examPlan.kpyIco;
                        break;

                      case "4":
                        this.flats = a.examPlan.wbddyIco;
                        break;

                      case "5":
                        this.flats = a.examPlan.jkyIco;
                        break;

                      case "6":
                        this.flats = a.examPlan.ksIco;
                        break;

                      default:
                        this.flats = a.examPlan.flats;
                    }
                },
                methods: {
                    changeUser: function() {
                        e.reLaunch({
                            url: "/pageSkill/examinee/chooseRole"
                        });
                    },
                    getDetail: function(n) {
                        var t = this, r = {
                            bdz054: e.getStorageSync("roleObj").personCode,
                            userCode: e.getStorageSync("roleObj").userCode
                        };
                        this.$appRequest.post({
                            url: a.reqPrefix + n,
                            data: i({}, r),
                            loadStyle: !0
                        }).then(function(e) {
                            0 == e.appcode && (t.info = e.data);
                        });
                    },
                    toPath: function(n) {
                        e.navigateTo({
                            url: "".concat(n.pathUrl, "?info=").concat(encodeURIComponent(JSON.stringify(this.info)))
                        });
                    }
                }
            };
            n.default = s;
        }).call(this, t(2).default);
    },
    3018: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3019), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    3019: function(e, n, t) {}
}, [ [ 3012, "common/runtime", "common/vendor" ] ] ]);