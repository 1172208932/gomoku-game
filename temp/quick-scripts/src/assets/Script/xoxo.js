"use strict";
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