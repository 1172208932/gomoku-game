
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/index.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxpbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFrQyx3QkFBWTtJQUE5QztRQUFBLHFFQTJGQztRQXpGQyxjQUFRLEdBQVksSUFBSSxDQUFDO1FBR3pCLGFBQU8sR0FBWSxJQUFJLENBQUM7O0lBc0YxQixDQUFDO0lBcEZDLHFCQUFNLEdBQU47UUFBQSxpQkFhQztRQVpDLHdCQUF3QjtRQUN4QixJQUFJLE9BQU8sRUFBRSxLQUFLLFdBQVcsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRTtZQUNoRCxFQUFFLENBQUMsTUFBTSxDQUFDLFVBQUMsR0FBUTtnQkFDakIsb0JBQW9CO2dCQUNwQiwwREFBMEQ7Z0JBQzFELElBQU0sV0FBVyxHQUNmLENBQUEsR0FBRyxhQUFILEdBQUcsdUJBQUgsR0FBRyxDQUFFLFdBQVcsTUFBSyxVQUFVLElBQUksQ0FBQSxHQUFHLGFBQUgsR0FBRyx1QkFBSCxHQUFHLENBQUUsUUFBUSxNQUFLLGNBQWMsQ0FBQztnQkFDdEUsSUFBSSxXQUFXLEVBQUU7b0JBQ2YsS0FBSSxDQUFDLHFCQUFxQixFQUFFLENBQUM7aUJBQzlCO1lBQ0gsQ0FBQyxDQUFDLENBQUM7U0FDSjtJQUNILENBQUM7SUFFRCwrQkFBZ0IsR0FBaEI7UUFBQSxpQkFvQkM7UUFuQkMsSUFBSSxPQUFPLEVBQUUsS0FBSyxXQUFXLElBQUksQ0FBQyxFQUFFLEVBQUU7WUFDcEMsT0FBTztTQUNSO1FBRUQsc0JBQXNCO1FBQ3RCLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRTtZQUNqQixFQUFFLENBQUMsVUFBVSxDQUFDO2dCQUNaLEtBQUssRUFBRSxTQUFTO2dCQUNoQixPQUFPLEVBQUU7b0JBQ1AsS0FBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO2dCQUNyQixDQUFDO2dCQUNELElBQUksRUFBRSxVQUFDLEdBQUc7b0JBQ1IsT0FBTyxDQUFDLEdBQUcsQ0FBQyxrQkFBa0IsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFDdkMsQ0FBQzthQUNGLENBQUMsQ0FBQztTQUNKO2FBQU07WUFDTCw0QkFBNEI7WUFDNUIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1NBQ3BCO0lBQ0gsQ0FBQztJQUVPLDBCQUFXLEdBQW5CO1FBQ0UsNENBQTRDO1FBQzVDLDRCQUE0QjtRQUM1Qix3QkFBd0I7UUFDeEIseUNBQXlDO1FBQ3pDLDBDQUEwQztRQUMxQyxPQUFPO1FBQ1AsMENBQTBDO1FBQzFDLE1BQU07UUFFTixJQUFJLENBQUMsaUJBQWlCLEVBQUUsQ0FBQztJQUMzQixDQUFDO0lBRU8sZ0NBQWlCLEdBQXpCLFVBQTBCLFVBQW1COztRQUMzQyxNQUFBLEVBQUUsQ0FBQyxlQUFlLCtDQUFsQixFQUFFLEVBQW1CO1lBQ25CLEtBQUssRUFBRSxTQUFTO1lBQ2hCLDZCQUE2QjtZQUM3QixjQUFjO1lBQ2QsT0FBTyxFQUFFO2dCQUNQLE9BQU8sQ0FBQyxHQUFHLENBQUMsb0NBQW9DLENBQUMsQ0FBQztZQUNwRCxDQUFDO1lBQ0QsSUFBSSxFQUFFLFVBQUMsR0FBRztnQkFDUixPQUFPLENBQUMsR0FBRyxDQUFDLHVCQUF1QixFQUFFLEdBQUcsQ0FBQyxDQUFDO1lBQzVDLENBQUM7U0FDRixFQUFFO0lBQ0wsQ0FBQztJQUNPLG9DQUFxQixHQUE3QjtRQUNFLHNCQUFzQjtRQUN0QixZQUFZO1FBQ1osMEJBQTBCO1FBQzFCLGFBQWE7SUFDZixDQUFDO0lBRUQsb0JBQUssR0FBTDtRQUNFLElBQUksQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsWUFBWSxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ3ZFLElBQUksSUFBSSxDQUFDLE9BQU8sRUFBRTtZQUNoQixJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FDYixFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQzNCLElBQUksQ0FBQyxnQkFBZ0IsRUFDckIsSUFBSSxDQUNMLENBQUM7U0FDSDtJQUNILENBQUM7SUFFRCwyQkFBWSxHQUFaO1FBQ0UsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDaEMsQ0FBQztJQXhGRDtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQzswQ0FDcEI7SUFHekI7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7eUNBQ3BCO0lBTEwsSUFBSTtRQUR4QixPQUFPO09BQ2EsSUFBSSxDQTJGeEI7SUFBRCxXQUFDO0NBM0ZELEFBMkZDLENBM0ZpQyxFQUFFLENBQUMsU0FBUyxHQTJGN0M7a0JBM0ZvQixJQUFJIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcclxuXHJcbkBjY2NsYXNzXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEhvbWUgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xyXG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5byA5aeL5oyJ6ZKuXCIsIHR5cGU6IGNjLk5vZGUgfSlcclxuICBidG5TdGFydDogY2MuTm9kZSA9IG51bGw7XHJcblxyXG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5L6n6L655qCPXCIsIHR5cGU6IGNjLk5vZGUgfSlcclxuICBidG5KdW1wOiBjYy5Ob2RlID0gbnVsbDtcclxuXHJcbiAgb25Mb2FkKCkge1xyXG4gICAgLy8g55uR5ZCs5LuO5ZCO5Y+w6L+U5Zue77yI55So5LqO5Yik5pat5piv5ZCm5LuO5L6n6L655qCP5Zue5p2l77yJXHJcbiAgICBpZiAodHlwZW9mIHR0ICE9PSBcInVuZGVmaW5lZFwiICYmIHR0ICYmIHR0Lm9uU2hvdykge1xyXG4gICAgICB0dC5vblNob3coKHJlczogYW55KSA9PiB7XHJcbiAgICAgICAgLy8g5oqW6Z+z5paH5qGj77ya5LuO5L6n6L655qCP6L+b5YWl5Lya5aSa5Lik5Liq5a2X5q61XHJcbiAgICAgICAgLy8gbGF1bmNoX2Zyb20gPSAnaG9tZXBhZ2UnICAmJiAgbG9jYXRpb24gPSAnc2lkZWJhcl9jYXJkJ1xyXG4gICAgICAgIGNvbnN0IGZyb21TaWRlYmFyID1cclxuICAgICAgICAgIHJlcz8ubGF1bmNoX2Zyb20gPT09IFwiaG9tZXBhZ2VcIiAmJiByZXM/LmxvY2F0aW9uID09PSBcInNpZGViYXJfY2FyZFwiO1xyXG4gICAgICAgIGlmIChmcm9tU2lkZWJhcikge1xyXG4gICAgICAgICAgdGhpcy5vblNpZGViYXJSZXR1cm5SZXdhcmQoKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgb25DbGlja0dvU2lkZWJhcigpIHtcclxuICAgIGlmICh0eXBlb2YgdHQgPT09IFwidW5kZWZpbmVkXCIgfHwgIXR0KSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICAvLyDvvIjlj6/pgInvvInmo4Dmn6Xlrr/kuLvmmK/lkKbmlK/mjIHigJzkvqfovrnmoI/lnLrmma/igJ1cclxuICAgIGlmICh0dC5jaGVja1NjZW5lKSB7XHJcbiAgICAgIHR0LmNoZWNrU2NlbmUoe1xyXG4gICAgICAgIHNjZW5lOiBcInNpZGViYXJcIixcclxuICAgICAgICBzdWNjZXNzOiAoKSA9PiB7XHJcbiAgICAgICAgICB0aGlzLm9wZW5TaWRlYmFyKCk7XHJcbiAgICAgICAgfSxcclxuICAgICAgICBmYWlsOiAoZXJyKSA9PiB7XHJcbiAgICAgICAgICBjb25zb2xlLmxvZyhcImNoZWNrU2NlbmUgZmFpbDpcIiwgZXJyKTtcclxuICAgICAgICB9LFxyXG4gICAgICB9KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIC8vIOaXp+WfuuehgOW6k+ayoeaciSBjaGVja1NjZW5l77yM5bCx55u05o6l5bCd6K+V6Lez6L2sXHJcbiAgICAgIHRoaXMub3BlblNpZGViYXIoKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHByaXZhdGUgb3BlblNpZGViYXIoKSB7XHJcbiAgICAvLyDvvIjlj6/pgInvvInlpoLmnpzkvaDopoHlr7nmjqXigJznpo/liKnmtLvliqjigJ3vvIzlj6/ku6XlhYjmi7/mtLvliqhpZOWGjei3s++8iOmcgCDiiaUgMi4/PyDop4HmlofmoaPvvIlcclxuICAgIC8vIHR0LmdldFNpZGViYXJBY3Rpdml0eT8uKHtcclxuICAgIC8vICAgc3VjY2VzczogKHJlcykgPT4ge1xyXG4gICAgLy8gICAgIGNvbnN0IGFjdGl2aXR5SWQgPSByZXM/LmRhdGE/LlswXTtcclxuICAgIC8vICAgICB0aGlzLmRvTmF2aWdhdGVTaWRlYmFyKGFjdGl2aXR5SWQpO1xyXG4gICAgLy8gICB9LFxyXG4gICAgLy8gICBmYWlsOiAoKSA9PiB0aGlzLmRvTmF2aWdhdGVTaWRlYmFyKCksXHJcbiAgICAvLyB9KTtcclxuXHJcbiAgICB0aGlzLmRvTmF2aWdhdGVTaWRlYmFyKCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGRvTmF2aWdhdGVTaWRlYmFyKGFjdGl2aXR5SWQ/OiBzdHJpbmcpIHtcclxuICAgIHR0Lm5hdmlnYXRlVG9TY2VuZT8uKHtcclxuICAgICAgc2NlbmU6IFwic2lkZWJhclwiLFxyXG4gICAgICAvLyDkuIDoiKzkuI3lv4XkvKAgYWN0aXZpdHlJZO+8m+iLpeaOpei/kOiQpea0u+WKqO+8jOWImeS8oFxyXG4gICAgICAvLyBhY3Rpdml0eUlkLFxyXG4gICAgICBzdWNjZXNzOiAoKSA9PiB7XHJcbiAgICAgICAgY29uc29sZS5sb2coXCJuYXZpZ2F0ZVRvU2NlbmUgLT4gc2lkZWJhciBzdWNjZXNzXCIpO1xyXG4gICAgICB9LFxyXG4gICAgICBmYWlsOiAoZXJyKSA9PiB7XHJcbiAgICAgICAgY29uc29sZS5sb2coXCJuYXZpZ2F0ZVRvU2NlbmUgZmFpbDpcIiwgZXJyKTtcclxuICAgICAgfSxcclxuICAgIH0pO1xyXG4gIH1cclxuICBwcml2YXRlIG9uU2lkZWJhclJldHVyblJld2FyZCgpIHtcclxuICAgIC8vIFRPRE86IOWPkeaUvuWlluWKseOAgeW8ueaPkOekuuetie+8iOekuuS+i++8iVxyXG4gICAgLy8g5L6L5aaC77ya5Yqg6YeR5biBL+mBk+WFt1xyXG4gICAgLy8gR2FtZVN0b3JlLmFkZENvaW5zKDUwKTtcclxuICAgIC8vIOW8ueeqly9VSeWKqOaViC4uLlxyXG4gIH1cclxuXHJcbiAgc3RhcnQoKSB7XHJcbiAgICB0aGlzLmJ0blN0YXJ0Lm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5vbkNsaWNrU3RhcnQsIHRoaXMpO1xyXG4gICAgaWYgKHRoaXMuYnRuSnVtcCkge1xyXG4gICAgICB0aGlzLmJ0bkp1bXAub24oXHJcbiAgICAgICAgY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELFxyXG4gICAgICAgIHRoaXMub25DbGlja0dvU2lkZWJhcixcclxuICAgICAgICB0aGlzXHJcbiAgICAgICk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBvbkNsaWNrU3RhcnQoKSB7XHJcbiAgICBjYy5kaXJlY3Rvci5sb2FkU2NlbmUoXCJ4b3hvXCIpO1xyXG4gIH1cclxufSJdfQ==