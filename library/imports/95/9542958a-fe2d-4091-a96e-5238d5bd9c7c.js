"use strict";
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