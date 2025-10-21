
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/res.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '95429WK/i1AkaluUjjVvZx8', 'res');
// Script/res.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resManager = void 0;
/** @format */
var ResManager = /** @class */ (function () {
    function ResManager() {
    }
    ResManager.prototype.setImg = function (item, url) {
        var node = item.node ? item.node : item;
        cc.resources.load(url, cc.SpriteFrame, function (err, asset) {
            node.getComponent(cc.Sprite).spriteFrame = asset;
        });
    };
    return ResManager;
}());
exports.resManager = new ResManager();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxyZXMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYztBQUNkO0lBQ0U7SUFBZSxDQUFDO0lBQ2hCLDJCQUFNLEdBQU4sVUFBTyxJQUFJLEVBQUUsR0FBVztRQUN0QixJQUFJLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7UUFDeEMsRUFBRSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxXQUFXLEVBQUUsVUFBQyxHQUFHLEVBQUUsS0FBSztZQUNoRCxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO1FBQ25ELENBQUMsQ0FBQyxDQUFDO0lBQ0wsQ0FBQztJQUNILGlCQUFDO0FBQUQsQ0FSQSxBQVFDLElBQUE7QUFDWSxRQUFBLFVBQVUsR0FBRyxJQUFJLFVBQVUsRUFBRSxDQUFDIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqIEBmb3JtYXQgKi9cbmNsYXNzIFJlc01hbmFnZXIge1xuICBjb25zdHJ1Y3RvcigpIHt9XG4gIHNldEltZyhpdGVtLCB1cmw6IHN0cmluZykge1xuICAgIGxldCBub2RlID0gaXRlbS5ub2RlID8gaXRlbS5ub2RlIDogaXRlbTtcbiAgICBjYy5yZXNvdXJjZXMubG9hZCh1cmwsIGNjLlNwcml0ZUZyYW1lLCAoZXJyLCBhc3NldCkgPT4ge1xuICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IGFzc2V0O1xuICAgIH0pO1xuICB9XG59XG5leHBvcnQgY29uc3QgcmVzTWFuYWdlciA9IG5ldyBSZXNNYW5hZ2VyKCk7XG4iXX0=