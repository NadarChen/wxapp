(global.webpackJsonp = global.webpackJsonp || []).push([ [ "pages/unitPages/common/vendor" ], {
    1962: function(e, t, a) {
        "use strict";
        var n = a(4);
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var i = n(a(11));
        function r(e, t) {
            var a = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                t && (n = n.filter(function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable;
                })), a.push.apply(a, n);
            }
            return a;
        }
        function o(e) {
            for (var t = 1; t < arguments.length; t++) {
                var a = null != arguments[t] ? arguments[t] : {};
                t % 2 ? r(Object(a), !0).forEach(function(t) {
                    (0, i.default)(e, t, a[t]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : r(Object(a)).forEach(function(t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                });
            }
            return e;
        }
        var s = {
            fnCollect: function(e, t, a) {
                this.resumeInfo = e, this.collectIndex = a, e.acb230 ? this.delCollection(a) : (this.cz29Param.acz01u = e.acc200, 
                this.cz29Param.acz01w = e.acc200, this.cz29Param.acz01v = e.acc201, this.showCollectionWin());
            },
            showCollectionWin: function() {
                this.acb231 = "", this.showCollection = !0;
            },
            collection: function() {
                var e = this, t = {
                    method: "jy201_hrm104"
                };
                t.acc200 = this.resumeInfo.acc200, t.aab001 = this.company.aab001, t.acb231 = this.acb231, 
                this.$appRequest.post({
                    data: o(o({}, t), {}, {
                        isJq: !0
                    })
                }).then(function(t) {
                    try {
                        e.$utils.showToast("收藏成功"), e.personList[e.collectIndex].acb230 = t.cb23VO.acb230, 
                        e.$forceUpdate(), e.showCollection = !1, e.cz29Param.acz01q && e.$appStorage.addFootprint(e, e.cz29Param);
                    } catch (e) {}
                });
            },
            delCollection: function() {
                var e = this, t = {
                    method: "jy201_hrm105"
                };
                t.acb230 = this.resumeInfo.acb230, this.$appRequest.post({
                    data: t
                }).then(function(t) {
                    try {
                        delete e.personList[e.collectIndex].acb230, e.$forceUpdate(), e.$utils.showToast("取消成功");
                    } catch (e) {}
                });
            }
        };
        t.default = s;
    },
    2121: function(e, t, a) {
        var n = a(2122);
        e.exports = function(e, t) {
            if (null == e) return {};
            var a, i, r = n(e, t);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                for (i = 0; i < o.length; i++) a = o[i], t.indexOf(a) >= 0 || Object.prototype.propertyIsEnumerable.call(e, a) && (r[a] = e[a]);
            }
            return r;
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    2122: function(e, t) {
        e.exports = function(e, t) {
            if (null == e) return {};
            var a, n, i = {}, r = Object.keys(e);
            for (n = 0; n < r.length; n++) a = r[n], t.indexOf(a) >= 0 || (i[a] = e[a]);
            return i;
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3870: function(e, t, a) {
        "use strict";
        (function(e, n, i) {
            var r = a(4);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.default = void 0;
            var o = r(a(3871)), s = r(a(2121)), l = r(a(121)), c = r(a(5)), u = r(a(13)), h = r(a(18)), d = r(a(123)), p = r(a(11)), f = r(a(3872)), g = r(a(3873)), x = r(a(3874)), y = r(a(3875)), v = r(a(23)), m = r(a(24)), b = r(a(3877)), T = [ "spaceAppId", "accessKey" ];
            function w(e, t) {
                var a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!a) {
                    if (Array.isArray(e) || (a = function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return S(e, t);
                            var a = Object.prototype.toString.call(e).slice(8, -1);
                            return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? S(e, t) : void 0;
                        }
                    }(e)) || t && e && "number" == typeof e.length) {
                        a && (e = a);
                        var n = 0, i = function() {};
                        return {
                            s: i,
                            n: function() {
                                return n >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[n++]
                                };
                            },
                            e: function(e) {
                                throw e;
                            },
                            f: i
                        };
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                var r, o = !0, s = !1;
                return {
                    s: function() {
                        a = a.call(e);
                    },
                    n: function() {
                        var e = a.next();
                        return o = e.done, e;
                    },
                    e: function(e) {
                        s = !0, r = e;
                    },
                    f: function() {
                        try {
                            o || null == a.return || a.return();
                        } finally {
                            if (s) throw r;
                        }
                    }
                };
            }
            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = new Array(t); a < t; a++) n[a] = e[a];
                return n;
            }
            function P(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable;
                    })), a.push.apply(a, n);
                }
                return a;
            }
            function k(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? P(Object(a), !0).forEach(function(t) {
                        (0, p.default)(e, t, a[t]);
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : P(Object(a)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
                    });
                }
                return e;
            }
            function A(e) {
                var t = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
                    if (Reflect.construct.sham) return !1;
                    if ("function" == typeof Proxy) return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), 
                        !0;
                    } catch (e) {
                        return !1;
                    }
                }();
                return function() {
                    var a, n = (0, x.default)(e);
                    if (t) {
                        var i = (0, x.default)(this).constructor;
                        a = Reflect.construct(n, arguments, i);
                    } else a = n.apply(this, arguments);
                    return (0, g.default)(this, a);
                };
            }
            function _(e, t, a) {
                return e(a = {
                    path: t,
                    exports: {},
                    require: function(e, t) {
                        return function() {
                            throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
                        }(null == t && a.path);
                    }
                }, a.exports), a.exports;
            }
            "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : void 0 !== e || "undefined" != typeof self && self;
            var C = _(function(e, t) {
                var a;
                e.exports = a = a || function(e, t) {
                    var a = Object.create || function() {
                        function e() {}
                        return function(t) {
                            var a;
                            return e.prototype = t, a = new e(), e.prototype = null, a;
                        };
                    }(), n = {}, i = n.lib = {}, r = i.Base = {
                        extend: function(e) {
                            var t = a(this);
                            return e && t.mixIn(e), t.hasOwnProperty("init") && this.init !== t.init || (t.init = function() {
                                t.$super.init.apply(this, arguments);
                            }), t.init.prototype = t, t.$super = this, t;
                        },
                        create: function() {
                            var e = this.extend();
                            return e.init.apply(e, arguments), e;
                        },
                        init: function() {},
                        mixIn: function(e) {
                            for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
                            e.hasOwnProperty("toString") && (this.toString = e.toString);
                        },
                        clone: function() {
                            return this.init.prototype.extend(this);
                        }
                    }, o = i.WordArray = r.extend({
                        init: function(e, t) {
                            e = this.words = e || [], this.sigBytes = null != t ? t : 4 * e.length;
                        },
                        toString: function(e) {
                            return (e || l).stringify(this);
                        },
                        concat: function(e) {
                            var t = this.words, a = e.words, n = this.sigBytes, i = e.sigBytes;
                            if (this.clamp(), n % 4) for (var r = 0; r < i; r++) {
                                var o = a[r >>> 2] >>> 24 - r % 4 * 8 & 255;
                                t[n + r >>> 2] |= o << 24 - (n + r) % 4 * 8;
                            } else for (r = 0; r < i; r += 4) t[n + r >>> 2] = a[r >>> 2];
                            return this.sigBytes += i, this;
                        },
                        clamp: function() {
                            var t = this.words, a = this.sigBytes;
                            t[a >>> 2] &= 4294967295 << 32 - a % 4 * 8, t.length = e.ceil(a / 4);
                        },
                        clone: function() {
                            var e = r.clone.call(this);
                            return e.words = this.words.slice(0), e;
                        },
                        random: function(t) {
                            for (var a, n = [], i = function(t) {
                                t = t;
                                var a = 987654321, n = 4294967295;
                                return function() {
                                    var i = ((a = 36969 * (65535 & a) + (a >> 16) & n) << 16) + (t = 18e3 * (65535 & t) + (t >> 16) & n) & n;
                                    return i /= 4294967296, (i += .5) * (e.random() > .5 ? 1 : -1);
                                };
                            }, r = 0; r < t; r += 4) {
                                var s = i(4294967296 * (a || e.random()));
                                a = 987654071 * s(), n.push(4294967296 * s() | 0);
                            }
                            return new o.init(n, t);
                        }
                    }), s = n.enc = {}, l = s.Hex = {
                        stringify: function(e) {
                            for (var t = e.words, a = e.sigBytes, n = [], i = 0; i < a; i++) {
                                var r = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                                n.push((r >>> 4).toString(16)), n.push((15 & r).toString(16));
                            }
                            return n.join("");
                        },
                        parse: function(e) {
                            for (var t = e.length, a = [], n = 0; n < t; n += 2) a[n >>> 3] |= parseInt(e.substr(n, 2), 16) << 24 - n % 8 * 4;
                            return new o.init(a, t / 2);
                        }
                    }, c = s.Latin1 = {
                        stringify: function(e) {
                            for (var t = e.words, a = e.sigBytes, n = [], i = 0; i < a; i++) {
                                var r = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                                n.push(String.fromCharCode(r));
                            }
                            return n.join("");
                        },
                        parse: function(e) {
                            for (var t = e.length, a = [], n = 0; n < t; n++) a[n >>> 2] |= (255 & e.charCodeAt(n)) << 24 - n % 4 * 8;
                            return new o.init(a, t);
                        }
                    }, u = s.Utf8 = {
                        stringify: function(e) {
                            try {
                                return decodeURIComponent(escape(c.stringify(e)));
                            } catch (e) {
                                throw new Error("Malformed UTF-8 data");
                            }
                        },
                        parse: function(e) {
                            return c.parse(unescape(encodeURIComponent(e)));
                        }
                    }, h = i.BufferedBlockAlgorithm = r.extend({
                        reset: function() {
                            this._data = new o.init(), this._nDataBytes = 0;
                        },
                        _append: function(e) {
                            "string" == typeof e && (e = u.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes;
                        },
                        _process: function(t) {
                            var a = this._data, n = a.words, i = a.sigBytes, r = this.blockSize, s = i / (4 * r), l = (s = t ? e.ceil(s) : e.max((0 | s) - this._minBufferSize, 0)) * r, c = e.min(4 * l, i);
                            if (l) {
                                for (var u = 0; u < l; u += r) this._doProcessBlock(n, u);
                                var h = n.splice(0, l);
                                a.sigBytes -= c;
                            }
                            return new o.init(h, c);
                        },
                        clone: function() {
                            var e = r.clone.call(this);
                            return e._data = this._data.clone(), e;
                        },
                        _minBufferSize: 0
                    });
                    i.Hasher = h.extend({
                        cfg: r.extend(),
                        init: function(e) {
                            this.cfg = this.cfg.extend(e), this.reset();
                        },
                        reset: function() {
                            h.reset.call(this), this._doReset();
                        },
                        update: function(e) {
                            return this._append(e), this._process(), this;
                        },
                        finalize: function(e) {
                            return e && this._append(e), this._doFinalize();
                        },
                        blockSize: 16,
                        _createHelper: function(e) {
                            return function(t, a) {
                                return new e.init(a).finalize(t);
                            };
                        },
                        _createHmacHelper: function(e) {
                            return function(t, a) {
                                return new d.HMAC.init(e, a).finalize(t);
                            };
                        }
                    });
                    var d = n.algo = {};
                    return n;
                }(Math);
            }), D = (_(function(e, t) {
                var a;
                e.exports = (a = C, function(e) {
                    var t = a, n = t.lib, i = n.WordArray, r = n.Hasher, o = t.algo, s = [];
                    !function() {
                        for (var t = 0; t < 64; t++) s[t] = 4294967296 * e.abs(e.sin(t + 1)) | 0;
                    }();
                    var l = o.MD5 = r.extend({
                        _doReset: function() {
                            this._hash = new i.init([ 1732584193, 4023233417, 2562383102, 271733878 ]);
                        },
                        _doProcessBlock: function(e, t) {
                            for (var a = 0; a < 16; a++) {
                                var n = t + a, i = e[n];
                                e[n] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8);
                            }
                            var r = this._hash.words, o = e[t + 0], l = e[t + 1], p = e[t + 2], f = e[t + 3], g = e[t + 4], x = e[t + 5], y = e[t + 6], v = e[t + 7], m = e[t + 8], b = e[t + 9], T = e[t + 10], w = e[t + 11], S = e[t + 12], P = e[t + 13], k = e[t + 14], A = e[t + 15], _ = r[0], C = r[1], D = r[2], B = r[3];
                            _ = c(_, C, D, B, o, 7, s[0]), B = c(B, _, C, D, l, 12, s[1]), D = c(D, B, _, C, p, 17, s[2]), 
                            C = c(C, D, B, _, f, 22, s[3]), _ = c(_, C, D, B, g, 7, s[4]), B = c(B, _, C, D, x, 12, s[5]), 
                            D = c(D, B, _, C, y, 17, s[6]), C = c(C, D, B, _, v, 22, s[7]), _ = c(_, C, D, B, m, 7, s[8]), 
                            B = c(B, _, C, D, b, 12, s[9]), D = c(D, B, _, C, T, 17, s[10]), C = c(C, D, B, _, w, 22, s[11]), 
                            _ = c(_, C, D, B, S, 7, s[12]), B = c(B, _, C, D, P, 12, s[13]), D = c(D, B, _, C, k, 17, s[14]), 
                            _ = u(_, C = c(C, D, B, _, A, 22, s[15]), D, B, l, 5, s[16]), B = u(B, _, C, D, y, 9, s[17]), 
                            D = u(D, B, _, C, w, 14, s[18]), C = u(C, D, B, _, o, 20, s[19]), _ = u(_, C, D, B, x, 5, s[20]), 
                            B = u(B, _, C, D, T, 9, s[21]), D = u(D, B, _, C, A, 14, s[22]), C = u(C, D, B, _, g, 20, s[23]), 
                            _ = u(_, C, D, B, b, 5, s[24]), B = u(B, _, C, D, k, 9, s[25]), D = u(D, B, _, C, f, 14, s[26]), 
                            C = u(C, D, B, _, m, 20, s[27]), _ = u(_, C, D, B, P, 5, s[28]), B = u(B, _, C, D, p, 9, s[29]), 
                            D = u(D, B, _, C, v, 14, s[30]), _ = h(_, C = u(C, D, B, _, S, 20, s[31]), D, B, x, 4, s[32]), 
                            B = h(B, _, C, D, m, 11, s[33]), D = h(D, B, _, C, w, 16, s[34]), C = h(C, D, B, _, k, 23, s[35]), 
                            _ = h(_, C, D, B, l, 4, s[36]), B = h(B, _, C, D, g, 11, s[37]), D = h(D, B, _, C, v, 16, s[38]), 
                            C = h(C, D, B, _, T, 23, s[39]), _ = h(_, C, D, B, P, 4, s[40]), B = h(B, _, C, D, o, 11, s[41]), 
                            D = h(D, B, _, C, f, 16, s[42]), C = h(C, D, B, _, y, 23, s[43]), _ = h(_, C, D, B, b, 4, s[44]), 
                            B = h(B, _, C, D, S, 11, s[45]), D = h(D, B, _, C, A, 16, s[46]), _ = d(_, C = h(C, D, B, _, p, 23, s[47]), D, B, o, 6, s[48]), 
                            B = d(B, _, C, D, v, 10, s[49]), D = d(D, B, _, C, k, 15, s[50]), C = d(C, D, B, _, x, 21, s[51]), 
                            _ = d(_, C, D, B, S, 6, s[52]), B = d(B, _, C, D, f, 10, s[53]), D = d(D, B, _, C, T, 15, s[54]), 
                            C = d(C, D, B, _, l, 21, s[55]), _ = d(_, C, D, B, m, 6, s[56]), B = d(B, _, C, D, A, 10, s[57]), 
                            D = d(D, B, _, C, y, 15, s[58]), C = d(C, D, B, _, P, 21, s[59]), _ = d(_, C, D, B, g, 6, s[60]), 
                            B = d(B, _, C, D, w, 10, s[61]), D = d(D, B, _, C, p, 15, s[62]), C = d(C, D, B, _, b, 21, s[63]), 
                            r[0] = r[0] + _ | 0, r[1] = r[1] + C | 0, r[2] = r[2] + D | 0, r[3] = r[3] + B | 0;
                        },
                        _doFinalize: function() {
                            var t = this._data, a = t.words, n = 8 * this._nDataBytes, i = 8 * t.sigBytes;
                            a[i >>> 5] |= 128 << 24 - i % 32;
                            var r = e.floor(n / 4294967296), o = n;
                            a[15 + (i + 64 >>> 9 << 4)] = 16711935 & (r << 8 | r >>> 24) | 4278255360 & (r << 24 | r >>> 8), 
                            a[14 + (i + 64 >>> 9 << 4)] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), 
                            t.sigBytes = 4 * (a.length + 1), this._process();
                            for (var s = this._hash, l = s.words, c = 0; c < 4; c++) {
                                var u = l[c];
                                l[c] = 16711935 & (u << 8 | u >>> 24) | 4278255360 & (u << 24 | u >>> 8);
                            }
                            return s;
                        },
                        clone: function() {
                            var e = r.clone.call(this);
                            return e._hash = this._hash.clone(), e;
                        }
                    });
                    function c(e, t, a, n, i, r, o) {
                        var s = e + (t & a | ~t & n) + i + o;
                        return (s << r | s >>> 32 - r) + t;
                    }
                    function u(e, t, a, n, i, r, o) {
                        var s = e + (t & n | a & ~n) + i + o;
                        return (s << r | s >>> 32 - r) + t;
                    }
                    function h(e, t, a, n, i, r, o) {
                        var s = e + (t ^ a ^ n) + i + o;
                        return (s << r | s >>> 32 - r) + t;
                    }
                    function d(e, t, a, n, i, r, o) {
                        var s = e + (a ^ (t | ~n)) + i + o;
                        return (s << r | s >>> 32 - r) + t;
                    }
                    t.MD5 = r._createHelper(l), t.HmacMD5 = r._createHmacHelper(l);
                }(Math), a.MD5);
            }), _(function(e, t) {
                var a;
                e.exports = (a = C, void function() {
                    var e = a, t = e.lib.Base, n = e.enc.Utf8;
                    e.algo.HMAC = t.extend({
                        init: function(e, t) {
                            e = this._hasher = new e.init(), "string" == typeof t && (t = n.parse(t));
                            var a = e.blockSize, i = 4 * a;
                            t.sigBytes > i && (t = e.finalize(t)), t.clamp();
                            for (var r = this._oKey = t.clone(), o = this._iKey = t.clone(), s = r.words, l = o.words, c = 0; c < a; c++) s[c] ^= 1549556828, 
                            l[c] ^= 909522486;
                            r.sigBytes = o.sigBytes = i, this.reset();
                        },
                        reset: function() {
                            var e = this._hasher;
                            e.reset(), e.update(this._iKey);
                        },
                        update: function(e) {
                            return this._hasher.update(e), this;
                        },
                        finalize: function(e) {
                            var t = this._hasher, a = t.finalize(e);
                            return t.reset(), t.finalize(this._oKey.clone().concat(a));
                        }
                    });
                }());
            }), _(function(e, t) {
                e.exports = C.HmacMD5;
            })), B = _(function(e, t) {
                e.exports = C.enc.Utf8;
            }), I = _(function(e, t) {
                var a;
                e.exports = (a = C, function() {
                    var e = a, t = e.lib.WordArray;
                    function n(e, a, n) {
                        for (var i = [], r = 0, o = 0; o < a; o++) if (o % 4) {
                            var s = n[e.charCodeAt(o - 1)] << o % 4 * 2, l = n[e.charCodeAt(o)] >>> 6 - o % 4 * 2;
                            i[r >>> 2] |= (s | l) << 24 - r % 4 * 8, r++;
                        }
                        return t.create(i, r);
                    }
                    e.enc.Base64 = {
                        stringify: function(e) {
                            var t = e.words, a = e.sigBytes, n = this._map;
                            e.clamp();
                            for (var i = [], r = 0; r < a; r += 3) for (var o = (t[r >>> 2] >>> 24 - r % 4 * 8 & 255) << 16 | (t[r + 1 >>> 2] >>> 24 - (r + 1) % 4 * 8 & 255) << 8 | t[r + 2 >>> 2] >>> 24 - (r + 2) % 4 * 8 & 255, s = 0; s < 4 && r + .75 * s < a; s++) i.push(n.charAt(o >>> 6 * (3 - s) & 63));
                            var l = n.charAt(64);
                            if (l) for (;i.length % 4; ) i.push(l);
                            return i.join("");
                        },
                        parse: function(e) {
                            var t = e.length, a = this._map, i = this._reverseMap;
                            if (!i) {
                                i = this._reverseMap = [];
                                for (var r = 0; r < a.length; r++) i[a.charCodeAt(r)] = r;
                            }
                            var o = a.charAt(64);
                            if (o) {
                                var s = e.indexOf(o);
                                -1 !== s && (t = s);
                            }
                            return n(e, t, i);
                        },
                        _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
                    };
                }(), a.enc.Base64);
            }), R = "FUNCTION", L = "OBJECT", M = "pending", F = "fulfilled", O = "rejected";
            function E(e) {
                return Object.prototype.toString.call(e).slice(8, -1).toLowerCase();
            }
            function z(e) {
                return "object" === E(e);
            }
            function N(e) {
                return "function" == typeof e;
            }
            function j(e) {
                return function() {
                    try {
                        return e.apply(e, arguments);
                    } catch (e) {
                        console.error(e);
                    }
                };
            }
            var U = "REJECTED", W = "NOT_PENDING", q = function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = t.createPromise, n = t.retryRule, i = void 0 === n ? U : n;
                    (0, v.default)(this, e), this.createPromise = a, this.status = null, this.promise = null, 
                    this.retryRule = i;
                }
                return (0, m.default)(e, [ {
                    key: "needRetry",
                    get: function() {
                        if (!this.status) return !0;
                        switch (this.retryRule) {
                          case U:
                            return this.status === O;

                          case W:
                            return this.status !== M;
                        }
                    }
                }, {
                    key: "exec",
                    value: function() {
                        var e = this;
                        return this.needRetry ? (this.status = M, this.promise = this.createPromise().then(function(t) {
                            return e.status = F, Promise.resolve(t);
                        }, function(t) {
                            return e.status = O, Promise.reject(t);
                        }), this.promise) : this.promise;
                    }
                } ]), e;
            }();
            function K(e) {
                return e && "string" == typeof e ? JSON.parse(e) : e;
            }
            var G = "mp-weixin", H = K([]), J = G, $ = K(void 0), X = K(void 0) || [];
            try {
                (a(3878).default || a(3878)).appid;
            } catch (e) {}
            var V = {};
            function Y(e) {
                var t, a, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return t = V, a = e, Object.prototype.hasOwnProperty.call(t, a) || (V[e] = n), V[e];
            }
            "app" === J && (V = n._globalUniCloudObj ? n._globalUniCloudObj : n._globalUniCloudObj = {});
            var Q = [ "invoke", "success", "fail", "complete" ], Z = Y("_globalUniCloudInterceptor");
            function ee(e, t) {
                Z[e] || (Z[e] = {}), z(t) && Object.keys(t).forEach(function(a) {
                    Q.indexOf(a) > -1 && function(e, t, a) {
                        var n = Z[e][t];
                        n || (n = Z[e][t] = []), -1 === n.indexOf(a) && N(a) && n.push(a);
                    }(e, a, t[a]);
                });
            }
            function te(e, t) {
                Z[e] || (Z[e] = {}), z(t) ? Object.keys(t).forEach(function(a) {
                    Q.indexOf(a) > -1 && function(e, t, a) {
                        var n = Z[e][t];
                        if (n) {
                            var i = n.indexOf(a);
                            i > -1 && n.splice(i, 1);
                        }
                    }(e, a, t[a]);
                }) : delete Z[e];
            }
            function ae(e, t) {
                return e && 0 !== e.length ? e.reduce(function(e, a) {
                    return e.then(function() {
                        return a(t);
                    });
                }, Promise.resolve()) : Promise.resolve();
            }
            function ne(e, t) {
                return Z[e] && Z[e][t] || [];
            }
            function ie(e) {
                ee("callObject", e);
            }
            var re = Y("_globalUniCloudListener"), oe = "response", se = "needLogin", le = "refreshToken", ce = "clientdb", ue = "cloudfunction", he = "cloudobject";
            function de(e) {
                return re[e] || (re[e] = []), re[e];
            }
            function pe(e, t) {
                var a = de(e);
                a.includes(t) || a.push(t);
            }
            function fe(e, t) {
                var a = de(e), n = a.indexOf(t);
                -1 !== n && a.splice(n, 1);
            }
            function ge(e, t) {
                for (var a = de(e), n = 0; n < a.length; n++) (0, a[n])(t);
            }
            var xe, ye = !1;
            function ve() {
                return xe || (xe = new Promise(function(e) {
                    ye && e(), function t() {
                        if ("function" == typeof getCurrentPages) {
                            var a = getCurrentPages();
                            a && a[0] && (ye = !0, e());
                        }
                        ye || setTimeout(function() {
                            t();
                        }, 30);
                    }();
                }));
            }
            function me(e) {
                var t = {};
                for (var a in e) {
                    var n = e[a];
                    N(n) && (t[a] = j(n));
                }
                return t;
            }
            var be, Te, we = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a(e) {
                    var n;
                    return (0, v.default)(this, a), (n = t.call(this, e.message)).errMsg = e.message || e.errMsg || "unknown system error", 
                    n.code = n.errCode = e.code || e.errCode || "SYSTEM_ERROR", n.errSubject = n.subject = e.subject || e.errSubject, 
                    n.cause = e.cause, n.requestId = e.requestId, n;
                }
                return (0, m.default)(a, [ {
                    key: "toJson",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                        if (!(e >= 10)) return e++, {
                            errCode: this.errCode,
                            errMsg: this.errMsg,
                            errSubject: this.errSubject,
                            cause: this.cause && this.cause.toJson ? this.cause.toJson(e) : this.cause
                        };
                    }
                } ]), a;
            }((0, y.default)(Error)), Se = {
                request: function(e) {
                    return n.request(e);
                },
                uploadFile: function(e) {
                    return n.uploadFile(e);
                },
                setStorageSync: function(e, t) {
                    return n.setStorageSync(e, t);
                },
                getStorageSync: function(e) {
                    return n.getStorageSync(e);
                },
                removeStorageSync: function(e) {
                    return n.removeStorageSync(e);
                },
                clearStorageSync: function() {
                    return n.clearStorageSync();
                }
            };
            function Pe() {
                return {
                    token: Se.getStorageSync("uni_id_token") || Se.getStorageSync("uniIdToken"),
                    tokenExpired: Se.getStorageSync("uni_id_token_expired")
                };
            }
            function ke() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.token, a = e.tokenExpired;
                t && Se.setStorageSync("uni_id_token", t), a && Se.setStorageSync("uni_id_token_expired", a);
            }
            function Ae() {
                return be || (be = n.getSystemInfoSync()), be;
            }
            function _e() {
                var e = n.getLocale && n.getLocale() || "en";
                if (Te) return k(k({}, Te), {}, {
                    locale: e,
                    LOCALE: e
                });
                for (var t = Ae(), a = t.deviceId, i = t.osName, r = t.uniPlatform, o = t.appId, s = [ "pixelRatio", "brand", "model", "system", "language", "version", "platform", "host", "SDKVersion", "swanNativeVersion", "app", "AppPlatform", "fontSizeSetting" ], l = 0; l < s.length; l++) delete t[s[l]];
                return Te = k(k({
                    PLATFORM: r,
                    OS: i,
                    APPID: o,
                    DEVICEID: a
                }, function() {
                    var e, t;
                    try {
                        if (n.getLaunchOptionsSync) {
                            if (n.getLaunchOptionsSync.toString().indexOf("not yet implemented") > -1) return;
                            var a = n.getLaunchOptionsSync(), i = a.scene;
                            e = a.channel, t = i;
                        }
                    } catch (e) {}
                    return {
                        channel: e,
                        scene: t
                    };
                }()), t), k(k({}, Te), {}, {
                    locale: e,
                    LOCALE: e
                });
            }
            var Ce, De = function(e, t) {
                var a = "";
                return Object.keys(e).sort().forEach(function(t) {
                    e[t] && (a = a + "&" + t + "=" + e[t]);
                }), a = a.slice(1), D(a, t).toString();
            }, Be = function(e, t) {
                return new Promise(function(a, n) {
                    t(Object.assign(e, {
                        complete: function(e) {
                            e || (e = {}), "web" === J && e.errMsg && 0 === e.errMsg.indexOf("request:fail") && console.warn("发布H5，需要在uniCloud后台操作，绑定安全域名，否则会因为跨域问题而无法访问。教程参考：https://uniapp.dcloud.io/uniCloud/quickstart?id=useinh5");
                            var t = e.data && e.data.header && e.data.header["x-serverless-request-id"] || e.header && e.header["request-id"];
                            if (!e.statusCode || e.statusCode >= 400) return n(new we({
                                code: "SYS_ERR",
                                message: e.errMsg || "request:fail",
                                requestId: t
                            }));
                            var i = e.data;
                            if (i.error) return n(new we({
                                code: i.error.code,
                                message: i.error.message,
                                requestId: t
                            }));
                            i.result = i.data, i.requestId = t, delete i.data, a(i);
                        }
                    }));
                });
            }, Ie = function(e) {
                return I.stringify(B.parse(e));
            }, Re = function() {
                function e(t) {
                    var a = this;
                    (0, v.default)(this, e), [ "spaceId", "clientSecret" ].forEach(function(e) {
                        if (!Object.prototype.hasOwnProperty.call(t, e)) throw new Error("".concat(e, " required"));
                    }), this.config = Object.assign({}, {
                        endpoint: 0 === t.spaceId.indexOf("mp-") ? "https://api.next.bspapp.com" : "https://api.bspapp.com"
                    }, t), this.config.provider = "aliyun", this.config.requestUrl = this.config.endpoint + "/client", 
                    this.config.envType = this.config.envType || "public", this.config.accessTokenKey = "access_token_" + this.config.spaceId, 
                    this.adapter = Se, this._getAccessTokenPromiseHub = new q({
                        createPromise: function() {
                            return a.requestAuth(a.setupRequest({
                                method: "serverless.auth.user.anonymousAuthorize",
                                params: "{}"
                            }, "auth")).then(function(e) {
                                if (!e.result || !e.result.accessToken) throw new we({
                                    code: "AUTH_FAILED",
                                    message: "获取accessToken失败"
                                });
                                a.setAccessToken(e.result.accessToken);
                            });
                        },
                        retryRule: W
                    });
                }
                return (0, m.default)(e, [ {
                    key: "hasAccessToken",
                    get: function() {
                        return !!this.accessToken;
                    }
                }, {
                    key: "setAccessToken",
                    value: function(e) {
                        this.accessToken = e;
                    }
                }, {
                    key: "requestWrapped",
                    value: function(e) {
                        return Be(e, this.adapter.request);
                    }
                }, {
                    key: "requestAuth",
                    value: function(e) {
                        return this.requestWrapped(e);
                    }
                }, {
                    key: "request",
                    value: function(e, t) {
                        var a = this;
                        return Promise.resolve().then(function() {
                            return a.hasAccessToken ? t ? a.requestWrapped(e) : a.requestWrapped(e).catch(function(t) {
                                return new Promise(function(e, a) {
                                    !t || "GATEWAY_INVALID_TOKEN" !== t.code && "InvalidParameter.InvalidToken" !== t.code ? a(t) : e();
                                }).then(function() {
                                    return a.getAccessToken();
                                }).then(function() {
                                    var t = a.rebuildRequest(e);
                                    return a.request(t, !0);
                                });
                            }) : a.getAccessToken().then(function() {
                                var t = a.rebuildRequest(e);
                                return a.request(t, !0);
                            });
                        });
                    }
                }, {
                    key: "rebuildRequest",
                    value: function(e) {
                        var t = Object.assign({}, e);
                        return t.data.token = this.accessToken, t.header["x-basement-token"] = this.accessToken, 
                        t.header["x-serverless-sign"] = De(t.data, this.config.clientSecret), t;
                    }
                }, {
                    key: "setupRequest",
                    value: function(e, t) {
                        var a = Object.assign({}, e, {
                            spaceId: this.config.spaceId,
                            timestamp: Date.now()
                        }), n = {
                            "Content-Type": "application/json"
                        };
                        return "auth" !== t && (a.token = this.accessToken, n["x-basement-token"] = this.accessToken), 
                        n["x-serverless-sign"] = De(a, this.config.clientSecret), {
                            url: this.config.requestUrl,
                            method: "POST",
                            data: a,
                            dataType: "json",
                            header: n
                        };
                    }
                }, {
                    key: "getAccessToken",
                    value: function() {
                        return this._getAccessTokenPromiseHub.exec();
                    }
                }, {
                    key: "authorize",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.getAccessToken();

                                  case 2:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "callFunction",
                    value: function(e) {
                        var t = {
                            method: "serverless.function.runtime.invoke",
                            params: JSON.stringify({
                                functionTarget: e.name,
                                functionArgs: e.data || {}
                            })
                        };
                        return this.request(this.setupRequest(t));
                    }
                }, {
                    key: "getOSSUploadOptionsFromPath",
                    value: function(e) {
                        var t = {
                            method: "serverless.file.resource.generateProximalSign",
                            params: JSON.stringify(e)
                        };
                        return this.request(this.setupRequest(t));
                    }
                }, {
                    key: "uploadFileToOSS",
                    value: function(e) {
                        var t = this, a = e.url, n = e.formData, i = e.name, r = e.filePath, o = e.fileType, s = e.onUploadProgress;
                        return new Promise(function(e, l) {
                            var c = t.adapter.uploadFile({
                                url: a,
                                formData: n,
                                name: i,
                                filePath: r,
                                fileType: o,
                                header: {
                                    "X-OSS-server-side-encrpytion": "AES256"
                                },
                                success: function(t) {
                                    t && t.statusCode < 400 ? e(t) : l(new we({
                                        code: "UPLOAD_FAILED",
                                        message: "文件上传失败"
                                    }));
                                },
                                fail: function(e) {
                                    l(new we({
                                        code: e.code || "UPLOAD_FAILED",
                                        message: e.message || e.errMsg || "文件上传失败"
                                    }));
                                }
                            });
                            "function" == typeof s && c && "function" == typeof c.onProgressUpdate && c.onProgressUpdate(function(e) {
                                s({
                                    loaded: e.totalBytesSent,
                                    total: e.totalBytesExpectedToSend
                                });
                            });
                        });
                    }
                }, {
                    key: "reportOSSUpload",
                    value: function(e) {
                        var t = {
                            method: "serverless.file.resource.report",
                            params: JSON.stringify(e)
                        };
                        return this.request(this.setupRequest(t));
                    }
                }, {
                    key: "uploadFile",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r, o, s, c, u, h, d, p, f, g, x, y, v, m, b, T, w, S, P;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (a = t.filePath, n = t.cloudPath, i = t.fileType, r = void 0 === i ? "image" : i, 
                                    o = t.cloudPathAsRealPath, s = void 0 !== o && o, c = t.onUploadProgress, u = t.config, 
                                    "string" === E(n)) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath必须为字符串类型"
                                    });

                                  case 3:
                                    if (n = n.trim()) {
                                        e.next = 5;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath不可为空"
                                    });

                                  case 5:
                                    if (!/:\/\//.test(n)) {
                                        e.next = 7;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath不合法"
                                    });

                                  case 7:
                                    if (h = u && u.envType || this.config.envType, !(s && ("/" !== n[0] && (n = "/" + n), 
                                    n.indexOf("\\") > -1))) {
                                        e.next = 10;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "使用cloudPath作为路径时，cloudPath不可包含“\\”"
                                    });

                                  case 10:
                                    return e.next = 12, this.getOSSUploadOptionsFromPath({
                                        env: h,
                                        filename: s ? n.split("/").pop() : n,
                                        fileId: s ? n : void 0
                                    });

                                  case 12:
                                    return d = e.sent.result, p = "https://" + d.cdnDomain + "/" + d.ossPath, f = d.securityToken, 
                                    g = d.accessKeyId, x = d.signature, y = d.host, v = d.ossPath, m = d.id, b = d.policy, 
                                    T = d.ossCallbackUrl, w = {
                                        "Cache-Control": "max-age=2592000",
                                        "Content-Disposition": "attachment",
                                        OSSAccessKeyId: g,
                                        Signature: x,
                                        host: y,
                                        id: m,
                                        key: v,
                                        policy: b,
                                        success_action_status: 200
                                    }, f && (w["x-oss-security-token"] = f), T && (S = JSON.stringify({
                                        callbackUrl: T,
                                        callbackBody: JSON.stringify({
                                            fileId: m,
                                            spaceId: this.config.spaceId
                                        }),
                                        callbackBodyType: "application/json"
                                    }), w.callback = Ie(S)), P = {
                                        url: "https://" + d.host,
                                        formData: w,
                                        fileName: "file",
                                        name: "file",
                                        filePath: a,
                                        fileType: r
                                    }, e.next = 27, this.uploadFileToOSS(Object.assign({}, P, {
                                        onUploadProgress: c
                                    }));

                                  case 27:
                                    if (!T) {
                                        e.next = 29;
                                        break;
                                    }
                                    return e.abrupt("return", {
                                        success: !0,
                                        filePath: a,
                                        fileID: p
                                    });

                                  case 29:
                                    return e.next = 31, this.reportOSSUpload({
                                        id: m
                                    });

                                  case 31:
                                    if (!e.sent.success) {
                                        e.next = 33;
                                        break;
                                    }
                                    return e.abrupt("return", {
                                        success: !0,
                                        filePath: a,
                                        fileID: p
                                    });

                                  case 33:
                                    throw new we({
                                        code: "UPLOAD_FAILED",
                                        message: "文件上传失败"
                                    });

                                  case 34:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getTempFileURL",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.fileList;
                        return new Promise(function(e, a) {
                            Array.isArray(t) && 0 !== t.length || a(new we({
                                code: "INVALID_PARAM",
                                message: "fileList的元素必须是非空的字符串"
                            })), e({
                                fileList: t.map(function(e) {
                                    return {
                                        fileID: e,
                                        tempFileURL: e
                                    };
                                })
                            });
                        });
                    }
                }, {
                    key: "getFileInfo",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i = arguments;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (t = i.length > 0 && void 0 !== i[0] ? i[0] : {}, a = t.fileList, Array.isArray(a) && 0 !== a.length) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "fileList的元素必须是非空的字符串"
                                    });

                                  case 3:
                                    return n = {
                                        method: "serverless.file.resource.info",
                                        params: JSON.stringify({
                                            id: a.map(function(e) {
                                                return e.split("?")[0];
                                            }).join(",")
                                        })
                                    }, e.next = 6, this.request(this.setupRequest(n));

                                  case 6:
                                    return e.t0 = e.sent.result, e.abrupt("return", {
                                        fileList: e.t0
                                    });

                                  case 8:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                } ]), e;
            }(), Le = {
                init: function(e) {
                    var t = new Re(e), a = {
                        signInAnonymously: function() {
                            return t.authorize();
                        },
                        getLoginState: function() {
                            return Promise.resolve(!1);
                        }
                    };
                    return t.auth = function() {
                        return a;
                    }, t.customAuth = t.auth, t;
                }
            }, Me = "undefined" != typeof location && "http:" === location.protocol ? "http:" : "https:";
            !function(e) {
                e.local = "local", e.none = "none", e.session = "session";
            }(Ce || (Ce = {}));
            var Fe, Oe = _(function(e, t) {
                var a;
                e.exports = (a = C, function(e) {
                    var t = a, n = t.lib, i = n.WordArray, r = n.Hasher, o = t.algo, s = [], l = [];
                    !function() {
                        function t(t) {
                            for (var a = e.sqrt(t), n = 2; n <= a; n++) if (!(t % n)) return !1;
                            return !0;
                        }
                        function a(e) {
                            return 4294967296 * (e - (0 | e)) | 0;
                        }
                        for (var n = 2, i = 0; i < 64; ) t(n) && (i < 8 && (s[i] = a(e.pow(n, .5))), l[i] = a(e.pow(n, 1 / 3)), 
                        i++), n++;
                    }();
                    var c = [], u = o.SHA256 = r.extend({
                        _doReset: function() {
                            this._hash = new i.init(s.slice(0));
                        },
                        _doProcessBlock: function(e, t) {
                            for (var a = this._hash.words, n = a[0], i = a[1], r = a[2], o = a[3], s = a[4], u = a[5], h = a[6], d = a[7], p = 0; p < 64; p++) {
                                if (p < 16) c[p] = 0 | e[t + p]; else {
                                    var f = c[p - 15], g = (f << 25 | f >>> 7) ^ (f << 14 | f >>> 18) ^ f >>> 3, x = c[p - 2], y = (x << 15 | x >>> 17) ^ (x << 13 | x >>> 19) ^ x >>> 10;
                                    c[p] = g + c[p - 7] + y + c[p - 16];
                                }
                                var v = n & i ^ n & r ^ i & r, m = (n << 30 | n >>> 2) ^ (n << 19 | n >>> 13) ^ (n << 10 | n >>> 22), b = d + ((s << 26 | s >>> 6) ^ (s << 21 | s >>> 11) ^ (s << 7 | s >>> 25)) + (s & u ^ ~s & h) + l[p] + c[p];
                                d = h, h = u, u = s, s = o + b | 0, o = r, r = i, i = n, n = b + (m + v) | 0;
                            }
                            a[0] = a[0] + n | 0, a[1] = a[1] + i | 0, a[2] = a[2] + r | 0, a[3] = a[3] + o | 0, 
                            a[4] = a[4] + s | 0, a[5] = a[5] + u | 0, a[6] = a[6] + h | 0, a[7] = a[7] + d | 0;
                        },
                        _doFinalize: function() {
                            var t = this._data, a = t.words, n = 8 * this._nDataBytes, i = 8 * t.sigBytes;
                            return a[i >>> 5] |= 128 << 24 - i % 32, a[14 + (i + 64 >>> 9 << 4)] = e.floor(n / 4294967296), 
                            a[15 + (i + 64 >>> 9 << 4)] = n, t.sigBytes = 4 * a.length, this._process(), this._hash;
                        },
                        clone: function() {
                            var e = r.clone.call(this);
                            return e._hash = this._hash.clone(), e;
                        }
                    });
                    t.SHA256 = r._createHelper(u), t.HmacSHA256 = r._createHmacHelper(u);
                }(Math), a.SHA256);
            }), Ee = _(function(e, t) {
                e.exports = C.HmacSHA256;
            }), ze = function() {
                var e;
                if (!Promise) {
                    (e = function() {}).promise = {};
                    var t = function() {
                        throw new we({
                            message: 'Your Node runtime does support ES6 Promises. Set "global.Promise" to your preferred implementation of promises.'
                        });
                    };
                    return Object.defineProperty(e.promise, "then", {
                        get: t
                    }), Object.defineProperty(e.promise, "catch", {
                        get: t
                    }), e;
                }
                var a = new Promise(function(t, a) {
                    e = function(e, n) {
                        return e ? a(e) : t(n);
                    };
                });
                return e.promise = a, e;
            };
            function Ne(e) {
                return void 0 === e;
            }
            function je(e) {
                return "[object Null]" === Object.prototype.toString.call(e);
            }
            !function(e) {
                e.WEB = "web", e.WX_MP = "wx_mp";
            }(Fe || (Fe = {}));
            var Ue = {
                adapter: null,
                runtime: void 0
            }, We = [ "anonymousUuidKey" ], qe = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    var e;
                    return (0, v.default)(this, a), e = t.call(this), Ue.adapter.root.tcbObject || (Ue.adapter.root.tcbObject = {}), 
                    e;
                }
                return (0, m.default)(a, [ {
                    key: "setItem",
                    value: function(e, t) {
                        Ue.adapter.root.tcbObject[e] = t;
                    }
                }, {
                    key: "getItem",
                    value: function(e) {
                        return Ue.adapter.root.tcbObject[e];
                    }
                }, {
                    key: "removeItem",
                    value: function(e) {
                        delete Ue.adapter.root.tcbObject[e];
                    }
                }, {
                    key: "clear",
                    value: function() {
                        delete Ue.adapter.root.tcbObject;
                    }
                } ]), a;
            }(function() {});
            function Ke(e, t) {
                switch (e) {
                  case "local":
                    return t.localStorage || new qe();

                  case "none":
                    return new qe();

                  default:
                    return t.sessionStorage || new qe();
                }
            }
            var Ge = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !this._storage) {
                        this._persistence = Ue.adapter.primaryStorage || t.persistence, this._storage = Ke(this._persistence, Ue.adapter);
                        var a = "access_token_".concat(t.env), n = "access_token_expire_".concat(t.env), i = "refresh_token_".concat(t.env), r = "anonymous_uuid_".concat(t.env), o = "login_type_".concat(t.env), s = "user_info_".concat(t.env);
                        this.keys = {
                            accessTokenKey: a,
                            accessTokenExpireKey: n,
                            refreshTokenKey: i,
                            anonymousUuidKey: r,
                            loginTypeKey: o,
                            userInfoKey: s
                        };
                    }
                }
                return (0, m.default)(e, [ {
                    key: "updatePersistence",
                    value: function(e) {
                        if (e !== this._persistence) {
                            var t = "local" === this._persistence;
                            this._persistence = e;
                            var a = Ke(e, Ue.adapter);
                            for (var n in this.keys) {
                                var i = this.keys[n];
                                if (!t || !We.includes(n)) {
                                    var r = this._storage.getItem(i);
                                    Ne(r) || je(r) || (a.setItem(i, r), this._storage.removeItem(i));
                                }
                            }
                            this._storage = a;
                        }
                    }
                }, {
                    key: "setStore",
                    value: function(e, t, a) {
                        if (this._storage) {
                            var n = {
                                version: a || "localCachev1",
                                content: t
                            }, i = JSON.stringify(n);
                            try {
                                this._storage.setItem(e, i);
                            } catch (e) {
                                throw e;
                            }
                        }
                    }
                }, {
                    key: "getStore",
                    value: function(e, t) {
                        try {
                            if (!this._storage) return;
                        } catch (e) {
                            return "";
                        }
                        t = t || "localCachev1";
                        var a = this._storage.getItem(e);
                        return a && a.indexOf(t) >= 0 ? JSON.parse(a).content : "";
                    }
                }, {
                    key: "removeStore",
                    value: function(e) {
                        this._storage.removeItem(e);
                    }
                } ]), e;
            }(), He = {}, Je = {};
            function $e(e) {
                return He[e];
            }
            var Xe = (0, m.default)(function e(t, a) {
                (0, v.default)(this, e), this.data = a || null, this.name = t;
            }), Ve = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a(e, n) {
                    var i;
                    return (0, v.default)(this, a), (i = t.call(this, "error", {
                        error: e,
                        data: n
                    })).error = e, i;
                }
                return (0, m.default)(a);
            }(Xe), Ye = new (function() {
                function e() {
                    (0, v.default)(this, e), this._listeners = {};
                }
                return (0, m.default)(e, [ {
                    key: "on",
                    value: function(e, t) {
                        return function(e, t, a) {
                            a[e] = a[e] || [], a[e].push(t);
                        }(e, t, this._listeners), this;
                    }
                }, {
                    key: "off",
                    value: function(e, t) {
                        return function(e, t, a) {
                            if (a && a[e]) {
                                var n = a[e].indexOf(t);
                                -1 !== n && a[e].splice(n, 1);
                            }
                        }(e, t, this._listeners), this;
                    }
                }, {
                    key: "fire",
                    value: function(e, t) {
                        if (e instanceof Ve) return console.error(e.error), this;
                        var a = "string" == typeof e ? new Xe(e, t || {}) : e, n = a.name;
                        if (this._listens(n)) {
                            a.target = this;
                            var i, r = w(this._listeners[n] ? (0, h.default)(this._listeners[n]) : []);
                            try {
                                for (r.s(); !(i = r.n()).done; ) {
                                    i.value.call(this, a);
                                }
                            } catch (e) {
                                r.e(e);
                            } finally {
                                r.f();
                            }
                        }
                        return this;
                    }
                }, {
                    key: "_listens",
                    value: function(e) {
                        return this._listeners[e] && this._listeners[e].length > 0;
                    }
                } ]), e;
            }())();
            function Qe(e, t) {
                Ye.on(e, t);
            }
            function Ze(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                Ye.fire(e, t);
            }
            function et(e, t) {
                Ye.off(e, t);
            }
            var tt, at = "loginStateChanged", nt = "loginStateExpire", it = "loginTypeChanged", rt = "anonymousConverted", ot = "refreshAccessToken";
            !function(e) {
                e.ANONYMOUS = "ANONYMOUS", e.WECHAT = "WECHAT", e.WECHAT_PUBLIC = "WECHAT-PUBLIC", 
                e.WECHAT_OPEN = "WECHAT-OPEN", e.CUSTOM = "CUSTOM", e.EMAIL = "EMAIL", e.USERNAME = "USERNAME", 
                e.NULL = "NULL";
            }(tt || (tt = {}));
            var st = [ "auth.getJwt", "auth.logout", "auth.signInWithTicket", "auth.signInAnonymously", "auth.signIn", "auth.fetchAccessTokenWithRefreshToken", "auth.signUpWithEmailAndPassword", "auth.activateEndUserMail", "auth.sendPasswordResetEmail", "auth.resetPasswordWithToken", "auth.isUsernameRegistered" ], lt = {
                "X-SDK-Version": "1.3.5"
            };
            function ct(e, t, a) {
                var n = e[t];
                e[t] = function(t) {
                    var i = {}, r = {};
                    a.forEach(function(a) {
                        var n = a.call(e, t), o = n.data, s = n.headers;
                        Object.assign(i, o), Object.assign(r, s);
                    });
                    var o = t.data;
                    return o && function() {
                        var e;
                        if (e = o, "[object FormData]" !== Object.prototype.toString.call(e)) t.data = k(k({}, o), i); else for (var a in i) o.append(a, i[a]);
                    }(), t.headers = k(k({}, t.headers || {}), r), n.call(e, t);
                };
            }
            function ut() {
                var e = Math.random().toString(16).slice(2);
                return {
                    data: {
                        seqId: e
                    },
                    headers: k(k({}, lt), {}, {
                        "x-seqid": e
                    })
                };
            }
            var ht = function() {
                function e() {
                    var t, a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    (0, v.default)(this, e), this.config = a, this._reqClass = new Ue.adapter.reqClass({
                        timeout: this.config.timeout,
                        timeoutMsg: "请求在".concat(this.config.timeout / 1e3, "s内未完成，已中断"),
                        restrictedMethods: [ "post" ]
                    }), this._cache = $e(this.config.env), this._localCache = (t = this.config.env, 
                    Je[t]), ct(this._reqClass, "post", [ ut ]), ct(this._reqClass, "upload", [ ut ]), 
                    ct(this._reqClass, "download", [ ut ]);
                }
                return (0, m.default)(e, [ {
                    key: "post",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._reqClass.post(t);

                                  case 2:
                                    return e.abrupt("return", e.sent);

                                  case 3:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "upload",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._reqClass.upload(t);

                                  case 2:
                                    return e.abrupt("return", e.sent);

                                  case 3:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "download",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._reqClass.download(t);

                                  case 2:
                                    return e.abrupt("return", e.sent);

                                  case 3:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "refreshAccessToken",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return this._refreshAccessTokenPromise || (this._refreshAccessTokenPromise = this._refreshAccessToken()), 
                                    e.prev = 1, e.next = 4, this._refreshAccessTokenPromise;

                                  case 4:
                                    t = e.sent, e.next = 10;
                                    break;

                                  case 7:
                                    e.prev = 7, e.t0 = e.catch(1), a = e.t0;

                                  case 10:
                                    if (this._refreshAccessTokenPromise = null, this._shouldRefreshAccessTokenHook = null, 
                                    !a) {
                                        e.next = 12;
                                        break;
                                    }
                                    throw a;

                                  case 12:
                                    return e.abrupt("return", t);

                                  case 13:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this, [ [ 1, 7 ] ]);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "_refreshAccessToken",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i, r, o, s, c, u, h, d, p, f;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (t = this._cache.keys, a = t.accessTokenKey, n = t.accessTokenExpireKey, i = t.refreshTokenKey, 
                                    r = t.loginTypeKey, o = t.anonymousUuidKey, this._cache.removeStore(a), this._cache.removeStore(n), 
                                    s = this._cache.getStore(i)) {
                                        e.next = 5;
                                        break;
                                    }
                                    throw new we({
                                        message: "未登录CloudBase"
                                    });

                                  case 5:
                                    return c = {
                                        refresh_token: s
                                    }, e.next = 8, this.request("auth.fetchAccessTokenWithRefreshToken", c);

                                  case 8:
                                    if (!(u = e.sent).data.code) {
                                        e.next = 21;
                                        break;
                                    }
                                    if ("SIGN_PARAM_INVALID" !== (h = u.data.code) && "REFRESH_TOKEN_EXPIRED" !== h && "INVALID_REFRESH_TOKEN" !== h) {
                                        e.next = 20;
                                        break;
                                    }
                                    if (this._cache.getStore(r) !== tt.ANONYMOUS || "INVALID_REFRESH_TOKEN" !== h) {
                                        e.next = 19;
                                        break;
                                    }
                                    return d = this._cache.getStore(o), p = this._cache.getStore(i), e.next = 17, this.send("auth.signInAnonymously", {
                                        anonymous_uuid: d,
                                        refresh_token: p
                                    });

                                  case 17:
                                    return f = e.sent, e.abrupt("return", (this.setRefreshToken(f.refresh_token), this._refreshAccessToken()));

                                  case 19:
                                    Ze(nt), this._cache.removeStore(i);

                                  case 20:
                                    throw new we({
                                        code: u.data.code,
                                        message: "刷新access token失败：".concat(u.data.code)
                                    });

                                  case 21:
                                    if (!u.data.access_token) {
                                        e.next = 23;
                                        break;
                                    }
                                    return e.abrupt("return", (Ze(ot), this._cache.setStore(a, u.data.access_token), 
                                    this._cache.setStore(n, u.data.access_token_expire + Date.now()), {
                                        accessToken: u.data.access_token,
                                        accessTokenExpire: u.data.access_token_expire
                                    }));

                                  case 23:
                                    u.data.refresh_token && (this._cache.removeStore(i), this._cache.setStore(i, u.data.refresh_token), 
                                    this._refreshAccessToken());

                                  case 24:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getAccessToken",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i, r, o, s;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (t = this._cache.keys, a = t.accessTokenKey, n = t.accessTokenExpireKey, i = t.refreshTokenKey, 
                                    this._cache.getStore(i)) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new we({
                                        message: "refresh token不存在，登录状态异常"
                                    });

                                  case 3:
                                    if (r = this._cache.getStore(a), o = this._cache.getStore(n), s = !0, e.t0 = this._shouldRefreshAccessTokenHook, 
                                    !e.t0) {
                                        e.next = 9;
                                        break;
                                    }
                                    return e.next = 8, this._shouldRefreshAccessTokenHook(r, o);

                                  case 8:
                                    e.t0 = !e.sent;

                                  case 9:
                                    if (e.t1 = e.t0, !e.t1) {
                                        e.next = 12;
                                        break;
                                    }
                                    s = !1;

                                  case 12:
                                    return e.abrupt("return", (!r || !o || o < Date.now()) && s ? this.refreshAccessToken() : {
                                        accessToken: r,
                                        accessTokenExpire: o
                                    });

                                  case 13:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "request",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a, n) {
                            var i, r, o, s, c, u, h, d, p, f, g, x, y, v, m, b;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (i = "x-tcb-trace_".concat(this.config.env), r = "application/x-www-form-urlencoded", 
                                    o = k({
                                        action: t,
                                        env: this.config.env,
                                        dataVersion: "2019-08-16"
                                    }, a), -1 !== st.indexOf(t)) {
                                        e.next = 10;
                                        break;
                                    }
                                    if (s = this._cache.keys.refreshTokenKey, e.t0 = this._cache.getStore(s), !e.t0) {
                                        e.next = 10;
                                        break;
                                    }
                                    return e.next = 9, this.getAccessToken();

                                  case 9:
                                    o.access_token = e.sent.accessToken;

                                  case 10:
                                    if ("storage.uploadFile" === t) {
                                        for (u in c = new FormData()) c.hasOwnProperty(u) && void 0 !== c[u] && c.append(u, o[u]);
                                        r = "multipart/form-data";
                                    } else for (h in r = "application/json", c = {}, o) void 0 !== o[h] && (c[h] = o[h]);
                                    return d = {
                                        headers: {
                                            "content-type": r
                                        }
                                    }, n && n.onUploadProgress && (d.onUploadProgress = n.onUploadProgress), (p = this._localCache.getStore(i)) && (d.headers["X-TCB-Trace"] = p), 
                                    f = a.parse, g = a.inQuery, x = a.search, y = {
                                        env: this.config.env
                                    }, f && (y.parse = !0), g && (y = k(k({}, g), y)), v = function(e, t) {
                                        var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, n = /\?/.test(t), i = "";
                                        for (var r in a) "" === i ? !n && (t += "?") : i += "&", i += "".concat(r, "=").concat(encodeURIComponent(a[r]));
                                        return /^http(s)?\:\/\//.test(t += i) ? t : "".concat(e).concat(t);
                                    }(Me, "//tcb-api.tencentcloudapi.com/web", y), x && (v += x), e.next = 22, this.post(k({
                                        url: v,
                                        data: c
                                    }, d));

                                  case 22:
                                    if (m = e.sent, (b = m.header && m.header["x-tcb-trace"]) && this._localCache.setStore(i, b), 
                                    (200 === Number(m.status) || 200 === Number(m.statusCode)) && m.data) {
                                        e.next = 26;
                                        break;
                                    }
                                    throw new we({
                                        code: "NETWORK_ERROR",
                                        message: "network request error"
                                    });

                                  case 26:
                                    return e.abrupt("return", m);

                                  case 27:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a, n) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "send",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r = arguments;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = r.length > 1 && void 0 !== r[1] ? r[1] : {}, e.next = 3, this.request(t, a, {
                                        onUploadProgress: a.onUploadProgress
                                    });

                                  case 3:
                                    if ("ACCESS_TOKEN_EXPIRED" !== (n = e.sent).data.code || -1 !== st.indexOf(t)) {
                                        e.next = 13;
                                        break;
                                    }
                                    return e.next = 7, this.refreshAccessToken();

                                  case 7:
                                    return e.next = 9, this.request(t, a, {
                                        onUploadProgress: a.onUploadProgress
                                    });

                                  case 9:
                                    if (!(i = e.sent).data.code) {
                                        e.next = 12;
                                        break;
                                    }
                                    throw new we({
                                        code: i.data.code,
                                        message: i.data.message
                                    });

                                  case 12:
                                    return e.abrupt("return", i.data);

                                  case 13:
                                    if (!n.data.code) {
                                        e.next = 15;
                                        break;
                                    }
                                    throw new we({
                                        code: n.data.code,
                                        message: n.data.message
                                    });

                                  case 15:
                                    return e.abrupt("return", n.data);

                                  case 16:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "setRefreshToken",
                    value: function(e) {
                        var t = this._cache.keys, a = t.accessTokenKey, n = t.accessTokenExpireKey, i = t.refreshTokenKey;
                        this._cache.removeStore(a), this._cache.removeStore(n), this._cache.setStore(i, e);
                    }
                } ]), e;
            }(), dt = {};
            function pt(e) {
                return dt[e];
            }
            var ft = function() {
                function e(t) {
                    (0, v.default)(this, e), this.config = t, this._cache = $e(t.env), this._request = pt(t.env);
                }
                return (0, m.default)(e, [ {
                    key: "setRefreshToken",
                    value: function(e) {
                        var t = this._cache.keys, a = t.accessTokenKey, n = t.accessTokenExpireKey, i = t.refreshTokenKey;
                        this._cache.removeStore(a), this._cache.removeStore(n), this._cache.setStore(i, e);
                    }
                }, {
                    key: "setAccessToken",
                    value: function(e, t) {
                        var a = this._cache.keys, n = a.accessTokenKey, i = a.accessTokenExpireKey;
                        this._cache.setStore(n, e), this._cache.setStore(i, t);
                    }
                }, {
                    key: "refreshUserInfo",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._request.send("auth.getUserInfo", {});

                                  case 2:
                                    return t = e.sent, a = t.data, e.abrupt("return", (this.setLocalUserInfo(a), a));

                                  case 5:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "setLocalUserInfo",
                    value: function(e) {
                        var t = this._cache.keys.userInfoKey;
                        this._cache.setStore(t, e);
                    }
                } ]), e;
            }(), gt = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !t) throw new we({
                        code: "PARAM_ERROR",
                        message: "envId is not defined"
                    });
                    this._envId = t, this._cache = $e(this._envId), this._request = pt(this._envId), 
                    this.setUserInfo();
                }
                return (0, m.default)(e, [ {
                    key: "linkWithTicket",
                    value: function(e) {
                        if ("string" != typeof e) throw new we({
                            code: "PARAM_ERROR",
                            message: "ticket must be string"
                        });
                        return this._request.send("auth.linkWithTicket", {
                            ticket: e
                        });
                    }
                }, {
                    key: "linkWithRedirect",
                    value: function(e) {
                        e.signInWithRedirect();
                    }
                }, {
                    key: "updatePassword",
                    value: function(e, t) {
                        return this._request.send("auth.updatePassword", {
                            oldPassword: t,
                            newPassword: e
                        });
                    }
                }, {
                    key: "updateEmail",
                    value: function(e) {
                        return this._request.send("auth.updateEmail", {
                            newEmail: e
                        });
                    }
                }, {
                    key: "updateUsername",
                    value: function(e) {
                        if ("string" != typeof e) throw new we({
                            code: "PARAM_ERROR",
                            message: "username must be a string"
                        });
                        return this._request.send("auth.updateUsername", {
                            username: e
                        });
                    }
                }, {
                    key: "getLinkedUidList",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._request.send("auth.getLinkedUidList", {});

                                  case 2:
                                    return t = e.sent, a = t.data, n = !1, i = a.users, e.abrupt("return", (i.forEach(function(e) {
                                        e.wxOpenId && e.wxPublicId && (n = !0);
                                    }), {
                                        users: i,
                                        hasPrimaryUid: n
                                    }));

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "setPrimaryUid",
                    value: function(e) {
                        return this._request.send("auth.setPrimaryUid", {
                            uid: e
                        });
                    }
                }, {
                    key: "unlink",
                    value: function(e) {
                        return this._request.send("auth.unlink", {
                            platform: e
                        });
                    }
                }, {
                    key: "update",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r, o, s, c, u;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = t.nickName, n = t.gender, i = t.avatarUrl, r = t.province, o = t.country, 
                                    s = t.city, e.next = 8, this._request.send("auth.updateUserInfo", {
                                        nickName: a,
                                        gender: n,
                                        avatarUrl: i,
                                        province: r,
                                        country: o,
                                        city: s
                                    });

                                  case 8:
                                    c = e.sent, u = c.data, this.setLocalUserInfo(u);

                                  case 11:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "refresh",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._request.send("auth.getUserInfo", {});

                                  case 2:
                                    return t = e.sent, a = t.data, e.abrupt("return", (this.setLocalUserInfo(a), a));

                                  case 5:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "setUserInfo",
                    value: function() {
                        var e = this, t = this._cache.keys.userInfoKey, a = this._cache.getStore(t);
                        [ "uid", "loginType", "openid", "wxOpenId", "wxPublicId", "unionId", "qqMiniOpenId", "email", "hasPassword", "customUserId", "nickName", "gender", "avatarUrl" ].forEach(function(t) {
                            e[t] = a[t];
                        }), this.location = {
                            country: a.country,
                            province: a.province,
                            city: a.city
                        };
                    }
                }, {
                    key: "setLocalUserInfo",
                    value: function(e) {
                        var t = this._cache.keys.userInfoKey;
                        this._cache.setStore(t, e), this.setUserInfo();
                    }
                } ]), e;
            }(), xt = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !t) throw new we({
                        code: "PARAM_ERROR",
                        message: "envId is not defined"
                    });
                    this._cache = $e(t);
                    var a = this._cache.keys, n = a.refreshTokenKey, i = a.accessTokenKey, r = a.accessTokenExpireKey, o = this._cache.getStore(n), s = this._cache.getStore(i), l = this._cache.getStore(r);
                    this.credential = {
                        refreshToken: o,
                        accessToken: s,
                        accessTokenExpire: l
                    }, this.user = new gt(t);
                }
                return (0, m.default)(e, [ {
                    key: "isAnonymousAuth",
                    get: function() {
                        return this.loginType === tt.ANONYMOUS;
                    }
                }, {
                    key: "isCustomAuth",
                    get: function() {
                        return this.loginType === tt.CUSTOM;
                    }
                }, {
                    key: "isWeixinAuth",
                    get: function() {
                        return this.loginType === tt.WECHAT || this.loginType === tt.WECHAT_OPEN || this.loginType === tt.WECHAT_PUBLIC;
                    }
                }, {
                    key: "loginType",
                    get: function() {
                        return this._cache.getStore(this._cache.keys.loginTypeKey);
                    }
                } ]), e;
            }(), yt = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "signIn",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i, r, o, s;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return this._cache.updatePersistence("local"), t = this._cache.keys, a = t.anonymousUuidKey, 
                                    n = t.refreshTokenKey, i = this._cache.getStore(a) || void 0, r = this._cache.getStore(n) || void 0, 
                                    e.next = 8, this._request.send("auth.signInAnonymously", {
                                        anonymous_uuid: i,
                                        refresh_token: r
                                    });

                                  case 8:
                                    if (!(o = e.sent).uuid || !o.refresh_token) {
                                        e.next = 20;
                                        break;
                                    }
                                    return this._setAnonymousUUID(o.uuid), this.setRefreshToken(o.refresh_token), e.next = 14, 
                                    this._request.refreshAccessToken();

                                  case 14:
                                    return Ze(at), Ze(it, {
                                        env: this.config.env,
                                        loginType: tt.ANONYMOUS,
                                        persistence: "local"
                                    }), s = new xt(this.config.env), e.next = 19, s.user.refresh();

                                  case 19:
                                    return e.abrupt("return", s);

                                  case 20:
                                    throw new we({
                                        message: "匿名登录失败"
                                    });

                                  case 21:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "linkAndRetrieveDataWithTicket",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r, o, s;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = this._cache.keys, n = a.anonymousUuidKey, i = a.refreshTokenKey, r = this._cache.getStore(n), 
                                    o = this._cache.getStore(i), e.next = 7, this._request.send("auth.linkAndRetrieveDataWithTicket", {
                                        anonymous_uuid: r,
                                        refresh_token: o,
                                        ticket: t
                                    });

                                  case 7:
                                    if (!(s = e.sent).refresh_token) {
                                        e.next = 16;
                                        break;
                                    }
                                    return this._clearAnonymousUUID(), this.setRefreshToken(s.refresh_token), e.next = 13, 
                                    this._request.refreshAccessToken();

                                  case 13:
                                    return Ze(rt, {
                                        env: this.config.env
                                    }), Ze(it, {
                                        loginType: tt.CUSTOM,
                                        persistence: "local"
                                    }), e.abrupt("return", {
                                        credential: {
                                            refreshToken: s.refresh_token
                                        }
                                    });

                                  case 16:
                                    throw new we({
                                        message: "匿名转化失败"
                                    });

                                  case 17:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "_setAnonymousUUID",
                    value: function(e) {
                        var t = this._cache.keys, a = t.anonymousUuidKey, n = t.loginTypeKey;
                        this._cache.removeStore(a), this._cache.setStore(a, e), this._cache.setStore(n, tt.ANONYMOUS);
                    }
                }, {
                    key: "_clearAnonymousUUID",
                    value: function() {
                        this._cache.removeStore(this._cache.keys.anonymousUuidKey);
                    }
                } ]), a;
            }(ft), vt = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "signIn",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if ("string" == typeof t) {
                                        e.next = 2;
                                        break;
                                    }
                                    throw new we({
                                        code: "PARAM_ERROR",
                                        message: "ticket must be a string"
                                    });

                                  case 2:
                                    return a = this._cache.keys.refreshTokenKey, e.next = 5, this._request.send("auth.signInWithTicket", {
                                        ticket: t,
                                        refresh_token: this._cache.getStore(a) || ""
                                    });

                                  case 5:
                                    if (!(n = e.sent).refresh_token) {
                                        e.next = 15;
                                        break;
                                    }
                                    return this.setRefreshToken(n.refresh_token), e.next = 10, this._request.refreshAccessToken();

                                  case 10:
                                    return Ze(at), Ze(it, {
                                        env: this.config.env,
                                        loginType: tt.CUSTOM,
                                        persistence: this.config.persistence
                                    }), e.next = 14, this.refreshUserInfo();

                                  case 14:
                                    return e.abrupt("return", new xt(this.config.env));

                                  case 15:
                                    throw new we({
                                        message: "自定义登录失败"
                                    });

                                  case 16:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                } ]), a;
            }(ft), mt = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "signIn",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            var n, i, r, o, s;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if ("string" == typeof t) {
                                        e.next = 2;
                                        break;
                                    }
                                    throw new we({
                                        code: "PARAM_ERROR",
                                        message: "email must be a string"
                                    });

                                  case 2:
                                    return n = this._cache.keys.refreshTokenKey, e.next = 5, this._request.send("auth.signIn", {
                                        loginType: "EMAIL",
                                        email: t,
                                        password: a,
                                        refresh_token: this._cache.getStore(n) || ""
                                    });

                                  case 5:
                                    if (i = e.sent, r = i.refresh_token, o = i.access_token, s = i.access_token_expire, 
                                    !r) {
                                        e.next = 22;
                                        break;
                                    }
                                    if (this.setRefreshToken(r), !o || !s) {
                                        e.next = 15;
                                        break;
                                    }
                                    this.setAccessToken(o, s), e.next = 17;
                                    break;

                                  case 15:
                                    return e.next = 17, this._request.refreshAccessToken();

                                  case 17:
                                    return e.next = 19, this.refreshUserInfo();

                                  case 19:
                                    return Ze(at), Ze(it, {
                                        env: this.config.env,
                                        loginType: tt.EMAIL,
                                        persistence: this.config.persistence
                                    }), e.abrupt("return", new xt(this.config.env));

                                  case 22:
                                    throw i.code ? new we({
                                        code: i.code,
                                        message: "邮箱登录失败: ".concat(i.message)
                                    }) : new we({
                                        message: "邮箱登录失败"
                                    });

                                  case 23:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "activate",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this._request.send("auth.activateEndUserMail", {
                                        token: t
                                    }));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "resetPasswordWithToken",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this._request.send("auth.resetPasswordWithToken", {
                                        token: t,
                                        newPassword: a
                                    }));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                } ]), a;
            }(ft), bt = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "signIn",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            var n, i, r, o, s;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if ("string" == typeof t) {
                                        e.next = 2;
                                        break;
                                    }
                                    throw new we({
                                        code: "PARAM_ERROR",
                                        message: "username must be a string"
                                    });

                                  case 2:
                                    return "string" != typeof a && (a = "", console.warn("password is empty")), n = this._cache.keys.refreshTokenKey, 
                                    e.next = 6, this._request.send("auth.signIn", {
                                        loginType: tt.USERNAME,
                                        username: t,
                                        password: a,
                                        refresh_token: this._cache.getStore(n) || ""
                                    });

                                  case 6:
                                    if (i = e.sent, r = i.refresh_token, o = i.access_token_expire, s = i.access_token, 
                                    !r) {
                                        e.next = 23;
                                        break;
                                    }
                                    if (this.setRefreshToken(r), !s || !o) {
                                        e.next = 16;
                                        break;
                                    }
                                    this.setAccessToken(s, o), e.next = 18;
                                    break;

                                  case 16:
                                    return e.next = 18, this._request.refreshAccessToken();

                                  case 18:
                                    return e.next = 20, this.refreshUserInfo();

                                  case 20:
                                    return Ze(at), Ze(it, {
                                        env: this.config.env,
                                        loginType: tt.USERNAME,
                                        persistence: this.config.persistence
                                    }), e.abrupt("return", new xt(this.config.env));

                                  case 23:
                                    throw i.code ? new we({
                                        code: i.code,
                                        message: "用户名密码登录失败: ".concat(i.message)
                                    }) : new we({
                                        message: "用户名密码登录失败"
                                    });

                                  case 24:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                } ]), a;
            }(ft), Tt = function() {
                function e(t) {
                    (0, v.default)(this, e), this.config = t, this._cache = $e(t.env), this._request = pt(t.env), 
                    this._onAnonymousConverted = this._onAnonymousConverted.bind(this), this._onLoginTypeChanged = this._onLoginTypeChanged.bind(this), 
                    Qe(it, this._onLoginTypeChanged);
                }
                return (0, m.default)(e, [ {
                    key: "currentUser",
                    get: function() {
                        var e = this.hasLoginState();
                        return e && e.user || null;
                    }
                }, {
                    key: "loginType",
                    get: function() {
                        return this._cache.getStore(this._cache.keys.loginTypeKey);
                    }
                }, {
                    key: "anonymousAuthProvider",
                    value: function() {
                        return new yt(this.config);
                    }
                }, {
                    key: "customAuthProvider",
                    value: function() {
                        return new vt(this.config);
                    }
                }, {
                    key: "emailAuthProvider",
                    value: function() {
                        return new mt(this.config);
                    }
                }, {
                    key: "usernameAuthProvider",
                    value: function() {
                        return new bt(this.config);
                    }
                }, {
                    key: "signInAnonymously",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", new yt(this.config).signIn());

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "signInWithEmailAndPassword",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", new mt(this.config).signIn(t, a));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "signInWithUsernameAndPassword",
                    value: function(e, t) {
                        return new bt(this.config).signIn(e, t);
                    }
                }, {
                    key: "linkAndRetrieveDataWithTicket",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return this._anonymousAuthProvider || (this._anonymousAuthProvider = new yt(this.config)), 
                                    Qe(rt, this._onAnonymousConverted), e.next = 3, this._anonymousAuthProvider.linkAndRetrieveDataWithTicket(t);

                                  case 3:
                                    return e.abrupt("return", e.sent);

                                  case 4:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "signOut",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i, r, o;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (this.loginType !== tt.ANONYMOUS) {
                                        e.next = 2;
                                        break;
                                    }
                                    throw new we({
                                        message: "匿名用户不支持登出操作"
                                    });

                                  case 2:
                                    if (t = this._cache.keys, a = t.refreshTokenKey, n = t.accessTokenKey, i = t.accessTokenExpireKey, 
                                    r = this._cache.getStore(a)) {
                                        e.next = 5;
                                        break;
                                    }
                                    return e.abrupt("return");

                                  case 5:
                                    return e.next = 7, this._request.send("auth.logout", {
                                        refresh_token: r
                                    });

                                  case 7:
                                    return o = e.sent, e.abrupt("return", (this._cache.removeStore(a), this._cache.removeStore(n), 
                                    this._cache.removeStore(i), Ze(at), Ze(it, {
                                        env: this.config.env,
                                        loginType: tt.NULL,
                                        persistence: this.config.persistence
                                    }), o));

                                  case 9:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "signUpWithEmailAndPassword",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this._request.send("auth.signUpWithEmailAndPassword", {
                                        email: t,
                                        password: a
                                    }));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "sendPasswordResetEmail",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this._request.send("auth.sendPasswordResetEmail", {
                                        email: t
                                    }));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "onLoginStateChanged",
                    value: function(e) {
                        var t = this;
                        Qe(at, function() {
                            var a = t.hasLoginState();
                            e.call(t, a);
                        });
                        var a = this.hasLoginState();
                        e.call(this, a);
                    }
                }, {
                    key: "onLoginStateExpired",
                    value: function(e) {
                        Qe(nt, e.bind(this));
                    }
                }, {
                    key: "onAccessTokenRefreshed",
                    value: function(e) {
                        Qe(ot, e.bind(this));
                    }
                }, {
                    key: "onAnonymousConverted",
                    value: function(e) {
                        Qe(rt, e.bind(this));
                    }
                }, {
                    key: "onLoginTypeChanged",
                    value: function(e) {
                        var t = this;
                        Qe(it, function() {
                            var a = t.hasLoginState();
                            e.call(t, a);
                        });
                    }
                }, {
                    key: "getAccessToken",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this._request.getAccessToken();

                                  case 2:
                                    return e.t0 = e.sent.accessToken, e.t1 = this.config.env, e.abrupt("return", {
                                        accessToken: e.t0,
                                        env: e.t1
                                    });

                                  case 5:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "hasLoginState",
                    value: function() {
                        var e = this._cache.keys.refreshTokenKey;
                        return this._cache.getStore(e) ? new xt(this.config.env) : null;
                    }
                }, {
                    key: "isUsernameRegistered",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if ("string" == typeof t) {
                                        e.next = 2;
                                        break;
                                    }
                                    throw new we({
                                        code: "PARAM_ERROR",
                                        message: "username must be a string"
                                    });

                                  case 2:
                                    return e.next = 4, this._request.send("auth.isUsernameRegistered", {
                                        username: t
                                    });

                                  case 4:
                                    return a = e.sent, n = a.data, e.abrupt("return", n && n.isRegistered);

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getLoginState",
                    value: function() {
                        return Promise.resolve(this.hasLoginState());
                    }
                }, {
                    key: "signInWithTicket",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", new vt(this.config).signIn(t));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "shouldRefreshAccessToken",
                    value: function(e) {
                        this._request._shouldRefreshAccessTokenHook = e.bind(this);
                    }
                }, {
                    key: "getUserInfo",
                    value: function() {
                        return this._request.send("auth.getUserInfo", {}).then(function(e) {
                            return e.code ? e : k(k({}, e.data), {}, {
                                requestId: e.seqId
                            });
                        });
                    }
                }, {
                    key: "getAuthHeader",
                    value: function() {
                        var e = this._cache.keys, t = e.refreshTokenKey, a = e.accessTokenKey, n = this._cache.getStore(t);
                        return {
                            "x-cloudbase-credentials": this._cache.getStore(a) + "/@@/" + n
                        };
                    }
                }, {
                    key: "_onAnonymousConverted",
                    value: function(e) {
                        e.data.env === this.config.env && this._cache.updatePersistence(this.config.persistence);
                    }
                }, {
                    key: "_onLoginTypeChanged",
                    value: function(e) {
                        var t = e.data, a = t.loginType, n = t.persistence;
                        t.env === this.config.env && (this._cache.updatePersistence(n), this._cache.setStore(this._cache.keys.loginTypeKey, a));
                    }
                } ]), e;
            }(), wt = function(e, t) {
                t = t || ze();
                var a = pt(this.config.env), n = e.cloudPath, i = e.filePath, r = e.onUploadProgress, o = e.fileType, s = void 0 === o ? "image" : o;
                return a.send("storage.getUploadMetadata", {
                    path: n
                }).then(function(e) {
                    var o = e.data, l = o.url, c = o.authorization, u = o.token, h = o.fileId, d = o.cosFileId, p = e.requestId, f = {
                        key: n,
                        signature: c,
                        "x-cos-meta-fileid": d,
                        success_action_status: "201",
                        "x-cos-security-token": u
                    };
                    a.upload({
                        url: l,
                        data: f,
                        file: i,
                        name: n,
                        fileType: s,
                        onUploadProgress: r
                    }).then(function(e) {
                        201 === e.statusCode ? t(null, {
                            fileID: h,
                            requestId: p
                        }) : t(new we({
                            code: "STORAGE_REQUEST_FAIL",
                            message: "STORAGE_REQUEST_FAIL: ".concat(e.data)
                        }));
                    }).catch(function(e) {
                        t(e);
                    });
                }).catch(function(e) {
                    t(e);
                }), t.promise;
            }, St = function(e, t) {
                t = t || ze();
                var a = pt(this.config.env), n = e.cloudPath;
                return a.send("storage.getUploadMetadata", {
                    path: n
                }).then(function(e) {
                    t(null, e);
                }).catch(function(e) {
                    t(e);
                }), t.promise;
            }, Pt = function(e, t) {
                var a = e.fileList;
                if (t = t || ze(), !a || !Array.isArray(a)) return {
                    code: "INVALID_PARAM",
                    message: "fileList必须是非空的数组"
                };
                var n, i = w(a);
                try {
                    for (i.s(); !(n = i.n()).done; ) {
                        var r = n.value;
                        if (!r || "string" != typeof r) return {
                            code: "INVALID_PARAM",
                            message: "fileList的元素必须是非空的字符串"
                        };
                    }
                } catch (e) {
                    i.e(e);
                } finally {
                    i.f();
                }
                var o = {
                    fileid_list: a
                };
                return pt(this.config.env).send("storage.batchDeleteFile", o).then(function(e) {
                    e.code ? t(null, e) : t(null, {
                        fileList: e.data.delete_list,
                        requestId: e.requestId
                    });
                }).catch(function(e) {
                    t(e);
                }), t.promise;
            }, kt = function(e, t) {
                var a = e.fileList;
                t = t || ze(), a && Array.isArray(a) || t(null, {
                    code: "INVALID_PARAM",
                    message: "fileList必须是非空的数组"
                });
                var n, i = [], r = w(a);
                try {
                    for (r.s(); !(n = r.n()).done; ) {
                        var o = n.value;
                        "object" == (0, u.default)(o) ? (o.hasOwnProperty("fileID") && o.hasOwnProperty("maxAge") || t(null, {
                            code: "INVALID_PARAM",
                            message: "fileList的元素必须是包含fileID和maxAge的对象"
                        }), i.push({
                            fileid: o.fileID,
                            max_age: o.maxAge
                        })) : "string" == typeof o ? i.push({
                            fileid: o
                        }) : t(null, {
                            code: "INVALID_PARAM",
                            message: "fileList的元素必须是字符串"
                        });
                    }
                } catch (e) {
                    r.e(e);
                } finally {
                    r.f();
                }
                var s = {
                    file_list: i
                };
                return pt(this.config.env).send("storage.batchGetDownloadUrl", s).then(function(e) {
                    e.code ? t(null, e) : t(null, {
                        fileList: e.data.download_list,
                        requestId: e.requestId
                    });
                }).catch(function(e) {
                    t(e);
                }), t.promise;
            }, At = function() {
                var e = (0, d.default)(l.default.mark(function e(t, a) {
                    var n, i, r, o;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return n = t.fileID, e.next = 3, kt.call(this, {
                                fileList: [ {
                                    fileID: n,
                                    maxAge: 600
                                } ]
                            });

                          case 3:
                            if ("SUCCESS" === (i = e.sent.fileList[0]).code) {
                                e.next = 6;
                                break;
                            }
                            return e.abrupt("return", a ? a(i) : new Promise(function(e) {
                                e(i);
                            }));

                          case 6:
                            if (r = pt(this.config.env), o = i.download_url, o = encodeURI(o), a) {
                                e.next = 10;
                                break;
                            }
                            return e.abrupt("return", r.download({
                                url: o
                            }));

                          case 10:
                            return e.t0 = a, e.next = 13, r.download({
                                url: o
                            });

                          case 13:
                            e.t1 = e.sent, (0, e.t0)(e.t1);

                          case 15:
                          case "end":
                            return e.stop();
                        }
                    }, e, this);
                }));
                return function(t, a) {
                    return e.apply(this, arguments);
                };
            }(), _t = function(e, t) {
                var a, n = e.name, i = e.data, r = e.query, o = e.parse, s = e.search, l = t || ze();
                try {
                    a = i ? JSON.stringify(i) : "";
                } catch (n) {
                    return Promise.reject(n);
                }
                if (!n) return Promise.reject(new we({
                    code: "PARAM_ERROR",
                    message: "函数名不能为空"
                }));
                var c = {
                    inQuery: r,
                    parse: o,
                    search: s,
                    function_name: n,
                    request_data: a
                };
                return pt(this.config.env).send("functions.invokeFunction", c).then(function(e) {
                    if (e.code) l(null, e); else {
                        var t = e.data.response_data;
                        if (o) l(null, {
                            result: t,
                            requestId: e.requestId
                        }); else try {
                            t = JSON.parse(e.data.response_data), l(null, {
                                result: t,
                                requestId: e.requestId
                            });
                        } catch (e) {
                            l(new we({
                                message: "response data must be json"
                            }));
                        }
                    }
                    return l.promise;
                }).catch(function(e) {
                    l(e);
                }), l.promise;
            }, Ct = {
                timeout: 15e3,
                persistence: "session"
            }, Dt = {}, Bt = new (function() {
                function e(t) {
                    (0, v.default)(this, e), this.config = t || this.config, this.authObj = void 0;
                }
                return (0, m.default)(e, [ {
                    key: "init",
                    value: function(t) {
                        switch (Ue.adapter || (this.requestClient = new Ue.adapter.reqClass({
                            timeout: t.timeout || 5e3,
                            timeoutMsg: "请求在".concat((t.timeout || 5e3) / 1e3, "s内未完成，已中断")
                        })), this.config = k(k({}, Ct), t), !0) {
                          case this.config.timeout > 6e5:
                            console.warn("timeout大于可配置上限[10分钟]，已重置为上限数值"), this.config.timeout = 6e5;
                            break;

                          case this.config.timeout < 100:
                            console.warn("timeout小于可配置下限[100ms]，已重置为下限数值"), this.config.timeout = 100;
                        }
                        return new e(this.config);
                    }
                }, {
                    key: "auth",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.persistence;
                        if (this.authObj) return this.authObj;
                        var a, n = t || Ue.adapter.primaryStorage || Ct.persistence;
                        return n !== this.config.persistence && (this.config.persistence = n), function(e) {
                            var t = e.env;
                            He[t] = new Ge(e), Je[t] = new Ge(k(k({}, e), {}, {
                                persistence: "local"
                            }));
                        }(this.config), a = this.config, dt[a.env] = new ht(a), this.authObj = new Tt(this.config), 
                        this.authObj;
                    }
                }, {
                    key: "on",
                    value: function(e, t) {
                        return Qe.apply(this, [ e, t ]);
                    }
                }, {
                    key: "off",
                    value: function(e, t) {
                        return et.apply(this, [ e, t ]);
                    }
                }, {
                    key: "callFunction",
                    value: function(e, t) {
                        return _t.apply(this, [ e, t ]);
                    }
                }, {
                    key: "deleteFile",
                    value: function(e, t) {
                        return Pt.apply(this, [ e, t ]);
                    }
                }, {
                    key: "getTempFileURL",
                    value: function(e, t) {
                        return kt.apply(this, [ e, t ]);
                    }
                }, {
                    key: "downloadFile",
                    value: function(e, t) {
                        return At.apply(this, [ e, t ]);
                    }
                }, {
                    key: "uploadFile",
                    value: function(e, t) {
                        return wt.apply(this, [ e, t ]);
                    }
                }, {
                    key: "getUploadMetadata",
                    value: function(e, t) {
                        return St.apply(this, [ e, t ]);
                    }
                }, {
                    key: "registerExtension",
                    value: function(e) {
                        Dt[e.name] = e;
                    }
                }, {
                    key: "invokeExtension",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t, a) {
                            var n;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (n = Dt[t]) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new we({
                                        message: "扩展".concat(t, " 必须先注册")
                                    });

                                  case 3:
                                    return e.next = 5, n.invoke(a, this);

                                  case 5:
                                    return e.abrupt("return", e.sent);

                                  case 6:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t, a) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "useAdapters",
                    value: function(e) {
                        var t = function(e) {
                            var t, a, n = w((t = e, "[object Array]" === Object.prototype.toString.call(t) ? e : [ e ]));
                            try {
                                for (n.s(); !(a = n.n()).done; ) {
                                    var i = a.value, r = i.isMatch, o = i.genAdapter, s = i.runtime;
                                    if (r()) return {
                                        adapter: o(),
                                        runtime: s
                                    };
                                }
                            } catch (e) {
                                n.e(e);
                            } finally {
                                n.f();
                            }
                        }(e) || {}, a = t.adapter, n = t.runtime;
                        a && (Ue.adapter = a), n && (Ue.runtime = n);
                    }
                } ]), e;
            }())();
            function It(e, t, a) {
                void 0 === a && (a = {});
                var n = /\?/.test(t), i = "";
                for (var r in a) "" === i ? !n && (t += "?") : i += "&", i += r + "=" + encodeURIComponent(a[r]);
                return /^http(s)?:\/\//.test(t += i) ? t : "" + e + t;
            }
            var Rt = function() {
                function e() {
                    (0, v.default)(this, e);
                }
                return (0, m.default)(e, [ {
                    key: "post",
                    value: function(e) {
                        var t = e.url, a = e.data, n = e.headers;
                        return new Promise(function(e, i) {
                            Se.request({
                                url: It("https:", t),
                                data: a,
                                method: "POST",
                                header: n,
                                success: function(t) {
                                    e(t);
                                },
                                fail: function(e) {
                                    i(e);
                                }
                            });
                        });
                    }
                }, {
                    key: "upload",
                    value: function(e) {
                        return new Promise(function(t, a) {
                            var n = e.url, i = e.file, r = e.data, o = e.headers, s = e.fileType, l = Se.uploadFile({
                                url: It("https:", n),
                                name: "file",
                                formData: Object.assign({}, r),
                                filePath: i,
                                fileType: s,
                                header: o,
                                success: function(e) {
                                    var a = {
                                        statusCode: e.statusCode,
                                        data: e.data || {}
                                    };
                                    200 === e.statusCode && r.success_action_status && (a.statusCode = parseInt(r.success_action_status, 10)), 
                                    t(a);
                                },
                                fail: function(e) {
                                    a(new Error(e.errMsg || "uploadFile:fail"));
                                }
                            });
                            "function" == typeof e.onUploadProgress && l && "function" == typeof l.onProgressUpdate && l.onProgressUpdate(function(t) {
                                e.onUploadProgress({
                                    loaded: t.totalBytesSent,
                                    total: t.totalBytesExpectedToSend
                                });
                            });
                        });
                    }
                } ]), e;
            }(), Lt = {
                setItem: function(e, t) {
                    Se.setStorageSync(e, t);
                },
                getItem: function(e) {
                    return Se.getStorageSync(e);
                },
                removeItem: function(e) {
                    Se.removeStorageSync(e);
                },
                clear: function() {
                    Se.clearStorageSync();
                }
            }, Mt = {
                genAdapter: function() {
                    return {
                        root: {},
                        reqClass: Rt,
                        localStorage: Lt,
                        primaryStorage: "local"
                    };
                },
                isMatch: function() {
                    return !0;
                },
                runtime: "uni_app"
            };
            Bt.useAdapters(Mt);
            var Ft = Bt, Ot = Ft.init;
            Ft.init = function(e) {
                e.env = e.spaceId;
                var t = Ot.call(this, e);
                t.config.provider = "tencent", t.config.spaceId = e.spaceId;
                var a = t.auth;
                return t.auth = function(e) {
                    var t = a.call(this, e);
                    return [ "linkAndRetrieveDataWithTicket", "signInAnonymously", "signOut", "getAccessToken", "getLoginState", "signInWithTicket", "getUserInfo" ].forEach(function(e) {
                        var a;
                        t[e] = (a = t[e], function(e) {
                            var t = me(e = e || {}), n = t.success, i = t.fail, r = t.complete;
                            if (!(n || i || r)) return a.call(this, e);
                            a.call(this, e).then(function(e) {
                                n && n(e), r && r(e);
                            }, function(e) {
                                i && i(e), r && r(e);
                            });
                        }).bind(t);
                    }), t;
                }, t.customAuth = t.auth, t;
            };
            var Et = Ft, zt = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "getAccessToken",
                    value: function() {
                        var e = this;
                        return new Promise(function(t, a) {
                            var n = "Anonymous_Access_token";
                            e.setAccessToken(n), t(n);
                        });
                    }
                }, {
                    key: "setupRequest",
                    value: function(e, t) {
                        var a = Object.assign({}, e, {
                            spaceId: this.config.spaceId,
                            timestamp: Date.now()
                        }), n = {
                            "Content-Type": "application/json"
                        };
                        "auth" !== t && (a.token = this.accessToken, n["x-basement-token"] = this.accessToken), 
                        n["x-serverless-sign"] = De(a, this.config.clientSecret);
                        var i = _e();
                        n["x-client-info"] = encodeURIComponent(JSON.stringify(i));
                        var r = Pe().token;
                        return n["x-client-token"] = r, {
                            url: this.config.requestUrl,
                            method: "POST",
                            data: a,
                            dataType: "json",
                            header: JSON.parse(JSON.stringify(n))
                        };
                    }
                }, {
                    key: "uploadFileToOSS",
                    value: function(e) {
                        var t = this, a = e.url, n = e.formData, i = e.name, r = e.filePath, o = e.fileType, s = e.onUploadProgress;
                        return new Promise(function(e, l) {
                            var c = t.adapter.uploadFile({
                                url: a,
                                formData: n,
                                name: i,
                                filePath: r,
                                fileType: o,
                                success: function(t) {
                                    t && t.statusCode < 400 ? e(t) : l(new we({
                                        code: "UPLOAD_FAILED",
                                        message: "文件上传失败"
                                    }));
                                },
                                fail: function(e) {
                                    l(new we({
                                        code: e.code || "UPLOAD_FAILED",
                                        message: e.message || e.errMsg || "文件上传失败"
                                    }));
                                }
                            });
                            "function" == typeof s && c && "function" == typeof c.onProgressUpdate && c.onProgressUpdate(function(e) {
                                s({
                                    loaded: e.totalBytesSent,
                                    total: e.totalBytesExpectedToSend
                                });
                            });
                        });
                    }
                }, {
                    key: "uploadFile",
                    value: function(e) {
                        var t, a = this, n = e.filePath, i = e.cloudPath, r = e.fileType, o = void 0 === r ? "image" : r, s = e.onUploadProgress;
                        if (!i) throw new we({
                            code: "CLOUDPATH_REQUIRED",
                            message: "cloudPath不可为空"
                        });
                        return this.getOSSUploadOptionsFromPath({
                            cloudPath: i
                        }).then(function(e) {
                            var i = e.result, r = i.url, l = i.formData, c = i.name;
                            t = e.result.fileUrl;
                            var u = {
                                url: r,
                                formData: l,
                                name: c,
                                filePath: n,
                                fileType: o
                            };
                            return a.uploadFileToOSS(Object.assign({}, u, {
                                onUploadProgress: s
                            }));
                        }).then(function() {
                            return a.reportOSSUpload({
                                cloudPath: i
                            });
                        }).then(function(e) {
                            return new Promise(function(a, i) {
                                e.success ? a({
                                    success: !0,
                                    filePath: n,
                                    fileID: t
                                }) : i(new we({
                                    code: "UPLOAD_FAILED",
                                    message: "文件上传失败"
                                }));
                            });
                        });
                    }
                }, {
                    key: "deleteFile",
                    value: function(e) {
                        var t = e.fileList, a = {
                            method: "serverless.file.resource.delete",
                            params: JSON.stringify({
                                fileList: t
                            })
                        };
                        return this.request(this.setupRequest(a)).then(function(e) {
                            if (e.success) return e.result;
                            throw new we({
                                code: "DELETE_FILE_FAILED",
                                message: "删除文件失败"
                            });
                        });
                    }
                }, {
                    key: "getTempFileURL",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.fileList, a = e.maxAge;
                        if (!Array.isArray(t) || 0 === t.length) throw new we({
                            code: "INVALID_PARAM",
                            message: "fileList的元素必须是非空的字符串"
                        });
                        var n = {
                            method: "serverless.file.resource.getTempFileURL",
                            params: JSON.stringify({
                                fileList: t,
                                maxAge: a
                            })
                        };
                        return this.request(this.setupRequest(n)).then(function(e) {
                            if (e.success) return {
                                fileList: e.result.fileList.map(function(e) {
                                    return {
                                        fileID: e.fileID,
                                        tempFileURL: e.tempFileURL
                                    };
                                })
                            };
                            throw new we({
                                code: "GET_TEMP_FILE_URL_FAILED",
                                message: "获取临时文件链接失败"
                            });
                        });
                    }
                } ]), a;
            }(Re), Nt = {
                init: function(e) {
                    var t = new zt(e), a = {
                        signInAnonymously: function() {
                            return t.authorize();
                        },
                        getLoginState: function() {
                            return Promise.resolve(!1);
                        }
                    };
                    return t.auth = function() {
                        return a;
                    }, t.customAuth = t.auth, t;
                }
            }, jt = _(function(e, t) {
                e.exports = C.enc.Hex;
            });
            function Ut() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = t.data, n = t.functionName, i = t.method, r = t.headers, o = t.signHeaderKeys, s = void 0 === o ? [] : o, l = t.config, u = Date.now(), h = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
                    var t = 16 * Math.random() | 0;
                    return ("x" === e ? t : 3 & t | 8).toString(16);
                }), d = Object.assign({}, r, {
                    "x-from-app-id": l.appId,
                    "x-from-env-id": l.envId,
                    "x-to-env-id": l.envId,
                    "x-from-instance-id": u,
                    "x-from-function-name": n,
                    "x-client-timestamp": u,
                    "x-alipay-source": "client",
                    "x-request-id": h,
                    "x-alipay-callid": h
                }), p = [ "x-from-app-id", "x-from-env-id", "x-to-env-id", "x-from-instance-id", "x-from-function-name", "x-client-timestamp" ].concat(s), f = e.split("?") || [], g = (0, 
                c.default)(f, 2), x = g[0], y = void 0 === x ? "" : x, v = g[1], m = void 0 === v ? "" : v, b = function(e) {
                    var t = e.signedHeaders.join(";"), a = e.signedHeaders.map(function(t) {
                        return "".concat(t.toLowerCase(), ":").concat(e.headers[t], "\n");
                    }).join(""), n = Oe(e.body).toString(jt), i = "".concat(e.method.toUpperCase(), "\n").concat(e.path, "\n").concat(e.query, "\n").concat(a, "\n").concat(t, "\n").concat(n, "\n"), r = Oe(i).toString(jt), o = "HMAC-SHA256\n".concat(e.timestamp, "\n").concat(r, "\n"), s = Ee(o, e.secretKey).toString(jt);
                    return "HMAC-SHA256 Credential=".concat(e.secretId, ", SignedHeaders=").concat(t, ", Signature=").concat(s);
                }({
                    path: y,
                    query: m,
                    method: i,
                    headers: d,
                    timestamp: u,
                    body: JSON.stringify(a),
                    secretId: l.secretId,
                    secretKey: l.secretKey,
                    signedHeaders: p.sort()
                });
                return {
                    url: "".concat(l.endpoint).concat(e.replace(/^\//, "")),
                    headers: Object.assign({}, d, {
                        Authorization: b
                    })
                };
            }
            function Wt(e) {
                var t = e.url, a = e.data, n = e.method, i = void 0 === n ? "POST" : n, r = e.headers, o = void 0 === r ? {} : r;
                return new Promise(function(e, n) {
                    Se.request({
                        url: t,
                        method: i,
                        data: a,
                        header: o,
                        dataType: "json",
                        complete: function() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            if (!t.statusCode || t.statusCode >= 400) {
                                var a = t.data || {}, i = a.errMsg;
                                return n(new we({
                                    code: "SYS_ERR",
                                    message: i || t.errMsg || "request:fail"
                                }));
                            }
                            e({
                                status: t.statusCode,
                                data: t.data,
                                headers: t.header
                            });
                        }
                    });
                });
            }
            function qt(e, t) {
                var a = e.path, n = e.data, i = e.method, r = void 0 === i ? "GET" : i, o = Ut(a, {
                    functionName: "",
                    data: n,
                    method: r,
                    headers: {
                        "x-alipay-cloud-mode": "oss",
                        "x-data-api-type": "oss",
                        "x-expire-timestamp": Date.now() + 6e4
                    },
                    signHeaderKeys: [ "x-data-api-type", "x-expire-timestamp" ],
                    config: t
                });
                return Wt({
                    url: o.url,
                    data: n,
                    method: r,
                    headers: o.headers
                }).then(function(e) {
                    var t = e.data || {};
                    if (!t.success) throw new we({
                        code: e.code,
                        message: e.message,
                        requestId: e.trace_id
                    });
                    return t.data || {};
                }).catch(function(e) {
                    throw new we({
                        code: e.errCode,
                        message: e.errMsg,
                        requestId: e.requestId
                    });
                });
            }
            function Kt() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t = e.trim().replace(/^cloud:\/\//, ""), a = t.indexOf("/");
                if (a <= 0) throw new we({
                    code: "INVALID_PARAM",
                    message: "fileID不合法"
                });
                var n = t.substring(0, a), i = t.substring(a + 1);
                return n !== this.config.envId && console.warn("file ".concat(e, " does not belong to env ").concat(this.config.envId)), 
                i;
            }
            var Gt = function() {
                function e(t) {
                    (0, v.default)(this, e), [ "spaceId", "spaceAppId", "accessKey", "secretKey" ].forEach(function(e) {
                        if (!Object.prototype.hasOwnProperty.call(t, e)) throw new Error("".concat(e, " required"));
                    });
                    var a = t.spaceAppId, n = t.accessKey, i = (0, s.default)(t, T);
                    this.config = Object.assign({}, {
                        endpoint: t.endpoint || "https://".concat(t.envId, ".api-hz.cloudbasefunction.cn/"),
                        envId: t.spaceId,
                        appId: a,
                        secretId: n
                    }, i);
                }
                return (0, m.default)(e, [ {
                    key: "callFunction",
                    value: function(e) {
                        return function(e, t) {
                            var a = e.name, n = e.data, i = "POST", r = Ut("/functions/invokeFunction", {
                                functionName: a,
                                data: n,
                                method: i,
                                headers: {
                                    "x-to-function-name": a
                                },
                                signHeaderKeys: [ "x-to-function-name" ],
                                config: t
                            });
                            return Wt({
                                url: r.url,
                                data: n,
                                method: i,
                                headers: r.headers
                            }).then(function(e) {
                                return e.errCode = 0, e.success = !0, e.requestId = e.requestID || e.requestId, 
                                e.result = e.data, delete e.requestID, delete e.data, e;
                            }).catch(function(e) {
                                throw new we({
                                    code: e.errCode,
                                    message: e.errMsg,
                                    requestId: e.requestId
                                });
                            });
                        }(e, this.config);
                    }
                }, {
                    key: "uploadFileToOSS",
                    value: function(e) {
                        var t = e.url, a = e.filePath, n = e.fileType, i = e.formData, r = e.onUploadProgress;
                        return new Promise(function(e, o) {
                            var s = Se.uploadFile({
                                url: t,
                                filePath: a,
                                fileType: n,
                                formData: i,
                                success: function(t) {
                                    t && t.statusCode < 400 ? e(t) : o(new we({
                                        code: "UPLOAD_FAILED",
                                        message: "文件上传失败"
                                    }));
                                },
                                fail: function(e) {
                                    o(new we({
                                        code: e.code || "UPLOAD_FAILED",
                                        message: e.message || e.errMsg || "文件上传失败"
                                    }));
                                }
                            });
                            "function" == typeof r && s && "function" == typeof s.onProgressUpdate && s.onProgressUpdate(function(e) {
                                r({
                                    loaded: e.totalBytesSent,
                                    total: e.totalBytesExpectedToSend
                                });
                            });
                        });
                    }
                }, {
                    key: "uploadFile",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r, o, s, c, u, h, d, p;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (a = t.filePath, n = t.cloudPath, i = void 0 === n ? "" : n, r = t.fileType, 
                                    o = void 0 === r ? "image" : r, s = t.onUploadProgress, "string" === E(i)) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath必须为字符串类型"
                                    });

                                  case 3:
                                    if (i = i.trim()) {
                                        e.next = 5;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath不可为空"
                                    });

                                  case 5:
                                    if (!/:\/\//.test(i)) {
                                        e.next = 7;
                                        break;
                                    }
                                    throw new we({
                                        code: "INVALID_PARAM",
                                        message: "cloudPath不合法"
                                    });

                                  case 7:
                                    return e.next = 9, qt({
                                        path: "/".concat(i.replace(/^\//, ""), "?post_url")
                                    }, this.config);

                                  case 9:
                                    return c = e.sent, u = c.file_id, h = c.upload_url, d = c.form_data, p = d && d.reduce(function(e, t) {
                                        return e[t.key] = t.value, e;
                                    }, {}), e.abrupt("return", this.uploadFileToOSS({
                                        url: h,
                                        filePath: a,
                                        fileType: o,
                                        formData: p,
                                        onUploadProgress: s
                                    }).then(function() {
                                        return {
                                            fileID: u
                                        };
                                    }));

                                  case 15:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getTempFileURL",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n = this;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = t.fileList, e.abrupt("return", new Promise(function(e, t) {
                                        (!a || a.length < 0) && t(new we({
                                            errCode: "INVALID_PARAM",
                                            errMsg: "fileList不能为空数组"
                                        })), a.length > 50 && t(new we({
                                            errCode: "INVALID_PARAM",
                                            errMsg: "fileList数组长度不能超过50"
                                        }));
                                        var i, r = [], o = w(a);
                                        try {
                                            for (o.s(); !(i = o.n()).done; ) {
                                                var s = i.value;
                                                "string" !== E(s) && t(new we({
                                                    errCode: "INVALID_PARAM",
                                                    errMsg: "fileList的元素必须是非空的字符串"
                                                }));
                                                var l = Kt.call(n, s);
                                                r.push({
                                                    file_id: l,
                                                    expire: 600
                                                });
                                            }
                                        } catch (e) {
                                            o.e(e);
                                        } finally {
                                            o.f();
                                        }
                                        qt({
                                            path: "/?download_url",
                                            data: {
                                                file_list: r
                                            },
                                            method: "POST"
                                        }, n.config).then(function(t) {
                                            var a = t.file_list;
                                            e({
                                                fileList: (void 0 === a ? [] : a).map(function(e) {
                                                    return {
                                                        fileID: e.file_id,
                                                        tempFileURL: e.download_url
                                                    };
                                                })
                                            });
                                        }).catch(function(e) {
                                            return t(e);
                                        });
                                    }));

                                  case 2:
                                  case "end":
                                    return e.stop();
                                }
                            }, e);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "deleteFile",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n = this;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = t.fileList, e.abrupt("return", new Promise(function(e, t) {
                                        (!a || a.length < 0) && t(new we({
                                            errCode: "INVALID_PARAM",
                                            errMsg: "fileList不能为空数组"
                                        })), a.length > 50 && t(new we({
                                            errCode: "INVALID_PARAM",
                                            errMsg: "fileList数组长度不能超过50"
                                        }));
                                        var i, r = [], o = w(a);
                                        try {
                                            for (o.s(); !(i = o.n()).done; ) {
                                                var s = i.value;
                                                "string" !== E(s) && t(new we({
                                                    errCode: "INVALID_PARAM",
                                                    errMsg: "fileList的元素必须是非空的字符串"
                                                })), r.push(Kt.call(n, s));
                                            }
                                        } catch (e) {
                                            o.e(e);
                                        } finally {
                                            o.f();
                                        }
                                        qt({
                                            path: "/?delete",
                                            data: {
                                                file_list: r
                                            },
                                            method: "POST"
                                        }, n.config).then(function(t) {
                                            var a = t.file_list;
                                            e({
                                                fileList: (void 0 === a ? [] : a).map(function(e) {
                                                    return {
                                                        fileID: e.file_id,
                                                        tempFileURL: e.download_url
                                                    };
                                                })
                                            });
                                        }).catch(function(e) {
                                            return t(e);
                                        });
                                    }));

                                  case 2:
                                  case "end":
                                    return e.stop();
                                }
                            }, e);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                } ]), e;
            }(), Ht = {
                init: function(e) {
                    e.envId = e.spaceId, e.provider = "alipay";
                    var t = new Gt(e);
                    return t.auth = function() {
                        return {
                            signInAnonymously: function() {
                                return Promise.resolve();
                            },
                            getLoginState: function() {
                                return Promise.resolve(!0);
                            }
                        };
                    }, t;
                }
            };
            function Jt(e) {
                var t, a = e.data;
                t = _e();
                var n = JSON.parse(JSON.stringify(a || {}));
                if (Object.assign(n, {
                    clientInfo: t
                }), !n.uniIdToken) {
                    var i = Pe().token;
                    i && (n.uniIdToken = i);
                }
                return n;
            }
            function $t() {
                return Xt.apply(this, arguments);
            }
            function Xt() {
                return (Xt = (0, d.default)(l.default.mark(function e() {
                    var t, a, n, i, r, o, s, c, u, h, d = this, p = arguments;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return t = p.length > 0 && void 0 !== p[0] ? p[0] : {}, a = t.name, n = t.data, 
                            e.next = 3, this.__dev__.initLocalNetwork();

                          case 3:
                            return i = this.__dev__, r = i.localAddress, o = i.localPort, s = {
                                aliyun: "aliyun",
                                tencent: "tcb",
                                alipay: "alipay"
                            }[this.config.provider], c = this.config.spaceId, u = "http://".concat(r, ":").concat(o, "/system/check-function"), 
                            h = "http://".concat(r, ":").concat(o, "/cloudfunctions/").concat(a), e.abrupt("return", new Promise(function(e, t) {
                                Se.request({
                                    method: "POST",
                                    url: u,
                                    data: {
                                        name: a,
                                        platform: J,
                                        provider: s,
                                        spaceId: c
                                    },
                                    timeout: 3e3,
                                    success: function(t) {
                                        e(t);
                                    },
                                    fail: function() {
                                        e({
                                            data: {
                                                code: "NETWORK_ERROR",
                                                message: "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下，自动切换为已部署的云函数。"
                                            }
                                        });
                                    }
                                });
                            }).then(function() {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.data, a = t || {}, n = a.code, i = a.message;
                                return {
                                    code: 0 === n ? 0 : n || "SYS_ERR",
                                    message: i || "SYS_ERR"
                                };
                            }).then(function(e) {
                                var t = e.code, i = e.message;
                                if (0 !== t) {
                                    switch (t) {
                                      case "MODULE_ENCRYPTED":
                                        console.error("此云函数（".concat(a, "）依赖加密公共模块不可本地调试，自动切换为云端已部署的云函数"));
                                        break;

                                      case "FUNCTION_ENCRYPTED":
                                        console.error("此云函数（".concat(a, "）已加密不可本地调试，自动切换为云端已部署的云函数"));
                                        break;

                                      case "ACTION_ENCRYPTED":
                                        console.error(i || "需要访问加密的uni-clientDB-action，自动切换为云端环境");
                                        break;

                                      case "NETWORK_ERROR":
                                        var r = "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下";
                                        throw console.error(r), new Error(r);

                                      case "SWITCH_TO_CLOUD":
                                        break;

                                      default:
                                        var o = "检测本地调试服务出现错误：".concat(i, "，请检查网络环境或重启客户端再试");
                                        throw console.error(o), new Error(o);
                                    }
                                    return d._callCloudFunction({
                                        name: a,
                                        data: n
                                    });
                                }
                                return new Promise(function(e, t) {
                                    var a = Jt.call(d, {
                                        data: n
                                    });
                                    Se.request({
                                        method: "POST",
                                        url: h,
                                        data: {
                                            provider: s,
                                            platform: J,
                                            param: a
                                        },
                                        success: function() {
                                            var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n = a.statusCode, i = a.data;
                                            return !n || n >= 400 ? t(new we({
                                                code: i.code || "SYS_ERR",
                                                message: i.message || "request:fail"
                                            })) : e({
                                                result: i
                                            });
                                        },
                                        fail: function(e) {
                                            t(new we({
                                                code: e.code || e.errCode || "SYS_ERR",
                                                message: e.message || e.errMsg || "request:fail"
                                            }));
                                        }
                                    });
                                });
                            }));

                          case 5:
                          case "end":
                            return e.stop();
                        }
                    }, e, this);
                }))).apply(this, arguments);
            }
            var Vt = [ {
                rule: /fc_function_not_found|FUNCTION_NOT_FOUND/,
                content: "，云函数[{functionName}]在云端不存在，请检查此云函数名称是否正确以及该云函数是否已上传到服务空间",
                mode: "append"
            } ], Yt = /[\\^$.*+?()[\]{}|]/g, Qt = RegExp(Yt.source);
            function Zt(e, t, a) {
                return e.replace(new RegExp((n = t) && Qt.test(n) ? n.replace(Yt, "\\$&") : n, "g"), a);
                var n;
            }
            var ea = "none", ta = "request", aa = "response", na = function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = t.secretType, n = t.uniCloudIns;
                    (0, v.default)(this, e), this.clientType = "", this.secretType = a || ea, this.uniCloudIns = n;
                    var i, r = this.uniCloudIns.config, o = r.provider, s = r.spaceId;
                    this.provider = o, this.spaceId = s, this.scopedGlobalCache = (i = this.uniCloudIns, 
                    Y("_globalUniCloudSecureNetworkCache__{spaceId}".replace("{spaceId}", i.config.spaceId)));
                }
                return (0, m.default)(e, [ {
                    key: "getSystemInfo",
                    value: function() {
                        return this._systemInfo || (this._systemInfo = Ae()), this._systemInfo;
                    }
                }, {
                    key: "appId",
                    get: function() {
                        return this.getSystemInfo().appId;
                    }
                }, {
                    key: "deviceId",
                    get: function() {
                        return this.getSystemInfo().deviceId;
                    }
                }, {
                    key: "encryptData",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this.secretType === ea ? t : this.platformEncryptData(t));

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "decryptResult",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (this.secretType !== ea) {
                                        e.next = 2;
                                        break;
                                    }
                                    return e.abrupt("return", t);

                                  case 2:
                                    return n = (a = t || {}).errCode, i = a.content, e.abrupt("return", n || !i ? t : this.secretType === ta ? i : this.platformDecryptResult(t));

                                  case 4:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "wrapVerifyClientCallFunction",
                    value: function(e) {
                        var t = this;
                        return (0, d.default)(l.default.mark(function a() {
                            var n, i, r, o, s, c = arguments;
                            return l.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    return n = c.length > 0 && void 0 !== c[0] ? c[0] : {}, i = n.name, r = n.data, 
                                    o = void 0 === r ? {} : r, a.next = 3, t.prepare();

                                  case 3:
                                    return a.next = 5, t.platformGetSignOption();

                                  case 5:
                                    return (o = JSON.parse(JSON.stringify(o)))._uniCloudOptions = a.sent, a.next = 8, 
                                    e({
                                        name: i,
                                        data: o
                                    });

                                  case 8:
                                    if (s = a.sent, a.t0 = t.isClientKeyNotFound(s), !a.t0) {
                                        a.next = 19;
                                        break;
                                    }
                                    return a.next = 13, t.prepare({
                                        forceUpdate: !0
                                    });

                                  case 13:
                                    return a.next = 15, t.platformGetSignOption();

                                  case 15:
                                    return o._uniCloudOptions = a.sent, a.next = 18, e({
                                        name: i,
                                        data: o
                                    });

                                  case 18:
                                    s = a.sent;

                                  case 19:
                                    return a.abrupt("return", s);

                                  case 20:
                                  case "end":
                                    return a.stop();
                                }
                            }, a);
                        }));
                    }
                }, {
                    key: "wrapEncryptDataCallFunction",
                    value: function(e) {
                        var t = this;
                        return (0, d.default)(l.default.mark(function a() {
                            var n, i, r, o, s, c, u, h = arguments;
                            return l.default.wrap(function(a) {
                                for (;;) switch (a.prev = a.next) {
                                  case 0:
                                    return n = h.length > 0 && void 0 !== h[0] ? h[0] : {}, i = n.name, r = n.data, 
                                    o = void 0 === r ? {} : r, a.next = 3, t.prepare();

                                  case 3:
                                    return a.next = 5, t.encryptData(o);

                                  case 5:
                                    return s = a.sent, a.next = 8, e({
                                        name: i,
                                        data: s
                                    });

                                  case 8:
                                    if (c = a.sent, !t.isClientKeyNotFound(c)) {
                                        a.next = 21;
                                        break;
                                    }
                                    return a.next = 12, t.prepare({
                                        forceUpdate: !0
                                    });

                                  case 12:
                                    return a.next = 14, t.encryptData(o);

                                  case 14:
                                    return u = a.sent, a.next = 17, t.platformGetSignOption();

                                  case 17:
                                    return o._uniCloudOptions = a.sent, a.next = 20, e({
                                        name: i,
                                        data: u
                                    });

                                  case 20:
                                    c = a.sent;

                                  case 21:
                                    return a.next = 23, t.decryptResult(c.result);

                                  case 23:
                                    return c.result = a.sent, a.abrupt("return", c);

                                  case 25:
                                  case "end":
                                    return a.stop();
                                }
                            }, a);
                        }));
                    }
                } ]), e;
            }();
            /*! MIT License. Copyright 2015-2018 Richard Moore <me@ricmoo.com>. See LICENSE.txt. */            function ia(e) {
                return parseInt(e) === e;
            }
            function ra(e) {
                if (!ia(e.length)) return !1;
                for (var t = 0; t < e.length; t++) if (!ia(e[t]) || e[t] < 0 || e[t] > 255) return !1;
                return !0;
            }
            function oa(e, t) {
                if (e.buffer && "Uint8Array" === e.name) return t && (e = e.slice ? e.slice() : Array.prototype.slice.call(e)), 
                e;
                if (Array.isArray(e)) {
                    if (!ra(e)) throw new Error("Array contains invalid value: " + e);
                    return new Uint8Array(e);
                }
                if (ia(e.length) && ra(e)) return new Uint8Array(e);
                throw new Error("unsupported array-like object");
            }
            function sa(e) {
                return new Uint8Array(e);
            }
            function la(e, t, a, n, i) {
                null == n && null == i || (e = e.slice ? e.slice(n, i) : Array.prototype.slice.call(e, n, i)), 
                t.set(e, a);
            }
            var ca, ua = {
                toBytes: function(e) {
                    var t = [], a = 0;
                    for (e = encodeURI(e); a < e.length; ) {
                        var n = e.charCodeAt(a++);
                        37 === n ? (t.push(parseInt(e.substr(a, 2), 16)), a += 2) : t.push(n);
                    }
                    return oa(t);
                },
                fromBytes: function(e) {
                    for (var t = [], a = 0; a < e.length; ) {
                        var n = e[a];
                        n < 128 ? (t.push(String.fromCharCode(n)), a++) : n > 191 && n < 224 ? (t.push(String.fromCharCode((31 & n) << 6 | 63 & e[a + 1])), 
                        a += 2) : (t.push(String.fromCharCode((15 & n) << 12 | (63 & e[a + 1]) << 6 | 63 & e[a + 2])), 
                        a += 3);
                    }
                    return t.join("");
                }
            }, ha = (ca = "0123456789abcdef", {
                toBytes: function(e) {
                    for (var t = [], a = 0; a < e.length; a += 2) t.push(parseInt(e.substr(a, 2), 16));
                    return t;
                },
                fromBytes: function(e) {
                    for (var t = [], a = 0; a < e.length; a++) {
                        var n = e[a];
                        t.push(ca[(240 & n) >> 4] + ca[15 & n]);
                    }
                    return t.join("");
                }
            }), da = {
                16: 10,
                24: 12,
                32: 14
            }, pa = [ 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145 ], fa = [ 99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215, 171, 118, 202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175, 156, 164, 114, 192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165, 229, 241, 113, 216, 49, 21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18, 128, 226, 235, 39, 178, 117, 9, 131, 44, 26, 27, 110, 90, 160, 82, 59, 214, 179, 41, 227, 47, 132, 83, 209, 0, 237, 32, 252, 177, 91, 106, 203, 190, 57, 74, 76, 88, 207, 208, 239, 170, 251, 67, 77, 51, 133, 69, 249, 2, 127, 80, 60, 159, 168, 81, 163, 64, 143, 146, 157, 56, 245, 188, 182, 218, 33, 16, 255, 243, 210, 205, 12, 19, 236, 95, 151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115, 96, 129, 79, 220, 34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219, 224, 50, 58, 10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121, 231, 200, 55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8, 186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189, 139, 138, 112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 65, 153, 45, 15, 176, 84, 187, 22 ], ga = [ 82, 9, 106, 213, 48, 54, 165, 56, 191, 64, 163, 158, 129, 243, 215, 251, 124, 227, 57, 130, 155, 47, 255, 135, 52, 142, 67, 68, 196, 222, 233, 203, 84, 123, 148, 50, 166, 194, 35, 61, 238, 76, 149, 11, 66, 250, 195, 78, 8, 46, 161, 102, 40, 217, 36, 178, 118, 91, 162, 73, 109, 139, 209, 37, 114, 248, 246, 100, 134, 104, 152, 22, 212, 164, 92, 204, 93, 101, 182, 146, 108, 112, 72, 80, 253, 237, 185, 218, 94, 21, 70, 87, 167, 141, 157, 132, 144, 216, 171, 0, 140, 188, 211, 10, 247, 228, 88, 5, 184, 179, 69, 6, 208, 44, 30, 143, 202, 63, 15, 2, 193, 175, 189, 3, 1, 19, 138, 107, 58, 145, 17, 65, 79, 103, 220, 234, 151, 242, 207, 206, 240, 180, 230, 115, 150, 172, 116, 34, 231, 173, 53, 133, 226, 249, 55, 232, 28, 117, 223, 110, 71, 241, 26, 113, 29, 41, 197, 137, 111, 183, 98, 14, 170, 24, 190, 27, 252, 86, 62, 75, 198, 210, 121, 32, 154, 219, 192, 254, 120, 205, 90, 244, 31, 221, 168, 51, 136, 7, 199, 49, 177, 18, 16, 89, 39, 128, 236, 95, 96, 81, 127, 169, 25, 181, 74, 13, 45, 229, 122, 159, 147, 201, 156, 239, 160, 224, 59, 77, 174, 42, 245, 176, 200, 235, 187, 60, 131, 83, 153, 97, 23, 43, 4, 126, 186, 119, 214, 38, 225, 105, 20, 99, 85, 33, 12, 125 ], xa = [ 3328402341, 4168907908, 4000806809, 4135287693, 4294111757, 3597364157, 3731845041, 2445657428, 1613770832, 33620227, 3462883241, 1445669757, 3892248089, 3050821474, 1303096294, 3967186586, 2412431941, 528646813, 2311702848, 4202528135, 4026202645, 2992200171, 2387036105, 4226871307, 1101901292, 3017069671, 1604494077, 1169141738, 597466303, 1403299063, 3832705686, 2613100635, 1974974402, 3791519004, 1033081774, 1277568618, 1815492186, 2118074177, 4126668546, 2211236943, 1748251740, 1369810420, 3521504564, 4193382664, 3799085459, 2883115123, 1647391059, 706024767, 134480908, 2512897874, 1176707941, 2646852446, 806885416, 932615841, 168101135, 798661301, 235341577, 605164086, 461406363, 3756188221, 3454790438, 1311188841, 2142417613, 3933566367, 302582043, 495158174, 1479289972, 874125870, 907746093, 3698224818, 3025820398, 1537253627, 2756858614, 1983593293, 3084310113, 2108928974, 1378429307, 3722699582, 1580150641, 327451799, 2790478837, 3117535592, 0, 3253595436, 1075847264, 3825007647, 2041688520, 3059440621, 3563743934, 2378943302, 1740553945, 1916352843, 2487896798, 2555137236, 2958579944, 2244988746, 3151024235, 3320835882, 1336584933, 3992714006, 2252555205, 2588757463, 1714631509, 293963156, 2319795663, 3925473552, 67240454, 4269768577, 2689618160, 2017213508, 631218106, 1269344483, 2723238387, 1571005438, 2151694528, 93294474, 1066570413, 563977660, 1882732616, 4059428100, 1673313503, 2008463041, 2950355573, 1109467491, 537923632, 3858759450, 4260623118, 3218264685, 2177748300, 403442708, 638784309, 3287084079, 3193921505, 899127202, 2286175436, 773265209, 2479146071, 1437050866, 4236148354, 2050833735, 3362022572, 3126681063, 840505643, 3866325909, 3227541664, 427917720, 2655997905, 2749160575, 1143087718, 1412049534, 999329963, 193497219, 2353415882, 3354324521, 1807268051, 672404540, 2816401017, 3160301282, 369822493, 2916866934, 3688947771, 1681011286, 1949973070, 336202270, 2454276571, 201721354, 1210328172, 3093060836, 2680341085, 3184776046, 1135389935, 3294782118, 965841320, 831886756, 3554993207, 4068047243, 3588745010, 2345191491, 1849112409, 3664604599, 26054028, 2983581028, 2622377682, 1235855840, 3630984372, 2891339514, 4092916743, 3488279077, 3395642799, 4101667470, 1202630377, 268961816, 1874508501, 4034427016, 1243948399, 1546530418, 941366308, 1470539505, 1941222599, 2546386513, 3421038627, 2715671932, 3899946140, 1042226977, 2521517021, 1639824860, 227249030, 260737669, 3765465232, 2084453954, 1907733956, 3429263018, 2420656344, 100860677, 4160157185, 470683154, 3261161891, 1781871967, 2924959737, 1773779408, 394692241, 2579611992, 974986535, 664706745, 3655459128, 3958962195, 731420851, 571543859, 3530123707, 2849626480, 126783113, 865375399, 765172662, 1008606754, 361203602, 3387549984, 2278477385, 2857719295, 1344809080, 2782912378, 59542671, 1503764984, 160008576, 437062935, 1707065306, 3622233649, 2218934982, 3496503480, 2185314755, 697932208, 1512910199, 504303377, 2075177163, 2824099068, 1841019862, 739644986 ], ya = [ 2781242211, 2230877308, 2582542199, 2381740923, 234877682, 3184946027, 2984144751, 1418839493, 1348481072, 50462977, 2848876391, 2102799147, 434634494, 1656084439, 3863849899, 2599188086, 1167051466, 2636087938, 1082771913, 2281340285, 368048890, 3954334041, 3381544775, 201060592, 3963727277, 1739838676, 4250903202, 3930435503, 3206782108, 4149453988, 2531553906, 1536934080, 3262494647, 484572669, 2923271059, 1783375398, 1517041206, 1098792767, 49674231, 1334037708, 1550332980, 4098991525, 886171109, 150598129, 2481090929, 1940642008, 1398944049, 1059722517, 201851908, 1385547719, 1699095331, 1587397571, 674240536, 2704774806, 252314885, 3039795866, 151914247, 908333586, 2602270848, 1038082786, 651029483, 1766729511, 3447698098, 2682942837, 454166793, 2652734339, 1951935532, 775166490, 758520603, 3000790638, 4004797018, 4217086112, 4137964114, 1299594043, 1639438038, 3464344499, 2068982057, 1054729187, 1901997871, 2534638724, 4121318227, 1757008337, 0, 750906861, 1614815264, 535035132, 3363418545, 3988151131, 3201591914, 1183697867, 3647454910, 1265776953, 3734260298, 3566750796, 3903871064, 1250283471, 1807470800, 717615087, 3847203498, 384695291, 3313910595, 3617213773, 1432761139, 2484176261, 3481945413, 283769337, 100925954, 2180939647, 4037038160, 1148730428, 3123027871, 3813386408, 4087501137, 4267549603, 3229630528, 2315620239, 2906624658, 3156319645, 1215313976, 82966005, 3747855548, 3245848246, 1974459098, 1665278241, 807407632, 451280895, 251524083, 1841287890, 1283575245, 337120268, 891687699, 801369324, 3787349855, 2721421207, 3431482436, 959321879, 1469301956, 4065699751, 2197585534, 1199193405, 2898814052, 3887750493, 724703513, 2514908019, 2696962144, 2551808385, 3516813135, 2141445340, 1715741218, 2119445034, 2872807568, 2198571144, 3398190662, 700968686, 3547052216, 1009259540, 2041044702, 3803995742, 487983883, 1991105499, 1004265696, 1449407026, 1316239930, 504629770, 3683797321, 168560134, 1816667172, 3837287516, 1570751170, 1857934291, 4014189740, 2797888098, 2822345105, 2754712981, 936633572, 2347923833, 852879335, 1133234376, 1500395319, 3084545389, 2348912013, 1689376213, 3533459022, 3762923945, 3034082412, 4205598294, 133428468, 634383082, 2949277029, 2398386810, 3913789102, 403703816, 3580869306, 2297460856, 1867130149, 1918643758, 607656988, 4049053350, 3346248884, 1368901318, 600565992, 2090982877, 2632479860, 557719327, 3717614411, 3697393085, 2249034635, 2232388234, 2430627952, 1115438654, 3295786421, 2865522278, 3633334344, 84280067, 33027830, 303828494, 2747425121, 1600795957, 4188952407, 3496589753, 2434238086, 1486471617, 658119965, 3106381470, 953803233, 334231800, 3005978776, 857870609, 3151128937, 1890179545, 2298973838, 2805175444, 3056442267, 574365214, 2450884487, 550103529, 1233637070, 4289353045, 2018519080, 2057691103, 2399374476, 4166623649, 2148108681, 387583245, 3664101311, 836232934, 3330556482, 3100665960, 3280093505, 2955516313, 2002398509, 287182607, 3413881008, 4238890068, 3597515707, 975967766 ], va = [ 1671808611, 2089089148, 2006576759, 2072901243, 4061003762, 1807603307, 1873927791, 3310653893, 810573872, 16974337, 1739181671, 729634347, 4263110654, 3613570519, 2883997099, 1989864566, 3393556426, 2191335298, 3376449993, 2106063485, 4195741690, 1508618841, 1204391495, 4027317232, 2917941677, 3563566036, 2734514082, 2951366063, 2629772188, 2767672228, 1922491506, 3227229120, 3082974647, 4246528509, 2477669779, 644500518, 911895606, 1061256767, 4144166391, 3427763148, 878471220, 2784252325, 3845444069, 4043897329, 1905517169, 3631459288, 827548209, 356461077, 67897348, 3344078279, 593839651, 3277757891, 405286936, 2527147926, 84871685, 2595565466, 118033927, 305538066, 2157648768, 3795705826, 3945188843, 661212711, 2999812018, 1973414517, 152769033, 2208177539, 745822252, 439235610, 455947803, 1857215598, 1525593178, 2700827552, 1391895634, 994932283, 3596728278, 3016654259, 695947817, 3812548067, 795958831, 2224493444, 1408607827, 3513301457, 0, 3979133421, 543178784, 4229948412, 2982705585, 1542305371, 1790891114, 3410398667, 3201918910, 961245753, 1256100938, 1289001036, 1491644504, 3477767631, 3496721360, 4012557807, 2867154858, 4212583931, 1137018435, 1305975373, 861234739, 2241073541, 1171229253, 4178635257, 33948674, 2139225727, 1357946960, 1011120188, 2679776671, 2833468328, 1374921297, 2751356323, 1086357568, 2408187279, 2460827538, 2646352285, 944271416, 4110742005, 3168756668, 3066132406, 3665145818, 560153121, 271589392, 4279952895, 4077846003, 3530407890, 3444343245, 202643468, 322250259, 3962553324, 1608629855, 2543990167, 1154254916, 389623319, 3294073796, 2817676711, 2122513534, 1028094525, 1689045092, 1575467613, 422261273, 1939203699, 1621147744, 2174228865, 1339137615, 3699352540, 577127458, 712922154, 2427141008, 2290289544, 1187679302, 3995715566, 3100863416, 339486740, 3732514782, 1591917662, 186455563, 3681988059, 3762019296, 844522546, 978220090, 169743370, 1239126601, 101321734, 611076132, 1558493276, 3260915650, 3547250131, 2901361580, 1655096418, 2443721105, 2510565781, 3828863972, 2039214713, 3878868455, 3359869896, 928607799, 1840765549, 2374762893, 3580146133, 1322425422, 2850048425, 1823791212, 1459268694, 4094161908, 3928346602, 1706019429, 2056189050, 2934523822, 135794696, 3134549946, 2022240376, 628050469, 779246638, 472135708, 2800834470, 3032970164, 3327236038, 3894660072, 3715932637, 1956440180, 522272287, 1272813131, 3185336765, 2340818315, 2323976074, 1888542832, 1044544574, 3049550261, 1722469478, 1222152264, 50660867, 4127324150, 236067854, 1638122081, 895445557, 1475980887, 3117443513, 2257655686, 3243809217, 489110045, 2662934430, 3778599393, 4162055160, 2561878936, 288563729, 1773916777, 3648039385, 2391345038, 2493985684, 2612407707, 505560094, 2274497927, 3911240169, 3460925390, 1442818645, 678973480, 3749357023, 2358182796, 2717407649, 2306869641, 219617805, 3218761151, 3862026214, 1120306242, 1756942440, 1103331905, 2578459033, 762796589, 252780047, 2966125488, 1425844308, 3151392187, 372911126 ], ma = [ 1667474886, 2088535288, 2004326894, 2071694838, 4075949567, 1802223062, 1869591006, 3318043793, 808472672, 16843522, 1734846926, 724270422, 4278065639, 3621216949, 2880169549, 1987484396, 3402253711, 2189597983, 3385409673, 2105378810, 4210693615, 1499065266, 1195886990, 4042263547, 2913856577, 3570689971, 2728590687, 2947541573, 2627518243, 2762274643, 1920112356, 3233831835, 3082273397, 4261223649, 2475929149, 640051788, 909531756, 1061110142, 4160160501, 3435941763, 875846760, 2779116625, 3857003729, 4059105529, 1903268834, 3638064043, 825316194, 353713962, 67374088, 3351728789, 589522246, 3284360861, 404236336, 2526454071, 84217610, 2593830191, 117901582, 303183396, 2155911963, 3806477791, 3958056653, 656894286, 2998062463, 1970642922, 151591698, 2206440989, 741110872, 437923380, 454765878, 1852748508, 1515908788, 2694904667, 1381168804, 993742198, 3604373943, 3014905469, 690584402, 3823320797, 791638366, 2223281939, 1398011302, 3520161977, 0, 3991743681, 538992704, 4244381667, 2981218425, 1532751286, 1785380564, 3419096717, 3200178535, 960056178, 1246420628, 1280103576, 1482221744, 3486468741, 3503319995, 4025428677, 2863326543, 4227536621, 1128514950, 1296947098, 859002214, 2240123921, 1162203018, 4193849577, 33687044, 2139062782, 1347481760, 1010582648, 2678045221, 2829640523, 1364325282, 2745433693, 1077985408, 2408548869, 2459086143, 2644360225, 943212656, 4126475505, 3166494563, 3065430391, 3671750063, 555836226, 269496352, 4294908645, 4092792573, 3537006015, 3452783745, 202118168, 320025894, 3974901699, 1600119230, 2543297077, 1145359496, 387397934, 3301201811, 2812801621, 2122220284, 1027426170, 1684319432, 1566435258, 421079858, 1936954854, 1616945344, 2172753945, 1330631070, 3705438115, 572679748, 707427924, 2425400123, 2290647819, 1179044492, 4008585671, 3099120491, 336870440, 3739122087, 1583276732, 185277718, 3688593069, 3772791771, 842159716, 976899700, 168435220, 1229577106, 101059084, 606366792, 1549591736, 3267517855, 3553849021, 2897014595, 1650632388, 2442242105, 2509612081, 3840161747, 2038008818, 3890688725, 3368567691, 926374254, 1835907034, 2374863873, 3587531953, 1313788572, 2846482505, 1819063512, 1448540844, 4109633523, 3941213647, 1701162954, 2054852340, 2930698567, 134748176, 3132806511, 2021165296, 623210314, 774795868, 471606328, 2795958615, 3031746419, 3334885783, 3907527627, 3722280097, 1953799400, 522133822, 1263263126, 3183336545, 2341176845, 2324333839, 1886425312, 1044267644, 3048588401, 1718004428, 1212733584, 50529542, 4143317495, 235803164, 1633788866, 892690282, 1465383342, 3115962473, 2256965911, 3250673817, 488449850, 2661202215, 3789633753, 4177007595, 2560144171, 286339874, 1768537042, 3654906025, 2391705863, 2492770099, 2610673197, 505291324, 2273808917, 3924369609, 3469625735, 1431699370, 673740880, 3755965093, 2358021891, 2711746649, 2307489801, 218961690, 3217021541, 3873845719, 1111672452, 1751693520, 1094828930, 2576986153, 757954394, 252645662, 2964376443, 1414855848, 3149649517, 370555436 ], ba = [ 1374988112, 2118214995, 437757123, 975658646, 1001089995, 530400753, 2902087851, 1273168787, 540080725, 2910219766, 2295101073, 4110568485, 1340463100, 3307916247, 641025152, 3043140495, 3736164937, 632953703, 1172967064, 1576976609, 3274667266, 2169303058, 2370213795, 1809054150, 59727847, 361929877, 3211623147, 2505202138, 3569255213, 1484005843, 1239443753, 2395588676, 1975683434, 4102977912, 2572697195, 666464733, 3202437046, 4035489047, 3374361702, 2110667444, 1675577880, 3843699074, 2538681184, 1649639237, 2976151520, 3144396420, 4269907996, 4178062228, 1883793496, 2403728665, 2497604743, 1383856311, 2876494627, 1917518562, 3810496343, 1716890410, 3001755655, 800440835, 2261089178, 3543599269, 807962610, 599762354, 33778362, 3977675356, 2328828971, 2809771154, 4077384432, 1315562145, 1708848333, 101039829, 3509871135, 3299278474, 875451293, 2733856160, 92987698, 2767645557, 193195065, 1080094634, 1584504582, 3178106961, 1042385657, 2531067453, 3711829422, 1306967366, 2438237621, 1908694277, 67556463, 1615861247, 429456164, 3602770327, 2302690252, 1742315127, 2968011453, 126454664, 3877198648, 2043211483, 2709260871, 2084704233, 4169408201, 0, 159417987, 841739592, 504459436, 1817866830, 4245618683, 260388950, 1034867998, 908933415, 168810852, 1750902305, 2606453969, 607530554, 202008497, 2472011535, 3035535058, 463180190, 2160117071, 1641816226, 1517767529, 470948374, 3801332234, 3231722213, 1008918595, 303765277, 235474187, 4069246893, 766945465, 337553864, 1475418501, 2943682380, 4003061179, 2743034109, 4144047775, 1551037884, 1147550661, 1543208500, 2336434550, 3408119516, 3069049960, 3102011747, 3610369226, 1113818384, 328671808, 2227573024, 2236228733, 3535486456, 2935566865, 3341394285, 496906059, 3702665459, 226906860, 2009195472, 733156972, 2842737049, 294930682, 1206477858, 2835123396, 2700099354, 1451044056, 573804783, 2269728455, 3644379585, 2362090238, 2564033334, 2801107407, 2776292904, 3669462566, 1068351396, 742039012, 1350078989, 1784663195, 1417561698, 4136440770, 2430122216, 775550814, 2193862645, 2673705150, 1775276924, 1876241833, 3475313331, 3366754619, 270040487, 3902563182, 3678124923, 3441850377, 1851332852, 3969562369, 2203032232, 3868552805, 2868897406, 566021896, 4011190502, 3135740889, 1248802510, 3936291284, 699432150, 832877231, 708780849, 3332740144, 899835584, 1951317047, 4236429990, 3767586992, 866637845, 4043610186, 1106041591, 2144161806, 395441711, 1984812685, 1139781709, 3433712980, 3835036895, 2664543715, 1282050075, 3240894392, 1181045119, 2640243204, 25965917, 4203181171, 4211818798, 3009879386, 2463879762, 3910161971, 1842759443, 2597806476, 933301370, 1509430414, 3943906441, 3467192302, 3076639029, 3776767469, 2051518780, 2631065433, 1441952575, 404016761, 1942435775, 1408749034, 1610459739, 3745345300, 2017778566, 3400528769, 3110650942, 941896748, 3265478751, 371049330, 3168937228, 675039627, 4279080257, 967311729, 135050206, 3635733660, 1683407248, 2076935265, 3576870512, 1215061108, 3501741890 ], Ta = [ 1347548327, 1400783205, 3273267108, 2520393566, 3409685355, 4045380933, 2880240216, 2471224067, 1428173050, 4138563181, 2441661558, 636813900, 4233094615, 3620022987, 2149987652, 2411029155, 1239331162, 1730525723, 2554718734, 3781033664, 46346101, 310463728, 2743944855, 3328955385, 3875770207, 2501218972, 3955191162, 3667219033, 768917123, 3545789473, 692707433, 1150208456, 1786102409, 2029293177, 1805211710, 3710368113, 3065962831, 401639597, 1724457132, 3028143674, 409198410, 2196052529, 1620529459, 1164071807, 3769721975, 2226875310, 486441376, 2499348523, 1483753576, 428819965, 2274680428, 3075636216, 598438867, 3799141122, 1474502543, 711349675, 129166120, 53458370, 2592523643, 2782082824, 4063242375, 2988687269, 3120694122, 1559041666, 730517276, 2460449204, 4042459122, 2706270690, 3446004468, 3573941694, 533804130, 2328143614, 2637442643, 2695033685, 839224033, 1973745387, 957055980, 2856345839, 106852767, 1371368976, 4181598602, 1033297158, 2933734917, 1179510461, 3046200461, 91341917, 1862534868, 4284502037, 605657339, 2547432937, 3431546947, 2003294622, 3182487618, 2282195339, 954669403, 3682191598, 1201765386, 3917234703, 3388507166, 0, 2198438022, 1211247597, 2887651696, 1315723890, 4227665663, 1443857720, 507358933, 657861945, 1678381017, 560487590, 3516619604, 975451694, 2970356327, 261314535, 3535072918, 2652609425, 1333838021, 2724322336, 1767536459, 370938394, 182621114, 3854606378, 1128014560, 487725847, 185469197, 2918353863, 3106780840, 3356761769, 2237133081, 1286567175, 3152976349, 4255350624, 2683765030, 3160175349, 3309594171, 878443390, 1988838185, 3704300486, 1756818940, 1673061617, 3403100636, 272786309, 1075025698, 545572369, 2105887268, 4174560061, 296679730, 1841768865, 1260232239, 4091327024, 3960309330, 3497509347, 1814803222, 2578018489, 4195456072, 575138148, 3299409036, 446754879, 3629546796, 4011996048, 3347532110, 3252238545, 4270639778, 915985419, 3483825537, 681933534, 651868046, 2755636671, 3828103837, 223377554, 2607439820, 1649704518, 3270937875, 3901806776, 1580087799, 4118987695, 3198115200, 2087309459, 2842678573, 3016697106, 1003007129, 2802849917, 1860738147, 2077965243, 164439672, 4100872472, 32283319, 2827177882, 1709610350, 2125135846, 136428751, 3874428392, 3652904859, 3460984630, 3572145929, 3593056380, 2939266226, 824852259, 818324884, 3224740454, 930369212, 2801566410, 2967507152, 355706840, 1257309336, 4148292826, 243256656, 790073846, 2373340630, 1296297904, 1422699085, 3756299780, 3818836405, 457992840, 3099667487, 2135319889, 77422314, 1560382517, 1945798516, 788204353, 1521706781, 1385356242, 870912086, 325965383, 2358957921, 2050466060, 2388260884, 2313884476, 4006521127, 901210569, 3990953189, 1014646705, 1503449823, 1062597235, 2031621326, 3212035895, 3931371469, 1533017514, 350174575, 2256028891, 2177544179, 1052338372, 741876788, 1606591296, 1914052035, 213705253, 2334669897, 1107234197, 1899603969, 3725069491, 2631447780, 2422494913, 1635502980, 1893020342, 1950903388, 1120974935 ], wa = [ 2807058932, 1699970625, 2764249623, 1586903591, 1808481195, 1173430173, 1487645946, 59984867, 4199882800, 1844882806, 1989249228, 1277555970, 3623636965, 3419915562, 1149249077, 2744104290, 1514790577, 459744698, 244860394, 3235995134, 1963115311, 4027744588, 2544078150, 4190530515, 1608975247, 2627016082, 2062270317, 1507497298, 2200818878, 567498868, 1764313568, 3359936201, 2305455554, 2037970062, 1047239e3, 1910319033, 1337376481, 2904027272, 2892417312, 984907214, 1243112415, 830661914, 861968209, 2135253587, 2011214180, 2927934315, 2686254721, 731183368, 1750626376, 4246310725, 1820824798, 4172763771, 3542330227, 48394827, 2404901663, 2871682645, 671593195, 3254988725, 2073724613, 145085239, 2280796200, 2779915199, 1790575107, 2187128086, 472615631, 3029510009, 4075877127, 3802222185, 4107101658, 3201631749, 1646252340, 4270507174, 1402811438, 1436590835, 3778151818, 3950355702, 3963161475, 4020912224, 2667994737, 273792366, 2331590177, 104699613, 95345982, 3175501286, 2377486676, 1560637892, 3564045318, 369057872, 4213447064, 3919042237, 1137477952, 2658625497, 1119727848, 2340947849, 1530455833, 4007360968, 172466556, 266959938, 516552836, 0, 2256734592, 3980931627, 1890328081, 1917742170, 4294704398, 945164165, 3575528878, 958871085, 3647212047, 2787207260, 1423022939, 775562294, 1739656202, 3876557655, 2530391278, 2443058075, 3310321856, 547512796, 1265195639, 437656594, 3121275539, 719700128, 3762502690, 387781147, 218828297, 3350065803, 2830708150, 2848461854, 428169201, 122466165, 3720081049, 1627235199, 648017665, 4122762354, 1002783846, 2117360635, 695634755, 3336358691, 4234721005, 4049844452, 3704280881, 2232435299, 574624663, 287343814, 612205898, 1039717051, 840019705, 2708326185, 793451934, 821288114, 1391201670, 3822090177, 376187827, 3113855344, 1224348052, 1679968233, 2361698556, 1058709744, 752375421, 2431590963, 1321699145, 3519142200, 2734591178, 188127444, 2177869557, 3727205754, 2384911031, 3215212461, 2648976442, 2450346104, 3432737375, 1180849278, 331544205, 3102249176, 4150144569, 2952102595, 2159976285, 2474404304, 766078933, 313773861, 2570832044, 2108100632, 1668212892, 3145456443, 2013908262, 418672217, 3070356634, 2594734927, 1852171925, 3867060991, 3473416636, 3907448597, 2614737639, 919489135, 164948639, 2094410160, 2997825956, 590424639, 2486224549, 1723872674, 3157750862, 3399941250, 3501252752, 3625268135, 2555048196, 3673637356, 1343127501, 4130281361, 3599595085, 2957853679, 1297403050, 81781910, 3051593425, 2283490410, 532201772, 1367295589, 3926170974, 895287692, 1953757831, 1093597963, 492483431, 3528626907, 1446242576, 1192455638, 1636604631, 209336225, 344873464, 1015671571, 669961897, 3375740769, 3857572124, 2973530695, 3747192018, 1933530610, 3464042516, 935293895, 3454686199, 2858115069, 1863638845, 3683022916, 4085369519, 3292445032, 875313188, 1080017571, 3279033885, 621591778, 1233856572, 2504130317, 24197544, 3017672716, 3835484340, 3247465558, 2220981195, 3060847922, 1551124588, 1463996600 ], Sa = [ 4104605777, 1097159550, 396673818, 660510266, 2875968315, 2638606623, 4200115116, 3808662347, 821712160, 1986918061, 3430322568, 38544885, 3856137295, 718002117, 893681702, 1654886325, 2975484382, 3122358053, 3926825029, 4274053469, 796197571, 1290801793, 1184342925, 3556361835, 2405426947, 2459735317, 1836772287, 1381620373, 3196267988, 1948373848, 3764988233, 3385345166, 3263785589, 2390325492, 1480485785, 3111247143, 3780097726, 2293045232, 548169417, 3459953789, 3746175075, 439452389, 1362321559, 1400849762, 1685577905, 1806599355, 2174754046, 137073913, 1214797936, 1174215055, 3731654548, 2079897426, 1943217067, 1258480242, 529487843, 1437280870, 3945269170, 3049390895, 3313212038, 923313619, 679998e3, 3215307299, 57326082, 377642221, 3474729866, 2041877159, 133361907, 1776460110, 3673476453, 96392454, 878845905, 2801699524, 777231668, 4082475170, 2330014213, 4142626212, 2213296395, 1626319424, 1906247262, 1846563261, 562755902, 3708173718, 1040559837, 3871163981, 1418573201, 3294430577, 114585348, 1343618912, 2566595609, 3186202582, 1078185097, 3651041127, 3896688048, 2307622919, 425408743, 3371096953, 2081048481, 1108339068, 2216610296, 0, 2156299017, 736970802, 292596766, 1517440620, 251657213, 2235061775, 2933202493, 758720310, 265905162, 1554391400, 1532285339, 908999204, 174567692, 1474760595, 4002861748, 2610011675, 3234156416, 3693126241, 2001430874, 303699484, 2478443234, 2687165888, 585122620, 454499602, 151849742, 2345119218, 3064510765, 514443284, 4044981591, 1963412655, 2581445614, 2137062819, 19308535, 1928707164, 1715193156, 4219352155, 1126790795, 600235211, 3992742070, 3841024952, 836553431, 1669664834, 2535604243, 3323011204, 1243905413, 3141400786, 4180808110, 698445255, 2653899549, 2989552604, 2253581325, 3252932727, 3004591147, 1891211689, 2487810577, 3915653703, 4237083816, 4030667424, 2100090966, 865136418, 1229899655, 953270745, 3399679628, 3557504664, 4118925222, 2061379749, 3079546586, 2915017791, 983426092, 2022837584, 1607244650, 2118541908, 2366882550, 3635996816, 972512814, 3283088770, 1568718495, 3499326569, 3576539503, 621982671, 2895723464, 410887952, 2623762152, 1002142683, 645401037, 1494807662, 2595684844, 1335535747, 2507040230, 4293295786, 3167684641, 367585007, 3885750714, 1865862730, 2668221674, 2960971305, 2763173681, 1059270954, 2777952454, 2724642869, 1320957812, 2194319100, 2429595872, 2815956275, 77089521, 3973773121, 3444575871, 2448830231, 1305906550, 4021308739, 2857194700, 2516901860, 3518358430, 1787304780, 740276417, 1699839814, 1592394909, 2352307457, 2272556026, 188821243, 1729977011, 3687994002, 274084841, 3594982253, 3613494426, 2701949495, 4162096729, 322734571, 2837966542, 1640576439, 484830689, 1202797690, 3537852828, 4067639125, 349075736, 3342319475, 4157467219, 4255800159, 1030690015, 1155237496, 2951971274, 1757691577, 607398968, 2738905026, 499347990, 3794078908, 1011452712, 227885567, 2818666809, 213114376, 3034881240, 1455525988, 3414450555, 850817237, 1817998408, 3092726480 ], Pa = [ 0, 235474187, 470948374, 303765277, 941896748, 908933415, 607530554, 708780849, 1883793496, 2118214995, 1817866830, 1649639237, 1215061108, 1181045119, 1417561698, 1517767529, 3767586992, 4003061179, 4236429990, 4069246893, 3635733660, 3602770327, 3299278474, 3400528769, 2430122216, 2664543715, 2362090238, 2193862645, 2835123396, 2801107407, 3035535058, 3135740889, 3678124923, 3576870512, 3341394285, 3374361702, 3810496343, 3977675356, 4279080257, 4043610186, 2876494627, 2776292904, 3076639029, 3110650942, 2472011535, 2640243204, 2403728665, 2169303058, 1001089995, 899835584, 666464733, 699432150, 59727847, 226906860, 530400753, 294930682, 1273168787, 1172967064, 1475418501, 1509430414, 1942435775, 2110667444, 1876241833, 1641816226, 2910219766, 2743034109, 2976151520, 3211623147, 2505202138, 2606453969, 2302690252, 2269728455, 3711829422, 3543599269, 3240894392, 3475313331, 3843699074, 3943906441, 4178062228, 4144047775, 1306967366, 1139781709, 1374988112, 1610459739, 1975683434, 2076935265, 1775276924, 1742315127, 1034867998, 866637845, 566021896, 800440835, 92987698, 193195065, 429456164, 395441711, 1984812685, 2017778566, 1784663195, 1683407248, 1315562145, 1080094634, 1383856311, 1551037884, 101039829, 135050206, 437757123, 337553864, 1042385657, 807962610, 573804783, 742039012, 2531067453, 2564033334, 2328828971, 2227573024, 2935566865, 2700099354, 3001755655, 3168937228, 3868552805, 3902563182, 4203181171, 4102977912, 3736164937, 3501741890, 3265478751, 3433712980, 1106041591, 1340463100, 1576976609, 1408749034, 2043211483, 2009195472, 1708848333, 1809054150, 832877231, 1068351396, 766945465, 599762354, 159417987, 126454664, 361929877, 463180190, 2709260871, 2943682380, 3178106961, 3009879386, 2572697195, 2538681184, 2236228733, 2336434550, 3509871135, 3745345300, 3441850377, 3274667266, 3910161971, 3877198648, 4110568485, 4211818798, 2597806476, 2497604743, 2261089178, 2295101073, 2733856160, 2902087851, 3202437046, 2968011453, 3936291284, 3835036895, 4136440770, 4169408201, 3535486456, 3702665459, 3467192302, 3231722213, 2051518780, 1951317047, 1716890410, 1750902305, 1113818384, 1282050075, 1584504582, 1350078989, 168810852, 67556463, 371049330, 404016761, 841739592, 1008918595, 775550814, 540080725, 3969562369, 3801332234, 4035489047, 4269907996, 3569255213, 3669462566, 3366754619, 3332740144, 2631065433, 2463879762, 2160117071, 2395588676, 2767645557, 2868897406, 3102011747, 3069049960, 202008497, 33778362, 270040487, 504459436, 875451293, 975658646, 675039627, 641025152, 2084704233, 1917518562, 1615861247, 1851332852, 1147550661, 1248802510, 1484005843, 1451044056, 933301370, 967311729, 733156972, 632953703, 260388950, 25965917, 328671808, 496906059, 1206477858, 1239443753, 1543208500, 1441952575, 2144161806, 1908694277, 1675577880, 1842759443, 3610369226, 3644379585, 3408119516, 3307916247, 4011190502, 3776767469, 4077384432, 4245618683, 2809771154, 2842737049, 3144396420, 3043140495, 2673705150, 2438237621, 2203032232, 2370213795 ], ka = [ 0, 185469197, 370938394, 487725847, 741876788, 657861945, 975451694, 824852259, 1483753576, 1400783205, 1315723890, 1164071807, 1950903388, 2135319889, 1649704518, 1767536459, 2967507152, 3152976349, 2801566410, 2918353863, 2631447780, 2547432937, 2328143614, 2177544179, 3901806776, 3818836405, 4270639778, 4118987695, 3299409036, 3483825537, 3535072918, 3652904859, 2077965243, 1893020342, 1841768865, 1724457132, 1474502543, 1559041666, 1107234197, 1257309336, 598438867, 681933534, 901210569, 1052338372, 261314535, 77422314, 428819965, 310463728, 3409685355, 3224740454, 3710368113, 3593056380, 3875770207, 3960309330, 4045380933, 4195456072, 2471224067, 2554718734, 2237133081, 2388260884, 3212035895, 3028143674, 2842678573, 2724322336, 4138563181, 4255350624, 3769721975, 3955191162, 3667219033, 3516619604, 3431546947, 3347532110, 2933734917, 2782082824, 3099667487, 3016697106, 2196052529, 2313884476, 2499348523, 2683765030, 1179510461, 1296297904, 1347548327, 1533017514, 1786102409, 1635502980, 2087309459, 2003294622, 507358933, 355706840, 136428751, 53458370, 839224033, 957055980, 605657339, 790073846, 2373340630, 2256028891, 2607439820, 2422494913, 2706270690, 2856345839, 3075636216, 3160175349, 3573941694, 3725069491, 3273267108, 3356761769, 4181598602, 4063242375, 4011996048, 3828103837, 1033297158, 915985419, 730517276, 545572369, 296679730, 446754879, 129166120, 213705253, 1709610350, 1860738147, 1945798516, 2029293177, 1239331162, 1120974935, 1606591296, 1422699085, 4148292826, 4233094615, 3781033664, 3931371469, 3682191598, 3497509347, 3446004468, 3328955385, 2939266226, 2755636671, 3106780840, 2988687269, 2198438022, 2282195339, 2501218972, 2652609425, 1201765386, 1286567175, 1371368976, 1521706781, 1805211710, 1620529459, 2105887268, 1988838185, 533804130, 350174575, 164439672, 46346101, 870912086, 954669403, 636813900, 788204353, 2358957921, 2274680428, 2592523643, 2441661558, 2695033685, 2880240216, 3065962831, 3182487618, 3572145929, 3756299780, 3270937875, 3388507166, 4174560061, 4091327024, 4006521127, 3854606378, 1014646705, 930369212, 711349675, 560487590, 272786309, 457992840, 106852767, 223377554, 1678381017, 1862534868, 1914052035, 2031621326, 1211247597, 1128014560, 1580087799, 1428173050, 32283319, 182621114, 401639597, 486441376, 768917123, 651868046, 1003007129, 818324884, 1503449823, 1385356242, 1333838021, 1150208456, 1973745387, 2125135846, 1673061617, 1756818940, 2970356327, 3120694122, 2802849917, 2887651696, 2637442643, 2520393566, 2334669897, 2149987652, 3917234703, 3799141122, 4284502037, 4100872472, 3309594171, 3460984630, 3545789473, 3629546796, 2050466060, 1899603969, 1814803222, 1730525723, 1443857720, 1560382517, 1075025698, 1260232239, 575138148, 692707433, 878443390, 1062597235, 243256656, 91341917, 409198410, 325965383, 3403100636, 3252238545, 3704300486, 3620022987, 3874428392, 3990953189, 4042459122, 4227665663, 2460449204, 2578018489, 2226875310, 2411029155, 3198115200, 3046200461, 2827177882, 2743944855 ], Aa = [ 0, 218828297, 437656594, 387781147, 875313188, 958871085, 775562294, 590424639, 1750626376, 1699970625, 1917742170, 2135253587, 1551124588, 1367295589, 1180849278, 1265195639, 3501252752, 3720081049, 3399941250, 3350065803, 3835484340, 3919042237, 4270507174, 4085369519, 3102249176, 3051593425, 2734591178, 2952102595, 2361698556, 2177869557, 2530391278, 2614737639, 3145456443, 3060847922, 2708326185, 2892417312, 2404901663, 2187128086, 2504130317, 2555048196, 3542330227, 3727205754, 3375740769, 3292445032, 3876557655, 3926170974, 4246310725, 4027744588, 1808481195, 1723872674, 1910319033, 2094410160, 1608975247, 1391201670, 1173430173, 1224348052, 59984867, 244860394, 428169201, 344873464, 935293895, 984907214, 766078933, 547512796, 1844882806, 1627235199, 2011214180, 2062270317, 1507497298, 1423022939, 1137477952, 1321699145, 95345982, 145085239, 532201772, 313773861, 830661914, 1015671571, 731183368, 648017665, 3175501286, 2957853679, 2807058932, 2858115069, 2305455554, 2220981195, 2474404304, 2658625497, 3575528878, 3625268135, 3473416636, 3254988725, 3778151818, 3963161475, 4213447064, 4130281361, 3599595085, 3683022916, 3432737375, 3247465558, 3802222185, 4020912224, 4172763771, 4122762354, 3201631749, 3017672716, 2764249623, 2848461854, 2331590177, 2280796200, 2431590963, 2648976442, 104699613, 188127444, 472615631, 287343814, 840019705, 1058709744, 671593195, 621591778, 1852171925, 1668212892, 1953757831, 2037970062, 1514790577, 1463996600, 1080017571, 1297403050, 3673637356, 3623636965, 3235995134, 3454686199, 4007360968, 3822090177, 4107101658, 4190530515, 2997825956, 3215212461, 2830708150, 2779915199, 2256734592, 2340947849, 2627016082, 2443058075, 172466556, 122466165, 273792366, 492483431, 1047239e3, 861968209, 612205898, 695634755, 1646252340, 1863638845, 2013908262, 1963115311, 1446242576, 1530455833, 1277555970, 1093597963, 1636604631, 1820824798, 2073724613, 1989249228, 1436590835, 1487645946, 1337376481, 1119727848, 164948639, 81781910, 331544205, 516552836, 1039717051, 821288114, 669961897, 719700128, 2973530695, 3157750862, 2871682645, 2787207260, 2232435299, 2283490410, 2667994737, 2450346104, 3647212047, 3564045318, 3279033885, 3464042516, 3980931627, 3762502690, 4150144569, 4199882800, 3070356634, 3121275539, 2904027272, 2686254721, 2200818878, 2384911031, 2570832044, 2486224549, 3747192018, 3528626907, 3310321856, 3359936201, 3950355702, 3867060991, 4049844452, 4234721005, 1739656202, 1790575107, 2108100632, 1890328081, 1402811438, 1586903591, 1233856572, 1149249077, 266959938, 48394827, 369057872, 418672217, 1002783846, 919489135, 567498868, 752375421, 209336225, 24197544, 376187827, 459744698, 945164165, 895287692, 574624663, 793451934, 1679968233, 1764313568, 2117360635, 1933530610, 1343127501, 1560637892, 1243112415, 1192455638, 3704280881, 3519142200, 3336358691, 3419915562, 3907448597, 3857572124, 4075877127, 4294704398, 3029510009, 3113855344, 2927934315, 2744104290, 2159976285, 2377486676, 2594734927, 2544078150 ], _a = [ 0, 151849742, 303699484, 454499602, 607398968, 758720310, 908999204, 1059270954, 1214797936, 1097159550, 1517440620, 1400849762, 1817998408, 1699839814, 2118541908, 2001430874, 2429595872, 2581445614, 2194319100, 2345119218, 3034881240, 3186202582, 2801699524, 2951971274, 3635996816, 3518358430, 3399679628, 3283088770, 4237083816, 4118925222, 4002861748, 3885750714, 1002142683, 850817237, 698445255, 548169417, 529487843, 377642221, 227885567, 77089521, 1943217067, 2061379749, 1640576439, 1757691577, 1474760595, 1592394909, 1174215055, 1290801793, 2875968315, 2724642869, 3111247143, 2960971305, 2405426947, 2253581325, 2638606623, 2487810577, 3808662347, 3926825029, 4044981591, 4162096729, 3342319475, 3459953789, 3576539503, 3693126241, 1986918061, 2137062819, 1685577905, 1836772287, 1381620373, 1532285339, 1078185097, 1229899655, 1040559837, 923313619, 740276417, 621982671, 439452389, 322734571, 137073913, 19308535, 3871163981, 4021308739, 4104605777, 4255800159, 3263785589, 3414450555, 3499326569, 3651041127, 2933202493, 2815956275, 3167684641, 3049390895, 2330014213, 2213296395, 2566595609, 2448830231, 1305906550, 1155237496, 1607244650, 1455525988, 1776460110, 1626319424, 2079897426, 1928707164, 96392454, 213114376, 396673818, 514443284, 562755902, 679998e3, 865136418, 983426092, 3708173718, 3557504664, 3474729866, 3323011204, 4180808110, 4030667424, 3945269170, 3794078908, 2507040230, 2623762152, 2272556026, 2390325492, 2975484382, 3092726480, 2738905026, 2857194700, 3973773121, 3856137295, 4274053469, 4157467219, 3371096953, 3252932727, 3673476453, 3556361835, 2763173681, 2915017791, 3064510765, 3215307299, 2156299017, 2307622919, 2459735317, 2610011675, 2081048481, 1963412655, 1846563261, 1729977011, 1480485785, 1362321559, 1243905413, 1126790795, 878845905, 1030690015, 645401037, 796197571, 274084841, 425408743, 38544885, 188821243, 3613494426, 3731654548, 3313212038, 3430322568, 4082475170, 4200115116, 3780097726, 3896688048, 2668221674, 2516901860, 2366882550, 2216610296, 3141400786, 2989552604, 2837966542, 2687165888, 1202797690, 1320957812, 1437280870, 1554391400, 1669664834, 1787304780, 1906247262, 2022837584, 265905162, 114585348, 499347990, 349075736, 736970802, 585122620, 972512814, 821712160, 2595684844, 2478443234, 2293045232, 2174754046, 3196267988, 3079546586, 2895723464, 2777952454, 3537852828, 3687994002, 3234156416, 3385345166, 4142626212, 4293295786, 3841024952, 3992742070, 174567692, 57326082, 410887952, 292596766, 777231668, 660510266, 1011452712, 893681702, 1108339068, 1258480242, 1343618912, 1494807662, 1715193156, 1865862730, 1948373848, 2100090966, 2701949495, 2818666809, 3004591147, 3122358053, 2235061775, 2352307457, 2535604243, 2653899549, 3915653703, 3764988233, 4219352155, 4067639125, 3444575871, 3294430577, 3746175075, 3594982253, 836553431, 953270745, 600235211, 718002117, 367585007, 484830689, 133361907, 251657213, 2041877159, 1891211689, 1806599355, 1654886325, 1568718495, 1418573201, 1335535747, 1184342925 ];
            function Ca(e) {
                for (var t = [], a = 0; a < e.length; a += 4) t.push(e[a] << 24 | e[a + 1] << 16 | e[a + 2] << 8 | e[a + 3]);
                return t;
            }
            var Da = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    Object.defineProperty(this, "key", {
                        value: oa(t, !0)
                    }), this._prepare();
                }
                return (0, m.default)(e, [ {
                    key: "_prepare",
                    value: function() {
                        var e = da[this.key.length];
                        if (null == e) throw new Error("invalid key size (must be 16, 24 or 32 bytes)");
                        this._Ke = [], this._Kd = [];
                        for (var t = 0; t <= e; t++) this._Ke.push([ 0, 0, 0, 0 ]), this._Kd.push([ 0, 0, 0, 0 ]);
                        var a, n = 4 * (e + 1), i = this.key.length / 4, r = Ca(this.key);
                        for (t = 0; t < i; t++) a = t >> 2, this._Ke[a][t % 4] = r[t], this._Kd[e - a][t % 4] = r[t];
                        for (var o, s = 0, l = i; l < n; ) {
                            if (o = r[i - 1], r[0] ^= fa[o >> 16 & 255] << 24 ^ fa[o >> 8 & 255] << 16 ^ fa[255 & o] << 8 ^ fa[o >> 24 & 255] ^ pa[s] << 24, 
                            s += 1, 8 != i) for (t = 1; t < i; t++) r[t] ^= r[t - 1]; else {
                                for (t = 1; t < i / 2; t++) r[t] ^= r[t - 1];
                                for (o = r[i / 2 - 1], r[i / 2] ^= fa[255 & o] ^ fa[o >> 8 & 255] << 8 ^ fa[o >> 16 & 255] << 16 ^ fa[o >> 24 & 255] << 24, 
                                t = i / 2 + 1; t < i; t++) r[t] ^= r[t - 1];
                            }
                            for (t = 0; t < i && l < n; ) c = l >> 2, u = l % 4, this._Ke[c][u] = r[t], this._Kd[e - c][u] = r[t++], 
                            l++;
                        }
                        for (var c = 1; c < e; c++) for (var u = 0; u < 4; u++) o = this._Kd[c][u], this._Kd[c][u] = Pa[o >> 24 & 255] ^ ka[o >> 16 & 255] ^ Aa[o >> 8 & 255] ^ _a[255 & o];
                    }
                }, {
                    key: "encrypt",
                    value: function(e) {
                        if (16 != e.length) throw new Error("invalid plaintext size (must be 16 bytes)");
                        for (var t = this._Ke.length - 1, a = [ 0, 0, 0, 0 ], n = Ca(e), i = 0; i < 4; i++) n[i] ^= this._Ke[0][i];
                        for (var r = 1; r < t; r++) {
                            for (i = 0; i < 4; i++) a[i] = xa[n[i] >> 24 & 255] ^ ya[n[(i + 1) % 4] >> 16 & 255] ^ va[n[(i + 2) % 4] >> 8 & 255] ^ ma[255 & n[(i + 3) % 4]] ^ this._Ke[r][i];
                            n = a.slice();
                        }
                        var o, s = sa(16);
                        for (i = 0; i < 4; i++) o = this._Ke[t][i], s[4 * i] = 255 & (fa[n[i] >> 24 & 255] ^ o >> 24), 
                        s[4 * i + 1] = 255 & (fa[n[(i + 1) % 4] >> 16 & 255] ^ o >> 16), s[4 * i + 2] = 255 & (fa[n[(i + 2) % 4] >> 8 & 255] ^ o >> 8), 
                        s[4 * i + 3] = 255 & (fa[255 & n[(i + 3) % 4]] ^ o);
                        return s;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        if (16 != e.length) throw new Error("invalid ciphertext size (must be 16 bytes)");
                        for (var t = this._Kd.length - 1, a = [ 0, 0, 0, 0 ], n = Ca(e), i = 0; i < 4; i++) n[i] ^= this._Kd[0][i];
                        for (var r = 1; r < t; r++) {
                            for (i = 0; i < 4; i++) a[i] = ba[n[i] >> 24 & 255] ^ Ta[n[(i + 3) % 4] >> 16 & 255] ^ wa[n[(i + 2) % 4] >> 8 & 255] ^ Sa[255 & n[(i + 1) % 4]] ^ this._Kd[r][i];
                            n = a.slice();
                        }
                        var o, s = sa(16);
                        for (i = 0; i < 4; i++) o = this._Kd[t][i], s[4 * i] = 255 & (ga[n[i] >> 24 & 255] ^ o >> 24), 
                        s[4 * i + 1] = 255 & (ga[n[(i + 3) % 4] >> 16 & 255] ^ o >> 16), s[4 * i + 2] = 255 & (ga[n[(i + 2) % 4] >> 8 & 255] ^ o >> 8), 
                        s[4 * i + 3] = 255 & (ga[255 & n[(i + 1) % 4]] ^ o);
                        return s;
                    }
                } ]), e;
            }(), Ba = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    this.description = "Electronic Code Block", this.name = "ecb", this._aes = new Da(t);
                }
                return (0, m.default)(e, [ {
                    key: "encrypt",
                    value: function(e) {
                        if ((e = oa(e)).length % 16 != 0) throw new Error("invalid plaintext size (must be multiple of 16 bytes)");
                        for (var t = sa(e.length), a = sa(16), n = 0; n < e.length; n += 16) la(e, a, 0, n, n + 16), 
                        la(a = this._aes.encrypt(a), t, n);
                        return t;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        if ((e = oa(e)).length % 16 != 0) throw new Error("invalid ciphertext size (must be multiple of 16 bytes)");
                        for (var t = sa(e.length), a = sa(16), n = 0; n < e.length; n += 16) la(e, a, 0, n, n + 16), 
                        la(a = this._aes.decrypt(a), t, n);
                        return t;
                    }
                } ]), e;
            }(), Ia = function() {
                function e(t, a) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    if (this.description = "Cipher Block Chaining", this.name = "cbc", a) {
                        if (16 != a.length) throw new Error("invalid initialation vector size (must be 16 bytes)");
                    } else a = sa(16);
                    this._lastCipherblock = oa(a, !0), this._aes = new Da(t);
                }
                return (0, m.default)(e, [ {
                    key: "encrypt",
                    value: function(e) {
                        if ((e = oa(e)).length % 16 != 0) throw new Error("invalid plaintext size (must be multiple of 16 bytes)");
                        for (var t = sa(e.length), a = sa(16), n = 0; n < e.length; n += 16) {
                            la(e, a, 0, n, n + 16);
                            for (var i = 0; i < 16; i++) a[i] ^= this._lastCipherblock[i];
                            this._lastCipherblock = this._aes.encrypt(a), la(this._lastCipherblock, t, n);
                        }
                        return t;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        if ((e = oa(e)).length % 16 != 0) throw new Error("invalid ciphertext size (must be multiple of 16 bytes)");
                        for (var t = sa(e.length), a = sa(16), n = 0; n < e.length; n += 16) {
                            la(e, a, 0, n, n + 16), a = this._aes.decrypt(a);
                            for (var i = 0; i < 16; i++) t[n + i] = a[i] ^ this._lastCipherblock[i];
                            la(e, this._lastCipherblock, 0, n, n + 16);
                        }
                        return t;
                    }
                } ]), e;
            }(), Ra = function() {
                function e(t, a, n) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    if (this.description = "Cipher Feedback", this.name = "cfb", a) {
                        if (16 != a.length) throw new Error("invalid initialation vector size (must be 16 size)");
                    } else a = sa(16);
                    n || (n = 1), this.segmentSize = n, this._shiftRegister = oa(a, !0), this._aes = new Da(t);
                }
                return (0, m.default)(e, [ {
                    key: "encrypt",
                    value: function(e) {
                        if (e.length % this.segmentSize != 0) throw new Error("invalid plaintext size (must be segmentSize bytes)");
                        for (var t, a = oa(e, !0), n = 0; n < a.length; n += this.segmentSize) {
                            t = this._aes.encrypt(this._shiftRegister);
                            for (var i = 0; i < this.segmentSize; i++) a[n + i] ^= t[i];
                            la(this._shiftRegister, this._shiftRegister, 0, this.segmentSize), la(a, this._shiftRegister, 16 - this.segmentSize, n, n + this.segmentSize);
                        }
                        return a;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        if (e.length % this.segmentSize != 0) throw new Error("invalid ciphertext size (must be segmentSize bytes)");
                        for (var t, a = oa(e, !0), n = 0; n < a.length; n += this.segmentSize) {
                            t = this._aes.encrypt(this._shiftRegister);
                            for (var i = 0; i < this.segmentSize; i++) a[n + i] ^= t[i];
                            la(this._shiftRegister, this._shiftRegister, 0, this.segmentSize), la(e, this._shiftRegister, 16 - this.segmentSize, n, n + this.segmentSize);
                        }
                        return a;
                    }
                } ]), e;
            }(), La = function() {
                function e(t, a) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    if (this.description = "Output Feedback", this.name = "ofb", a) {
                        if (16 != a.length) throw new Error("invalid initialation vector size (must be 16 bytes)");
                    } else a = sa(16);
                    this._lastPrecipher = oa(a, !0), this._lastPrecipherIndex = 16, this._aes = new Da(t);
                }
                return (0, m.default)(e, [ {
                    key: "encrypt",
                    value: function(e) {
                        for (var t = oa(e, !0), a = 0; a < t.length; a++) 16 === this._lastPrecipherIndex && (this._lastPrecipher = this._aes.encrypt(this._lastPrecipher), 
                        this._lastPrecipherIndex = 0), t[a] ^= this._lastPrecipher[this._lastPrecipherIndex++];
                        return t;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        return this.encrypt(e);
                    }
                } ]), e;
            }(), Ma = function() {
                function e(t) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("Counter must be instanitated with `new`");
                    0 === t || t || (t = 1), "number" == typeof t ? (this._counter = sa(16), this.setValue(t)) : this.setBytes(t);
                }
                return (0, m.default)(e, [ {
                    key: "setValue",
                    value: function(e) {
                        if ("number" != typeof e || parseInt(e) != e) throw new Error("invalid counter value (must be an integer)");
                        if (e > Number.MAX_SAFE_INTEGER) throw new Error("integer value out of safe range");
                        for (var t = 15; t >= 0; --t) this._counter[t] = e % 256, e = parseInt(e / 256);
                    }
                }, {
                    key: "setBytes",
                    value: function(e) {
                        if (16 != (e = oa(e, !0)).length) throw new Error("invalid counter bytes size (must be 16 bytes)");
                        this._counter = e;
                    }
                }, {
                    key: "increment",
                    value: function() {
                        for (var e = 15; e >= 0; e--) {
                            if (255 !== this._counter[e]) {
                                this._counter[e]++;
                                break;
                            }
                            this._counter[e] = 0;
                        }
                    }
                } ]), e;
            }(), Fa = function() {
                function e(t, a) {
                    if ((0, v.default)(this, e), !(this instanceof e)) throw Error("AES must be instanitated with `new`");
                    this.description = "Counter", this.name = "ctr", a instanceof Ma || (a = new Ma(a)), 
                    this._counter = a, this._remainingCounter = null, this._remainingCounterIndex = 16, 
                    this._aes = new Da(t);
                }
                return (0, m.default)(e, [ {
                    key: "encrypt",
                    value: function(e) {
                        for (var t = oa(e, !0), a = 0; a < t.length; a++) 16 === this._remainingCounterIndex && (this._remainingCounter = this._aes.encrypt(this._counter._counter), 
                        this._remainingCounterIndex = 0, this._counter.increment()), t[a] ^= this._remainingCounter[this._remainingCounterIndex++];
                        return t;
                    }
                }, {
                    key: "decrypt",
                    value: function(e) {
                        return this.encrypt(e);
                    }
                } ]), e;
            }(), Oa = {
                AES: Da,
                Counter: Ma,
                ModeOfOperation: {
                    ecb: Ba,
                    cbc: Ia,
                    cfb: Ra,
                    ofb: La,
                    ctr: Fa
                },
                utils: {
                    hex: ha,
                    utf8: ua
                },
                padding: {
                    pkcs7: {
                        pad: function(e) {
                            var t = 16 - (e = oa(e, !0)).length % 16, a = sa(e.length + t);
                            la(e, a);
                            for (var n = e.length; n < a.length; n++) a[n] = t;
                            return a;
                        },
                        strip: function(e) {
                            if ((e = oa(e, !0)).length < 16) throw new Error("PKCS#7 invalid length");
                            var t = e[e.length - 1];
                            if (t > 16) throw new Error("PKCS#7 padding byte out of range");
                            for (var a = e.length - t, n = 0; n < t; n++) if (e[a + n] !== t) throw new Error("PKCS#7 invalid padding byte");
                            var i = sa(a);
                            return la(e, i, 0, 0, a), i;
                        }
                    }
                },
                _arrayTest: {
                    coerceArray: oa,
                    createArray: sa,
                    copyArray: la
                }
            };
            function Ea(e, t, a) {
                var i = new Uint8Array(n.base64ToArrayBuffer(t)), r = Oa.utils.utf8.toBytes(a), o = Oa.utils.utf8.toBytes(e), s = new Oa.ModeOfOperation.cbc(i, r), l = Oa.padding.pkcs7.pad(o), c = s.encrypt(l);
                return n.arrayBufferToBase64(c);
            }
            var za = 2e4, Na = {
                code: 20101,
                message: "Invalid client"
            }, ja = {
                code: 20102,
                message: "Get encrypt key failed"
            }, Ua = {
                10001: "Secure network is not supported on current playground or unimpsdk",
                10003: "Config missing in current app. If the problem pesist, please contact DCloud.",
                10009: "Encrypt payload failed",
                10010: "Decrypt response failed"
            };
            function Wa(e) {
                var t = e || {}, a = t.errSubject, n = t.subject, i = t.errCode, r = t.errMsg, o = t.code, s = t.message, l = t.cause;
                return new we({
                    subject: a || n || "uni-secure-network",
                    code: i || o || za,
                    message: r || s,
                    cause: l
                });
            }
            var qa, Ka, Ga = null;
            !function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a(e) {
                    var n;
                    return (0, v.default)(this, a), (n = t.call(this, e)).clientType = "mp-weixin", 
                    n.userEncryptKey = null, n;
                }
                (0, m.default)(a, [ {
                    key: "isLogin",
                    value: function() {
                        return !!this.scopedGlobalCache.mpWeixinCode || !!this.scopedGlobalCache.mpWeixinOpenid;
                    }
                }, {
                    key: "prepare",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (this.isLogin()) {
                                        e.next = 7;
                                        break;
                                    }
                                    if (this.scopedGlobalCache.initPromise) {
                                        e.next = 3;
                                        break;
                                    }
                                    throw new Error("`uniCloud.initSecureNetworkByWeixin` has not yet been called");

                                  case 3:
                                    return e.next = 5, this.scopedGlobalCache.initPromise;

                                  case 5:
                                    if (this.isLogin()) {
                                        e.next = 7;
                                        break;
                                    }
                                    throw new Error("uniCloud.initSecureNetworkByWeixin` has not yet been called or successfully excuted");

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getUserEncryptKey",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a = this;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    if (!this.userEncryptKey) {
                                        e.next = 2;
                                        break;
                                    }
                                    return e.abrupt("return", this.userEncryptKey);

                                  case 2:
                                    if (!Ga || !Ga.expireTime) {
                                        e.next = 6;
                                        break;
                                    }
                                    if (t = Date.now(), !(Ga.expireTime - t > 0)) {
                                        e.next = 6;
                                        break;
                                    }
                                    return e.abrupt("return", (this.userEncryptKey = Ga, this.userEncryptKey));

                                  case 6:
                                    return e.abrupt("return", new Promise(function(e, t) {
                                        n.getUserCryptoManager().getLatestUserKey({
                                            success: function(t) {
                                                Ga = t, a.userEncryptKey = t, e(a.userEncryptKey);
                                            },
                                            fail: function(e) {
                                                t(Wa(k(k({}, ja), {}, {
                                                    cause: e
                                                })));
                                            }
                                        });
                                    }));

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getWxAppId",
                    value: function() {
                        return i.getAccountInfoSync().miniProgram.appId;
                    }
                }, {
                    key: "platformGetSignOption",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.getUserEncryptKey();

                                  case 2:
                                    return t = e.sent, a = t.encryptKey, n = t.iv, i = t.version, e.abrupt("return", {
                                        verifyClientSign: Ea(JSON.stringify({
                                            data: JSON.stringify({}),
                                            appId: this.appId,
                                            deviceId: this.deviceId,
                                            wxAppId: this.getWxAppId(),
                                            simulator: "devtools" === Ae().platform,
                                            timestamp: Date.now()
                                        }), a, n),
                                        encryptKeyId: i,
                                        mpWeixinCode: this.scopedGlobalCache.mpWeixinCode,
                                        mpWeixinOpenid: this.scopedGlobalCache.mpWeixinOpenid
                                    });

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "platformEncryptData",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r, o;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.getUserEncryptKey();

                                  case 2:
                                    return a = e.sent, n = a.encryptKey, i = a.iv, r = a.version, o = {
                                        secretType: this.secretType,
                                        encryptKeyId: r,
                                        mpWeixinCode: this.scopedGlobalCache.mpWeixinCode,
                                        mpWeixinOpenid: this.scopedGlobalCache.mpWeixinOpenid
                                    }, e.abrupt("return", this.secretType === aa ? {
                                        content: t,
                                        _uniCloudOptions: o
                                    } : {
                                        content: Ea(JSON.stringify({
                                            data: JSON.stringify(t),
                                            appId: this.appId,
                                            deviceId: this.deviceId,
                                            wxAppId: this.getWxAppId(),
                                            simulator: "devtools" === Ae().platform,
                                            timestamp: Date.now()
                                        }), n, i),
                                        _uniCloudOptions: o
                                    });

                                  case 8:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "platformDecryptResult",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, i, r, o;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = t.content, e.next = 3, this.getUserEncryptKey();

                                  case 3:
                                    return i = e.sent, r = i.encryptKey, o = i.iv, e.abrupt("return", JSON.parse(function(e, t, a) {
                                        var i = new Uint8Array(n.base64ToArrayBuffer(e)), r = new Uint8Array(n.base64ToArrayBuffer(t)), o = Oa.utils.utf8.toBytes(a), s = new Oa.ModeOfOperation.cbc(r, o), l = Oa.padding.pkcs7.strip(s.decrypt(i));
                                        return Oa.utils.utf8.fromBytes(l);
                                    }(a, r, o)));

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "isClientKeyNotFound",
                    value: function() {
                        return !1;
                    }
                } ]);
            }(na);
            !function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a(e) {
                    var i;
                    return (0, v.default)(this, a), (i = t.call(this, e)).clientType = "app", i.appUtils = k({}, function(e) {
                        for (var t = [ "hasClientKey", "encryptGetClientKeyPayload", "setClientKey", "encrypt", "decrypt" ], a = {}, n = function(n) {
                            var i = t[n];
                            a[i] = function() {
                                for (var t = arguments.length, a = new Array(t), n = 0; n < t; n++) a[n] = arguments[n];
                                return new Promise(function(t, n) {
                                    "function" == typeof e[i] ? e[i].apply(e, a.concat([ function() {
                                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = e.type, i = e.data, r = e.errCode, o = e.errMsg, s = e.errSubject, l = e.message;
                                        "success" === a ? t(i) : n(Wa({
                                            errCode: r,
                                            errMsg: Ua[r] || o || l,
                                            errSubject: s
                                        }));
                                    } ])) : n(Wa({
                                        message: "请检查manifest.json内是否开启安全网络模块，另外注意标准基座不支持安全网络模块"
                                    }));
                                });
                            };
                        }, i = 0; i < t.length; i++) n(i);
                        return a;
                    }(n.requireNativePlugin("plus"))), i.systemInfo = qa || (qa = Ae()), i;
                }
                (0, m.default)(a, [ {
                    key: "hasClientKey",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.appUtils.hasClientKey({
                                        provider: this.provider,
                                        spaceId: this.spaceId
                                    });

                                  case 2:
                                    return this._hasClientKey = e.sent, e.abrupt("return", this._hasClientKey);

                                  case 4:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "getAppClientKey",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i, r, o;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.appUtils.encryptGetClientKeyPayload({
                                        data: JSON.stringify({})
                                    });

                                  case 2:
                                    return t = e.sent, a = t.data, n = t.key, e.next = 7, this.uniCloudIns.callFunction({
                                        name: "DCloud-clientDB",
                                        data: {
                                            redirectTo: "encryption",
                                            action: "getAppClientKey",
                                            data: a,
                                            key: n
                                        }
                                    });

                                  case 7:
                                    if (e.t0 = e.sent.result, e.t0) {
                                        e.next = 10;
                                        break;
                                    }
                                    e.t0 = {};

                                  case 10:
                                    if (0 === (i = e.t0).errCode) {
                                        e.next = 13;
                                        break;
                                    }
                                    throw function(e) {
                                        return new we({
                                            subject: e.errSubject || "uni-secure-network",
                                            code: e.errCode || e.code || za,
                                            message: e.errMsg || e.message
                                        });
                                    }(i);

                                  case 13:
                                    return r = i.clientKey, o = i.key, e.next = 16, this.appUtils.setClientKey({
                                        provider: this.provider,
                                        spaceId: this.spaceId,
                                        clientKey: r,
                                        key: o
                                    });

                                  case 16:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "ensureClientKey",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i = this, r = arguments;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return t = r.length > 0 && void 0 !== r[0] ? r[0] : {}, a = t.forceUpdate, n = void 0 !== a && a, 
                                    e.t1 = !0, e.next = 4, this.hasClientKey();

                                  case 4:
                                    if (e.t2 = e.sent, e.t0 = e.t1 !== e.t2, e.t0) {
                                        e.next = 8;
                                        break;
                                    }
                                    e.t0 = n;

                                  case 8:
                                    if (!e.t0) {
                                        e.next = 10;
                                        break;
                                    }
                                    return e.abrupt("return", (n && this.scopedGlobalCache.initPromise && this.scopedGlobalCache.initStatus === M || !n && this.scopedGlobalCache.initPromise && this.scopedGlobalCache.initStatus !== O || (this.scopedGlobalCache.initPromise = this.getAppClientKey(), 
                                    this.scopedGlobalCache.initPromise.then(function(e) {
                                        i.scopedGlobalCache.initStatus = F;
                                    }).catch(function(e) {
                                        throw i.scopedGlobalCache.initStatus = O, e;
                                    }), this.scopedGlobalCache.initStatus = M), this.scopedGlobalCache.initPromise));

                                  case 10:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "prepare",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n, i = arguments;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return t = i.length > 0 && void 0 !== i[0] ? i[0] : {}, a = t.forceUpdate, n = void 0 !== a && a, 
                                    e.next = 3, this.ensureClientKey({
                                        forceUpdate: n
                                    });

                                  case 3:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "platformGetSignOption",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            var t, a, n;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.appUtils.encrypt({
                                        provider: this.provider,
                                        spaceId: this.spaceId,
                                        data: JSON.stringify({})
                                    });

                                  case 2:
                                    return t = e.sent, a = t.data, n = t.key, e.abrupt("return", {
                                        verifyClientSign: a,
                                        encryptKeyId: n
                                    });

                                  case 6:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "platformEncryptData",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.next = 2, this.appUtils.encrypt({
                                        provider: this.provider,
                                        spaceId: this.spaceId,
                                        data: JSON.stringify(t)
                                    });

                                  case 2:
                                    return a = e.sent, n = a.data, i = a.key, r = {
                                        secretType: this.secretType,
                                        encryptKeyId: i
                                    }, e.abrupt("return", this.secretType === aa ? {
                                        content: t,
                                        _uniCloudOptions: r
                                    } : {
                                        content: n,
                                        _uniCloudOptions: r
                                    });

                                  case 7:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "platformDecryptResult",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e(t) {
                            var a, n, i, r;
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return a = t.content, n = t._uniCloudOptions, i = (void 0 === n ? {} : n).encryptKeyId, 
                                    e.next = 6, this.appUtils.decrypt({
                                        provider: this.provider,
                                        spaceId: this.spaceId,
                                        data: a,
                                        key: i
                                    });

                                  case 6:
                                    return r = e.sent, e.abrupt("return", JSON.parse(r.data));

                                  case 8:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function(t) {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "isClientKeyNotFound",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.result || {};
                        return 70009 === t.errCode && "uni-secure-network" === t.errSubject;
                    }
                } ]);
            }(na);
            function Ha() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.secretType;
                return t === ta || t === aa || "both" === t;
            }
            function Ja() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.name, a = e.data, n = void 0 === a ? {} : a;
                return "app" === J && "DCloud-clientDB" === t && "encryption" === n.redirectTo && "getAppClientKey" === n.action;
            }
            function $a(e) {
                var t = e.functionName, a = e.result, n = e.logPvd;
                if (this.__dev__.debugLog && a && a.requestId) {
                    var i = JSON.stringify({
                        spaceId: this.config.spaceId,
                        functionName: t,
                        requestId: a.requestId
                    });
                    console.log("[".concat(n, "-request]").concat(i, "[/").concat(n, "-request]"));
                }
            }
            function Xa(e) {
                var t = e.callFunction, a = function(a) {
                    var n = this, i = a.name;
                    a.data = Jt.call(e, {
                        data: a.data
                    });
                    var r = {
                        aliyun: "aliyun",
                        tencent: "tcb",
                        tcb: "tcb",
                        alipay: "alipay"
                    }[this.config.provider], o = Ha(a), s = Ja(a), l = o || s;
                    return t.call(this, a).then(function(e) {
                        return e.errCode = 0, !l && $a.call(n, {
                            functionName: i,
                            result: e,
                            logPvd: r
                        }), Promise.resolve(e);
                    }, function(e) {
                        return !l && $a.call(n, {
                            functionName: i,
                            result: e,
                            logPvd: r
                        }), e && e.message && (e.message = function() {
                            for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.message, a = void 0 === t ? "" : t, n = e.extraInfo, i = void 0 === n ? {} : n, r = e.formatter, o = void 0 === r ? [] : r, s = 0; s < o.length; s++) {
                                var l = o[s], c = l.rule, u = l.content, h = l.mode, d = a.match(c);
                                if (d) {
                                    for (var p = u, f = 1; f < d.length; f++) p = Zt(p, "{$".concat(f, "}"), d[f]);
                                    for (var g in i) p = Zt(p, "{".concat(g, "}"), i[g]);
                                    return "replace" === h ? p : a + p;
                                }
                            }
                            return a;
                        }({
                            message: "[".concat(a.name, "]: ").concat(e.message),
                            formatter: Vt,
                            extraInfo: {
                                functionName: i
                            }
                        })), Promise.reject(e);
                    });
                };
                e.callFunction = function(t) {
                    var n, i, r = e.config, o = r.provider, s = r.spaceId, l = t.name;
                    return t.data = t.data || {}, e.__dev__.debugInfo && !e.__dev__.debugInfo.forceRemote && X ? (e._callCloudFunction || (e._callCloudFunction = a, 
                    e._callLocalFunction = $t), n = $t) : n = a, n = n.bind(e), i = Ja(t) ? a.call(e, t) : function(e) {
                        var t = e.name, a = e.data;
                        return "mp-weixin" === J && "uni-id-co" === t && "secureNetworkHandshakeByWeixin" === (void 0 === a ? {} : a).method;
                    }(t) ? n.call(e, t) : Ha(t) ? new Ka({
                        secretType: t.secretType,
                        uniCloudIns: e
                    }).wrapEncryptDataCallFunction(a.bind(e))(t) : function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.provider, a = e.spaceId, n = e.functionName, i = Ae(), r = i.appId, o = i.uniPlatform, s = i.osName, l = o;
                        "app" === o && (l = s);
                        var c = function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.provider, a = e.spaceId, n = H;
                            if (!n) return {};
                            t = function(e) {
                                return "tencent" === e ? "tcb" : e;
                            }(t);
                            var i = n.find(function(e) {
                                return e.provider === t && e.spaceId === a;
                            });
                            return i && i.config;
                        }({
                            provider: t,
                            spaceId: a
                        });
                        if (!c || !c.accessControl || !c.accessControl.enable) return !1;
                        var u = c.accessControl.function || {}, h = Object.keys(u);
                        if (0 === h.length) return !0;
                        var d = function(e, t) {
                            for (var a, n, i, r = 0; r < e.length; r++) {
                                var o = e[r];
                                o !== t ? "*" !== o ? o.split(",").map(function(e) {
                                    return e.trim();
                                }).indexOf(t) > -1 && (n = o) : i = o : a = o;
                            }
                            return a || n || i;
                        }(h, n);
                        if (!d) return !1;
                        if ((u[d] || []).find(function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            return e.appId === r && (e.platform || "").toLowerCase() === l.toLowerCase();
                        })) return !0;
                        throw console.error("此应用[appId: ".concat(r, ", platform: ").concat(l, "]不在云端配置的允许访问的应用列表内，参考：https://uniapp.dcloud.net.cn/uniCloud/secure-network.html#verify-client")), 
                        Wa(Na);
                    }({
                        provider: o,
                        spaceId: s,
                        functionName: l
                    }) ? new Ka({
                        secretType: t.secretType,
                        uniCloudIns: e
                    }).wrapVerifyClientCallFunction(a.bind(e))(t) : n(t), Object.defineProperty(i, "result", {
                        get: function() {
                            return console.warn("当前返回结果为Promise类型，不可直接访问其result属性，详情请参考：https://uniapp.dcloud.net.cn/uniCloud/faq?id=promise"), 
                            {};
                        }
                    }), i;
                };
            }
            Ka = "mp-weixin" !== J && "app" !== J ? (0, m.default)(function e() {
                throw (0, v.default)(this, e), Wa({
                    message: "Platform ".concat(J, " is not supported by secure network")
                });
            }) : (0, m.default)(function e() {
                throw (0, v.default)(this, e), Wa({
                    message: "Platform ".concat(J, " is not enabled, please check whether secure network module is enabled in your manifest.json")
                });
            });
            var Va = Symbol("CLIENT_DB_INTERNAL");
            function Ya(e, t) {
                return e.then = "DoNotReturnProxyWithAFunctionNamedThen", e._internalType = Va, 
                e.inspect = null, e.__ob__ = void 0, new Proxy(e, {
                    get: function(e, a, n) {
                        if ("_uniClient" === a) return null;
                        if ("symbol" == (0, u.default)(a)) return e[a];
                        if (a in e || "string" != typeof a) {
                            var i = e[a];
                            return "function" == typeof i ? i.bind(e) : i;
                        }
                        return t.get(e, a, n);
                    }
                });
            }
            function Qa(e) {
                return {
                    on: function(t, a) {
                        e[t] = e[t] || [], e[t].indexOf(a) > -1 || e[t].push(a);
                    },
                    off: function(t, a) {
                        e[t] = e[t] || [];
                        var n = e[t].indexOf(a);
                        -1 !== n && e[t].splice(n, 1);
                    }
                };
            }
            var Za = [ "db.Geo", "db.command", "command.aggregate" ];
            function en(e, t) {
                return Za.indexOf("".concat(e, ".").concat(t)) > -1;
            }
            function tn(e) {
                switch (E(e)) {
                  case "array":
                    return e.map(function(e) {
                        return tn(e);
                    });

                  case "object":
                    return e._internalType === Va || Object.keys(e).forEach(function(t) {
                        e[t] = tn(e[t]);
                    }), e;

                  case "regexp":
                    return {
                        $regexp: {
                            source: e.source,
                            flags: e.flags
                        }
                    };

                  case "date":
                    return {
                        $date: e.toISOString()
                    };

                  default:
                    return e;
                }
            }
            function an(e) {
                return e && e.content && e.content.$method;
            }
            var nn = function() {
                function e(t, a, n) {
                    (0, v.default)(this, e), this.content = t, this.prevStage = a || null, this.udb = null, 
                    this._database = n;
                }
                return (0, m.default)(e, [ {
                    key: "toJSON",
                    value: function() {
                        for (var e = this, t = [ e.content ]; e.prevStage; ) e = e.prevStage, t.push(e.content);
                        return {
                            $db: t.reverse().map(function(e) {
                                return {
                                    $method: e.$method,
                                    $param: tn(e.$param)
                                };
                            })
                        };
                    }
                }, {
                    key: "toString",
                    value: function() {
                        return JSON.stringify(this.toJSON());
                    }
                }, {
                    key: "getAction",
                    value: function() {
                        var e = this.toJSON().$db.find(function(e) {
                            return "action" === e.$method;
                        });
                        return e && e.$param && e.$param[0];
                    }
                }, {
                    key: "getCommand",
                    value: function() {
                        return {
                            $db: this.toJSON().$db.filter(function(e) {
                                return "action" !== e.$method;
                            })
                        };
                    }
                }, {
                    key: "isAggregate",
                    get: function() {
                        for (var e = this; e; ) {
                            var t = an(e), a = an(e.prevStage);
                            if ("aggregate" === t && "collection" === a || "pipeline" === t) return !0;
                            e = e.prevStage;
                        }
                        return !1;
                    }
                }, {
                    key: "isCommand",
                    get: function() {
                        for (var e = this; e; ) {
                            if ("command" === an(e)) return !0;
                            e = e.prevStage;
                        }
                        return !1;
                    }
                }, {
                    key: "isAggregateCommand",
                    get: function() {
                        for (var e = this; e; ) {
                            var t = an(e), a = an(e.prevStage);
                            if ("aggregate" === t && "command" === a) return !0;
                            e = e.prevStage;
                        }
                        return !1;
                    }
                }, {
                    key: "getNextStageFn",
                    value: function(e) {
                        var t = this;
                        return function() {
                            return rn({
                                $method: e,
                                $param: tn(Array.from(arguments))
                            }, t, t._database);
                        };
                    }
                }, {
                    key: "count",
                    get: function() {
                        return this.isAggregate ? this.getNextStageFn("count") : function() {
                            return this._send("count", Array.from(arguments));
                        };
                    }
                }, {
                    key: "remove",
                    get: function() {
                        return this.isCommand ? this.getNextStageFn("remove") : function() {
                            return this._send("remove", Array.from(arguments));
                        };
                    }
                }, {
                    key: "get",
                    value: function() {
                        return this._send("get", Array.from(arguments));
                    }
                }, {
                    key: "add",
                    get: function() {
                        return this.isCommand ? this.getNextStageFn("add") : function() {
                            return this._send("add", Array.from(arguments));
                        };
                    }
                }, {
                    key: "update",
                    value: function() {
                        return this._send("update", Array.from(arguments));
                    }
                }, {
                    key: "end",
                    value: function() {
                        return this._send("end", Array.from(arguments));
                    }
                }, {
                    key: "set",
                    get: function() {
                        return this.isCommand ? this.getNextStageFn("set") : function() {
                            throw new Error("JQL禁止使用set方法");
                        };
                    }
                }, {
                    key: "_send",
                    value: function(e, t) {
                        var a = this.getAction(), n = this.getCommand();
                        n.$db.push({
                            $method: e,
                            $param: tn(t)
                        });
                        var i = n.$db.find(function(e) {
                            return "collection" === e.$method;
                        }), r = i && i.$param;
                        return r && 1 === r.length && "string" == typeof i.$param[0] && i.$param[0].indexOf(",") > -1 && console.warn("检测到使用JQL语法联表查询时，未使用getTemp先过滤主表数据，在主表数据量大的情况下可能会查询缓慢。\n- 如何优化请参考此文档：https://uniapp.dcloud.net.cn/uniCloud/jql?id=lookup-with-temp \n- 如果主表数据量很小请忽略此信息，项目发行时不会出现此提示。"), 
                        this._database._callCloudFunction({
                            action: a,
                            command: n
                        });
                    }
                } ]), e;
            }();
            function rn(e, t, a) {
                return Ya(new nn(e, t, a), {
                    get: function(e, t) {
                        var n = "db";
                        return e && e.content && (n = e.content.$method), en(n, t) ? rn({
                            $method: t
                        }, e, a) : function() {
                            return rn({
                                $method: t,
                                $param: tn(Array.from(arguments))
                            }, e, a);
                        };
                    }
                });
            }
            function on(e) {
                var t = e.path, a = e.method;
                return function() {
                    function e() {
                        (0, v.default)(this, e), this.param = Array.from(arguments);
                    }
                    return (0, m.default)(e, [ {
                        key: "toJSON",
                        value: function() {
                            return {
                                $newDb: [].concat((0, h.default)(t.map(function(e) {
                                    return {
                                        $method: e
                                    };
                                })), [ {
                                    $method: a,
                                    $param: this.param
                                } ])
                            };
                        }
                    }, {
                        key: "toString",
                        value: function() {
                            return JSON.stringify(this.toJSON());
                        }
                    } ]), e;
                }();
            }
            function sn(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return Ya(new e(t), {
                    get: function(e, t) {
                        return en("db", t) ? rn({
                            $method: t
                        }, null, e) : function() {
                            return rn({
                                $method: t,
                                $param: tn(Array.from(arguments))
                            }, null, e);
                        };
                    }
                });
            }
            var ln = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    return (0, v.default)(this, a), t.apply(this, arguments);
                }
                return (0, m.default)(a, [ {
                    key: "_parseResult",
                    value: function(e) {
                        return this._isJQL ? e.result : e;
                    }
                }, {
                    key: "_callCloudFunction",
                    value: function(e) {
                        var t = this, a = e.action, n = e.command, i = e.multiCommand, r = e.queryList;
                        function o(e, t) {
                            if (i && r) for (var a = 0; a < r.length; a++) {
                                var n = r[a];
                                n.udb && "function" == typeof n.udb.setResult && (t ? n.udb.setResult(t) : n.udb.setResult(e.result.dataList[a]));
                            }
                        }
                        var s = this, l = this._isJQL ? "databaseForJQL" : "database";
                        function c(e) {
                            return s._callback("error", [ e ]), ae(ne(l, "fail"), e).then(function() {
                                return ae(ne(l, "complete"), e);
                            }).then(function() {
                                return o(null, e), ge(oe, {
                                    type: ce,
                                    content: e
                                }), Promise.reject(e);
                            });
                        }
                        var u = ae(ne(l, "invoke")), h = this._uniClient;
                        return u.then(function() {
                            return h.callFunction({
                                name: "DCloud-clientDB",
                                type: "CLIENT_DB",
                                data: {
                                    action: a,
                                    command: n,
                                    multiCommand: i
                                }
                            });
                        }).then(function(e) {
                            var a = e.result, n = a.code, i = a.message, r = a.token, u = a.tokenExpired, h = a.systemInfo, d = void 0 === h ? [] : h;
                            if (d) for (var p = 0; p < d.length; p++) {
                                var f = d[p], g = f.level, x = f.message, y = f.detail, v = console["app" === J && "warn" === g ? "error" : g] || console.log, m = "[System Info]" + x;
                                y && (m = "".concat(m, "\n详细信息：").concat(y)), v(m);
                            }
                            if (n) return c(new we({
                                code: n,
                                message: i,
                                requestId: e.requestId
                            }));
                            e.result.errCode = e.result.errCode || e.result.code, e.result.errMsg = e.result.errMsg || e.result.message, 
                            r && u && (ke({
                                token: r,
                                tokenExpired: u
                            }), t._callbackAuth("refreshToken", [ {
                                token: r,
                                tokenExpired: u
                            } ]), t._callback("refreshToken", [ {
                                token: r,
                                tokenExpired: u
                            } ]), ge(le, {
                                token: r,
                                tokenExpired: u
                            }));
                            for (var b = [ {
                                prop: "affectedDocs",
                                tips: "affectedDocs不再推荐使用，请使用inserted/deleted/updated/data.length替代"
                            }, {
                                prop: "code",
                                tips: "code不再推荐使用，请使用errCode替代"
                            }, {
                                prop: "message",
                                tips: "message不再推荐使用，请使用errMsg替代"
                            } ], T = function(t) {
                                var a = b[t], n = a.prop, i = a.tips;
                                if (n in e.result) {
                                    var r = e.result[n];
                                    Object.defineProperty(e.result, n, {
                                        get: function() {
                                            return console.warn(i), r;
                                        }
                                    });
                                }
                            }, w = 0; w < b.length; w++) T(w);
                            return function(e) {
                                return ae(ne(l, "success"), e).then(function() {
                                    return ae(ne(l, "complete"), e);
                                }).then(function() {
                                    o(e, null);
                                    var t = s._parseResult(e);
                                    return ge(oe, {
                                        type: ce,
                                        content: t
                                    }), Promise.resolve(t);
                                });
                            }(e);
                        }, function(e) {
                            return /fc_function_not_found|FUNCTION_NOT_FOUND/g.test(e.message) && console.warn("clientDB未初始化，请在web控制台保存一次schema以开启clientDB"), 
                            c(new we({
                                code: e.code || "SYSTEM_ERROR",
                                message: e.message,
                                requestId: e.requestId
                            }));
                        });
                    }
                } ]), a;
            }(function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = t.uniClient, n = void 0 === a ? {} : a, i = t.isJQL, r = void 0 !== i && i;
                    (0, v.default)(this, e), this._uniClient = n, this._authCallBacks = {}, this._dbCallBacks = {}, 
                    n._isDefault && (this._dbCallBacks = Y("_globalUniCloudDatabaseCallback")), r || (this.auth = Qa(this._authCallBacks)), 
                    this._isJQL = r, Object.assign(this, Qa(this._dbCallBacks)), this.env = Ya({}, {
                        get: function(e, t) {
                            return {
                                $env: t
                            };
                        }
                    }), this.Geo = Ya({}, {
                        get: function(e, t) {
                            return on({
                                path: [ "Geo" ],
                                method: t
                            });
                        }
                    }), this.serverDate = on({
                        path: [],
                        method: "serverDate"
                    }), this.RegExp = on({
                        path: [],
                        method: "RegExp"
                    });
                }
                return (0, m.default)(e, [ {
                    key: "getCloudEnv",
                    value: function(e) {
                        if ("string" != typeof e || !e.trim()) throw new Error("getCloudEnv参数错误");
                        return {
                            $env: e.replace("$cloudEnv_", "")
                        };
                    }
                }, {
                    key: "_callback",
                    value: function(e, t) {
                        var a = this._dbCallBacks;
                        a[e] && a[e].forEach(function(e) {
                            e.apply(void 0, (0, h.default)(t));
                        });
                    }
                }, {
                    key: "_callbackAuth",
                    value: function(e, t) {
                        var a = this._authCallBacks;
                        a[e] && a[e].forEach(function(e) {
                            e.apply(void 0, (0, h.default)(t));
                        });
                    }
                }, {
                    key: "multiSend",
                    value: function() {
                        var e = Array.from(arguments), t = e.map(function(e) {
                            var t = e.getAction(), a = e.getCommand();
                            if ("getTemp" !== a.$db[a.$db.length - 1].$method) throw new Error("multiSend只支持子命令内使用getTemp");
                            return {
                                action: t,
                                command: a
                            };
                        });
                        return this._callCloudFunction({
                            multiCommand: t,
                            queryList: e
                        });
                    }
                } ]), e;
            }()), cn = "token无效，跳转登录页面", un = "token过期，跳转登录页面", hn = {
                TOKEN_INVALID_TOKEN_EXPIRED: un,
                TOKEN_INVALID_INVALID_CLIENTID: cn,
                TOKEN_INVALID: cn,
                TOKEN_INVALID_WRONG_TOKEN: cn,
                TOKEN_INVALID_ANONYMOUS_USER: cn
            }, dn = {
                "uni-id-token-expired": un,
                "uni-id-check-token-failed": cn,
                "uni-id-token-not-exist": cn,
                "uni-id-check-device-feature-failed": cn
            };
            function pn(e, t) {
                return (e ? "".concat(e, "/").concat(t) : t).replace(/^\//, "");
            }
            function fn() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", a = [], n = [];
                return e.forEach(function(e) {
                    !0 === e.needLogin ? a.push(pn(t, e.path)) : !1 === e.needLogin && n.push(pn(t, e.path));
                }), {
                    needLoginPage: a,
                    notNeedLoginPage: n
                };
            }
            function gn(e) {
                return e.split("?")[0].replace(/^\//, "");
            }
            function xn() {
                return function(e) {
                    var t = e && e.$page && e.$page.fullPath || "";
                    return t ? ("/" !== t.charAt(0) && (t = "/" + t), t) : t;
                }(function() {
                    var e = getCurrentPages();
                    return e[e.length - 1];
                }());
            }
            function yn() {
                return gn(xn());
            }
            function vn() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "", t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (!e) return !1;
                if (!(t && t.list && t.list.length)) return !1;
                var a = t.list, n = gn(e);
                return a.some(function(e) {
                    return e.pagePath === n;
                });
            }
            var mn, bn = !!b.default.uniIdRouter, Tn = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : b.default, t = e.pages, a = void 0 === t ? [] : t, n = e.subPackages, i = void 0 === n ? [] : n, r = e.uniIdRouter, o = void 0 === r ? {} : r, s = e.tabBar, l = void 0 === s ? {} : s, c = o.loginPage, u = o.needLogin, d = void 0 === u ? [] : u, p = o.resToLogin, f = void 0 === p || p, g = fn(a), x = g.needLoginPage, y = g.notNeedLoginPage, v = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = [], a = [];
                    return e.forEach(function(e) {
                        var n = e.root, i = e.pages, r = fn(void 0 === i ? [] : i, n), o = r.needLoginPage, s = r.notNeedLoginPage;
                        t.push.apply(t, (0, h.default)(o)), a.push.apply(a, (0, h.default)(s));
                    }), {
                        needLoginPage: t,
                        notNeedLoginPage: a
                    };
                }(i), m = v.needLoginPage, T = v.notNeedLoginPage;
                return {
                    loginPage: c,
                    routerNeedLogin: d,
                    resToLogin: f,
                    needLoginPage: [].concat((0, h.default)(x), (0, h.default)(m)),
                    notNeedLoginPage: [].concat((0, h.default)(y), (0, h.default)(T)),
                    loginPageInTabBar: vn(c, l)
                };
            }(), wn = Tn.loginPage, Sn = Tn.routerNeedLogin, Pn = Tn.resToLogin, kn = Tn.needLoginPage, An = Tn.notNeedLoginPage, _n = Tn.loginPageInTabBar;
            if (kn.indexOf(wn) > -1) throw new Error("Login page [".concat(wn, '] should not be "needLogin", please check your pages.json'));
            function Cn(e) {
                var t = yn();
                if ("/" === e.charAt(0)) return e;
                var a = e.split("?"), n = (0, c.default)(a, 2), i = n[0], r = n[1], o = i.replace(/^\//, "").split("/"), s = t.split("/");
                s.pop();
                for (var l = 0; l < o.length; l++) {
                    var u = o[l];
                    ".." === u ? s.pop() : "." !== u && s.push(u);
                }
                return "" === s[0] && s.shift(), "/" + s.join("/") + (r ? "?" + r : "");
            }
            function Dn(e) {
                var t = gn(Cn(e));
                return !(An.indexOf(t) > -1) && (kn.indexOf(t) > -1 || Sn.some(function(t) {
                    return function(e, t) {
                        return new RegExp(t).test(e);
                    }(e, t);
                }));
            }
            function Bn(e) {
                var t = gn(e.redirect), a = gn(wn);
                return yn() !== a && t !== a;
            }
            function In() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.api, a = e.redirect;
                if (a && Bn({
                    redirect: a
                })) {
                    var i = function(e, t) {
                        return "/" !== e.charAt(0) && (e = "/" + e), t ? e.indexOf("?") > -1 ? e + "&uniIdRedirectUrl=".concat(encodeURIComponent(t)) : e + "?uniIdRedirectUrl=".concat(encodeURIComponent(t)) : e;
                    }(wn, a);
                    _n ? "navigateTo" !== t && "redirectTo" !== t || (t = "switchTab") : "switchTab" === t && (t = "navigateTo");
                    var r = {
                        navigateTo: n.navigateTo,
                        redirectTo: n.redirectTo,
                        switchTab: n.switchTab,
                        reLaunch: n.reLaunch
                    };
                    setTimeout(function() {
                        r[t]({
                            url: i
                        });
                    });
                }
            }
            function Rn() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.url, a = {
                    abortLoginPageJump: !1,
                    autoToLoginPage: !1
                }, n = function() {
                    var e, t = Pe(), a = t.token, n = t.tokenExpired;
                    if (a) {
                        if (n < Date.now()) {
                            var i = "uni-id-token-expired";
                            e = {
                                errCode: i,
                                errMsg: dn[i]
                            };
                        }
                    } else {
                        var r = "uni-id-check-token-failed";
                        e = {
                            errCode: r,
                            errMsg: dn[r]
                        };
                    }
                    return e;
                }();
                if (Dn(t) && n) {
                    if (n.uniIdRedirectUrl = t, de(se).length > 0) return setTimeout(function() {
                        ge(se, n);
                    }, 0), a.abortLoginPageJump = !0, a;
                    a.autoToLoginPage = !0;
                }
                return a;
            }
            function Ln() {
                !function() {
                    var e = xn(), t = Rn({
                        url: e
                    }), a = t.abortLoginPageJump, n = t.autoToLoginPage;
                    a || n && In({
                        api: "redirectTo",
                        redirect: e
                    });
                }();
                for (var e = [ "navigateTo", "redirectTo", "reLaunch", "switchTab" ], t = function(t) {
                    var a = e[t];
                    n.addInterceptor(a, {
                        invoke: function(e) {
                            var t = Rn({
                                url: e.url
                            }), n = t.abortLoginPageJump, i = t.autoToLoginPage;
                            return n ? e : i ? (In({
                                api: a,
                                redirect: Cn(e.url)
                            }), !1) : e;
                        }
                    });
                }, a = 0; a < e.length; a++) t(a);
            }
            function Mn() {
                this.onResponse(function(e) {
                    var t = e.type, a = e.content, n = !1;
                    switch (t) {
                      case "cloudobject":
                        n = function(e) {
                            return "object" == (0, u.default)(e) && (e || {}).errCode in dn;
                        }(a);
                        break;

                      case "clientdb":
                        n = function(e) {
                            return "object" == (0, u.default)(e) && (e || {}).errCode in hn;
                        }(a);
                    }
                    n && function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = de(se);
                        ve().then(function() {
                            var a = xn();
                            if (a && Bn({
                                redirect: a
                            })) return t.length > 0 ? ge(se, Object.assign({
                                uniIdRedirectUrl: a
                            }, e)) : void (wn && In({
                                api: "navigateTo",
                                redirect: a
                            }));
                        });
                    }(a);
                });
            }
            function Fn(e) {
                !function(e) {
                    e.onResponse = function(e) {
                        pe(oe, e);
                    }, e.offResponse = function(e) {
                        fe(oe, e);
                    };
                }(e), function(e) {
                    e.onNeedLogin = function(e) {
                        pe(se, e);
                    }, e.offNeedLogin = function(e) {
                        fe(se, e);
                    }, bn && (Y("_globalUniCloudStatus").needLoginInit || (Y("_globalUniCloudStatus").needLoginInit = !0, 
                    ve().then(function() {
                        Ln.call(e);
                    }), Pn && Mn.call(e)));
                }(e), function(e) {
                    e.onRefreshToken = function(e) {
                        pe(le, e);
                    }, e.offRefreshToken = function(e) {
                        fe(le, e);
                    };
                }(e);
            }
            var On = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", En = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;
            function zn() {
                var e, t, a = Pe().token || "", n = a.split(".");
                if (!a || 3 !== n.length) return {
                    uid: null,
                    role: [],
                    permission: [],
                    tokenExpired: 0
                };
                try {
                    e = JSON.parse((t = n[1], decodeURIComponent(mn(t).split("").map(function(e) {
                        return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2);
                    }).join(""))));
                } catch (a) {
                    throw new Error("获取当前用户信息出错，详细错误信息为：" + a.message);
                }
                return e.tokenExpired = 1e3 * e.exp, delete e.exp, delete e.iat, e;
            }
            mn = "function" != typeof atob ? function(e) {
                if (e = String(e).replace(/[\t\n\f\r ]+/g, ""), !En.test(e)) throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
                var t;
                e += "==".slice(2 - (3 & e.length));
                for (var a, n, i = "", r = 0; r < e.length; ) t = On.indexOf(e.charAt(r++)) << 18 | On.indexOf(e.charAt(r++)) << 12 | (a = On.indexOf(e.charAt(r++))) << 6 | (n = On.indexOf(e.charAt(r++))), 
                i += 64 === a ? String.fromCharCode(t >> 16 & 255) : 64 === n ? String.fromCharCode(t >> 16 & 255, t >> 8 & 255) : String.fromCharCode(t >> 16 & 255, t >> 8 & 255, 255 & t);
                return i;
            } : atob;
            var Nn = function(e) {
                return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
            }(_(function(e, t) {
                Object.defineProperty(t, "__esModule", {
                    value: !0
                });
                var a = "chooseAndUploadFile:ok", r = "chooseAndUploadFile:fail";
                function o(e, t) {
                    return e.tempFiles.forEach(function(e, a) {
                        e.name || (e.name = e.path.substring(e.path.lastIndexOf("/") + 1)), t && (e.fileType = t), 
                        e.cloudPath = Date.now() + "_" + a + e.name.substring(e.name.lastIndexOf("."));
                    }), e.tempFilePaths || (e.tempFilePaths = e.tempFiles.map(function(e) {
                        return e.path;
                    })), e;
                }
                function s(e, t, n) {
                    var i = n.onChooseFile, r = n.onUploadProgress;
                    return t.then(function(e) {
                        if (i) {
                            var t = i(e);
                            if (void 0 !== t) return Promise.resolve(t).then(function(t) {
                                return void 0 === t ? e : t;
                            });
                        }
                        return e;
                    }).then(function(t) {
                        return !1 === t ? {
                            errMsg: a,
                            tempFilePaths: [],
                            tempFiles: []
                        } : function(e, t) {
                            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5, i = arguments.length > 3 ? arguments[3] : void 0;
                            (t = Object.assign({}, t)).errMsg = a;
                            var r = t.tempFiles, o = r.length, s = 0;
                            return new Promise(function(a) {
                                for (;s < n; ) l();
                                function l() {
                                    var n = s++;
                                    if (n >= o) !r.find(function(e) {
                                        return !e.url && !e.errMsg;
                                    }) && a(t); else {
                                        var c = r[n];
                                        e.uploadFile({
                                            filePath: c.path,
                                            cloudPath: c.cloudPath,
                                            fileType: c.fileType,
                                            cloudPathAsRealPath: c.cloudPathAsRealPath,
                                            onUploadProgress: function(e) {
                                                e.index = n, e.tempFile = c, e.tempFilePath = c.path, i && i(e);
                                            }
                                        }).then(function(e) {
                                            c.url = e.fileID, n < o && l();
                                        }).catch(function(e) {
                                            c.errMsg = e.errMsg || e.message, n < o && l();
                                        });
                                    }
                                }
                            });
                        }(e, t, 5, r);
                    });
                }
                t.initChooseAndUploadFile = function(e) {
                    return function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            type: "all"
                        };
                        return "image" === t.type ? s(e, function(e) {
                            var t = e.count, a = e.sizeType, i = e.sourceType, s = void 0 === i ? [ "album", "camera" ] : i, l = e.extension;
                            return new Promise(function(e, i) {
                                n.chooseImage({
                                    count: t,
                                    sizeType: a,
                                    sourceType: s,
                                    extension: l,
                                    success: function(t) {
                                        e(o(t, "image"));
                                    },
                                    fail: function(e) {
                                        i({
                                            errMsg: e.errMsg.replace("chooseImage:fail", r)
                                        });
                                    }
                                });
                            });
                        }(t), t) : "video" === t.type ? s(e, function(e) {
                            var t = e.camera, a = e.compressed, i = e.maxDuration, s = e.sourceType, l = void 0 === s ? [ "album", "camera" ] : s, c = e.extension;
                            return new Promise(function(e, s) {
                                n.chooseVideo({
                                    camera: t,
                                    compressed: a,
                                    maxDuration: i,
                                    sourceType: l,
                                    extension: c,
                                    success: function(t) {
                                        var a = t.tempFilePath, n = t.duration, i = t.size, r = t.height, s = t.width;
                                        e(o({
                                            errMsg: "chooseVideo:ok",
                                            tempFilePaths: [ a ],
                                            tempFiles: [ {
                                                name: t.tempFile && t.tempFile.name || "",
                                                path: a,
                                                size: i,
                                                type: t.tempFile && t.tempFile.type || "",
                                                width: s,
                                                height: r,
                                                duration: n,
                                                fileType: "video",
                                                cloudPath: ""
                                            } ]
                                        }, "video"));
                                    },
                                    fail: function(e) {
                                        s({
                                            errMsg: e.errMsg.replace("chooseVideo:fail", r)
                                        });
                                    }
                                });
                            });
                        }(t), t) : s(e, function(e) {
                            var t = e.count, a = e.extension;
                            return new Promise(function(e, s) {
                                var l = n.chooseFile;
                                if (void 0 !== i && "function" == typeof i.chooseMessageFile && (l = i.chooseMessageFile), 
                                "function" != typeof l) return s({
                                    errMsg: r + " 请指定 type 类型，该平台仅支持选择 image 或 video。"
                                });
                                l({
                                    type: "all",
                                    count: t,
                                    extension: a,
                                    success: function(t) {
                                        e(o(t));
                                    },
                                    fail: function(e) {
                                        s({
                                            errMsg: e.errMsg.replace("chooseFile:fail", r)
                                        });
                                    }
                                });
                            });
                        }(t), t);
                    };
                };
            }));
            function jn(e) {
                return {
                    props: {
                        localdata: {
                            type: Array,
                            default: function() {
                                return [];
                            }
                        },
                        options: {
                            type: [ Object, Array ],
                            default: function() {
                                return {};
                            }
                        },
                        spaceInfo: {
                            type: Object,
                            default: function() {
                                return {};
                            }
                        },
                        collection: {
                            type: [ String, Array ],
                            default: ""
                        },
                        action: {
                            type: String,
                            default: ""
                        },
                        field: {
                            type: String,
                            default: ""
                        },
                        orderby: {
                            type: String,
                            default: ""
                        },
                        where: {
                            type: [ String, Object ],
                            default: ""
                        },
                        pageData: {
                            type: String,
                            default: "add"
                        },
                        pageCurrent: {
                            type: Number,
                            default: 1
                        },
                        pageSize: {
                            type: Number,
                            default: 20
                        },
                        getcount: {
                            type: [ Boolean, String ],
                            default: !1
                        },
                        gettree: {
                            type: [ Boolean, String ],
                            default: !1
                        },
                        gettreepath: {
                            type: [ Boolean, String ],
                            default: !1
                        },
                        startwith: {
                            type: String,
                            default: ""
                        },
                        limitlevel: {
                            type: Number,
                            default: 10
                        },
                        groupby: {
                            type: String,
                            default: ""
                        },
                        groupField: {
                            type: String,
                            default: ""
                        },
                        distinct: {
                            type: [ Boolean, String ],
                            default: !1
                        },
                        foreignKey: {
                            type: String,
                            default: ""
                        },
                        loadtime: {
                            type: String,
                            default: "auto"
                        },
                        manual: {
                            type: Boolean,
                            default: !1
                        }
                    },
                    data: function() {
                        return {
                            mixinDatacomLoading: !1,
                            mixinDatacomHasMore: !1,
                            mixinDatacomResData: [],
                            mixinDatacomErrorMessage: "",
                            mixinDatacomPage: {}
                        };
                    },
                    created: function() {
                        var e = this;
                        this.mixinDatacomPage = {
                            current: this.pageCurrent,
                            size: this.pageSize,
                            count: 0
                        }, this.$watch(function() {
                            var t = [];
                            return [ "pageCurrent", "pageSize", "localdata", "collection", "action", "field", "orderby", "where", "getont", "getcount", "gettree", "groupby", "groupField", "distinct" ].forEach(function(a) {
                                t.push(e[a]);
                            }), t;
                        }, function(t, a) {
                            if ("manual" !== e.loadtime) {
                                for (var n = !1, i = [], r = 2; r < t.length; r++) t[r] !== a[r] && (i.push(t[r]), 
                                n = !0);
                                t[0] !== a[0] && (e.mixinDatacomPage.current = e.pageCurrent), e.mixinDatacomPage.size = e.pageSize, 
                                e.onMixinDatacomPropsChange(n, i);
                            }
                        });
                    },
                    methods: {
                        onMixinDatacomPropsChange: function(e, t) {},
                        mixinDatacomEasyGet: function() {
                            var e = this, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = t.getone, n = void 0 !== a && a, i = t.success, r = t.fail;
                            this.mixinDatacomLoading || (this.mixinDatacomLoading = !0, this.mixinDatacomErrorMessage = "", 
                            this.mixinDatacomGet().then(function(t) {
                                e.mixinDatacomLoading = !1;
                                var a = t.result, r = a.data, o = a.count;
                                e.getcount && (e.mixinDatacomPage.count = o), e.mixinDatacomHasMore = r.length < e.pageSize;
                                var s = n ? r.length ? r[0] : void 0 : r;
                                e.mixinDatacomResData = s, i && i(s);
                            }).catch(function(t) {
                                e.mixinDatacomLoading = !1, e.mixinDatacomErrorMessage = t, r && r(t);
                            }));
                        },
                        mixinDatacomGet: function() {
                            var t, a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n = e.database(this.spaceInfo), i = a.action || this.action;
                            i && (n = n.action(i));
                            var r = a.collection || this.collection;
                            n = Array.isArray(r) ? (t = n).collection.apply(t, (0, h.default)(r)) : n.collection(r);
                            var o = a.where || this.where;
                            o && Object.keys(o).length && (n = n.where(o));
                            var s = a.field || this.field;
                            s && (n = n.field(s));
                            var l = a.foreignKey || this.foreignKey;
                            l && (n = n.foreignKey(l));
                            var c = a.groupby || this.groupby;
                            c && (n = n.groupBy(c));
                            var u = a.groupField || this.groupField;
                            u && (n = n.groupField(u)), !0 === (void 0 !== a.distinct ? a.distinct : this.distinct) && (n = n.distinct());
                            var d = a.orderby || this.orderby;
                            d && (n = n.orderBy(d));
                            var p = void 0 !== a.pageCurrent ? a.pageCurrent : this.mixinDatacomPage.current, f = void 0 !== a.pageSize ? a.pageSize : this.mixinDatacomPage.size, g = void 0 !== a.getcount ? a.getcount : this.getcount, x = void 0 !== a.gettree ? a.gettree : this.gettree, y = void 0 !== a.gettreepath ? a.gettreepath : this.gettreepath, v = {
                                getCount: g
                            }, m = {
                                limitLevel: void 0 !== a.limitlevel ? a.limitlevel : this.limitlevel,
                                startWith: void 0 !== a.startwith ? a.startwith : this.startwith
                            };
                            return x && (v.getTree = m), y && (v.getTreePath = m), n = n.skip(f * (p - 1)).limit(f).get(v);
                        }
                    }
                };
            }
            function Un(e) {
                return Y("_globalUniCloudSecureNetworkCache__{spaceId}".replace("{spaceId}", e.config.spaceId));
            }
            function Wn() {
                return qn.apply(this, arguments);
            }
            function qn() {
                return (qn = (0, d.default)(l.default.mark(function e() {
                    var t, a, i, r, o, s, c, u = arguments;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            if (t = u.length > 0 && void 0 !== u[0] ? u[0] : {}, a = t.openid, i = t.callLoginByWeixin, 
                            r = void 0 !== i && i, o = Un(this), "mp-weixin" === J) {
                                e.next = 4;
                                break;
                            }
                            throw new Error("[SecureNetwork] API `initSecureNetworkByWeixin` is not supported on platform `".concat(J, "`"));

                          case 4:
                            if (!a || !r) {
                                e.next = 6;
                                break;
                            }
                            throw new Error("[SecureNetwork] openid and callLoginByWeixin cannot be passed at the same time");

                          case 6:
                            if (!a) {
                                e.next = 8;
                                break;
                            }
                            return e.abrupt("return", (o.mpWeixinOpenid = a, {}));

                          case 8:
                            return e.next = 10, new Promise(function(e, t) {
                                n.login({
                                    success: function(t) {
                                        e(t.code);
                                    },
                                    fail: function(e) {
                                        t(new Error(e.errMsg));
                                    }
                                });
                            });

                          case 10:
                            return s = e.sent, c = this.importObject("uni-id-co", {
                                customUI: !0
                            }), e.next = 14, c.secureNetworkHandshakeByWeixin({
                                code: s,
                                callLoginByWeixin: r
                            });

                          case 14:
                            return o.mpWeixinCode = s, e.abrupt("return", {
                                code: s
                            });

                          case 16:
                          case "end":
                            return e.stop();
                        }
                    }, e, this);
                }))).apply(this, arguments);
            }
            function Kn(e) {
                return Gn.apply(this, arguments);
            }
            function Gn() {
                return (Gn = (0, d.default)(l.default.mark(function e(t) {
                    var a;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return a = Un(this), e.abrupt("return", (a.initPromise || (a.initPromise = Wn.call(this, t)), 
                            a.initPromise));

                          case 2:
                          case "end":
                            return e.stop();
                        }
                    }, e, this);
                }))).apply(this, arguments);
            }
            function Hn(e) {
                var t = {
                    getSystemInfo: n.getSystemInfo,
                    getPushClientId: n.getPushClientId
                };
                return function(a) {
                    return new Promise(function(n, i) {
                        t[e](k(k({}, a), {}, {
                            success: function(e) {
                                n(e);
                            },
                            fail: function(e) {
                                i(e);
                            }
                        }));
                    });
                };
            }
            var Jn = function(e) {
                (0, f.default)(a, e);
                var t = A(a);
                function a() {
                    var e;
                    return (0, v.default)(this, a), (e = t.call(this))._uniPushMessageCallback = e._receivePushMessage.bind((0, 
                    o.default)(e)), e._currentMessageId = -1, e._payloadQueue = [], e;
                }
                return (0, m.default)(a, [ {
                    key: "init",
                    value: function() {
                        var e = this;
                        return Promise.all([ Hn("getSystemInfo")(), Hn("getPushClientId")() ]).then(function() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], a = (0, 
                            c.default)(t, 2), n = a[0], i = (n = void 0 === n ? {} : n).appId, r = a[1], o = (r = void 0 === r ? {} : r).cid;
                            if (!i) throw new Error("Invalid appId, please check the manifest.json file");
                            if (!o) throw new Error("Invalid push client id");
                            e._appId = i, e._pushClientId = o, e._seqId = Date.now() + "-" + Math.floor(9e5 * Math.random() + 1e5), 
                            e.emit("open"), e._initMessageListener();
                        }, function(t) {
                            throw e.emit("error", t), e.close(), t;
                        });
                    }
                }, {
                    key: "open",
                    value: function() {
                        var e = (0, d.default)(l.default.mark(function e() {
                            return l.default.wrap(function(e) {
                                for (;;) switch (e.prev = e.next) {
                                  case 0:
                                    return e.abrupt("return", this.init());

                                  case 1:
                                  case "end":
                                    return e.stop();
                                }
                            }, e, this);
                        }));
                        return function() {
                            return e.apply(this, arguments);
                        };
                    }()
                }, {
                    key: "_isUniCloudSSE",
                    value: function(e) {
                        if ("receive" !== e.type) return !1;
                        var t = e && e.data && e.data.payload;
                        return !(!t || "UNI_CLOUD_SSE" !== t.channel || t.seqId !== this._seqId);
                    }
                }, {
                    key: "_receivePushMessage",
                    value: function(e) {
                        if (this._isUniCloudSSE(e)) {
                            var t = e && e.data && e.data.payload, a = t.action, n = t.messageId, i = t.message;
                            this._payloadQueue.push({
                                action: a,
                                messageId: n,
                                message: i
                            }), this._consumMessage();
                        }
                    }
                }, {
                    key: "_consumMessage",
                    value: function() {
                        for (var e = this; ;) {
                            var t = this._payloadQueue.find(function(t) {
                                return t.messageId === e._currentMessageId + 1;
                            });
                            if (!t) break;
                            this._currentMessageId++, this._parseMessagePayload(t);
                        }
                    }
                }, {
                    key: "_parseMessagePayload",
                    value: function(e) {
                        var t = e.action, a = e.messageId, n = e.message;
                        "end" === t ? this._end({
                            messageId: a,
                            message: n
                        }) : "message" === t && this._appendMessage({
                            messageId: a,
                            message: n
                        });
                    }
                }, {
                    key: "_appendMessage",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = (e.messageId, 
                        e.message);
                        this.emit("message", t);
                    }
                }, {
                    key: "_end",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = (e.messageId, 
                        e.message);
                        this.emit("end", t), this.close();
                    }
                }, {
                    key: "_initMessageListener",
                    value: function() {
                        n.onPushMessage(this._uniPushMessageCallback);
                    }
                }, {
                    key: "_destroy",
                    value: function() {
                        n.offPushMessage(this._uniPushMessageCallback);
                    }
                }, {
                    key: "toJSON",
                    value: function() {
                        return {
                            appId: this._appId,
                            pushClientId: this._pushClientId,
                            seqId: this._seqId
                        };
                    }
                }, {
                    key: "close",
                    value: function() {
                        this._destroy(), this.emit("close");
                    }
                } ]), a;
            }(function() {
                function e() {
                    (0, v.default)(this, e), this._callback = {};
                }
                return (0, m.default)(e, [ {
                    key: "addListener",
                    value: function(e, t) {
                        this._callback[e] || (this._callback[e] = []), this._callback[e].push(t);
                    }
                }, {
                    key: "on",
                    value: function(e, t) {
                        return this.addListener(e, t);
                    }
                }, {
                    key: "removeListener",
                    value: function(e, t) {
                        if (!t) throw new Error('The "listener" argument must be of type function. Received undefined');
                        var a = this._callback[e];
                        if (a) {
                            var n = function(e, t) {
                                for (var a = e.length - 1; a >= 0; a--) if (e[a] === t) return a;
                                return -1;
                            }(a, t);
                            a.splice(n, 1);
                        }
                    }
                }, {
                    key: "off",
                    value: function(e, t) {
                        return this.removeListener(e, t);
                    }
                }, {
                    key: "removeAllListener",
                    value: function(e) {
                        delete this._callback[e];
                    }
                }, {
                    key: "emit",
                    value: function(e) {
                        for (var t = this._callback[e], a = arguments.length, n = new Array(a > 1 ? a - 1 : 0), i = 1; i < a; i++) n[i - 1] = arguments[i];
                        if (t) for (var r = 0; r < t.length; r++) t[r].apply(t, n);
                    }
                } ]), e;
            }());
            function $n(e, t) {
                return Xn.apply(this, arguments);
            }
            function Xn() {
                return (Xn = (0, d.default)(l.default.mark(function e(t, a) {
                    var n, i, r;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return n = "http://".concat(t, ":").concat(a, "/system/ping"), e.prev = 1, e.next = 4, 
                            r = {
                                url: n,
                                timeout: 500
                            }, new Promise(function(e, t) {
                                Se.request(k(k({}, r), {}, {
                                    success: function(t) {
                                        e(t);
                                    },
                                    fail: function(e) {
                                        t(e);
                                    }
                                }));
                            });

                          case 4:
                            return i = e.sent, e.abrupt("return", !(!i.data || 0 !== i.data.code));

                          case 8:
                            return e.prev = 8, e.t0 = e.catch(1), e.abrupt("return", !1);

                          case 11:
                          case "end":
                            return e.stop();
                        }
                    }, e, null, [ [ 1, 8 ] ]);
                }))).apply(this, arguments);
            }
            function Vn() {
                return (Vn = (0, d.default)(l.default.mark(function e(t) {
                    var a, n, i, r, o, s, c, u, h, p, f;
                    return l.default.wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            e.next = 2;
                            break;

                          case 2:
                            if ("app" === J && (a = Ae(), n = a.osName, i = a.osVersion, "ios" === n && function(e) {
                                if (!e || "string" != typeof e) return 0;
                                var t = e.match(/^(\d+)./);
                                return t && t[1] ? parseInt(t[1]) : 0;
                            }(i) >= 14 && console.warn("iOS 14及以上版本连接uniCloud本地调试服务需要允许客户端查找并连接到本地网络上的设备（仅开发模式生效，发行模式会连接uniCloud云端服务）")), 
                            (r = t.__dev__).debugInfo) {
                                e.next = 6;
                                break;
                            }
                            return e.abrupt("return");

                          case 6:
                            return o = r.debugInfo, s = o.address, c = o.servePort, e.next = 11, function() {
                                var e = (0, d.default)(l.default.mark(function e(t, a) {
                                    var n, i, r;
                                    return l.default.wrap(function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                          case 0:
                                            i = 0;

                                          case 1:
                                            if (!(i < t.length)) {
                                                e.next = 11;
                                                break;
                                            }
                                            return r = t[i], e.next = 5, $n(r, a);

                                          case 5:
                                            if (!e.sent) {
                                                e.next = 8;
                                                break;
                                            }
                                            return n = r, e.abrupt("break", 11);

                                          case 8:
                                            i++, e.next = 1;
                                            break;

                                          case 11:
                                            return e.abrupt("return", {
                                                address: n,
                                                port: a
                                            });

                                          case 12:
                                          case "end":
                                            return e.stop();
                                        }
                                    }, e);
                                }));
                                return function(t, a) {
                                    return e.apply(this, arguments);
                                };
                            }()(s, c);

                          case 11:
                            if (u = e.sent, !(h = u.address)) {
                                e.next = 15;
                                break;
                            }
                            return e.abrupt("return", (r.localAddress = h, void (r.localPort = c)));

                          case 15:
                            if (p = console["app" === J ? "error" : "warn"], f = "", "remote" === r.debugInfo.initialLaunchType ? (r.debugInfo.forceRemote = !0, 
                            f = "当前客户端和HBuilderX不在同一局域网下（或其他网络原因无法连接HBuilderX），uniCloud本地调试服务不对当前客户端生效。\n- 如果不使用uniCloud本地调试服务，请直接忽略此信息。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。") : f = "无法连接uniCloud本地调试服务，请检查当前客户端是否与主机在同一局域网下。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。", 
                            f += "\n- 如果在HBuilderX开启的状态下切换过网络环境，请重启HBuilderX后再试\n- 检查系统防火墙是否拦截了HBuilderX自带的nodejs\n- 检查是否错误的使用拦截器修改uni.request方法的参数", 
                            "web" === J && (f += "\n- 部分浏览器开启节流模式之后访问本地地址受限，请检查是否启用了节流模式"), 0 === J.indexOf("mp-") && (f += "\n- 小程序中如何使用uniCloud，请参考：https://uniapp.dcloud.net.cn/uniCloud/publish.html#useinmp"), 
                            r.debugInfo.forceRemote) {
                                e.next = 19;
                                break;
                            }
                            throw new Error(f);

                          case 19:
                            p(f);

                          case 20:
                          case "end":
                            return e.stop();
                        }
                    }, e);
                }))).apply(this, arguments);
            }
            var Yn = {
                tcb: Et,
                tencent: Et,
                aliyun: Le,
                private: Nt,
                alipay: Ht
            }, Qn = new (function() {
                function e() {
                    (0, v.default)(this, e);
                }
                return (0, m.default)(e, [ {
                    key: "init",
                    value: function(e) {
                        var t = {}, a = Yn[e.provider];
                        if (!a) throw new Error("未提供正确的provider参数");
                        return function(e) {
                            var t = {};
                            e.__dev__ = t, t.debugLog = "web" === J && navigator.userAgent.indexOf("HBuilderX") > 0 || "app" === J;
                            var a = $;
                            a && !a.code && (t.debugInfo = a);
                            var n = new q({
                                createPromise: function() {
                                    return function(e) {
                                        return Vn.apply(this, arguments);
                                    }(e);
                                }
                            });
                            t.initLocalNetwork = function() {
                                return n.exec();
                            };
                        }(t = a.init(e)), function(e) {
                            e._initPromiseHub || (e._initPromiseHub = new q({
                                createPromise: function() {
                                    var t = Promise.resolve();
                                    t = new Promise(function(e) {
                                        setTimeout(function() {
                                            e();
                                        }, 1);
                                    });
                                    var a = e.auth();
                                    return t.then(function() {
                                        return a.getLoginState();
                                    }).then(function(e) {
                                        return e ? Promise.resolve() : a.signInAnonymously();
                                    });
                                }
                            }));
                        }(t), Xa(t), function(e) {
                            var t = e.uploadFile;
                            e.uploadFile = function(e) {
                                return t.call(this, e);
                            };
                        }(t), function(e) {
                            e.database = function(t) {
                                if (t && Object.keys(t).length > 0) return e.init(t).database();
                                if (this._database) return this._database;
                                var a = sn(ln, {
                                    uniClient: e
                                });
                                return this._database = a, a;
                            }, e.databaseForJQL = function(t) {
                                if (t && Object.keys(t).length > 0) return e.init(t).databaseForJQL();
                                if (this._databaseForJQL) return this._databaseForJQL;
                                var a = sn(ln, {
                                    uniClient: e,
                                    isJQL: !0
                                });
                                return this._databaseForJQL = a, a;
                            };
                        }(t), function(e) {
                            e.getCurrentUserInfo = zn, e.chooseAndUploadFile = Nn.initChooseAndUploadFile(e), 
                            Object.assign(e, {
                                get mixinDatacom() {
                                    return jn(e);
                                }
                            }), e.SSEChannel = Jn, e.initSecureNetworkByWeixin = function(e) {
                                return function() {
                                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = t.openid, n = t.callLoginByWeixin, i = void 0 !== n && n;
                                    return Kn.call(e, {
                                        openid: a,
                                        callLoginByWeixin: i
                                    });
                                };
                            }(e), e.importObject = function(e) {
                                return function(t) {
                                    var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, i = a = function(e) {
                                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                        return e.customUI = t.customUI || e.customUI, e.parseSystemError = t.parseSystemError || e.parseSystemError, 
                                        Object.assign(e.loadingOptions, t.loadingOptions), Object.assign(e.errorOptions, t.errorOptions), 
                                        "object" == (0, u.default)(t.secretMethods) && (e.secretMethods = t.secretMethods), 
                                        e;
                                    }({
                                        customUI: !1,
                                        loadingOptions: {
                                            title: "加载中...",
                                            mask: !0
                                        },
                                        errorOptions: {
                                            type: "modal",
                                            retry: !1
                                        }
                                    }, a), r = i.customUI, o = i.loadingOptions, s = i.errorOptions, c = i.parseSystemError, h = !r;
                                    return new Proxy({}, {
                                        get: function(i, r) {
                                            return function() {
                                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = e.fn, a = e.interceptorName, n = e.getCallbackArgs;
                                                return (0, d.default)(l.default.mark(function e() {
                                                    var i, r, o, s, c, u, h = arguments;
                                                    return l.default.wrap(function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                          case 0:
                                                            for (i = h.length, r = new Array(i), o = 0; o < i; o++) r[o] = h[o];
                                                            return s = n ? n({
                                                                params: r
                                                            }) : {}, e.prev = 2, e.next = 5, ae(ne(a, "invoke"), k({}, s));

                                                          case 5:
                                                            return e.next = 7, t.apply(void 0, r);

                                                          case 7:
                                                            return c = e.sent, e.next = 10, ae(ne(a, "success"), k(k({}, s), {}, {
                                                                result: c
                                                            }));

                                                          case 10:
                                                            return e.abrupt("return", c);

                                                          case 13:
                                                            return e.prev = 13, e.t0 = e.catch(2), u = e.t0, e.next = 18, ae(ne(a, "fail"), k(k({}, s), {}, {
                                                                error: u
                                                            }));

                                                          case 18:
                                                            throw u;

                                                          case 19:
                                                            return e.prev = 19, e.next = 22, ae(ne(a, "complete"), k(k({}, s), {}, u ? {
                                                                error: u
                                                            } : {
                                                                result: c
                                                            }));

                                                          case 22:
                                                            return e.finish(19);

                                                          case 23:
                                                          case "end":
                                                            return e.stop();
                                                        }
                                                    }, e, null, [ [ 2, 13, 19, 23 ] ]);
                                                }));
                                            }({
                                                fn: function() {
                                                    var i = (0, d.default)(l.default.mark(function i() {
                                                        var f, g, x, y, v, m, b, T, w, S, P, A, _, C, D, B = arguments;
                                                        return l.default.wrap(function(i) {
                                                            for (;;) switch (i.prev = i.next) {
                                                              case 0:
                                                                for (h && n.showLoading({
                                                                    title: o.title,
                                                                    mask: o.mask
                                                                }), g = B.length, x = new Array(g), y = 0; y < g; y++) x[y] = B[y];
                                                                return v = {
                                                                    name: t,
                                                                    type: L,
                                                                    data: {
                                                                        method: r,
                                                                        params: x
                                                                    }
                                                                }, "object" == (0, u.default)(a.secretMethods) && function(e, t) {
                                                                    var a = t.data.method, n = e.secretMethods || {}, i = n[a] || n["*"];
                                                                    i && (t.secretType = i);
                                                                }(a, v), m = !1, i.prev = 5, i.next = 8, e.callFunction(v);

                                                              case 8:
                                                                f = i.sent, i.next = 14;
                                                                break;

                                                              case 11:
                                                                i.prev = 11, i.t0 = i.catch(5), m = !0, f = {
                                                                    result: new we(i.t0)
                                                                };

                                                              case 14:
                                                                if (b = f.result || {}, T = b.errSubject, w = b.errCode, S = b.errMsg, P = b.newToken, 
                                                                h && n.hideLoading(), P && P.token && P.tokenExpired && (ke(P), ge(le, k({}, P))), 
                                                                !w) {
                                                                    i.next = 39;
                                                                    break;
                                                                }
                                                                if (A = S, !m || !c) {
                                                                    i.next = 24;
                                                                    break;
                                                                }
                                                                return i.next = 20, c({
                                                                    objectName: t,
                                                                    methodName: r,
                                                                    params: x,
                                                                    errSubject: T,
                                                                    errCode: w,
                                                                    errMsg: S
                                                                });

                                                              case 20:
                                                                if (i.t1 = i.sent.errMsg, i.t1) {
                                                                    i.next = 23;
                                                                    break;
                                                                }
                                                                i.t1 = S;

                                                              case 23:
                                                                A = i.t1;

                                                              case 24:
                                                                if (!h) {
                                                                    i.next = 37;
                                                                    break;
                                                                }
                                                                if ("toast" !== s.type) {
                                                                    i.next = 29;
                                                                    break;
                                                                }
                                                                n.showToast({
                                                                    title: A,
                                                                    icon: "none"
                                                                }), i.next = 37;
                                                                break;

                                                              case 29:
                                                                if ("modal" === s.type) {
                                                                    i.next = 31;
                                                                    break;
                                                                }
                                                                throw new Error("Invalid errorOptions.type: ".concat(s.type));

                                                              case 31:
                                                                return i.next = 33, (0, d.default)(l.default.mark(function e() {
                                                                    var t, a, i, r, o, s, c = arguments;
                                                                    return l.default.wrap(function(e) {
                                                                        for (;;) switch (e.prev = e.next) {
                                                                          case 0:
                                                                            return t = c.length > 0 && void 0 !== c[0] ? c[0] : {}, a = t.title, i = t.content, 
                                                                            r = t.showCancel, o = t.cancelText, s = t.confirmText, e.abrupt("return", new Promise(function(e, t) {
                                                                                n.showModal({
                                                                                    title: a,
                                                                                    content: i,
                                                                                    showCancel: r,
                                                                                    cancelText: o,
                                                                                    confirmText: s,
                                                                                    success: function(t) {
                                                                                        e(t);
                                                                                    },
                                                                                    fail: function() {
                                                                                        e({
                                                                                            confirm: !1,
                                                                                            cancel: !0
                                                                                        });
                                                                                    }
                                                                                });
                                                                            }));

                                                                          case 2:
                                                                          case "end":
                                                                            return e.stop();
                                                                        }
                                                                    }, e);
                                                                }))({
                                                                    title: "提示",
                                                                    content: A,
                                                                    showCancel: s.retry,
                                                                    cancelText: "取消",
                                                                    confirmText: s.retry ? "重试" : "确定"
                                                                });

                                                              case 33:
                                                                if (_ = i.sent, C = _.confirm, !s.retry || !C) {
                                                                    i.next = 37;
                                                                    break;
                                                                }
                                                                return i.abrupt("return", p.apply(void 0, x));

                                                              case 37:
                                                                throw (D = new we({
                                                                    subject: T,
                                                                    code: w,
                                                                    message: S,
                                                                    requestId: f.requestId
                                                                })).detail = f.result, ge(oe, {
                                                                    type: he,
                                                                    content: D
                                                                }), D;

                                                              case 39:
                                                                return i.abrupt("return", (ge(oe, {
                                                                    type: he,
                                                                    content: f.result
                                                                }), f.result));

                                                              case 40:
                                                              case "end":
                                                                return i.stop();
                                                            }
                                                        }, i, null, [ [ 5, 11 ] ]);
                                                    }));
                                                    function p() {
                                                        return i.apply(this, arguments);
                                                    }
                                                    return p;
                                                }(),
                                                interceptorName: "callObject",
                                                getCallbackArgs: function() {
                                                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = e.params;
                                                    return {
                                                        objectName: t,
                                                        methodName: r,
                                                        params: a
                                                    };
                                                }
                                            });
                                        }
                                    });
                                };
                            }(e);
                        }(t), [ "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "chooseAndUploadFile" ].forEach(function(e) {
                            if (t[e]) {
                                var a = t[e];
                                t[e] = function() {
                                    return a.apply(t, Array.from(arguments));
                                }, t[e] = function(e, t) {
                                    return function(a) {
                                        var n = this, i = !1;
                                        if ("callFunction" === t) {
                                            var r = a && a.type || R;
                                            i = r !== R;
                                        }
                                        var o = "callFunction" === t && !i, s = this._initPromiseHub.exec(), l = me(a = a || {}), c = l.success, u = l.fail, h = l.complete, d = s.then(function() {
                                            return i ? Promise.resolve() : ae(ne(t, "invoke"), a);
                                        }).then(function() {
                                            return e.call(n, a);
                                        }).then(function(e) {
                                            return i ? Promise.resolve(e) : ae(ne(t, "success"), e).then(function() {
                                                return ae(ne(t, "complete"), e);
                                            }).then(function() {
                                                return o && ge(oe, {
                                                    type: ue,
                                                    content: e
                                                }), Promise.resolve(e);
                                            });
                                        }, function(e) {
                                            return i ? Promise.reject(e) : ae(ne(t, "fail"), e).then(function() {
                                                return ae(ne(t, "complete"), e);
                                            }).then(function() {
                                                return ge(oe, {
                                                    type: ue,
                                                    content: e
                                                }), Promise.reject(e);
                                            });
                                        });
                                        if (!(c || u || h)) return d;
                                        d.then(function(e) {
                                            c && c(e), h && h(e), o && ge(oe, {
                                                type: ue,
                                                content: e
                                            });
                                        }, function(e) {
                                            u && u(e), h && h(e), o && ge(oe, {
                                                type: ue,
                                                content: e
                                            });
                                        });
                                    };
                                }(t[e], e).bind(t);
                            }
                        }), t.init = this.init, t;
                    }
                } ]), e;
            }())();
            !function() {
                var e = X, t = {};
                if (e && 1 === e.length) t = e[0], (Qn = Qn.init(t))._isDefault = !0; else {
                    var a;
                    a = e && e.length > 0 ? "应用有多个服务空间，请通过uniCloud.init方法指定要使用的服务空间" : "应用未关联服务空间，请在uniCloud目录右键关联服务空间", 
                    [ "auth", "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "database", "getCurrentUSerInfo", "importObject" ].forEach(function(e) {
                        Qn[e] = function() {
                            return console.error(a), Promise.reject(new we({
                                code: "SYS_ERR",
                                message: a
                            }));
                        };
                    });
                }
                Object.assign(Qn, {
                    get mixinDatacom() {
                        return jn(Qn);
                    }
                }), Fn(Qn), Qn.addInterceptor = ee, Qn.removeInterceptor = te, Qn.interceptObject = ie, 
                "web" === J && (window.uniCloud = Qn);
            }();
            var Zn = Qn;
            t.default = Zn;
        }).call(this, a(3), a(2).default, a(1).default);
    },
    3871: function(e, t) {
        e.exports = function(e) {
            if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return e;
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3872: function(e, t, a) {
        var n = a(16);
        e.exports = function(e, t) {
            if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
            e.prototype = Object.create(t && t.prototype, {
                constructor: {
                    value: e,
                    writable: !0,
                    configurable: !0
                }
            }), Object.defineProperty(e, "prototype", {
                writable: !1
            }), t && n(e, t);
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3873: function(e, t, a) {
        var n = a(13).default, i = a(3871);
        e.exports = function(e, t) {
            if (t && ("object" === n(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
            return i(e);
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3874: function(e, t) {
        function a(t) {
            return e.exports = a = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                return e.__proto__ || Object.getPrototypeOf(e);
            }, e.exports.__esModule = !0, e.exports.default = e.exports, a(t);
        }
        e.exports = a, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3875: function(e, t, a) {
        var n = a(3874), i = a(16), r = a(3876), o = a(15);
        function s(t) {
            var a = "function" == typeof Map ? new Map() : void 0;
            return e.exports = s = function(e) {
                if (null === e || !r(e)) return e;
                if ("function" != typeof e) throw new TypeError("Super expression must either be null or a function");
                if (void 0 !== a) {
                    if (a.has(e)) return a.get(e);
                    a.set(e, t);
                }
                function t() {
                    return o(e, arguments, n(this).constructor);
                }
                return t.prototype = Object.create(e.prototype, {
                    constructor: {
                        value: t,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), i(t, e);
            }, e.exports.__esModule = !0, e.exports.default = e.exports, s(t);
        }
        e.exports = s, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3876: function(e, t) {
        e.exports = function(e) {
            return -1 !== Function.toString.call(e).indexOf("[native code]");
        }, e.exports.__esModule = !0, e.exports.default = e.exports;
    },
    3877: function(e, t, a) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        t.default = {
            easycom: {
                "^u-(.*)": "@/uview-ui/components/u-$1/u-$1.vue"
            },
            pages: [ {
                path: "pages/index/index",
                style: {
                    navigationBarTitleText: "就业首页",
                    navigationStyle: "custom"
                }
            }, {
                path: "uview-ui/components/u-avatar-cropper/u-avatar-cropper",
                style: {
                    navigationBarTitleText: "头像裁剪"
                }
            }, {
                path: "pages/404/404",
                style: {
                    navigationBarTitleText: "",
                    enablePullDownRefresh: !1
                }
            } ],
            subPackages: [ {
                root: "pagesJs/student",
                pages: [ {
                    name: "学生首页",
                    path: "home/index",
                    style: {
                        navigationBarTitleText: "学生首页",
                        navigationStyle: "custom"
                    }
                }, {
                    name: "云课堂",
                    path: "cloud/index",
                    style: {
                        navigationBarTitleText: "云课堂",
                        navigationStyle: "custom"
                    }
                }, {
                    name: "发现",
                    path: "find/index",
                    style: {
                        navigationBarTitleText: "发现",
                        navigationStyle: "custom"
                    }
                }, {
                    name: "个人信息",
                    path: "my/index",
                    style: {
                        navigationBarTitleText: "我的",
                        navigationStyle: "custom"
                    }
                }, {
                    name: "考勤打卡",
                    path: "home/attendanceClock",
                    style: {
                        navigationBarTitleText: "考勤打卡",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "打卡异常上报",
                    path: "home/abnormalAdd",
                    style: {
                        navigationBarTitleText: "打卡异常上报",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的课表",
                    path: "home/mySchedule",
                    style: {
                        navigationBarTitleText: "我的课表",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的班级",
                    path: "home/myClass",
                    style: {
                        navigationBarTitleText: "我的班级",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "班级详情",
                    path: "home/myClassDetail",
                    style: {
                        navigationBarTitleText: "班级详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "培训券",
                    path: "home/trainingVoucher",
                    style: {
                        navigationBarTitleText: "培训券",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训",
                    path: "home/trainCenter",
                    style: {
                        navigationBarTitleText: "找培训",
                        navigationBarTextStyle: "white",
                        backgroundColor: "#054AE3"
                    }
                }, {
                    name: "班级详情",
                    path: "home/myClassDetailTwo",
                    style: {
                        navigationBarTitleText: "班级详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "班级报名",
                    path: "home/myClassReg",
                    style: {
                        navigationBarTitleText: "班级报名",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找机构",
                    path: "home/trainInstitution",
                    style: {
                        navigationBarTitleText: "找机构",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "机构详情",
                    path: "home/trainInstitutionDetail",
                    style: {
                        navigationBarTitleText: "机构详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "教学资源",
                    path: "cloud/teacherRes",
                    style: {
                        navigationBarTitleText: "教学资源",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "教学资源详情",
                    path: "cloud/teacherResDetails",
                    style: {
                        navigationBarTitleText: "教学资源详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的课程",
                    path: "cloud/myCollection",
                    style: {
                        navigationBarTitleText: "我的课程",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的课程",
                    path: "my/myCourses",
                    style: {
                        navigationBarTitleText: "我的课程",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "课程详情",
                    path: "cloud/myCollectionDetail",
                    style: {
                        navigationBarTitleText: "课程详情",
                        navigationBarTextStyle: "black",
                        navigationBarBackgroundColor: "#ffffff",
                        backgroundColor: "#ffffff"
                    }
                }, {
                    name: "培训券活动",
                    path: "find/voucherActivity",
                    style: {
                        navigationBarTitleText: "培训券活动",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "讲师列表",
                    path: "find/lecturerList",
                    style: {
                        navigationBarTitleText: "讲师列表",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "讲师详情",
                    path: "find/lecturerListDetail",
                    style: {
                        navigationBarTitleText: "讲师详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "学习社区",
                    path: "find/learnList",
                    style: {
                        navigationBarTitleText: "学习社区",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "主题详情",
                    path: "find/learnListDetail",
                    style: {
                        navigationBarTitleText: "主题详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "个人资料",
                    path: "my/personalData",
                    style: {
                        navigationBarTitleText: "个人资料",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "消息通知",
                    path: "my/message",
                    style: {
                        navigationBarTitleText: "消息通知",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "消息详情",
                    path: "my/messageDetails",
                    style: {
                        navigationBarTitleText: "消息详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的补贴",
                    path: "my/mySubsidy",
                    style: {
                        navigationBarTitleText: "我的补贴",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "补贴申请详情",
                    path: "my/mySubsidyDetail",
                    style: {
                        navigationBarTitleText: "补贴申请详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的证书",
                    path: "my/myCertificate",
                    style: {
                        navigationBarTitleText: "我的证书",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的订单",
                    path: "my/myOrder",
                    style: {
                        navigationBarTitleText: "我的订单",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的收藏",
                    path: "my/myCollection",
                    style: {
                        navigationBarTitleText: "我的收藏",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "教师详情",
                    path: "home/teacherDetails",
                    style: {
                        navigationBarTitleText: "教师详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的待办",
                    path: "home/myToDoList",
                    style: {
                        navigationBarTitleText: "我的待办",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "创业指导评价",
                    path: "home/myToDoListDetails",
                    style: {
                        navigationBarTitleText: "创业指导评价",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "培训意愿登记",
                    path: "home/policyDecode",
                    style: {
                        navigationBarTitleText: "培训意愿登记",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训",
                    path: "find/searchTraning",
                    style: {
                        navigationBarTitleText: "找培训",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训",
                    path: "find/searchTraningList",
                    style: {
                        navigationBarTitleText: "找培训",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训",
                    path: "find/searchTraningClass",
                    style: {
                        navigationBarTitleText: "找培训",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "机构详情",
                    path: "find/searchTraningDetails",
                    style: {
                        navigationBarTitleText: "机构详情",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训机构",
                    path: "find/searchOrg",
                    style: {
                        navigationBarTitleText: "找培训机构",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训机构",
                    path: "find/searchOrgList",
                    style: {
                        navigationBarTitleText: "找培训机构",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "找培训机构",
                    path: "find/searchOrgListTwo",
                    style: {
                        navigationBarTitleText: "找培训机构",
                        navigationBarTextStyle: "white"
                    }
                } ]
            }, {
                root: "pagesJs/teacher",
                pages: [ {
                    name: "首页",
                    path: "home/home",
                    style: {
                        navigationBarTitleText: "教师首页",
                        navigationStyle: "custom"
                    }
                }, {
                    name: "抽查指令",
                    path: "home/instructions",
                    style: {
                        navigationBarTitleText: "抽查指令",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "指令详情",
                    path: "home/instructionsDetails",
                    style: {
                        navigationBarTitleText: "指令详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "切换用户",
                    path: "home/index",
                    style: {
                        navigationBarTitleText: "切换用户",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "个人资料",
                    path: "home/personalData",
                    style: {
                        navigationBarTitleText: "个人资料",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    name: "我的班级",
                    path: "class/list",
                    style: {
                        navigationBarTitleText: "我的班级",
                        navigationBarTextStyle: "white",
                        onReachBottomDistance: 50
                    }
                }, {
                    name: "班级详情",
                    path: "class/details",
                    style: {
                        navigationBarTitleText: "班级详情",
                        navigationBarTextStyle: "black",
                        navigationBarBackgroundColor: "#ffffff"
                    }
                }, {
                    name: "课程详情",
                    path: "class/onlineCourse",
                    style: {
                        navigationBarTitleText: "课程详情",
                        navigationBarTextStyle: "black",
                        navigationBarBackgroundColor: "#ffffff"
                    }
                }, {
                    name: "课程详情",
                    path: "class/offlineCourse",
                    style: {
                        navigationBarTitleText: "课程详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "教师考勤详情",
                    path: "class/teacherAttendance",
                    style: {
                        navigationBarTitleText: "教师考勤详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "教师详情",
                    path: "class/teacherDetails",
                    style: {
                        navigationBarTitleText: "教师详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "学员详情",
                    path: "class/studentDetails",
                    style: {
                        navigationBarTitleText: "学员详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "问卷填写详情",
                    path: "class/evaluateDetails",
                    style: {
                        navigationBarTitleText: "问卷填写详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "考勤打卡",
                    path: "attendance/index",
                    style: {
                        navigationBarTitleText: "考勤打卡",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "学员打卡",
                    path: "attendance/student",
                    style: {
                        navigationBarTitleText: "学员打卡",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "消息通知",
                    path: "notice/index",
                    style: {
                        navigationBarTitleText: "消息通知",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "我的课表",
                    path: "classSchedule/index",
                    style: {
                        navigationBarTitleText: "我的课表",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "学员请假",
                    path: "student/leaveList",
                    style: {
                        navigationBarTitleText: "学员请假",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "学员请假详情",
                    path: "student/leaveDetails",
                    style: {
                        navigationBarTitleText: "学员请假详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "新增请假",
                    path: "student/leaveAdd",
                    style: {
                        navigationBarTitleText: "新增请假",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "意向学员",
                    path: "student/intentionList",
                    style: {
                        navigationBarTitleText: "意向学员",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "意向学员详情",
                    path: "student/intentionDetails",
                    style: {
                        navigationBarTitleText: "意向学员详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "意向学员录入",
                    path: "student/intentionAdd",
                    style: {
                        navigationBarTitleText: "意向学员录入",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "学员考勤详情",
                    path: "attendance/studentDetails",
                    style: {
                        navigationBarTitleText: "学员考勤详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "课程考勤详情",
                    path: "attendance/courseDetails",
                    style: {
                        navigationBarTitleText: "课程考勤详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "消息详情",
                    path: "notice/newOneDetails",
                    style: {
                        navigationBarTitleText: "消息详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "消息详情",
                    path: "notice/newTwoDetails",
                    style: {
                        navigationBarTitleText: "消息详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                }, {
                    name: "异常考勤上报详情",
                    path: "attendance/attendanceDetails",
                    style: {
                        navigationBarTitleText: "异常考勤上报详情",
                        navigationBarTextStyle: "white",
                        navigationBarBackgroundColor: "#054AE3"
                    }
                } ]
            }, {
                root: "pagesJs/trtc/pages",
                pages: [ {
                    path: "live-pusher/live-pusher",
                    style: {
                        navigationBarTitleText: "直播",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "live-player/live-player",
                    style: {
                        navigationBarTitleText: "直播",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "live-replay",
                    style: {
                        navigationBarTitleText: "直播回放",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/businessPages",
                pages: [ {
                    path: "handSign/handSign",
                    style: {
                        navigationBarTitleText: "采集签名",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unEmploymentRegistration/unEmploymentRegistration",
                    style: {
                        navigationBarTitleText: "失业登记",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobEntrepreneurshipSubsidies/jobEntrepreneurshipSubsidies",
                    style: {
                        navigationBarTitleText: "一次性求职补贴申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobEntrepreneurshipSubsidiesSupplemented/jobEntrepreneurshipSubsidiesSupplemented",
                    style: {
                        navigationBarTitleText: "一次性求职补贴申领(增补材料)",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empDiffFlxempeSiSubsAppy/empDiffFlxempeSiSubsAppy",
                    style: {
                        navigationBarTitleText: "就业困难人员灵活就业社保补贴申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "employmentRegistration/employmentRegistration",
                    style: {
                        navigationBarTitleText: "就业登记",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "collGredFlxmpeSiSubsAppy/collGredFlxmpeSiSubsAppy",
                    style: {
                        navigationBarTitleText: "高校毕业生灵活就业社会保险补贴申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "highSchoolGraduatesOneSubsidyApply/highSchoolGraduatesOneSubsidyApply",
                    style: {
                        navigationBarTitleText: "一次性创业补贴申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "veteranOneSubsidyApply/veteranOneSubsidyApply",
                    style: {
                        navigationBarTitleText: "退役军人一次性创业补贴申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empDiffCrtf/empDiffCrtf",
                    style: {
                        navigationBarTitleText: "就业困难人员认定",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "giveServiceTo/giveServiceTo",
                    style: {
                        navigationBarTitleText: "服务评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "thingServiceTo/thingServiceTo",
                    style: {
                        navigationBarTitleText: "业务评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "businessProgress/businessProgress",
                    style: {
                        navigationBarTitleText: "业务进度",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "businessQuery/businessQuery",
                    style: {
                        navigationBarTitleText: "我的办件",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "policyDeclaration/policyDeclaration",
                    style: {
                        navigationBarTitleText: "办业务",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empEntrepreCertificateManage/empEntrepreCertificateManage",
                    style: {
                        navigationBarTitleText: "就业创业证管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empEntrepreCertificateManage/empEntrepreCertificateManageCheck",
                    style: {
                        navigationBarTitleText: "就业创业证验证",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "collGradGrassrootsEmp/collGradGrassrootsEmp",
                    style: {
                        navigationBarTitleText: "一次性基层就业奖补申领",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "dspoTrnpSubsAppy/dspoTrnpSubsAppy",
                    style: {
                        navigationBarTitleText: "一次性交通补助",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workGuide/workGuide",
                    style: {
                        navigationBarTitleText: "办事指南",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "checkFace/checkFace",
                    style: {
                        navigationBarTitleText: "刷脸认证",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "checkFace/checkFace2",
                    style: {
                        navigationBarTitleText: "刷脸认证",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "checkFace/checkFace3",
                    style: {
                        navigationBarTitleText: "刷脸认证",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "keygroupIndividualRequest/keygroupIndividualRequest",
                    style: {
                        navigationBarTitleText: "重点群体个体经营享受税收政策申请",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unBind/unBind",
                    style: {
                        navigationBarTitleText: "解绑",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "stPage/stPage",
                    style: {
                        navigationBarTitleText: "个人业务材料补传",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/live",
                pages: [ {
                    path: "liveRoomMain",
                    style: {
                        navigationBarTitleText: "直播列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "seeLive",
                    style: {
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/trtc/pages",
                pages: [ {
                    path: "live-pusher/live-pusher",
                    style: {
                        navigationBarTitleText: "直播列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "live-player/live-player",
                    style: {
                        navigationBarTitleText: "直播列表",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/setting",
                pages: [ {
                    path: "setting",
                    style: {
                        navigationBarTitleText: "设置",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/uim",
                pages: [ {
                    path: "chatOnlineIM/index",
                    style: {
                        navigationBarTitleText: "聊天",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "chatOnline/index",
                    style: {
                        navigationBarTitleText: "聊天",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "chatList/index",
                    style: {
                        navigationBarTitleText: "聊天列表",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/find",
                pages: [ {
                    path: "doNow/doNow",
                    style: {
                        navigationBarTitleText: "码上办",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "doNowDetails/doNowDetails",
                    style: {
                        navigationBarTitleText: "详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "messageList/messageList",
                    style: {
                        navigationBarTitleText: "消息列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "messageDetail/messageDetail",
                    style: {
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "other/outterPage",
                    style: {
                        navigationBarTitleText: "",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobRecruit/jobRecruit",
                    style: {
                        navigationBarTitleText: "找工作",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobDetail/jobDetail",
                    style: {
                        navigationBarTitleText: "职位详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "companyDetail/companyDetail",
                    style: {
                        navigationBarTitleText: "公司详情",
                        enablePullDownRefresh: !1,
                        backgroundColor: "#32537A",
                        navigationBarBackgroundColor: "#32537A"
                    }
                }, {
                    path: "jobFair/jobFair",
                    style: {
                        navigationBarTitleText: "招聘会",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobFairDetail/jobFairDetail",
                    style: {
                        navigationBarTitleText: "招聘会详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shake/shake",
                    style: {
                        navigationBarTitleText: "摇一摇找工作",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shakeList/shakeList",
                    style: {
                        navigationBarTitleText: "摇一摇找工作",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "map/map",
                    style: {
                        navigationBarTitleText: "就业地图",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "find/find",
                    style: {
                        navigationBarTitleText: "发现",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "find/findUnit",
                    style: {
                        navigationBarTitleText: "发现",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "policyLaw/policyLaw",
                    style: {
                        navigationBarTitleText: "政策资讯",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "policyDetail/policyDetail",
                    style: {
                        navigationBarTitleText: "政策详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "videoPlay/videoPlay",
                    style: {
                        navigationBarTitleText: "视频播放",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "agreePrivacy/agreePrivacy",
                    style: {
                        navigationBarTitleText: "个人信息保护政策",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobFairSignIn/jobFairSignIn",
                    style: {
                        navigationBarTitleText: "招聘会签到页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobFairSignIn/jobFairSignIn2",
                    style: {
                        navigationBarTitleText: "企业招聘会签到页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobMap/jobMap",
                    style: {
                        navigationBarTitleText: "就业地图",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobMap/newJobMap",
                    style: {
                        navigationBarTitleText: "附近网点",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "collegeGraduates/collegeGraduates",
                    style: {
                        navigationBarTitleText: "高校毕业生就业服务专区",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "highLevelTalents/highLevelTalents",
                    style: {
                        navigationBarTitleText: "高层次人才就业服务专区",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobGuidChoose",
                    style: {
                        navigationBarTitleText: "职业指导-选择人员身份",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobAskQuestion",
                    style: {
                        navigationBarTitleText: "职业指导师详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobGuidTutor",
                    style: {
                        navigationBarTitleText: "职业咨询面板",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobGuidApply",
                    style: {
                        navigationBarTitleText: "职业指导师申报",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobGuidQuestion",
                    style: {
                        navigationBarTitleText: "职业导师面板",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobGuid/jobGuid",
                    style: {
                        navigationBarTitleText: "",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "questionnaire/questionnaire",
                    style: {
                        navigationBarTitleText: "问卷调查",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empInternship/empInternship",
                    style: {
                        navigationBarTitleText: "就业见习",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empInternship/jobDetail",
                    style: {
                        navigationBarTitleText: "就业见习岗位详情",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/personPages",
                pages: [ {
                    path: "logins/loginAccount/loginAccount",
                    style: {
                        navigationBarTitleText: "账号登录"
                    }
                }, {
                    path: "logins/loginAccount/caWeb",
                    style: {
                        navigationBarTitleText: "手机端ca申请"
                    }
                }, {
                    path: "logins/login/login",
                    style: {
                        navigationBarTitleText: "登录-首页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "logins/findBackPwd/findBackPwd",
                    style: {
                        navigationBarTitleText: "找回密码",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "logins/modifyPwd/modifyPwd",
                    style: {
                        navigationBarTitleText: "修改密码",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "register/comRegister/comRegister",
                    style: {
                        navigationBarTitleText: "单位资质认证"
                    }
                }, {
                    path: "register/perRegister/perRegister",
                    style: {
                        navigationBarTitleText: "个人用户注册"
                    }
                }, {
                    path: "register/faceAuthentication/faceAuthentication",
                    style: {
                        navigationBarTitleText: "认证页面",
                        navigationStyle: "custom"
                    }
                }, {
                    path: "register/faceWeb/faceWeb",
                    style: {
                        navigationBarTitleText: "容器页面"
                    }
                }, {
                    path: "myResume/myResume",
                    style: {
                        navigationBarTitleText: "我的简历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/myResumeList",
                    style: {
                        navigationBarTitleText: "简历列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/modifyResume",
                    style: {
                        navigationBarTitleText: "修改简历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/trainExperience",
                    style: {
                        navigationBarTitleText: "培训经历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/eduExperience",
                    style: {
                        navigationBarTitleText: "教育经历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/selfEvaluation",
                    style: {
                        navigationBarTitleText: "自我评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/postExpect",
                    style: {
                        navigationBarTitleText: "求职意向",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/workExperience",
                    style: {
                        navigationBarTitleText: "工作经历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myResume/languageSkill",
                    style: {
                        navigationBarTitleText: "语言能力",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personCenter/personCenter",
                    style: {
                        navigationBarTitleText: "个人中心",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personCenter/wdqz",
                    style: {
                        navigationBarTitleText: "我的求职",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "trainRecommend/trainRecommend",
                    style: {
                        navigationBarTitleText: "培训推荐",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personInfo/personInfo",
                    style: {
                        navigationBarTitleText: "个人信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myCollection/myCollection",
                    style: {
                        navigationBarTitleText: "我的收藏",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "graduate/graduate",
                    style: {
                        navigationBarTitleText: "校园招聘"
                    }
                }, {
                    path: "oddJob/oddJob",
                    style: {
                        navigationBarTitleText: "零工市场",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myJuide/myJuide",
                    style: {
                        navigationBarTitleText: "我的指导",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "deliveryRecord/deliveryRecord",
                    style: {
                        navigationBarTitleText: "投递记录",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myInvite/myInvite",
                    style: {
                        navigationBarTitleText: "我的面试邀请",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myInvite/inviteResult",
                    style: {
                        navigationBarTitleText: "我的面试结果",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "deliveryRecord/assess",
                    style: {
                        navigationBarTitleText: "面试评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "humanResources/humanResources",
                    style: {
                        navigationBarTitleText: "人力资源超市",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "humanResourcesDetail/humanResourcesDetail",
                    style: {
                        navigationBarTitleText: "人力资源超市",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "humanResourcesJobDetail/humanResourcesJobDetail",
                    style: {
                        navigationBarTitleText: "人力资源超市-职位详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myJourney/myJourney",
                    style: {
                        navigationBarTitleText: "我的历程",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myJourney/journeyResult",
                    style: {
                        navigationBarTitleText: "我的历程-详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personInvite/personInvite",
                    style: {
                        navigationBarTitleText: "视频面试",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shieldCompany/shieldCompany",
                    style: {
                        navigationBarTitleText: "屏蔽单位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/caManage",
                    style: {
                        navigationBarTitleText: "证书管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/caDown",
                    style: {
                        navigationBarTitleText: "证书下载",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/confirm",
                    style: {
                        navigationBarTitleText: "验证PIN",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/downcert",
                    style: {
                        navigationBarTitleText: "证书下载",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/showcert",
                    style: {
                        navigationBarTitleText: "证书管理",
                        enablePullDownRefresh: !1,
                        usingComponents: {
                            "t-captcha": "plugin://t-captcha/t-captcha"
                        }
                    }
                }, {
                    path: "caManage/confirmsign",
                    style: {
                        navigationBarTitleText: "扫码签章",
                        enablePullDownRefresh: !1,
                        "app-plus": {
                            titleNView: {
                                type: "default",
                                backgroundColor: "#FFFFFF",
                                titleSize: "18px",
                                backButton: {
                                    color: "#B4B4B4",
                                    fontSize: "20px"
                                }
                            }
                        }
                    }
                }, {
                    path: "caManage/confirmqr",
                    style: {
                        navigationBarTitleText: "扫码登录",
                        enablePullDownRefresh: !1,
                        "app-plus": {
                            titleNView: {
                                type: "default",
                                backgroundColor: "#FFFFFF",
                                titleSize: "18px",
                                backButton: {
                                    color: "#B4B4B4",
                                    fontSize: "20px"
                                }
                            }
                        }
                    }
                }, {
                    path: "pointsManagement/pointsManagement",
                    style: {
                        navigationBarTitleText: "积分管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "caManage/dzcaMgt",
                    style: {
                        navigationBarTitleText: "电子CA签章",
                        enablePullDownRefresh: !1,
                        "app-plus": {
                            titleNView: {
                                type: "default",
                                backgroundColor: "#FFFFFF",
                                titleSize: "18px",
                                backButton: {
                                    color: "#B4B4B4",
                                    fontSize: "20px"
                                }
                            }
                        }
                    }
                } ]
            }, {
                root: "pages/unitPages",
                pages: [ {
                    path: "unitCenter/unitCenter",
                    style: {
                        navigationBarTitleText: "单位中心",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitInfoList",
                    style: {
                        navigationBarTitleText: "单位信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitInfo",
                    style: {
                        navigationBarTitleText: "单位详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/search",
                    style: {
                        navigationBarTitleText: "行业名称",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "positionManage/positionManage",
                    style: {
                        navigationBarTitleText: "职位管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitIntroduce",
                    style: {
                        navigationBarTitleText: "公司简介",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitAddress",
                    style: {
                        navigationBarTitleText: "公司详细地址",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitPerk",
                    style: {
                        navigationBarTitleText: "公司福利",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/contactPerson",
                    style: {
                        navigationBarTitleText: "招聘联系人",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/contactAddress",
                    style: {
                        navigationBarTitleText: "招聘地址",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/unitVideo",
                    style: {
                        navigationBarTitleText: "宣传视频",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/membershipInterests",
                    style: {
                        navigationBarTitleText: "会员权益",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/serviceOrganization",
                    style: {
                        navigationBarTitleText: "服务中心",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "templateManage/templateManage",
                    style: {
                        navigationBarTitleText: "模板管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "templateManage/templateEdit",
                    style: {
                        navigationBarTitleText: "模板编辑",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "interviewActivity/interviewActivity",
                    style: {
                        navigationBarTitleText: "面试活动",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "positionManage/releaseJob",
                    style: {
                        navigationBarTitleText: "发布职位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "positionManage/search",
                    style: {
                        navigationBarTitleText: "发布职位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "showResume/showResume",
                    style: {
                        navigationBarTitleText: "查看简历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "showResume/myResume",
                    style: {
                        navigationBarTitleText: "查看简历",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitTalents/unitTalents",
                    style: {
                        navigationBarTitleText: "单位用户-找人才",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobApplication/jobApplication",
                    style: {
                        navigationBarTitleText: "职位申请",
                        enablePullDownRefresh: !1,
                        navigationStyle: "custom"
                    }
                }, {
                    path: "jobApplication/invitedRoom",
                    style: {
                        navigationBarTitleText: "视频面试",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCollection/unitCollection",
                    style: {
                        navigationBarTitleText: "简历收藏",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/myJobFair",
                    style: {
                        navigationBarTitleText: "我的招聘会",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "choiceRecruitJob/choiceRecruitJob",
                    style: {
                        navigationBarTitleText: "选择招聘岗位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "boothReservation/boothReservation",
                    style: {
                        navigationBarTitleText: "展位预约",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "humanResources/humanResources",
                    style: {
                        navigationBarTitleText: "人力资源超市",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "contractQuery/contractQuery",
                    style: {
                        navigationBarTitleText: "签约查询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "contractBind/contractBind",
                    style: {
                        navigationBarTitleText: "签约绑定",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "contractApply/contractApply",
                    style: {
                        navigationBarTitleText: "申请签约",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "trustJobRelease/contractBind",
                    style: {
                        navigationBarTitleText: "委托单位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "trustJobRelease/trustJobRelease",
                    style: {
                        navigationBarTitleText: "委托职位发布",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "trustJobRelease/releaseSuccess",
                    style: {
                        navigationBarTitleText: "职位发布成功",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "videoInterview/videoInterview",
                    style: {
                        navigationBarTitleText: "视频面试",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "positionInfo/positionInfo",
                    style: {
                        navigationBarTitleText: "职位信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empGuidance/empGuidance",
                    style: {
                        navigationBarTitleText: "用工指导",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empGuidance/empAskQuestion",
                    style: {
                        navigationBarTitleText: "用工咨询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "talentRecruit/talentRecruit",
                    style: {
                        navigationBarTitleText: "找人才",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "archivesQuery/archivesQuery",
                    style: {
                        navigationBarTitleText: "",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "statisticAnalysis/statisticAnalysis",
                    style: {
                        navigationBarTitleText: "统计分析",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shieldPerson/shieldPerson",
                    style: {
                        navigationBarTitleText: "屏蔽中心",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "unitCenter/myFootSteps",
                    style: {
                        navigationBarTitleText: "我的足迹",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shareEmploy/shareEmploy",
                    style: {
                        navigationBarTitleText: "共享用工列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shareEmploy/details",
                    style: {
                        navigationBarTitleText: "共享用工详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shareEmployManage/shareEmployManage",
                    style: {
                        navigationBarTitleText: "共享用工管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shareEmployManage/agreementFiling",
                    style: {
                        navigationBarTitleText: "用工备案",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "shareEmploy/releaseEmploy",
                    style: {
                        navigationBarTitleText: "用工发布",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pages/careerGuidance",
                pages: [ {
                    path: "index",
                    style: {
                        navigationBarTitleText: "职业指导管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "applyForReg",
                    style: {
                        navigationBarTitleText: "职业指导师资申请认定",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "guidanceService/list",
                    style: {
                        navigationBarTitleText: "职业指导师指导服务",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "guidanceService/detail",
                    style: {
                        navigationBarTitleText: "职业指导师指导服务详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "guidanceService/feedback",
                    style: {
                        navigationBarTitleText: "职业指导师指导服务反馈",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "demandManagement/list",
                    style: {
                        navigationBarTitleText: "职业指导需求",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "demandManagement/evaluate",
                    style: {
                        navigationBarTitleText: "职业指导评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "demandManagement/detail",
                    style: {
                        navigationBarTitleText: "职业指导",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "counselling/list",
                    style: {
                        navigationBarTitleText: "职业指导师咨询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "counselling/detail",
                    style: {
                        navigationBarTitleText: "职业指导师咨询详情",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/policy",
                pages: [ {
                    path: "messageDetail/messageDetail",
                    style: {
                        navigationBarTitleText: "政策详情",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/pagesZh",
                pages: [ {
                    path: "findJob/findJob",
                    style: {
                        navigationStyle: "custom",
                        navigationBarTitleText: "地图找活",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "empDetails/empDetails",
                    style: {
                        navigationBarTitleText: "工单详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workSheetManage/workSheetManage",
                    style: {
                        navigationBarTitleText: "工单管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workSheetManage/gdManage",
                    style: {
                        navigationBarTitleText: "工作记录",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workSheetManage/tdjl",
                    style: {
                        navigationBarTitleText: "投递记录",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workSheetManage/yqwd",
                    style: {
                        navigationBarTitleText: "邀请我的",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "cancelOrder/cancelOrder",
                    style: {
                        navigationBarTitleText: "取消订单",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "evaluation/indexZh",
                    style: {
                        navigationBarTitleText: "服务满意度评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jqPage/jqPage",
                    style: {
                        navigationBarTitleText: "紧缺目录分析",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "evaluation/workSheetEvaluationZh",
                    style: {
                        navigationBarTitleText: "工单评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "intention/intention",
                    style: {
                        navigationBarTitleText: "个人求职意向",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "uimPage/uimPage",
                    style: {
                        navigationBarTitleText: "uim页面",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "wdsc/index",
                    style: {
                        navigationBarTitleText: "我的收藏",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/personPages",
                pages: [ {
                    path: "personCenter/personCenter",
                    style: {
                        navigationBarTitleText: "我的",
                        enablePullDownRefresh: !0,
                        navigationBarBackgroundColor: "#0453F5",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    path: "personCenter/personInfo",
                    style: {
                        navigationBarTitleText: "个人信息维护",
                        enablePullDownRefresh: !0,
                        navigationBarBackgroundColor: "#0453F5",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    path: "personCenter/unitInfo",
                    style: {
                        navigationBarTitleText: "单位信息维护",
                        enablePullDownRefresh: !0,
                        navigationBarBackgroundColor: "#0453F5",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    path: "personCenter/myFootSteps",
                    style: {
                        navigationBarTitleText: "我的足迹",
                        enablePullDownRefresh: !0,
                        navigationBarBackgroundColor: "#0453F5",
                        navigationBarTextStyle: "white"
                    }
                }, {
                    path: "personCenter/search",
                    style: {
                        navigationBarTitleText: "行业名称",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "employerCertification/employerCertification",
                    style: {
                        navigationBarTitleText: "雇主认证",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "handwriting/handwriting",
                    style: {
                        navigationBarBackgroundColor: "#0453F5",
                        navigationBarTextStyle: "white",
                        navigationBarTitleText: "用工协议签字",
                        "app-plus": {
                            titleNView: {
                                type: "default",
                                backgroundColor: "#0599D7",
                                titleSize: "18px",
                                backButton: {
                                    color: "#B4B4B4",
                                    fontSize: "20px"
                                }
                            }
                        }
                    }
                } ]
            }, {
                root: "pagesLhyg/appletProtocol",
                pages: [ {
                    path: "agreePrivacy",
                    style: {
                        navigationBarTitleText: "个人信息保护政策",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "userAgreement",
                    style: {
                        navigationBarTitleText: "用户协议",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "commitment",
                    style: {
                        navigationBarTitleText: "承诺书",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "serviceAgreement",
                    style: {
                        navigationBarTitleText: "服务协议",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/pagesZg",
                pages: [ {
                    path: "evaluation/index",
                    style: {
                        navigationBarTitleText: "用工评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "mapWork/mapWork",
                    style: {
                        navigationStyle: "custom",
                        navigationBarTitleText: "地图招工",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/orderManage",
                    style: {
                        navigationBarTitleText: "工单管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/gdManage",
                    style: {
                        navigationBarTitleText: "工单",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/orderManageDetails",
                    style: {
                        navigationBarTitleText: "用工详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/wdyq",
                    style: {
                        navigationBarTitleText: "我的邀请",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/tdwd",
                    style: {
                        navigationBarTitleText: "投递我的",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/cancelOrder",
                    style: {
                        navigationBarTitleText: "取消工单",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "orderManage/wdsc",
                    style: {
                        navigationBarTitleText: "我的收藏",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "releaseWork/releaseWork",
                    style: {
                        navigationBarTitleText: "工单发布",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workSheetEvaluation/workSheetEvaluation",
                    style: {
                        navigationBarTitleText: "用工评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "corpCertification/corpCertification",
                    style: {
                        navigationBarTitleText: "企业实名认证",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/workSheet",
                pages: [ {
                    path: "applicants/applicants",
                    style: {
                        navigationBarTitleText: "申请人员列表",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "employmentAgreement/employmentAgreement",
                    style: {
                        navigationBarTitleText: "用工协议",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "latestEmployment/latestEmployment",
                    style: {
                        navigationBarTitleText: "最新用工",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personnelDetails/personnelDetails",
                    style: {
                        navigationBarTitleText: "人员详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personnelDetails/index",
                    style: {
                        navigationBarTitleText: "人员详情",
                        enablePullDownRefresh: !1,
                        navigationBarBackgroundColor: "#0453F5"
                    }
                }, {
                    path: "problemFeedback/problemFeedback",
                    style: {
                        navigationBarTitleText: "问题反馈",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "problemFeedback/rightsProtectionRecords",
                    style: {
                        navigationBarTitleText: "维权记录",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "basicInfo/basicInfo",
                    style: {
                        navigationBarTitleText: "基本信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "employQrCode/employQrCode",
                    style: {
                        navigationBarTitleText: "用工二维码",
                        enablePullDownRefresh: !1,
                        navigationBarBackgroundColor: "#2094FF",
                        navigationBarTextStyle: "white"
                    }
                } ]
            }, {
                root: "pagesLhyg/offlineOddJobs",
                pages: [ {
                    path: "offlineOddJobs",
                    style: {
                        navigationBarTitleText: "线下零工管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "askForLeave/askForLeaveAdd",
                    style: {
                        navigationBarTitleText: "请假新增",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "askForLeave/askForLeaveManage",
                    style: {
                        navigationBarTitleText: "请假管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/attendanceAdd",
                    style: {
                        navigationBarTitleText: "考勤管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/attendanceStatistics",
                    style: {
                        navigationBarTitleText: "考勤统计",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/findEmployees",
                pages: [ {
                    path: "findEmployees",
                    style: {
                        navigationStyle: "custom",
                        navigationBarTitleText: "找雇员",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pagesLhyg/community",
                pages: [ {
                    path: "identitySelection",
                    style: {
                        navigationBarTitleText: "幸福里社区",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "personalCenter",
                    style: {
                        navigationBarTitleText: "个人中心",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "communityInfo",
                    style: {
                        navigationBarTitleText: "社区信息维护",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "baseInfo/list",
                    style: {
                        navigationBarTitleText: "基地信息管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "baseInfo/detail",
                    style: {
                        navigationBarTitleText: "基地信息管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobAgency/list",
                    style: {
                        navigationBarTitleText: "岗位代发",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobAgency/detail",
                    style: {
                        navigationBarTitleText: "岗位代发",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobAgency/dispatchWork",
                    style: {
                        navigationBarTitleText: "派工",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "staff/list",
                    style: {
                        navigationBarTitleText: "人员管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "staff/detail",
                    style: {
                        navigationBarTitleText: "人员管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "staff/workInfo",
                    style: {
                        navigationBarTitleText: "工单信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/list",
                    style: {
                        navigationBarTitleText: "考勤管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/add",
                    style: {
                        navigationBarTitleText: "新增考勤",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/attendanceAdd",
                    style: {
                        navigationBarTitleText: "个人打卡",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "attendance/attendance",
                    style: {
                        navigationBarTitleText: "打卡",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "findJob/list",
                    style: {
                        navigationBarTitleText: "找岗位",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "findJob/detail",
                    style: {
                        navigationBarTitleText: "岗位详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myDelivery/list",
                    style: {
                        navigationBarTitleText: "我的投递",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "jobIntention",
                    style: {
                        navigationBarTitleText: "求职意向维护",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workOrder/list",
                    style: {
                        navigationBarTitleText: "工单管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workOrder/feedBack",
                    style: {
                        navigationBarTitleText: "权益维护",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workOrder/evaluate",
                    style: {
                        navigationBarTitleText: "工单评价",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "dwWorkInfo/dwGdManage",
                    style: {
                        navigationBarTitleText: "工单管理",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "dwWorkInfo/dwWorkInfo",
                    style: {
                        navigationBarTitleText: "投递我的",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/organization",
                pages: [ {
                    path: "index",
                    style: {
                        navigationBarTitleText: "找机构",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "listData",
                    style: {
                        navigationBarTitleText: "找机构",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "dataDetail",
                    style: {
                        navigationBarTitleText: "机构详情",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "projectDetail",
                    style: {
                        navigationBarTitleText: "认定项目",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/examinee",
                pages: [ {
                    path: "chooseRole",
                    style: {
                        navigationBarTitleText: "用户角色选择",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "examineeHome/index",
                    style: {
                        navigationBarTitleText: "首页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "examPlan/index",
                    style: {
                        navigationBarTitleText: "考试计划",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "examPlan/evaluate",
                    style: {
                        navigationBarTitleText: "意见反馈",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "examPlan/attendance",
                    style: {
                        navigationBarTitleText: "签到打卡",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "certificateQuery/index",
                    style: {
                        navigationBarTitleText: "证书查询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "certificateQuery/certificateList",
                    style: {
                        navigationBarTitleText: "证书查询结果",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "certificateProcess/index",
                    style: {
                        navigationBarTitleText: "证书进度查询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "certificateProcess/processList",
                    style: {
                        navigationBarTitleText: "证书进度查询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myInfo/index",
                    style: {
                        navigationBarTitleText: "我的",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myInfo/myCertificate",
                    style: {
                        navigationBarTitleText: "我的证书",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "myInfo/myInfo",
                    style: {
                        navigationBarTitleText: "个人资料",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/work",
                pages: [ {
                    path: "workHome/index",
                    style: {
                        navigationBarTitleText: "首页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workPlan/index",
                    style: {
                        navigationBarTitleText: "考试计划",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workInfo/index",
                    style: {
                        navigationBarTitleText: "我的",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "workInfo/myInfo",
                    style: {
                        navigationBarTitleText: "个人信息",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/flats",
                pages: [ {
                    path: "flatsHome/index",
                    style: {
                        navigationBarTitleText: "首页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "flatsPlan/index",
                    style: {
                        navigationBarTitleText: "考试计划",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "flatsPlan/attendanceList",
                    style: {
                        navigationBarTitleText: "考勤记录",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "flatsPlan/evaluate",
                    style: {
                        navigationBarTitleText: "评价反馈",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "flatsInfo/index",
                    style: {
                        navigationBarTitleText: "我的",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "flatsInfo/flatsInfo",
                    style: {
                        navigationBarTitleText: "机构信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "reportCertificate/index",
                    style: {
                        navigationBarTitleText: "上报进度查询",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "reportCertificate/reportResult",
                    style: {
                        navigationBarTitleText: "上报进度查询",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/Invigilator",
                pages: [ {
                    path: "InvigilatorHome/index",
                    style: {
                        navigationBarTitleText: "监考员首页",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "InvigilatorInfo/index",
                    style: {
                        navigationBarTitleText: "监考员信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "InvigilatorInfo/myInfo",
                    style: {
                        navigationBarTitleText: "监考员信息",
                        enablePullDownRefresh: !1
                    }
                }, {
                    path: "InvigilatorPlan/index",
                    style: {
                        navigationBarTitleText: "监考员计划",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/monitor",
                pages: [ {
                    path: "Live/index",
                    style: {
                        navigationBarTitleText: "查看监控",
                        enablePullDownRefresh: !1
                    }
                } ]
            }, {
                root: "pageSkill/renew",
                pages: [ {
                    path: "index",
                    style: {
                        navigationBarTitleText: "CA扫码盖章",
                        enablePullDownRefresh: !1
                    }
                } ]
            } ],
            permission: {
                "scope.userLocation": {
                    desc: "你的位置信息将用于小程序位置接口的效果展示"
                },
                "scope.writePhotosAlbum": {
                    desc: "保存下载的文件"
                }
            },
            requiredPrivateInfos: [ "getLocation" ],
            globalStyle: {
                navigationBarTitleText: "公共招聘服务平台",
                navigationBarBackgroundColor: "#044AE3",
                backgroundColor: "#044AE3"
            },
            lazyCodeLoading: "requiredComponents",
            condition: {
                current: 0,
                list: [ {
                    name: "登录",
                    path: "pages/personPages/logins/login/login",
                    query: ""
                }, {
                    name: "首页",
                    path: "pages/index/index",
                    query: ""
                }, {
                    name: "就业困难人员灵活就业社保补贴",
                    path: "pages/businessPages/empDiffFlxempeSiSubsAppy/empDiffFlxempeSiSubsAppy",
                    query: ""
                } ]
            }
        };
    },
    3878: function(e, t, a) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        t.default = {
            appid: "__UNI__7E5E3B6"
        };
    },
    3879: function(e, t, a) {
        "use strict";
        var n = a(4);
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var i = n(a(5)), r = n(a(13)), o = {
            version: "v2.5.0-20230101",
            yAxisWidth: 15,
            xAxisHeight: 22,
            padding: [ 10, 10, 10, 10 ],
            rotate: !1,
            fontSize: 13,
            fontColor: "#666666",
            dataPointShape: [ "circle", "circle", "circle", "circle" ],
            color: [ "#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc" ],
            linearColor: [ "#0EE2F8", "#2BDCA8", "#FA7D8D", "#EB88E2", "#2AE3A0", "#0EE2F8", "#EB88E2", "#6773E3", "#F78A85" ],
            pieChartLinePadding: 15,
            pieChartTextPadding: 5,
            titleFontSize: 20,
            subtitleFontSize: 15,
            radarLabelTextMargin: 13
        }, s = function(e) {
            for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) a[n - 1] = arguments[n];
            if (null == e) throw new TypeError("[uCharts] Cannot convert undefined or null to object");
            if (!a || a.length <= 0) return e;
            function i(e, t) {
                for (var a in t) e[a] = e[a] && "[object Object]" === e[a].toString() ? i(e[a], t[a]) : e[a] = t[a];
                return e;
            }
            return a.forEach(function(t) {
                e = i(e, t);
            }), e;
        }, l = {
            toFixed: function(e, t) {
                return t = t || 2, this.isFloat(e) && (e = e.toFixed(t)), e;
            },
            isFloat: function(e) {
                return e % 1 != 0;
            },
            approximatelyEqual: function(e, t) {
                return Math.abs(e - t) < 1e-10;
            },
            isSameSign: function(e, t) {
                return Math.abs(e) === e && Math.abs(t) === t || Math.abs(e) !== e && Math.abs(t) !== t;
            },
            isSameXCoordinateArea: function(e, t) {
                return this.isSameSign(e.x, t.x);
            },
            isCollision: function(e, t) {
                return e.end = {}, e.end.x = e.start.x + e.width, e.end.y = e.start.y - e.height, 
                t.end = {}, t.end.x = t.start.x + t.width, t.end.y = t.start.y - t.height, !(t.start.x > e.end.x || t.end.x < e.start.x || t.end.y > e.start.y || t.start.y < e.end.y);
            }
        };
        function c(e, t) {
            var a = e.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, function(e, t, a, n) {
                return t + t + a + a + n + n;
            }), n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(a);
            return "rgba(" + parseInt(n[1], 16) + "," + parseInt(n[2], 16) + "," + parseInt(n[3], 16) + "," + t + ")";
        }
        function u(e, t, a) {
            if (isNaN(e)) throw new Error("[uCharts] series数据需为Number格式");
            a = a || 10, t = t || "upper";
            for (var n = 1; a < 1; ) a *= 10, n *= 10;
            for (e = "upper" === t ? Math.ceil(e * n) : Math.floor(e * n); e % a != 0; ) if ("upper" === t) {
                if (e == e + 1) break;
                e++;
            } else e--;
            return e / n;
        }
        function h(e, t, a, n, i) {
            var r = i.width - i.area[1] - i.area[3], o = a.eachSpacing * (i.chartData.xAxisData.xAxisPoints.length - 1);
            "mount" == i.type && i.extra && i.extra.mount && i.extra.mount.widthRatio && i.extra.mount.widthRatio > 1 && (i.extra.mount.widthRatio > 2 && (i.extra.mount.widthRatio = 2), 
            o += (i.extra.mount.widthRatio - 1) * a.eachSpacing);
            var s = t;
            return t >= 0 ? (s = 0, e.uevent.trigger("scrollLeft"), e.scrollOption.position = "left", 
            i.xAxis.scrollPosition = "left") : Math.abs(t) >= o - r ? (s = r - o, e.uevent.trigger("scrollRight"), 
            e.scrollOption.position = "right", i.xAxis.scrollPosition = "right") : (e.scrollOption.position = t, 
            i.xAxis.scrollPosition = t), s;
        }
        function d(e, t, a) {
            function n(e) {
                for (;e < 0; ) e += 2 * Math.PI;
                for (;e > 2 * Math.PI; ) e -= 2 * Math.PI;
                return e;
            }
            return e = n(e), (t = n(t)) > (a = n(a)) && (a += 2 * Math.PI, e < t && (e += 2 * Math.PI)), 
            e >= t && e <= a;
        }
        function p(e, t) {
            function a(e, t) {
                return !(!e[t - 1] || !e[t + 1]) && (e[t].y >= Math.max(e[t - 1].y, e[t + 1].y) || e[t].y <= Math.min(e[t - 1].y, e[t + 1].y));
            }
            function n(e, t) {
                return !(!e[t - 1] || !e[t + 1]) && (e[t].x >= Math.max(e[t - 1].x, e[t + 1].x) || e[t].x <= Math.min(e[t - 1].x, e[t + 1].x));
            }
            var i = .2, r = .2, o = null, s = null, l = null, c = null;
            if (t < 1 ? (o = e[0].x + (e[1].x - e[0].x) * i, s = e[0].y + (e[1].y - e[0].y) * i) : (o = e[t].x + (e[t + 1].x - e[t - 1].x) * i, 
            s = e[t].y + (e[t + 1].y - e[t - 1].y) * i), t > e.length - 3) {
                var u = e.length - 1;
                l = e[u].x - (e[u].x - e[u - 1].x) * r, c = e[u].y - (e[u].y - e[u - 1].y) * r;
            } else l = e[t + 1].x - (e[t + 2].x - e[t].x) * r, c = e[t + 1].y - (e[t + 2].y - e[t].y) * r;
            return a(e, t + 1) && (c = e[t + 1].y), a(e, t) && (s = e[t].y), n(e, t + 1) && (l = e[t + 1].x), 
            n(e, t) && (o = e[t].x), (s >= Math.max(e[t].y, e[t + 1].y) || s <= Math.min(e[t].y, e[t + 1].y)) && (s = e[t].y), 
            (c >= Math.max(e[t].y, e[t + 1].y) || c <= Math.min(e[t].y, e[t + 1].y)) && (c = e[t + 1].y), 
            (o >= Math.max(e[t].x, e[t + 1].x) || o <= Math.min(e[t].x, e[t + 1].x)) && (o = e[t].x), 
            (l >= Math.max(e[t].x, e[t + 1].x) || l <= Math.min(e[t].x, e[t + 1].x)) && (l = e[t + 1].x), 
            {
                ctrA: {
                    x: o,
                    y: s
                },
                ctrB: {
                    x: l,
                    y: c
                }
            };
        }
        function f(e, t, a) {
            return {
                x: a.x + e,
                y: a.y - t
            };
        }
        function g(e, t) {
            if (t) for (;l.isCollision(e, t); ) e.start.x > 0 ? e.start.y-- : e.start.x < 0 || e.start.y > 0 ? e.start.y++ : e.start.y--;
            return e;
        }
        function x(e, t, a) {
            for (var n = 0, i = 0; i < e.length; i++) {
                var r = e[i];
                if (r.color || (r.color = a.color[n], n = (n + 1) % a.color.length), r.linearIndex || (r.linearIndex = i), 
                r.index || (r.index = 0), r.type || (r.type = t.type), void 0 === r.show && (r.show = !0), 
                r.type || (r.type = t.type), r.pointShape || (r.pointShape = "circle"), !r.legendShape) switch (r.type) {
                  case "line":
                    r.legendShape = "line";
                    break;

                  case "column":
                  case "bar":
                    r.legendShape = "rect";
                    break;

                  case "area":
                  case "mount":
                    r.legendShape = "triangle";
                    break;

                  default:
                    r.legendShape = "circle";
                }
            }
            return e;
        }
        function y(e, t, a, n) {
            var i = t || [];
            if ("custom" == e && 0 == i.length && (i = n.linearColor), "custom" == e && i.length < a.length) for (var r = a.length - i.length, o = 0; o < r; o++) i.push(n.linearColor[(o + 1) % n.linearColor.length]);
            return i;
        }
        function v(e, t) {
            var a, n = t - e;
            return {
                minRange: u(e, "lower", a = n >= 1e4 ? 1e3 : n >= 1e3 ? 100 : n >= 100 ? 10 : n >= 10 ? 5 : n >= 1 ? 1 : n >= .1 ? .1 : n >= .01 ? .01 : n >= .001 ? .001 : n >= 1e-4 ? 1e-4 : n >= 1e-5 ? 1e-5 : 1e-6),
                maxRange: u(t, "upper", a)
            };
        }
        function m(e, t, a) {
            var n = 0;
            if (e = String(e), !1 !== a && void 0 !== a && a.setFontSize && a.measureText) return a.setFontSize(t), 
            a.measureText(e).width;
            e = e.split("");
            for (var i = 0; i < e.length; i++) {
                var r = e[i];
                /[a-zA-Z]/.test(r) ? n += 7 : /[0-9]/.test(r) ? n += 5.5 : /\./.test(r) ? n += 2.7 : /-/.test(r) ? n += 3.25 : /:/.test(r) ? n += 2.5 : /[\u4e00-\u9fa5]/.test(r) ? n += 10 : /\(|\)/.test(r) ? n += 3.73 : /\s/.test(r) ? n += 2.5 : /%/.test(r) ? n += 8 : n += 10;
            }
            return n * t / 10;
        }
        function b(e) {
            return e.reduce(function(e, t) {
                return (e.data ? e.data : e).concat(t.data);
            }, []);
        }
        function T(e, t) {
            for (var a = new Array(t), n = 0; n < a.length; n++) a[n] = 0;
            for (var i = 0; i < e.length; i++) for (n = 0; n < a.length; n++) a[n] += e[i].data[n];
            return e.reduce(function(e, t) {
                return (e.data ? e.data : e).concat(t.data).concat(a);
            }, []);
        }
        function w(e, t, a) {
            var n, i;
            return e.clientX ? t.rotate ? (i = t.height - e.clientX * t.pix, n = (e.pageY - a.currentTarget.offsetTop - t.height / t.pix / 2 * (t.pix - 1)) * t.pix) : (n = e.clientX * t.pix, 
            i = (e.pageY - a.currentTarget.offsetTop - t.height / t.pix / 2 * (t.pix - 1)) * t.pix) : t.rotate ? (i = t.height - e.x * t.pix, 
            n = e.y * t.pix) : (n = e.x * t.pix, i = e.y * t.pix), {
                x: n,
                y: i
            };
        }
        function S(e, t, a) {
            var n = [], i = [], r = t.constructor.toString().indexOf("Array") > -1;
            if (r) for (var o = D(e), s = 0; s < a.length; s++) i.push(o[a[s]]); else i = e;
            for (var l = 0; l < i.length; l++) {
                var c, u = i[l];
                if (c = r ? t[l] : t, null !== u.data[c] && void 0 !== u.data[c] && u.show) {
                    var h = {};
                    h.color = u.color, h.type = u.type, h.style = u.style, h.pointShape = u.pointShape, 
                    h.disableLegend = u.disableLegend, h.legendShape = u.legendShape, h.name = u.name, 
                    h.show = u.show, h.data = u.formatter ? u.formatter(u.data[c]) : u.data[c], n.push(h);
                }
            }
            return n;
        }
        function P(e, t, a) {
            var n = e.map(function(e) {
                return m(e, t, a);
            });
            return Math.max.apply(null, n);
        }
        function k(e) {
            for (var t = 2 * Math.PI / e, a = [], n = 0; n < e; n++) a.push(t * n);
            return a.map(function(e) {
                return -1 * e + Math.PI / 2;
            });
        }
        function A(e, t, a, n, i) {
            var r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {}, o = t.chartData.calPoints ? t.chartData.calPoints : [], s = {};
            if (n.length > 0) {
                for (var l = [], c = 0; c < n.length; c++) l.push(o[n[c]]);
                s = l[0][a[0]];
            } else for (var u = 0; u < o.length; u++) if (o[u][a]) {
                s = o[u][a];
                break;
            }
            var h = e.map(function(e) {
                var n = null;
                return t.categories && t.categories.length > 0 && (n = i[a]), {
                    text: r.formatter ? r.formatter(e, n, a, t) : e.name + ": " + e.data,
                    color: e.color,
                    legendShape: "auto" == t.extra.tooltip.legendShape ? e.legendShape : t.extra.tooltip.legendShape
                };
            }), d = {
                x: Math.round(s.x),
                y: Math.round(s.y)
            };
            return {
                textList: h,
                offset: d
            };
        }
        function _(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, r = t.chartData.xAxisPoints[a] + t.chartData.eachSpacing / 2, o = e.map(function(e) {
                return {
                    text: i.formatter ? i.formatter(e, n[a], a, t) : e.name + ": " + e.data,
                    color: e.color,
                    disableLegend: !!e.disableLegend,
                    legendShape: "auto" == t.extra.tooltip.legendShape ? e.legendShape : t.extra.tooltip.legendShape
                };
            });
            o = o.filter(function(e) {
                if (!0 !== e.disableLegend) return e;
            });
            var s = {
                x: Math.round(r),
                y: 0
            };
            return {
                textList: o,
                offset: s
            };
        }
        function C(e, t, a, n, i, r) {
            var o = a.chartData.calPoints, s = r.color.upFill, l = r.color.downFill, c = [ s, s, l, s ], u = [];
            t.map(function(t) {
                0 == n ? t.data[1] - t.data[0] < 0 ? c[1] = l : c[1] = s : (t.data[0] < e[n - 1][1] && (c[0] = l), 
                t.data[1] < t.data[0] && (c[1] = l), t.data[2] > e[n - 1][1] && (c[2] = s), t.data[3] < e[n - 1][1] && (c[3] = l));
                var i = {
                    text: "开盘：" + t.data[0],
                    color: c[0],
                    legendShape: "auto" == a.extra.tooltip.legendShape ? t.legendShape : a.extra.tooltip.legendShape
                }, r = {
                    text: "收盘：" + t.data[1],
                    color: c[1],
                    legendShape: "auto" == a.extra.tooltip.legendShape ? t.legendShape : a.extra.tooltip.legendShape
                }, o = {
                    text: "最低：" + t.data[2],
                    color: c[2],
                    legendShape: "auto" == a.extra.tooltip.legendShape ? t.legendShape : a.extra.tooltip.legendShape
                }, h = {
                    text: "最高：" + t.data[3],
                    color: c[3],
                    legendShape: "auto" == a.extra.tooltip.legendShape ? t.legendShape : a.extra.tooltip.legendShape
                };
                u.push(i, r, o, h);
            });
            for (var h = [], d = {
                x: 0,
                y: 0
            }, p = 0; p < o.length; p++) {
                var f = o[p];
                void 0 !== f[n] && null !== f[n] && h.push(f[n]);
            }
            return d.x = Math.round(h[0][0].x), {
                textList: u,
                offset: d
            };
        }
        function D(e) {
            for (var t = [], a = 0; a < e.length; a++) 1 == e[a].show && t.push(e[a]);
            return t;
        }
        function B(e, t, a) {
            return e.x <= t.width - t.area[1] + 10 && e.x >= t.area[3] - 10 && e.y >= t.area[0] && e.y <= t.height - t.area[2];
        }
        function I(e, t, a) {
            return Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2) <= Math.pow(a, 2);
        }
        function R(e, t) {
            var a = [], n = [];
            return e.forEach(function(e, i) {
                t.connectNulls ? null !== e && n.push(e) : null !== e ? n.push(e) : (n.length && a.push(n), 
                n = []);
            }), n.length && a.push(n), a;
        }
        function L(e, t, a, n, i) {
            var r = {
                area: {
                    start: {
                        x: 0,
                        y: 0
                    },
                    end: {
                        x: 0,
                        y: 0
                    },
                    width: 0,
                    height: 0,
                    wholeWidth: 0,
                    wholeHeight: 0
                },
                points: [],
                widthArr: [],
                heightArr: []
            };
            if (!1 === t.legend.show) return n.legendData = r, r;
            var o = t.legend.padding * t.pix, s = t.legend.margin * t.pix, l = t.legend.fontSize ? t.legend.fontSize * t.pix : a.fontSize, c = 15 * t.pix, u = 5 * t.pix, h = Math.max(t.legend.lineHeight * t.pix, l);
            if ("top" == t.legend.position || "bottom" == t.legend.position) {
                for (var d = [], p = 0, f = [], g = [], x = 0; x < e.length; x++) {
                    var y = e[x], v = c + u + m((y.legendText ? y.legendText : y.name) || "undefined", l, i) + t.legend.itemGap * t.pix;
                    p + v > t.width - t.area[1] - t.area[3] ? (d.push(g), f.push(p - t.legend.itemGap * t.pix), 
                    p = v, g = [ y ]) : (p += v, g.push(y));
                }
                if (g.length) {
                    d.push(g), f.push(p - t.legend.itemGap * t.pix), r.widthArr = f;
                    var b = Math.max.apply(null, f);
                    switch (t.legend.float) {
                      case "left":
                        r.area.start.x = t.area[3], r.area.end.x = t.area[3] + b + 2 * o;
                        break;

                      case "right":
                        r.area.start.x = t.width - t.area[1] - b - 2 * o, r.area.end.x = t.width - t.area[1];
                        break;

                      default:
                        r.area.start.x = (t.width - b) / 2 - o, r.area.end.x = (t.width + b) / 2 + o;
                    }
                    r.area.width = b + 2 * o, r.area.wholeWidth = b + 2 * o, r.area.height = d.length * h + 2 * o, 
                    r.area.wholeHeight = d.length * h + 2 * o + 2 * s, r.points = d;
                }
            } else {
                var T = e.length, w = t.height - t.area[0] - t.area[2] - 2 * s - 2 * o, S = Math.min(Math.floor(w / h), T);
                switch (r.area.height = S * h + 2 * o, r.area.wholeHeight = S * h + 2 * o, t.legend.float) {
                  case "top":
                    r.area.start.y = t.area[0] + s, r.area.end.y = t.area[0] + s + r.area.height;
                    break;

                  case "bottom":
                    r.area.start.y = t.height - t.area[2] - s - r.area.height, r.area.end.y = t.height - t.area[2] - s;
                    break;

                  default:
                    r.area.start.y = (t.height - r.area.height) / 2, r.area.end.y = (t.height + r.area.height) / 2;
                }
                for (var P = T % S == 0 ? T / S : Math.floor(T / S + 1), k = [], A = 0; A < P; A++) {
                    var _ = e.slice(A * S, A * S + S);
                    k.push(_);
                }
                if (r.points = k, k.length) {
                    for (var C = 0; C < k.length; C++) {
                        for (var D = k[C], B = 0, I = 0; I < D.length; I++) {
                            var R = c + u + m(D[I].name || "undefined", l, i) + t.legend.itemGap * t.pix;
                            R > B && (B = R);
                        }
                        r.widthArr.push(B), r.heightArr.push(D.length * h + 2 * o);
                    }
                    for (var L = 0, M = 0; M < r.widthArr.length; M++) L += r.widthArr[M];
                    r.area.width = L - t.legend.itemGap * t.pix + 2 * o, r.area.wholeWidth = r.area.width + o;
                }
            }
            switch (t.legend.position) {
              case "top":
                r.area.start.y = t.area[0] + s, r.area.end.y = t.area[0] + s + r.area.height;
                break;

              case "bottom":
                r.area.start.y = t.height - t.area[2] - r.area.height - s, r.area.end.y = t.height - t.area[2] - s;
                break;

              case "left":
                r.area.start.x = t.area[3], r.area.end.x = t.area[3] + r.area.width;
                break;

              case "right":
                r.area.start.x = t.width - t.area[1] - r.area.width, r.area.end.x = t.width - t.area[1];
            }
            return n.legendData = r, r;
        }
        function M(e, t, a, n, i) {
            var r = {
                angle: 0,
                xAxisHeight: t.xAxis.lineHeight * t.pix + t.xAxis.marginTop * t.pix
            }, o = t.xAxis.fontSize * t.pix, s = e.map(function(e, a) {
                var n = t.xAxis.formatter ? t.xAxis.formatter(e, a, t) : e;
                return m(String(n), o, i);
            }), l = Math.max.apply(this, s);
            if (1 == t.xAxis.rotateLabel) {
                r.angle = t.xAxis.rotateAngle * Math.PI / 180;
                var c = t.xAxis.marginTop * t.pix * 2 + Math.abs(l * Math.sin(r.angle));
                c = c < o + t.xAxis.marginTop * t.pix * 2 ? c + t.xAxis.marginTop * t.pix * 2 : c, 
                r.xAxisHeight = c;
            }
            return t.enableScroll && t.xAxis.scrollShow && (r.xAxisHeight += 6 * t.pix), t.xAxis.disabled && (r.xAxisHeight = 0), 
            r;
        }
        function F(e, t, a, n) {
            var i, o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1;
            i = "stack" == n ? T(e, t.categories.length) : b(e);
            var s = [];
            (i = i.filter(function(e) {
                return "object" === (0, r.default)(e) && null !== e ? e.constructor.toString().indexOf("Array") > -1 ? null !== e : null !== e.value : null !== e;
            })).map(function(e) {
                "object" === (0, r.default)(e) ? e.constructor.toString().indexOf("Array") > -1 ? "candle" == t.type ? e.map(function(e) {
                    s.push(e);
                }) : s.push(e[0]) : s.push(e.value) : s.push(e);
            });
            var l = 0, c = 0;
            if (s.length > 0 && (l = Math.min.apply(this, s), c = Math.max.apply(this, s)), 
            o > -1 ? ("number" == typeof t.xAxis.data[o].min && (l = Math.min(t.xAxis.data[o].min, l)), 
            "number" == typeof t.xAxis.data[o].max && (c = Math.max(t.xAxis.data[o].max, c))) : ("number" == typeof t.xAxis.min && (l = Math.min(t.xAxis.min, l)), 
            "number" == typeof t.xAxis.max && (c = Math.max(t.xAxis.max, c))), l === c) {
                var u = c || 10;
                c += u;
            }
            for (var h = l, d = c, p = [], f = (d - h) / t.xAxis.splitNumber, g = 0; g <= t.xAxis.splitNumber; g++) p.push(h + f * g);
            return p;
        }
        function O(e, t, a, n) {
            var i = s({}, {
                type: ""
            }, t.extra.bar), r = {
                angle: 0,
                xAxisHeight: t.xAxis.lineHeight * t.pix + t.xAxis.marginTop * t.pix
            };
            r.ranges = F(e, t, a, i.type), r.rangesFormat = r.ranges.map(function(e) {
                return e = l.toFixed(e, 2);
            });
            var o = r.ranges.map(function(e) {
                return e = l.toFixed(e, 2);
            });
            return (r = Object.assign(r, Y(o, t, a))).eachSpacing, o.map(function(e) {
                return m(e, t.xAxis.fontSize * t.pix, n);
            }), !0 === t.xAxis.disabled && (r.xAxisHeight = 0), r;
        }
        function E(e, t, a, n, i) {
            var r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1, o = i.extra.radar || {};
            o.max = o.max || 0;
            for (var s = Math.max(o.max, Math.max.apply(null, b(n))), l = [], c = function(i) {
                var o = n[i], c = {};
                c.color = o.color, c.legendShape = o.legendShape, c.pointShape = o.pointShape, c.data = [], 
                o.data.forEach(function(n, i) {
                    var o = {};
                    o.angle = e[i], o.proportion = n / s, o.value = n, o.position = f(a * o.proportion * r * Math.cos(o.angle), a * o.proportion * r * Math.sin(o.angle), t), 
                    c.data.push(o);
                }), l.push(c);
            }, u = 0; u < n.length; u++) c(u);
            return l;
        }
        function z(e, t) {
            for (var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, n = 0, i = 0, r = 0; r < e.length; r++) {
                var o = e[r];
                o.data = null === o.data ? 0 : o.data, n += o.data;
            }
            for (var s = 0; s < e.length; s++) {
                var l = e[s];
                l.data = null === l.data ? 0 : l.data, l._proportion_ = 0 === n ? 1 / e.length * a : l.data / n * a, 
                l._radius_ = t;
            }
            for (var c = 0; c < e.length; c++) {
                var u = e[c];
                u._start_ = i, i += 2 * u._proportion_ * Math.PI;
            }
            return e;
        }
        function N(e, t, a, n) {
            for (var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = 0; r < e.length; r++) "funnel" == a.type ? e[r].radius = e[r].data / e[0].data * t * i : e[r].radius = n * (e.length - r) / (n * e.length) * t * i, 
            e[r]._proportion_ = e[r].data / e[0].data;
            return e;
        }
        function j(e, t, a, n) {
            for (var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = 0, o = 0, s = [], l = 0; l < e.length; l++) {
                var c = e[l];
                c.data = null === c.data ? 0 : c.data, r += c.data, s.push(c.data);
            }
            for (var u = Math.min.apply(null, s), h = Math.max.apply(null, s), d = n - a, p = 0; p < e.length; p++) {
                var f = e[p];
                f.data = null === f.data ? 0 : f.data, 0 === r ? (f._proportion_ = 1 / e.length * i, 
                f._rose_proportion_ = 1 / e.length * i) : (f._proportion_ = f.data / r * i, f._rose_proportion_ = "area" == t ? 1 / e.length * i : f.data / r * i), 
                f._radius_ = a + d * ((f.data - u) / (h - u)) || n;
            }
            for (var g = 0; g < e.length; g++) {
                var x = e[g];
                x._start_ = o, o += 2 * x._rose_proportion_ * Math.PI;
            }
            return e;
        }
        function U(e, t) {
            var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            1 == a && (a = .999999);
            for (var n = 0; n < e.length; n++) {
                var i = e[n];
                i.data = null === i.data ? 0 : i.data;
                var r = void 0;
                r = "circle" == t.type ? 2 : "ccw" == t.direction ? t.startAngle < t.endAngle ? 2 + t.startAngle - t.endAngle : t.startAngle - t.endAngle : t.endAngle < t.startAngle ? 2 + t.endAngle - t.startAngle : t.startAngle - t.endAngle, 
                i._proportion_ = r * i.data * a + t.startAngle, "ccw" == t.direction && (i._proportion_ = t.startAngle - r * i.data * a), 
                i._proportion_ >= 2 && (i._proportion_ = i._proportion_ % 2);
            }
            return e;
        }
        function W(e, t) {
            var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            1 == a && (a = .999999);
            for (var n = 0; n < e.length; n++) {
                var i = e[n];
                i.data = null === i.data ? 0 : i.data;
                var r = void 0;
                r = "circle" == t.type ? 2 : t.endAngle < t.startAngle ? 2 + t.endAngle - t.startAngle : t.startAngle - t.endAngle, 
                i._proportion_ = r * i.data * a + t.startAngle, i._proportion_ >= 2 && (i._proportion_ = i._proportion_ % 2);
            }
            return e;
        }
        function q(e, t, a) {
            var n;
            n = a < t ? 2 + a - t : t - a;
            for (var i = t, r = 0; r < e.length; r++) e[r].value = null === e[r].value ? 0 : e[r].value, 
            e[r]._startAngle_ = i, e[r]._endAngle_ = n * e[r].value + t, e[r]._endAngle_ >= 2 && (e[r]._endAngle_ = e[r]._endAngle_ % 2), 
            i = e[r]._endAngle_;
            return e;
        }
        function K(e, t, a) {
            for (var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1, i = 0; i < e.length; i++) {
                var r = e[i];
                if (r.data = null === r.data ? 0 : r.data, "auto" == a.pointer.color) {
                    for (var o = 0; o < t.length; o++) if (r.data <= t[o].value) {
                        r.color = t[o].color;
                        break;
                    }
                } else r.color = a.pointer.color;
                var s = void 0;
                s = a.endAngle < a.startAngle ? 2 + a.endAngle - a.startAngle : a.startAngle - a.endAngle, 
                r._endAngle_ = s * r.data + a.startAngle, r._oldAngle_ = a.oldAngle, a.oldAngle < a.endAngle && (r._oldAngle_ += 2), 
                r.data >= a.oldData ? r._proportion_ = (r._endAngle_ - r._oldAngle_) * n + a.oldAngle : r._proportion_ = r._oldAngle_ - (r._oldAngle_ - r._endAngle_) * n, 
                r._proportion_ >= 2 && (r._proportion_ = r._proportion_ % 2);
            }
            return e;
        }
        function G(e, t, a, n) {
            e = z(e);
            for (var i = 0, r = 0; r < e.length; r++) {
                var o = e[r], s = o.formatter ? o.formatter(+o._proportion_.toFixed(2)) : l.toFixed(100 * o._proportion_) + "%";
                i = Math.max(i, m(s, o.textSize * n.pix || t.fontSize, a));
            }
            return i;
        }
        function H(e, t, a, n, i, r) {
            return e.map(function(e) {
                if (null === e) return null;
                var i = 0, o = 0;
                return "mix" == r.type ? (i = r.extra.mix.column.seriesGap * r.pix || 0, o = r.extra.mix.column.categoryGap * r.pix || 0) : (i = r.extra.column.seriesGap * r.pix || 0, 
                o = r.extra.column.categoryGap * r.pix || 0), i = Math.min(i, t / a), o = Math.min(o, t / a), 
                e.width = Math.ceil((t - 2 * o - i * (a - 1)) / a), r.extra.mix && r.extra.mix.column.width && +r.extra.mix.column.width > 0 && (e.width = Math.min(e.width, +r.extra.mix.column.width * r.pix)), 
                r.extra.column && r.extra.column.width && +r.extra.column.width > 0 && (e.width = Math.min(e.width, +r.extra.column.width * r.pix)), 
                e.width <= 0 && (e.width = 1), e.x += (n + .5 - a / 2) * (e.width + i), e;
            });
        }
        function J(e, t, a, n, i, r) {
            return e.map(function(e) {
                if (null === e) return null;
                var i = 0, o = 0;
                return i = r.extra.bar.seriesGap * r.pix || 0, o = r.extra.bar.categoryGap * r.pix || 0, 
                i = Math.min(i, t / a), o = Math.min(o, t / a), e.width = Math.ceil((t - 2 * o - i * (a - 1)) / a), 
                r.extra.bar && r.extra.bar.width && +r.extra.bar.width > 0 && (e.width = Math.min(e.width, +r.extra.bar.width * r.pix)), 
                e.width <= 0 && (e.width = 1), e.y += (n + .5 - a / 2) * (e.width + i), e;
            });
        }
        function $(e, t, a, n, i, r, o) {
            var s = r.extra.column.categoryGap * r.pix || 0;
            return e.map(function(e) {
                return null === e ? null : (e.width = t - 2 * s, r.extra.column && r.extra.column.width && +r.extra.column.width > 0 && (e.width = Math.min(e.width, +r.extra.column.width * r.pix)), 
                n > 0 && (e.width -= o), e);
            });
        }
        function X(e, t, a, n, i, r, o) {
            var s = r.extra.column.categoryGap * r.pix || 0;
            return e.map(function(e, a) {
                return null === e ? null : (e.width = Math.ceil(t - 2 * s), r.extra.column && r.extra.column.width && +r.extra.column.width > 0 && (e.width = Math.min(e.width, +r.extra.column.width * r.pix)), 
                e.width <= 0 && (e.width = 1), e);
            });
        }
        function V(e, t, a, n, i, r, o) {
            var s = r.extra.bar.categoryGap * r.pix || 0;
            return e.map(function(e, a) {
                return null === e ? null : (e.width = Math.ceil(t - 2 * s), r.extra.bar && r.extra.bar.width && +r.extra.bar.width > 0 && (e.width = Math.min(e.width, +r.extra.bar.width * r.pix)), 
                e.width <= 0 && (e.width = 1), e);
            });
        }
        function Y(e, t, a) {
            var n = t.width - t.area[1] - t.area[3], i = t.enableScroll ? Math.min(t.xAxis.itemCount, e.length) : e.length;
            ("line" == t.type || "area" == t.type || "scatter" == t.type || "bubble" == t.type || "bar" == t.type) && i > 1 && "justify" == t.xAxis.boundaryGap && (i -= 1);
            var r = 0;
            "mount" == t.type && t.extra && t.extra.mount && t.extra.mount.widthRatio && t.extra.mount.widthRatio > 1 && (t.extra.mount.widthRatio > 2 && (t.extra.mount.widthRatio = 2), 
            i += r = t.extra.mount.widthRatio - 1);
            var o = n / i, s = [], l = t.area[3], c = t.width - t.area[1];
            return e.forEach(function(e, t) {
                s.push(l + r / 2 * o + t * o);
            }), "justify" !== t.xAxis.boundaryGap && (!0 === t.enableScroll ? s.push(l + r * o + e.length * o) : s.push(c)), 
            {
                xAxisPoints: s,
                startX: l,
                endX: c,
                eachSpacing: o
            };
        }
        function Q(e, t, a, n, i, r, o) {
            var s = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, l = [], c = r.height - r.area[0] - r.area[2];
            return e.forEach(function(e, o) {
                if (null === e) l.push(null); else {
                    var u = [];
                    e.forEach(function(e, l) {
                        var h = {};
                        h.x = n[o] + Math.round(i / 2);
                        var d = e.value || e, p = c * (d - t) / (a - t);
                        p *= s, h.y = r.height - Math.round(p) - r.area[2], u.push(h);
                    }), l.push(u);
                }
            }), l;
        }
        function Z(e, t, a, n, i, o, s) {
            var l = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, c = "center";
            "line" != o.type && "area" != o.type && "scatter" != o.type && "bubble" != o.type || (c = o.xAxis.boundaryGap);
            var u = [], h = o.height - o.area[0] - o.area[2], d = o.width - o.area[1] - o.area[3];
            return e.forEach(function(e, s) {
                if (null === e) u.push(null); else {
                    var p = {};
                    p.color = e.color, p.x = n[s];
                    var f, g, x, y = e;
                    "object" === (0, r.default)(e) && null !== e && (e.constructor.toString().indexOf("Array") > -1 ? (g = (f = [].concat(o.chartData.xAxisData.ranges)).shift(), 
                    x = f.pop(), y = e[1], p.x = o.area[3] + d * (e[0] - g) / (x - g), "bubble" == o.type && (p.r = e[2], 
                    p.t = e[3])) : y = e.value), "center" == c && (p.x += i / 2);
                    var v = h * (y - t) / (a - t);
                    v *= l, p.y = o.height - v - o.area[2], u.push(p);
                }
            }), u;
        }
        function ee(e, t, a, n, i, o, s, l, c) {
            c = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 1;
            var u = o.xAxis.boundaryGap, h = [], d = o.height - o.area[0] - o.area[2], p = o.width - o.area[1] - o.area[3];
            return e.forEach(function(e, s) {
                if (null === e) h.push(null); else {
                    var f = {};
                    if (f.color = e.color, "vertical" == l.animation) {
                        f.x = n[s];
                        var g, x, y, v = e;
                        "object" === (0, r.default)(e) && null !== e && (e.constructor.toString().indexOf("Array") > -1 ? (x = (g = [].concat(o.chartData.xAxisData.ranges)).shift(), 
                        y = g.pop(), v = e[1], f.x = o.area[3] + p * (e[0] - x) / (y - x)) : v = e.value), 
                        "center" == u && (f.x += i / 2);
                        var m = d * (v - t) / (a - t);
                        m *= c, f.y = o.height - m - o.area[2], h.push(f);
                    } else f.x = n[0] + i * s * c, v = e, "center" == u && (f.x += i / 2), m = d * (v - t) / (a - t), 
                    f.y = o.height - m - o.area[2], h.push(f);
                }
            }), h;
        }
        function te(e, t, a, n, i, o, s, l, c) {
            c = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 1;
            var u = [], h = o.height - o.area[0] - o.area[2], d = o.width - o.area[1] - o.area[3];
            return e.forEach(function(e, s) {
                if (null === e) u.push(null); else {
                    var l = {};
                    l.color = e.color, l.x = n[s];
                    var p, f, g, x = e;
                    "object" === (0, r.default)(e) && null !== e && (e.constructor.toString().indexOf("Array") > -1 ? (f = (p = [].concat(o.chartData.xAxisData.ranges)).shift(), 
                    g = p.pop(), x = e[1], l.x = o.area[3] + d * (e[0] - f) / (g - f)) : x = e.value), 
                    l.x += i / 2;
                    var y = h * (x * c - t) / (a - t);
                    l.y = o.height - y - o.area[2], u.push(l);
                }
            }), u;
        }
        function ae(e, t, a, n, i, r, o, s) {
            var l = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 1, c = [], u = r.height - r.area[0] - r.area[2], h = (r.width, 
            r.area[1], r.area[3], i * o.widthRatio);
            return e.forEach(function(e, o) {
                if (null === e) c.push(null); else {
                    var s = {};
                    s.color = e.color, s.x = n[o], s.x += i / 2;
                    var d = e.data, p = u * (d * l - t) / (a - t);
                    s.y = r.height - p - r.area[2], s.value = d, s.width = h, c.push(s);
                }
            }), c;
        }
        function ne(e, t, a, n, i, o, s) {
            var l = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, c = [], u = (o.height, 
            o.area[0], o.area[2], o.width - o.area[1] - o.area[3]);
            return e.forEach(function(e, i) {
                if (null === e) c.push(null); else {
                    var s = {};
                    s.color = e.color, s.y = n[i];
                    var h = e;
                    "object" === (0, r.default)(e) && null !== e && (h = e.value);
                    var d = u * (h - t) / (a - t);
                    d *= l, s.height = d, s.value = h, s.x = d + o.area[3], c.push(s);
                }
            }), c;
        }
        function ie(e, t, a, n, i, o, s, l, c) {
            var u = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 1, h = [], d = o.height - o.area[0] - o.area[2];
            return e.forEach(function(e, s) {
                if (null === e) h.push(null); else {
                    var p = {};
                    if (p.color = e.color, p.x = n[s] + Math.round(i / 2), l > 0) {
                        for (var f = 0, g = 0; g <= l; g++) f += c[g].data[s];
                        var x = d * (f - t) / (a - t), y = d * (f - e - t) / (a - t);
                    } else f = e, "object" === (0, r.default)(e) && null !== e && (f = e.value), x = d * (f - t) / (a - t), 
                    y = 0;
                    var v = y;
                    x *= u, v *= u, p.y = o.height - Math.round(x) - o.area[2], p.y0 = o.height - Math.round(v) - o.area[2], 
                    h.push(p);
                }
            }), h;
        }
        function re(e, t, a, n, i, o, s, l, c) {
            var u = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 1, h = [], d = o.width - o.area[1] - o.area[3];
            return e.forEach(function(e, i) {
                if (null === e) h.push(null); else {
                    var s = {};
                    if (s.color = e.color, s.y = n[i], l > 0) {
                        for (var p = 0, f = 0; f <= l; f++) p += c[f].data[i];
                        var g = d * (p - t) / (a - t), x = d * (p - e - t) / (a - t);
                    } else p = e, "object" === (0, r.default)(e) && null !== e && (p = e.value), g = d * (p - t) / (a - t), 
                    x = 0;
                    var y = x;
                    g *= u, y *= u, s.height = g - y, s.x = o.area[3] + g, s.x0 = o.area[3] + y, h.push(s);
                }
            }), h;
        }
        function oe(e, t, a, n, i) {
            var o;
            o = "stack" == n ? T(e, t.categories.length) : b(e);
            var s = [];
            (o = o.filter(function(e) {
                return "object" === (0, r.default)(e) && null !== e ? e.constructor.toString().indexOf("Array") > -1 ? null !== e : null !== e.value : null !== e;
            })).map(function(e) {
                "object" === (0, r.default)(e) ? e.constructor.toString().indexOf("Array") > -1 ? "candle" == t.type ? e.map(function(e) {
                    s.push(e);
                }) : s.push(e[1]) : s.push(e.value) : s.push(e);
            });
            var l = i.min || 0, c = i.max || 0;
            s.length > 0 && (l = Math.min.apply(this, s), c = Math.max.apply(this, s)), l === c && (0 == c ? c = 10 : l = 0);
            for (var u = v(l, c), h = void 0 === i.min || null === i.min ? u.minRange : i.min, d = ((void 0 === i.max || null === i.max ? u.maxRange : i.max) - h) / t.yAxis.splitNumber, p = [], f = 0; f <= t.yAxis.splitNumber; f++) p.push(h + d * f);
            return p.reverse();
        }
        function se(e, t, a, n) {
            var i = s({}, {
                type: ""
            }, t.extra.column), r = t.yAxis.data.length, o = new Array(r);
            if (r > 0) {
                for (var c = 0; c < r; c++) {
                    o[c] = [];
                    for (var u = 0; u < e.length; u++) e[u].index == c && o[c].push(e[u]);
                }
                for (var h = new Array(r), d = new Array(r), p = new Array(r), f = function(e) {
                    var r = t.yAxis.data[e];
                    1 == t.yAxis.disabled && (r.disabled = !0), "categories" === r.type ? (r.formatter || (r.formatter = function(e, t, a) {
                        return e + (r.unit || "");
                    }), r.categories = r.categories || t.categories, h[e] = r.categories) : (r.formatter || (r.formatter = function(e, t, a) {
                        return l.toFixed(e, r.tofix || 0) + (r.unit || "");
                    }), h[e] = oe(o[e], t, 0, i.type, r));
                    var s = r.fontSize * t.pix || a.fontSize;
                    p[e] = {
                        position: r.position ? r.position : "left",
                        width: 0
                    }, d[e] = h[e].map(function(a, i) {
                        return a = r.formatter(a, i, t), p[e].width = Math.max(p[e].width, m(a, s, n) + 5), 
                        a;
                    });
                    var c = r.calibration ? 4 * t.pix : 0;
                    p[e].width += c + 3 * t.pix, !0 === r.disabled && (p[e].width = 0);
                }, g = 0; g < r; g++) f(g);
            } else {
                h = new Array(1), d = new Array(1), p = new Array(1), "bar" === t.type ? (h[0] = t.categories, 
                t.yAxis.formatter || (t.yAxis.formatter = function(e, t, a) {
                    return e + (a.yAxis.unit || "");
                })) : (t.yAxis.formatter || (t.yAxis.formatter = function(e, t, a) {
                    return e.toFixed(a.yAxis.tofix) + (a.yAxis.unit || "");
                }), h[0] = oe(e, t, 0, i.type, {})), p[0] = {
                    position: "left",
                    width: 0
                };
                var x = t.yAxis.fontSize * t.pix || a.fontSize;
                d[0] = h[0].map(function(e, a) {
                    return e = t.yAxis.formatter(e, a, t), p[0].width = Math.max(p[0].width, m(e, x, n) + 5), 
                    e;
                }), p[0].width += 3 * t.pix, !0 === t.yAxis.disabled ? (p[0] = {
                    position: "left",
                    width: 0
                }, t.yAxis.data[0] = {
                    disabled: !0
                }) : (t.yAxis.data[0] = {
                    disabled: !1,
                    position: "left",
                    max: t.yAxis.max,
                    min: t.yAxis.min,
                    formatter: t.yAxis.formatter
                }, "bar" === t.type && (t.yAxis.data[0].categories = t.categories, t.yAxis.data[0].type = "categories"));
            }
            return {
                rangesFormat: d,
                ranges: h,
                yAxisWidth: p
            };
        }
        function le(e, t) {
            !0 !== t.rotateLock ? (e.translate(t.height, 0), e.rotate(90 * Math.PI / 180)) : !0 !== t._rotate_ && (e.translate(t.height, 0), 
            e.rotate(90 * Math.PI / 180), t._rotate_ = !0);
        }
        function ce(e, t, a, n, i) {
            if (n.beginPath(), "hollow" == i.dataPointShapeType ? (n.setStrokeStyle(t), n.setFillStyle(i.background), 
            n.setLineWidth(2 * i.pix)) : (n.setStrokeStyle("#ffffff"), n.setFillStyle(t), n.setLineWidth(1 * i.pix)), 
            "diamond" === a) e.forEach(function(e, t) {
                null !== e && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y), n.lineTo(e.x, e.y + 4.5), 
                n.lineTo(e.x + 4.5, e.y), n.lineTo(e.x, e.y - 4.5));
            }); else if ("circle" === a) e.forEach(function(e, t) {
                null !== e && (n.moveTo(e.x + 2.5 * i.pix, e.y), n.arc(e.x, e.y, 3 * i.pix, 0, 2 * Math.PI, !1));
            }); else if ("square" === a) e.forEach(function(e, t) {
                null !== e && (n.moveTo(e.x - 3.5, e.y - 3.5), n.rect(e.x - 3.5, e.y - 3.5, 7, 7));
            }); else if ("triangle" === a) e.forEach(function(e, t) {
                null !== e && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y + 4.5), n.lineTo(e.x + 4.5, e.y + 4.5), 
                n.lineTo(e.x, e.y - 4.5));
            }); else if ("none" === a) return;
            n.closePath(), n.fill(), n.stroke();
        }
        function ue(e, t, a, n, i, r, o) {
            if (i.tooltip && !(i.tooltip.group.length > 0 && 0 == i.tooltip.group.includes(o))) {
                var s = "number" == typeof i.tooltip.index ? i.tooltip.index : i.tooltip.index[i.tooltip.group.indexOf(o)];
                if (n.beginPath(), "hollow" == r.activeType ? (n.setStrokeStyle(t), n.setFillStyle(i.background), 
                n.setLineWidth(2 * i.pix)) : (n.setStrokeStyle("#ffffff"), n.setFillStyle(t), n.setLineWidth(1 * i.pix)), 
                "diamond" === a) e.forEach(function(e, t) {
                    null !== e && s == t && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y), n.lineTo(e.x, e.y + 4.5), 
                    n.lineTo(e.x + 4.5, e.y), n.lineTo(e.x, e.y - 4.5));
                }); else if ("circle" === a) e.forEach(function(e, t) {
                    null !== e && s == t && (n.moveTo(e.x + 2.5 * i.pix, e.y), n.arc(e.x, e.y, 3 * i.pix, 0, 2 * Math.PI, !1));
                }); else if ("square" === a) e.forEach(function(e, t) {
                    null !== e && s == t && (n.moveTo(e.x - 3.5, e.y - 3.5), n.rect(e.x - 3.5, e.y - 3.5, 7, 7));
                }); else if ("triangle" === a) e.forEach(function(e, t) {
                    null !== e && s == t && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y + 4.5), 
                    n.lineTo(e.x + 4.5, e.y + 4.5), n.lineTo(e.x, e.y - 4.5));
                }); else if ("none" === a) return;
                n.closePath(), n.fill(), n.stroke();
            }
        }
        function he(e, t, a, n) {
            var i = e.title.fontSize || t.titleFontSize, r = e.subtitle.fontSize || t.subtitleFontSize, o = e.title.name || "", s = e.subtitle.name || "", l = e.title.color || e.fontColor, c = e.subtitle.color || e.fontColor, u = o ? i : 0, h = s ? r : 0;
            if (s) {
                var d = m(s, r * e.pix, a), p = n.x - d / 2 + (e.subtitle.offsetX || 0) * e.pix, f = n.y + r * e.pix / 2 + (e.subtitle.offsetY || 0) * e.pix;
                o && (f += (u * e.pix + 5) / 2), a.beginPath(), a.setFontSize(r * e.pix), a.setFillStyle(c), 
                a.fillText(s, p, f), a.closePath(), a.stroke();
            }
            if (o) {
                var g = m(o, i * e.pix, a), x = n.x - g / 2 + (e.title.offsetX || 0), y = n.y + i * e.pix / 2 + (e.title.offsetY || 0) * e.pix;
                s && (y -= (h * e.pix + 5) / 2), a.beginPath(), a.setFontSize(i * e.pix), a.setFillStyle(l), 
                a.fillText(o, x, y), a.closePath(), a.stroke();
            }
        }
        function de(e, t, a, n, i) {
            var o = t.data, s = t.textOffset ? t.textOffset : 0;
            e.forEach(function(e, l) {
                if (null !== e) {
                    n.beginPath();
                    var c = t.textSize ? t.textSize * i.pix : a.fontSize;
                    n.setFontSize(c), n.setFillStyle(t.textColor || i.fontColor);
                    var u = o[l];
                    "object" === (0, r.default)(o[l]) && null !== o[l] && (u = o[l].constructor.toString().indexOf("Array") > -1 ? o[l][1] : o[l].value);
                    var h = t.formatter ? t.formatter(u, l, t, i) : u;
                    n.setTextAlign("center"), n.fillText(String(h), e.x, e.y - 4 + s * i.pix), n.closePath(), 
                    n.stroke(), n.setTextAlign("left");
                }
            });
        }
        function pe(e, t, a, n, i) {
            var o = t.data, s = t.textOffset ? t.textOffset : 0, l = i.extra.column.labelPosition;
            e.forEach(function(e, c) {
                if (null !== e) {
                    n.beginPath();
                    var u = t.textSize ? t.textSize * i.pix : a.fontSize;
                    n.setFontSize(u), n.setFillStyle(t.textColor || i.fontColor);
                    var h = o[c];
                    "object" === (0, r.default)(o[c]) && null !== o[c] && (h = o[c].constructor.toString().indexOf("Array") > -1 ? o[c][1] : o[c].value);
                    var d = t.formatter ? t.formatter(h, c, t, i) : h;
                    n.setTextAlign("center");
                    var p = e.y - 4 * i.pix + s * i.pix;
                    e.y > t.zeroPoints && (p = e.y + s * i.pix + u), "insideTop" == l && (p = e.y + u + s * i.pix, 
                    e.y > t.zeroPoints && (p = e.y - s * i.pix - 4 * i.pix)), "center" == l && (p = e.y + s * i.pix + (i.height - i.area[2] - e.y + u) / 2, 
                    t.zeroPoints < i.height - i.area[2] && (p = e.y + s * i.pix + (t.zeroPoints - e.y + u) / 2), 
                    e.y > t.zeroPoints && (p = e.y - s * i.pix - (e.y - t.zeroPoints - u) / 2), "stack" == i.extra.column.type && (p = e.y + s * i.pix + (e.y0 - e.y + u) / 2)), 
                    "bottom" == l && (p = i.height - i.area[2] + s * i.pix - 4 * i.pix, t.zeroPoints < i.height - i.area[2] && (p = t.zeroPoints + s * i.pix - 4 * i.pix), 
                    e.y > t.zeroPoints && (p = t.zeroPoints - s * i.pix + u + 2 * i.pix), "stack" == i.extra.column.type && (p = e.y0 + s * i.pix - 4 * i.pix)), 
                    n.fillText(String(d), e.x, p), n.closePath(), n.stroke(), n.setTextAlign("left");
                }
            });
        }
        function fe(e, t, a, n, i, r) {
            t.data;
            var o = t.textOffset ? t.textOffset : 0;
            i.extra.mount.labelPosition, e.forEach(function(e, s) {
                if (null !== e) {
                    n.beginPath();
                    var l = t[s].textSize ? t[s].textSize * i.pix : a.fontSize;
                    n.setFontSize(l), n.setFillStyle(t[s].textColor || i.fontColor);
                    var c = e.value, u = t[s].formatter ? t[s].formatter(c, s, t, i) : c;
                    n.setTextAlign("center");
                    var h = e.y - 4 * i.pix + o * i.pix;
                    e.y > r && (h = e.y + o * i.pix + l), n.fillText(String(u), e.x, h), n.closePath(), 
                    n.stroke(), n.setTextAlign("left");
                }
            });
        }
        function ge(e, t, a, n, i) {
            var o = t.data;
            t.textOffset && t.textOffset, e.forEach(function(e, s) {
                if (null !== e) {
                    n.beginPath();
                    var l = t.textSize ? t.textSize * i.pix : a.fontSize;
                    n.setFontSize(l), n.setFillStyle(t.textColor || i.fontColor);
                    var c = o[s];
                    "object" === (0, r.default)(o[s]) && null !== o[s] && (c = o[s].value);
                    var u = t.formatter ? t.formatter(c, s, t, i) : c;
                    n.setTextAlign("left"), n.fillText(String(u), e.x + 4 * i.pix, e.y + l / 2 - 3), 
                    n.closePath(), n.stroke();
                }
            });
        }
        function xe(e, t, a, n, i, r) {
            t = (t -= e.width / 2 + e.labelOffset * n.pix) < 10 ? 10 : t;
            for (var o = (e.endAngle < e.startAngle ? 2 + e.endAngle - e.startAngle : e.startAngle - e.endAngle) / e.splitLine.splitNumber, s = (e.endNumber - e.startNumber) / e.splitLine.splitNumber, l = e.startAngle, c = e.startNumber, u = 0; u < e.splitLine.splitNumber + 1; u++) {
                var h = {
                    x: t * Math.cos(l * Math.PI),
                    y: t * Math.sin(l * Math.PI)
                }, d = e.formatter ? e.formatter(c, u, n) : c;
                h.x += a.x - m(d, i.fontSize, r) / 2, h.y += a.y;
                var p = h.x, f = h.y;
                r.beginPath(), r.setFontSize(i.fontSize), r.setFillStyle(e.labelColor || n.fontColor), 
                r.fillText(d, p, f + i.fontSize / 2), r.closePath(), r.stroke(), (l += o) >= 2 && (l %= 2), 
                c += s;
            }
        }
        function ye(e, t, a, n, i, r) {
            var o = n.extra.radar || {};
            e.forEach(function(e, s) {
                if (!0 === o.labelPointShow && "" !== n.categories[s]) {
                    var c = {
                        x: t * Math.cos(e),
                        y: t * Math.sin(e)
                    }, u = f(c.x, c.y, a);
                    r.setFillStyle(o.labelPointColor), r.beginPath(), r.arc(u.x, u.y, o.labelPointRadius * n.pix, 0, 2 * Math.PI, !1), 
                    r.closePath(), r.fill();
                }
                if (!0 === o.labelShow) {
                    var h = {
                        x: (t + i.radarLabelTextMargin * n.pix) * Math.cos(e),
                        y: (t + i.radarLabelTextMargin * n.pix) * Math.sin(e)
                    }, d = f(h.x, h.y, a), p = d.x, g = d.y;
                    l.approximatelyEqual(h.x, 0) ? p -= m(n.categories[s] || "", i.fontSize, r) / 2 : h.x < 0 && (p -= m(n.categories[s] || "", i.fontSize, r)), 
                    r.beginPath(), r.setFontSize(i.fontSize), r.setFillStyle(o.labelColor || n.fontColor), 
                    r.fillText(n.categories[s] || "", p, g + i.fontSize / 2), r.closePath(), r.stroke();
                }
            });
        }
        function ve(e, t, a, n, i, r) {
            for (var o = a.pieChartLinePadding, s = [], c = null, u = e.map(function(a, n) {
                var i = a.formatter ? a.formatter(a, n, e, t) : l.toFixed(100 * a._proportion_.toFixed(4)) + "%";
                i = a.labelText ? a.labelText : i;
                var r = 2 * Math.PI - (a._start_ + 2 * Math.PI * a._proportion_ / 2);
                return a._rose_proportion_ && (r = 2 * Math.PI - (a._start_ + 2 * Math.PI * a._rose_proportion_ / 2)), 
                {
                    arc: r,
                    text: i,
                    color: a.color,
                    radius: a._radius_,
                    textColor: a.textColor,
                    textSize: a.textSize,
                    labelShow: a.labelShow
                };
            }), h = 0; h < u.length; h++) {
                var d = u[h], p = Math.cos(d.arc) * (d.radius + o), x = Math.sin(d.arc) * (d.radius + o), y = Math.cos(d.arc) * d.radius, v = Math.sin(d.arc) * d.radius, b = p >= 0 ? p + a.pieChartTextPadding : p - a.pieChartTextPadding, T = x, w = m(d.text, d.textSize * t.pix || a.fontSize, n), S = T;
                c && l.isSameXCoordinateArea(c.start, {
                    x: b
                }) && (S = b > 0 ? Math.min(T, c.start.y) : p < 0 || T > 0 ? Math.max(T, c.start.y) : Math.min(T, c.start.y)), 
                b < 0 && (b -= w), c = g({
                    lineStart: {
                        x: y,
                        y: v
                    },
                    lineEnd: {
                        x: p,
                        y: x
                    },
                    start: {
                        x: b,
                        y: S
                    },
                    width: w,
                    height: a.fontSize,
                    text: d.text,
                    color: d.color,
                    textColor: d.textColor,
                    textSize: d.textSize
                }, c), s.push(c);
            }
            for (var P = 0; P < s.length; P++) if (!1 !== u[P].labelShow) {
                var k = s[P], A = f(k.lineStart.x, k.lineStart.y, r), _ = f(k.lineEnd.x, k.lineEnd.y, r), C = f(k.start.x, k.start.y, r);
                n.setLineWidth(1 * t.pix), n.setFontSize(k.textSize * t.pix || a.fontSize), n.beginPath(), 
                n.setStrokeStyle(k.color), n.setFillStyle(k.color), n.moveTo(A.x, A.y);
                var D = k.start.x < 0 ? C.x + k.width : C.x, B = k.start.x < 0 ? C.x - 5 : C.x + 5;
                n.quadraticCurveTo(_.x, _.y, D, C.y), n.moveTo(A.x, A.y), n.stroke(), n.closePath(), 
                n.beginPath(), n.moveTo(C.x + k.width, C.y), n.arc(D, C.y, 2 * t.pix, 0, 2 * Math.PI), 
                n.closePath(), n.fill(), n.beginPath(), n.setFontSize(k.textSize * t.pix || a.fontSize), 
                n.setFillStyle(k.textColor || t.fontColor), n.fillText(k.text, B, C.y + 3), n.closePath(), 
                n.stroke(), n.closePath();
            }
        }
        function me(e, t, a) {
            for (var n = s({}, {
                type: "solid",
                dashLength: 4,
                data: []
            }, e.extra.markLine), i = e.area[3], r = e.width - e.area[1], o = function(e, t) {
                for (var a, n, i = t.height - t.area[0] - t.area[2], r = 0; r < e.length; r++) {
                    e[r].yAxisIndex = e[r].yAxisIndex ? e[r].yAxisIndex : 0;
                    var o = [].concat(t.chartData.yAxisData.ranges[e[r].yAxisIndex]);
                    a = o.pop(), n = o.shift();
                    var s = i * (e[r].value - a) / (n - a);
                    e[r].y = t.height - Math.round(s) - t.area[2];
                }
                return e;
            }(n.data, e), l = 0; l < o.length; l++) {
                var u = s({}, {
                    lineColor: "#DE4A42",
                    showLabel: !1,
                    labelFontSize: 13,
                    labelPadding: 6,
                    labelFontColor: "#666666",
                    labelBgColor: "#DFE8FF",
                    labelBgOpacity: .8,
                    labelAlign: "left",
                    labelOffsetX: 0,
                    labelOffsetY: 0
                }, o[l]);
                if ("dash" == n.type && a.setLineDash([ n.dashLength, n.dashLength ]), a.setStrokeStyle(u.lineColor), 
                a.setLineWidth(1 * e.pix), a.beginPath(), a.moveTo(i, u.y), a.lineTo(r, u.y), a.stroke(), 
                a.setLineDash([]), u.showLabel) {
                    var h = u.labelFontSize * e.pix, d = u.labelText ? u.labelText : u.value;
                    a.setFontSize(h);
                    var p = m(d, h, a) + u.labelPadding * e.pix * 2, f = "left" == u.labelAlign ? e.area[3] - p : e.width - e.area[1];
                    f += u.labelOffsetX;
                    var g = u.y - .5 * h - u.labelPadding * e.pix;
                    g += u.labelOffsetY;
                    var x = f + u.labelPadding * e.pix;
                    u.y, a.setFillStyle(c(u.labelBgColor, u.labelBgOpacity)), a.setStrokeStyle(u.labelBgColor), 
                    a.setLineWidth(1 * e.pix), a.beginPath(), a.rect(f, g, p, h + 2 * u.labelPadding * e.pix), 
                    a.closePath(), a.stroke(), a.fill(), a.setFontSize(h), a.setTextAlign("left"), a.setFillStyle(u.labelFontColor), 
                    a.fillText(String(d), x, g + h + u.labelPadding * e.pix / 2), a.stroke(), a.setTextAlign("left");
                }
            }
        }
        function be(e, t, a, n, i) {
            var r = s({}, {
                gridType: "solid",
                dashLength: 4
            }, e.extra.tooltip), o = e.area[3], l = e.width - e.area[1];
            if ("dash" == r.gridType && a.setLineDash([ r.dashLength, r.dashLength ]), a.setStrokeStyle(r.gridColor || "#cccccc"), 
            a.setLineWidth(1 * e.pix), a.beginPath(), a.moveTo(o, e.tooltip.offset.y), a.lineTo(l, e.tooltip.offset.y), 
            a.stroke(), a.setLineDash([]), r.yAxisLabel) for (var u = r.boxPadding * e.pix, h = function(e, t, a, n, i) {
                for (var r = [].concat(a.chartData.yAxisData.ranges), o = a.height - a.area[0] - a.area[2], s = a.area[0], l = [], c = 0; c < r.length; c++) {
                    var u = Math.max.apply(this, r[c]), h = u - (u - Math.min.apply(this, r[c])) * (e - s) / o;
                    h = a.yAxis.data && a.yAxis.data[c].formatter ? a.yAxis.data[c].formatter(h, c, a) : h.toFixed(0), 
                    l.push(String(h));
                }
                return l;
            }(e.tooltip.offset.y, e.series, e), d = e.chartData.yAxisData.yAxisWidth, p = e.area[3], f = e.width - e.area[1], g = 0; g < h.length; g++) {
                a.setFontSize(r.fontSize * e.pix);
                var x, y = m(h[g], r.fontSize * e.pix, a), v = void 0, b = void 0;
                "left" == d[g].position ? (v = p - (y + 2 * u) - 2 * e.pix, b = Math.max(v, v + y + 2 * u)) : (v = f + 2 * e.pix, 
                b = Math.max(v + d[g].width, v + y + 2 * u));
                var T = v + ((x = b - v) - y) / 2, w = e.tooltip.offset.y;
                a.beginPath(), a.setFillStyle(c(r.labelBgColor || t.toolTipBackground, r.labelBgOpacity || t.toolTipOpacity)), 
                a.setStrokeStyle(r.labelBgColor || t.toolTipBackground), a.setLineWidth(1 * e.pix), 
                a.rect(v, w - .5 * t.fontSize - u, x, t.fontSize + 2 * u), a.closePath(), a.stroke(), 
                a.fill(), a.beginPath(), a.setFontSize(t.fontSize), a.setFillStyle(r.labelFontColor || e.fontColor), 
                a.fillText(h[g], T, w + .5 * t.fontSize), a.closePath(), a.stroke(), "left" == d[g].position ? p -= d[g].width + e.yAxis.padding * e.pix : f += d[g].width + e.yAxis.padding * e.pix;
            }
        }
        function Te(e, t, a, n, i) {
            var r = s({}, {
                activeBgColor: "#000000",
                activeBgOpacity: .08,
                activeWidth: i
            }, t.extra.column);
            r.activeWidth = r.activeWidth > i ? i : r.activeWidth;
            var o = t.area[0], l = t.height - t.area[2];
            n.beginPath(), n.setFillStyle(c(r.activeBgColor, r.activeBgOpacity)), n.rect(e - r.activeWidth / 2, o, r.activeWidth, l - o), 
            n.closePath(), n.fill(), n.setFillStyle("#FFFFFF");
        }
        function we(e, t, a, n, i) {
            var r = s({}, {
                activeBgColor: "#000000",
                activeBgOpacity: .08
            }, t.extra.bar), o = t.area[3], l = t.width - t.area[1];
            n.beginPath(), n.setFillStyle(c(r.activeBgColor, r.activeBgOpacity)), n.rect(o, e - i / 2, l - o, i), 
            n.closePath(), n.fill(), n.setFillStyle("#FFFFFF");
        }
        function Se(e, t, a, n, i, r, o) {
            var l = s({}, {
                showBox: !0,
                showArrow: !0,
                showCategory: !1,
                bgColor: "#000000",
                bgOpacity: .7,
                borderColor: "#000000",
                borderWidth: 0,
                borderRadius: 0,
                borderOpacity: .7,
                boxPadding: 3,
                fontColor: "#FFFFFF",
                fontSize: 13,
                lineHeight: 20,
                legendShow: !0,
                legendShape: "auto",
                splitLine: !0
            }, a.extra.tooltip);
            1 == l.showCategory && a.categories && e.unshift({
                text: a.categories[a.tooltip.index],
                color: null
            });
            var u = l.fontSize * a.pix, h = l.lineHeight * a.pix, d = l.boxPadding * a.pix, p = u, f = 5 * a.pix;
            0 == l.legendShow && (p = 0, f = 0);
            var g = l.showArrow ? 8 * a.pix : 0, x = !1;
            "line" != a.type && "mount" != a.type && "area" != a.type && "candle" != a.type && "mix" != a.type || 1 == l.splitLine && function(e, t, a, n) {
                var i = t.extra.tooltip || {};
                i.gridType = null == i.gridType ? "solid" : i.gridType, i.dashLength = null == i.dashLength ? 4 : i.dashLength;
                var r = t.area[0], o = t.height - t.area[2];
                if ("dash" == i.gridType && n.setLineDash([ i.dashLength, i.dashLength ]), n.setStrokeStyle(i.gridColor || "#cccccc"), 
                n.setLineWidth(1 * t.pix), n.beginPath(), n.moveTo(e, r), n.lineTo(e, o), n.stroke(), 
                n.setLineDash([]), i.xAxisLabel) {
                    var s = t.categories[t.tooltip.index];
                    n.setFontSize(a.fontSize);
                    var l = m(s, a.fontSize, n), u = e - .5 * l, h = o + 2 * t.pix;
                    n.beginPath(), n.setFillStyle(c(i.labelBgColor || a.toolTipBackground, i.labelBgOpacity || a.toolTipOpacity)), 
                    n.setStrokeStyle(i.labelBgColor || a.toolTipBackground), n.setLineWidth(1 * t.pix), 
                    n.rect(u - i.boxPadding * t.pix, h, l + 2 * i.boxPadding * t.pix, a.fontSize + 2 * i.boxPadding * t.pix), 
                    n.closePath(), n.stroke(), n.fill(), n.beginPath(), n.setFontSize(a.fontSize), n.setFillStyle(i.labelFontColor || t.fontColor), 
                    n.fillText(String(s), u, h + i.boxPadding * t.pix + a.fontSize), n.closePath(), 
                    n.stroke();
                }
            }(a.tooltip.offset.x, a, n, i), (t = s({
                x: 0,
                y: 0
            }, t)).y -= 8 * a.pix;
            var y = e.map(function(e) {
                return m(e.text, u, i);
            }), v = p + f + 4 * d + Math.max.apply(null, y), b = 2 * d + e.length * h;
            if (0 != l.showBox) {
                t.x - Math.abs(a._scrollDistance_ || 0) + g + v > a.width && (x = !0), b + t.y > a.height && (t.y = a.height - b), 
                i.beginPath(), i.setFillStyle(c(l.bgColor, l.bgOpacity)), i.setLineWidth(l.borderWidth * a.pix), 
                i.setStrokeStyle(c(l.borderColor, l.borderOpacity));
                var T = l.borderRadius;
                x ? (v + g > a.width && (t.x = a.width + Math.abs(a._scrollDistance_ || 0) + g + (v - a.width)), 
                v > t.x && (t.x = a.width + Math.abs(a._scrollDistance_ || 0) + g + (v - a.width)), 
                l.showArrow && (i.moveTo(t.x, t.y + 10 * a.pix), i.lineTo(t.x - g, t.y + 10 * a.pix + 5 * a.pix)), 
                i.arc(t.x - g - T, t.y + b - T, T, 0, Math.PI / 2, !1), i.arc(t.x - g - Math.round(v) + T, t.y + b - T, T, Math.PI / 2, Math.PI, !1), 
                i.arc(t.x - g - Math.round(v) + T, t.y + T, T, -Math.PI, -Math.PI / 2, !1), i.arc(t.x - g - T, t.y + T, T, -Math.PI / 2, 0, !1), 
                l.showArrow && (i.lineTo(t.x - g, t.y + 10 * a.pix - 5 * a.pix), i.lineTo(t.x, t.y + 10 * a.pix))) : (l.showArrow && (i.moveTo(t.x, t.y + 10 * a.pix), 
                i.lineTo(t.x + g, t.y + 10 * a.pix - 5 * a.pix)), i.arc(t.x + g + T, t.y + T, T, -Math.PI, -Math.PI / 2, !1), 
                i.arc(t.x + g + Math.round(v) - T, t.y + T, T, -Math.PI / 2, 0, !1), i.arc(t.x + g + Math.round(v) - T, t.y + b - T, T, 0, Math.PI / 2, !1), 
                i.arc(t.x + g + T, t.y + b - T, T, Math.PI / 2, Math.PI, !1), l.showArrow && (i.lineTo(t.x + g, t.y + 10 * a.pix + 5 * a.pix), 
                i.lineTo(t.x, t.y + 10 * a.pix))), i.closePath(), i.fill(), l.borderWidth > 0 && i.stroke(), 
                l.legendShow && e.forEach(function(e, n) {
                    if (null !== e.color) {
                        i.beginPath(), i.setFillStyle(e.color);
                        var r = t.x + g + 2 * d, o = t.y + (h - u) / 2 + h * n + d + 1;
                        switch (x && (r = t.x - v - g + 2 * d), e.legendShape) {
                          case "line":
                            i.moveTo(r, o + .5 * p - 2 * a.pix), i.fillRect(r, o + .5 * p - 2 * a.pix, p, 4 * a.pix);
                            break;

                          case "triangle":
                            i.moveTo(r + 7.5 * a.pix, o + .5 * p - 5 * a.pix), i.lineTo(r + 2.5 * a.pix, o + .5 * p + 5 * a.pix), 
                            i.lineTo(r + 12.5 * a.pix, o + .5 * p + 5 * a.pix), i.lineTo(r + 7.5 * a.pix, o + .5 * p - 5 * a.pix);
                            break;

                          case "diamond":
                            i.moveTo(r + 7.5 * a.pix, o + .5 * p - 5 * a.pix), i.lineTo(r + 2.5 * a.pix, o + .5 * p), 
                            i.lineTo(r + 7.5 * a.pix, o + .5 * p + 5 * a.pix), i.lineTo(r + 12.5 * a.pix, o + .5 * p), 
                            i.lineTo(r + 7.5 * a.pix, o + .5 * p - 5 * a.pix);
                            break;

                          case "circle":
                            i.moveTo(r + 7.5 * a.pix, o + .5 * p), i.arc(r + 7.5 * a.pix, o + .5 * p, 5 * a.pix, 0, 2 * Math.PI);
                            break;

                          case "rect":
                            i.moveTo(r, o + .5 * p - 5 * a.pix), i.fillRect(r, o + .5 * p - 5 * a.pix, 15 * a.pix, 10 * a.pix);
                            break;

                          case "square":
                            i.moveTo(r + 2 * a.pix, o + .5 * p - 5 * a.pix), i.fillRect(r + 2 * a.pix, o + .5 * p - 5 * a.pix, 10 * a.pix, 10 * a.pix);
                            break;

                          default:
                            i.moveTo(r, o + .5 * p - 5 * a.pix), i.fillRect(r, o + .5 * p - 5 * a.pix, 15 * a.pix, 10 * a.pix);
                        }
                        i.closePath(), i.fill();
                    }
                }), e.forEach(function(e, a) {
                    var n = t.x + g + 2 * d + p + f;
                    x && (n = t.x - v - g + 2 * d + p + f);
                    var r = t.y + h * a + (h - u) / 2 - 1 + d + u;
                    i.beginPath(), i.setFontSize(u), i.setTextBaseline("normal"), i.setFillStyle(l.fontColor), 
                    i.fillText(e.text, n, r), i.closePath(), i.stroke();
                });
            }
        }
        function Pe(e, t, a, n) {
            var r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = s({}, {
                type: "group",
                width: u / 2,
                meterBorder: 4,
                meterFillColor: "#FFFFFF",
                barBorderCircle: !1,
                barBorderRadius: [],
                seriesGap: 2,
                linearType: "none",
                linearOpacity: 1,
                customColor: [],
                colorStop: 0,
                labelPosition: "outside"
            }, t.extra.column), d = [];
            n.save();
            var p = -2, f = l.length + 2;
            return t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            p = Math.floor(-t._scrollDistance_ / u) - 2, f = p + t.xAxis.itemCount + 4), t.tooltip && t.tooltip.textList && t.tooltip.textList.length && 1 === r && Te(t.tooltip.offset.x, t, 0, n, u), 
            h.customColor = y(h.linearType, h.customColor, e, a), e.forEach(function(o, s) {
                var g, x, y;
                x = (g = [].concat(t.chartData.yAxisData.ranges[o.index])).pop(), y = g.shift();
                var v = (t.height - t.area[0] - t.area[2]) * (0 - x) / (y - x), m = t.height - Math.round(v) - t.area[2];
                o.zeroPoints = m;
                var b = o.data;
                switch (h.type) {
                  case "group":
                    var T = te(b, x, y, l, u, t, a, m, r), w = ie(b, x, y, l, u, t, a, s, e, r);
                    d.push(w), T = H(T, u, e.length, s, 0, t);
                    for (var S = 0; S < T.length; S++) {
                        var P = T[S];
                        if (null !== P && S > p && S < f) {
                            var k = P.x - P.width / 2, A = t.height - P.y - t.area[2];
                            n.beginPath();
                            var _ = P.color || o.color, C = P.color || o.color;
                            if ("none" !== h.linearType) {
                                var D = n.createLinearGradient(k, P.y, k, m);
                                "opacity" == h.linearType ? (D.addColorStop(0, c(_, h.linearOpacity)), D.addColorStop(1, c(_, 1))) : (D.addColorStop(0, c(h.customColor[o.linearIndex], h.linearOpacity)), 
                                D.addColorStop(h.colorStop, c(h.customColor[o.linearIndex], h.linearOpacity)), D.addColorStop(1, c(_, 1))), 
                                _ = D;
                            }
                            if (h.barBorderRadius && 4 === h.barBorderRadius.length || !0 === h.barBorderCircle) {
                                var B = k, I = P.y > m ? m : P.y, R = P.width, L = Math.abs(m - P.y);
                                h.barBorderCircle && (h.barBorderRadius = [ R / 2, R / 2, 0, 0 ]), P.y > m && (h.barBorderRadius = [ 0, 0, R / 2, R / 2 ]);
                                var M = (0, i.default)(h.barBorderRadius, 4), F = M[0], O = M[1], E = M[2], z = M[3], N = Math.min(R / 2, L / 2);
                                F = (F = F > N ? N : F) < 0 ? 0 : F, O = (O = O > N ? N : O) < 0 ? 0 : O, E = (E = E > N ? N : E) < 0 ? 0 : E, 
                                z = (z = z > N ? N : z) < 0 ? 0 : z, n.arc(B + F, I + F, F, -Math.PI, -Math.PI / 2), 
                                n.arc(B + R - O, I + O, O, -Math.PI / 2, 0), n.arc(B + R - E, I + L - E, E, 0, Math.PI / 2), 
                                n.arc(B + z, I + L - z, z, Math.PI / 2, Math.PI);
                            } else n.moveTo(k, P.y), n.lineTo(k + P.width, P.y), n.lineTo(k + P.width, m), n.lineTo(k, m), 
                            n.lineTo(k, P.y), n.setLineWidth(1), n.setStrokeStyle(C);
                            n.setFillStyle(_), n.closePath(), n.fill();
                        }
                    }
                    break;

                  case "stack":
                    T = ie(b, x, y, l, u, t, a, s, e, r), d.push(T), T = X(T, u, e.length, 0, 0, t);
                    for (var j = 0; j < T.length; j++) {
                        var U = T[j];
                        if (null !== U && j > p && j < f) {
                            n.beginPath(), _ = U.color || o.color, k = U.x - U.width / 2 + 1, A = t.height - U.y - t.area[2];
                            var W = t.height - U.y0 - t.area[2];
                            s > 0 && (A -= W), n.setFillStyle(_), n.moveTo(k, U.y), n.fillRect(k, U.y, U.width, A), 
                            n.closePath(), n.fill();
                        }
                    }
                    break;

                  case "meter":
                    T = Z(b, x, y, l, u, t, a, r), d.push(T), T = $(T, u, e.length, s, 0, t, h.meterBorder);
                    for (var q = 0; q < T.length; q++) {
                        var K = T[q];
                        if (null !== K && q > p && q < f) {
                            if (n.beginPath(), 0 == s && h.meterBorder > 0 && (n.setStrokeStyle(o.color), n.setLineWidth(h.meterBorder * t.pix)), 
                            0 == s ? n.setFillStyle(h.meterFillColor) : n.setFillStyle(K.color || o.color), 
                            k = K.x - K.width / 2, A = t.height - K.y - t.area[2], h.barBorderRadius && 4 === h.barBorderRadius.length || !0 === h.barBorderCircle) {
                                var G = k, J = K.y, V = K.width, Y = m - K.y;
                                h.barBorderCircle && (h.barBorderRadius = [ V / 2, V / 2, 0, 0 ]);
                                var Q = (0, i.default)(h.barBorderRadius, 4), ee = Q[0], ae = Q[1], ne = Q[2], re = Q[3], oe = Math.min(V / 2, Y / 2);
                                ee = (ee = ee > oe ? oe : ee) < 0 ? 0 : ee, ae = (ae = ae > oe ? oe : ae) < 0 ? 0 : ae, 
                                ne = (ne = ne > oe ? oe : ne) < 0 ? 0 : ne, re = (re = re > oe ? oe : re) < 0 ? 0 : re, 
                                n.arc(G + ee, J + ee, ee, -Math.PI, -Math.PI / 2), n.arc(G + V - ae, J + ae, ae, -Math.PI / 2, 0), 
                                n.arc(G + V - ne, J + Y - ne, ne, 0, Math.PI / 2), n.arc(G + re, J + Y - re, re, Math.PI / 2, Math.PI), 
                                n.fill();
                            } else n.moveTo(k, K.y), n.lineTo(k + K.width, K.y), n.lineTo(k + K.width, m), n.lineTo(k, m), 
                            n.lineTo(k, K.y), n.fill();
                            0 == s && h.meterBorder > 0 && (n.closePath(), n.stroke());
                        }
                    }
                }
            }), !1 !== t.dataLabel && 1 === r && e.forEach(function(i, o) {
                var s, c, d;
                c = (s = [].concat(t.chartData.yAxisData.ranges[i.index])).pop(), d = s.shift();
                var p = i.data;
                switch (h.type) {
                  case "group":
                    var f = te(p, c, d, l, u, t, a, r);
                    pe(f = H(f, u, e.length, o, 0, t), i, a, n, t);
                    break;

                  case "stack":
                    pe(f = ie(p, c, d, l, u, t, a, o, e, r), i, a, n, t);
                    break;

                  case "meter":
                    pe(f = Z(p, c, d, l, u, t, a, r), i, a, n, t);
                }
            }), n.restore(), {
                xAxisPoints: l,
                calPoints: d,
                eachSpacing: u
            };
        }
        function ke(e, t, a, n) {
            var r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = s({}, {
                type: "mount",
                widthRatio: 1,
                borderWidth: 1,
                barBorderCircle: !1,
                barBorderRadius: [],
                linearType: "none",
                linearOpacity: 1,
                customColor: [],
                colorStop: 0
            }, t.extra.mount);
            h.widthRatio = h.widthRatio <= 0 ? 0 : h.widthRatio, h.widthRatio = h.widthRatio >= 2 ? 2 : h.widthRatio, 
            n.save();
            var d, p, f, g = -2, x = l.length + 2;
            t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            x = (g = Math.floor(-t._scrollDistance_ / u) - 2) + t.xAxis.itemCount + 4), h.customColor = y(h.linearType, h.customColor, e, a), 
            p = (d = [].concat(t.chartData.yAxisData.ranges[0])).pop(), f = d.shift();
            var v, m = t.height - t.area[0] - t.area[2], b = m * (0 - p) / (f - p), T = t.height - Math.round(b) - t.area[2], w = ae(e, p, f, l, u, t, h, T, r);
            switch (h.type) {
              case "bar":
                for (var S = 0; S < w.length; S++) {
                    var P = w[S];
                    if (null !== P && S > g && S < x) {
                        var k = P.x - u * h.widthRatio / 2, A = t.height - P.y - t.area[2];
                        n.beginPath();
                        var _ = P.color || e[S].color, C = P.color || e[S].color;
                        if ("none" !== h.linearType) {
                            var D = n.createLinearGradient(k, P.y, k, T);
                            "opacity" == h.linearType ? (D.addColorStop(0, c(_, h.linearOpacity)), D.addColorStop(1, c(_, 1))) : (D.addColorStop(0, c(h.customColor[e[S].linearIndex], h.linearOpacity)), 
                            D.addColorStop(h.colorStop, c(h.customColor[e[S].linearIndex], h.linearOpacity)), 
                            D.addColorStop(1, c(_, 1))), _ = D;
                        }
                        if (h.barBorderRadius && 4 === h.barBorderRadius.length || !0 === h.barBorderCircle) {
                            var B = k, I = P.y > T ? T : P.y, R = P.width, L = Math.abs(T - P.y);
                            h.barBorderCircle && (h.barBorderRadius = [ R / 2, R / 2, 0, 0 ]), P.y > T && (h.barBorderRadius = [ 0, 0, R / 2, R / 2 ]);
                            var M = (0, i.default)(h.barBorderRadius, 4), F = M[0], O = M[1], E = M[2], z = M[3], N = Math.min(R / 2, L / 2);
                            F = (F = F > N ? N : F) < 0 ? 0 : F, O = (O = O > N ? N : O) < 0 ? 0 : O, E = (E = E > N ? N : E) < 0 ? 0 : E, 
                            z = (z = z > N ? N : z) < 0 ? 0 : z, n.arc(B + F, I + F, F, -Math.PI, -Math.PI / 2), 
                            n.arc(B + R - O, I + O, O, -Math.PI / 2, 0), n.arc(B + R - E, I + L - E, E, 0, Math.PI / 2), 
                            n.arc(B + z, I + L - z, z, Math.PI / 2, Math.PI);
                        } else n.moveTo(k, P.y), n.lineTo(k + P.width, P.y), n.lineTo(k + P.width, T), n.lineTo(k, T), 
                        n.lineTo(k, P.y);
                        n.setStrokeStyle(C), n.setFillStyle(_), h.borderWidth > 0 && (n.setLineWidth(h.borderWidth * t.pix), 
                        n.closePath(), n.stroke()), n.fill();
                    }
                }
                break;

              case "triangle":
                for (var j = 0; j < w.length; j++) {
                    var U = w[j];
                    null !== U && j > g && j < x && (k = U.x - u * h.widthRatio / 2, A = t.height - U.y - t.area[2], 
                    n.beginPath(), _ = U.color || e[j].color, C = U.color || e[j].color, "none" !== h.linearType && (D = n.createLinearGradient(k, U.y, k, T), 
                    "opacity" == h.linearType ? (D.addColorStop(0, c(_, h.linearOpacity)), D.addColorStop(1, c(_, 1))) : (D.addColorStop(0, c(h.customColor[e[j].linearIndex], h.linearOpacity)), 
                    D.addColorStop(h.colorStop, c(h.customColor[e[j].linearIndex], h.linearOpacity)), 
                    D.addColorStop(1, c(_, 1))), _ = D), n.moveTo(k, T), n.lineTo(U.x, U.y), n.lineTo(k + U.width, T), 
                    n.setStrokeStyle(C), n.setFillStyle(_), h.borderWidth > 0 && (n.setLineWidth(h.borderWidth * t.pix), 
                    n.stroke()), n.fill());
                }
                break;

              case "mount":
                for (var W = 0; W < w.length; W++) {
                    var q = w[W];
                    null !== q && W > g && W < x && (k = q.x - u * h.widthRatio / 2, A = t.height - q.y - t.area[2], 
                    n.beginPath(), _ = q.color || e[W].color, C = q.color || e[W].color, "none" !== h.linearType && (D = n.createLinearGradient(k, q.y, k, T), 
                    "opacity" == h.linearType ? (D.addColorStop(0, c(_, h.linearOpacity)), D.addColorStop(1, c(_, 1))) : (D.addColorStop(0, c(h.customColor[e[W].linearIndex], h.linearOpacity)), 
                    D.addColorStop(h.colorStop, c(h.customColor[e[W].linearIndex], h.linearOpacity)), 
                    D.addColorStop(1, c(_, 1))), _ = D), n.moveTo(k, T), n.bezierCurveTo(q.x - q.width / 4, T, q.x - q.width / 4, q.y, q.x, q.y), 
                    n.bezierCurveTo(q.x + q.width / 4, q.y, q.x + q.width / 4, T, k + q.width, T), n.setStrokeStyle(C), 
                    n.setFillStyle(_), h.borderWidth > 0 && (n.setLineWidth(h.borderWidth * t.pix), 
                    n.stroke()), n.fill());
                }
                break;

              case "sharp":
                for (var K = 0; K < w.length; K++) {
                    var G = w[K];
                    null !== G && K > g && K < x && (k = G.x - u * h.widthRatio / 2, A = t.height - G.y - t.area[2], 
                    n.beginPath(), _ = G.color || e[K].color, C = G.color || e[K].color, "none" !== h.linearType && (D = n.createLinearGradient(k, G.y, k, T), 
                    "opacity" == h.linearType ? (D.addColorStop(0, c(_, h.linearOpacity)), D.addColorStop(1, c(_, 1))) : (D.addColorStop(0, c(h.customColor[e[K].linearIndex], h.linearOpacity)), 
                    D.addColorStop(h.colorStop, c(h.customColor[e[K].linearIndex], h.linearOpacity)), 
                    D.addColorStop(1, c(_, 1))), _ = D), n.moveTo(k, T), n.quadraticCurveTo(G.x - 0, T - A / 4, G.x, G.y), 
                    n.quadraticCurveTo(G.x + 0, T - A / 4, k + G.width, T), n.setStrokeStyle(C), n.setFillStyle(_), 
                    h.borderWidth > 0 && (n.setLineWidth(h.borderWidth * t.pix), n.stroke()), n.fill());
                }
            }
            !1 !== t.dataLabel && 1 === r && fe(w = ae(e, (v = [].concat(t.chartData.yAxisData.ranges[0])).pop(), v.shift(), l, u, t, h, T, r), e, a, n, t, T);
            return n.restore(), {
                xAxisPoints: l,
                calPoints: w,
                eachSpacing: u
            };
        }
        function Ae(e, t, a, n) {
            for (var r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, o = [], l = (t.height - t.area[0] - t.area[2]) / t.categories.length, u = 0; u < t.categories.length; u++) o.push(t.area[0] + l / 2 + l * u);
            var h = s({}, {
                type: "group",
                width: l / 2,
                meterBorder: 4,
                meterFillColor: "#FFFFFF",
                barBorderCircle: !1,
                barBorderRadius: [],
                seriesGap: 2,
                linearType: "none",
                linearOpacity: 1,
                customColor: [],
                colorStop: 0
            }, t.extra.bar), d = [];
            n.save();
            var p = -2, f = o.length + 2;
            return t.tooltip && t.tooltip.textList && t.tooltip.textList.length && 1 === r && we(t.tooltip.offset.y, t, 0, n, l), 
            h.customColor = y(h.linearType, h.customColor, e, a), e.forEach(function(s, u) {
                var g, x, y;
                y = (g = [].concat(t.chartData.xAxisData.ranges)).pop(), x = g.shift();
                var v = s.data;
                switch (h.type) {
                  case "group":
                    var m = ne(v, x, y, o, l, t, a, r), b = re(v, x, y, o, l, t, a, u, e, r);
                    d.push(b), m = J(m, l, e.length, u, 0, t);
                    for (var T = 0; T < m.length; T++) {
                        var w = m[T];
                        if (null !== w && T > p && T < f) {
                            var S = t.area[3], P = w.y - w.width / 2;
                            w.height, n.beginPath();
                            var k = w.color || s.color, A = w.color || s.color;
                            if ("none" !== h.linearType) {
                                var _ = n.createLinearGradient(S, w.y, w.x, w.y);
                                "opacity" == h.linearType ? (_.addColorStop(0, c(k, h.linearOpacity)), _.addColorStop(1, c(k, 1))) : (_.addColorStop(0, c(h.customColor[s.linearIndex], h.linearOpacity)), 
                                _.addColorStop(h.colorStop, c(h.customColor[s.linearIndex], h.linearOpacity)), _.addColorStop(1, c(k, 1))), 
                                k = _;
                            }
                            if (h.barBorderRadius && 4 === h.barBorderRadius.length || !0 === h.barBorderCircle) {
                                var C = S, D = w.width, B = w.y - w.width / 2, I = w.height;
                                h.barBorderCircle && (h.barBorderRadius = [ D / 2, D / 2, 0, 0 ]);
                                var R = (0, i.default)(h.barBorderRadius, 4), L = R[0], M = R[1], F = R[2], O = R[3], E = Math.min(D / 2, I / 2);
                                L = (L = L > E ? E : L) < 0 ? 0 : L, M = (M = M > E ? E : M) < 0 ? 0 : M, F = (F = F > E ? E : F) < 0 ? 0 : F, 
                                O = (O = O > E ? E : O) < 0 ? 0 : O, n.arc(C + O, B + O, O, -Math.PI, -Math.PI / 2), 
                                n.arc(w.x - L, B + L, L, -Math.PI / 2, 0), n.arc(w.x - M, B + D - M, M, 0, Math.PI / 2), 
                                n.arc(C + F, B + D - F, F, Math.PI / 2, Math.PI);
                            } else n.moveTo(S, P), n.lineTo(w.x, P), n.lineTo(w.x, P + w.width), n.lineTo(S, P + w.width), 
                            n.lineTo(S, P), n.setLineWidth(1), n.setStrokeStyle(A);
                            n.setFillStyle(k), n.closePath(), n.fill();
                        }
                    }
                    break;

                  case "stack":
                    m = re(v, x, y, o, l, t, a, u, e, r), d.push(m), m = V(m, l, e.length, 0, 0, t);
                    for (var z = 0; z < m.length; z++) {
                        var N = m[z];
                        null !== N && z > p && z < f && (n.beginPath(), k = N.color || s.color, S = N.x0, 
                        n.setFillStyle(k), n.moveTo(S, N.y - N.width / 2), n.fillRect(S, N.y - N.width / 2, N.height, N.width), 
                        n.closePath(), n.fill());
                    }
                }
            }), !1 !== t.dataLabel && 1 === r && e.forEach(function(i, s) {
                var c, u, d;
                d = (c = [].concat(t.chartData.xAxisData.ranges)).pop(), u = c.shift();
                var p = i.data;
                switch (h.type) {
                  case "group":
                    var f = ne(p, u, d, o, l, t, a, r);
                    ge(f = J(f, l, e.length, s, 0, t), i, a, n, t);
                    break;

                  case "stack":
                    ge(f = re(p, u, d, o, l, t, a, s, e, r), i, a, n, t);
                }
            }), {
                yAxisPoints: o,
                calPoints: d,
                eachSpacing: l
            };
        }
        function _e(e, t, a, n, i) {
            var r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1, o = s({}, {
                color: {},
                average: {}
            }, a.extra.candle);
            o.color = s({}, {
                upLine: "#f04864",
                upFill: "#f04864",
                downLine: "#2fc25b",
                downFill: "#2fc25b"
            }, o.color), o.average = s({}, {
                show: !1,
                name: [],
                day: [],
                color: n.color
            }, o.average), a.extra.candle = o;
            var l = a.chartData.xAxisData, c = l.xAxisPoints, u = l.eachSpacing, h = [];
            i.save();
            var d = -2, f = c.length + 2, g = 0, x = a.width + u;
            return a._scrollDistance_ && 0 !== a._scrollDistance_ && !0 === a.enableScroll && (i.translate(a._scrollDistance_, 0), 
            d = Math.floor(-a._scrollDistance_ / u) - 2, f = d + a.xAxis.itemCount + 4, g = -a._scrollDistance_ - 2 * u + a.area[3], 
            x = g + (a.xAxis.itemCount + 4) * u), (o.average.show || t) && t.forEach(function(e, t) {
                var o, s, l;
                s = (o = [].concat(a.chartData.yAxisData.ranges[e.index])).pop(), l = o.shift();
                for (var h = R(Z(e.data, s, l, c, u, a, n, r), e), d = 0; d < h.length; d++) {
                    var f = h[d];
                    if (i.beginPath(), i.setStrokeStyle(e.color), i.setLineWidth(1), 1 === f.length) i.moveTo(f[0].x, f[0].y), 
                    i.arc(f[0].x, f[0].y, 1, 0, 2 * Math.PI); else {
                        i.moveTo(f[0].x, f[0].y);
                        for (var y = 0, v = 0; v < f.length; v++) {
                            var m = f[v];
                            if (0 == y && m.x > g && (i.moveTo(m.x, m.y), y = 1), v > 0 && m.x > g && m.x < x) {
                                var b = p(f, v - 1);
                                i.bezierCurveTo(b.ctrA.x, b.ctrA.y, b.ctrB.x, b.ctrB.y, m.x, m.y);
                            }
                        }
                        i.moveTo(f[0].x, f[0].y);
                    }
                    i.closePath(), i.stroke();
                }
            }), e.forEach(function(e, t) {
                var s, l, p;
                l = (s = [].concat(a.chartData.yAxisData.ranges[e.index])).pop(), p = s.shift();
                var g = e.data, x = Q(g, l, p, c, u, a, n, r);
                h.push(x);
                for (var y = R(x, e), v = 0; v < y[0].length; v++) if (v > d && v < f) {
                    var m = y[0][v];
                    i.beginPath(), g[v][1] - g[v][0] > 0 ? (i.setStrokeStyle(o.color.upLine), i.setFillStyle(o.color.upFill), 
                    i.setLineWidth(1 * a.pix), i.moveTo(m[3].x, m[3].y), i.lineTo(m[1].x, m[1].y), i.lineTo(m[1].x - u / 4, m[1].y), 
                    i.lineTo(m[0].x - u / 4, m[0].y), i.lineTo(m[0].x, m[0].y), i.lineTo(m[2].x, m[2].y), 
                    i.lineTo(m[0].x, m[0].y), i.lineTo(m[0].x + u / 4, m[0].y), i.lineTo(m[1].x + u / 4, m[1].y), 
                    i.lineTo(m[1].x, m[1].y), i.moveTo(m[3].x, m[3].y)) : (i.setStrokeStyle(o.color.downLine), 
                    i.setFillStyle(o.color.downFill), i.setLineWidth(1 * a.pix), i.moveTo(m[3].x, m[3].y), 
                    i.lineTo(m[0].x, m[0].y), i.lineTo(m[0].x - u / 4, m[0].y), i.lineTo(m[1].x - u / 4, m[1].y), 
                    i.lineTo(m[1].x, m[1].y), i.lineTo(m[2].x, m[2].y), i.lineTo(m[1].x, m[1].y), i.lineTo(m[1].x + u / 4, m[1].y), 
                    i.lineTo(m[0].x + u / 4, m[0].y), i.lineTo(m[0].x, m[0].y), i.moveTo(m[3].x, m[3].y)), 
                    i.closePath(), i.fill(), i.stroke();
                }
            }), i.restore(), {
                xAxisPoints: c,
                calPoints: h,
                eachSpacing: u
            };
        }
        function Ce(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                type: "straight",
                opacity: .2,
                addLine: !1,
                width: 2,
                gradient: !1,
                activeType: "none"
            }, t.extra.area), o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = t.height - t.area[2], d = [];
            n.save();
            var f = 0, g = t.width + u;
            return t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            f = -t._scrollDistance_ - 2 * u + t.area[3], g = f + (t.xAxis.itemCount + 4) * u), 
            e.forEach(function(e, o) {
                var s, x, y;
                x = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), y = s.shift();
                var v = Z(e.data, x, y, l, u, t, a, i);
                d.push(v);
                for (var m = R(v, e), b = 0; b < m.length; b++) {
                    var T = m[b];
                    if (n.beginPath(), n.setStrokeStyle(c(e.color, r.opacity)), r.gradient) {
                        var w = n.createLinearGradient(0, t.area[0], 0, t.height - t.area[2]);
                        w.addColorStop("0", c(e.color, r.opacity)), w.addColorStop("1.0", c("#FFFFFF", .1)), 
                        n.setFillStyle(w);
                    } else n.setFillStyle(c(e.color, r.opacity));
                    if (n.setLineWidth(r.width * t.pix), T.length > 1) {
                        var S = T[0], P = T[T.length - 1];
                        n.moveTo(S.x, S.y);
                        var k = 0;
                        if ("curve" === r.type) for (var A = 0; A < T.length; A++) {
                            var _ = T[A];
                            if (0 == k && _.x > f && (n.moveTo(_.x, _.y), k = 1), A > 0 && _.x > f && _.x < g) {
                                var C = p(T, A - 1);
                                n.bezierCurveTo(C.ctrA.x, C.ctrA.y, C.ctrB.x, C.ctrB.y, _.x, _.y);
                            }
                        }
                        if ("straight" === r.type) for (var D = 0; D < T.length; D++) {
                            var B = T[D];
                            0 == k && B.x > f && (n.moveTo(B.x, B.y), k = 1), D > 0 && B.x > f && B.x < g && n.lineTo(B.x, B.y);
                        }
                        if ("step" === r.type) for (var I = 0; I < T.length; I++) {
                            var L = T[I];
                            0 == k && L.x > f && (n.moveTo(L.x, L.y), k = 1), I > 0 && L.x > f && L.x < g && (n.lineTo(L.x, T[I - 1].y), 
                            n.lineTo(L.x, L.y));
                        }
                        n.lineTo(P.x, h), n.lineTo(S.x, h), n.lineTo(S.x, S.y);
                    } else {
                        var M = T[0];
                        n.moveTo(M.x - u / 2, M.y);
                    }
                    if (n.closePath(), n.fill(), r.addLine) {
                        if ("dash" == e.lineType) {
                            var F = e.dashLength ? e.dashLength : 8;
                            F *= t.pix, n.setLineDash([ F, F ]);
                        }
                        if (n.beginPath(), n.setStrokeStyle(e.color), n.setLineWidth(r.width * t.pix), 1 === T.length) n.moveTo(T[0].x, T[0].y); else {
                            n.moveTo(T[0].x, T[0].y);
                            var O = 0;
                            if ("curve" === r.type) for (var E = 0; E < T.length; E++) {
                                var z = T[E];
                                if (0 == O && z.x > f && (n.moveTo(z.x, z.y), O = 1), E > 0 && z.x > f && z.x < g) {
                                    var N = p(T, E - 1);
                                    n.bezierCurveTo(N.ctrA.x, N.ctrA.y, N.ctrB.x, N.ctrB.y, z.x, z.y);
                                }
                            }
                            if ("straight" === r.type) for (var j = 0; j < T.length; j++) {
                                var U = T[j];
                                0 == O && U.x > f && (n.moveTo(U.x, U.y), O = 1), j > 0 && U.x > f && U.x < g && n.lineTo(U.x, U.y);
                            }
                            if ("step" === r.type) for (var W = 0; W < T.length; W++) {
                                var q = T[W];
                                0 == O && q.x > f && (n.moveTo(q.x, q.y), O = 1), W > 0 && q.x > f && q.x < g && (n.lineTo(q.x, T[W - 1].y), 
                                n.lineTo(q.x, q.y));
                            }
                            n.moveTo(T[0].x, T[0].y);
                        }
                        n.stroke(), n.setLineDash([]);
                    }
                }
                !1 !== t.dataPointShape && ce(v, e.color, e.pointShape, n, t), ue(v, e.color, e.pointShape, n, t, r, o);
            }), !1 !== t.dataLabel && 1 === i && e.forEach(function(e, r) {
                var o, s, c;
                s = (o = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), c = o.shift(), 
                de(Z(e.data, s, c, l, u, t, a, i), e, a, n, t);
            }), n.restore(), {
                xAxisPoints: l,
                calPoints: d,
                eachSpacing: u
            };
        }
        function De(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = (s({}, {
                type: "circle"
            }, t.extra.scatter), t.chartData.xAxisData), o = r.xAxisPoints, l = r.eachSpacing, c = [];
            n.save();
            return t.width, t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            -t._scrollDistance_ - 2 * l + t.area[3], t.xAxis.itemCount), e.forEach(function(e, r) {
                var s, c, u;
                c = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), u = s.shift();
                var h = Z(e.data, c, u, o, l, t, a, i);
                n.beginPath(), n.setStrokeStyle(e.color), n.setFillStyle(e.color), n.setLineWidth(1 * t.pix);
                var d = e.pointShape;
                if ("diamond" === d) h.forEach(function(e, t) {
                    null !== e && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y), n.lineTo(e.x, e.y + 4.5), 
                    n.lineTo(e.x + 4.5, e.y), n.lineTo(e.x, e.y - 4.5));
                }); else if ("circle" === d) h.forEach(function(e, a) {
                    null !== e && (n.moveTo(e.x + 2.5 * t.pix, e.y), n.arc(e.x, e.y, 3 * t.pix, 0, 2 * Math.PI, !1));
                }); else if ("square" === d) h.forEach(function(e, t) {
                    null !== e && (n.moveTo(e.x - 3.5, e.y - 3.5), n.rect(e.x - 3.5, e.y - 3.5, 7, 7));
                }); else if ("triangle" === d) h.forEach(function(e, t) {
                    null !== e && (n.moveTo(e.x, e.y - 4.5), n.lineTo(e.x - 4.5, e.y + 4.5), n.lineTo(e.x + 4.5, e.y + 4.5), 
                    n.lineTo(e.x, e.y - 4.5));
                }); else if ("triangle" === d) return;
                n.closePath(), n.fill(), n.stroke();
            }), !1 !== t.dataLabel && 1 === i && e.forEach(function(e, r) {
                var s, c, u;
                c = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), u = s.shift(), 
                de(Z(e.data, c, u, o, l, t, a, i), e, a, n, t);
            }), n.restore(), {
                xAxisPoints: o,
                calPoints: c,
                eachSpacing: l
            };
        }
        function Be(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                opacity: 1,
                border: 2
            }, t.extra.bubble), o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = [];
            n.save();
            return t.width, t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            -t._scrollDistance_ - 2 * u + t.area[3], t.xAxis.itemCount), e.forEach(function(e, o) {
                var s, h, d;
                h = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), d = s.shift();
                var p = Z(e.data, h, d, l, u, t, a, i);
                n.beginPath(), n.setStrokeStyle(e.color), n.setLineWidth(r.border * t.pix), n.setFillStyle(c(e.color, r.opacity)), 
                p.forEach(function(e, a) {
                    n.moveTo(e.x + e.r, e.y), n.arc(e.x, e.y, e.r * t.pix, 0, 2 * Math.PI, !1);
                }), n.closePath(), n.fill(), n.stroke(), !1 !== t.dataLabel && 1 === i && p.forEach(function(i, r) {
                    n.beginPath();
                    var o = e.textSize * t.pix || a.fontSize;
                    n.setFontSize(o), n.setFillStyle(e.textColor || "#FFFFFF"), n.setTextAlign("center"), 
                    n.fillText(String(i.t), i.x, i.y + o / 2), n.closePath(), n.stroke(), n.setTextAlign("left");
                });
            }), n.restore(), {
                xAxisPoints: l,
                calPoints: h,
                eachSpacing: u
            };
        }
        function Ie(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                type: "straight",
                width: 2,
                activeType: "none",
                linearType: "none",
                onShadow: !1,
                animation: "vertical"
            }, t.extra.line);
            r.width *= t.pix;
            var o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = [];
            n.save();
            var d = 0, f = t.width + u;
            return t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            d = -t._scrollDistance_ - 2 * u + t.area[3], f = d + (t.xAxis.itemCount + 4) * u), 
            e.forEach(function(e, o) {
                var s, g, x;
                n.beginPath(), n.setStrokeStyle(e.color), n.moveTo(-1e4, -1e4), n.lineTo(-10001, -10001), 
                n.stroke(), g = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), x = s.shift();
                var y = ee(e.data, g, x, l, u, t, a, r, i);
                h.push(y);
                var v = R(y, e);
                if ("dash" == e.lineType) {
                    var m = e.dashLength ? e.dashLength : 8;
                    m *= t.pix, n.setLineDash([ m, m ]);
                }
                n.beginPath();
                var b = e.color;
                if ("none" !== r.linearType && e.linearColor && e.linearColor.length > 0) {
                    for (var T = n.createLinearGradient(t.chartData.xAxisData.startX, t.height / 2, t.chartData.xAxisData.endX, t.height / 2), w = 0; w < e.linearColor.length; w++) T.addColorStop(e.linearColor[w][0], c(e.linearColor[w][1], 1));
                    b = T;
                }
                n.setStrokeStyle(b), 1 == r.onShadow && e.setShadow && e.setShadow.length > 0 ? n.setShadow(e.setShadow[0], e.setShadow[1], e.setShadow[2], e.setShadow[3]) : n.setShadow(0, 0, 0, "rgba(0,0,0,0)"), 
                n.setLineWidth(r.width), v.forEach(function(e, t) {
                    if (1 === e.length) n.moveTo(e[0].x, e[0].y); else {
                        n.moveTo(e[0].x, e[0].y);
                        var a = 0;
                        if ("curve" === r.type) for (var i = 0; i < e.length; i++) {
                            var o = e[i];
                            if (0 == a && o.x > d && (n.moveTo(o.x, o.y), a = 1), i > 0 && o.x > d && o.x < f) {
                                var s = p(e, i - 1);
                                n.bezierCurveTo(s.ctrA.x, s.ctrA.y, s.ctrB.x, s.ctrB.y, o.x, o.y);
                            }
                        }
                        if ("straight" === r.type) for (var l = 0; l < e.length; l++) {
                            var c = e[l];
                            0 == a && c.x > d && (n.moveTo(c.x, c.y), a = 1), l > 0 && c.x > d && c.x < f && n.lineTo(c.x, c.y);
                        }
                        if ("step" === r.type) for (var u = 0; u < e.length; u++) {
                            var h = e[u];
                            0 == a && h.x > d && (n.moveTo(h.x, h.y), a = 1), u > 0 && h.x > d && h.x < f && (n.lineTo(h.x, e[u - 1].y), 
                            n.lineTo(h.x, h.y));
                        }
                        n.moveTo(e[0].x, e[0].y);
                    }
                }), n.stroke(), n.setLineDash([]), !1 !== t.dataPointShape && ce(y, e.color, e.pointShape, n, t), 
                ue(y, e.color, e.pointShape, n, t, r);
            }), !1 !== t.dataLabel && 1 === i && e.forEach(function(e, r) {
                var o, s, c;
                s = (o = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), c = o.shift(), 
                de(Z(e.data, s, c, l, u, t, a, i), e, a, n, t);
            }), n.restore(), {
                xAxisPoints: l,
                calPoints: h,
                eachSpacing: u
            };
        }
        function Re(e, t, a, n) {
            var r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, o = t.chartData.xAxisData, l = o.xAxisPoints, u = o.eachSpacing, h = s({}, {
                width: u / 2,
                barBorderCircle: !1,
                barBorderRadius: [],
                seriesGap: 2,
                linearType: "none",
                linearOpacity: 1,
                customColor: [],
                colorStop: 0
            }, t.extra.mix.column), d = s({}, {
                opacity: .2,
                gradient: !1
            }, t.extra.mix.area), f = s({}, {
                width: 2
            }, t.extra.mix.line), g = t.height - t.area[2], x = [], v = 0, m = 0;
            e.forEach(function(e, t) {
                "column" == e.type && (m += 1);
            }), n.save();
            var b = -2, T = l.length + 2, w = 0, S = t.width + u;
            return t._scrollDistance_ && 0 !== t._scrollDistance_ && !0 === t.enableScroll && (n.translate(t._scrollDistance_, 0), 
            b = Math.floor(-t._scrollDistance_ / u) - 2, T = b + t.xAxis.itemCount + 4, w = -t._scrollDistance_ - 2 * u + t.area[3], 
            S = w + (t.xAxis.itemCount + 4) * u), h.customColor = y(h.linearType, h.customColor, e, a), 
            e.forEach(function(e, o) {
                var s, y, P;
                y = (s = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), P = s.shift();
                var k = Z(e.data, y, P, l, u, t, a, r);
                if (x.push(k), "column" == e.type) {
                    k = H(k, u, m, v, 0, t);
                    for (var A = 0; A < k.length; A++) {
                        var _ = k[A];
                        if (null !== _ && A > b && A < T) {
                            var C = _.x - _.width / 2;
                            t.height, _.y, t.area[2], n.beginPath();
                            var D = _.color || e.color, B = _.color || e.color;
                            if ("none" !== h.linearType) {
                                var I = n.createLinearGradient(C, _.y, C, t.height - t.area[2]);
                                "opacity" == h.linearType ? (I.addColorStop(0, c(D, h.linearOpacity)), I.addColorStop(1, c(D, 1))) : (I.addColorStop(0, c(h.customColor[e.linearIndex], h.linearOpacity)), 
                                I.addColorStop(h.colorStop, c(h.customColor[e.linearIndex], h.linearOpacity)), I.addColorStop(1, c(D, 1))), 
                                D = I;
                            }
                            if (h.barBorderRadius && 4 === h.barBorderRadius.length || h.barBorderCircle) {
                                var L = C, M = _.y, F = _.width, O = t.height - t.area[2] - _.y;
                                h.barBorderCircle && (h.barBorderRadius = [ F / 2, F / 2, 0, 0 ]);
                                var E = (0, i.default)(h.barBorderRadius, 4), z = E[0], N = E[1], j = E[2], U = E[3], W = Math.min(F / 2, O / 2);
                                z = (z = z > W ? W : z) < 0 ? 0 : z, N = (N = N > W ? W : N) < 0 ? 0 : N, j = (j = j > W ? W : j) < 0 ? 0 : j, 
                                U = (U = U > W ? W : U) < 0 ? 0 : U, n.arc(L + z, M + z, z, -Math.PI, -Math.PI / 2), 
                                n.arc(L + F - N, M + N, N, -Math.PI / 2, 0), n.arc(L + F - j, M + O - j, j, 0, Math.PI / 2), 
                                n.arc(L + U, M + O - U, U, Math.PI / 2, Math.PI);
                            } else n.moveTo(C, _.y), n.lineTo(C + _.width, _.y), n.lineTo(C + _.width, t.height - t.area[2]), 
                            n.lineTo(C, t.height - t.area[2]), n.lineTo(C, _.y), n.setLineWidth(1), n.setStrokeStyle(B);
                            n.setFillStyle(D), n.closePath(), n.fill();
                        }
                    }
                    v += 1;
                }
                if ("area" == e.type) for (var q = R(k, e), K = 0; K < q.length; K++) {
                    var G = q[K];
                    if (n.beginPath(), n.setStrokeStyle(e.color), n.setStrokeStyle(c(e.color, d.opacity)), 
                    d.gradient) {
                        var J = n.createLinearGradient(0, t.area[0], 0, t.height - t.area[2]);
                        J.addColorStop("0", c(e.color, d.opacity)), J.addColorStop("1.0", c("#FFFFFF", .1)), 
                        n.setFillStyle(J);
                    } else n.setFillStyle(c(e.color, d.opacity));
                    if (n.setLineWidth(2 * t.pix), G.length > 1) {
                        var $ = G[0], X = G[G.length - 1];
                        n.moveTo($.x, $.y);
                        var V = 0;
                        if ("curve" === e.style) for (var Y = 0; Y < G.length; Y++) {
                            var Q = G[Y];
                            if (0 == V && Q.x > w && (n.moveTo(Q.x, Q.y), V = 1), Y > 0 && Q.x > w && Q.x < S) {
                                var ee = p(G, Y - 1);
                                n.bezierCurveTo(ee.ctrA.x, ee.ctrA.y, ee.ctrB.x, ee.ctrB.y, Q.x, Q.y);
                            }
                        } else for (var te = 0; te < G.length; te++) {
                            var ae = G[te];
                            0 == V && ae.x > w && (n.moveTo(ae.x, ae.y), V = 1), te > 0 && ae.x > w && ae.x < S && n.lineTo(ae.x, ae.y);
                        }
                        n.lineTo(X.x, g), n.lineTo($.x, g), n.lineTo($.x, $.y);
                    } else {
                        var ne = G[0];
                        n.moveTo(ne.x - u / 2, ne.y);
                    }
                    n.closePath(), n.fill();
                }
                "line" == e.type && R(k, e).forEach(function(a, i) {
                    if ("dash" == e.lineType) {
                        var r = e.dashLength ? e.dashLength : 8;
                        r *= t.pix, n.setLineDash([ r, r ]);
                    }
                    if (n.beginPath(), n.setStrokeStyle(e.color), n.setLineWidth(f.width * t.pix), 1 === a.length) n.moveTo(a[0].x, a[0].y); else {
                        n.moveTo(a[0].x, a[0].y);
                        var o = 0;
                        if ("curve" == e.style) for (var s = 0; s < a.length; s++) {
                            var l = a[s];
                            if (0 == o && l.x > w && (n.moveTo(l.x, l.y), o = 1), s > 0 && l.x > w && l.x < S) {
                                var c = p(a, s - 1);
                                n.bezierCurveTo(c.ctrA.x, c.ctrA.y, c.ctrB.x, c.ctrB.y, l.x, l.y);
                            }
                        } else for (var u = 0; u < a.length; u++) {
                            var h = a[u];
                            0 == o && h.x > w && (n.moveTo(h.x, h.y), o = 1), u > 0 && h.x > w && h.x < S && n.lineTo(h.x, h.y);
                        }
                        n.moveTo(a[0].x, a[0].y);
                    }
                    n.stroke(), n.setLineDash([]);
                });
                "point" == e.type && (e.addPoint = !0), 1 == e.addPoint && "column" !== e.type && ce(k, e.color, e.pointShape, n, t);
            }), !1 !== t.dataLabel && 1 === r && (v = 0, e.forEach(function(e, i) {
                var o, s, c;
                s = (o = [].concat(t.chartData.yAxisData.ranges[e.index])).pop(), c = o.shift();
                var h = Z(e.data, s, c, l, u, t, a, r);
                "column" !== e.type ? de(h, e, a, n, t) : (de(h = H(h, u, m, v, 0, t), e, a, n, t), 
                v += 1);
            })), n.restore(), {
                xAxisPoints: l,
                calPoints: x,
                eachSpacing: u
            };
        }
        function Le(e, t, a, n, i, r) {
            (e.extra.tooltip || {}).horizentalLine && e.tooltip && 1 === n && ("line" == e.type || "area" == e.type || "column" == e.type || "mount" == e.type || "candle" == e.type || "mix" == e.type) && be(e, t, a), 
            a.save(), e._scrollDistance_ && 0 !== e._scrollDistance_ && !0 === e.enableScroll && a.translate(e._scrollDistance_, 0), 
            e.tooltip && e.tooltip.textList && e.tooltip.textList.length && 1 === n && Se(e.tooltip.textList, e.tooltip.offset, e, t, a), 
            a.restore();
        }
        function Me(e, t, a, n) {
            var i = t.chartData.xAxisData, r = i.xAxisPoints, o = i.startX, s = i.endX, l = i.eachSpacing, c = "center";
            "bar" != t.type && "line" != t.type && "area" != t.type && "scatter" != t.type && "bubble" != t.type || (c = t.xAxis.boundaryGap);
            var u = t.height - t.area[2], h = t.area[0];
            if (t.enableScroll && t.xAxis.scrollShow) {
                var d = t.height - t.area[2] + a.xAxisHeight, p = s - o, f = l * (r.length - 1);
                "mount" == t.type && t.extra && t.extra.mount && t.extra.mount.widthRatio && t.extra.mount.widthRatio > 1 && (t.extra.mount.widthRatio > 2 && (t.extra.mount.widthRatio = 2), 
                f += (t.extra.mount.widthRatio - 1) * l);
                var g = p * p / f, x = 0;
                t._scrollDistance_ && (x = -t._scrollDistance_ * p / f), n.beginPath(), n.setLineCap("round"), 
                n.setLineWidth(6 * t.pix), n.setStrokeStyle(t.xAxis.scrollBackgroundColor || "#EFEBEF"), 
                n.moveTo(o, d), n.lineTo(s, d), n.stroke(), n.closePath(), n.beginPath(), n.setLineCap("round"), 
                n.setLineWidth(6 * t.pix), n.setStrokeStyle(t.xAxis.scrollColor || "#A6A6A6"), n.moveTo(o + x, d), 
                n.lineTo(o + x + g, d), n.stroke(), n.closePath(), n.setLineCap("butt");
            }
            if (n.save(), t._scrollDistance_ && 0 !== t._scrollDistance_ && n.translate(t._scrollDistance_, 0), 
            !0 === t.xAxis.calibration && (n.setStrokeStyle(t.xAxis.gridColor || "#cccccc"), 
            n.setLineCap("butt"), n.setLineWidth(1 * t.pix), r.forEach(function(e, a) {
                a > 0 && (n.beginPath(), n.moveTo(e - l / 2, u), n.lineTo(e - l / 2, u + 3 * t.pix), 
                n.closePath(), n.stroke());
            })), !0 !== t.xAxis.disableGrid && (n.setStrokeStyle(t.xAxis.gridColor || "#cccccc"), 
            n.setLineCap("butt"), n.setLineWidth(1 * t.pix), "dash" == t.xAxis.gridType && n.setLineDash([ t.xAxis.dashLength * t.pix, t.xAxis.dashLength * t.pix ]), 
            t.xAxis.gridEval = t.xAxis.gridEval || 1, r.forEach(function(e, a) {
                a % t.xAxis.gridEval == 0 && (n.beginPath(), n.moveTo(e, u), n.lineTo(e, h), n.stroke());
            }), n.setLineDash([])), !0 !== t.xAxis.disabled) {
                var y = e.length;
                t.xAxis.labelCount && (y = t.xAxis.itemCount ? Math.ceil(e.length / t.xAxis.itemCount * t.xAxis.labelCount) : t.xAxis.labelCount, 
                y -= 1);
                for (var v = Math.ceil(e.length / y), b = [], T = e.length, w = 0; w < T; w++) w % v != 0 ? b.push("") : b.push(e[w]);
                b[T - 1] = e[T - 1];
                var S = t.xAxis.fontSize * t.pix || a.fontSize;
                0 === a._xAxisTextAngle_ ? b.forEach(function(e, a) {
                    var i = t.xAxis.formatter ? t.xAxis.formatter(e, a, t) : e, o = -m(String(i), S, n) / 2;
                    "center" == c && (o += l / 2), t.xAxis.scrollShow && t.pix;
                    var s = t._scrollDistance_ || 0, h = "center" == c ? r[a] + l / 2 : r[a];
                    h - Math.abs(s) >= t.area[3] - 1 && h - Math.abs(s) <= t.width - t.area[1] + 1 && (n.beginPath(), 
                    n.setFontSize(S), n.setFillStyle(t.xAxis.fontColor || t.fontColor), n.fillText(String(i), r[a] + o, u + t.xAxis.marginTop * t.pix + (t.xAxis.lineHeight - t.xAxis.fontSize) * t.pix / 2 + t.xAxis.fontSize * t.pix), 
                    n.closePath(), n.stroke());
                }) : b.forEach(function(e, i) {
                    var o = t.xAxis.formatter ? t.xAxis.formatter(e) : e, s = t._scrollDistance_ || 0, h = "center" == c ? r[i] + l / 2 : r[i];
                    if (h - Math.abs(s) >= t.area[3] - 1 && h - Math.abs(s) <= t.width - t.area[1] + 1) {
                        n.save(), n.beginPath(), n.setFontSize(S), n.setFillStyle(t.xAxis.fontColor || t.fontColor);
                        var d = m(String(o), S, n), p = r[i];
                        "center" == c && (p = r[i] + l / 2), t.xAxis.scrollShow && t.pix;
                        var f = u + t.xAxis.marginTop * t.pix + S - S * Math.abs(Math.sin(a._xAxisTextAngle_));
                        t.xAxis.rotateAngle < 0 ? (p -= S / 2, d = 0) : (p += S / 2, d = -d), n.translate(p, f), 
                        n.rotate(-1 * a._xAxisTextAngle_), n.fillText(String(o), d, 0), n.closePath(), n.stroke(), 
                        n.restore();
                    }
                });
            }
            n.restore(), t.xAxis.title && (n.beginPath(), n.setFontSize(t.xAxis.titleFontSize * t.pix), 
            n.setFillStyle(t.xAxis.titleFontColor), n.fillText(String(t.xAxis.title), t.width - t.area[1] + t.xAxis.titleOffsetX * t.pix, t.height - t.area[2] + t.xAxis.marginTop * t.pix + (t.xAxis.lineHeight - t.xAxis.titleFontSize) * t.pix / 2 + (t.xAxis.titleFontSize + t.xAxis.titleOffsetY) * t.pix), 
            n.closePath(), n.stroke()), t.xAxis.axisLine && (n.beginPath(), n.setStrokeStyle(t.xAxis.axisLineColor), 
            n.setLineWidth(1 * t.pix), n.moveTo(o, t.height - t.area[2]), n.lineTo(s, t.height - t.area[2]), 
            n.stroke());
        }
        function Fe(e, t, a, n) {
            if (!0 !== t.yAxis.disableGrid) {
                var i = (t.height - t.area[0] - t.area[2]) / t.yAxis.splitNumber, r = t.area[3], o = t.chartData.xAxisData.xAxisPoints, s = t.chartData.xAxisData.eachSpacing, l = s * (o.length - 1);
                "mount" == t.type && t.extra && t.extra.mount && t.extra.mount.widthRatio && t.extra.mount.widthRatio > 1 && (t.extra.mount.widthRatio > 2 && (t.extra.mount.widthRatio = 2), 
                l += (t.extra.mount.widthRatio - 1) * s);
                var c = r + l, u = [], h = 1;
                !1 === t.xAxis.axisLine && (h = 0);
                for (var d = h; d < t.yAxis.splitNumber + 1; d++) u.push(t.height - t.area[2] - i * d);
                n.save(), t._scrollDistance_ && 0 !== t._scrollDistance_ && n.translate(t._scrollDistance_, 0), 
                "dash" == t.yAxis.gridType && n.setLineDash([ t.yAxis.dashLength * t.pix, t.yAxis.dashLength * t.pix ]), 
                n.setStrokeStyle(t.yAxis.gridColor), n.setLineWidth(1 * t.pix), u.forEach(function(e, t) {
                    n.beginPath(), n.moveTo(r, e), n.lineTo(c, e), n.stroke();
                }), n.setLineDash([]), n.restore();
            }
        }
        function Oe(e, t, a, n) {
            if (!0 !== t.yAxis.disabled) {
                var i = t.height - t.area[0] - t.area[2], r = i / t.yAxis.splitNumber, o = t.area[3], s = t.width - t.area[1], l = t.height - t.area[2];
                n.beginPath(), n.setFillStyle(t.background), 1 == t.enableScroll && t.xAxis.scrollPosition && "left" !== t.xAxis.scrollPosition && n.fillRect(0, 0, o, l + 2 * t.pix), 
                1 == t.enableScroll && t.xAxis.scrollPosition && "right" !== t.xAxis.scrollPosition && n.fillRect(s, 0, t.width, l + 2 * t.pix), 
                n.closePath(), n.stroke();
                var c = t.area[3], u = t.width - t.area[1], h = t.area[3] + (t.width - t.area[1] - t.area[3]) / 2;
                if (t.yAxis.data) for (var d = function(e) {
                    var o = t.yAxis.data[e];
                    if (f = [], "categories" === o.type) for (var s = 0; s <= o.categories.length; s++) f.push(t.area[0] + i / o.categories.length / 2 + i / o.categories.length * s); else for (var l = 0; l <= t.yAxis.splitNumber; l++) f.push(t.area[0] + r * l);
                    if (!0 !== o.disabled) {
                        var d = t.chartData.yAxisData.rangesFormat[e], p = o.fontSize ? o.fontSize * t.pix : a.fontSize, g = t.chartData.yAxisData.yAxisWidth[e], x = o.textAlign || "right";
                        if (d.forEach(function(e, a) {
                            var i = f[a];
                            n.beginPath(), n.setFontSize(p), n.setLineWidth(1 * t.pix), n.setStrokeStyle(o.axisLineColor || "#cccccc"), 
                            n.setFillStyle(o.fontColor || t.fontColor);
                            var r = 0, s = 4 * t.pix;
                            if ("left" == g.position) {
                                switch (1 == o.calibration && (n.moveTo(c, i), n.lineTo(c - 3 * t.pix, i), s += 3 * t.pix), 
                                x) {
                                  case "left":
                                    n.setTextAlign("left"), r = c - g.width;
                                    break;

                                  case "right":
                                    n.setTextAlign("right"), r = c - s;
                                    break;

                                  default:
                                    n.setTextAlign("center"), r = c - g.width / 2;
                                }
                                n.fillText(String(e), r, i + p / 2 - 3 * t.pix);
                            } else if ("right" == g.position) {
                                switch (1 == o.calibration && (n.moveTo(u, i), n.lineTo(u + 3 * t.pix, i), s += 3 * t.pix), 
                                x) {
                                  case "left":
                                    n.setTextAlign("left"), r = u + s;
                                    break;

                                  case "right":
                                    n.setTextAlign("right"), r = u + g.width;
                                    break;

                                  default:
                                    n.setTextAlign("center"), r = u + g.width / 2;
                                }
                                n.fillText(String(e), r, i + p / 2 - 3 * t.pix);
                            } else if ("center" == g.position) {
                                switch (1 == o.calibration && (n.moveTo(h, i), n.lineTo(h - 3 * t.pix, i), s += 3 * t.pix), 
                                x) {
                                  case "left":
                                    n.setTextAlign("left"), r = h - g.width;
                                    break;

                                  case "right":
                                    n.setTextAlign("right"), r = h - s;
                                    break;

                                  default:
                                    n.setTextAlign("center"), r = h - g.width / 2;
                                }
                                n.fillText(String(e), r, i + p / 2 - 3 * t.pix);
                            }
                            n.closePath(), n.stroke(), n.setTextAlign("left");
                        }), !1 !== o.axisLine && (n.beginPath(), n.setStrokeStyle(o.axisLineColor || "#cccccc"), 
                        n.setLineWidth(1 * t.pix), "left" == g.position ? (n.moveTo(c, t.height - t.area[2]), 
                        n.lineTo(c, t.area[0])) : "right" == g.position ? (n.moveTo(u, t.height - t.area[2]), 
                        n.lineTo(u, t.area[0])) : "center" == g.position && (n.moveTo(h, t.height - t.area[2]), 
                        n.lineTo(h, t.area[0])), n.stroke()), t.yAxis.showTitle) {
                            var y = o.titleFontSize * t.pix || a.fontSize, v = o.title;
                            n.beginPath(), n.setFontSize(y), n.setFillStyle(o.titleFontColor || t.fontColor), 
                            "left" == g.position ? n.fillText(v, c - m(v, y, n) / 2 + (o.titleOffsetX || 0), t.area[0] - (10 - (o.titleOffsetY || 0)) * t.pix) : "right" == g.position ? n.fillText(v, u - m(v, y, n) / 2 + (o.titleOffsetX || 0), t.area[0] - (10 - (o.titleOffsetY || 0)) * t.pix) : "center" == g.position && n.fillText(v, h - m(v, y, n) / 2 + (o.titleOffsetX || 0), t.area[0] - (10 - (o.titleOffsetY || 0)) * t.pix), 
                            n.closePath(), n.stroke();
                        }
                        "left" == g.position ? c -= g.width + t.yAxis.padding * t.pix : u += g.width + t.yAxis.padding * t.pix;
                    }
                }, p = 0; p < t.yAxis.data.length; p++) {
                    var f;
                    d(p);
                }
            }
        }
        function Ee(e, t, a, n, i) {
            if (!1 !== t.legend.show) {
                var r = i.legendData, o = r.points, s = r.area, l = t.legend.padding * t.pix, c = t.legend.fontSize * t.pix, u = 15 * t.pix, h = 5 * t.pix, d = t.legend.itemGap * t.pix, p = Math.max(t.legend.lineHeight * t.pix, c);
                n.beginPath(), n.setLineWidth(t.legend.borderWidth * t.pix), n.setStrokeStyle(t.legend.borderColor), 
                n.setFillStyle(t.legend.backgroundColor), n.moveTo(s.start.x, s.start.y), n.rect(s.start.x, s.start.y, s.width, s.height), 
                n.closePath(), n.fill(), n.stroke(), o.forEach(function(e, i) {
                    var o, f = 0;
                    f = r.widthArr[i], o = r.heightArr[i];
                    var g = 0, x = 0;
                    if ("top" == t.legend.position || "bottom" == t.legend.position) {
                        switch (t.legend.float) {
                          case "left":
                            g = s.start.x + l;
                            break;

                          case "right":
                            g = s.start.x + s.width - f;
                            break;

                          default:
                            g = s.start.x + (s.width - f) / 2;
                        }
                        x = s.start.y + l + i * p;
                    } else f = 0 == i ? 0 : r.widthArr[i - 1], g = s.start.x + l + f, x = s.start.y + l + (s.height - o) / 2;
                    n.setFontSize(a.fontSize);
                    for (var y = 0; y < e.length; y++) {
                        var v = e[y];
                        switch (v.area = [ 0, 0, 0, 0 ], v.area[0] = g, v.area[1] = x, v.area[3] = x + p, 
                        n.beginPath(), n.setLineWidth(1 * t.pix), n.setStrokeStyle(v.show ? v.color : t.legend.hiddenColor), 
                        n.setFillStyle(v.show ? v.color : t.legend.hiddenColor), v.legendShape) {
                          case "line":
                            n.moveTo(g, x + .5 * p - 2 * t.pix), n.fillRect(g, x + .5 * p - 2 * t.pix, 15 * t.pix, 4 * t.pix);
                            break;

                          case "triangle":
                            n.moveTo(g + 7.5 * t.pix, x + .5 * p - 5 * t.pix), n.lineTo(g + 2.5 * t.pix, x + .5 * p + 5 * t.pix), 
                            n.lineTo(g + 12.5 * t.pix, x + .5 * p + 5 * t.pix), n.lineTo(g + 7.5 * t.pix, x + .5 * p - 5 * t.pix);
                            break;

                          case "diamond":
                            n.moveTo(g + 7.5 * t.pix, x + .5 * p - 5 * t.pix), n.lineTo(g + 2.5 * t.pix, x + .5 * p), 
                            n.lineTo(g + 7.5 * t.pix, x + .5 * p + 5 * t.pix), n.lineTo(g + 12.5 * t.pix, x + .5 * p), 
                            n.lineTo(g + 7.5 * t.pix, x + .5 * p - 5 * t.pix);
                            break;

                          case "circle":
                            n.moveTo(g + 7.5 * t.pix, x + .5 * p), n.arc(g + 7.5 * t.pix, x + .5 * p, 5 * t.pix, 0, 2 * Math.PI);
                            break;

                          case "rect":
                            n.moveTo(g, x + .5 * p - 5 * t.pix), n.fillRect(g, x + .5 * p - 5 * t.pix, 15 * t.pix, 10 * t.pix);
                            break;

                          case "square":
                            n.moveTo(g + 5 * t.pix, x + .5 * p - 5 * t.pix), n.fillRect(g + 5 * t.pix, x + .5 * p - 5 * t.pix, 10 * t.pix, 10 * t.pix);
                            break;

                          case "none":
                            break;

                          default:
                            n.moveTo(g, x + .5 * p - 5 * t.pix), n.fillRect(g, x + .5 * p - 5 * t.pix, 15 * t.pix, 10 * t.pix);
                        }
                        n.closePath(), n.fill(), n.stroke(), g += u + h;
                        var b = .5 * p + .5 * c - 2, T = v.legendText ? v.legendText : v.name;
                        n.beginPath(), n.setFontSize(c), n.setFillStyle(v.show ? t.legend.fontColor : t.legend.hiddenColor), 
                        n.fillText(T, g, x + b), n.closePath(), n.stroke(), "top" == t.legend.position || "bottom" == t.legend.position ? (g += m(T, c, n) + d, 
                        v.area[2] = g) : (v.area[2] = g + m(T, c, n) + d, g -= u + h, x += p);
                    }
                });
            }
        }
        function ze(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                activeOpacity: .5,
                activeRadius: 10,
                offsetAngle: 0,
                labelWidth: 15,
                ringWidth: 30,
                customRadius: 0,
                border: !1,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                centerColor: "#FFFFFF",
                linearType: "none",
                customColor: []
            }, "pie" == t.type ? t.extra.pie : t.extra.ring), o = {
                x: t.area[3] + (t.width - t.area[1] - t.area[3]) / 2,
                y: t.area[0] + (t.height - t.area[0] - t.area[2]) / 2
            };
            0 == a.pieChartLinePadding && (a.pieChartLinePadding = r.activeRadius * t.pix);
            var l = Math.min((t.width - t.area[1] - t.area[3]) / 2 - a.pieChartLinePadding - a.pieChartTextPadding - a._pieTextMaxLength_, (t.height - t.area[0] - t.area[2]) / 2 - a.pieChartLinePadding - a.pieChartTextPadding);
            l = l < 10 ? 10 : l, r.customRadius > 0 && (l = r.customRadius * t.pix), e = z(e, l, i);
            var u = r.activeRadius * t.pix;
            if (r.customColor = y(r.linearType, r.customColor, e, a), (e = e.map(function(e) {
                return e._start_ += r.offsetAngle * Math.PI / 180, e;
            })).forEach(function(e, a) {
                t.tooltip && t.tooltip.index == a && (n.beginPath(), n.setFillStyle(c(e.color, r.activeOpacity || .5)), 
                n.moveTo(o.x, o.y), n.arc(o.x, o.y, e._radius_ + u, e._start_, e._start_ + 2 * e._proportion_ * Math.PI), 
                n.closePath(), n.fill()), n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), 
                n.lineJoin = "round", n.setStrokeStyle(r.borderColor);
                var i, s = e.color;
                "custom" == r.linearType && ((i = n.createCircularGradient ? n.createCircularGradient(o.x, o.y, e._radius_) : n.createRadialGradient(o.x, o.y, 0, o.x, o.y, e._radius_)).addColorStop(0, c(r.customColor[e.linearIndex], 1)), 
                i.addColorStop(1, c(e.color, 1)), s = i), n.setFillStyle(s), n.moveTo(o.x, o.y), 
                n.arc(o.x, o.y, e._radius_, e._start_, e._start_ + 2 * e._proportion_ * Math.PI), 
                n.closePath(), n.fill(), 1 == r.border && n.stroke();
            }), "ring" === t.type) {
                var h = .6 * l;
                "number" == typeof r.ringWidth && r.ringWidth > 0 && (h = Math.max(0, l - r.ringWidth * t.pix)), 
                n.beginPath(), n.setFillStyle(r.centerColor), n.moveTo(o.x, o.y), n.arc(o.x, o.y, h, 0, 2 * Math.PI), 
                n.closePath(), n.fill();
            }
            return !1 !== t.dataLabel && 1 === i && ve(e, t, a, n, 0, o), 1 === i && "ring" === t.type && he(t, a, n, o), 
            {
                center: o,
                radius: l,
                series: e
            };
        }
        function Ne(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                type: "area",
                activeOpacity: .5,
                activeRadius: 10,
                offsetAngle: 0,
                labelWidth: 15,
                border: !1,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                linearType: "none",
                customColor: []
            }, t.extra.rose);
            0 == a.pieChartLinePadding && (a.pieChartLinePadding = r.activeRadius * t.pix);
            var o = {
                x: t.area[3] + (t.width - t.area[1] - t.area[3]) / 2,
                y: t.area[0] + (t.height - t.area[0] - t.area[2]) / 2
            }, l = Math.min((t.width - t.area[1] - t.area[3]) / 2 - a.pieChartLinePadding - a.pieChartTextPadding - a._pieTextMaxLength_, (t.height - t.area[0] - t.area[2]) / 2 - a.pieChartLinePadding - a.pieChartTextPadding);
            l = l < 10 ? 10 : l;
            var u = r.minRadius || .5 * l;
            l < u && (l = u + 10), e = j(e, r.type, u, l, i);
            var h = r.activeRadius * t.pix;
            return r.customColor = y(r.linearType, r.customColor, e, a), (e = e.map(function(e) {
                return e._start_ += (r.offsetAngle || 0) * Math.PI / 180, e;
            })).forEach(function(e, a) {
                t.tooltip && t.tooltip.index == a && (n.beginPath(), n.setFillStyle(c(e.color, r.activeOpacity || .5)), 
                n.moveTo(o.x, o.y), n.arc(o.x, o.y, h + e._radius_, e._start_, e._start_ + 2 * e._rose_proportion_ * Math.PI), 
                n.closePath(), n.fill()), n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), 
                n.lineJoin = "round", n.setStrokeStyle(r.borderColor);
                var i, s = e.color;
                "custom" == r.linearType && ((i = n.createCircularGradient ? n.createCircularGradient(o.x, o.y, e._radius_) : n.createRadialGradient(o.x, o.y, 0, o.x, o.y, e._radius_)).addColorStop(0, c(r.customColor[e.linearIndex], 1)), 
                i.addColorStop(1, c(e.color, 1)), s = i), n.setFillStyle(s), n.moveTo(o.x, o.y), 
                n.arc(o.x, o.y, e._radius_, e._start_, e._start_ + 2 * e._rose_proportion_ * Math.PI), 
                n.closePath(), n.fill(), 1 == r.border && n.stroke();
            }), !1 !== t.dataLabel && 1 === i && ve(e, t, a, n, 0, o), {
                center: o,
                radius: l,
                series: e
            };
        }
        function je(e, t, a, n) {
            var i, r, o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, l = s({}, {
                startAngle: .75,
                endAngle: .25,
                type: "default",
                direction: "cw",
                lineCap: "round",
                width: 12,
                gap: 2,
                linearType: "none",
                customColor: []
            }, t.extra.arcbar);
            e = U(e, l, o), i = l.centerX || l.centerY ? {
                x: l.centerX ? l.centerX : t.width / 2,
                y: l.centerY ? l.centerY : t.height / 2
            } : {
                x: t.width / 2,
                y: t.height / 2
            }, l.radius ? r = l.radius : (r = Math.min(i.x, i.y), r -= 5 * t.pix, r -= l.width / 2), 
            r = r < 10 ? 10 : r, l.customColor = y(l.linearType, l.customColor, e, a);
            for (var u = 0; u < e.length; u++) {
                var h = e[u];
                n.setLineWidth(l.width * t.pix), n.setStrokeStyle(l.backgroundColor || "#E9E9E9"), 
                n.setLineCap(l.lineCap), n.beginPath(), "default" == l.type ? n.arc(i.x, i.y, r - (l.width * t.pix + l.gap * t.pix) * u, l.startAngle * Math.PI, l.endAngle * Math.PI, "ccw" == l.direction) : n.arc(i.x, i.y, r - (l.width * t.pix + l.gap * t.pix) * u, 0, 2 * Math.PI, "ccw" == l.direction), 
                n.stroke();
                var d = h.color;
                if ("custom" == l.linearType) {
                    var p = n.createLinearGradient(i.x - r, i.y, i.x + r, i.y);
                    p.addColorStop(1, c(l.customColor[h.linearIndex], 1)), p.addColorStop(0, c(h.color, 1)), 
                    d = p;
                }
                n.setLineWidth(l.width * t.pix), n.setStrokeStyle(d), n.setLineCap(l.lineCap), n.beginPath(), 
                n.arc(i.x, i.y, r - (l.width * t.pix + l.gap * t.pix) * u, l.startAngle * Math.PI, h._proportion_ * Math.PI, "ccw" == l.direction), 
                n.stroke();
            }
            return he(t, a, n, i), {
                center: i,
                radius: r,
                series: e
            };
        }
        function Ue(e, t, a, n, i) {
            var r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1, o = s({}, {
                type: "default",
                startAngle: .75,
                endAngle: .25,
                width: 15,
                labelOffset: 13,
                splitLine: {
                    fixRadius: 0,
                    splitNumber: 10,
                    width: 15,
                    color: "#FFFFFF",
                    childNumber: 5,
                    childWidth: 5
                },
                pointer: {
                    width: 15,
                    color: "auto"
                }
            }, a.extra.gauge);
            null == o.oldAngle && (o.oldAngle = o.startAngle), null == o.oldData && (o.oldData = 0), 
            e = q(e, o.startAngle, o.endAngle);
            var l = {
                x: a.width / 2,
                y: a.height / 2
            }, u = Math.min(l.x, l.y);
            u -= 5 * a.pix;
            var h = (u = (u -= o.width / 2) < 10 ? 10 : u) - o.width, d = 0;
            if ("progress" == o.type) {
                var p = u - 3 * o.width;
                i.beginPath();
                var f = i.createLinearGradient(l.x, l.y - p, l.x, l.y + p);
                f.addColorStop("0", c(t[0].color, .3)), f.addColorStop("1.0", c("#FFFFFF", .1)), 
                i.setFillStyle(f), i.arc(l.x, l.y, p, 0, 2 * Math.PI, !1), i.fill(), i.setLineWidth(o.width), 
                i.setStrokeStyle(c(t[0].color, .3)), i.setLineCap("round"), i.beginPath(), i.arc(l.x, l.y, h, o.startAngle * Math.PI, o.endAngle * Math.PI, !1), 
                i.stroke(), d = o.endAngle < o.startAngle ? 2 + o.endAngle - o.startAngle : o.startAngle - o.endAngle, 
                o.splitLine.splitNumber;
                var g = d / o.splitLine.splitNumber / o.splitLine.childNumber, x = -u - .5 * o.width - o.splitLine.fixRadius, y = -u - o.width - o.splitLine.fixRadius + o.splitLine.width;
                i.save(), i.translate(l.x, l.y), i.rotate((o.startAngle - 1) * Math.PI);
                for (var v = o.splitLine.splitNumber * o.splitLine.childNumber + 1, m = t[0].data * r, b = 0; b < v; b++) i.beginPath(), 
                m > b / v ? i.setStrokeStyle(c(t[0].color, 1)) : i.setStrokeStyle(c(t[0].color, .3)), 
                i.setLineWidth(3 * a.pix), i.moveTo(x, 0), i.lineTo(y, 0), i.stroke(), i.rotate(g * Math.PI);
                i.restore(), t = W(t, o, r), i.setLineWidth(o.width), i.setStrokeStyle(t[0].color), 
                i.setLineCap("round"), i.beginPath(), i.arc(l.x, l.y, h, o.startAngle * Math.PI, t[0]._proportion_ * Math.PI, !1), 
                i.stroke();
                var T = u - 2.5 * o.width;
                i.save(), i.translate(l.x, l.y), i.rotate((t[0]._proportion_ - 1) * Math.PI), i.beginPath(), 
                i.setLineWidth(o.width / 3);
                var w = i.createLinearGradient(0, .6 * -T, 0, .6 * T);
                w.addColorStop("0", c("#FFFFFF", 0)), w.addColorStop("0.5", c(t[0].color, 1)), w.addColorStop("1.0", c("#FFFFFF", 0)), 
                i.setStrokeStyle(w), i.arc(0, 0, T, .85 * Math.PI, 1.15 * Math.PI, !1), i.stroke(), 
                i.beginPath(), i.setLineWidth(1), i.setStrokeStyle(t[0].color), i.setFillStyle(t[0].color), 
                i.moveTo(-T - o.width / 3 / 2, -4), i.lineTo(-T - o.width / 3 / 2 - 4, 0), i.lineTo(-T - o.width / 3 / 2, 4), 
                i.lineTo(-T - o.width / 3 / 2, -4), i.stroke(), i.fill(), i.restore();
            } else {
                i.setLineWidth(o.width), i.setLineCap("butt");
                for (var S = 0; S < e.length; S++) {
                    var P = e[S];
                    i.beginPath(), i.setStrokeStyle(P.color), i.arc(l.x, l.y, u, P._startAngle_ * Math.PI, P._endAngle_ * Math.PI, !1), 
                    i.stroke();
                }
                i.save();
                var k = (d = o.endAngle < o.startAngle ? 2 + o.endAngle - o.startAngle : o.startAngle - o.endAngle) / o.splitLine.splitNumber, A = d / o.splitLine.splitNumber / o.splitLine.childNumber, _ = -u - .5 * o.width - o.splitLine.fixRadius, C = -u - .5 * o.width - o.splitLine.fixRadius + o.splitLine.width, D = -u - .5 * o.width - o.splitLine.fixRadius + o.splitLine.childWidth;
                i.translate(l.x, l.y), i.rotate((o.startAngle - 1) * Math.PI);
                for (var B = 0; B < o.splitLine.splitNumber + 1; B++) i.beginPath(), i.setStrokeStyle(o.splitLine.color), 
                i.setLineWidth(2 * a.pix), i.moveTo(_, 0), i.lineTo(C, 0), i.stroke(), i.rotate(k * Math.PI);
                i.restore(), i.save(), i.translate(l.x, l.y), i.rotate((o.startAngle - 1) * Math.PI);
                for (var I = 0; I < o.splitLine.splitNumber * o.splitLine.childNumber + 1; I++) i.beginPath(), 
                i.setStrokeStyle(o.splitLine.color), i.setLineWidth(1 * a.pix), i.moveTo(_, 0), 
                i.lineTo(D, 0), i.stroke(), i.rotate(A * Math.PI);
                i.restore(), t = K(t, e, o, r);
                for (var R = 0; R < t.length; R++) {
                    var L = t[R];
                    i.save(), i.translate(l.x, l.y), i.rotate((L._proportion_ - 1) * Math.PI), i.beginPath(), 
                    i.setFillStyle(L.color), i.moveTo(o.pointer.width, 0), i.lineTo(0, -o.pointer.width / 2), 
                    i.lineTo(-h, 0), i.lineTo(0, o.pointer.width / 2), i.lineTo(o.pointer.width, 0), 
                    i.closePath(), i.fill(), i.beginPath(), i.setFillStyle("#FFFFFF"), i.arc(0, 0, o.pointer.width / 6, 0, 2 * Math.PI, !1), 
                    i.fill(), i.restore();
                }
                !1 !== a.dataLabel && xe(o, u, l, a, n, i);
            }
            return he(a, n, i, l), 1 === r && "gauge" === a.type && (a.extra.gauge.oldAngle = t[0]._proportion_, 
            a.extra.gauge.oldData = t[0].data), {
                center: l,
                radius: u,
                innerRadius: h,
                categories: e,
                totalAngle: d
            };
        }
        function We(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                gridColor: "#cccccc",
                gridType: "radar",
                gridEval: 1,
                axisLabel: !1,
                axisLabelTofix: 0,
                labelShow: !0,
                labelColor: "#666666",
                labelPointShow: !1,
                labelPointRadius: 3,
                labelPointColor: "#cccccc",
                opacity: .2,
                gridCount: 3,
                border: !1,
                borderWidth: 2,
                linearType: "none",
                customColor: []
            }, t.extra.radar), o = k(t.categories.length), l = {
                x: t.area[3] + (t.width - t.area[1] - t.area[3]) / 2,
                y: t.area[0] + (t.height - t.area[0] - t.area[2]) / 2
            }, u = (t.width - t.area[1] - t.area[3]) / 2, h = (t.height - t.area[0] - t.area[2]) / 2, d = Math.min(u - (P(t.categories, a.fontSize, n) + a.radarLabelTextMargin), h - a.radarLabelTextMargin);
            d = (d -= a.radarLabelTextMargin * t.pix) < 10 ? 10 : d, d = r.radius ? r.radius : d, 
            n.beginPath(), n.setLineWidth(1 * t.pix), n.setStrokeStyle(r.gridColor), o.forEach(function(e, t) {
                var a = f(d * Math.cos(e), d * Math.sin(e), l);
                n.moveTo(l.x, l.y), t % r.gridEval == 0 && n.lineTo(a.x, a.y);
            }), n.stroke(), n.closePath();
            for (var p = function(e) {
                var a = {};
                if (n.beginPath(), n.setLineWidth(1 * t.pix), n.setStrokeStyle(r.gridColor), "radar" == r.gridType) o.forEach(function(t, i) {
                    var o = f(d / r.gridCount * e * Math.cos(t), d / r.gridCount * e * Math.sin(t), l);
                    0 === i ? (a = o, n.moveTo(o.x, o.y)) : n.lineTo(o.x, o.y);
                }), n.lineTo(a.x, a.y); else {
                    var i = f(d / r.gridCount * e * Math.cos(1.5), d / r.gridCount * e * Math.sin(1.5), l);
                    n.arc(l.x, l.y, l.y - i.y, 0, 2 * Math.PI, !1);
                }
                n.stroke(), n.closePath();
            }, g = 1; g <= r.gridCount; g++) p(g);
            r.customColor = y(r.linearType, r.customColor, e, a);
            var x = E(o, l, d, e, t, i);
            if (x.forEach(function(a, i) {
                n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), n.setStrokeStyle(a.color);
                var o, s = c(a.color, r.opacity);
                ("custom" == r.linearType && ((o = n.createCircularGradient ? n.createCircularGradient(l.x, l.y, d) : n.createRadialGradient(l.x, l.y, 0, l.x, l.y, d)).addColorStop(0, c(r.customColor[e[i].linearIndex], r.opacity)), 
                o.addColorStop(1, c(a.color, r.opacity)), s = o), n.setFillStyle(s), a.data.forEach(function(e, t) {
                    0 === t ? n.moveTo(e.position.x, e.position.y) : n.lineTo(e.position.x, e.position.y);
                }), n.closePath(), n.fill(), !0 === r.border && n.stroke(), n.closePath(), !1 !== t.dataPointShape) && ce(a.data.map(function(e) {
                    return e.position;
                }), a.color, a.pointShape, n, t);
            }), !0 === r.axisLabel) {
                var v = Math.max(r.max, Math.max.apply(null, b(e))), m = d / r.gridCount, T = t.fontSize * t.pix;
                for (n.setFontSize(T), n.setFillStyle(t.fontColor), n.setTextAlign("left"), g = 0; g < r.gridCount + 1; g++) {
                    var w = g * v / r.gridCount;
                    w = w.toFixed(r.axisLabelTofix), n.fillText(String(w), l.x + 3 * t.pix, l.y - g * m + T / 2);
                }
            }
            return ye(o, d, l, t, a, n), !1 !== t.dataLabel && 1 === i && (x.forEach(function(e, i) {
                n.beginPath();
                var r = e.textSize * t.pix || a.fontSize;
                n.setFontSize(r), n.setFillStyle(e.textColor || t.fontColor), e.data.forEach(function(e, t) {
                    Math.abs(e.position.x - l.x) < 2 ? e.position.y < l.y ? (n.setTextAlign("center"), 
                    n.fillText(e.value, e.position.x, e.position.y - 4)) : (n.setTextAlign("center"), 
                    n.fillText(e.value, e.position.x, e.position.y + r + 2)) : e.position.x < l.x ? (n.setTextAlign("right"), 
                    n.fillText(e.value, e.position.x - 4, e.position.y + r / 2 - 2)) : (n.setTextAlign("left"), 
                    n.fillText(e.value, e.position.x + 4, e.position.y + r / 2 - 2));
                }), n.closePath(), n.stroke();
            }), n.setTextAlign("left")), {
                center: l,
                radius: d,
                angleList: o
            };
        }
        function qe(e, t) {
            var a = Array(2), n = 20037508.34 * e / 180, i = Math.log(Math.tan((90 + t) * Math.PI / 360)) / (Math.PI / 180);
            return i = 20037508.34 * i / 180, a[0] = n, a[1] = i, a;
        }
        function Ke(e, t, a, n, i, r) {
            return {
                x: (t - a.xMin) * n + i,
                y: (a.yMax - e) * n + r
            };
        }
        function Ge(e, t, a) {
            return t[1] != a[1] && (!(t[1] > e[1] && a[1] > e[1]) && (!(t[1] < e[1] && a[1] < e[1]) && (!(t[1] == e[1] && a[1] > e[1]) && (!(a[1] == e[1] && t[1] > e[1]) && (!(t[0] < e[0] && a[1] < e[1]) && !(a[0] - (a[0] - t[0]) * (a[1] - e[1]) / (a[1] - t[1]) < e[0]))))));
        }
        function He(e, t, a) {
            for (var n = 0, i = 0; i < t.length; i++) {
                var r = t[i][0];
                1 == t.length && (r = t[i][0]);
                for (var o = 0; o < r.length - 1; o++) {
                    var s = r[o], l = r[o + 1];
                    a && (s = qe(r[o][0], r[o][1]), l = qe(r[o + 1][0], r[o + 1][1])), Ge(e, s, l) && (n += 1);
                }
            }
            return n % 2 == 1;
        }
        function Je(e, t, a, n) {
            var i, r, o = s({}, {
                border: !0,
                mercator: !1,
                borderWidth: 1,
                active: !0,
                borderColor: "#666666",
                fillOpacity: .6,
                activeBorderColor: "#f04864",
                activeFillColor: "#facc14",
                activeFillOpacity: 1
            }, t.extra.map), l = e, u = function(e) {
                for (var t, a = {
                    xMin: 180,
                    xMax: 0,
                    yMin: 90,
                    yMax: 0
                }, n = 0; n < e.length; n++) for (var i = e[n].geometry.coordinates, r = 0; r < i.length; r++) {
                    1 == (t = i[r]).length && (t = t[0]);
                    for (var o = 0; o < t.length; o++) {
                        var s = {
                            x: t[o][0],
                            y: t[o][1]
                        };
                        a.xMin = a.xMin < s.x ? a.xMin : s.x, a.xMax = a.xMax > s.x ? a.xMax : s.x, a.yMin = a.yMin < s.y ? a.yMin : s.y, 
                        a.yMax = a.yMax > s.y ? a.yMax : s.y;
                    }
                }
                return a;
            }(l);
            if (o.mercator) {
                var h = qe(u.xMax, u.yMax), d = qe(u.xMin, u.yMin);
                u.xMax = h[0], u.yMax = h[1], u.xMin = d[0], u.yMin = d[1];
            }
            for (var p = t.width / Math.abs(u.xMax - u.xMin), f = t.height / Math.abs(u.yMax - u.yMin), g = p < f ? p : f, x = t.width / 2 - Math.abs(u.xMax - u.xMin) / 2 * g, y = t.height / 2 - Math.abs(u.yMax - u.yMin) / 2 * g, v = 0; v < l.length; v++) {
                n.beginPath(), n.setLineWidth(o.borderWidth * t.pix), n.setStrokeStyle(o.borderColor), 
                n.setFillStyle(c(e[v].color, e[v].fillOpacity || o.fillOpacity)), 1 == o.active && t.tooltip && t.tooltip.index == v && (n.setStrokeStyle(o.activeBorderColor), 
                n.setFillStyle(c(o.activeFillColor, o.activeFillOpacity)));
                for (var b = l[v].geometry.coordinates, T = 0; T < b.length; T++) {
                    1 == (i = b[T]).length && (i = i[0]);
                    for (var w = 0; w < i.length; w++) {
                        var S = Array(2);
                        r = Ke((S = o.mercator ? qe(i[w][0], i[w][1]) : i[w])[1], S[0], u, g, x, y), 0 === w ? (n.beginPath(), 
                        n.moveTo(r.x, r.y)) : n.lineTo(r.x, r.y);
                    }
                    n.fill(), 1 == o.border && n.stroke();
                }
            }
            if (1 == t.dataLabel) for (v = 0; v < l.length; v++) {
                var P = l[v].properties.centroid;
                if (P) {
                    o.mercator && (P = qe(l[v].properties.centroid[0], l[v].properties.centroid[1])), 
                    r = Ke(P[1], P[0], u, g, x, y);
                    var k = l[v].textSize * t.pix || a.fontSize, A = l[v].textColor || t.fontColor;
                    o.active && o.activeTextColor && t.tooltip && t.tooltip.index == v && (A = o.activeTextColor);
                    var _ = l[v].properties.name;
                    n.beginPath(), n.setFontSize(k), n.setFillStyle(A), n.fillText(_, r.x - m(_, k, n) / 2, r.y + k / 2), 
                    n.closePath(), n.stroke();
                }
            }
            t.chartData.mapData = {
                bounds: u,
                scale: g,
                xoffset: x,
                yoffset: y,
                mercator: o.mercator
            }, Le(t, a, n, 1), n.draw();
        }
        function $e(e, t, a) {
            a = 0 == a ? 1 : a;
            for (var n = [], i = 0; i < a; i++) n[i] = Math.random();
            return Math.floor(n.reduce(function(e, t) {
                return e + t;
            }) / a * (t - e)) + e;
        }
        function Xe(e, t, a, n) {
            for (var i = !1, r = 0; r < t.length; r++) if (t[r].area) {
                if (!(e[3] < t[r].area[1] || e[0] > t[r].area[2] || e[1] > t[r].area[3] || e[2] < t[r].area[0])) {
                    i = !0;
                    break;
                }
                if (e[0] < 0 || e[1] < 0 || e[2] > a || e[3] > n) {
                    i = !0;
                    break;
                }
                i = !1;
            }
            return i;
        }
        function Ve(e, t, a) {
            var n = e.series;
            switch (t) {
              case "normal":
                for (var i = 0; i < n.length; i++) {
                    for (var r = n[i].name, o = n[i].textSize * e.pix, s = m(r, o, a), l = void 0, c = void 0, u = void 0, h = 0; ;) {
                        if (h++, l = $e(-e.width / 2, e.width / 2, 5) - s / 2, c = $e(-e.height / 2, e.height / 2, 5) + o / 2, 
                        !Xe(u = [ l - 5 + e.width / 2, c - 5 - o + e.height / 2, l + s + 5 + e.width / 2, c + 5 + e.height / 2 ], n, e.width, e.height)) break;
                        if (1e3 == h) {
                            u = [ -100, -100, -100, -100 ];
                            break;
                        }
                    }
                    n[i].area = u;
                }
                break;

              case "vertical":
                for (var d = 0; d < n.length; d++) {
                    for (var p = n[d].name, f = n[d].textSize * e.pix, g = m(p, f, a), x = Math.random() > .7, y = void 0, v = void 0, b = void 0, T = void 0, w = 0; ;) {
                        w++;
                        var S = void 0;
                        if (x ? (y = $e(-e.width / 2, e.width / 2, 5) - g / 2, b = [ (v = $e(-e.height / 2, e.height / 2, 5) + f / 2) - 5 - g + e.width / 2, -y - 5 + e.height / 2, v + 5 + e.width / 2, -y + f + 5 + e.height / 2 ], 
                        S = Xe(T = [ e.width - (e.width / 2 - e.height / 2) - (-y + f + 5 + e.height / 2) - 5, e.height / 2 - e.width / 2 + (v - 5 - g + e.width / 2) - 5, e.width - (e.width / 2 - e.height / 2) - (-y + f + 5 + e.height / 2) + f, e.height / 2 - e.width / 2 + (v - 5 - g + e.width / 2) + g + 5 ], n, e.height, e.width)) : (y = $e(-e.width / 2, e.width / 2, 5) - g / 2, 
                        v = $e(-e.height / 2, e.height / 2, 5) + f / 2, S = Xe(b = [ y - 5 + e.width / 2, v - 5 - f + e.height / 2, y + g + 5 + e.width / 2, v + 5 + e.height / 2 ], n, e.width, e.height)), 
                        !S) break;
                        if (1e3 == w) {
                            b = [ -1e3, -1e3, -1e3, -1e3 ];
                            break;
                        }
                    }
                    x ? (n[d].area = T, n[d].areav = b) : n[d].area = b, n[d].rotate = x;
                }
            }
            return n;
        }
        function Ye(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                type: "normal",
                autoColors: !0
            }, t.extra.word);
            t.chartData.wordCloudData || (t.chartData.wordCloudData = Ve(t, r.type, n)), n.beginPath(), 
            n.setFillStyle(t.background), n.rect(0, 0, t.width, t.height), n.fill(), n.save();
            var o = t.chartData.wordCloudData;
            n.translate(t.width / 2, t.height / 2);
            for (var l = 0; l < o.length; l++) {
                n.save(), o[l].rotate && n.rotate(90 * Math.PI / 180);
                var c = o[l].name, u = o[l].textSize * t.pix, h = m(c, u, n);
                n.beginPath(), n.setStrokeStyle(o[l].color), n.setFillStyle(o[l].color), n.setFontSize(u), 
                o[l].rotate ? o[l].areav[0] > 0 && (t.tooltip && t.tooltip.index == l ? n.strokeText(c, (o[l].areav[0] + 5 - t.width / 2) * i - h * (1 - i) / 2, (o[l].areav[1] + 5 + u - t.height / 2) * i) : n.fillText(c, (o[l].areav[0] + 5 - t.width / 2) * i - h * (1 - i) / 2, (o[l].areav[1] + 5 + u - t.height / 2) * i)) : o[l].area[0] > 0 && (t.tooltip && t.tooltip.index == l ? n.strokeText(c, (o[l].area[0] + 5 - t.width / 2) * i - h * (1 - i) / 2, (o[l].area[1] + 5 + u - t.height / 2) * i) : n.fillText(c, (o[l].area[0] + 5 - t.width / 2) * i - h * (1 - i) / 2, (o[l].area[1] + 5 + u - t.height / 2) * i)), 
                n.stroke(), n.restore();
            }
            n.restore();
        }
        function Qe(e, t, a, n) {
            var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, r = s({}, {
                type: "funnel",
                activeWidth: 10,
                activeOpacity: .3,
                border: !1,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                fillOpacity: 1,
                minSize: 0,
                labelAlign: "right",
                linearType: "none",
                customColor: []
            }, t.extra.funnel), o = (t.height - t.area[0] - t.area[2]) / e.length, l = {
                x: t.area[3] + (t.width - t.area[1] - t.area[3]) / 2,
                y: t.height - t.area[2]
            }, u = r.activeWidth * t.pix, h = Math.min((t.width - t.area[1] - t.area[3]) / 2 - u, (t.height - t.area[0] - t.area[2]) / 2 - u), d = N(e, h, r, o, i);
            if (n.save(), n.translate(l.x, l.y), r.customColor = y(r.linearType, r.customColor, e, a), 
            "pyramid" == r.type) for (var p = 0; p < d.length; p++) {
                if (p == d.length - 1) {
                    t.tooltip && t.tooltip.index == p && (n.beginPath(), n.setFillStyle(c(d[p].color, r.activeOpacity)), 
                    n.moveTo(-u, -o), n.lineTo(-d[p].radius - u, 0), n.lineTo(d[p].radius + u, 0), n.lineTo(u, -o), 
                    n.lineTo(-u, -o), n.closePath(), n.fill()), d[p].funnelArea = [ l.x - d[p].radius, l.y - o * (p + 1), l.x + d[p].radius, l.y - o * p ], 
                    n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), n.setStrokeStyle(r.borderColor);
                    var f = c(d[p].color, r.fillOpacity);
                    if ("custom" == r.linearType) {
                        var g = n.createLinearGradient(d[p].radius, -o, -d[p].radius, -o);
                        g.addColorStop(0, c(d[p].color, r.fillOpacity)), g.addColorStop(.5, c(r.customColor[d[p].linearIndex], r.fillOpacity)), 
                        g.addColorStop(1, c(d[p].color, r.fillOpacity)), f = g;
                    }
                    n.setFillStyle(f), n.moveTo(0, -o), n.lineTo(-d[p].radius, 0), n.lineTo(d[p].radius, 0), 
                    n.lineTo(0, -o), n.closePath(), n.fill(), 1 == r.border && n.stroke();
                } else t.tooltip && t.tooltip.index == p && (n.beginPath(), n.setFillStyle(c(d[p].color, r.activeOpacity)), 
                n.moveTo(0, 0), n.lineTo(-d[p].radius - u, 0), n.lineTo(-d[p + 1].radius - u, -o), 
                n.lineTo(d[p + 1].radius + u, -o), n.lineTo(d[p].radius + u, 0), n.lineTo(0, 0), 
                n.closePath(), n.fill()), d[p].funnelArea = [ l.x - d[p].radius, l.y - o * (p + 1), l.x + d[p].radius, l.y - o * p ], 
                n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), n.setStrokeStyle(r.borderColor), 
                f = c(d[p].color, r.fillOpacity), "custom" == r.linearType && ((g = n.createLinearGradient(d[p].radius, -o, -d[p].radius, -o)).addColorStop(0, c(d[p].color, r.fillOpacity)), 
                g.addColorStop(.5, c(r.customColor[d[p].linearIndex], r.fillOpacity)), g.addColorStop(1, c(d[p].color, r.fillOpacity)), 
                f = g), n.setFillStyle(f), n.moveTo(0, 0), n.lineTo(-d[p].radius, 0), n.lineTo(-d[p + 1].radius, -o), 
                n.lineTo(d[p + 1].radius, -o), n.lineTo(d[p].radius, 0), n.lineTo(0, 0), n.closePath(), 
                n.fill(), 1 == r.border && n.stroke();
                n.translate(0, -o);
            } else {
                n.translate(0, -(d.length - 1) * o);
                for (var x = 0; x < d.length; x++) x == d.length - 1 ? (t.tooltip && t.tooltip.index == x && (n.beginPath(), 
                n.setFillStyle(c(d[x].color, r.activeOpacity)), n.moveTo(-u - r.minSize / 2, 0), 
                n.lineTo(-d[x].radius - u, -o), n.lineTo(d[x].radius + u, -o), n.lineTo(u + r.minSize / 2, 0), 
                n.lineTo(-u - r.minSize / 2, 0), n.closePath(), n.fill()), d[x].funnelArea = [ l.x - d[x].radius, l.y - o, l.x + d[x].radius, l.y ], 
                n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), n.setStrokeStyle(r.borderColor), 
                f = c(d[x].color, r.fillOpacity), "custom" == r.linearType && ((g = n.createLinearGradient(d[x].radius, -o, -d[x].radius, -o)).addColorStop(0, c(d[x].color, r.fillOpacity)), 
                g.addColorStop(.5, c(r.customColor[d[x].linearIndex], r.fillOpacity)), g.addColorStop(1, c(d[x].color, r.fillOpacity)), 
                f = g), n.setFillStyle(f), n.moveTo(0, 0), n.lineTo(-r.minSize / 2, 0), n.lineTo(-d[x].radius, -o), 
                n.lineTo(d[x].radius, -o), n.lineTo(r.minSize / 2, 0), n.lineTo(0, 0), n.closePath(), 
                n.fill(), 1 == r.border && n.stroke()) : (t.tooltip && t.tooltip.index == x && (n.beginPath(), 
                n.setFillStyle(c(d[x].color, r.activeOpacity)), n.moveTo(0, 0), n.lineTo(-d[x + 1].radius - u, 0), 
                n.lineTo(-d[x].radius - u, -o), n.lineTo(d[x].radius + u, -o), n.lineTo(d[x + 1].radius + u, 0), 
                n.lineTo(0, 0), n.closePath(), n.fill()), d[x].funnelArea = [ l.x - d[x].radius, l.y - o * (d.length - x), l.x + d[x].radius, l.y - o * (d.length - x - 1) ], 
                n.beginPath(), n.setLineWidth(r.borderWidth * t.pix), n.setStrokeStyle(r.borderColor), 
                f = c(d[x].color, r.fillOpacity), "custom" == r.linearType && ((g = n.createLinearGradient(d[x].radius, -o, -d[x].radius, -o)).addColorStop(0, c(d[x].color, r.fillOpacity)), 
                g.addColorStop(.5, c(r.customColor[d[x].linearIndex], r.fillOpacity)), g.addColorStop(1, c(d[x].color, r.fillOpacity)), 
                f = g), n.setFillStyle(f), n.moveTo(0, 0), n.lineTo(-d[x + 1].radius, 0), n.lineTo(-d[x].radius, -o), 
                n.lineTo(d[x].radius, -o), n.lineTo(d[x + 1].radius, 0), n.lineTo(0, 0), n.closePath(), 
                n.fill(), 1 == r.border && n.stroke()), n.translate(0, o);
            }
            return n.restore(), !1 !== t.dataLabel && 1 === i && Ze(d, t, n, o, r.labelAlign, u, l), 
            1 === i && et(d, t, n, o, r.labelAlign, u, l), {
                center: l,
                radius: h,
                series: d
            };
        }
        function Ze(e, t, a, n, i, r, o) {
            for (var s = 0; s < e.length; s++) {
                var c = e[s];
                if (!1 !== c.labelShow) {
                    var u = void 0, h = void 0, d = void 0, p = void 0, f = c.formatter ? c.formatter(c, s, e, t) : l.toFixed(100 * c._proportion_) + "%";
                    f = c.labelText ? c.labelText : f, "right" == i && (h = (u = s == e.length - 1 ? (c.funnelArea[2] + o.x) / 2 : (c.funnelArea[2] + e[s + 1].funnelArea[2]) / 2) + 2 * r, 
                    d = c.funnelArea[1] + n / 2, p = c.textSize * t.pix || t.fontSize * t.pix, a.setLineWidth(1 * t.pix), 
                    a.setStrokeStyle(c.color), a.setFillStyle(c.color), a.beginPath(), a.moveTo(u, d), 
                    a.lineTo(h, d), a.stroke(), a.closePath(), a.beginPath(), a.moveTo(h, d), a.arc(h, d, 2 * t.pix, 0, 2 * Math.PI), 
                    a.closePath(), a.fill(), a.beginPath(), a.setFontSize(p), a.setFillStyle(c.textColor || t.fontColor), 
                    a.fillText(f, h + 5, d + p / 2 - 2), a.closePath(), a.stroke(), a.closePath()), 
                    "left" == i && (h = (u = s == e.length - 1 ? (c.funnelArea[0] + o.x) / 2 : (c.funnelArea[0] + e[s + 1].funnelArea[0]) / 2) - 2 * r, 
                    d = c.funnelArea[1] + n / 2, p = c.textSize * t.pix || t.fontSize * t.pix, a.setLineWidth(1 * t.pix), 
                    a.setStrokeStyle(c.color), a.setFillStyle(c.color), a.beginPath(), a.moveTo(u, d), 
                    a.lineTo(h, d), a.stroke(), a.closePath(), a.beginPath(), a.moveTo(h, d), a.arc(h, d, 2, 0, 2 * Math.PI), 
                    a.closePath(), a.fill(), a.beginPath(), a.setFontSize(p), a.setFillStyle(c.textColor || t.fontColor), 
                    a.fillText(f, h - 5 - m(f, p, a), d + p / 2 - 2), a.closePath(), a.stroke(), a.closePath());
                }
            }
        }
        function et(e, t, a, n, i, r, o) {
            for (var s = 0; s < e.length; s++) {
                var l = e[s], c = void 0, u = void 0;
                l.centerText && (c = l.funnelArea[1] + n / 2, u = l.centerTextSize * t.pix || t.fontSize * t.pix, 
                a.beginPath(), a.setFontSize(u), a.setFillStyle(l.centerTextColor || "#FFFFFF"), 
                a.fillText(l.centerText, o.x - m(l.centerText, u, a) / 2, c + u / 2 - 2), a.closePath(), 
                a.stroke(), a.closePath());
            }
        }
        function tt(e, t) {
            t.save(), t.translate(0, .5), t.restore(), t.draw();
        }
        var at = {
            easeIn: function(e) {
                return Math.pow(e, 3);
            },
            easeOut: function(e) {
                return Math.pow(e - 1, 3) + 1;
            },
            easeInOut: function(e) {
                return (e /= .5) < 1 ? .5 * Math.pow(e, 3) : .5 * (Math.pow(e - 2, 3) + 2);
            },
            linear: function(e) {
                return e;
            }
        };
        function nt(e) {
            this.isStop = !1, e.duration = void 0 === e.duration ? 1e3 : e.duration, e.timing = e.timing || "easeInOut";
            var t = "undefined" != typeof setTimeout ? function(e, t) {
                setTimeout(function() {
                    var t = +new Date();
                    e(t);
                }, t);
            } : "undefined" != typeof requestAnimationFrame ? requestAnimationFrame : function(e) {
                e(null);
            }, a = null, n = function(i) {
                if (null === i || !0 === this.isStop) return e.onProcess && e.onProcess(1), void (e.onAnimationFinish && e.onAnimationFinish());
                if (null === a && (a = i), i - a < e.duration) {
                    var r = (i - a) / e.duration;
                    r = (0, at[e.timing])(r), e.onProcess && e.onProcess(r), t(n, 17);
                } else e.onProcess && e.onProcess(1), e.onAnimationFinish && e.onAnimationFinish();
            };
            n = n.bind(this), t(n, 17);
        }
        function it(e, t, a, n) {
            var i = this, r = this, o = t.series;
            "pie" !== e && "ring" !== e && "mount" !== e && "rose" !== e && "funnel" !== e || (o = function(e, t, a) {
                var n = [];
                if (e.length > 0 && e[0].data.constructor.toString().indexOf("Array") > -1) {
                    t._pieSeries_ = e;
                    for (var i = e[0].data, r = 0; r < i.length; r++) i[r].formatter = e[0].formatter, 
                    i[r].data = i[r].value, n.push(i[r]);
                    t.series = n;
                } else n = e;
                return n;
            }(o, t));
            var l = t.categories;
            if ("mount" === e) {
                l = [];
                for (var c = 0; c < o.length; c++) !1 !== o[c].show && l.push(o[c].name);
                t.categories = l;
            }
            o = x(o, t, a);
            var u = t.animation ? t.duration : 0;
            r.animationInstance && r.animationInstance.stop();
            var h = null;
            if ("candle" == e) {
                var d = s({}, t.extra.candle.average);
                d.show ? (h = x(h = function(e, t, a, n) {
                    for (var i = [], r = 0; r < e.length; r++) {
                        for (var o = {
                            data: [],
                            name: t[r],
                            color: a[r]
                        }, s = 0, l = n.length; s < l; s++) if (s < e[r]) o.data.push(null); else {
                            for (var c = 0, u = 0; u < e[r]; u++) c += n[s - u][1];
                            o.data.push(+(c / e[r]).toFixed(3));
                        }
                        i.push(o);
                    }
                    return i;
                }(d.day, d.name, d.color, o[0].data), t, a), t.seriesMA = h) : h = t.seriesMA ? t.seriesMA = x(t.seriesMA, t, a) : o;
            } else h = o;
            t._series_ = o = D(o), t.area = new Array(4);
            for (var p = 0; p < 4; p++) t.area[p] = t.padding[p] * t.pix;
            var f = L(h, t, a, t.chartData, n), g = f.area.wholeHeight, y = f.area.wholeWidth;
            switch (t.legend.position) {
              case "top":
                t.area[0] += g;
                break;

              case "bottom":
                t.area[2] += g;
                break;

              case "left":
                t.area[3] += y;
                break;

              case "right":
                t.area[1] += y;
            }
            var v = {}, m = 0;
            if ("line" === t.type || "column" === t.type || "mount" === t.type || "area" === t.type || "mix" === t.type || "candle" === t.type || "scatter" === t.type || "bubble" === t.type || "bar" === t.type) {
                if (m = (v = se(o, t, a, n)).yAxisWidth, t.yAxis.showTitle) {
                    for (var b = 0, T = 0; T < t.yAxis.data.length; T++) b = Math.max(b, t.yAxis.data[T].titleFontSize ? t.yAxis.data[T].titleFontSize * t.pix : a.fontSize);
                    t.area[0] += b;
                }
                for (var w = 0, S = 0, P = 0; P < m.length; P++) "left" == m[P].position ? (t.area[3] += S > 0 ? m[P].width + t.yAxis.padding * t.pix : m[P].width, 
                S += 1) : "right" == m[P].position && (t.area[1] += w > 0 ? m[P].width + t.yAxis.padding * t.pix : m[P].width, 
                w += 1);
            } else a.yAxisWidth = m;
            if (t.chartData.yAxisData = v, t.categories && t.categories.length && "radar" !== t.type && "gauge" !== t.type && "bar" !== t.type) {
                t.chartData.xAxisData = Y(t.categories, t);
                var k = M(t.categories, t, 0, t.chartData.xAxisData.eachSpacing, n), A = k.xAxisHeight, _ = k.angle;
                a.xAxisHeight = A, a._xAxisTextAngle_ = _, t.area[2] += A, t.chartData.categoriesData = k;
            } else if ("line" === t.type || "area" === t.type || "scatter" === t.type || "bubble" === t.type || "bar" === t.type) {
                t.chartData.xAxisData = O(o, t, a, n);
                var C = M(l = t.chartData.xAxisData.rangesFormat, t, 0, t.chartData.xAxisData.eachSpacing, n), B = C.xAxisHeight, I = C.angle;
                a.xAxisHeight = B, a._xAxisTextAngle_ = I, t.area[2] += B, t.chartData.categoriesData = C;
            } else t.chartData.xAxisData = {
                xAxisPoints: []
            };
            if (t.enableScroll && "right" == t.xAxis.scrollAlign && void 0 === t._scrollDistance_) {
                var R, F = t.chartData.xAxisData.xAxisPoints, E = t.chartData.xAxisData.startX;
                R = t.chartData.xAxisData.endX - E - t.chartData.xAxisData.eachSpacing * (F.length - 1), 
                r.scrollOption.currentOffset = R, r.scrollOption.startTouchX = R, r.scrollOption.distance = 0, 
                r.scrollOption.lastMoveTime = 0, t._scrollDistance_ = R;
            }
            switch ("pie" !== e && "ring" !== e && "rose" !== e || (a._pieTextMaxLength_ = !1 === t.dataLabel ? 0 : G(h, a, n, t)), 
            e) {
              case "word":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Ye(o, t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "map":
                n.clearRect(0, 0, t.width, t.height), Je(o, t, a, n), setTimeout(function() {
                    i.uevent.trigger("renderComplete");
                }, 50);
                break;

              case "funnel":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.funnelData = Qe(o, t, a, n, e), 
                        Ee(t.series, t, a, n, t.chartData), Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "line":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = Ie(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "scatter":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = De(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "bubble":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = Be(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "mix":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = Re(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "column":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = Pe(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "mount":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = ke(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "bar":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Me(l, t, a, n);
                        var i = Ae(o, t, a, n, e), r = i.yAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.yAxisPoints = r, t.chartData.xAxisPoints = t.chartData.xAxisData.xAxisPoints, 
                        t.chartData.calPoints = s, t.chartData.eachSpacing = c, Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), 
                        Ee(t.series, t, a, n, t.chartData), Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "area":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = Ce(o, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "ring":
              case "pie":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.pieData = ze(o, t, a, n, e), 
                        Ee(t.series, t, a, n, t.chartData), Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "rose":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.pieData = Ne(o, t, a, n, e), 
                        Ee(t.series, t, a, n, t.chartData), Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "radar":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.radarData = We(o, t, a, n, e), 
                        Ee(t.series, t, a, n, t.chartData), Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "arcbar":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.arcbarData = je(o, t, a, n, e), 
                        tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "gauge":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), t.chartData.gaugeData = Ue(l, o, t, a, n, e), 
                        tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
                break;

              case "candle":
                this.animationInstance = new nt({
                    timing: t.timing,
                    duration: u,
                    onProcess: function(e) {
                        n.clearRect(0, 0, t.width, t.height), t.rotate && le(n, t), Fe(0, t, 0, n), Me(l, t, a, n);
                        var i = _e(o, h, t, a, n, e), r = i.xAxisPoints, s = i.calPoints, c = i.eachSpacing;
                        t.chartData.xAxisPoints = r, t.chartData.calPoints = s, t.chartData.eachSpacing = c, 
                        Oe(0, t, a, n), !1 !== t.enableMarkLine && 1 === e && me(t, 0, n), Ee(h || t.series, t, a, n, t.chartData), 
                        Le(t, a, n, e), tt(0, n);
                    },
                    onAnimationFinish: function() {
                        r.uevent.trigger("renderComplete");
                    }
                });
            }
        }
        function rt() {
            this.events = {};
        }
        nt.prototype.stop = function() {
            this.isStop = !0;
        }, rt.prototype.addEventListener = function(e, t) {
            this.events[e] = this.events[e] || [], this.events[e].push(t);
        }, rt.prototype.delEventListener = function(e) {
            this.events[e] = [];
        }, rt.prototype.trigger = function() {
            for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
            var n = t[0], i = t.slice(1);
            this.events[n] && this.events[n].forEach(function(e) {
                try {
                    e.apply(null, i);
                } catch (e) {}
            });
        };
        var ot = function(e) {
            e.pix = e.pixelRatio ? e.pixelRatio : 1, e.fontSize = e.fontSize ? e.fontSize : 13, 
            e.fontColor = e.fontColor ? e.fontColor : o.fontColor, "" != e.background && "none" != e.background || (e.background = "#FFFFFF"), 
            e.title = s({}, e.title), e.subtitle = s({}, e.subtitle), e.duration = e.duration ? e.duration : 1e3, 
            e.yAxis = s({}, {
                data: [],
                showTitle: !1,
                disabled: !1,
                disableGrid: !1,
                gridSet: "number",
                splitNumber: 5,
                gridType: "solid",
                dashLength: 4 * e.pix,
                gridColor: "#cccccc",
                padding: 10,
                fontColor: "#666666"
            }, e.yAxis), e.xAxis = s({}, {
                rotateLabel: !1,
                rotateAngle: 45,
                disabled: !1,
                disableGrid: !1,
                splitNumber: 5,
                calibration: !1,
                fontColor: "#666666",
                fontSize: 13,
                lineHeight: 20,
                marginTop: 0,
                gridType: "solid",
                dashLength: 4,
                scrollAlign: "left",
                boundaryGap: "center",
                axisLine: !0,
                axisLineColor: "#cccccc",
                titleFontSize: 13,
                titleOffsetY: 0,
                titleOffsetX: 0,
                titleFontColor: "#666666"
            }, e.xAxis), e.xAxis.scrollPosition = e.xAxis.scrollAlign, e.legend = s({}, {
                show: !0,
                position: "bottom",
                float: "center",
                backgroundColor: "rgba(0,0,0,0)",
                borderColor: "rgba(0,0,0,0)",
                borderWidth: 0,
                padding: 5,
                margin: 5,
                itemGap: 10,
                fontSize: e.fontSize,
                lineHeight: e.fontSize,
                fontColor: e.fontColor,
                formatter: {},
                hiddenColor: "#CECECE"
            }, e.legend), e.extra = s({
                tooltip: {
                    legendShape: "auto"
                }
            }, e.extra), e.rotate = !!e.rotate, e.animation = !!e.animation, e.rotate = !!e.rotate, 
            e.canvas2d = !!e.canvas2d;
            var t = s({}, o);
            if (t.color = e.color ? e.color : t.color, "pie" == e.type && (t.pieChartLinePadding = !1 === e.dataLabel ? 0 : e.extra.pie.labelWidth * e.pix || t.pieChartLinePadding * e.pix), 
            "ring" == e.type && (t.pieChartLinePadding = !1 === e.dataLabel ? 0 : e.extra.ring.labelWidth * e.pix || t.pieChartLinePadding * e.pix), 
            "rose" == e.type && (t.pieChartLinePadding = !1 === e.dataLabel ? 0 : e.extra.rose.labelWidth * e.pix || t.pieChartLinePadding * e.pix), 
            t.pieChartTextPadding = !1 === e.dataLabel ? 0 : t.pieChartTextPadding * e.pix, 
            t.rotate = e.rotate, e.rotate) {
                var a = e.width, n = e.height;
                e.width = n, e.height = a;
            }
            if (e.padding = e.padding ? e.padding : t.padding, t.yAxisWidth = o.yAxisWidth * e.pix, 
            t.fontSize = e.fontSize * e.pix, t.titleFontSize = o.titleFontSize * e.pix, t.subtitleFontSize = o.subtitleFontSize * e.pix, 
            !e.context) throw new Error("[uCharts] 未获取到context！注意：v2.0版本后，需要自行获取canvas的绘图上下文并传入opts.context！");
            this.context = e.context, this.context.setTextAlign || (this.context.setStrokeStyle = function(e) {
                return this.strokeStyle = e;
            }, this.context.setLineWidth = function(e) {
                return this.lineWidth = e;
            }, this.context.setLineCap = function(e) {
                return this.lineCap = e;
            }, this.context.setFontSize = function(e) {
                return this.font = e + "px sans-serif";
            }, this.context.setFillStyle = function(e) {
                return this.fillStyle = e;
            }, this.context.setTextAlign = function(e) {
                return this.textAlign = e;
            }, this.context.setTextBaseline = function(e) {
                return this.textBaseline = e;
            }, this.context.setShadow = function(e, t, a, n) {
                this.shadowColor = n, this.shadowOffsetX = e, this.shadowOffsetY = t, this.shadowBlur = a;
            }, this.context.draw = function() {}), this.context.setLineDash || (this.context.setLineDash = function(e) {}), 
            e.chartData = {}, this.uevent = new rt(), this.scrollOption = {
                currentOffset: 0,
                startTouchX: 0,
                distance: 0,
                lastMoveTime: 0
            }, this.opts = e, this.config = t, it.call(this, e.type, e, t, this.context);
        };
        ot.prototype.updateData = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            this.opts = s({}, this.opts, e), this.opts.updateData = !0;
            var t = e.scrollPosition || "current";
            switch (t) {
              case "current":
                this.opts._scrollDistance_ = this.scrollOption.currentOffset;
                break;

              case "left":
                this.opts._scrollDistance_ = 0, this.scrollOption = {
                    currentOffset: 0,
                    startTouchX: 0,
                    distance: 0,
                    lastMoveTime: 0
                };
                break;

              case "right":
                var a = se(this.opts.series, this.opts, this.config, this.context), n = a.yAxisWidth;
                this.config.yAxisWidth = n;
                var i = 0, r = Y(this.opts.categories, this.opts, this.config), o = r.xAxisPoints, l = r.startX, c = r.endX, u = r.eachSpacing, h = u * (o.length - 1), d = c - l;
                i = d - h, this.scrollOption = {
                    currentOffset: i,
                    startTouchX: i,
                    distance: 0,
                    lastMoveTime: 0
                }, this.opts._scrollDistance_ = i;
            }
            it.call(this, this.opts.type, this.opts, this.config, this.context);
        }, ot.prototype.zoom = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.opts.xAxis.itemCount;
            if (!0 === this.opts.enableScroll) {
                var t = Math.round(Math.abs(this.scrollOption.currentOffset) / this.opts.chartData.eachSpacing) + Math.round(this.opts.xAxis.itemCount / 2);
                this.opts.animation = !1, this.opts.xAxis.itemCount = e.itemCount;
                var a = se(this.opts.series, this.opts, this.config, this.context), n = a.yAxisWidth;
                this.config.yAxisWidth = n;
                var i = 0, r = Y(this.opts.categories, this.opts, this.config), o = r.xAxisPoints, s = r.startX, l = r.endX, c = r.eachSpacing, u = c * t, d = l - s, p = d - c * (o.length - 1);
                (i = d / 2 - u) > 0 && (i = 0), i < p && (i = p), this.scrollOption = {
                    currentOffset: i,
                    startTouchX: 0,
                    distance: 0,
                    lastMoveTime: 0
                }, h(this, i, this.opts.chartData, this.config, this.opts), this.opts._scrollDistance_ = i, 
                it.call(this, this.opts.type, this.opts, this.config, this.context);
            } else console.log("[uCharts] 请启用滚动条后使用");
        }, ot.prototype.dobuleZoom = function(e) {
            if (!0 === this.opts.enableScroll) {
                var t = e.changedTouches;
                if (!(t.length < 2)) {
                    for (var a = 0; a < t.length; a++) t[a].x = t[a].x ? t[a].x : t[a].clientX, t[a].y = t[a].y ? t[a].y : t[a].clientY;
                    var n = [ w(t[0], this.opts, e), w(t[1], this.opts, e) ], i = Math.abs(n[0].x - n[1].x);
                    if (!this.scrollOption.moveCount) {
                        var r = {
                            changedTouches: [ {
                                x: t[0].x,
                                y: this.opts.area[0] / this.opts.pix + 2
                            } ]
                        }, o = {
                            changedTouches: [ {
                                x: t[1].x,
                                y: this.opts.area[0] / this.opts.pix + 2
                            } ]
                        };
                        this.opts.rotate && (r = {
                            changedTouches: [ {
                                x: this.opts.height / this.opts.pix - this.opts.area[0] / this.opts.pix - 2,
                                y: t[0].y
                            } ]
                        }, o = {
                            changedTouches: [ {
                                x: this.opts.height / this.opts.pix - this.opts.area[0] / this.opts.pix - 2,
                                y: t[1].y
                            } ]
                        });
                        var s = this.getCurrentDataIndex(r).index, l = this.getCurrentDataIndex(o).index, c = Math.abs(s - l);
                        return this.scrollOption.moveCount = c, this.scrollOption.moveCurrent1 = Math.min(s, l), 
                        void (this.scrollOption.moveCurrent2 = Math.max(s, l));
                    }
                    var u = i / this.scrollOption.moveCount, d = (this.opts.width - this.opts.area[1] - this.opts.area[3]) / u;
                    d = (d = d <= 2 ? 2 : d) >= this.opts.categories.length ? this.opts.categories.length : d, 
                    this.opts.animation = !1, this.opts.xAxis.itemCount = d;
                    var p = 0, f = Y(this.opts.categories, this.opts, this.config), g = f.xAxisPoints, x = f.startX, y = f.endX, v = f.eachSpacing, m = v * this.scrollOption.moveCurrent1, b = y - x - v * (g.length - 1);
                    (p = -m + Math.min(n[0].x, n[1].x) - this.opts.area[3] - v) > 0 && (p = 0), p < b && (p = b), 
                    this.scrollOption.currentOffset = p, this.scrollOption.startTouchX = 0, this.scrollOption.distance = 0, 
                    h(this, p, this.opts.chartData, this.config, this.opts), this.opts._scrollDistance_ = p, 
                    it.call(this, this.opts.type, this.opts, this.config, this.context);
                }
            } else console.log("[uCharts] 请启用滚动条后使用");
        }, ot.prototype.stopAnimation = function() {
            this.animationInstance && this.animationInstance.stop();
        }, ot.prototype.addEventListener = function(e, t) {
            this.uevent.addEventListener(e, t);
        }, ot.prototype.delEventListener = function(e) {
            this.uevent.delEventListener(e);
        }, ot.prototype.getCurrentDataIndex = function(e) {
            var t;
            if (t = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0]) {
                var a = w(t, this.opts, e);
                return "pie" === this.opts.type || "ring" === this.opts.type ? function(e, t, a) {
                    var n = -1, i = z(t.series);
                    if (t && t.center && I(e, t.center, t.radius)) {
                        var r = Math.atan2(t.center.y - e.y, e.x - t.center.x);
                        r = -r, a.extra.pie && a.extra.pie.offsetAngle && (r -= a.extra.pie.offsetAngle * Math.PI / 180), 
                        a.extra.ring && a.extra.ring.offsetAngle && (r -= a.extra.ring.offsetAngle * Math.PI / 180);
                        for (var o = 0, s = i.length; o < s; o++) if (d(r, i[o]._start_, i[o]._start_ + 2 * i[o]._proportion_ * Math.PI)) {
                            n = o;
                            break;
                        }
                    }
                    return n;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.pieData, this.opts) : "rose" === this.opts.type ? function(e, t, a) {
                    var n = -1, i = j(a._series_, a.extra.rose.type, t.radius, t.radius);
                    if (t && t.center && I(e, t.center, t.radius)) {
                        var r = Math.atan2(t.center.y - e.y, e.x - t.center.x);
                        r = -r, a.extra.rose && a.extra.rose.offsetAngle && (r -= a.extra.rose.offsetAngle * Math.PI / 180);
                        for (var o = 0, s = i.length; o < s; o++) if (d(r, i[o]._start_, i[o]._start_ + 2 * i[o]._rose_proportion_ * Math.PI)) {
                            n = o;
                            break;
                        }
                    }
                    return n;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.pieData, this.opts) : "radar" === this.opts.type ? function(e, t, a) {
                    var n = 2 * Math.PI / a, i = -1;
                    if (I(e, t.center, t.radius)) {
                        var r = function(e) {
                            return e < 0 && (e += 2 * Math.PI), e > 2 * Math.PI && (e -= 2 * Math.PI), e;
                        }, o = Math.atan2(t.center.y - e.y, e.x - t.center.x);
                        (o *= -1) < 0 && (o += 2 * Math.PI), t.angleList.map(function(e) {
                            return e = r(-1 * e);
                        }).forEach(function(e, t) {
                            var a = r(e - n / 2), s = r(e + n / 2);
                            s < a && (s += 2 * Math.PI), (o >= a && o <= s || o + 2 * Math.PI >= a && o + 2 * Math.PI <= s) && (i = t);
                        });
                    }
                    return i;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.radarData, this.opts.categories.length) : "funnel" === this.opts.type ? function(e, t) {
                    for (var a = -1, n = 0, i = t.series.length; n < i; n++) {
                        var r = t.series[n];
                        if (e.x > r.funnelArea[0] && e.x < r.funnelArea[2] && e.y > r.funnelArea[1] && e.y < r.funnelArea[3]) {
                            a = n;
                            break;
                        }
                    }
                    return a;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.funnelData) : "map" === this.opts.type ? function(e, t) {
                    for (var a = -1, n = t.chartData.mapData, i = t.series, r = function(e, t, a, n, i, r) {
                        return {
                            x: (t - i) / n + a.xMin,
                            y: a.yMax - (e - r) / n
                        };
                    }(e.y, e.x, n.bounds, n.scale, n.xoffset, n.yoffset), o = [ r.x, r.y ], s = 0, l = i.length; s < l; s++) {
                        if (He(o, i[s].geometry.coordinates, t.chartData.mapData.mercator)) {
                            a = s;
                            break;
                        }
                    }
                    return a;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts) : "word" === this.opts.type ? function(e, t) {
                    for (var a = -1, n = 0, i = t.length; n < i; n++) {
                        var r = t[n];
                        if (e.x > r.area[0] && e.x < r.area[2] && e.y > r.area[1] && e.y < r.area[3]) {
                            a = n;
                            break;
                        }
                    }
                    return a;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.wordCloudData) : "bar" === this.opts.type ? function(e, t, a, n) {
                    var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0, r = {
                        index: -1,
                        group: []
                    }, o = a.chartData.eachSpacing / 2, s = a.chartData.yAxisPoints;
                    return t && t.length > 0 && B(e, a, n) && s.forEach(function(t, a) {
                        e.y + i + o > t && (r.index = a);
                    }), r;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.calPoints, this.opts, this.config, Math.abs(this.scrollOption.currentOffset)) : function(e, t, a, n) {
                    var i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0, r = {
                        index: -1,
                        group: []
                    }, o = a.chartData.eachSpacing / 2, s = [];
                    if (t && t.length > 0) {
                        if (a.categories) {
                            for (var l = 1; l < a.chartData.xAxisPoints.length; l++) s.push(a.chartData.xAxisPoints[l] - o);
                            "line" != a.type && "area" != a.type || "justify" != a.xAxis.boundaryGap || (s = a.chartData.xAxisPoints);
                        } else o = 0;
                        if (B(e, a, n)) if (a.categories) s.forEach(function(t, a) {
                            e.x + i + o > t && (r.index = a);
                        }); else {
                            for (var c = Array(t.length), u = 0; u < t.length; u++) {
                                c[u] = Array(t[u].length);
                                for (var h = 0; h < t[u].length; h++) c[u][h] = Math.abs(t[u][h].x - e.x);
                            }
                            for (var d = Array(c.length), p = Array(c.length), f = 0; f < c.length; f++) d[f] = Math.min.apply(null, c[f]), 
                            p[f] = c[f].indexOf(d[f]);
                            var g = Math.min.apply(null, d);
                            r.index = [];
                            for (var x = 0; x < d.length; x++) d[x] == g && (r.group.push(x), r.index.push(p[x]));
                        }
                    }
                    return r;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.calPoints, this.opts, this.config, Math.abs(this.scrollOption.currentOffset));
            }
            return -1;
        }, ot.prototype.getLegendDataIndex = function(e) {
            var t;
            if (t = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0]) {
                var a = w(t, this.opts, e);
                return function(e, t, a) {
                    var n = -1;
                    if (function(e, t) {
                        return e.x > t.start.x && e.x < t.end.x && e.y > t.start.y && e.y < t.end.y;
                    }(e, t.area)) {
                        for (var i = t.points, r = -1, o = 0, s = i.length; o < s; o++) for (var l = i[o], c = 0; c < l.length; c++) {
                            r += 1;
                            var u = l[c].area;
                            if (u && e.x > u[0] - 0 && e.x < u[2] + 0 && e.y > u[1] - 0 && e.y < u[3] + 0) {
                                n = r;
                                break;
                            }
                        }
                        return n;
                    }
                    return n;
                }({
                    x: a.x,
                    y: a.y
                }, this.opts.chartData.legendData);
            }
            return -1;
        }, ot.prototype.touchLegend = function(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = null;
            if (a = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0]) {
                w(a, this.opts, e);
                var n = this.getLegendDataIndex(e);
                n >= 0 && ("candle" == this.opts.type ? this.opts.seriesMA[n].show = !this.opts.seriesMA[n].show : this.opts.series[n].show = !this.opts.series[n].show, 
                this.opts.animation = !!t.animation, this.opts._scrollDistance_ = this.scrollOption.currentOffset, 
                it.call(this, this.opts.type, this.opts, this.config, this.context));
            }
        }, ot.prototype.showToolTip = function(e) {
            var t = this, a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n = null;
            (n = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0]) || console.log("[uCharts] 未获取到event坐标信息");
            var i = w(n, this.opts, e), r = this.scrollOption.currentOffset, o = s({}, this.opts, {
                _scrollDistance_: r,
                animation: !1
            });
            if ("line" === this.opts.type || "area" === this.opts.type || "column" === this.opts.type || "scatter" === this.opts.type || "bubble" === this.opts.type) {
                var l = this.getCurrentDataIndex(e), c = null == a.index ? l.index : a.index;
                if (c > -1 || c.length > 0) {
                    var u = S(this.opts.series, c, l.group);
                    if (0 !== u.length) {
                        var h = A(u, this.opts, c, l.group, this.opts.categories, a), d = h.textList, p = h.offset;
                        p.y = i.y, o.tooltip = {
                            textList: void 0 !== a.textList ? a.textList : d,
                            offset: void 0 !== a.offset ? a.offset : p,
                            option: a,
                            index: c,
                            group: l.group
                        };
                    }
                }
                it.call(this, o.type, o, this.config, this.context);
            }
            if ("mount" === this.opts.type && ((c = null == a.index ? this.getCurrentDataIndex(e).index : a.index) > -1 && (o = s({}, this.opts, {
                animation: !1
            }), u = s({}, o._series_[c]), d = [ {
                text: a.formatter ? a.formatter(u, void 0, c, o) : u.name + ": " + u.data,
                color: u.color,
                legendShape: "auto" == this.opts.extra.tooltip.legendShape ? u.legendShape : this.opts.extra.tooltip.legendShape
            } ], p = {
                x: o.chartData.calPoints[c].x,
                y: i.y
            }, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            }), it.call(this, o.type, o, this.config, this.context)), "bar" === this.opts.type && (l = this.getCurrentDataIndex(e), 
            ((c = null == a.index ? l.index : a.index) > -1 || c.length > 0) && 0 !== (u = S(this.opts.series, c, l.group)).length && (d = (h = A(u, this.opts, c, l.group, this.opts.categories, a)).textList, 
            (p = h.offset).x = i.x, o.tooltip = {
                textList: void 0 !== a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            }), it.call(this, o.type, o, this.config, this.context)), "mix" === this.opts.type) {
                if (l = this.getCurrentDataIndex(e), (c = null == a.index ? l.index : a.index) > -1 && (r = this.scrollOption.currentOffset, 
                o = s({}, this.opts, {
                    _scrollDistance_: r,
                    animation: !1
                }), 0 !== (u = S(this.opts.series, c)).length)) {
                    var f = _(u, this.opts, c, this.opts.categories, a);
                    d = f.textList, (p = f.offset).y = i.y, o.tooltip = {
                        textList: a.textList ? a.textList : d,
                        offset: void 0 !== a.offset ? a.offset : p,
                        option: a,
                        index: c
                    };
                }
                it.call(this, o.type, o, this.config, this.context);
            }
            "candle" === this.opts.type && (l = this.getCurrentDataIndex(e), (c = null == a.index ? l.index : a.index) > -1 && (r = this.scrollOption.currentOffset, 
            o = s({}, this.opts, {
                _scrollDistance_: r,
                animation: !1
            }), 0 !== (u = S(this.opts.series, c)).length && (d = (h = C(this.opts.series[0].data, u, this.opts, c, this.opts.categories, this.opts.extra.candle)).textList, 
            (p = h.offset).y = i.y, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            })), it.call(this, o.type, o, this.config, this.context)), "pie" !== this.opts.type && "ring" !== this.opts.type && "rose" !== this.opts.type && "funnel" !== this.opts.type || ((c = null == a.index ? this.getCurrentDataIndex(e) : a.index) > -1 && (o = s({}, this.opts, {
                animation: !1
            }), u = s({}, o._series_[c]), d = [ {
                text: a.formatter ? a.formatter(u, void 0, c, o) : u.name + ": " + u.data,
                color: u.color,
                legendShape: "auto" == this.opts.extra.tooltip.legendShape ? u.legendShape : this.opts.extra.tooltip.legendShape
            } ], p = {
                x: i.x,
                y: i.y
            }, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            }), it.call(this, o.type, o, this.config, this.context)), "map" === this.opts.type && ((c = null == a.index ? this.getCurrentDataIndex(e) : a.index) > -1 && (o = s({}, this.opts, {
                animation: !1
            }), (u = s({}, this.opts.series[c])).name = u.properties.name, d = [ {
                text: a.formatter ? a.formatter(u, void 0, c, this.opts) : u.name,
                color: u.color,
                legendShape: "auto" == this.opts.extra.tooltip.legendShape ? u.legendShape : this.opts.extra.tooltip.legendShape
            } ], p = {
                x: i.x,
                y: i.y
            }, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            }), o.updateData = !1, it.call(this, o.type, o, this.config, this.context)), "word" === this.opts.type && ((c = null == a.index ? this.getCurrentDataIndex(e) : a.index) > -1 && (o = s({}, this.opts, {
                animation: !1
            }), u = s({}, this.opts.series[c]), d = [ {
                text: a.formatter ? a.formatter(u, void 0, c, this.opts) : u.name,
                color: u.color,
                legendShape: "auto" == this.opts.extra.tooltip.legendShape ? u.legendShape : this.opts.extra.tooltip.legendShape
            } ], p = {
                x: i.x,
                y: i.y
            }, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            }), o.updateData = !1, it.call(this, o.type, o, this.config, this.context)), "radar" === this.opts.type && ((c = null == a.index ? this.getCurrentDataIndex(e) : a.index) > -1 && (o = s({}, this.opts, {
                animation: !1
            }), 0 !== (u = S(this.opts.series, c)).length && (d = u.map(function(e) {
                return {
                    text: a.formatter ? a.formatter(e, t.opts.categories[c], c, t.opts) : e.name + ": " + e.data,
                    color: e.color,
                    legendShape: "auto" == t.opts.extra.tooltip.legendShape ? e.legendShape : t.opts.extra.tooltip.legendShape
                };
            }), p = {
                x: i.x,
                y: i.y
            }, o.tooltip = {
                textList: a.textList ? a.textList : d,
                offset: void 0 !== a.offset ? a.offset : p,
                option: a,
                index: c
            })), it.call(this, o.type, o, this.config, this.context));
        }, ot.prototype.translate = function(e) {
            this.scrollOption = {
                currentOffset: e,
                startTouchX: e,
                distance: 0,
                lastMoveTime: 0
            };
            var t = s({}, this.opts, {
                _scrollDistance_: e,
                animation: !1
            });
            it.call(this, this.opts.type, t, this.config, this.context);
        }, ot.prototype.scrollStart = function(e) {
            var t, a = w(t = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0], this.opts, e);
            t && !0 === this.opts.enableScroll && (this.scrollOption.startTouchX = a.x);
        }, ot.prototype.scroll = function(e) {
            0 === this.scrollOption.lastMoveTime && (this.scrollOption.lastMoveTime = Date.now());
            var t = this.opts.touchMoveLimit || 60, a = Date.now();
            if (!(a - this.scrollOption.lastMoveTime < Math.floor(1e3 / t)) && 0 != this.scrollOption.startTouchX) {
                this.scrollOption.lastMoveTime = a;
                var n;
                if ((n = e.changedTouches ? e.changedTouches[0] : e.mp.changedTouches[0]) && !0 === this.opts.enableScroll) {
                    var i;
                    i = w(n, this.opts, e).x - this.scrollOption.startTouchX;
                    var r = this.scrollOption.currentOffset, o = h(this, r + i, this.opts.chartData, this.config, this.opts);
                    this.scrollOption.distance = i = o - r;
                    var l = s({}, this.opts, {
                        _scrollDistance_: r + i,
                        animation: !1
                    });
                    return this.opts = l, it.call(this, l.type, l, this.config, this.context), r + i;
                }
            }
        }, ot.prototype.scrollEnd = function(e) {
            if (!0 === this.opts.enableScroll) {
                var t = this.scrollOption, a = t.currentOffset, n = t.distance;
                this.scrollOption.currentOffset = a + n, this.scrollOption.distance = 0, this.scrollOption.moveCount = 0;
            }
        };
        var st = ot;
        t.default = st;
    },
    3880: function(e, t, a) {
        "use strict";
        Object.defineProperty(t, "__esModule", {
            value: !0
        }), t.default = void 0;
        var n = [ "#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc" ], i = {
            type: [ "pie", "ring", "rose", "word", "funnel", "map", "arcbar", "line", "column", "mount", "bar", "area", "radar", "gauge", "candle", "mix", "tline", "tarea", "scatter", "bubble", "demotype" ],
            range: [ "饼状图", "圆环图", "玫瑰图", "词云图", "漏斗图", "地图", "圆弧进度条", "折线图", "柱状图", "山峰图", "条状图", "区域图", "雷达图", "仪表盘", "K线图", "混合图", "时间轴折线", "时间轴区域", "散点图", "气泡图", "自定义类型" ],
            categories: [ "line", "column", "mount", "bar", "area", "radar", "gauge", "candle", "mix", "demotype" ],
            instance: {},
            option: {},
            formatter: {
                yAxisDemo1: function(e, t, a) {
                    return e + "元";
                },
                yAxisDemo2: function(e, t, a) {
                    return e.toFixed(2);
                },
                xAxisDemo1: function(e, t, a) {
                    return e + "年";
                },
                xAxisDemo2: function(e, t, a) {
                    return function(e, t) {
                        var a = new Date();
                        a.setTime(1e3 * e);
                        var n = a.getFullYear(), i = a.getMonth() + 1;
                        i = i < 10 ? "0" + i : i;
                        var r = a.getDate();
                        r = r < 10 ? "0" + r : r;
                        var o = a.getHours();
                        o = o < 10 ? "0" + o : o;
                        var s = a.getMinutes(), l = a.getSeconds();
                        return s = s < 10 ? "0" + s : s, l = l < 10 ? "0" + l : l, "full" == t ? n + "-" + i + "-" + r + " " + o + ":" + s + ":" + l : "y-m-d" == t ? n + "-" + i + "-" + r : "h:m" == t ? o + ":" + s : "h:m:s" == t ? o + ":" + s + ":" + l : [ n, i, r, o, s, l ];
                    }(e, "h:m");
                },
                seriesDemo1: function(e, t, a, n) {
                    return e + "元";
                },
                tooltipDemo1: function(e, t, a, n) {
                    return 0 == a ? "随便用" + e.data + "年" : "其他我没改" + e.data + "天";
                },
                pieDemo: function(e, t, a, n) {
                    if (void 0 !== t) return a[t].name + "：" + a[t].data + "元";
                }
            },
            demotype: {
                type: "line",
                color: n,
                padding: [ 15, 10, 0, 15 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2
                },
                legend: {},
                extra: {
                    line: {
                        type: "curve",
                        width: 2
                    }
                }
            },
            pie: {
                type: "pie",
                color: n,
                padding: [ 5, 5, 5, 5 ],
                extra: {
                    pie: {
                        activeOpacity: .5,
                        activeRadius: 10,
                        offsetAngle: 0,
                        labelWidth: 15,
                        border: !0,
                        borderWidth: 3,
                        borderColor: "#FFFFFF"
                    }
                }
            },
            ring: {
                type: "ring",
                color: n,
                padding: [ 5, 5, 5, 5 ],
                rotate: !1,
                dataLabel: !0,
                legend: {
                    show: !0,
                    position: "right",
                    lineHeight: 25
                },
                title: {
                    name: "收益率",
                    fontSize: 15,
                    color: "#666666"
                },
                subtitle: {
                    name: "70%",
                    fontSize: 25,
                    color: "#7cb5ec"
                },
                extra: {
                    ring: {
                        ringWidth: 30,
                        activeOpacity: .5,
                        activeRadius: 10,
                        offsetAngle: 0,
                        labelWidth: 15,
                        border: !0,
                        borderWidth: 3,
                        borderColor: "#FFFFFF"
                    }
                }
            },
            rose: {
                type: "rose",
                color: n,
                padding: [ 5, 5, 5, 5 ],
                legend: {
                    show: !0,
                    position: "left",
                    lineHeight: 25
                },
                extra: {
                    rose: {
                        type: "area",
                        minRadius: 50,
                        activeOpacity: .5,
                        activeRadius: 10,
                        offsetAngle: 0,
                        labelWidth: 15,
                        border: !1,
                        borderWidth: 2,
                        borderColor: "#FFFFFF"
                    }
                }
            },
            word: {
                type: "word",
                color: n,
                extra: {
                    word: {
                        type: "normal",
                        autoColors: !1
                    }
                }
            },
            funnel: {
                type: "funnel",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                extra: {
                    funnel: {
                        activeOpacity: .3,
                        activeWidth: 10,
                        border: !0,
                        borderWidth: 2,
                        borderColor: "#FFFFFF",
                        fillOpacity: 1,
                        labelAlign: "right"
                    }
                }
            },
            map: {
                type: "map",
                color: n,
                padding: [ 0, 0, 0, 0 ],
                dataLabel: !0,
                extra: {
                    map: {
                        border: !0,
                        borderWidth: 1,
                        borderColor: "#666666",
                        fillOpacity: .6,
                        activeBorderColor: "#F04864",
                        activeFillColor: "#FACC14",
                        activeFillOpacity: 1
                    }
                }
            },
            arcbar: {
                type: "arcbar",
                color: n,
                title: {
                    name: "百分比",
                    fontSize: 25,
                    color: "#00FF00"
                },
                subtitle: {
                    name: "默认标题",
                    fontSize: 15,
                    color: "#666666"
                },
                extra: {
                    arcbar: {
                        type: "default",
                        width: 12,
                        backgroundColor: "#E9E9E9",
                        startAngle: .75,
                        endAngle: .25,
                        gap: 2
                    }
                }
            },
            line: {
                type: "line",
                color: n,
                padding: [ 15, 10, 0, 15 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2
                },
                legend: {},
                extra: {
                    line: {
                        type: "straight",
                        width: 2,
                        activeType: "hollow"
                    }
                }
            },
            tline: {
                type: "line",
                color: n,
                padding: [ 15, 10, 0, 15 ],
                xAxis: {
                    disableGrid: !1,
                    boundaryGap: "justify"
                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2,
                    data: [ {
                        min: 0,
                        max: 80
                    } ]
                },
                legend: {},
                extra: {
                    line: {
                        type: "curve",
                        width: 2,
                        activeType: "hollow"
                    }
                }
            },
            tarea: {
                type: "area",
                color: n,
                padding: [ 15, 10, 0, 15 ],
                xAxis: {
                    disableGrid: !0,
                    boundaryGap: "justify"
                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2,
                    data: [ {
                        min: 0,
                        max: 80
                    } ]
                },
                legend: {},
                extra: {
                    area: {
                        type: "curve",
                        opacity: .2,
                        addLine: !0,
                        width: 2,
                        gradient: !0,
                        activeType: "hollow"
                    }
                }
            },
            column: {
                type: "column",
                color: n,
                padding: [ 15, 15, 0, 5 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    data: [ {
                        min: 0
                    } ]
                },
                legend: {},
                extra: {
                    column: {
                        type: "group",
                        width: 30,
                        activeBgColor: "#000000",
                        activeBgOpacity: .08
                    }
                }
            },
            mount: {
                type: "mount",
                color: n,
                padding: [ 15, 15, 0, 5 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    data: [ {
                        min: 0
                    } ]
                },
                legend: {},
                extra: {
                    mount: {
                        type: "mount",
                        widthRatio: 1.5
                    }
                }
            },
            bar: {
                type: "bar",
                color: n,
                padding: [ 15, 30, 0, 5 ],
                xAxis: {
                    boundaryGap: "justify",
                    disableGrid: !1,
                    min: 0,
                    axisLine: !1
                },
                yAxis: {},
                legend: {},
                extra: {
                    bar: {
                        type: "group",
                        width: 30,
                        meterBorde: 1,
                        meterFillColor: "#FFFFFF",
                        activeBgColor: "#000000",
                        activeBgOpacity: .08
                    }
                }
            },
            area: {
                type: "area",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2
                },
                legend: {},
                extra: {
                    area: {
                        type: "straight",
                        opacity: .2,
                        addLine: !0,
                        width: 2,
                        gradient: !1,
                        activeType: "hollow"
                    }
                }
            },
            radar: {
                type: "radar",
                color: n,
                padding: [ 5, 5, 5, 5 ],
                dataLabel: !1,
                legend: {
                    show: !0,
                    position: "right",
                    lineHeight: 25
                },
                extra: {
                    radar: {
                        gridType: "radar",
                        gridColor: "#CCCCCC",
                        gridCount: 3,
                        opacity: .2,
                        max: 200,
                        labelShow: !0
                    }
                }
            },
            gauge: {
                type: "gauge",
                color: n,
                title: {
                    name: "66Km/H",
                    fontSize: 25,
                    color: "#2fc25b",
                    offsetY: 50
                },
                subtitle: {
                    name: "实时速度",
                    fontSize: 15,
                    color: "#1890ff",
                    offsetY: -50
                },
                extra: {
                    gauge: {
                        type: "default",
                        width: 30,
                        labelColor: "#666666",
                        startAngle: .75,
                        endAngle: .25,
                        startNumber: 0,
                        endNumber: 100,
                        labelFormat: "",
                        splitLine: {
                            fixRadius: 0,
                            splitNumber: 10,
                            width: 30,
                            color: "#FFFFFF",
                            childNumber: 5,
                            childWidth: 12
                        },
                        pointer: {
                            width: 24,
                            color: "auto"
                        }
                    }
                }
            },
            candle: {
                type: "candle",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                enableScroll: !0,
                enableMarkLine: !0,
                dataLabel: !1,
                xAxis: {
                    labelCount: 4,
                    itemCount: 40,
                    disableGrid: !0,
                    gridColor: "#CCCCCC",
                    gridType: "solid",
                    dashLength: 4,
                    scrollShow: !0,
                    scrollAlign: "left",
                    scrollColor: "#A6A6A6",
                    scrollBackgroundColor: "#EFEBEF"
                },
                yAxis: {},
                legend: {},
                extra: {
                    candle: {
                        color: {
                            upLine: "#f04864",
                            upFill: "#f04864",
                            downLine: "#2fc25b",
                            downFill: "#2fc25b"
                        },
                        average: {
                            show: !0,
                            name: [ "MA5", "MA10", "MA30" ],
                            day: [ 5, 10, 20 ],
                            color: [ "#1890ff", "#2fc25b", "#facc14" ]
                        }
                    },
                    markLine: {
                        type: "dash",
                        dashLength: 5,
                        data: [ {
                            value: 2150,
                            lineColor: "#f04864",
                            showLabel: !0
                        }, {
                            value: 2350,
                            lineColor: "#f04864",
                            showLabel: !0
                        } ]
                    }
                }
            },
            mix: {
                type: "mix",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                xAxis: {
                    disableGrid: !0
                },
                yAxis: {
                    disabled: !1,
                    disableGrid: !1,
                    splitNumber: 5,
                    gridType: "dash",
                    dashLength: 4,
                    gridColor: "#CCCCCC",
                    padding: 10,
                    showTitle: !0,
                    data: []
                },
                legend: {},
                extra: {
                    mix: {
                        column: {
                            width: 20
                        }
                    }
                }
            },
            scatter: {
                type: "scatter",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                dataLabel: !1,
                xAxis: {
                    disableGrid: !1,
                    gridType: "dash",
                    splitNumber: 5,
                    boundaryGap: "justify",
                    min: 0
                },
                yAxis: {
                    disableGrid: !1,
                    gridType: "dash"
                },
                legend: {},
                extra: {
                    scatter: {}
                }
            },
            bubble: {
                type: "bubble",
                color: n,
                padding: [ 15, 15, 0, 15 ],
                xAxis: {
                    disableGrid: !1,
                    gridType: "dash",
                    splitNumber: 5,
                    boundaryGap: "justify",
                    min: 0,
                    max: 250
                },
                yAxis: {
                    disableGrid: !1,
                    gridType: "dash",
                    data: [ {
                        min: 0,
                        max: 150
                    } ]
                },
                legend: {},
                extra: {
                    bubble: {
                        border: 2,
                        opacity: .5
                    }
                }
            }
        };
        t.default = i;
    }
} ]);