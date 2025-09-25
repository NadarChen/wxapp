(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/find/shakeList/shakeList" ], {
    1088: function(t, e, n) {
        "use strict";
        (function(t, e) {
            var i = n(4);
            n(26), i(n(25));
            var o = i(n(1089));
            t.__webpack_require_UNI_MP_PLUGIN__ = n, e(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    1089: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(1090), o = n(1092);
        for (var a in o) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(a);
        n(1094);
        var r = n(33), s = Object(r.default)(o.default, i.render, i.staticRenderFns, !1, null, "bd9c8448", null, !1, i.components, void 0);
        s.options.__file = "pages/find/shakeList/shakeList.vue", e.default = s.exports;
    },
    1090: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(1091);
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
    1091: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return a;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {});
        var i = function() {
            this.$createElement;
            this._self._c;
        }, o = !1, a = [];
        i._withStripped = !0;
    },
    1092: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(1093), o = n.n(i);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(a);
        e.default = o.a;
    },
    1093: function(t, e, n) {
        "use strict";
        (function(t, n) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var i = {
                data: function() {
                    return {
                        shakeList: [],
                        querySta: !1,
                        currentPage: 1,
                        pageSize: 4,
                        pageTotal: 0,
                        innerAudioContextTemp: "",
                        shakeCount: 0,
                        shakeCount_temp: 0,
                        isShow: !1,
                        cityCode: ""
                    };
                },
                watch: {},
                mounted: function() {},
                onShow: function() {
                    this.isShow = !0, this.shakeFun();
                },
                methods: {
                    fnPlayVoice: function() {
                        this.innerAudioContextTemp && this.innerAudioContextTemp.destroy();
                        var e = t.createInnerAudioContext();
                        this.innerAudioContextTemp = e, e.autoplay = !0, e.src = this.$baseImgSrc + "/static/voice/5018.mp3", 
                        e.onPlay(function() {}), e.onError(function(t) {});
                    },
                    shakeFun: function() {
                        var t = !0, e = 0, i = this;
                        n.onAccelerometerChange(function(n) {
                            i.isShow && (1 < n.x && 1 < n.y && (e++, setTimeout(function() {
                                e = 0;
                            }, 2e3)), 0 < n.z && 1 < n.y && (e++, setTimeout(function() {
                                e = 0;
                            }, 2e3)), 2 == e && t && (t = !1, i.fnPlayVoice(), i.fnQueryJobList(), setTimeout(function() {
                                e = 0, t = !0;
                            }, 2e3)));
                        });
                    },
                    fnQueryJobList: function() {
                        var t = this;
                        this.querySta || (this.querySta = !0, t.$appRequest.post({
                            data: {
                                method: "jy202_hrm101",
                                pageNumber: t.currentPage,
                                pageSize: t.pageSize,
                                acb215: this.cityCode ? this.cityCode : "5300"
                            },
                            loadStyle: !0
                        }).then(function(e) {
                            var n = this;
                            if (t.querySta = !1, e.serviceSuccess) {
                                var i = e.data.pageBean;
                                t.pageTotal = i.total;
                                var o = i.list;
                                o && o.length > 0 ? (t.showNone = !1, o.forEach(function(t, e) {
                                    t.slary = n.$utils.formatSalary(t.acb21l, t.acb21h), t.acb214_desc && "null" != t.acb214_desc ? (t.tags = t.acb214_desc.split(","), 
                                    t.tags.length > 4 && (t.tags = t.tags.splice(0, 4))) : t.tags = [ "福利面议" ];
                                }), t.shakeList = o, t.currentPage++) : t.$utils.showToast("没有更多数据了");
                            } else this.$utils.showToast(e.errors[0].msg);
                        }));
                    },
                    fnToJobDetal: function(e) {
                        var n = e.acb210;
                        t.navigateTo({
                            url: "/pages/find/jobDetail/jobDetail?acb210=" + n
                        });
                    }
                },
                onHide: function() {
                    this.isShow = !1, t.offAccelerometerChange(), t.stopAccelerometer();
                },
                onLoad: function(t) {
                    this.cityCode = t.cityCode, this.fnQueryJobList();
                }
            };
            e.default = i;
        }).call(this, n(2).default, n(1).default);
    },
    1094: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(1095), o = n.n(i);
        for (var a in i) [ "default" ].indexOf(a) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(a);
        e.default = o.a;
    },
    1095: function(t, e, n) {}
}, [ [ 1088, "common/runtime", "common/vendor" ] ] ]);