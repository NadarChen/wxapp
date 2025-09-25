(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pagesLhyg/community/baseInfo/detail" ], {
    2708: function(e, t, n) {
        "use strict";
        (function(e, t) {
            var r = n(4);
            n(26), r(n(25));
            var o = r(n(2709));
            e.__webpack_require_UNI_MP_PLUGIN__ = n, t(o.default);
        }).call(this, n(1).default, n(2).createPage);
    },
    2709: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2710), o = n(2712);
        for (var i in o) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return o[e];
            });
        }(i);
        n(2714);
        var s = n(33), a = Object(s.default)(o.default, r.render, r.staticRenderFns, !1, null, null, null, !1, r.components, void 0);
        a.options.__file = "pagesLhyg/community/baseInfo/detail.vue", t.default = a.exports;
    },
    2710: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2711);
        n.d(t, "render", function() {
            return r.render;
        }), n.d(t, "staticRenderFns", function() {
            return r.staticRenderFns;
        }), n.d(t, "recyclableRender", function() {
            return r.recyclableRender;
        }), n.d(t, "components", function() {
            return r.components;
        });
    },
    2711: function(e, t, n) {
        "use strict";
        var r;
        n.r(t), n.d(t, "render", function() {
            return o;
        }), n.d(t, "staticRenderFns", function() {
            return s;
        }), n.d(t, "recyclableRender", function() {
            return i;
        }), n.d(t, "components", function() {
            return r;
        });
        try {
            r = {
                uForm: function() {
                    return n.e("uview-ui/components/u-form/u-form").then(n.bind(null, 3194));
                },
                uFormItem: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-form-item/u-form-item") ]).then(n.bind(null, 3201));
                },
                uInput: function() {
                    return Promise.all([ n.e("common/vendor"), n.e("uview-ui/components/u-input/u-input") ]).then(n.bind(null, 3210));
                },
                ytAddressDetail: function() {
                    return n.e("components/yt-address-detail/yt-address-detail").then(n.bind(null, 3711));
                },
                uButton: function() {
                    return n.e("uview-ui/components/u-button/u-button").then(n.bind(null, 3283));
                }
            };
        } catch (e) {
            if (-1 === e.message.indexOf("Cannot find module") || -1 === e.message.indexOf(".vue")) throw e;
            console.error(e.message), console.error("1. 排查组件名称拼写是否正确"), console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"), 
            console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件");
        }
        var o = function() {
            this.$createElement;
            this._self._c;
        }, i = !1, s = [];
        o._withStripped = !0;
    },
    2712: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2713), o = n.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(i);
        t.default = o.a;
    },
    2713: function(e, t, n) {
        "use strict";
        (function(e, r) {
            var o = n(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var i = o(n(11));
            function s(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), n.push.apply(n, r);
                }
                return n;
            }
            function a(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(n), !0).forEach(function(t) {
                        (0, i.default)(e, t, n[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
                    });
                }
                return e;
            }
            var u = {
                data: function() {
                    return {
                        userInfo: {},
                        type: "",
                        bcb2p0: "",
                        labelWidth: 240,
                        form: {
                            bcb01c: "",
                            bcb2n0: "",
                            bcb01a: "",
                            aac041: "",
                            adz228: "",
                            adz227: "",
                            bcb01d: ""
                        },
                        rules: {
                            bcb01c: [ {
                                required: !0,
                                message: "请输入基地名称",
                                trigger: "blur,change"
                            } ],
                            bcb2n0: [ {
                                required: !0,
                                message: "请选择",
                                trigger: "blur,change"
                            } ],
                            aac041: [ {
                                required: !0,
                                message: "请选择详细地址",
                                trigger: "blur,change"
                            } ]
                        },
                        disabled: !1
                    };
                },
                onLoad: function(t) {
                    this.userInfo = e.getStorageSync("userInfo"), this.form.bcb2n0 = this.userInfo.bcb2n0, 
                    this.form.bcb01a = this.userInfo.bcb01a, this.form.bcb01d = this.userInfo.bcb01d, 
                    this.type = t.type;
                    var n = {};
                    1 != this.type && (n = JSON.parse(decodeURIComponent(t.item)), this.form = a({}, n)), 
                    "1" == this.type ? (this.disabled = !1, this.fngetMylocation()) : "2" == this.type ? (this.disabled = !1, 
                    this.bcb2p0 = n.bcb2p0) : (this.disabled = !0, this.bcb2p0 = n.bcb2p0);
                },
                onReady: function() {
                    this.$refs.uForm.setRules(this.rules);
                },
                methods: {
                    saveEvent: function() {
                        var e = this;
                        this.$refs.uForm.validate(function(t) {
                            t && ("1" == e.type ? e.handleAdd() : "2" == e.type && e.handleEdit());
                        });
                    },
                    handleAdd: function() {
                        var t = this, n = a({
                            method: "jy221_flex113",
                            userId: this.userInfo.aac001,
                            username: this.userInfo.aac003
                        }, this.form);
                        this.$appRequest.post({
                            data: a({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            -1 == n.code ? t.$utils.showToast(n.message) : (t.$utils.showToast("新增成功"), e.navigateBack());
                        });
                    },
                    handleEdit: function() {
                        var t = this, n = a({
                            method: "jy221_flex114",
                            bcb2p0: this.bcb2p0
                        }, this.form);
                        this.$appRequest.post({
                            data: a({}, n),
                            loadStyle: !0
                        }).then(function(n) {
                            -1 == n.code ? t.$utils.showToast(n.message) : (t.$utils.showToast("编辑成功"), e.navigateBack());
                        });
                    },
                    fngetMylocation: function() {
                        var e = this;
                        r.getLocation({
                            type: "gcj02",
                            success: function(t) {
                                r.request({
                                    url: "https://apis.map.qq.com/ws/geocoder/v1/?location=" + t.latitude + "," + t.longitude + "&key=" + e.$QQMapKey,
                                    success: function(t) {
                                        e.form.aac041 = t.data.result.address;
                                        var n = t.data.result.ad_info;
                                        e.$forceUpdate(), e.form.adz227 = n.location.lng, e.form.adz228 = n.location.lat;
                                    }
                                });
                            }
                        });
                    },
                    openMap: function() {
                        e.navigateTo({
                            url: "/pagesLhyg/community/baseInfo/editAddress?type=add"
                        });
                    },
                    addressChange: function(e) {
                        this.form.aac041 = e.address, this.form.adz228 = e.latitude, this.form.adz227 = e.longitude;
                    }
                }
            };
            t.default = u;
        }).call(this, n(2).default, n(1).default);
    },
    2714: function(e, t, n) {
        "use strict";
        n.r(t);
        var r = n(2715), o = n.n(r);
        for (var i in r) [ "default" ].indexOf(i) < 0 && function(e) {
            n.d(t, e, function() {
                return r[e];
            });
        }(i);
        t.default = o.a;
    },
    2715: function(e, t, n) {}
}, [ [ 2708, "common/runtime", "common/vendor" ] ] ]);