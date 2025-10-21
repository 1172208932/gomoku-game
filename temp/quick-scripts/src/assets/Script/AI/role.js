"use strict";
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