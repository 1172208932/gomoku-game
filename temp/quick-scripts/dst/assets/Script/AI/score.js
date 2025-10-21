
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/score.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ad71b9YERBMr5FtFo6OeRij', 'score');
// Script/AI/score.ts

"use strict";
/*
 * 棋型表示
 * 用一个6位数表示棋型，从高位到低位分别表示
 * 连五，活四，眠四，活三，活二/眠三，活一/眠二, 眠一
 */
Object.defineProperty(exports, "__esModule", { value: true });
// 给单个棋型打分
var score = /** @class */ (function () {
    function score() {
        this.ONE = 10;
        this.TWO = 100;
        this.THREE = 1000;
        this.FOUR = 100000;
        this.FIVE = 10000000;
        this.BLOCKED_ONE = 1;
        this.BLOCKED_TWO = 10;
        this.BLOCKED_THREE = 100;
        this.BLOCKED_FOUR = 10000;
    }
    return score;
}());
exports.default = new score();
// 总分数
// var score = {
//   TWO: 'TWO', // 活二
//   TWO_THREE: 'TWO_THREE', // 双三
//   BLOCK_FOUR: 'BLOCKED_FOUR', // 冲四
//   FOUR_THREE: 'FOUR_THREE', // 冲四活三
//   FOUR: 'FOUR', // 活四
//   FIVE: 'FIVE', // 连五
// }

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcc2NvcmUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7O0dBSUc7O0FBRUgsVUFBVTtBQUVWO0lBQUE7UUFDSSxRQUFHLEdBQUcsRUFBRSxDQUFDO1FBQ1QsUUFBRyxHQUFHLEdBQUcsQ0FBQztRQUNWLFVBQUssR0FBRyxJQUFJLENBQUM7UUFDYixTQUFJLEdBQUcsTUFBTSxDQUFDO1FBQ2QsU0FBSSxHQUFHLFFBQVEsQ0FBQztRQUNoQixnQkFBVyxHQUFHLENBQUMsQ0FBQztRQUNoQixnQkFBVyxHQUFHLEVBQUUsQ0FBQztRQUNqQixrQkFBYSxHQUFHLEdBQUcsQ0FBQztRQUNwQixpQkFBWSxHQUFHLEtBQUssQ0FBQztJQUN6QixDQUFDO0lBQUQsWUFBQztBQUFELENBVkEsQUFVQyxJQUFBO0FBQ0Qsa0JBQWUsSUFBSSxLQUFLLEVBQUUsQ0FBQztBQUUzQixNQUFNO0FBQ04sZ0JBQWdCO0FBQ2hCLHNCQUFzQjtBQUN0QixrQ0FBa0M7QUFDbEMsc0NBQXNDO0FBQ3RDLHNDQUFzQztBQUN0Qyx3QkFBd0I7QUFDeEIsd0JBQXdCO0FBQ3hCLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5qOL5Z6L6KGo56S6XG4gKiDnlKjkuIDkuKo25L2N5pWw6KGo56S65qOL5Z6L77yM5LuO6auY5L2N5Yiw5L2O5L2N5YiG5Yir6KGo56S6XG4gKiDov57kupTvvIzmtLvlm5vvvIznnKDlm5vvvIzmtLvkuInvvIzmtLvkuowv55yg5LiJ77yM5rS75LiAL+ecoOS6jCwg55yg5LiAXG4gKi9cblxuLy8g57uZ5Y2V5Liq5qOL5Z6L5omT5YiGXG5cbmNsYXNzIHNjb3JlIHtcbiAgICBPTkUgPSAxMDtcbiAgICBUV08gPSAxMDA7XG4gICAgVEhSRUUgPSAxMDAwO1xuICAgIEZPVVIgPSAxMDAwMDA7XG4gICAgRklWRSA9IDEwMDAwMDAwO1xuICAgIEJMT0NLRURfT05FID0gMTtcbiAgICBCTE9DS0VEX1RXTyA9IDEwO1xuICAgIEJMT0NLRURfVEhSRUUgPSAxMDA7XG4gICAgQkxPQ0tFRF9GT1VSID0gMTAwMDA7XG59XG5leHBvcnQgZGVmYXVsdCBuZXcgc2NvcmUoKTtcblxuLy8g5oC75YiG5pWwXG4vLyB2YXIgc2NvcmUgPSB7XG4vLyAgIFRXTzogJ1RXTycsIC8vIOa0u+S6jFxuLy8gICBUV09fVEhSRUU6ICdUV09fVEhSRUUnLCAvLyDlj4zkuIlcbi8vICAgQkxPQ0tfRk9VUjogJ0JMT0NLRURfRk9VUicsIC8vIOWGsuWbm1xuLy8gICBGT1VSX1RIUkVFOiAnRk9VUl9USFJFRScsIC8vIOWGsuWbm+a0u+S4iVxuLy8gICBGT1VSOiAnRk9VUicsIC8vIOa0u+Wbm1xuLy8gICBGSVZFOiAnRklWRScsIC8vIOi/nuS6lFxuLy8gfVxuIl19