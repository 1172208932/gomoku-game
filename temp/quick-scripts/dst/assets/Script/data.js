
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/data.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxkYXRhLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0lBQUE7SUFlQSxDQUFDO0lBZFEsb0JBQU8sR0FBWSxLQUFLLENBQUMsQ0FBQyxRQUFRO0lBQ2xDLG1CQUFNLEdBQVcsQ0FBQyxDQUFDLENBQUMsUUFBUTtJQUM1QixzQkFBUyxHQUFXLENBQUMsQ0FBQyxDQUFDLFFBQVE7SUFDL0IsdUJBQVUsR0FBVyxDQUFDLENBQUMsQ0FBQyxRQUFRO0lBQ2hDLHNCQUFTLEdBQXVCLEVBQUUsQ0FBQztJQUNuQyx3QkFBVyxHQUF5QixFQUFFLENBQUMsQ0FBQyxtQkFBbUI7SUFDM0QsdUJBQVUsR0FBVyxFQUFFLENBQUMsQ0FBQyxNQUFNO0lBQy9CLHFCQUFRLEdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTTtJQUNuQywrQ0FBK0M7SUFDeEMsbUJBQU0sR0FBVyxFQUFFLENBQUM7SUFDcEIsdUJBQVUsR0FBYSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU87SUFDL0Msb0JBQU8sR0FBVyxDQUFDLENBQUMsQ0FBQyxZQUFZO0lBQ2pDLHFCQUFRLEdBQWEsRUFBRSxDQUFDLENBQUMsTUFBTTtJQUMvQix3QkFBVyxHQUFhLEVBQUUsQ0FBQyxDQUFDLE1BQU07SUFDM0MsbUJBQUM7Q0FmRCxBQWVDLElBQUE7QUFmWSxvQ0FBWSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjbGFzcyB4b3hvR2FtZURhdGEge1xuICBzdGF0aWMgYk15VHVybjogYm9vbGVhbiA9IGZhbHNlOyAvL+aYr+WQpuaIkeeahOWbnuWQiFxuICBzdGF0aWMgbXlUeXBlOiBudW1iZXIgPSAwOyAvL+aIkeaYr2/ov5jmmK94XG4gIHN0YXRpYyBjb2xvckxlZnQ6IG51bWJlciA9IDA7IC8v5bem6L656aKc6Imy57Si5byVXG4gIHN0YXRpYyBjb2xvclJpZ2h0OiBudW1iZXIgPSAwOyAvL+WPs+i+ueminOiJsue0ouW8lVxuICBzdGF0aWMgcG9zaXRpb25zOiBBcnJheTxBcnJheTxvYnh5Pj4gPSBbXTtcbiAgc3RhdGljIGNoZXNzQXJyTnVtOiBBcnJheTxBcnJheTxudW1iZXI+PiA9IFtdOyAvLzA656m6IDE65oiRIDI65a+55pa5IDM66Zqc56KNXG4gIHN0YXRpYyBncmlkTGVuZ3RoOiBudW1iZXIgPSAxMzsgLy/mo4vnm5jmoLzmlbBcbiAgc3RhdGljIGJveFdpZHRoOiBudW1iZXIgPSAwOyAvL+ebkuWtkOWuveW6plxuICAvLyBzdGF0aWMgaW5pdFJhbmRvbVphdzogbnVtYmVyID0gMDsgLy/liJ3lp4vljJbpmpznoo3niankuKrmlbBcbiAgc3RhdGljIGRqc051bTogbnVtYmVyID0gNjA7XG4gIHN0YXRpYyBzcGluZUNvbG9yOiBudW1iZXJbXSA9IFsxLCAyLCA1LCA0LCAzXTsgLy/ok53nu7/mqZnnuqLpu4RcbiAgc3RhdGljIHdpblR5cGU6IG51bWJlciA9IDA7IC8vIOaoqiDnq5Yg5pac5LiLIOaWnOS4ilxuICBzdGF0aWMgd2luUG9pbnQ6IG51bWJlcltdID0gW107IC8v6LWi55qE6LW354K5XG4gIHN0YXRpYyB3aW5Qb2ludEVuZDogbnVtYmVyW10gPSBbXTsgLy/otaLnmoTnu4jngrlcbn1cblxuaW50ZXJmYWNlIG9ieHkge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn0iXX0=