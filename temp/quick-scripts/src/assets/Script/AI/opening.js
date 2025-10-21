"use strict";
cc._RF.push(module, 'e71f0rPD1tCBqza0nIPZ1hJ', 'opening');
// Script/AI/opening.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
 * 一个简单的开局库，用花月+浦月必胜开局
 */
var math_1 = require("./math");
/**
 * -2-
 * -1-
 * ---
 */
var opening = /** @class */ (function () {
    function opening() {
    }
    opening.prototype.init = function (board) {
        var s = board.allSteps;
        if (board.board[s[0][0]][s[0][1]] !== 1)
            return false;
        if (s.length > 2)
            return false;
        if (math_1.default.containPoint([
            [6, 7],
            [7, 6],
            [8, 7],
            [7, 8]
        ], s[1])) {
            return this.huayue(board);
        }
        else if (math_1.default.containPoint([
            [6, 6],
            [8, 8],
            [8, 6],
            [6, 8]
        ], s[1])) {
            return this.puyue(board);
        }
        return false;
    };
    opening.prototype.huayue = function (board) {
        console.log('使用花月开局');
        var s = board.steps;
        if (math_1.default.pointEqual(s[1], [6, 7])) {
            if (s.length === 2)
                return [6, 8];
        }
        if (math_1.default.pointEqual(s[1], [7, 6])) {
            if (s.length === 2)
                return [6, 6];
        }
        if (math_1.default.pointEqual(s[1], [8, 7])) {
            if (s.length === 2)
                return [8, 6];
        }
        if (math_1.default.pointEqual(s[1], [7, 8])) {
            if (s.length === 2)
                return [8, 8];
        }
    };
    opening.prototype.puyue = function (board) {
        console.log('使用浦月开局');
        var s = board.steps;
        if (math_1.default.pointEqual(s[1], [6, 6])) {
            if (s.length === 2)
                return [6, 8];
        }
        if (math_1.default.pointEqual(s[1], [8, 6])) {
            if (s.length === 2)
                return [6, 6];
        }
        if (math_1.default.pointEqual(s[1], [8, 8])) {
            if (s.length === 2)
                return [8, 6];
        }
        if (math_1.default.pointEqual(s[1], [6, 8])) {
            if (s.length === 2)
                return [8, 8];
        }
    };
    return opening;
}());
exports.default = new opening();

cc._RF.pop();