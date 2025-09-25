(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/shake/shake" ], {
    1080: function(e, n, t) {
        "use strict";
        (function(e, n) {
            var o = t(4);
            t(26), o(t(25));
            var i = o(t(1081));
            e.__webpack_require_UNI_MP_PLUGIN__ = t, n(i.default);
        }).call(this, t(1).default, t(2).createPage);
    },
    1081: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1082), i = t(1084);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return i[e];
            });
        }(r);
        t(1086);
        var c = t(33), u = Object(c.default)(i.default, o.render, o.staticRenderFns, !1, null, "2a06fc60", null, !1, o.components, void 0);
        u.options.__file = "pages/find/shake/shake.vue", n.default = u.exports;
    },
    1082: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1083);
        t.d(n, "render", function() {
            return o.render;
        }), t.d(n, "staticRenderFns", function() {
            return o.staticRenderFns;
        }), t.d(n, "recyclableRender", function() {
            return o.recyclableRender;
        }), t.d(n, "components", function() {
            return o.components;
        });
    },
    1083: function(e, n, t) {
        "use strict";
        var o;
        t.r(n), t.d(n, "render", function() {
            return i;
        }), t.d(n, "staticRenderFns", function() {
            return c;
        }), t.d(n, "recyclableRender", function() {
            return r;
        }), t.d(n, "components", function() {
            return o;
        });
        try {
            o = {
                uImage: function() {
                    return t.e("uview-ui/components/u-image/u-image").then(t.bind(null, 3145));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var i = function() {
            this.$createElement;
            this._self._c;
        }, r = !1, c = [];
        i._withStripped = !0;
    },
    1084: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1085), i = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = i.a;
    },
    1085: function(e, n, t) {
        "use strict";
        (function(e, o) {
            var i = t(4);
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), n.default = void 0;
            var r = i(t(110)), c = {
                data: function() {
                    return {
                        gifShow: !1,
                        baseImgSrc: this.$baseImgSrc,
                        innerAudioContextTemp: "",
                        cityCode: "22"
                    };
                },
                onShow: function() {
                    this.shakeFun();
                },
                methods: {
                    clickShake: function() {
                        var n = this;
                        setTimeout(function() {
                            n.fnPlayVoice(), setTimeout(function() {
                                e.navigateTo({
                                    url: "/pages/find/shakeList/shakeList?cityCode=" + n.cityCode
                                });
                            }, 1e3);
                        }, 4e3);
                    },
                    fnPlayVoice: function() {
                        this.innerAudioContextTemp && this.innerAudioContextTemp.destroy();
                        var n = e.createInnerAudioContext();
                        this.innerAudioContextTemp = n, n.autoplay = !0, n.src = this.$baseImgSrc + "/static/voice/5018.mp3", 
                        n.onPlay(function() {}), n.onError(function(e) {});
                    },
                    shakeFun: function() {
                        var n = !0, t = 0, i = this;
                        o.onAccelerometerChange(function(o) {
                            1 < o.x && 1 < o.y && (t++, setTimeout(function() {
                                t = 0;
                            }, 2e3)), 0 < o.z && 1 < o.y && (t++, setTimeout(function() {
                                t = 0;
                            }, 2e3)), 2 == t && n && (n = !1, i.fnPlayVoice(), e.navigateTo({
                                url: "/pages/find/shakeList/shakeList?cityCode=" + i.cityCode
                            }));
                        });
                    },
                    fnGetAddrCode: function(e) {
                        var n = this;
                        this.qqMap.reverseGeocoder({
                            location: e,
                            success: function(e) {
                                n.cityCode = e.result.ad_info.adcode;
                            },
                            fail: function(e) {},
                            complete: function(e) {}
                        });
                    }
                },
                onHide: function() {
                    this.isShow = !1, e.offAccelerometerChange(), e.stopAccelerometer();
                },
                onLoad: function(n) {
                    var t = this;
                    this.qqMap = new r.default({
                        key: this.$QQMapKey
                    }), e.getLocation({
                        type: "gcj02",
                        success: function(e) {
                            var n = {
                                latitude: e.latitude,
                                longitude: e.longitude
                            };
                            t.fnGetAddrCode(n);
                        }
                    });
                }
            };
            n.default = c;
        }).call(this, t(2).default, t(1).default);
    },
    1086: function(e, n, t) {
        "use strict";
        t.r(n);
        var o = t(1087), i = t.n(o);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(e) {
            t.d(n, e, function() {
                return o[e];
            });
        }(r);
        n.default = i.a;
    },
    1087: function(e, n, t) {}
}, [ [ 1080, "common/runtime", "common/vendor" ] ] ]);