
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/math.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '6d5caTzoSZLOKmjwT1fWaK0', 'math');
// Script/AI/math.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var score_1 = require("./score");
var math = /** @class */ (function () {
    function math() {
        this.threshold = 1.15;
    }
    math.prototype.equal = function (a, b) {
        b = b || 0.01;
        return b >= 0
            ? a >= b / this.threshold && a <= b * this.threshold
            : a >= b * this.threshold && a <= b / this.threshold;
    };
    math.prototype.greatThan = function (a, b) {
        return b >= 0 ? a >= (b + 0.1) * this.threshold : a >= (b + 0.1) / this.threshold; // 注意处理b为0的情况，通过加一个0.1 做简单的处理
    };
    math.prototype.greatOrEqualThan = function (a, b) {
        return this.equal(a, b) || this.greatThan(a, b);
    };
    math.prototype.littleThan = function (a, b) {
        return b >= 0 ? a <= (b - 0.1) / this.threshold : a <= (b - 0.1) * this.threshold;
    };
    math.prototype.littleOrEqualThan = function (a, b) {
        return this.equal(a, b) || this.littleThan(a, b);
    };
    math.prototype.containPoint = function (arrays, p) {
        for (var i = 0; i < arrays.length; i++) {
            var a = arrays[i];
            if (a[0] === p[0] && a[1] === p[1])
                return true;
        }
        return false;
    };
    math.prototype.pointEqual = function (a, b) {
        return a[0] === b[0] && a[1] === b[1];
    };
    math.prototype.round = function (score) {
        var neg = score < 0 ? -1 : 1;
        var abs = Math.abs(score);
        if (abs <= score_1.default.ONE / 2)
            return 0;
        if (abs <= score_1.default.TWO / 2 && abs > score_1.default.ONE / 2)
            return neg * score_1.default.ONE;
        if (abs <= score_1.default.THREE / 2 && abs > score_1.default.TWO / 2)
            return neg * score_1.default.TWO;
        if (abs <= score_1.default.THREE * 1.5 && abs > score_1.default.THREE / 2)
            return neg * score_1.default.THREE;
        if (abs <= score_1.default.FOUR / 2 && abs > score_1.default.THREE * 1.5)
            return neg * score_1.default.THREE * 2;
        if (abs <= score_1.default.FIVE / 2 && abs > score_1.default.FOUR / 2)
            return neg * score_1.default.FOUR;
        return neg * score_1.default.FIVE;
    };
    return math;
}());
exports.default = new math();

