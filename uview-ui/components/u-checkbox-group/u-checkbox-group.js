(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-checkbox-group/u-checkbox-group" ], {
    3481: function(e, n, t) {
        "use strict";
        t.r(n);
        var u = t(3482), o = t(3484);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        t(3486);
        var c = t(33), i = Object(c.default)(o.default, u.render, u.staticRenderFns, !1, null, "703eade0", null, !1, u.components, void 0);
        i.options.__file = "uview-ui/components/u-checkbox-group/u-checkbox-group.vue", 
        n.default = i.exports;
    },
    3482: function(e, n, t) {
        "use strict";
        t.r(n);
        var u = t(3483);
        t.d(n, "render", function() {
            return u.render;
        }), t.d(n, "staticRenderFns", function() {
            return u.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return u.recyclableRender;
        }), t.d(n, "components", function() {
            return u.components;
        });
    },
    3483: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return u;
        }), t.d(n, "staticRenderFns", function() {
            return r;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {});
        var u = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, r = [];
        u._withStripped = !0;
    },
    3484: function(e, n, t) {
        "use strict";
        t.r(n);
        var u = t(3485), o = t.n(u);
        for (var r in u) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return u[e];
            });
        }(r);
        n.default = o.a;
    },
    3485: function(e, n, t) {
        "use strict";
        var u = t(4);
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var o = {
            name: "u-checkbox-group",
            mixins: [ u(t(3206)).default ],
            props: {
                max: {
                    type: [ Number, String ],
                    default: 999
                },
                disabled: {
                    type: Boolean,
                    default: !1
                },
                name: {
                    type: [ Boolean, String ],
                    default: ""
                },
                labelDisabled: {
                    type: Boolean,
                    default: !1
                },
                shape: {
                    type: String,
                    default: "square"
                },
                activeColor: {
                    type: String,
                    default: "#2979ff"
                },
                size: {
                    type: [ String, Number ],
                    default: 34
                },
                width: {
                    type: String,
                    default: "auto"
                },
                wrap: {
                    type: Boolean,
                    default: !1
                },
                iconSize: {
                    type: [ String, Number ],
                    default: 20
                }
            },
            data: function() {
                return {};
            },
            created: function() {
                this.children = [];
            },
            methods: {
                emitEvent: function() {
                    var e = this, n = [];
                    this.children.map(function(e) {
                        e.value && n.push(e.name);
                    }), this.$emit("change", n), setTimeout(function() {
                        e.dispatch("u-form-item", "on-form-change", n);
                    }, 60);
                }
            }
        };
        n.default = o;
    },
    3486: function(e, n, t) {
        "use strict";
        t.r(n);
        var u = t(3487), o = t.n(u);
        for (var r in u) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return u[e];
            });
        }(r);
        n.default = o.a;
    },
    3487: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-checkbox-group/u-checkbox-group-create-component", {
    "uview-ui/components/u-checkbox-group/u-checkbox-group-create-component": function(e, n, t) {
        t("2").createComponent(t(3481));
    }
}, [ [ "uview-ui/components/u-checkbox-group/u-checkbox-group-create-component" ] ] ]);