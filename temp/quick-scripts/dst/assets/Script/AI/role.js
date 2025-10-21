
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/role.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ab1c1HQI3tEZZm1KYwPJ6Wr', 'role');
// Script/AI/role.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var role = /** @class */ (function () {
    function role() {
        this.hum = 1;
        this.com = 2;
        this.empty = 0;
    }
    role.prototype.reverse = function (r) {
        return r == 1 ? 2 : 1;
    };
    return role;
}());
exports.default = new role();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxccm9sZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0lBQUE7UUFDSSxRQUFHLEdBQUcsQ0FBQyxDQUFDO1FBQ1IsUUFBRyxHQUFHLENBQUMsQ0FBQztRQUNSLFVBQUssR0FBRyxDQUFDLENBQUM7SUFJZCxDQUFDO0lBSEcsc0JBQU8sR0FBUCxVQUFTLENBQUM7UUFDTixPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQzFCLENBQUM7SUFDTCxXQUFDO0FBQUQsQ0FQQSxBQU9DLElBQUE7QUFFRCxrQkFBZSxJQUFJLElBQUksRUFBRSxDQUFDIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY2xhc3Mgcm9sZSB7XG4gICAgaHVtID0gMTtcbiAgICBjb20gPSAyO1xuICAgIGVtcHR5ID0gMDtcbiAgICByZXZlcnNlIChyKSB7XG4gICAgICAgIHJldHVybiByID09IDEgPyAyIDogMTtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IG5ldyByb2xlKCk7XG4iXX0=