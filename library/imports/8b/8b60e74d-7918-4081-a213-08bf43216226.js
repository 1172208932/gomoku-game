"use strict";
cc._RF.push(module, '8b60edNeRhAgaITCL9DIWIm', 'arrary');
// Script/AI/arrary.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var arrayClass = /** @class */ (function () {
    function arrayClass() {
    }
    arrayClass.prototype.create = function (w, h) {
        var r = [];
        for (var i = 0; i < w; i++) {
            var row = new Array();
            for (var j = 0; j < h; j++) {
                row.push(0);
            }
            r.push(row);
        }
        return r;
    };
    return arrayClass;
}());
exports.default = new arrayClass();

cc._RF.pop();