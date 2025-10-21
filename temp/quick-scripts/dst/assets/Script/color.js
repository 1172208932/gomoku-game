
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/color.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxjb2xvci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRWQsK0JBQXNDO0FBQ3RDLDZCQUFtQztBQUU3QixJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQTJKQztRQXpKQyxtQkFBYSxHQUFZLElBQUksQ0FBQztRQUU5QixpQkFBVyxHQUFZLElBQUksQ0FBQztRQUU1QixvQkFBYyxHQUFZLElBQUksQ0FBQztRQUUvQixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUU3QixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUU3QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRTFCLGNBQVEsR0FBYSxDQUFDLE1BQU0sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEtBQUssRUFBRSxRQUFRLENBQUMsQ0FBQzs7SUE2SXBFLENBQUM7SUExSUMsd0JBQXdCO0lBRXhCLGVBQWU7SUFFZiwwQkFBSyxHQUFMLGNBQVMsQ0FBQztJQUVWLGlCQUFpQjtJQUVqQixhQUFhO0lBQ2IsOEJBQVMsR0FBVDtRQUNFLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBWSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQ3ZELElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBWSxDQUFDLFVBQVUsQ0FBQyxDQUFDO1FBQ3pELElBQUksbUJBQVksQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFO1lBQzdCLEtBQUs7WUFDTCxnQkFBVSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsYUFBYSxFQUFFLGdCQUFjLElBQUksQ0FBQyxTQUFXLENBQUMsQ0FBQztZQUN0RSxnQkFBVSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMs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ZUFBYSxJQUFJLENBQUMsVUFBWSxDQUFDLENBQUM7U0FDekQ7YUFBTTtZQUNMLGdCQUFVLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxlQUFhLElBQUksQ0FBQyxTQUFXLENBQUMsQ0FBQztTQUN4RDtJQUNILENBQUM7SUF4SkQ7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7cURBQ2Y7SUFFOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7bURBQ2pCO0lBRTVCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO3NEQUNmO0lBRS9CO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO29EQUNqQjtJQUU3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztvREFDZjtJQUU3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztpREFDbkI7SUFaUCxVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBMko5QjtJQUFELGlCQUFDO0NBM0pELEFBMkpDLENBM0p1QyxFQUFFLENBQUMsU0FBUyxHQTJKbkQ7a0JBM0pvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqIEBmb3JtYXQgKi9cblxuaW1wb3J0IHsgeG94b0dhbWVEYXRhIH0gZnJvbSBcIi4vZGF0YVwiO1xuaW1wb3J0IHsgcmVzTWFuYWdlciB9IGZyb20gXCIuL3Jlc1wiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgY29sb3JDbGFzcyBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE5qOL5a2QXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgaGVhZGxlZnRfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE6Zeq55S1XCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgc2RsZWZ0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuWvueaWueeahOaji+WtkFwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGhlYWRyaWdodF9Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLlr7nmlrnnmoTpl6rnlLVcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBzZHJpZ2h0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuW6leW6p+WFiVwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGR6bGlnaHRfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE5LqU5a2QXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgbGluZV9Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICBjb2xvckFycjogc3RyaW5nW10gPSBbXCJibHVlXCIsIFwiZ3JlZW5cIiwgXCJvcmFuZ2VcIiwgXCJyZWRcIiwgXCJ5ZWxsb3dcIl07XG4gIGNvbG9yTGVmdDogc3RyaW5nO1xuICBjb2xvclJpZ2h0OiBzdHJpbmc7XG4gIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gIC8vIG9uTG9hZCAoKSB7fVxuXG4gIHN0YXJ0KCkge31cblxuICAvLyB1cGRhdGUgKGR0KSB7fVxuXG4gIC8vICAg5Yid5aeL5YyW5aS05YOP562J6aKc6ImyXG4gIGluaXRDb2xvcigpIHtcbiAgICB0aGlzLmNvbG9yTGVmdCA9IHRoaXMuY29sb3JBcnJbeG94b0dhbWVEYXRhLmNvbG9yTGVmdF07XG4gICAgdGhpcy5jb2xvclJpZ2h0ID0gdGhpcy5jb2xvckFyclt4b3hvR2FtZURhdGEuY29sb3JSaWdodF07XG4gICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgIC8v5oiR5pivb1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5oZWFkbGVmdF9Ob2RlLCBgL2ltYWdlcy9oby0ke3RoaXMuY29sb3JMZWZ0fWApO1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5zZGxlZnRfTm9kZSwgYC9pbWFnZXMvc2QtJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMubGluZV9Ob2RlLCBgL2ltYWdlcy9vLSR7dGhpcy5jb2xvckxlZnR9YCk7XG5cbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuaGVhZHJpZ2h0X05vZGUsIGAvaW1hZ2VzL2h4LSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5zZHJpZ2h0X05vZGUsIGAvaW1hZ2VzL3NkLSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgIH0gZWxzZSB7XG4gICAgICAvL+aIkeaYr3hcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuaGVhZGxlZnRfTm9kZSwgYC9pbWFnZXMvaHgtJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuc2RsZWZ0X05vZGUsIGAvaW1hZ2VzL3NkLSR7dGhpcy5jb2xvckxlZnR9YCk7XG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmxpbmVfTm9kZSwgYC9pbWFnZXMveC0ke3RoaXMuY29sb3JMZWZ0fWApO1xuXG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmhlYWRyaWdodF9Ob2RlLCBgL2ltYWdlcy9oby0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuc2RyaWdodF9Ob2RlLCBgL2ltYWdlcy9zZC0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICB9XG4gICAgLy8g5bqV5bqnXG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmR6bGlnaHRfTm9kZSwgYC9pbWFnZXMvZHotJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5kemxpZ2h0X05vZGUsIGAvaW1hZ2VzL2R6LSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgIH1cbiAgfVxuICBjaGVzc0FuaShjaGVzczogY2MuTm9kZSkge1xuICAgIGxldCBzcGluZSA9IGNoZXNzLmdldENoaWxkQnlOYW1lKFwic3BpbmVcIikuZ2V0Q29tcG9uZW50KHNwLlNrZWxldG9uKTtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIC8vIOmAieaLqeWvueW6lOminOiJsueykuWtkFxuICAgICAgLy8g6YCJ5oupc3BpbmXliqjnlLtcbiAgICAgIGxldCBhbmlJbmRleCA9IHhveG9HYW1lRGF0YS5zcGluZUNvbG9yW3hveG9HYW1lRGF0YS5jb2xvckxlZnRdO1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgICAgLy8g57KS5a2Q6L2o6L+5XG4gICAgICAgIGNoZXNzLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pLnBsYXkoXCJvX3BhcnRpY2xlXCIpO1xuICAgICAgICAvLyBv6aKc6ImyXG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbyR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcInhfcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgeCR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfVxuICAgICAgLy8g57KS5a2Q6aKc6ImyXG4gICAgICBjaGVzcy5nZXRDaGlsZEJ5TmFtZShgbyR7YW5pSW5kZXh9X3BhcnRpY2xlYCkuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgY2hlc3MuZ2V0Q2hpbGRCeU5hbWUoYG8ke2FuaUluZGV4fV9wYXJ0aWNsZWApLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgfSwgMC42KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8g6YCJ5oup5a+55bqU6aKc6Imy57KS5a2QXG4gICAgICAvLyDpgInmi6lzcGluZeWKqOeUu1xuICAgICAgbGV0IGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yUmlnaHRdO1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcInhfcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgeCR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcIm9fcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbyR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfVxuICAgICAgY2hlc3MuZ2V0Q2hpbGRCeU5hbWUoYG8ke2FuaUluZGV4fV9wYXJ0aWNsZWApLmFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgIGNoZXNzLmdldENoaWxkQnlOYW1lKGBvJHthbmlJbmRleH1fcGFydGljbGVgKS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIH0sIDAuNik7XG4gICAgfVxuICB9XG4gIGR6QW5pKCkge1xuICAgIGlmICgheG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuZHpsaWdodF9Ob2RlLCBgL2ltYWdlcy9kei0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5kemxpZ2h0X05vZGUsIGAvaW1hZ2VzL2R6LSR7dGhpcy5jb2xvckxlZnR9YCk7XG4gICAgfVxuICB9XG4gIGxpbmVBbmkobGluZTogY2MuTm9kZSkge1xuICAgIGxldCBhbmlJbmRleDogbnVtYmVyO1xuICAgIGlmICgheG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIC8vIOmAieaLqeWvueW6lOminOiJsueykuWtkFxuICAgICAgLy8g6YCJ5oupc3BpbmXliqjnlLtcbiAgICAgIGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yTGVmdF07XG4gICAgfSBlbHNlIHtcbiAgICAgIGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yUmlnaHRdO1xuICAgIH1cbiAgICBsZXQgc3BpbmUgPSBsaW5lLmdldENoaWxkQnlOYW1lKFwic3BpbmVcIikuZ2V0Q29tcG9uZW50KHNwLlNrZWxldG9uKTtcbiAgICBsZXQgYWIgPSBcIlwiO1xuICAgIHN3aXRjaCAoeG94b0dhbWVEYXRhLndpblR5cGUpIHtcbiAgICAgIGNhc2UgMDpcbiAgICAgICAgYWIgPSBcImFcIjtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIDE6XG4gICAgICAgIGFiID0gXCJhXCI7XG4gICAgICAgIGxpbmUuYW5nbGUgPSAtOTA7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAyOlxuICAgICAgICBhYiA9IFwiYlwiO1xuICAgICAgICBsaW5lLmFuZ2xlID0gLTQ1O1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGFiID0gXCJiXCI7XG4gICAgICAgIGxpbmUuYW5nbGUgPSA0NTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbGluZSR7YW5pSW5kZXh9XyR7YWJ9YCwgZmFsc2UpO1xuICAgIGxldCBwYXJ0aWNsZSA9IGxpbmVcbiAgICAgIC5nZXRDaGlsZEJ5TmFtZShcInBhcnRpY2xlXCIpXG4gICAgICAuZ2V0Q29tcG9uZW50KGNjLlBhcnRpY2xlU3lzdGVtKTtcbiAgICBwYXJ0aWNsZS5ub2RlLnggPSAwO1xuICAgIHBhcnRpY2xlLm5vZGUueSA9IDA7XG4gICAgbGV0IHc7XG4gICAgaWYgKHhveG9HYW1lRGF0YS53aW5UeXBlID09IDIgfHwgeG94b0dhbWVEYXRhLndpblR5cGUgPT0gMykge1xuICAgICAgdyA9IHhveG9HYW1lRGF0YS5ib3hXaWR0aCAqIDY7XG4gICAgfSBlbHNlIHtcbiAgICAgIHcgPSB4b3hvR2FtZURhdGEuYm94V2lkdGggKiA0O1xuICAgIH1cbiAgICBjYy50d2VlbihwYXJ0aWNsZS5ub2RlKS50bygxLCB7IHg6IHcgfSwgeyBlYXNpbmc6IFwic21vb3RoXCIgfSkuc3RhcnQoKTtcbiAgICBsZXQgcGFydGljbGUxID0gbGluZVxuICAgICAgLmdldENoaWxkQnlOYW1lKFwicGFydGljbGUxXCIpXG4gICAgICAuZ2V0Q29tcG9uZW50KGNjLlBhcnRpY2xlU3lzdGVtKTtcbiAgICBwYXJ0aWNsZTEubm9kZS54ID0gMDtcbiAgICBwYXJ0aWNsZTEubm9kZS55ID0gMDtcbiAgICBjYy50d2VlbihwYXJ0aWNsZTEubm9kZSkudG8oMC44LCB7IHg6IHcgfSwgeyBlYXNpbmc6IFwic21vb3RoXCIgfSkuc3RhcnQoKTtcbiAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICBwYXJ0aWNsZTEubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB9LCAwLjgpO1xuICB9XG4gIGJvcmRlckNvbG9yKG5vZGU6IGNjLk5vZGUpIHtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKG5vZGUsIGAvaW1hZ2VzL2stJHt0aGlzLmNvbG9yUmlnaHR9YCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKG5vZGUsIGAvaW1hZ2VzL2stJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICB9XG4gIH1cbn1cbiJdfQ==