cc._RF.pop();
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcbWF0aC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGlDQUF3QjtBQUV4QjtJQUFBO1FBQ0ksY0FBUyxHQUFHLElBQUksQ0FBQztJQTJDckIsQ0FBQztJQTFDRyxvQkFBSyxHQUFMLFVBQU8sQ0FBQyxFQUFFLENBQUM7UUFDUCxDQUFDLEdBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztRQUNkLE9BQU8sQ0FBQyxJQUFJLENBQUM7WUFDVCxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVM7WUFDcEQsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUM7SUFDN0QsQ0FBQztJQUNELHdCQUFTLEdBQVQsVUFBVyxDQUFDLEVBQUUsQ0FBQztRQUNYLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsNkJBQTZCO0lBQ3BILENBQUM7SUFDRCwrQkFBZ0IsR0FBaEIsVUFBa0IsQ0FBQyxFQUFFLENBQUM7UUFDbEIsT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNwRCxDQUFDO0lBQ0QseUJBQVUsR0FBVixVQUFZLENBQUMsRUFBRSxDQUFDO1FBQ1osT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMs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dXJjZXNDb250ZW50IjpbImltcG9ydCBTIGZyb20gJy4vc2NvcmUnO1xuXG5jbGFzcyBtYXRoIHtcbiAgICB0aHJlc2hvbGQgPSAxLjE1O1xuICAgIGVxdWFsIChhLCBiKSB7XG4gICAgICAgIGIgPSBiIHx8IDAuMDE7XG4gICAgICAgIHJldHVybiBiID49IDBcbiAgICAgICAgICAgID8gYSA+PSBiIC8gdGhpcy50aHJlc2hvbGQgJiYgYSA8PSBiICogdGhpcy50aHJlc2hvbGRcbiAgICAgICAgICAgIDogYSA+PSBiICogdGhpcy50aHJlc2hvbGQgJiYgYSA8PSBiIC8gdGhpcy50aHJlc2hvbGQ7XG4gICAgfVxuICAgIGdyZWF0VGhhbiAoYSwgYikge1xuICAgICAgICByZXR1cm4gYiA+PSAwID8gYSA+PSAoYiArIDAuMSkgKiB0aGlzLnRocmVzaG9sZCA6IGEgPj0gKGIgKyAwLjEpIC8gdGhpcy50aHJlc2hvbGQ7IC8vIOazqOaEj+WkhOeQhmLkuLow55qE5oOF5Ya177yM6YCa6L+H5Yqg5LiA5LiqMC4xIOWBmueugOWNleeahOWkhOeQhlxuICAgIH1cbiAgICBncmVhdE9yRXF1YWxUaGFuIChhLCBiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmVxdWFsKGEsIGIpIHx8IHRoaXMuZ3JlYXRUaGFuKGEsIGIpO1xuICAgIH1cbiAgICBsaXR0bGVUaGFuIChhLCBiKSB7XG4gICAgICAgIHJldHVybiBiID49IDAgPyBhIDw9IChiIC0gMC4xKSAvIHRoaXMudGhyZXNob2xkIDogYSA8PSAoYiAtIDAuMSkgKiB0aGlzLnRocmVzaG9sZDtcbiAgICB9XG4gICAgbGl0dGxlT3JFcXVhbFRoYW4gKGEsIGIpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuZXF1YWwoYSwgYikgfHwgdGhpcy5saXR0bGVUaGFuKGEsIGIpO1xuICAgIH1cblxuICAgIGNvbnRhaW5Qb2ludCAoYXJyYXlzLCBwKSB7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXJyYXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgYSA9IGFycmF5c1tpXTtcbiAgICAgICAgICAgIGlmIChhWzBdID09PSBwWzBdICYmIGFbMV0gPT09IHBbMV0pIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBwb2ludEVxdWFsIChhLCBiKSB7XG4gICAgICAgIHJldHVybiBhWzBdID09PSBiWzBdICYmIGFbMV0gPT09IGJbMV07XG4gICAgfVxuXG4gICAgcm91bmQgKHNjb3JlKSB7XG4gICAgICAgIHZhciBuZWcgPSBzY29yZSA8IDAgPyAtMSA6IDE7XG4gICAgICAgIHZhciBhYnMgPSBNYXRoLmFicyhzY29yZSk7XG4gICAgICAgIGlmIChhYnMgPD0gUy5PTkUgLyAyKSByZXR1cm4gMDtcbiAgICAgICAgaWYgKGFicyA8PSBTLlRXTyAvIDIgJiYgYWJzID4gUy5PTkUgLyAyKSByZXR1cm4gbmVnICogUy5PTkU7XG4gICAgICAgIGlmIChhYnMgPD0gUy5USFJFRSAvIDIgJiYgYWJzID4gUy5UV08gLyAyKSByZXR1cm4gbmVnICogUy5UV087XG4gICAgICAgIGlmIChhYnMgPD0gUy5USFJFRSAqIDEuNSAmJiBhYnMgPiBTLlRIUkVFIC8gMikgcmV0dXJuIG5lZyAqIFMuVEhSRUU7XG4gICAgICAgIGlmIChhYnMgPD0gUy5GT1VSIC8gMiAmJiBhYnMgPiBTLlRIUkVFICogMS41KSByZXR1cm4gbmVnICogUy5USFJFRSAqIDI7XG4gICAgICAgIGlmIChhYnMgPD0gUy5GSVZFIC8gMiAmJiBhYnMgPiBTLkZPVVIgLyAyKSByZXR1cm4gbmVnICogUy5GT1VSO1xuICAgICAgICByZXR1cm4gbmVnICogUy5GSVZFO1xuICAgIH1cbn1cbmV4cG9ydCBkZWZhdWx0IG5ldyBtYXRoKCk7XG4iXX0=