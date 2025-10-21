
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/statistic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcc3RhdGlzdGljLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsbUNBQTZCO0FBRTdCO0lBQUE7SUF3QkEsQ0FBQztJQXRCRyx3QkFBSSxHQUFKLFVBQU0sSUFBSTtRQUNOLElBQUksQ0FBQyxLQUFLLEdBQUcsZ0JBQUssQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQzFDLENBQUM7SUFFRCx5QkFBSyxHQUFMLFVBQU8sVUFBVTtRQUNiLE9BQU8sQ0FBQyxHQUFHLENBQ1AsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDO1lBQ3RCLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxVQUFBLENBQUMsSUFBSSxPQUFBLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLEVBQXhCLENBQXdCLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDMUQsQ0FBQyxDQUFDLENBQ0wsQ0FBQztRQUNGLElBQUksR0FBRyxHQUFHLENBQUMsQ0FBQztRQUNaLElBQUksQ0FBQyxDQUFDO1FBQ04sS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFVBQVUsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDeEMsSUFBSSxDQUFDLEdBQUcsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3RCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDL0IsSUFBSSxDQUFDLEdBQUcsR0FBRyxFQUFFO2dCQUNULEdBQUcsR0FBRyxDQUFDLENBQUM7Z0JBQ1IsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO2FBQ3BCO1NBQ0o7UUFDRCxPQUFPLENBQUMsR0FBRyxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUMvQixDQUFDO0lBQ0wsZ0JBQUM7QUFBRCxDQXhCQSxBQXdCQyxJQUFBO0FBRUQsa0JBQWUsSUFBSSxTQUFTLEVBQUUsQ0FBQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBhcnJheSBmcm9tICcuL2FycmFyeSc7XG5cbmNsYXNzIFN0YXRpc3RpYyB7XG4gICAgdGFibGU7XG4gICAgaW5pdCAoc2l6ZSkge1xuICAgICAgICB0aGlzLnRhYmxlID0gYXJyYXkuY3JlYXRlKHNpemUsIHNpemUpO1xuICAgIH1cblxuICAgIHByaW50IChjYW5kaWRhdGVzKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgdGhpcy50YWJsZS5tYXAoZnVuY3Rpb24gKHIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gci5tYXAoaSA9PiB+fihNYXRoLnNxcnQoaSAvIDEwMDAwKSkpLmpvaW4oJywnKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICk7XG4gICAgICAgIHZhciBtYXggPSAwO1xuICAgICAgICB2YXIgcDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBjYW5kaWRhdGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgYyA9IGNhbmRpZGF0ZXNbaV07XG4gICAgICAgICAgICB2YXIgcyA9IHRoaXMudGFibGVbY1swXV1bY1sxXV07XG4gICAgICAgICAgICBpZiAocyA+IG1heCkge1xuICAgICAgICAgICAgICAgIG1heCA9IHM7XG4gICAgICAgICAgICAgICAgcCA9IFtjWzBdLCBjWzFdXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb25zb2xlLmxvZygn5Y6G5Y+y6KGo5o6o6I2Q6LWw5rOVOicsIHApO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgbmV3IFN0YXRpc3RpYygpO1xuIl19