
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/config.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '53cb9XeXY5Dz6gmZvEh9Sdo', 'config');
// Script/AI/config.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var config = /** @class */ (function () {
    function config() {
        this.opening = true; // 使用开局库
        this.searchDeep = 4; //搜索深度
        this.countLimit = 20; //gen函数返回的节点数量上限，超过之后将会按照分数进行截断
        this.timeLimit = 200; // 时间限制，秒
        this.vcxDeep = 2; //算杀深度
        this.random = false; // 在分数差不多的时候是不是随机选择一个走
        this.log = false;
        // 下面几个设置都是用来提升搜索速度的
        this.spreadLimit = 2; // 单步延伸 长度限制
        this.star = true; // 是否开启 starspread
        this.cache = true; // 使用缓存 其实只有搜索的缓存有用，其他缓存几乎无用。因为只有搜索的缓存命中后就能剪掉一整个分支，这个分支一般会包含很多个点。而在其他地方加缓存，每次命中只能剪掉一个点，影响不大。
        this.window = false; // 启用期望窗口，由于用的模糊比较，所以和期望窗口是有冲突的
        // 调试
        this.debug = false; // 打印详细的debug信息
    }
    return config;
}());
exports.default = new config();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcY29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7SUFBQTtRQUNJLFlBQU8sR0FBRyxJQUFJLENBQUMsQ0FBQyxRQUFRO1FBQ3hCLGVBQVUsR0FBRyxDQUFDLENBQUMsQ0FBQyxNQUFNO1FBQ3RCLGVBQVUsR0FBRyxFQUFFLENBQUMsQ0FBQywrQkFBK0I7UUFDaEQsY0FBUyxHQUFHLEdBQUcsQ0FBQyxDQUFDLFNBQVM7UUFDMUIsWUFBTyxHQUFHLENBQUMsQ0FBQyxDQUFDLE1BQU07UUFDbkIsV0FBTSxHQUFHLEtBQUssQ0FBQyxDQUFDLHNCQUFzQjtRQUN0QyxRQUFHLEdBQUcsS0FBSyxDQUFDO1FBQ1osb0JBQW9CO1FBQ3BCLGdCQUFXLEdBQUcsQ0FBQyxDQUFDLENBQUMsWUFBWTtRQUM3QixTQUFJLEdBQUcsSUFBSSxDQUFDLENBQUMsa0JBQWtCO1FBQy9CLFVBQUssR0FBRyxJQUFJLENBQUMsQ0FBQyw0RkFBNEY7UUFDMUcsV0FBTSxHQUFHLEtBQUssQ0FBQyxDQUFDLCtCQUErQjtRQUMvQyxLQUFLO1FBQ0wsVUFBSyxHQUFHLEtBQUssQ0FBQyxDQUFDLGVBQWU7SUFDbEMsQ0FBQztJQUFELGFBQUM7QUFBRCxDQWZBLEFBZUMsSUFBQTtBQUNELGtCQUFlLElBQUksTUFBTSxFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjbGFzcyBjb25maWcge1xuICAgIG9wZW5pbmcgPSB0cnVlOyAvLyDkvb/nlKjlvIDlsYDlupNcbiAgICBzZWFyY2hEZWVwID0gNDsgLy/mkJzntKLmt7HluqZcbiAgICBjb3VudExpbWl0ID0gMjA7IC8vZ2Vu5Ye95pWw6L+U5Zue55qE6IqC54K55pWw6YeP5LiK6ZmQ77yM6LaF6L+H5LmL5ZCO5bCG5Lya5oyJ54Wn5YiG5pWw6L+b6KGM5oiq5patXG4gICAgdGltZUxpbWl0ID0gMjAwOyAvLyDml7bpl7TpmZDliLbvvIznp5JcbiAgICB2Y3hEZWVwID0gMjsgLy/nrpfmnYDmt7HluqZcbiAgICByYW5kb20gPSBmYWxzZTsgLy8g5Zyo5YiG5pWw5beu5LiN5aSa55qE5pe25YCZ5piv5LiN5piv6ZqP5py66YCJ5oup5LiA5Liq6LWwXG4gICAgbG9nID0gZmFsc2U7XG4gICAgLy8g5LiL6Z2i5Yeg5Liq6K6+572u6YO95piv55So5p2l5o+Q5Y2H5pCc57Si6YCf5bqm55qEXG4gICAgc3ByZWFkTGltaXQgPSAyOyAvLyDljZXmraXlu7bkvLgg6ZW/5bqm6ZmQ5Yi2XG4gICAgc3RhciA9IHRydWU7IC8vIOaYr+WQpuW8gOWQryBzdGFyc3ByZWFkXG4gICAgY2FjaGUgPSB0cnVlOyAvLyDkvb/nlKjnvJPlrZgg5YW25a6e5Y+q5pyJ5pCc57Si55qE57yT5a2Y5pyJ55So77yM5YW25LuW57yT5a2Y5Yeg5LmO5peg55So44CC5Zug5Li65Y+q5pyJ5pCc57Si55qE57yT5a2Y5ZG95Lit5ZCO5bCx6IO95Ymq5o6J5LiA5pW05Liq5YiG5pSv77yM6L+Z5Liq5YiG5pSv5LiA6Iis5Lya5YyF5ZCr5b6I5aSa5Liq54K544CC6ICM5Zyo5YW25LuW5Zyw5pa55Yqg57yT5a2Y77yM5q+P5qyh5ZG95Lit5Y+q6IO95Ymq5o6J5LiA5Liq54K577yM5b2x5ZON5LiN5aSn44CCXG4gICAgd2luZG93ID0gZmFsc2U7IC8vIOWQr+eUqOacn+acm+eql+WPo++8jOeUseS6jueUqOeahOaooeeziuavlOi+g++8jOaJgOS7peWSjOacn+acm+eql+WPo+aYr+acieWGsueqgeeahFxuICAgIC8vIOiwg+ivlVxuICAgIGRlYnVnID0gZmFsc2U7IC8vIOaJk+WNsOivpue7hueahGRlYnVn5L+h5oGvXG59XG5leHBvcnQgZGVmYXVsdCBuZXcgY29uZmlnKCk7XG4iXX0=