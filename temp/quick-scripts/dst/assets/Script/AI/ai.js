
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/ai.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcYWkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxxQ0FBMEI7QUFDMUIsK0JBQXVCO0FBQ3ZCLG1DQUE4QjtBQUM5QixpQ0FBNEI7QUFDNUIscUNBQWdDO0FBQ2hDLGdDQUF1QztBQUV2QztJQUFBO0lBNEJBLENBQUM7SUEzQkcsVUFBVTtJQUNWLGVBQWU7SUFDZix1QkFBSyxHQUFMO1FBQ0ksZUFBSyxDQUFDLElBQUksQ0FBQyxtQkFBWSxDQUFDLFVBQVUsQ0FBQyxDQUFDO0lBQ3hDLENBQUM7SUFFRCxNQUFNO0lBQ04sdUJBQUssR0FBTDtRQUNJLElBQUksQ0FBQyxDQUFDO1FBQ04sSUFBSSxlQUFLLENBQUMsUUFBUSxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUU7WUFDM0IsQ0FBQyxHQUFHLGlCQUFPLENBQUMsSUFBSSxDQUFDLGVBQUssQ0FBQyxDQUFDO1NBQzNCO1FBQ0QsQ0FBQyxHQUFHLENBQUMsSUFBSSxpQkFBQyxDQUFDLFNBQVMsRUFBRSxnQkFBTSxDQUFDLFVBQVUsQ0FBQyxDQUFDO1FBQ3pDLGVBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLGNBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUNwQixPQUFPLENBQUMsQ0FBQztJQUNiLENBQUM7SUFFRCxPQUFPO0lBQ1Asc0JBQUksR0FBSixVQUFNLENBQUMsRUFBRSxDQUFDO1FBQ04sSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLGNBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUN0QixPQUFPLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBRUQsVUFBVTtJQUNWLHFCQUFHLEdBQUgsVUFBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7UUFDUixlQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ3pCLENBQUM7SUFDTCxjQUFDO0FBQUQsQ0E1QkEsQUE0QkMsSUFBQTtBQUNELGtCQUFlLElBQUksT0FBTyxFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbSBmcm9tICcuL25lZ2FtYXgnO1xuaW1wb3J0IFIgZnJvbSAnLi9yb2xlJztcbmltcG9ydCBjb25maWcgZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IGJvYXJkIGZyb20gJy4vYm9hcmQnO1xuaW1wb3J0IG9wZW5pbmcgZnJvbSAnLi9vcGVuaW5nJztcbmltcG9ydCB7IHhveG9HYW1lRGF0YSB9IGZyb20gXCIuLi9kYXRhXCI7XG5cbmNsYXNzIEFpQ2xhc3Mge1xuICAgIC8v5Yid5aeL5YyWLOW8gOWni+a4uOaIj1xuICAgIC8vIGZpcnN0IOaYr+WQpueUteiEkeWFiOaJi1xuICAgIHN0YXJ0ICgpIHtcbiAgICAgICAgYm9hcmQuaW5pdCh4b3hvR2FtZURhdGEuZ3JpZExlbmd0aCk7XG4gICAgfVxuXG4gICAgLy/nlLXohJHkuIvmo4tcbiAgICBiZWdpbiAoKSB7XG4gICAgICAgIGxldCBwO1xuICAgICAgICBpZiAoYm9hcmQuYWxsU3RlcHMubGVuZ3RoID4gMSkge1xuICAgICAgICAgICAgcCA9IG9wZW5pbmcuaW5pdChib2FyZCk7XG4gICAgICAgIH1cbiAgICAgICAgcCA9IHAgfHwgbSh1bmRlZmluZWQsIGNvbmZpZy5zZWFyY2hEZWVwKTtcbiAgICAgICAgYm9hcmQucHV0KHAsIFIuY29tKTtcbiAgICAgICAgcmV0dXJuIHA7XG4gICAgfVxuXG4gICAgLy/kuIvlrZDlubborqHnrpdcbiAgICB0dXJuICh4LCB5KSB7XG4gICAgICAgIHRoaXMuc2V0KHgsIHksIFIuaHVtKTtcbiAgICAgICAgcmV0dXJuIHRoaXMuYmVnaW4oKTtcbiAgICB9XG5cbiAgICAvL+WPquS4i+WtkO+8jOS4jeWBmuiuoeeul1xuICAgIHNldCAoeCwgeSwgcikge1xuICAgICAgICBib2FyZC5wdXQoW3gsIHldLCByKTtcbiAgICB9XG59XG5leHBvcnQgZGVmYXVsdCBuZXcgQWlDbGFzcygpO1xuIl19