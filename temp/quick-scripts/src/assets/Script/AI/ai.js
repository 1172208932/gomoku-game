"use strict";
cc._RF.push(module, '9bbebaBZhZO/Ybkx7+KgfnT', 'ai');
// Script/AI/ai.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var negamax_1 = require("./negamax");
var role_1 = require("./role");
var config_1 = require("./config");
var board_1 = require("./board");
var opening_1 = require("./opening");
var data_1 = require("../data");
var AiClass = /** @class */ (function () {
    function AiClass() {
    }
    //初始化,开始游戏
    // first 是否电脑先手
    AiClass.prototype.start = function () {
        board_1.default.init(data_1.xoxoGameData.gridLength);
    };
    //电脑下棋
    AiClass.prototype.begin = function () {
        var p;
        if (board_1.default.allSteps.length > 1) {
            p = opening_1.default.init(board_1.default);
        }
        p = p || negamax_1.default(undefined, config_1.default.searchDeep);
        board_1.default.put(p, role_1.default.com);
        return p;
    };
    //下子并计算
    AiClass.prototype.turn = function (x, y) {
        this.set(x, y, role_1.default.hum);
        return this.begin();
    };
    //只下子，不做计算
    AiClass.prototype.set = function (x, y, r) {
        board_1.default.put([x, y], r);
    };
    return AiClass;
}());
exports.default = new AiClass();

cc._RF.pop();