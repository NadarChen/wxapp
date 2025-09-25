(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/teacher/home/index" ], {
    518: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var c = r(t(519));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(c.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    519: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(520), c = t(522);
        for (var u in c) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return c[e];
            });
        }(u);
        t(524);
        var i = t(33), o = Object(i.default)(c.default, r.render, r.staticRenderFns, !1, null, "4ccaaec2", null, !1, r.components, void 0);
        o.options.__file = "pagesJs/teacher/home/index.vue", n.default = o.exports;
    },
    520: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(521);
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
    521: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return c;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, u = [];
        r._withStripped = !0;
    },
    522: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(523), c = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = c.a;
    },
    523: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        isEnter: 0,
                        headSrc01: this.$baseImgTwoSrc + "/images/role_img_teacher01@3x.png",
                        headSrc02: this.$baseImgTwoSrc + "/images/role_img_student@3x-28.png"
                    };
                },
                methods: {
                    studentPage: function() {
                        e.removeStorageSync("roleObj"), this.$utils.reLaunch("/pagesJs/student/home/index");
                    },
                    tearcherPage: function() {
                        e.removeStorageSync("roleObj"), this.$utils.reLaunch("/pagesJs/teacher/home/home");
                    }
                }
            };
            n.default = t;
        }).call(this, t(2).default);
    },
    524: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(525), c = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = c.a;
    },
    525: function(e, n, t) {}
}, [ [ 518, "common/runtime", "common/vendor" ] ] ]);