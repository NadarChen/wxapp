(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/student/my/messageDetails" ], {
    358: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var o = r(t(359));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(o.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    359: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(360), o = t(362);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(a);
        t(364);
        var u = t(33), i = Object(u.default)(o.default, r.render, r.staticRenderFns, !1, null, "4d3ce92a", null, !1, r.components, void 0);
        i.options.__file = "pagesJs/student/my/messageDetails.vue", n.default = i.exports;
    },
    360: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(361);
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
    361: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return a;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, a = [];
        r._withStripped = !0;
    },
    362: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(363), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    363: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var r = {
            data: function() {
                return {
                    bae111: "",
                    form: {}
                };
            },
            onLoad: function(e) {
                e.bae111 && (this.bae111 = e.bae111, this.showPage());
            },
            methods: {
                showPage: function() {
                    var e = this;
                    console.log(this.bae111, "this.bae111"), this.$appRequest.post({
                        url: "/app-api/approval/message/getById",
                        data: {
                            bae111: this.bae111
                        },
                        loadStyle: !0,
                        headToken: !0
                    }).then(function(n) {
                        console.log(n, "res----------------------------------"), "0" === n.appcode && (e.form = n.data, 
                        console.log(e.form, "this.form----------------------------------"));
                    });
                }
            }
        };
        n.default = r;
    },
    364: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(365), o = t.n(r);
        for (var a in r) [ "default" ].indexOf(a) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(a);
        n.default = o.a;
    },
    365: function(e, n, t) {}
}, [ [ 358, "common/runtime", "common/vendor" ] ] ]);