
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/opening.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcb3BlbmluZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOztHQUVHO0FBQ0gsK0JBQTBCO0FBQzFCOzs7O0dBSUc7QUFFSDtJQUFBO0lBZ0VBLENBQUM7SUEvREcsc0JBQUksR0FBSixVQUFNLEtBQUs7UUFDUCxJQUFJLENBQUMsR0FBRyxLQUFLLENBQUMsUUFBUSxDQUFDO1FBQ3ZCLElBQUksS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDO1lBQUUsT0FBTyxLQUFLLENBQUM7UUFDdEQsSUFBSSxDQUFDLENBQUMsTUFBTSxHQUFHLENBQUM7WUFBRSxPQUFPLEtBQUssQ0FBQztRQUMvQixJQUNJLGNBQUksQ0FBQyxZQUFZLENBQ2I7WUFDSSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7U0FDVCxFQUNELENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDUCxFQUNIO1lBQ0UsT0FBTyxJQUFJLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO1NBQzdCO2FBQU0sSUFDSCxjQUFJLENBQUMsWUFBWSxDQUNiO1lBQ0ksQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1NBQ1QsRUFDRCxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQ1AsRUFDSDtZQUNFLE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztTQUM1QjtRQUNELE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFDRCx3QkFBTSxHQUFOLFVBQVEsS0FBSztRQUNULE9BQU8sQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDdEIsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQztRQUNwQixJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztRQUNELElBQUksY0FBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUMvQixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFBRSxPQUFPLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQ3JDO1FBQ0QsSUFBSSxjQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQy9CLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxDQUFDO2dCQUFFLE9BQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDckM7UUFDRCxJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztJQUNMLENBQUM7SUFDRCx1QkFBSyxHQUFMLFVBQU8sS0FBSztRQUNSLE9BQU8sQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDdEIsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQztRQUNwQixJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztRQUNELElBQUksY0FBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUMvQixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFBRSxPQUFPLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQ3JDO1FBQ0QsSUFBSSxjQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQy9CLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxDQUFDO2dCQUFFLE9BQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDckM7UUFDRCxJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztJQUNMLENBQUM7SUFDTCxjQUFDO0FBQUQsQ0FoRUEsQUFnRUMsSUFBQTtBQUVELGtCQUFlLElBQUksT0FBTyxFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5LiA5Liq566A5Y2V55qE5byA5bGA5bqT77yM55So6Iqx5pyIK+a1puaciOW/heiDnOW8gOWxgFxuICovXG5pbXBvcnQgbWF0aCBmcm9tICcuL21hdGgnO1xuLyoqXG4gKiAtMi1cbiAqIC0xLVxuICogLS0tXG4gKi9cblxuY2xhc3Mgb3BlbmluZyB7XG4gICAgaW5pdCAoYm9hcmQpIHtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5hbGxTdGVwcztcbiAgICAgICAgaWYgKGJvYXJkLmJvYXJkW3NbMF1bMF1dW3NbMF1bMV1dICE9PSAxKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIGlmIChzLmxlbmd0aCA+IDIpIHJldHVybiBmYWxzZTtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgbWF0aC5jb250YWluUG9pbnQoXG4gICAgICAgICAgICAgICAgW1xuICAgICAgICAgICAgICAgICAgICBbNiwgN10sXG4gICAgICAgICAgICAgICAgICAgIFs3LCA2XSxcbiAgICAgICAgICAgICAgICAgICAgWzgsIDddLFxuICAgICAgICAgICAgICAgICAgICBbNywgOF1cbiAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIHNbMV1cbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5odWF5dWUoYm9hcmQpO1xuICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgbWF0aC5jb250YWluUG9pbnQoXG4gICAgICAgICAgICAgICAgW1xuICAgICAgICAgICAgICAgICAgICBbNiwgNl0sXG4gICAgICAgICAgICAgICAgICAgIFs4LCA4XSxcbiAgICAgICAgICAgICAgICAgICAgWzgsIDZdLFxuICAgICAgICAgICAgICAgICAgICBbNiwgOF1cbiAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIHNbMV1cbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5wdXl1ZShib2FyZCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBodWF5dWUgKGJvYXJkKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfkvb/nlKjoirHmnIjlvIDlsYAnKTtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5zdGVwcztcbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgN10pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgOF07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNywgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgN10pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNywgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgOF07XG4gICAgICAgIH1cbiAgICB9XG4gICAgcHV5dWUgKGJvYXJkKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfkvb/nlKjmtabmnIjlvIDlsYAnKTtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5zdGVwcztcbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgOF07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgOF07XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IG5ldyBvcGVuaW5nKCk7XG4iXX0=