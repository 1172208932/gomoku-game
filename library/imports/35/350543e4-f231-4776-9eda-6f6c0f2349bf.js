"use strict";
cc._RF.push(module, '35054Pk8jFHdp7ab2wPI0m/', 'statistic');
// Script/AI/statistic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var arrary_1 = require("./arrary");
var Statistic = /** @class */ (function () {
    function Statistic() {
    }
    Statistic.prototype.init = function (size) {
        this.table = arrary_1.default.create(size, size);
    };
    Statistic.prototype.print = function (candidates) {
        console.log(this.table.map(function (r) {
            return r.map(function (i) { return ~~(Math.sqrt(i / 10000)); }).join(',');
        }));
        var max = 0;
        var p;
        for (var i = 0; i < candidates.length; i++) {
            var c = candidates[i];
            var s = this.table[c[0]][c[1]];
            if (s > max) {
                max = s;
                p = [c[0], c[1]];
            }
        }
        console.log('历史表推荐走法:', p);
    };
    return Statistic;
}());
exports.default = new Statistic();

cc._RF.pop();