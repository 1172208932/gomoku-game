"use strict";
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