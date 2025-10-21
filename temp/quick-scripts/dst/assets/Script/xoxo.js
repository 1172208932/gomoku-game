
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/xoxo.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c6a8do41nFAo7pLEnpW5bp7', 'xoxo');
// Script/xoxo.ts

"use strict";
/** @format */
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var color_1 = require("./color");
var data_1 = require("./data");
var util_1 = require("./util");
var ai_1 = require("./AI/ai");
var res_1 = require("./res");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var xoxoClass = /** @class */ (function (_super) {
    __extends(xoxoClass, _super);
    function xoxoClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.chessContentNode = null;
        _this.toast_Node = null;
        _this.chess_Prefab = null;
        _this.line_Prefab = null;
        _this.border_Prefab = null;
        _this.djszi_Label = null;
        _this.djshong_Label = null;
        _this.breatheMask_Node = null;
        _this.startMy_Node = null;
        _this.startOther_Node = null;
        _this.result_Node = null;
        _this.over_Node = null;
        _this.border_Node = null;
        return _this;
    }
    // onLoad () {}
    xoxoClass.prototype.start = function () {
        var _this = this;
        // 初始化棋格宽度
        var contentWidth = this.chessContentNode.width;
        this.chessContentNode.height = contentWidth;
        data_1.xoxoGameData.boxWidth = ~~(contentWidth / data_1.xoxoGameData.gridLength);
        this.colorClass = this.getComponent(color_1.default);
        this.dzlight_Node = this.colorClass.dzlight_Node;
        this.leftHd_Node = this.colorClass.headleft_Node;
        this.rightHd_Node = this.colorClass.headright_Node;
        // 初始化
        this.init();
        // 棋盘点击事件
        this.chessContentNode.on("touchend", function (e) {
            _this.addChessEvent(e);
        }, this);
    };
    // 倒计时
    xoxoClass.prototype.djsEvent = function () {
        this.schedule(this.djsCallBack, 1);
    };
    xoxoClass.prototype.djsCallBack = function () {
        this.djsNum--;
        if (this.djsNum <= 0) {
            if (data_1.xoxoGameData.bMyTurn) {
                // 对方赢
                this.result(2);
                console.log("倒计时结束，对方赢了");
            }
            else {
                // 自己赢
                this.result(1);
                console.log("倒计时结束，我赢了");
            }
        }
        if (this.djsNum > 0) {
            this.djszi_Label.string = this.djsNum.toString();
            this.djshong_Label.string = this.djsNum.toString();
            if (this.djsNum <= 5 && data_1.xoxoGameData.bMyTurn) {
                this.djszi_Label.node.active = false;
                this.djshong_Label.node.active = true;
                // AudioManager.getIns().playBundleEffect("resources/Audio/djs");
                this.breatheMask_Node.active = true;
                this.breatheMask_Node.opacity = 0;
                cc.tween(this.breatheMask_Node)
                    .to(1, { opacity: 255 }, { easing: "sineOut" })
                    .reverseTime()
                    .repeatForever()
                    .start();
            }
            else {
                this.djszi_Label.node.active = true;
                this.djshong_Label.node.active = false;
            }
        }
        else {
            this.djszi_Label.string = "0";
            this.djshong_Label.string = "0";
            this.breatheMask_Node.active = false;
            this.canClick = false;
        }
    };
    // 绘画棋子
    xoxoClass.prototype.drawChess = function (data) {
        var _this = this;
        this.djsNum = data_1.xoxoGameData.djsNum;
        var row = data.row, col = data.col;
        // 添加棋子
        var chess = cc.instantiate(this.chess_Prefab);
        chess.x = data_1.xoxoGameData.positions[row][col].x;
        chess.y = data_1.xoxoGameData.positions[row][col].y;
        if (data_1.xoxoGameData.gridLength === 13) {
            chess.scale = 0.85;
        }
        this.chessContentNode.addChild(chess);
        this.colorClass.chessAni(chess);
        if (data_1.xoxoGameData.bMyTurn) {
            data_1.xoxoGameData.chessArrNum[row][col] = 1;
        }
        else {
            data_1.xoxoGameData.chessArrNum[row][col] = 2;
        }
        var isWin = this.isWin(row, col);
        data_1.xoxoGameData.bMyTurn = !data_1.xoxoGameData.bMyTurn;
        if (isWin)
            return;
        // 延时
        this.scheduleOnce(function () {
            _this.dzAni();
            _this.scheduleOnce(function () {
                _this.colorClass.dzAni();
            }, 0.1);
            _this.showBorder(row, col);
            _this.canClick = true;
        }, 0.6);
        // 机器人下棋
        if (!data_1.xoxoGameData.bMyTurn) {
            this.canClick = false;
            this.scheduleOnce(function () {
                var location = ai_1.default.turn(row, col);
                var r = location[0];
                var c = location[1];
                _this.scheduleOnce(function () {
                    _this.drawChess({ row: r, col: c });
                }, 0.3);
            }, 1.2);
        }
    };
    // 点击添加棋子
    xoxoClass.prototype.addChessEvent = function (e) {
        var point = this.chessContentNode.convertToNodeSpaceAR(e.getLocation());
        var row = ~~(point.y / data_1.xoxoGameData.boxWidth);
        var col = ~~(point.x / data_1.xoxoGameData.boxWidth);
        // 判断是否空格子
        if (data_1.xoxoGameData.chessArrNum[row][col] === 0 && this.djsNum > 0) {
            if (data_1.xoxoGameData.bMyTurn && this.canClick) {
                this.canClick = false;
                this.breatheMask_Node.active = false;
                this.drawChess({ row: row, col: col });
            }
            else {
                this.toast_Node.active = true;
                this.toast_Node.getChildByName("msg").getComponent(cc.Label).string =
                    "请等待您的对手落子";
                this.toast_Node.opacity = 255;
                cc.tween(this.toast_Node)
                    .to(0.8, { opacity: 0 }, { easing: "quartIn" })
                    .start();
            }
        }
    };
    xoxoClass.prototype.showBorder = function (row, col) {
        // 显示最新下的子的框
        if (this.border_Node) {
            this.border_Node.destroy();
        }
        this.border_Node = cc.instantiate(this.border_Prefab);
        this.border_Node.width = data_1.xoxoGameData.boxWidth;
        this.border_Node.height = data_1.xoxoGameData.boxWidth;
        this.border_Node.x = data_1.xoxoGameData.positions[row][col].x;
        this.border_Node.y = data_1.xoxoGameData.positions[row][col].y;
        this.border_Node.opacity = 0;
        this.chessContentNode.addChild(this.border_Node);
        this.colorClass.borderColor(this.border_Node);
        cc.tween(this.border_Node)
            .to(1, { opacity: 255 }, { easing: "elasticOut" })
            .start();
        // AudioManager.getIns().playBundleEffect("resources/Audio/changeturn");
    };
    xoxoClass.prototype.dzAni = function () {
        if (!data_1.xoxoGameData.bMyTurn) {
            cc.tween(this.dzlight_Node)
                .to(0.5, { x: this.rightHd_Node.x }, { easing: "cubicOut" })
                .start();
        }
        else {
            cc.tween(this.dzlight_Node)
                .to(0.5, { x: this.leftHd_Node.x }, { easing: "cubicOut" })
                .start();
        }
    };
    xoxoClass.prototype.isWin = function (row, col) {
        var _this = this;
        // 判断胜利
        if (util_1.xoxoGameUtil.isWin(row, col)) {
            this.canClick = false;
            // AudioManager.getIns().playBundleEffect("resources/Audio/wuzi");
            var line_1 = cc.instantiate(this.line_Prefab);
            line_1.x =
                data_1.xoxoGameData.positions[data_1.xoxoGameData.winPoint[0]][data_1.xoxoGameData.winPoint[1]].x;
            line_1.y =
                data_1.xoxoGameData.positions[data_1.xoxoGameData.winPoint[0]][data_1.xoxoGameData.winPoint[1]].y;
            if (data_1.xoxoGameData.gridLength === 13) {
                line_1.scale = 0.85;
            }
            this.scheduleOnce(function () {
                _this.chessContentNode.addChild(line_1);
                _this.colorClass.lineAni(line_1);
            }, 1);
            if (data_1.xoxoGameData.bMyTurn) {
                // 我赢
                this.result(1);
                console.log("我赢了");
            }
            else {
                // 对方赢
                console.log("我输了");
                this.result(2);
            }
            return true;
        }
        else {
            // 没棋子下，和棋
            var locations = util_1.xoxoGameUtil.getEmptyLocations(0);
            if (locations.length === 0) {
                console.log("和棋");
                this.result(3);
                return true;
            }
        }
    };
    xoxoClass.prototype.result = function (num) {
        var _this = this;
        this.unschedule(this.djsCallBack);
        this.scheduleOnce(function () {
            _this.result_Node.active = true;
            var sk = _this.result_Node
                .getChildByName("result")
                .getComponent(sp.Skeleton);
            var title = _this.over_Node.getChildByName("title");
            if (num === 1) {
                sk.setAnimation(0, "animation1", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_sl");
                // AudioManager.getIns().playBundleEffect('resources/Audio/v');
            }
            else if (num === 2) {
                sk.setAnimation(0, "animation2", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_sb");
                // AudioManager.getIns().playBundleEffect('resources/Audio/f');
            }
            else {
                sk.setAnimation(0, "animation3", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_pj");
                // AudioManager.getIns().playBundleEffect('resources/Audio/p');
            }
            _this.scheduleOnce(function () {
                _this.result_Node.active = false;
                _this.over_Node.active = true;
            }, 2);
        }, 2.5);
    };
    xoxoClass.prototype.again = function () {
        this.init();
    };
    xoxoClass.prototype.init = function () {
        this.initData();
        this.initState();
        this.djsEvent();
        this.node.getComponent(color_1.default).initColor();
    };
    // 初始化组件状态
    xoxoClass.prototype.initState = function () {
        var _this = this;
        this.chessContentNode.removeAllChildren();
        this.over_Node.active = false;
        this.breatheMask_Node.active = false;
        this.canClick = true;
        this.toast_Node.active = false;
        this.toast_Node.opacity = 255;
        this.djszi_Label.node.active = true;
        this.djshong_Label.node.active = false;
        // 底座
        if (data_1.xoxoGameData.bMyTurn) {
            this.dzlight_Node.x = this.leftHd_Node.x;
            this.startMy_Node.active = true;
            this.startMy_Node.opacity = 0;
            cc.tween(this.startMy_Node)
                .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
                .to(0.5, { opacity: 0 }, { easing: "quartIn" })
                .start();
        }
        else {
            this.dzlight_Node.x = this.rightHd_Node.x;
            this.canClick = false;
            this.startOther_Node.active = true;
            this.startOther_Node.opacity = 0;
            cc.tween(this.startOther_Node)
                .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
                .to(0.5, { opacity: 0 }, { easing: "quartIn" })
                .start();
            this.scheduleOnce(function () {
                _this.drawChess({ row: 6, col: 6 });
                ai_1.default.set(6, 6, 2);
            }, 2);
        }
    };
    // 初始化数据
    xoxoClass.prototype.initData = function () {
        ai_1.default.start();
        this.djsNum = data_1.xoxoGameData.djsNum;
        if (localStorage.getItem("myFirst") == "1") {
            data_1.xoxoGameData.bMyTurn = true;
            localStorage.setItem("myFirst", "2");
        }
        else {
            data_1.xoxoGameData.bMyTurn = false;
            localStorage.setItem("myFirst", "1");
        }
        // xoxoGameData.bMyTurn = !!xoxoGameUtil.randomNum(0, 1);
        if (data_1.xoxoGameData.bMyTurn)
            console.log("由我开局");
        data_1.xoxoGameData.colorLeft = util_1.xoxoGameUtil.randomNum(0, 4);
        var colorarr = [0, 1, 2, 3, 4];
        colorarr.splice(data_1.xoxoGameData.colorLeft, 1);
        data_1.xoxoGameData.colorRight = colorarr[util_1.xoxoGameUtil.randomNum(0, 3)];
        // 确定我是o还是x 0: o
        data_1.xoxoGameData.myType = util_1.xoxoGameUtil.randomNum(0, 1);
        data_1.xoxoGameData.positions = [];
        data_1.xoxoGameData.chessArrNum = [];
        // i: 行 j: 列
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            data_1.xoxoGameData.positions.push([]);
            data_1.xoxoGameData.chessArrNum.push([]);
            for (var j = 0; j < data_1.xoxoGameData.gridLength; j++) {
                var x = ~~(data_1.xoxoGameData.boxWidth * (j + 0.55));
                var y = ~~(data_1.xoxoGameData.boxWidth * (i + 0.55));
                data_1.xoxoGameData.positions[i][j] = { x: x, y: y };
                data_1.xoxoGameData.chessArrNum[i][j] = 0;
            }
        }
    };
    __decorate([
        property({ tooltip: "棋盘", type: cc.Node })
    ], xoxoClass.prototype, "chessContentNode", void 0);
    __decorate([
        property({ tooltip: "toast", type: cc.Node })
    ], xoxoClass.prototype, "toast_Node", void 0);
    __decorate([
        property({ tooltip: "棋子预制体", type: cc.Prefab })
    ], xoxoClass.prototype, "chess_Prefab", void 0);
    __decorate([
        property({ tooltip: "五子连线预制体", type: cc.Prefab })
    ], xoxoClass.prototype, "line_Prefab", void 0);
    __decorate([
        property({ tooltip: "边框", type: cc.Prefab })
    ], xoxoClass.prototype, "border_Prefab", void 0);
    __decorate([
        property({ tooltip: "倒计时紫色", type: cc.Label })
    ], xoxoClass.prototype, "djszi_Label", void 0);
    __decorate([
        property({ tooltip: "倒计时红色", type: cc.Label })
    ], xoxoClass.prototype, "djshong_Label", void 0);
    __decorate([
        property({ tooltip: "呼吸蒙层", type: cc.Node })
    ], xoxoClass.prototype, "breatheMask_Node", void 0);
    __decorate([
        property({ tooltip: "由我开始", type: cc.Node })
    ], xoxoClass.prototype, "startMy_Node", void 0);
    __decorate([
        property({ tooltip: "由对方开始", type: cc.Node })
    ], xoxoClass.prototype, "startOther_Node", void 0);
    __decorate([
        property({ tooltip: "结束弹框", type: cc.Node })
    ], xoxoClass.prototype, "result_Node", void 0);
    __decorate([
        property({ tooltip: "再来一局弹框", type: cc.Node })
    ], xoxoClass.prototype, "over_Node", void 0);
    xoxoClass = __decorate([
        ccclass
    ], xoxoClass);
    return xoxoClass;
}(cc.Component));
exports.default = xoxoClass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFx4b3hvLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFZCxpQ0FBaUM7QUFDakMsK0JBQXNDO0FBQ3RDLCtCQUFzQztBQUN0Qyw4QkFBeUI7QUFDekIsNkJBQW1DO0FBRTdCLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQXVDLDZCQUFZO0lBQW5EO1FBQUEscUVBMlZDO1FBelZDLHNCQUFnQixHQUFZLElBQUksQ0FBQztRQUVqQyxnQkFBVSxHQUFZLElBQUksQ0FBQztRQUUzQixrQkFBWSxHQUFjLElBQUksQ0FBQztRQUUvQixpQkFBVyxHQUFjLElBQUksQ0FBQztRQUU5QixtQkFBYSxHQUFjLElBQUksQ0FBQztRQUVoQyxpQkFBVyxHQUFhLElBQUksQ0FBQztRQUU3QixtQkFBYSxHQUFhLElBQUksQ0FBQztRQUUvQixzQkFBZ0IsR0FBWSxJQUFJLENBQUM7UUFFakMsa0JBQVksR0FBWSxJQUFJLENBQUM7UUFFN0IscUJBQWUsR0FBWSxJQUFJLENBQUM7UUFFaEMsaUJBQVcsR0FBWSxJQUFJLENBQUM7UUFFNUIsZUFBUyxHQUFZLElBQUksQ0FBQztRQVExQixpQkFBVyxHQUFZLElBQUksQ0FBQzs7SUEyVDlCLENBQUM7SUF6VEMsZUFBZTtJQUVmLHlCQUFLLEdBQUw7UUFBQSxpQkFtQkM7UUFsQkMsVUFBVTtRQUNWLElBQU0sWUFBWSxHQUFHLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFLLENBQUM7UUFDakQsSUFBSSxDQUFDLGdCQUFnQixDQUFDLE1BQU0sR0FBRyxZQUFZLENBQUM7UUFDNUMsbUJBQVksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDLENBQUMsWUFBWSxHQUFHLG1CQUFZLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLFVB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SSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsTUFBTSxFQUFFLENBQUM7b0RBQ2I7SUFFaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7a0RBQ2xCO0lBRTdCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO29EQUNoQjtJQUUvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQzt1REFDWjtJQUVqQztRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQzttREFDaEI7SUFFN0I7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7c0RBQ2Q7SUFFaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7a0RBQ2pCO0lBRTVCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO2dEQUNyQjtJQXhCUCxTQUFTO1FBRDdCLE9BQU87T0FDYSxTQUFTLENBMlY3QjtJQUFELGdCQUFDO0NBM1ZELEFBMlZDLENBM1ZzQyxFQUFFLENBQUMsU0FBUyxHQTJWbEQ7a0JBM1ZvQixTQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqIEBmb3JtYXQgKi9cblxuaW1wb3J0IGNvbG9yQ2xhc3MgZnJvbSBcIi4vY29sb3JcIjtcbmltcG9ydCB7IHhveG9HYW1lRGF0YSB9IGZyb20gXCIuL2RhdGFcIjtcbmltcG9ydCB7IHhveG9HYW1lVXRpbCB9IGZyb20gXCIuL3V0aWxcIjtcbmltcG9ydCBBSSBmcm9tIFwiLi9BSS9haVwiO1xuaW1wb3J0IHsgcmVzTWFuYWdlciB9IGZyb20gXCIuL3Jlc1wiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgeG94b0NsYXNzIGV4dGVuZHMgY2MuQ29tcG9uZW50IHsgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuaji+ebmFwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGNoZXNzQ29udGVudE5vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcInRvYXN0XCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgdG9hc3RfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5qOL5a2Q6aKE5Yi25L2TXCIsIHR5cGU6IGNjLlByZWZhYiB9KVxuICBjaGVzc19QcmVmYWI6IGNjLlByZWZhYiA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5LqU5a2Q6L+e57q/6aKE5Yi25L2TXCIsIHR5cGU6IGNjLlByZWZhYiB9KVxuICBsaW5lX1ByZWZhYjogY2MuUHJlZmFiID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLovrnmoYZcIiwgdHlwZTogY2MuUHJlZmFiIH0pXG4gIGJvcmRlcl9QcmVmYWI6IGNjLlByZWZhYiA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5YCS6K6h5pe257Sr6ImyXCIsIHR5cGU6IGNjLkxhYmVsIH0pXG4gIGRqc3ppX0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5YCS6K6h5pe257qi6ImyXCIsIHR5cGU6IGNjLkxhYmVsIH0pXG4gIGRqc2hvbmdfTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLlkbzlkLjokpnlsYJcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBicmVhdGhlTWFza19Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLnlLHmiJHlvIDlp4tcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBzdGFydE15X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIueUseWvueaWueW8gOWni1wiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIHN0YXJ0T3RoZXJfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi57uT5p2f5by55qGGXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgcmVzdWx0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuWGjeadpeS4gOWxgOW8ueahhlwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIG92ZXJfTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgY2FuQ2xpY2s6IGJvb2xlYW47XG4gIGRqc051bTogbnVtYmVyO1xuICBjb2xvckNsYXNzOiBjb2xvckNsYXNzOyAvL2NvbG9yIGNsYXNzXG4gIGR6bGlnaHRfTm9kZTogY2MuTm9kZTtcbiAgbGVmdEhkX05vZGU6IGNjLk5vZGU7XG4gIHJpZ2h0SGRfTm9kZTogY2MuTm9kZTtcbiAgYm9yZGVyX05vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gIC8vIG9uTG9hZCAoKSB7fVxuXG4gIHN0YXJ0KCkge1xuICAgIC8vIOWIneWni+WMluaji+agvOWuveW6plxuICAgIGNvbnN0IGNvbnRlbnRXaWR0aCA9IHRoaXMuY2hlc3NDb250ZW50Tm9kZS53aWR0aDtcbiAgICB0aGlzLmNoZXNzQ29udGVudE5vZGUuaGVpZ2h0ID0gY29udGVudFdpZHRoO1xuICAgIHhveG9HYW1lRGF0YS5ib3hXaWR0aCA9IH5+KGNvbnRlbnRXaWR0aCAvIHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoKTtcbiAgICB0aGlzLmNvbG9yQ2xhc3MgPSB0aGlzLmdldENvbXBvbmVudChjb2xvckNsYXNzKTtcbiAgICB0aGlzLmR6bGlnaHRfTm9kZSA9IHRoaXMuY29sb3JDbGFzcy5kemxpZ2h0X05vZGU7XG4gICAgdGhpcy5sZWZ0SGRfTm9kZSA9IHRoaXMuY29sb3JDbGFzcy5oZWFkbGVmdF9Ob2RlO1xuICAgIHRoaXMucmlnaHRIZF9Ob2RlID0gdGhpcy5jb2xvckNsYXNzLmhlYWRyaWdodF9Ob2RlO1xuICAgIC8vIOWIneWni+WMllxuICAgIHRoaXMuaW5pdCgpO1xuICAgIC8vIOaji+ebmOeCueWHu+S6i+S7tlxuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5vbihcbiAgICAgIFwidG91Y2hlbmRcIixcbiAgICAgIChlOiBjYy5FdmVudC5FdmVudFRvdWNoKSA9PiB7XG4gICAgICAgIHRoaXMuYWRkQ2hlc3NFdmVudChlKTtcbiAgICAgIH0sXG4gICAgICB0aGlzXG4gICAgKTtcbiAgfVxuXG4gIC8vIOWAkuiuoeaXtlxuICBkanNFdmVudCgpIHtcbiAgICB0aGlzLnNjaGVkdWxlKHRoaXMuZGpzQ2FsbEJhY2ssIDEpO1xuICB9XG4gIGRqc0NhbGxCYWNrKCkge1xuICAgIHRoaXMuZGpzTnVtLS07XG4gICAgaWYgKHRoaXMuZGpzTnVtIDw9IDApIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICAvLyDlr7nmlrnotaJcbiAgICAgICAgdGhpcy5yZXN1bHQoMik7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5YCS6K6h5pe257uT5p2f77yM5a+55pa56LWi5LqGXCIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8g6Ieq5bex6LWiXG4gICAgICAgIHRoaXMucmVzdWx0KDEpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIuWAkuiuoeaXtue7k+adn++8jOaIkei1ouS6hlwiKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuZGpzTnVtID4gMCkge1xuICAgICAgdGhpcy5kanN6aV9MYWJlbC5zdHJpbmcgPSB0aGlzLmRqc051bS50b1N0cmluZygpO1xuICAgICAgdGhpcy5kanNob25nX0xhYmVsLnN0cmluZyA9IHRoaXMuZGpzTnVtLnRvU3RyaW5nKCk7XG4gICAgICBpZiAodGhpcy5kanNOdW0gPD0gNSAmJiB4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICB0aGlzLmRqc3ppX0xhYmVsLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZGpzaG9uZ19MYWJlbC5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL2Rqc1wiKTtcbiAgICAgICAgdGhpcy5icmVhdGhlTWFza19Ob2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgICAgY2MudHdlZW4odGhpcy5icmVhdGhlTWFza19Ob2RlKVxuICAgICAgICAgIC50bygxLCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJzaW5lT3V0XCIgfSlcbiAgICAgICAgICAucmV2ZXJzZVRpbWUoKVxuICAgICAgICAgIC5yZXBlYXRGb3JldmVyKClcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZGpzemlfTGFiZWwubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLmRqc2hvbmdfTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kanN6aV9MYWJlbC5zdHJpbmcgPSBcIjBcIjtcbiAgICAgIHRoaXMuZGpzaG9uZ19MYWJlbC5zdHJpbmcgPSBcIjBcIjtcbiAgICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICAvLyDnu5jnlLvmo4vlrZBcbiAgZHJhd0NoZXNzKGRhdGEpIHtcbiAgICB0aGlzLmRqc051bSA9IHhveG9HYW1lRGF0YS5kanNOdW07XG4gICAgY29uc3QgeyByb3csIGNvbCB9ID0gZGF0YTtcbiAgICAvLyDmt7vliqDmo4vlrZBcbiAgICBsZXQgY2hlc3M6IGNjLk5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmNoZXNzX1ByZWZhYik7XG4gICAgY2hlc3MueCA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLng7XG4gICAgY2hlc3MueSA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLnk7XG4gICAgaWYgKHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoID09PSAxMykge1xuICAgICAgY2hlc3Muc2NhbGUgPSAwLjg1O1xuICAgIH1cbiAgICB0aGlzLmNoZXNzQ29udGVudE5vZGUuYWRkQ2hpbGQoY2hlc3MpO1xuICAgIHRoaXMuY29sb3JDbGFzcy5jaGVzc0FuaShjaGVzcyk7XG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICB4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtjb2xdID0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtW3Jvd11bY29sXSA9IDI7XG4gICAgfVxuICAgIGxldCBpc1dpbiA9IHRoaXMuaXNXaW4ocm93LCBjb2wpO1xuICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gIXhveG9HYW1lRGF0YS5iTXlUdXJuO1xuICAgIGlmIChpc1dpbikgcmV0dXJuO1xuICAgIC8vIOW7tuaXtlxuICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgIHRoaXMuZHpBbmkoKTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5jb2xvckNsYXNzLmR6QW5pKCk7XG4gICAgICB9LCAwLjEpO1xuICAgICAgdGhpcy5zaG93Qm9yZGVyKHJvdywgY29sKTtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSB0cnVlO1xuICAgIH0sIDAuNik7XG4gICAgLy8g5py65Zmo5Lq65LiL5qOLXG4gICAgaWYgKCF4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgdGhpcy5jYW5DbGljayA9IGZhbHNlO1xuICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgICAgICBsZXQgbG9jYXRpb24gPSBBSS50dXJuKHJvdywgY29sKTtcbiAgICAgICAgbGV0IHIgPSBsb2NhdGlvblswXTtcbiAgICAgICAgbGV0IGMgPSBsb2NhdGlvblsxXTtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZHJhd0NoZXNzKHsgcm93OiByLCBjb2w6IGMgfSk7XG4gICAgICAgIH0sIDAuMyk7XG4gICAgICB9LCAxLjIpO1xuICAgIH1cbiAgfVxuXG4gIC8vIOeCueWHu+a3u+WKoOaji+WtkFxuICBhZGRDaGVzc0V2ZW50KGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICBjb25zdCBwb2ludCA9IHRoaXMuY2hlc3NDb250ZW50Tm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihlLmdldExvY2F0aW9uKCkpO1xuICAgIGNvbnN0IHJvdyA9IH5+KHBvaW50LnkgLyB4b3hvR2FtZURhdGEuYm94V2lkdGgpO1xuICAgIGNvbnN0IGNvbCA9IH5+KHBvaW50LnggLyB4b3hvR2FtZURhdGEuYm94V2lkdGgpO1xuICAgIC8vIOWIpOaWreaYr+WQpuepuuagvOWtkFxuICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtjb2xdID09PSAwICYmIHRoaXMuZGpzTnVtID4gMCkge1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuICYmIHRoaXMuY2FuQ2xpY2spIHtcbiAgICAgICAgdGhpcy5jYW5DbGljayA9IGZhbHNlO1xuICAgICAgICB0aGlzLmJyZWF0aGVNYXNrX05vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZHJhd0NoZXNzKHsgcm93LCBjb2wgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRvYXN0X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50b2FzdF9Ob2RlLmdldENoaWxkQnlOYW1lKFwibXNnXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID1cbiAgICAgICAgICBcIuivt+etieW+heaCqOeahOWvueaJi+iQveWtkFwiO1xuICAgICAgICB0aGlzLnRvYXN0X05vZGUub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgY2MudHdlZW4odGhpcy50b2FzdF9Ob2RlKVxuICAgICAgICAgIC50bygwLjgsIHsgb3BhY2l0eTogMCB9LCB7IGVhc2luZzogXCJxdWFydEluXCIgfSlcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBzaG93Qm9yZGVyKHJvdywgY29sKSB7XG4gICAgLy8g5pi+56S65pyA5paw5LiL55qE5a2Q55qE5qGGXG4gICAgaWYgKHRoaXMuYm9yZGVyX05vZGUpIHtcbiAgICAgIHRoaXMuYm9yZGVyX05vZGUuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmJvcmRlcl9Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5ib3JkZXJfUHJlZmFiKTtcbiAgICB0aGlzLmJvcmRlcl9Ob2RlLndpZHRoID0geG94b0dhbWVEYXRhLmJveFdpZHRoO1xuICAgIHRoaXMuYm9yZGVyX05vZGUuaGVpZ2h0ID0geG94b0dhbWVEYXRhLmJveFdpZHRoO1xuICAgIHRoaXMuYm9yZGVyX05vZGUueCA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLng7XG4gICAgdGhpcy5ib3JkZXJfTm9kZS55ID0geG94b0dhbWVEYXRhLnBvc2l0aW9uc1tyb3ddW2NvbF0ueTtcbiAgICB0aGlzLmJvcmRlcl9Ob2RlLm9wYWNpdHkgPSAwO1xuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5hZGRDaGlsZCh0aGlzLmJvcmRlcl9Ob2RlKTtcbiAgICB0aGlzLmNvbG9yQ2xhc3MuYm9yZGVyQ29sb3IodGhpcy5ib3JkZXJfTm9kZSk7XG4gICAgY2MudHdlZW4odGhpcy5ib3JkZXJfTm9kZSlcbiAgICAgIC50bygxLCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJlbGFzdGljT3V0XCIgfSlcbiAgICAgIC5zdGFydCgpO1xuICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL2NoYW5nZXR1cm5cIik7XG4gIH1cblxuICBkekFuaSgpIHtcbiAgICBpZiAoIXhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICBjYy50d2Vlbih0aGlzLmR6bGlnaHRfTm9kZSlcbiAgICAgICAgLnRvKDAuNSwgeyB4OiB0aGlzLnJpZ2h0SGRfTm9kZS54IH0sIHsgZWFzaW5nOiBcImN1YmljT3V0XCIgfSlcbiAgICAgICAgLnN0YXJ0KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNjLnR3ZWVuKHRoaXMuZHpsaWdodF9Ob2RlKVxuICAgICAgICAudG8oMC41LCB7IHg6IHRoaXMubGVmdEhkX05vZGUueCB9LCB7IGVhc2luZzogXCJjdWJpY091dFwiIH0pXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH1cbiAgfVxuXG4gIGlzV2luKHJvdywgY29sKSB7XG4gICAgLy8g5Yik5pat6IOc5YipXG4gICAgaWYgKHhveG9HYW1lVXRpbC5pc1dpbihyb3csIGNvbCkpIHtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL3d1emlcIik7XG4gICAgICBsZXQgbGluZTogY2MuTm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMubGluZV9QcmVmYWIpO1xuICAgICAgbGluZS54ID1cbiAgICAgICAgeG94b0dhbWVEYXRhLnBvc2l0aW9uc1t4b3hvR2FtZURhdGEud2luUG9pbnRbMF1dW1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludFsxXVxuICAgICAgICBdLng7XG4gICAgICBsaW5lLnkgPVxuICAgICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zW3hveG9HYW1lRGF0YS53aW5Qb2ludFswXV1bXG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50WzFdXG4gICAgICAgIF0ueTtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuZ3JpZExlbmd0aCA9PT0gMTMpIHtcbiAgICAgICAgbGluZS5zY2FsZSA9IDAuODU7XG4gICAgICB9XG4gICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5hZGRDaGlsZChsaW5lKTtcbiAgICAgICAgdGhpcy5jb2xvckNsYXNzLmxpbmVBbmkobGluZSk7XG4gICAgICB9LCAxKTtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICAvLyDmiJHotaJcbiAgICAgICAgdGhpcy5yZXN1bHQoMSk7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5oiR6LWi5LqGXCIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8g5a+55pa56LWiXG4gICAgICAgIGNvbnNvbGUubG9nKFwi5oiR6L6T5LqGXCIpO1xuICAgICAgICB0aGlzLnJlc3VsdCgyKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyDmsqHmo4vlrZDkuIvvvIzlkozmo4tcbiAgICAgIGNvbnN0IGxvY2F0aW9ucyA9IHhveG9HYW1lVXRpbC5nZXRFbXB0eUxvY2F0aW9ucygwKTtcbiAgICAgIGlmIChsb2NhdGlvbnMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5ZKM5qOLXCIpO1xuICAgICAgICB0aGlzLnJlc3VsdCgzKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmVzdWx0KG51bTogbnVtYmVyKSB7XG4gICAgdGhpcy51bnNjaGVkdWxlKHRoaXMuZGpzQ2FsbEJhY2spO1xuICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgIHRoaXMucmVzdWx0X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIGNvbnN0IHNrID0gdGhpcy5yZXN1bHRfTm9kZVxuICAgICAgICAuZ2V0Q2hpbGRCeU5hbWUoXCJyZXN1bHRcIilcbiAgICAgICAgLmdldENvbXBvbmVudChzcC5Ta2VsZXRvbik7XG4gICAgICBjb25zdCB0aXRsZSA9IHRoaXMub3Zlcl9Ob2RlLmdldENoaWxkQnlOYW1lKFwidGl0bGVcIik7XG4gICAgICBpZiAobnVtID09PSAxKSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjFcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9zbGApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL3YnKTtcbiAgICAgIH0gZWxzZSBpZiAobnVtID09PSAyKSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjJcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9zYmApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL2YnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjNcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9wamApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL3AnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5yZXN1bHRfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5vdmVyX05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIH0sIDIpO1xuICAgIH0sIDIuNSk7XG4gIH1cblxuICBhZ2FpbigpIHtcbiAgICB0aGlzLmluaXQoKTtcbiAgfVxuXG4gIGluaXQoKSB7XG4gICAgdGhpcy5pbml0RGF0YSgpO1xuICAgIHRoaXMuaW5pdFN0YXRlKCk7XG4gICAgdGhpcy5kanNFdmVudCgpO1xuICAgIHRoaXMubm9kZS5nZXRDb21wb25lbnQoY29sb3JDbGFzcykuaW5pdENvbG9yKCk7XG4gIH1cblxuICAvLyDliJ3lp4vljJbnu4Tku7bnirbmgIFcbiAgaW5pdFN0YXRlKCkge1xuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5yZW1vdmVBbGxDaGlsZHJlbigpO1xuICAgIHRoaXMub3Zlcl9Ob2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmNhbkNsaWNrID0gdHJ1ZTtcbiAgICB0aGlzLnRvYXN0X05vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50b2FzdF9Ob2RlLm9wYWNpdHkgPSAyNTU7XG4gICAgdGhpcy5kanN6aV9MYWJlbC5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5kanNob25nX0xhYmVsLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgLy8g5bqV5bqnXG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICB0aGlzLmR6bGlnaHRfTm9kZS54ID0gdGhpcy5sZWZ0SGRfTm9kZS54O1xuICAgICAgdGhpcy5zdGFydE15X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhcnRNeV9Ob2RlLm9wYWNpdHkgPSAwO1xuICAgICAgY2MudHdlZW4odGhpcy5zdGFydE15X05vZGUpXG4gICAgICAgIC50bygxLjUsIHsgb3BhY2l0eTogMjU1IH0sIHsgZWFzaW5nOiBcInF1YXJ0SW5PdXRcIiB9KVxuICAgICAgICAudG8oMC41LCB7IG9wYWNpdHk6IDAgfSwgeyBlYXNpbmc6IFwicXVhcnRJblwiIH0pXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmR6bGlnaHRfTm9kZS54ID0gdGhpcy5yaWdodEhkX05vZGUueDtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhcnRPdGhlcl9Ob2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnN0YXJ0T3RoZXJfTm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgIGNjLnR3ZWVuKHRoaXMuc3RhcnRPdGhlcl9Ob2RlKVxuICAgICAgICAudG8oMS41LCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJxdWFydEluT3V0XCIgfSlcbiAgICAgICAgLnRvKDAuNSwgeyBvcGFjaXR5OiAwIH0sIHsgZWFzaW5nOiBcInF1YXJ0SW5cIiB9KVxuICAgICAgICAuc3RhcnQoKTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5kcmF3Q2hlc3MoeyByb3c6IDYsIGNvbDogNiB9KTtcbiAgICAgICAgQUkuc2V0KDYsIDYsIDIpO1xuICAgICAgfSwgMik7XG4gICAgfVxuICB9XG5cbiAgLy8g5Yid5aeL5YyW5pWw5o2uXG4gIGluaXREYXRhKCkge1xuICAgIEFJLnN0YXJ0KCk7XG4gICAgdGhpcy5kanNOdW0gPSB4b3hvR2FtZURhdGEuZGpzTnVtO1xuICAgIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIm15Rmlyc3RcIikgPT0gXCIxXCIpIHtcbiAgICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gdHJ1ZTtcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwibXlGaXJzdFwiLCBcIjJcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gZmFsc2U7XG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIm15Rmlyc3RcIiwgXCIxXCIpO1xuICAgIH1cbiAgICAvLyB4b3hvR2FtZURhdGEuYk15VHVybiA9ICEheG94b0dhbWVVdGlsLnJhbmRvbU51bSgwLCAxKTtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIGNvbnNvbGUubG9nKFwi55Sx5oiR5byA5bGAXCIpO1xuICAgIHhveG9HYW1lRGF0YS5jb2xvckxlZnQgPSB4b3hvR2FtZVV0aWwucmFuZG9tTnVtKDAsIDQpO1xuICAgIGxldCBjb2xvcmFycjogbnVtYmVyW10gPSBbMCwgMSwgMiwgMywgNF07XG4gICAgY29sb3JhcnIuc3BsaWNlKHhveG9HYW1lRGF0YS5jb2xvckxlZnQsIDEpO1xuICAgIHhveG9HYW1lRGF0YS5jb2xvclJpZ2h0ID0gY29sb3JhcnJbeG94b0dhbWVVdGlsLnJhbmRvbU51bSgwLCAzKV07XG4gICAgLy8g56Gu5a6a5oiR5pivb+i/mOaYr3ggMDogb1xuICAgIHhveG9HYW1lRGF0YS5teVR5cGUgPSB4b3hvR2FtZVV0aWwucmFuZG9tTnVtKDAsIDEpO1xuICAgIHhveG9HYW1lRGF0YS5wb3NpdGlvbnMgPSBbXTtcbiAgICB4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW0gPSBbXTtcbiAgICAvLyBpOiDooYwgajog5YiXXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaSsrKSB7XG4gICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zLnB1c2goW10pO1xuICAgICAgeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtLnB1c2goW10pO1xuICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaisrKSB7XG4gICAgICAgIGNvbnN0IHggPSB+fih4b3hvR2FtZURhdGEuYm94V2lkdGggKiAoaiArIDAuNTUpKTtcbiAgICAgICAgY29uc3QgeSA9IH5+KHhveG9HYW1lRGF0YS5ib3hXaWR0aCAqIChpICsgMC41NSkpO1xuICAgICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zW2ldW2pdID0geyB4LCB5IH07XG4gICAgICAgIHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtqXSA9IDA7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iXX0=