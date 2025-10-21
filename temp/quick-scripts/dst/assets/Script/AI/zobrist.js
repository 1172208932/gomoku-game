
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/zobrist.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcem9icmlzdC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGdDQUF1QztBQUN2QywrQkFBdUI7QUFDdkI7SUFBQTtRQUNJLFNBQUksR0FBRyxtQkFBWSxDQUFDLFVBQVUsQ0FBQztJQXNCbkMsQ0FBQztJQWxCRyxzQkFBSSxHQUFKO1FBQ0ksSUFBSSxDQUFDLEdBQUcsR0FBRyxFQUFFLENBQUM7UUFDZCxJQUFJLENBQUMsR0FBRyxHQUFHLEVBQUUsQ0FBQztRQUNkLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDNUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUM7WUFDNUIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUM7U0FDL0I7UUFFRCxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUM3QixDQUFDO0lBQ0QsdUJBQUssR0FBTDtRQUNJLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLFNBQVMsR0FBRyxDQUFDLENBQUMsQ0FBQztJQUM3QyxDQUFDO0lBQ0Qsb0JBQUUsR0FBRixVQUFJLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSTtRQUNWLElBQUksS0FBSyxHQUFHLElBQUksQ0FBQyxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUM5QixJQUFJLENBQUMsSUFBSSxJQUFJLElBQUksSUFBSSxjQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQy9ELE9BQU8sSUFBSSxDQUFDLElBQUksQ0FBQztJQUNyQixDQUFDO0lBQ0wsY0FBQztBQUFELENBdkJBLEFBdUJDLElBQUE7QUFFRCxJQUFJLENBQUMsR0FBRyxJQUFJLE9BQU8sRUFBRSxDQUFDO0FBQ3RCLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQztBQUVULGtCQUFlLENBQUMsQ0FBQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHhveG9HYW1lRGF0YSB9IGZyb20gJy4uL2RhdGEnO1xuaW1wb3J0IFIgZnJvbSAnLi9yb2xlJztcbmNsYXNzIFpvYnJpc3Qge1xuICAgIHNpemUgPSB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDtcbiAgICBjb2RlO1xuICAgIGNvbTtcbiAgICBodW07XG4gICAgaW5pdCAoKSB7XG4gICAgICAgIHRoaXMuY29tID0gW107XG4gICAgICAgIHRoaXMuaHVtID0gW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5zaXplICogdGhpcy5zaXplOyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMuY29tLnB1c2godGhpcy5fcmFuZCgpKTtcbiAgICAgICAgICAgIHRoaXMuaHVtLnB1c2godGhpcy5fcmFuZCgpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuY29kZSA9IHRoaXMuX3JhbmQoKTtcbiAgICB9XG4gICAgX3JhbmQgKCkge1xuICAgICAgICByZXR1cm4gfn4oTWF0aC5yYW5kb20oKSAqIDEwMDAwMDAwMCArIDEpO1xuICAgIH1cbiAgICBnbyAoeCwgeSwgcm9sZSkge1xuICAgICAgICB2YXIgaW5kZXggPSB0aGlzLnNpemUgKiB4ICsgeTtcbiAgICAgICAgdGhpcy5jb2RlIF49IHJvbGUgPT0gUi5jb20gPyB0aGlzLmNvbVtpbmRleF0gOiB0aGlzLmh1bVtpbmRleF07XG4gICAgICAgIHJldHVybiB0aGlzLmNvZGU7XG4gICAgfVxufVxuXG52YXIgeiA9IG5ldyBab2JyaXN0KCk7XG56LmluaXQoKTtcblxuZXhwb3J0IGRlZmF1bHQgejtcbiJdfQ==