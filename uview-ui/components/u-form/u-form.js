(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-form/u-form" ], {
    3194: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3195), o = t(3197);
        for (var u in o) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(u);
        t(3199);
        var i = t(33), f = Object(i.default)(o.default, r.render, r.staticRenderFns, !1, null, "5dd1f800", null, !1, r.components, void 0);
        f.options.__file = "uview-ui/components/u-form/u-form.vue", n.default = f.exports;
    },
    3195: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3196);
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
    3196: function(e, n, t) {
        "use strict";
        t.r(n), t.d(n, "render", function() {
            return r;
        }), t.d(n, "staticRenderFns", function() {
            return u;
        }), t.d(n, "recyclableRender", function() {
            return o;
        }), t.d(n, "components", function() {});
        var r = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, u = [];
        r._withStripped = !0;
    },
    3197: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3198), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    3198: function(e, n, t) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var r = {
            name: "u-form",
            props: {
                model: {
                    type: Object,
                    default: function() {
                        return {};
                    }
                },
                errorType: {
                    type: Array,
                    default: function() {
                        return [ "message", "toast" ];
                    }
                },
                borderBottom: {
                    type: Boolean,
                    default: !0
                },
                labelPosition: {
                    type: String,
                    default: "left"
                },
                labelWidth: {
                    type: [ String, Number ],
                    default: 90
                },
                labelAlign: {
                    type: String,
                    default: "left"
                },
                labelStyle: {
                    type: Object,
                    default: function() {
                        return {};
                    }
                }
            },
            provide: function() {
                return {
                    uForm: this
                };
            },
            data: function() {
                return {
                    rules: {}
                };
            },
            created: function() {
                this.fields = [];
            },
            methods: {
                setRules: function(e) {
                    this.rules = e;
                },
                resetFields: function() {
                    this.fields.map(function(e) {
                        e.resetField();
                    });
                },
                validate: function(e) {
                    var n = this;
                    return new Promise(function(t) {
                        var r = !0, o = 0, u = [];
                        n.fields.map(function(i) {
                            i.validation("", function(i) {
                                i && (r = !1, u.push(i)), ++o === n.fields.length && (t(r), -1 === n.errorType.indexOf("none") && n.errorType.indexOf("toast") >= 0 && u.length && n.$u.toast(u[0]), 
                                "function" == typeof e && e(r));
                            });
                        });
                    });
                }
            }
        };
        n.default = r;
    },
    3199: function(e, n, t) {
        "use strict";
        t.r(n);
        var r = t(3200), o = t.n(r);
        for (var u in r) [ "default" ].indexOf(u) < 0 && function(e) {
            t.d(n, e, function() {
                return r[e];
            });
        }(u);
        n.default = o.a;
    },
    3200: function(e, n, t) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-form/u-form-create-component", {
    "uview-ui/components/u-form/u-form-create-component": function(e, n, t) {
        t("2").createComponent(t(3194));
    }
}, [ [ "uview-ui/components/u-form/u-form-create-component" ] ] ]);