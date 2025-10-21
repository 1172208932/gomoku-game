"use strict";
cc._RF.push(module, '5a9063mB5FKe6KBa8Bu2z49', 'index');
// Script/index.ts

"use strict";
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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Home = /** @class */ (function (_super) {
    __extends(Home, _super);
    function Home() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.btnStart = null;
        _this.btnJump = null;
        return _this;
    }
    Home.prototype.onLoad = function () {
        var _this = this;
        // 监听从后台返回（用于判断是否从侧边栏回来）
        if (typeof tt !== "undefined" && tt && tt.onShow) {
            tt.onShow(function (res) {
                // 抖音文档：从侧边栏进入会多两个字段
                // launch_from = 'homepage'  &&  location = 'sidebar_card'
                var fromSidebar = (res === null || res === void 0 ? void 0 : res.launch_from) === "homepage" && (res === null || res === void 0 ? void 0 : res.location) === "sidebar_card";
                if (fromSidebar) {
                    _this.onSidebarReturnReward();
                }
            });
        }
    };
    Home.prototype.onClickGoSidebar = function () {
        var _this = this;
        if (typeof tt === "undefined" || !tt) {
            return;
        }
        // （可选）检查宿主是否支持“侧边栏场景”
        if (tt.checkScene) {
            tt.checkScene({
                scene: "sidebar",
                success: function () {
                    _this.openSidebar();
                },
                fail: function (err) {
                    console.log("checkScene fail:", err);
                },
            });
        }
        else {
            // 旧基础库没有 checkScene，就直接尝试跳转
            this.openSidebar();
        }
    };
    Home.prototype.openSidebar = function () {
        // （可选）如果你要对接“福利活动”，可以先拿活动id再跳（需 ≥ 2.?? 见文档）
        // tt.getSidebarActivity?.({
        //   success: (res) => {
        //     const activityId = res?.data?.[0];
        //     this.doNavigateSidebar(activityId);
        //   },
        //   fail: () => this.doNavigateSidebar(),
        // });
        this.doNavigateSidebar();
    };
    Home.prototype.doNavigateSidebar = function (activityId) {
        var _a;
        (_a = tt.navigateToScene) === null || _a === void 0 ? void 0 : _a.call(tt, {
            scene: "sidebar",
            // 一般不必传 activityId；若接运营活动，则传
            // activityId,
            success: function () {
                console.log("navigateToScene -> sidebar success");
            },
            fail: function (err) {
                console.log("navigateToScene fail:", err);
            },
        });
    };
    Home.prototype.onSidebarReturnReward = function () {
        // TODO: 发放奖励、弹提示等（示例）
        // 例如：加金币/道具
        // GameStore.addCoins(50);
        // 弹窗/UI动效...
    };
    Home.prototype.start = function () {
        this.btnStart.on(cc.Node.EventType.TOUCH_END, this.onClickStart, this);
        if (this.btnJump) {
            this.btnJump.on(cc.Node.EventType.TOUCH_END, this.onClickGoSidebar, this);
        }
    };
    Home.prototype.onClickStart = function () {
        cc.director.loadScene("xoxo");
    };
    __decorate([
        property({ tooltip: "开始按钮", type: cc.Node })
    ], Home.prototype, "btnStart", void 0);
    __decorate([
        property({ tooltip: "侧边栏", type: cc.Node })
    ], Home.prototype, "btnJump", void 0);
    Home = __decorate([
        ccclass
    ], Home);
    return Home;
}(cc.Component));
exports.default = Home;

cc._RF.pop();