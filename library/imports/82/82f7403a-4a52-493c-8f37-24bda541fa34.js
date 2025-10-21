"use strict";
cc._RF.push(module, '82f74A6SlJJPI83JL2lQfo0', 'color');
// Script/color.ts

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
var data_1 = require("./data");
var res_1 = require("./res");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var colorClass = /** @class */ (function (_super) {
    __extends(colorClass, _super);
    function colorClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.headleft_Node = null;
        _this.sdleft_Node = null;
        _this.headright_Node = null;
        _this.sdright_Node = null;
        _this.dzlight_Node = null;
        _this.line_Node = null;
        _this.colorArr = ["blue", "green", "orange", "red", "yellow"];
        return _this;
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    colorClass.prototype.start = function () { };
    // update (dt) {}
    //   初始化头像等颜色
    colorClass.prototype.initColor = function () {
        this.colorLeft = this.colorArr[data_1.xoxoGameData.colorLeft];
        this.colorRight = this.colorArr[data_1.xoxoGameData.colorRight];
        if (data_1.xoxoGameData.myType === 0) {
            //我是o
            res_1.resManager.setImg(this.headleft_Node, "/images/ho-" + this.colorLeft);
            res_1.resManager.setImg(this.sdleft_Node, "/images/sd-" + this.colorLeft);
            res_1.resManager.setImg(this.line_Node, "/images/o-" + this.colorLeft);
            res_1.resManager.setImg(this.headright_Node, "/images/hx-" + this.colorRight);
            res_1.resManager.setImg(this.sdright_Node, "/images/sd-" + this.colorRight);
        }
        else {
            //我是x
            res_1.resManager.setImg(this.headleft_Node, "/images/hx-" + this.colorLeft);
            res_1.resManager.setImg(this.sdleft_Node, "/images/sd-" + this.colorLeft);
            res_1.resManager.setImg(this.line_Node, "/images/x-" + this.colorLeft);
            res_1.resManager.setImg(this.headright_Node, "/images/ho-" + this.colorRight);
            res_1.resManager.setImg(this.sdright_Node, "/images/sd-" + this.colorRight);
        }
        // 底座
        if (data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorLeft);
        }
        else {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorRight);
        }
    };
    colorClass.prototype.chessAni = function (chess) {
        var spine = chess.getChildByName("spine").getComponent(sp.Skeleton);
        if (data_1.xoxoGameData.bMyTurn) {
            // 选择对应颜色粒子
            // 选择spine动画
            var aniIndex_1 = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorLeft];
            if (data_1.xoxoGameData.myType === 0) {
                // 粒子轨迹
                chess.getComponent(cc.Animation).play("o_particle");
                // o颜色
                spine.setAnimation(0, "o" + aniIndex_1, false);
            }
            else {
                chess.getComponent(cc.Animation).play("x_particle");
                spine.setAnimation(0, "x" + aniIndex_1, false);
            }
            // 粒子颜色
            chess.getChildByName("o" + aniIndex_1 + "_particle").active = true;
            this.scheduleOnce(function () {
                chess.getChildByName("o" + aniIndex_1 + "_particle").active = false;
            }, 0.6);
        }
        else {
            // 选择对应颜色粒子
            // 选择spine动画
            var aniIndex_2 = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorRight];
            if (data_1.xoxoGameData.myType === 0) {
                chess.getComponent(cc.Animation).play("x_particle");
                spine.setAnimation(0, "x" + aniIndex_2, false);
            }
            else {
                chess.getComponent(cc.Animation).play("o_particle");
                spine.setAnimation(0, "o" + aniIndex_2, false);
            }
            chess.getChildByName("o" + aniIndex_2 + "_particle").active = true;
            this.scheduleOnce(function () {
                chess.getChildByName("o" + aniIndex_2 + "_particle").active = false;
            }, 0.6);
        }
    };
    colorClass.prototype.dzAni = function () {
        if (!data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorRight);
        }
        else {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorLeft);
        }
    };
    colorClass.prototype.lineAni = function (line) {
        var aniIndex;
        if (!data_1.xoxoGameData.bMyTurn) {
            // 选择对应颜色粒子
            // 选择spine动画
            aniIndex = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorLeft];
        }
        else {
            aniIndex = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorRight];
        }
        var spine = line.getChildByName("spine").getComponent(sp.Skeleton);
        var ab = "";
        switch (data_1.xoxoGameData.winType) {
            case 0:
                ab = "a";
                break;
            case 1:
                ab = "a";
                line.angle = -90;
                break;
            case 2:
                ab = "b";
                line.angle = -45;
                break;
            default:
                ab = "b";
                line.angle = 45;
                break;
        }
        spine.setAnimation(0, "line" + aniIndex + "_" + ab, false);
        var particle = line
            .getChildByName("particle")
            .getComponent(cc.ParticleSystem);
        particle.node.x = 0;
        particle.node.y = 0;
        var w;
        if (data_1.xoxoGameData.winType == 2 || data_1.xoxoGameData.winType == 3) {
            w = data_1.xoxoGameData.boxWidth * 6;
        }
        else {
            w = data_1.xoxoGameData.boxWidth * 4;
        }
        cc.tween(particle.node).to(1, { x: w }, { easing: "smooth" }).start();
        var particle1 = line
            .getChildByName("particle1")
            .getComponent(cc.ParticleSystem);
        particle1.node.x = 0;
        particle1.node.y = 0;
        cc.tween(particle1.node).to(0.8, { x: w }, { easing: "smooth" }).start();
        this.scheduleOnce(function () {
            particle1.node.active = false;
        }, 0.8);
    };
    colorClass.prototype.borderColor = function (node) {
        if (data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(node, "/images/k-" + this.colorRight);
        }
        else {
            res_1.resManager.setImg(node, "/images/k-" + this.colorLeft);
        }
    };
    __decorate([
        property({ tooltip: "我的棋子", type: cc.Node })
    ], colorClass.prototype, "headleft_Node", void 0);
    __decorate([
        property({ tooltip: "我的闪电", type: cc.Node })
    ], colorClass.prototype, "sdleft_Node", void 0);
    __decorate([
        property({ tooltip: "对方的棋子", type: cc.Node })
    ], colorClass.prototype, "headright_Node", void 0);
    __decorate([
        property({ tooltip: "对方的闪电", type: cc.Node })
    ], colorClass.prototype, "sdright_Node", void 0);
    __decorate([
        property({ tooltip: "底座光", type: cc.Node })
    ], colorClass.prototype, "dzlight_Node", void 0);
    __decorate([
        property({ tooltip: "我的五子", type: cc.Node })
    ], colorClass.prototype, "line_Node", void 0);
    colorClass = __decorate([
        ccclass
    ], colorClass);
    return colorClass;
}(cc.Component));
exports.default = colorClass;

cc._RF.pop();