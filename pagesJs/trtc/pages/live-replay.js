(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesJs/trtc/pages/live-replay" ], {
    734: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var r = t(4);
            t(26), r(t(25));
            var i = r(t(735));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(i.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    735: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(736), i = t(738);
        for (var o in i) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return i[e];
            });
        }(o);
        t(740);
        var u = t(33), c = Object(u.default)(i.default, r.render, r.staticRenderFns, !1, null, "2d9410ab", null, !1, r.components, void 0);
        c.options.__file = "pagesJs/trtc/pages/live-replay.vue", n.default = c.exports;
    },
    736: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(737);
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
    737: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return o;
        }), t.d(n, "recyclableRender", function() {
            return i;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, o = [];
        r._withStripped = !0;
    },
    738: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(739), i = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = i.a;
    },
    739: function(e, n, t) {
        "use strict";
        (function(e) {
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var t = {
                data: function() {
                    return {
                        videoUrl: "",
                        bde024: "",
                        videoContext: {},
                        isShowTitle: !0
                    };
                },
                onLoad: function(e) {
                    var n = decodeURIComponent(e.videoUrl);
                    this.videoUrl = n.split(";")[2], this.bde024 = n.split(";")[1];
                },
                onReady: function() {
                    this.videoContext = e.createVideoContext("myVideo"), this.videoContext.play();
                },
                methods: {
                    handleFullScreenChange: function(e) {
                        this.isShowTitle = !e.detail.fullScreen;
                    }
                }
            };
            n.default = t;
        }).call(this, t(1).default);
    },
    740: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(741), i = t.n(r);
        for (var o in r) [ "default" ].indexOf(o) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(o);
        n.default = i.a;
    },
    741: function(e, n, t) {}
}, [ [ 734, "common/runtime", "common/vendor" ] ] ]);