(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-sticky/u-sticky" ], {
    3744: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3745), s = n(3747);
        for (var r in s) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return s[t];
            });
        }(r);
        n(3749);
        var o = n(33), c = Object(o.default)(s.default, i.render, i.staticRenderFns, !1, null, "5d41d740", null, !1, i.components, void 0);
        c.options.__file = "uview-ui/components/u-sticky/u-sticky.vue", e.default = c.exports;
    },
    3745: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3746);
        n.d(e, "render", function() {
            return i.render;
        }), n.d(e, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(e, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(e, "components", function() {
            return i.components;
        });
    },
    3746: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return r;
        }), n.d(e, "recyclableRender", function() {
            return s;
        }), n.d(e, "components", function() {});
        var i = function() {
            this.$createElement;
            this._self._c;
        }, s = !1, r = [];
        i._withStripped = !0;
    },
    3747: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3748), s = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = s.a;
    },
    3748: function(t, e, n) {
        "use strict";
        (function(t) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var n = {
                name: "u-sticky",
                props: {
                    offsetTop: {
                        type: [ Number, String ],
                        default: 0
                    },
                    index: {
                        type: [ Number, String ],
                        default: ""
                    },
                    enable: {
                        type: Boolean,
                        default: !0
                    },
                    h5NavHeight: {
                        type: [ Number, String ],
                        default: 44
                    },
                    bgColor: {
                        type: String,
                        default: "#ffffff"
                    },
                    zIndex: {
                        type: [ Number, String ],
                        default: ""
                    }
                },
                data: function() {
                    return {
                        fixed: !1,
                        height: "auto",
                        stickyTop: 0,
                        elClass: this.$u.guid(),
                        left: 0,
                        width: "auto"
                    };
                },
                watch: {
                    offsetTop: function(t) {
                        this.initObserver();
                    },
                    enable: function(t) {
                        0 == t ? (this.fixed = !1, this.disconnectObserver("contentObserver")) : this.initObserver();
                    }
                },
                computed: {
                    uZIndex: function() {
                        return this.zIndex ? this.zIndex : this.$u.zIndex.sticky;
                    }
                },
                mounted: function() {
                    this.initObserver();
                },
                methods: {
                    initObserver: function() {
                        var e = this;
                        this.enable && (this.stickyTop = 0 != this.offsetTop ? t.upx2px(this.offsetTop) : 0, 
                        this.disconnectObserver("contentObserver"), this.$uGetRect("." + this.elClass).then(function(t) {
                            e.height = t.height, e.left = t.left, e.width = t.width, e.$nextTick(function() {
                                e.observeContent();
                            });
                        }));
                    },
                    observeContent: function() {
                        var t = this;
                        this.disconnectObserver("contentObserver");
                        var e = this.createIntersectionObserver({
                            thresholds: [ .95, .98, 1 ]
                        });
                        e.relativeToViewport({
                            top: -this.stickyTop
                        }), e.observe("." + this.elClass, function(e) {
                            t.enable && t.setFixed(e.boundingClientRect.top);
                        }), this.contentObserver = e;
                    },
                    setFixed: function(t) {
                        var e = t < this.stickyTop;
                        e ? this.$emit("fixed", this.index) : this.fixed && this.$emit("unfixed", this.index), 
                        this.fixed = e;
                    },
                    disconnectObserver: function(t) {
                        var e = this[t];
                        e && e.disconnect();
                    }
                },
                beforeDestroy: function() {
                    this.disconnectObserver("contentObserver");
                }
            };
            e.default = n;
        }).call(this, n(2).default);
    },
    3749: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3750), s = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = s.a;
    },
    3750: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-sticky/u-sticky-create-component", {
    "uview-ui/components/u-sticky/u-sticky-create-component": function(t, e, n) {
        n("2").createComponent(n(3744));
    }
}, [ [ "uview-ui/components/u-sticky/u-sticky-create-component" ] ] ]);