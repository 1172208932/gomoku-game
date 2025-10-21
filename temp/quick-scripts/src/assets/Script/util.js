"use strict";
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