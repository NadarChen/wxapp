(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-verification-code/u-verification-code" ], {
    3510: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3511), c = n(3513);
        for (var r in c) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return c[e];
            });
        }(r);
        n(3515);
        var o = n(33), u = Object(o.default)(c.default, i.render, i.staticRenderFns, !1, null, "9a6ffd60", null, !1, i.components, void 0);
        u.options.__file = "uview-ui/components/u-verification-code/u-verification-code.vue", 
        t.default = u.exports;
    },
    3511: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3512);
        n.d(t, "render", function() {
            return i.render;
        }), n.d(t, "staticRenderFns", function() {
            return i.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return i.recyclableRender;
        }), n.d(t, "components", function() {
            return i.components;
        });
    },
    3512: function(e, t, n) {
        "use strict";
        n.r(t), n.d(t, "render", function() {
            return i;
        }), n.d(t, "staticRenderFns", function() {
            return r;
        }), n.d(t, "recyclableRender", function() {
            return c;
        }), n.d(t, "components", function() {});
        var i = function() {
            this.$createElement;
            this._self._c;
        }, c = !1, r = [];
        i._withStripped = !0;
    },
    3513: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3514), c = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        t.default = c.a;
    },
    3514: function(e, t, n) {
        "use strict";
        (function(e) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var n = {
                name: "u-verification-code",
                props: {
                    seconds: {
                        type: [ String, Number ],
                        default: 60
                    },
                    startText: {
                        type: String,
                        default: "获取验证码"
                    },
                    changeText: {
                        type: String,
                        default: "X秒重新获取"
                    },
                    endText: {
                        type: String,
                        default: "重新获取"
                    },
                    keepRunning: {
                        type: Boolean,
                        default: !1
                    },
                    uniqueKey: {
                        type: String,
                        default: ""
                    }
                },
                data: function() {
                    return {
                        secNum: this.seconds,
                        timer: null,
                        canGetCode: !0
                    };
                },
                mounted: function() {
                    this.checkKeepRunning();
                },
                watch: {
                    seconds: {
                        immediate: !0,
                        handler: function(e) {
                            this.secNum = e;
                        }
                    }
                },
                methods: {
                    checkKeepRunning: function() {
                        var t = Number(e.getStorageSync(this.uniqueKey + "_$uCountDownTimestamp"));
                        if (!t) return this.changeEvent(this.startText);
                        var n = Math.floor(+new Date() / 1e3);
                        this.keepRunning && t && t > n ? (this.secNum = t - n, e.removeStorageSync(this.uniqueKey + "_$uCountDownTimestamp"), 
                        this.start()) : this.changeEvent(this.startText);
                    },
                    start: function() {
                        var e = this;
                        this.timer && (clearInterval(this.timer), this.timer = null), this.$emit("start"), 
                        this.canGetCode = !1, this.changeEvent(this.changeText.replace(/x|X/, this.secNum)), 
                        this.setTimeToStorage(), this.timer = setInterval(function() {
                            --e.secNum ? e.changeEvent(e.changeText.replace(/x|X/, e.secNum)) : (clearInterval(e.timer), 
                            e.timer = null, e.changeEvent(e.endText), e.secNum = e.seconds, e.$emit("end"), 
                            e.canGetCode = !0);
                        }, 1e3);
                    },
                    reset: function() {
                        this.canGetCode = !0, clearInterval(this.timer), this.secNum = this.seconds, this.changeEvent(this.endText);
                    },
                    changeEvent: function(e) {
                        this.$emit("change", e);
                    },
                    setTimeToStorage: function() {
                        if (this.keepRunning && this.timer && this.secNum > 0 && this.secNum <= this.seconds) {
                            var t = Math.floor(+new Date() / 1e3);
                            e.setStorage({
                                key: this.uniqueKey + "_$uCountDownTimestamp",
                                data: t + Number(this.secNum)
                            });
                        }
                    }
                },
                beforeDestroy: function() {
                    this.setTimeToStorage(), clearTimeout(this.timer), this.timer = null;
                }
            };
            t.default = n;
        }).call(this, n(2).default);
    },
    3515: function(e, t, n) {
        "use strict";
        n.r(t);
        var i = n(3516), c = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            n.d(t, e, function() {
                return i[e];
            });
        }(r);
        t.default = c.a;
    },
    3516: function(e, t, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-verification-code/u-verification-code-create-component", {
    "uview-ui/components/u-verification-code/u-verification-code-create-component": function(e, t, n) {
        n("2").createComponent(n(3510));
    }
}, [ [ "uview-ui/components/u-verification-code/u-verification-code-create-component" ] ] ]);