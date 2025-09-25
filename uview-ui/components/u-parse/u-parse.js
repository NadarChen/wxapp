(global.webpackJsonp = global.webpackJsonp || []).push([ [ "uview-ui/components/u-parse/u-parse" ], {
    3488: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3489), o = n(3491);
        for (var r in o) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return o[t];
            });
        }(r);
        n(3496);
        var s = n(33), a = Object(s.default)(o.default, i.render, i.staticRenderFns, !1, null, null, null, !1, i.components, void 0);
        a.options.__file = "uview-ui/components/u-parse/u-parse.vue", e.default = a.exports;
    },
    3489: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3490);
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
    3490: function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "render", function() {
            return i;
        }), n.d(e, "staticRenderFns", function() {
            return r;
        }), n.d(e, "recyclableRender", function() {
            return o;
        }), n.d(e, "components", function() {});
        var i = function() {
            var t = this, e = (t.$createElement, t._self._c, t.nodes.length);
            t.$mp.data = Object.assign({}, {
                $root: {
                    g0: e
                }
            });
        }, o = !1, r = [];
        i._withStripped = !0;
    },
    3491: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3492), o = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = o.a;
    },
    3492: function(t, e, n) {
        "use strict";
        (function(t, i) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var o = {}, r = t.getFileSystemManager ? t.getFileSystemManager() : null, s = n(3493);
            var a = {
                name: "parser",
                data: function() {
                    return {
                        showAm: "",
                        nodes: []
                    };
                },
                components: {
                    trees: function() {
                        n.e("uview-ui/components/u-parse/libs/trees").then(function() {
                            return resolve(n(3835));
                        }.bind(null, n)).catch(n.oe);
                    }
                },
                props: {
                    html: String,
                    autopause: {
                        type: Boolean,
                        default: !0
                    },
                    autoscroll: Boolean,
                    autosetTitle: {
                        type: Boolean,
                        default: !0
                    },
                    compress: Number,
                    loadingImg: String,
                    useCache: Boolean,
                    domain: String,
                    lazyLoad: Boolean,
                    selectable: Boolean,
                    tagStyle: Object,
                    showWithAnimation: Boolean,
                    useAnchor: Boolean
                },
                watch: {
                    html: function(t) {
                        this.setContent(t);
                    }
                },
                created: function() {
                    this.imgList = [], this.imgList.each = function(t) {
                        for (var e = 0, n = this.length; e < n; e++) this.setItem(e, t(this[e], e, this));
                    }, this.imgList.setItem = function(t, e) {
                        var n = this;
                        if (null != t && e) {
                            if (0 == e.indexOf("http") && this.includes(e)) {
                                for (var o, s = e.split("://")[0], a = s.length; (o = e[a]) && ("/" != o || "/" == e[a - 1] || "/" == e[a + 1]); a++) s += Math.random() > .5 ? o.toUpperCase() : o;
                                return s += e.substr(a), this[t] = s;
                            }
                            if (this[t] = e, e.includes("data:image")) {
                                var c, l = e.match(/data:image\/(\S+?);(\S+?),(.+)/);
                                if (!l) return;
                                c = "".concat(i.env.USER_DATA_PATH, "/").concat(Date.now(), ".").concat(l[1]), r && r.writeFile({
                                    filePath: c,
                                    data: l[3],
                                    encoding: l[2],
                                    success: function() {
                                        return n[t] = c;
                                    }
                                });
                            }
                        }
                    };
                },
                mounted: function() {
                    this.html && this.setContent(this.html);
                },
                beforeDestroy: function() {
                    this.imgList.each(function(e) {
                        e && e.includes(t.env.USER_DATA_PATH) && r && r.unlink({
                            filePath: e
                        });
                    }), clearInterval(this._timer);
                },
                methods: {
                    setContent: function(e, n) {
                        var i, r = this;
                        if (!e) return this.nodes = [];
                        var a, c = new s(e, this);
                        if (this.useCache) {
                            var l = function(t) {
                                for (var e = t.length, n = 5381; e--; ) n += (n << 5) + t.charCodeAt(e);
                                return n;
                            }(e);
                            o[l] ? i = o[l] : (i = c.parse(), o[l] = i);
                        } else i = c.parse();
                        this.$emit("parse", i), this.nodes = n ? this.nodes.concat(i) : i, i.length && i.title && this.autosetTitle && t.setNavigationBarTitle({
                            title: i.title
                        }), this.imgList && (this.imgList.length = 0), this.videoContexts = [], this.$nextTick(function() {
                            (function t(e) {
                                for (var n = e.length; n--; ) e[n].top && (e[n].controls = [], e[n].init(), t(e[n].$children));
                            })(r.$children), r.$emit("load");
                        }), clearInterval(this._timer), this._timer = setInterval(function() {
                            t.createSelectorQuery().in(r).select("#_top").boundingClientRect().exec(function(t) {
                                t && (r.rect = t[0], r.rect.height == a && (r.$emit("ready", r.rect), clearInterval(r._timer)), 
                                a = r.rect.height);
                            });
                        }, 350), this.showWithAnimation && !n && (this.showAm = "animation:_show .5s");
                    },
                    getText: function() {
                        for (var t, e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.nodes, n = "", i = 0; t = e[i++]; ) if ("text" == t.type) n += t.text.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); else if ("br" == t.type) n += "\n"; else {
                            var o = "p" == t.name || "div" == t.name || "tr" == t.name || "li" == t.name || "h" == t.name[0] && t.name[1] > "0" && t.name[1] < "7";
                            o && n && "\n" != n[n.length - 1] && (n += "\n"), t.children && (n += this.getText(t.children)), 
                            o && "\n" != n[n.length - 1] ? n += "\n" : "td" != t.name && "th" != t.name || (n += "\t");
                        }
                        return n;
                    },
                    in: function(t) {
                        t.page && t.selector && t.scrollTop && (this._in = t);
                    },
                    navigateTo: function(e) {
                        var n = this;
                        if (!this.useAnchor) return e.fail && e.fail("Anchor is disabled");
                        var i = t.createSelectorQuery().in(this._in ? this._in.page : this).select((this._in ? this._in.selector : "#_top") + (e.id ? "".concat(">>>", "#").concat(e.id, ",").concat(this._in ? this._in.selector : "#_top").concat(">>>", ".").concat(e.id) : "")).boundingClientRect();
                        this._in ? i.select(this._in.selector).scrollOffset().select(this._in.selector).boundingClientRect() : i.selectViewport().scrollOffset(), 
                        i.exec(function(i) {
                            if (!i[0]) return e.fail && e.fail("Label not found");
                            var o = i[1].scrollTop + i[0].top - (i[2] ? i[2].top : 0) + (e.offset || 0);
                            n._in ? n._in.page[n._in.scrollTop] = o : t.pageScrollTo({
                                scrollTop: o,
                                duration: 300
                            }), e.success && e.success();
                        });
                    },
                    getVideoContext: function(t) {
                        if (!t) return this.videoContexts;
                        for (var e = this.videoContexts.length; e--; ) if (this.videoContexts[e].id == t) return this.videoContexts[e];
                    }
                }
            };
            e.default = a;
        }).call(this, n(2).default, n(1).default);
    },
    3496: function(t, e, n) {
        "use strict";
        n.r(e);
        var i = n(3497), o = n.n(i);
        for (var r in i) [ "default" ].indexOf(r) < 0 && function(t) {
            n.d(e, t, function() {
                return i[t];
            });
        }(r);
        e.default = o.a;
    },
    3497: function(t, e, n) {}
} ]), (global.webpackJsonp = global.webpackJsonp || []).push([ "uview-ui/components/u-parse/u-parse-create-component", {
    "uview-ui/components/u-parse/u-parse-create-component": function(t, e, n) {
        n("2").createComponent(n(3488));
    }
}, [ [ "uview-ui/components/u-parse/u-parse-create-component" ] ] ]);