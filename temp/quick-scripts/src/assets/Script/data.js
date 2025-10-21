"use strict";
cc._RF.push(module, 'b4275bv2f9JSI/D51SkMC48', 'data');
// Script/data.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.xoxoGameData = void 0;
var xoxoGameData = /** @class */ (function () {
    function xoxoGameData() {
    }
    xoxoGameData.bMyTurn = false; //是否我的回合
    xoxoGameData.myType = 0; //我是o还是x
    xoxoGameData.colorLeft = 0; //左边颜色索引
    xoxoGameData.colorRight = 0; //右边颜色索引
    xoxoGameData.positions = [];
    xoxoGameData.chessArrNum = []; //0:空 1:我 2:对方 3:障碍
    xoxoGameData.gridLength = 13; //棋盘格数
    xoxoGameData.boxWidth = 0; //盒子宽度
    // static initRandomZaw: number = 0; //初始化障碍物个数
    xoxoGameData.djsNum = 60;
    xoxoGameData.spineColor = [1, 2, 5, 4, 3]; //蓝绿橙红黄
    xoxoGameData.winType = 0; // 横 竖 斜下 斜上
    xoxoGameData.winPoint = []; //赢的起点
    xoxoGameData.winPointEnd = []; //赢的终点
    return xoxoGameData;
}());
exports.xoxoGameData = xoxoGameData;

cc._RF.pop();