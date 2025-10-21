"use strict";
cc._RF.push(module, '11963AQaHVLtLCYKmHVhAMg', 'zobrist');
// Script/AI/zobrist.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var data_1 = require("../data");
var role_1 = require("./role");
var Zobrist = /** @class */ (function () {
    function Zobrist() {
        this.size = data_1.xoxoGameData.gridLength;
    }
    Zobrist.prototype.init = function () {
        this.com = [];
        this.hum = [];
        for (var i = 0; i < this.size * this.size; i++) {
            this.com.push(this._rand());
            this.hum.push(this._rand());
        }
        this.code = this._rand();
    };
    Zobrist.prototype._rand = function () {
        return ~~(Math.random() * 100000000 + 1);
    };
    Zobrist.prototype.go = function (x, y, role) {
        var index = this.size * x + y;
        this.code ^= role == role_1.default.com ? this.com[index] : this.hum[index];
        return this.code;
    };
    return Zobrist;
}());
var z = new Zobrist();
z.init();
exports.default = z;

cc._RF.pop();