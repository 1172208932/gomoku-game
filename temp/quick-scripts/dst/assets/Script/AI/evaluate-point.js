
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/evaluate-point.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2ba23NlEgFOn73b44WVU9jU', 'evaluate-point');
// Script/AI/evaluate-point.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
 * 启发式评价函数
 * 这个是专门给某一个位置打分的，不是给整个棋盘打分的
 * 并且是只给某一个角色打分
 */
var role_1 = require("./role");
var score_1 = require("./score");
/*
 * 表示在当前位置下一个棋子后的分数
 * 为了性能考虑，增加了一个dir参数，如果没有传入则默认计算所有四个方向，如果传入值，则只计算其中一个方向的值
 */
var s = function (b, px, py, role, dir) {
    if (dir === void 0) { dir = undefined; }
    var board = b.board;
    var result = 0, radius = 8, empty = 0;
    var count = 0, block = 0, secondCount = 0; //另一个方向的count
    var len = board.length;
    function reset() {
        count = 1;
        block = 0;
        empty = -1;
        secondCount = 0; //另一个方向的count
    }
    if (dir === undefined || dir === 0) {
        reset();
        // -
        for (var i = py + 1; true; i++) {
            if (i >= len) {
                block++;
                break;
            }
            var t = board[px][i];
            if (t === role_1.default.empty) {
                if (empty == -1 && i < len - 1 && board[px][i + 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_1 = py - 1; true; i_1--) {
            if (i_1 < 0) {
                block++;
                break;
            }
            var t = board[px][i_1];
            if (t === role_1.default.empty) {
                if (empty == -1 && i_1 > 0 && board[px][i_1 - 1] == role) {
                    empty = 0; //注意这里是0，因为是从右往左走的
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][0][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][0][px][py];
    if (dir === undefined || dir === 1) {
        // |
        reset();
        for (var i = px + 1; true; i++) {
            if (i >= len) {
                block++;
                break;
            }
            var t = board[i][py];
            if (t === role_1.default.empty) {
                if (empty == -1 && i < len - 1 && board[i + 1][py] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_2 = px - 1; true; i_2--) {
            if (i_2 < 0) {
                block++;
                break;
            }
            var t = board[i_2][py];
            if (t === role_1.default.empty) {
                if (empty == -1 && i_2 > 0 && board[i_2 - 1][py] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][1][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][1][px][py];
    // \
    if (dir === undefined || dir === 2) {
        reset();
        for (var i_3 = 1; true; i_3++) {
            var x = px + i_3, y = py + i_3;
            if (x >= len || y >= len) {
                block++;
                break;
            }
            var t = board[x][y];
            if (t === role_1.default.empty) {
                if (empty == -1 && x < len - 1 && y < len - 1 && board[x + 1][y + 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_4 = 1; true; i_4++) {
            var x_1 = px - i_4, y_1 = py - i_4;
            if (x_1 < 0 || y_1 < 0) {
                block++;
                break;
            }
            var t = board[x_1][y_1];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_1 > 0 && y_1 > 0 && board[x_1 - 1][y_1 - 1] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][2][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][2][px][py];
    // /
    if (dir === undefined || dir === 3) {
        reset();
        for (var i_5 = 1; true; i_5++) {
            var x_2 = px + i_5, y_2 = py - i_5;
            if (x_2 < 0 || y_2 < 0 || x_2 >= len || y_2 >= len) {
                block++;
                break;
            }
            var t = board[x_2][y_2];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_2 < len - 1 && y_2 > 0 && board[x_2 + 1][y_2 - 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_6 = 1; true; i_6++) {
            var x_3 = px - i_6, y_3 = py + i_6;
            if (x_3 < 0 || y_3 < 0 || x_3 >= len || y_3 >= len) {
                block++;
                break;
            }
            var t = board[x_3][y_3];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_3 > 0 && y_3 < len - 1 && board[x_3 - 1][y_3 + 1] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][3][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][3][px][py];
    return result;
};
var countToScore = function (count, block, empty) {
    if (empty === undefined)
        empty = 0;
    //没有空位
    if (empty <= 0) {
        if (count >= 5)
            return score_1.default.FIVE;
        if (block === 0) {
            switch (count) {
                case 1:
                    return score_1.default.ONE;
                case 2:
                    return score_1.default.TWO;
                case 3:
                    return score_1.default.THREE;
                case 4:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 1:
                    return score_1.default.BLOCKED_ONE;
                case 2:
                    return score_1.default.BLOCKED_TWO;
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 1 || empty == count - 1) {
        //第1个是空位
        if (count >= 6) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 2:
                    return score_1.default.TWO / 2;
                case 3:
                    return score_1.default.THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 2:
                    return score_1.default.BLOCKED_TWO;
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 2 || empty == count - 2) {
        //第二个是空位
        if (count >= 7) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 3:
                    return score_1.default.THREE;
                case 4:
                case 5:
                    return score_1.default.BLOCKED_FOUR;
                case 6:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.BLOCKED_FOUR;
                case 6:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 3 || empty == count - 3) {
        if (count >= 8) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 4:
                case 5:
                    return score_1.default.THREE;
                case 6:
                    return score_1.default.BLOCKED_FOUR;
                case 7:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                    return score_1.default.BLOCKED_FOUR;
                case 7:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                case 7:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 4 || empty == count - 4) {
        if (count >= 9) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 5:
                case 6:
                case 7:
                case 8:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                case 7:
                    return score_1.default.BLOCKED_FOUR;
                case 8:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 5:
                case 6:
                case 7:
                case 8:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 5 || empty == count - 5) {
        return score_1.default.FIVE;
    }
    return 0;
};
exports.default = s;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcZXZhbHVhdGUtcG9pbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7OztHQUlHO0FBQ0gsK0JBQXVCO0FBQ3ZCLGlDQUE0QjtBQUM1Qjs7O0dBR0c7QUFFSCxJQUFJLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxHQUFlO0lBQWYsb0JBQUEsRUFBQSxlQUFlO0lBQzlDLElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQyxLQUFLLENBQUM7SUFDcEIsSUFBSSxNQUFNLEdBQUcsQ0FBQyxFQUNWLE1BQU0sR0FBRyxDQUFDLEVBQ1YsS0FBSyxHQUFHLENBQUMsQ0FBQztJQUNkLElBQUksS0FBSyxHQUFHLENBQUMsRUFDVCxLQUFLLEdBQUcsQ0FBQyxFQUNULFdBQVcsR0FBRyxDQUFDLENBQUMsQ0FBQyxhQUFhO0lBRWxDLElBQUksR0FBRyxHQUFHLEtBQUssQ0FBQyxNQUFNLENBQUM7SUFFdkIsU0FBUyxLQUFLO1FBQ1YsS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNWLEtBQUssR0FBRyxDQUFDLENBQUM7UUFDVixLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDWCxXQUFXLEdBQUcsQ0FBQyxDQUFDLENBQUMsYUFBYTtJQUNsQyxDQUFDO0lBRUQsSUFBSSxHQUFHLEtBQUssU0FBUyxJQUFJLEdBQUcsS0FBSyxDQUFDLEVBQUU7UUFDaEMsS0FBSyxFQUFFLENBQUM7UUFFUixJQUFJO1FBRUosS0FBSyxJQUFJLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUM1QixJQUFJLENBQUMsSUFBSSxHQUFHLEVBQUU7Z0JBQ1YsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1lBQ0QsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFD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T0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO0tBQ3JCO0lBRUQsT0FBTyxDQUFDLENBQUM7QUFDYixDQUFDLENBQUM7QUFFRixrQkFBZSxDQUFDLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5ZCv5Y+R5byP6K+E5Lu35Ye95pWwXG4gKiDov5nkuKrmmK/kuJPpl6jnu5nmn5DkuIDkuKrkvY3nva7miZPliIbnmoTvvIzkuI3mmK/nu5nmlbTkuKrmo4vnm5jmiZPliIbnmoRcbiAqIOW5tuS4lOaYr+WPque7meafkOS4gOS4quinkuiJsuaJk+WIhlxuICovXG5pbXBvcnQgUiBmcm9tICcuL3JvbGUnO1xuaW1wb3J0IHNjb3JlIGZyb20gJy4vc2NvcmUnO1xuLypcbiAqIOihqOekuuWcqOW9k+WJjeS9jee9ruS4i+S4gOS4quaji+WtkOWQjueahOWIhuaVsFxuICog5Li65LqG5oCn6IO96ICD6JmR77yM5aKe5Yqg5LqG5LiA5LiqZGly5Y+C5pWw77yM5aaC5p6c5rKh5pyJ5Lyg5YWl5YiZ6buY6K6k6K6h566X5omA5pyJ5Zub5Liq5pa55ZCR77yM5aaC5p6c5Lyg5YWl5YC877yM5YiZ5Y+q6K6h566X5YW25Lit5LiA5Liq5pa55ZCR55qE5YC8XG4gKi9cblxudmFyIHMgPSBmdW5jdGlvbiAoYiwgcHgsIHB5LCByb2xlLCBkaXIgPSB1bmRlZmluZWQpIHtcbiAgICB2YXIgYm9hcmQgPSBiLmJvYXJkO1xuICAgIHZhciByZXN1bHQgPSAwLFxuICAgICAgICByYWRpdXMgPSA4LFxuICAgICAgICBlbXB0eSA9IDA7XG4gICAgdmFyIGNvdW50ID0gMCxcbiAgICAgICAgYmxvY2sgPSAwLFxuICAgICAgICBzZWNvbmRDb3VudCA9IDA7IC8v5Y+m5LiA5Liq5pa55ZCR55qEY291bnRcblxuICAgIHZhciBsZW4gPSBib2FyZC5sZW5ndGg7XG5cbiAgICBmdW5jdGlvbiByZXNldCAoKSB7XG4gICAgICAgIGNvdW50ID0gMTtcbiAgICAgICAgYmxvY2sgPSAwO1xuICAgICAgICBlbXB0eSA9IC0xO1xuICAgICAgICBzZWNvbmRDb3VudCA9IDA7IC8v5Y+m5LiA5Liq5pa55ZCR55qEY291bnRcbiAgICB9XG5cbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAwKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgLy8gLVxuXG4gICAgICAgIGZvciAodmFyIGkgPSBweSArIDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgaWYgKGkgPj0gbGVuKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbcHhdW2ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA8IGxlbiAtIDEgJiYgYm9hcmRbcHhdW2kgKyAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSBweSAtIDE7IHRydWU7IGktLSkge1xuICAgICAgICAgICAgaWYgKGkgPCAwKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbcHhdW2ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA+IDAgJiYgYm9hcmRbcHhdW2kgLSAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gMDsgLy/ms6jmhI/ov5nph4zmmK8w77yM5Zug5Li65piv5LuO5Y+z5b6A5bem6LWw55qEXG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzBdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bMF1bcHhdW3B5XTtcblxuICAgIGlmIChkaXIgPT09IHVuZGVmaW5lZCB8fCBkaXIgPT09IDEpIHtcbiAgICAgICAgLy8gfFxuICAgICAgICByZXNldCgpO1xuXG4gICAgICAgIGZvciAodmFyIGkgPSBweCArIDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgaWYgKGkgPj0gbGVuKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbaV1bcHldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA8IGxlbiAtIDEgJiYgYm9hcmRbaSArIDFdW3B5XSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSBweCAtIDE7IHRydWU7IGktLSkge1xuICAgICAgICAgICAgaWYgKGkgPCAwKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbaV1bcHldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA+IDAgJiYgYm9hcmRbaSAtIDFdW3B5XSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gMDtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHQgPT09IHJvbGUpIHtcbiAgICAgICAgICAgICAgICBzZWNvbmRDb3VudCsrO1xuICAgICAgICAgICAgICAgIGVtcHR5ICE9PSAtMSAmJiBlbXB0eSsrOyAvL+azqOaEj+i/memHjO+8jOWmguaenOW3pui+ueWPiOWkmuS6huW3seaWueaji+WtkO+8jOmCo+S5iGVtcHR555qE5L2N572u5bCx5Y+Y5aSn5LqGXG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb3VudCArPSBzZWNvbmRDb3VudDtcblxuICAgICAgICBiLnNjb3JlQ2FjaGVbcm9sZV1bMV1bcHhdW3B5XSA9IGNvdW50VG9TY29yZShjb3VudCwgYmxvY2ssIGVtcHR5KTtcbiAgICB9XG4gICAgcmVzdWx0ICs9IGIuc2NvcmVDYWNoZVtyb2xlXVsxXVtweF1bcHldO1xuXG4gICAgLy8gXFxcbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAyKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgdmFyIHggPSBweCArIGksXG4gICAgICAgICAgICAgICAgeSA9IHB5ICsgaTtcbiAgICAgICAgICAgIGlmICh4ID49IGxlbiB8fCB5ID49IGxlbikge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YXIgdCA9IGJvYXJkW3hdW3ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgeCA8IGxlbiAtIDEgJiYgeSA8IGxlbiAtIDEgJiYgYm9hcmRbeCArIDFdW3kgKyAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSAxOyB0cnVlOyBpKyspIHtcbiAgICAgICAgICAgIGxldCB4ID0gcHggLSBpLFxuICAgICAgICAgICAgICAgIHkgPSBweSAtIGk7XG4gICAgICAgICAgICBpZiAoeCA8IDAgfHwgeSA8IDApIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdmFyIHQgPSBib2FyZFt4XVt5XTtcbiAgICAgICAgICAgIGlmICh0ID09PSBSLmVtcHR5KSB7XG4gICAgICAgICAgICAgICAgaWYgKGVtcHR5ID09IC0xICYmIHggPiAwICYmIHkgPiAwICYmIGJvYXJkW3ggLSAxXVt5IC0gMV0gPT0gcm9sZSkge1xuICAgICAgICAgICAgICAgICAgICBlbXB0eSA9IDA7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzJdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bMl1bcHhdW3B5XTtcblxuICAgIC8vIC9cbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAzKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgbGV0IHggPSBweCArIGksXG4gICAgICAgICAgICAgICAgeSA9IHB5IC0gaTtcbiAgICAgICAgICAgIGlmICh4IDwgMCB8fCB5IDwgMCB8fCB4ID49IGxlbiB8fCB5ID49IGxlbikge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YXIgdCA9IGJvYXJkW3hdW3ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgeCA8IGxlbiAtIDEgJiYgeSA+IDAgJiYgYm9hcmRbeCArIDFdW3kgLSAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSAxOyB0cnVlOyBpKyspIHtcbiAgICAgICAgICAgIGxldCB4ID0gcHggLSBpLFxuICAgICAgICAgICAgICAgIHkgPSBweSArIGk7XG4gICAgICAgICAgICBpZiAoeCA8IDAgfHwgeSA8IDAgfHwgeCA+PSBsZW4gfHwgeSA+PSBsZW4pIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdmFyIHQgPSBib2FyZFt4XVt5XTtcbiAgICAgICAgICAgIGlmICh0ID09PSBSLmVtcHR5KSB7XG4gICAgICAgICAgICAgICAgaWYgKGVtcHR5ID09IC0xICYmIHggPiAwICYmIHkgPCBsZW4gLSAxICYmIGJvYXJkW3ggLSAxXVt5ICsgMV0gPT0gcm9sZSkge1xuICAgICAgICAgICAgICAgICAgICBlbXB0eSA9IDA7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzNdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bM11bcHhdW3B5XTtcblxuICAgIHJldHVybiByZXN1bHQ7XG59O1xuXG52YXIgY291bnRUb1Njb3JlID0gZnVuY3Rpb24gKGNvdW50LCBibG9jaywgZW1wdHkpIHtcbiAgICBpZiAoZW1wdHkgPT09IHVuZGVmaW5lZCkgZW1wdHkgPSAwO1xuXG4gICAgLy/msqHmnInnqbrkvY1cbiAgICBpZiAoZW1wdHkgPD0gMCkge1xuICAgICAgICBpZiAoY291bnQgPj0gNSkgcmV0dXJuIHNjb3JlLkZJVkU7XG4gICAgICAgIGlmIChibG9jayA9PT0gMCkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLk9ORTtcbiAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5UV087XG4gICAgICAgICAgICAgICAgY2FzZSAzOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMSkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfT05FO1xuICAgICAgICAgICAgICAgIGNhc2UgMjpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVFdPO1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBlbHNlIGlmIChlbXB0eSA9PT0gMSB8fCBlbXB0eSA9PSBjb3VudCAtIDEpIHtcbiAgICAgICAgLy/nrKwx5Liq5piv56m65L2NXG4gICAgICAgIGlmIChjb3VudCA+PSA2KSB7XG4gICAgICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYmxvY2sgPT09IDApIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5UV08gLyAyO1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSAyOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9UV087XG4gICAgICAgICAgICAgICAgY2FzZSAzOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9USFJFRTtcbiAgICAgICAgICAgICAgICBjYXNlIDQ6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA1OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBlbHNlIGlmIChlbXB0eSA9PT0gMiB8fCBlbXB0eSA9PSBjb3VudCAtIDIpIHtcbiAgICAgICAgLy/nrKzkuozkuKrmmK/nqbrkvY1cbiAgICAgICAgaWYgKGNvdW50ID49IDcpIHtcbiAgICAgICAgICAgIHJldHVybiBzY29yZS5GSVZFO1xuICAgICAgICB9XG4gICAgICAgIGlmIChibG9jayA9PT0gMCkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMSkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAyKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGVtcHR5ID09PSAzIHx8IGVtcHR5ID09IGNvdW50IC0gMykge1xuICAgICAgICBpZiAoY291bnQgPj0gOCkge1xuICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkZJVkU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJsb2NrID09PSAwKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNjpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDc6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA3OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMikge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZW1wdHkgPT09IDQgfHwgZW1wdHkgPT0gY291bnQgLSA0KSB7XG4gICAgICAgIGlmIChjb3VudCA+PSA5KSB7XG4gICAgICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYmxvY2sgPT09IDApIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICBjYXNlIDg6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgY2FzZSA3OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgICAgIGNhc2UgODpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYmxvY2sgPT09IDIpIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICBjYXNlIDg6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGVtcHR5ID09PSA1IHx8IGVtcHR5ID09IGNvdW50IC0gNSkge1xuICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICB9XG5cbiAgICByZXR1cm4gMDtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IHM7XG4iXX0=