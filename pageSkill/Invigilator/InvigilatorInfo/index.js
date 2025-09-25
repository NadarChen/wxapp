(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pageSkill/Invigilator/InvigilatorInfo/index" ], {
    3100: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var r = n(4);
            n(26), r(n(25));
            var o = r(n(3101));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    3101: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3102), o = n(3104);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(a);
        n(3106);
        var c = n(33), i = Object(c.default)(o.default, r.render, r.staticRenderFns, !1, null, "eb7b6032", null, !1, r.components, void 0);
        i.options.__file = "pageSkill/Invigilator/InvigilatorInfo/index.vue", t.default = i.exports;
    },
    3102: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3103);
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
    3103: function(e, t, n) {
        "use strict";
        var r;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return c;
        }), n.d(t, "recyclableRender", function() {
            return a;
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
        var o = function() {
            this.$createElement;
            this._self._c;
        }, a = !1, c = [];
        o._withStripped = !0;
    },
    3104: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3105), o = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(a);
        t.default = o.a;
    },
    3105: function(e, t, n) {
        "use strict";
        (function(e) {
            var r = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = r(n(11)), a = n(1110);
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
                        (0, o.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var l = {
                data: function() {
                    return {
                        mybg: a.examPlan.mybg,
                        avatar: a.examPlan.avatar,
                        flats: "",
                        roleObject: {},
                        roleObj: {},
                        list: [ {
                            pathUrl: "/pageSkill/Invigilator/InvigilatorInfo/myInfo",
                            label: "个人信息",
                            icon: a.examPlan.myIcon1
                        } ]
                    };
                },
                onLoad: function() {
                    switch (this.roleObj = e.getStorageSync("roleObj"), this.roleObject = e.getStorageSync("roleObject"), 
                    this.getDetail(), this.roleObject.id) {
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
                    getDetail: function(e) {
                        var t = this, n = {
                            bdc032: this.roleObj.personCode,
                            userCode: this.roleObj.userCode
                        };
                        this.$appRequest.post({
                            url: a.reqPrefix + "/sa/skillPlan/proctorInfoDetail",
                            data: i({}, n),
                            loadStyle: !0
                        }).then(function(e) {
                            console.log(e, "监考员详情"), 0 == e.appcode && (t.info = e.data);
                        });
                    },
                    toPath: function(t) {
                        e.navigateTo({
                            url: "".concat(t.pathUrl, "?info=").concat(encodeURIComponent(JSON.stringify(this.info)))
                        });
                    }
                }
            };
            t.default = l;
        }).call(this, n(2).default);
    },
    3106: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(3107), o = n.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(a);
        t.default = o.a;
    },
    3107: function(e, t, n) {}
}, [ [ 3100, "common/runtime", "common/vendor" ] ] ]);