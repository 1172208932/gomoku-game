
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/util.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9a306Cf6wROubWQPximl/A7', 'util');
// Script/util.ts

"use strict";
/** @format */
Object.defineProperty(exports, "__esModule", { value: true });
exports.xoxoGameUtil = void 0;
var data_1 = require("./data");
var xoxoGameUtilClass = /** @class */ (function () {
    function xoxoGameUtilClass() {
    }
    // 两数随机 包含
    xoxoGameUtilClass.prototype.randomNum = function (n1, n2) {
        n1 = Math.min(n1, n2);
        n2 = Math.max(n1, n2);
        return Math.round(Math.random() * (n2 - n1) + n1);
    };
    // 随机一个障碍格子
    xoxoGameUtilClass.prototype.getZawLocations = function () {
        var locations = this.getEmptyLocations(0);
        var obj = locations[~~(Math.random() * locations.length)];
        data_1.xoxoGameData.chessArrNum[obj.row][obj.col] = 3;
        var _a = [obj.row, obj.col], a = _a[0], b = _a[1];
        return [a, b];
    };
    // 找出相应的格子
    xoxoGameUtilClass.prototype.getEmptyLocations = function (num) {
        var locations = [];
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            for (var j = 0; j < data_1.xoxoGameData.gridLength; j++) {
                if (data_1.xoxoGameData.chessArrNum[i][j] === num) {
                    locations.push({ row: i, col: j });
                }
            }
        }
        return locations;
    };
    // 判断胜利
    xoxoGameUtilClass.prototype.isWin = function (row, col) {
        var nowChess = data_1.xoxoGameData.bMyTurn ? 1 : 2;
        var chNum = 0; // >=5则赢
        // 行判断输赢
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            if (data_1.xoxoGameData.chessArrNum[row][i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 0;
                    data_1.xoxoGameData.winPoint = [row, i - 4];
                    data_1.xoxoGameData.winPointEnd = [row, i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 列判断输赢
        chNum = 0;
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            if (data_1.xoxoGameData.chessArrNum[i][col] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 1;
                    data_1.xoxoGameData.winPoint = [i, col];
                    data_1.xoxoGameData.winPointEnd = [i - 4, col];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 右下斜行判断输赢
        chNum = 0;
        // xoxoGameData.gridLength - 1  替换 10
        var pointRow = Math.min(row + col, data_1.xoxoGameData.gridLength - 1);
        var pointCol;
        var length;
        if (row + col >= data_1.xoxoGameData.gridLength - 1) {
            pointCol = row + col - (data_1.xoxoGameData.gridLength - 1);
            length = data_1.xoxoGameData.gridLength - 1 - pointCol + 1;
        }
        else {
            pointCol = 0;
            length = pointRow + 1;
        }
        for (var i = 0; i < length; i++) {
            if (data_1.xoxoGameData.chessArrNum[pointRow - i][pointCol + i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 2;
                    data_1.xoxoGameData.winPoint = [pointRow - i + 4, pointCol + i - 4];
                    data_1.xoxoGameData.winPointEnd = [pointRow - i, pointCol + i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 右上斜行判断输赢
        chNum = 0;
        pointRow = Math.max(row - col, 0);
        if (row - col <= 0) {
            pointCol = col - row;
            length = data_1.xoxoGameData.gridLength - 1 - pointCol + 1;
        }
        else {
            pointCol = 0;
            length = data_1.xoxoGameData.gridLength - 1 - pointRow + 1;
        }
        for (var i = 0; i < length; i++) {
            if (data_1.xoxoGameData.chessArrNum[pointRow + i][pointCol + i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 3;
                    data_1.xoxoGameData.winPoint = [pointRow + i - 4, pointCol + i - 4];
                    data_1.xoxoGameData.winPointEnd = [pointRow + i, pointCol + i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
    };
    return xoxoGameUtilClass;
}());
exports.xoxoGameUtil = new xoxoGameUtilClass();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFx1dGlsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjOzs7QUFFZCwrQkFBc0M7QUFDdEM7SUFBQTtJQXFIQSxDQUFDO0lBcEhDLFVBQVU7SUFDVixxQ0FBUyxHQUFULFVBQVUsRUFBVSxFQUFFLEVBQVU7UUFDOUIsRUFBRSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ3RCLEVBQUUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUN0QixPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO0lBQ3BELENBQUM7SUFFRCxXQUFXO0lBQ1gsMkNBQWUsR0FBZjtRQUNFLElBQU0sU0FBUyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUM1QyxJQUFNLEdBQUcsR0FBRyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLFNBQVMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1FBQzVELG1CQUFZLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ3pDLElBQUEsS0FBUyxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxFQUExQixDQUFDLFFBQUEsRUFBRSxDQUFDLFFBQXNCLENBQUM7UUFDbEMsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNoQixDQUFDO0lBRUQsVUFBVTtJQUNWLDZDQUFpQixHQUFqQixVQUFrQixHQUFXO1FBQzNCLElBQUksU0FBUyxHQUFHLEVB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U0FDckQ7YUFBTTtZQUNMLFFBQVEsR0FBRyxDQUFDLENBQUM7WUFDYixNQUFNLEdBQUcsbUJBQVksQ0FBQyxVQUFVLEdBQUcsQ0FBQyxHQUFHLFFBQVEsR0FBRyxDQUFDLENBQUM7U0FDckQ7UUFDRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQy9CLElBQUksbUJBQVksQ0FBQyxXQUFXLENBQUMsUUFBUSxHQUFHLENBQUMsQ0FBQyxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUMsS0FBSyxRQUFRLEVBQUU7Z0JBQ3JFLEtBQUssRUFBRSxDQUFDO2dCQUNSLElBQUksS0FBSyxJQUFJLENBQUMsRUFBRTtvQkFDZCxtQkFBWSxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUM7b0JBQ3pCLG1CQUFZLENBQUMsUUFBUSxHQUFHLENBQUMsUUFBUSxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsUUFBUSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztvQkFDN0QsbUJBQVksQ0FBQyxXQUFXLEdBQUcsQ0FBQyxRQUFRLEdBQUcsQ0FBQyxFQUFFLFFBQVEsR0FBRyxDQUFDLENBQUMsQ0FBQztvQkFDeEQsT0FBTyxJQUFJLENBQUM7aUJBQ2I7YUFDRjtpQkFBTTtnQkFDTCxLQUFLLEdBQUcsQ0FBQyxDQUFDO2FBQ1g7U0FDRjtJQUNILENBQUM7SUFDSCx3QkFBQztBQUFELENBckhBLEFBcUhDLElBQUE7QUFFWSxRQUFBLFlBQVksR0FBRyxJQUFJLGlCQUFpQixFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKiogQGZvcm1hdCAqL1xuXG5pbXBvcnQgeyB4b3hvR2FtZURhdGEgfSBmcm9tIFwiLi9kYXRhXCI7XG5jbGFzcyB4b3hvR2FtZVV0aWxDbGFzcyB7XG4gIC8vIOS4pOaVsOmaj+acuiDljIXlkKtcbiAgcmFuZG9tTnVtKG4xOiBudW1iZXIsIG4yOiBudW1iZXIpIHtcbiAgICBuMSA9IE1hdGgubWluKG4xLCBuMik7XG4gICAgbjIgPSBNYXRoLm1heChuMSwgbjIpO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKE1hdGgucmFuZG9tKCkgKiAobjIgLSBuMSkgKyBuMSk7XG4gIH1cblxuICAvLyDpmo/mnLrkuIDkuKrpmpznoo3moLzlrZBcbiAgZ2V0WmF3TG9jYXRpb25zKCk6IG51bWJlcltdIHtcbiAgICBjb25zdCBsb2NhdGlvbnMgPSB0aGlzLmdldEVtcHR5TG9jYXRpb25zKDApO1xuICAgIGNvbnN0IG9iaiA9IGxvY2F0aW9uc1t+fihNYXRoLnJhbmRvbSgpICogbG9jYXRpb25zLmxlbmd0aCldO1xuICAgIHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtvYmoucm93XVtvYmouY29sXSA9IDM7XG4gICAgY29uc3QgW2EsIGJdID0gW29iai5yb3csIG9iai5jb2xdO1xuICAgIHJldHVybiBbYSwgYl07XG4gIH1cblxuICAvLyDmib7lh7rnm7jlupTnmoTmoLzlrZBcbiAgZ2V0RW1wdHlMb2NhdGlvbnMobnVtOiBudW1iZXIpIHtcbiAgICBsZXQgbG9jYXRpb25zID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaSsrKSB7XG4gICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoOyBqKyspIHtcbiAgICAgICAgaWYgKHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtqXSA9PT0gbnVtKSB7XG4gICAgICAgICAgbG9jYXRpb25zLnB1c2goeyByb3c6IGksIGNvbDogaiB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbG9jYXRpb25zO1xuICB9XG5cbiAgLy8g5Yik5pat6IOc5YipXG4gIGlzV2luKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcikge1xuICAgIGxldCBub3dDaGVzcyA9IHhveG9HYW1lRGF0YS5iTXlUdXJuID8gMSA6IDI7XG4gICAgbGV0IGNoTnVtID0gMDsgLy8gPj015YiZ6LWiXG5cbiAgICAvLyDooYzliKTmlq3ovpPotaJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtpXSA9PT0gbm93Q2hlc3MpIHtcbiAgICAgICAgY2hOdW0rKztcbiAgICAgICAgaWYgKGNoTnVtID49IDUpIHtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luVHlwZSA9IDA7XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50ID0gW3JvdywgaSAtIDRdO1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludEVuZCA9IFtyb3csIGldO1xuICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaE51bSA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8g5YiX5Yik5pat6L6T6LWiXG4gICAgY2hOdW0gPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgeG94b0dhbWVEYXRhLmdyaWRMZW5ndGg7IGkrKykge1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtjb2xdID09PSBub3dDaGVzcykge1xuICAgICAgICBjaE51bSsrO1xuICAgICAgICBpZiAoY2hOdW0gPj0gNSkge1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5UeXBlID0gMTtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnQgPSBbaSwgY29sXTtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnRFbmQgPSBbaSAtIDQsIGNvbF07XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoTnVtID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyDlj7PkuIvmlpzooYzliKTmlq3ovpPotaJcbiAgICBjaE51bSA9IDA7XG4gICAgLy8geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxICDmm7/mjaIgMTBcbiAgICBsZXQgcG9pbnRSb3cgPSBNYXRoLm1pbihyb3cgKyBjb2wsIHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoIC0gMSk7XG4gICAgbGV0IHBvaW50Q29sOiBudW1iZXI7XG4gICAgbGV0IGxlbmd0aDogbnVtYmVyO1xuICAgIGlmIChyb3cgKyBjb2wgPj0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxKSB7XG4gICAgICBwb2ludENvbCA9IHJvdyArIGNvbCAtICh4b3hvR2FtZURhdGEuZ3JpZExlbmd0aCAtIDEpO1xuICAgICAgbGVuZ3RoID0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxIC0gcG9pbnRDb2wgKyAxO1xuICAgIH0gZWxzZSB7XG4gICAgICBwb2ludENvbCA9IDA7XG4gICAgICBsZW5ndGggPSBwb2ludFJvdyArIDE7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcG9pbnRSb3cgLSBpXVtwb2ludENvbCArIGldID09PSBub3dDaGVzcykge1xuICAgICAgICBjaE51bSsrO1xuICAgICAgICBpZiAoY2hOdW0gPj0gNSkge1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5UeXBlID0gMjtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnQgPSBbcG9pbnRSb3cgLSBpICsgNCwgcG9pbnRDb2wgKyBpIC0gNF07XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50RW5kID0gW3BvaW50Um93IC0gaSwgcG9pbnRDb2wgKyBpXTtcbiAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hOdW0gPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOWPs+S4iuaWnOihjOWIpOaWrei+k+i1olxuICAgIGNoTnVtID0gMDtcbiAgICBwb2ludFJvdyA9IE1hdGgubWF4KHJvdyAtIGNvbCwgMCk7XG4gICAgaWYgKHJvdyAtIGNvbCA8PSAwKSB7XG4gICAgICBwb2ludENvbCA9IGNvbCAtIHJvdztcbiAgICAgIGxlbmd0aCA9IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoIC0gMSAtIHBvaW50Q29sICsgMTtcbiAgICB9IGVsc2Uge1xuICAgICAgcG9pbnRDb2wgPSAwO1xuICAgICAgbGVuZ3RoID0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxIC0gcG9pbnRSb3cgKyAxO1xuICAgIH1cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtW3BvaW50Um93ICsgaV1bcG9pbnRDb2wgKyBpXSA9PT0gbm93Q2hlc3MpIHtcbiAgICAgICAgY2hOdW0rKztcbiAgICAgICAgaWYgKGNoTnVtID49IDUpIHtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luVHlwZSA9IDM7XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50ID0gW3BvaW50Um93ICsgaSAtIDQsIHBvaW50Q29sICsgaSAtIDRdO1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludEVuZCA9IFtwb2ludFJvdyArIGksIHBvaW50Q29sICsgaV07XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoTnVtID0gMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHhveG9HYW1lVXRpbCA9IG5ldyB4b3hvR2FtZVV0aWxDbGFzcygpO1xuIl19