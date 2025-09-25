(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-td/u-td" ], {
    3629: function(t, n, e) {
        "use strict";
        e.r(n);
        var r = e(3630), o = e(3632);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(t) {
            e.d(n, t, function() {
                return o[t];
            });
        }(i);
        e(3634);
        var u = e(33), c = Object(u.default)(o.default, r.render, r.staticRenderFns, !1, null, "35ace0c0", null, !1, r.components, void 0);
        c.options.__file = "uview-ui/components/u-td/u-td.vue", n.default = c.exports;
    },
    3630: function(t, n, e) {
        "use strict";
        e.r(n);
        var r = e(3631);
        e.d(n, "render", function() {
            return r.render;
        }), e.d(n, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), e.d(n, "recyclableRender", function() {
            return r.recyclableRender;
        }), e.d(n, "components", function() {
            return r.components;
        });
    },
    3631: function(t, n, e) {
        "use strict";
        e.r(n), e.d(n, "render", function() {
            return r;
        }), e.d(n, "staticRenderFns", function() {
            return i;
        }), e.d(n, "recyclableRender", function() {
            return o;
        }), e.d(n, "components", function() {});
        var r = function() {
            var t = this, n = (t.$createElement, t._self._c, t.__get_style([ t.tdStyle ]));
            t.$mp.data = Object.assign({}, {
                $root: {
                    s0: n
                }
            });
        }, o = !1, i = [];
        r._withStripped = !0;
    },
    3632: function(t, n, e) {
        "use strict";
        e.r(n);
        var r = e(3633), o = e.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(t) {
            e.d(n, t, function() {
                return r[t];
            });
        }(i);
        n.default = o.a;
    },
    3633: function(t, n, e) {
        "use strict";
        Object.defineProperty(n, "__esModule", {
            value: !0
        }), n.default = void 0;
        var r = {
            name: "u-td",
            props: {
                width: {
                    type: [ Number, String ],
                    default: "auto"
                }
            },
            data: function() {
                return {
                    tdStyle: {}
                };
            },
            created: function() {
                this.parent = !1;
            },
            mounted: function() {
                if (this.parent = this.$u.$parent.call(this, "u-table"), this.parent) {
                    var t = {};
                    "auto" != this.width && (t.flex = "0 0 ".concat(this.width)), t.textAlign = this.parent.align, 
                    t.fontSize = this.parent.fontSize + "rpx", t.padding = this.parent.padding, t.borderBottom = "solid 1px ".concat(this.parent.borderColor), 
                    t.borderRight = "solid 1px ".concat(this.parent.borderColor), t.color = this.parent.color, 
                    this.tdStyle = t;
                }
            }
        };
        n.default = r;
    },
    3634: function(t, n, e) {
        "use strict";
        e.r(n);
        var r = e(3635), o = e.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(t) {
            e.d(n, t, function() {
                return r[t];
            });
        }(i);
        n.default = o.a;
    },
    3635: function(t, n, e) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-td/u-td-create-component", {
    "uview-ui/components/u-td/u-td-create-component": function(t, n, e) {
        e("2").createComponent(e(3629));
    }
}, [ [ "uview-ui/components/u-td/u-td-create-component" ] ] ]);