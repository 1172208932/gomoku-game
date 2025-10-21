
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/Script/AI/ai');
require('./assets/Script/AI/arrary');
require('./assets/Script/AI/board');
require('./assets/Script/AI/config');
require('./assets/Script/AI/evaluate-point');
require('./assets/Script/AI/math');
require('./assets/Script/AI/negamax');
require('./assets/Script/AI/opening');
require('./assets/Script/AI/role');
require('./assets/Script/AI/score');
require('./assets/Script/AI/statistic');
require('./assets/Script/AI/zobrist');
require('./assets/Script/color');
require('./assets/Script/data');
require('./assets/Script/index');
require('./assets/Script/res');
require('./assets/Script/util');
require('./assets/Script/xoxo');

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/arrary.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcYXJyYXJ5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7SUFBQTtJQVlBLENBQUM7SUFYRywyQkFBTSxHQUFOLFVBQVEsQ0FBQyxFQUFFLENBQUM7UUFDUixJQUFJLENBQUMsR0FBRyxFQUFFLENBQUM7UUFDWCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3hCLElBQUksR0FBRyxHQUFHLElBQUksS0FBSyxFQUFFLENBQUM7WUFDdEIsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDeEIsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQzthQUNmO1lBQ0QsQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQztTQUNmO1FBQ0QsT0FBTyxDQUFDLENBQUM7SUFDYixDQUFDO0lBQ0wsaUJBQUM7QUFBRCxDQVpBLEFBWUMsSUFBQTtBQUVELGtCQUFlLElBQUksVUFBVSxFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjbGFzcyBhcnJheUNsYXNzIHtcbiAgICBjcmVhdGUgKHcsIGgpIHtcbiAgICAgICAgdmFyIHIgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB3OyBpKyspIHtcbiAgICAgICAgICAgIHZhciByb3cgPSBuZXcgQXJyYXkoKTtcbiAgICAgICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgaDsgaisrKSB7XG4gICAgICAgICAgICAgICAgcm93LnB1c2goMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByLnB1c2gocm93KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcjtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IG5ldyBhcnJheUNsYXNzKCk7XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/board.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '35feb0UifxKUZgsjBWMosi1', 'board');
// Script/AI/board.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var evaluate_point_1 = require("./evaluate-point");
var zobrist_1 = require("./zobrist");
var role_1 = require("./role");
var score_1 = require("./score");
var config_1 = require("./config");
var arrary_1 = require("./arrary");
var statistic_1 = require("./statistic");
var count = 0;
var total = 0;
//冲四的分其实肯定比活三高，但是如果这样的话容易形成盲目冲四的问题，所以如果发现电脑有无意义的冲四，则将分数降低到和活三一样
//而对于冲四活三这种杀棋，则将分数提高。
var fixScore = function (type) {
    if (type < score_1.default.FOUR && type >= score_1.default.BLOCKED_FOUR) {
        if (type >= score_1.default.BLOCKED_FOUR && type < score_1.default.BLOCKED_FOUR + score_1.default.THREE) {
            //单独冲四，意义不大
            return score_1.default.THREE;
        }
        else if (type >= score_1.default.BLOCKED_FOUR + score_1.default.THREE && type < score_1.default.BLOCKED_FOUR * 2) {
            return score_1.default.FOUR; //冲四活三，比双三分高，相当于自己形成活四
        }
        else {
            //双冲四 比活四分数也高
            return score_1.default.FOUR * 2;
        }
    }
    return type;
};
var starTo = function (point, points) {
    if (!points || !points.length)
        return false;
    var a = point;
    for (var i = 0; i < points.length; i++) {
        // 距离必须在5步以内
        var b = points[i];
        if (Math.abs(a[0] - b[0]) > 4 || Math.abs(a[1] - b[1]) > 4)
            return false;
        // 必须在米子方向上
        if (!(a[0] === b[0] || a[1] === b[1] || Math.abs(a[0] - b[0]) === Math.abs(a[1] - b[1])))
            return false;
    }
    return true;
};
var Board = /** @class */ (function () {
    function Board() {
    }
    Board.prototype.init = function (sizeOrBoard) {
        this.evaluateCache = {};
        this.currentSteps = []; // 当前一次思考的步骤
        this.allSteps = [];
        this.stepsTail = [];
        this.zobrist = zobrist_1.default;
        zobrist_1.default.init(); // 注意重新初始化
        this._last = [false, false]; // 记录最后一步
        this.count = 0; // chessman count
        var size;
        if (sizeOrBoard.length) {
            this.board = sizeOrBoard;
            size = this.board.length;
            for (var i = 0; i < this.board.length; i++)
                this.count += this.board[i].filter(function (d) { return d > 0; }).length;
        }
        else {
            size = sizeOrBoard;
            this.board = [];
            for (var i = 0; i < size; i++) {
                var row = [];
                for (var j = 0; j < size; j++) {
                    row.push(0);
                }
                this.board.push(row);
            }
        }
        statistic_1.default.init(size);
        // 存储双方得分
        this.comScore = arrary_1.default.create(size, size);
        this.humScore = arrary_1.default.create(size, size);
        // scoreCache[role][dir][row][column]
        this.scoreCache = [
            [],
            [
                // for role 1
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size)
            ],
            [
                // for role 2
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size),
                arrary_1.default.create(size, size)
            ]
        ];
        this.initScore();
    };
    Board.prototype.initScore = function () {
        var board = this.board;
        for (var i = 0; i < board.length; i++) {
            for (var j = 0; j < board[i].length; j++) {
                // 空位，对双方都打分
                if (board[i][j] == role_1.default.empty) {
                    if (this.hasNeighbor(i, j, 2, 2)) {
                        //必须是有邻居的才行
                        var cs = evaluate_point_1.default(this, i, j, role_1.default.com);
                        var hs = evaluate_point_1.default(this, i, j, role_1.default.hum);
                        this.comScore[i][j] = cs;
                        this.humScore[i][j] = hs;
                    }
                }
                else if (board[i][j] == role_1.default.com) {
                    // 对电脑打分，玩家此位置分数为0
                    this.comScore[i][j] = evaluate_point_1.default(this, i, j, role_1.default.com);
                    this.humScore[i][j] = 0;
                }
                else if (board[i][j] == role_1.default.hum) {
                    // 对玩家打分，电脑位置分数为0
                    this.humScore[i][j] = evaluate_point_1.default(this, i, j, role_1.default.hum);
                    this.comScore[i][j] = 0;
                }
            }
        }
    };
    //只更新一个点附近的分数
    // 参见 evaluate point 中的代码，为了优化性能，在更新分数的时候可以指定只更新某一个方向的分数
    Board.prototype.updateScore = function (p) {
        var radius = 4, board = this.board, self = this, len = this.board.length;
        function update(x, y, dir) {
            var role = self.board[x][y];
            if (role !== role_1.default.reverse(role_1.default.com)) {
                var cs = evaluate_point_1.default(self, x, y, role_1.default.com, dir);
                self.comScore[x][y] = cs;
                statistic_1.default.table[x][y] += cs;
            }
            else
                self.comScore[x][y] = 0;
            if (role !== role_1.default.reverse(role_1.default.hum)) {
                var hs = evaluate_point_1.default(self, x, y, role_1.default.hum, dir);
                self.humScore[x][y] = hs;
                statistic_1.default.table[x][y] += hs;
            }
            else
                self.humScore[x][y] = 0;
        }
        // 无论是不是空位 都需要更新
        // -
        for (var i = -radius; i <= radius; i++) {
            var x = p[0], y = p[1] + i;
            if (y < 0)
                continue;
            if (y >= len)
                break;
            update(x, y, 0);
        }
        // |
        for (var i = -radius; i <= radius; i++) {
            var x = p[0] + i, y = p[1];
            if (x < 0)
                continue;
            if (x >= len)
                break;
            update(x, y, 1);
        }
        // \
        for (var i = -radius; i <= radius; i++) {
            var x = p[0] + i, y = p[1] + i;
            if (x < 0 || y < 0)
                continue;
            if (x >= len || y >= len)
                break;
            update(x, y, 2);
        }
        // /
        for (var i = -radius; i <= radius; i++) {
            var x_1 = p[0] + i, y_1 = p[1] - i;
            if (x_1 < 0 || y_1 < 0)
                continue;
            if (x_1 >= len || y_1 >= len)
                continue;
            update(x_1, y_1, 3);
        }
    };
    //下子
    Board.prototype.put = function (p, role) {
        p.role = role;
        this.board[p[0]][p[1]] = role;
        this.zobrist.go(p[0], p[1], role);
        this.updateScore(p);
        this.allSteps.push(p);
        this.currentSteps.push(p);
        this.stepsTail = [];
        this.count++;
    };
    // //移除棋子
    Board.prototype.remove = function (p) {
        var r = this.board[p[0]][p[1]];
        config_1.default.debug && console.log('remove [' + p + ']' + ' ' + r);
        this.zobrist.go(p[0], p[1], r);
        this.board[p[0]][p[1]] = role_1.default.empty;
        this.updateScore(p);
        this.allSteps.pop();
        this.currentSteps.pop();
        this.count--;
    };
    // //悔棋
    // backward () {
    //   if(this.allSteps.length < 2) return
    //   var i =0;
    //   while(i<2) {
    //     var s = this.allSteps[this.allSteps.length-1]
    //     this.remove(s)
    //     this.stepsTail.push(s)
    //     i++
    //   }
    // }
    // //前进
    // forward () {
    //   if(this.stepsTail.length < 2) return
    //   var i =0;
    //   while(i<2) {
    //     var s = this.stepsTail.pop()
    //     this.put(s, s.role)
    //     i++
    //   }
    // }
    Board.prototype.logSteps = function () {
        console.log('steps:' + this.allSteps.map(function (d) { return '[' + d[0] + ',' + d[1] + ']'; }).join(','));
    };
    //棋面估分
    //这里只算当前分，而不是在空位下一步之后的分
    Board.prototype.evaluate = function (role) {
        //这里加了缓存，但是并没有提升速度
        // if(config.cache && this.evaluateCache[this.zobrist.code]) return this.evaluateCache[this.zobrist.code]
        // 这里都是用正整数初始化的，所以初始值是0
        this.comMaxScore = 0;
        this.humMaxScore = 0;
        var board = this.board;
        //遍历出最高分，开销不大
        for (var i = 0; i < board.length; i++) {
            for (var j = 0; j < board[i].length; j++) {
                if (board[i][j] == role_1.default.com) {
                    this.comMaxScore += fixScore(this.comScore[i][j]);
                }
                else if (board[i][j] == role_1.default.hum) {
                    this.humMaxScore += fixScore(this.humScore[i][j]);
                }
            }
        }
        // 有冲四延伸了，不需要专门处理冲四活三
        // 不过这里做了这一步，可以减少电脑胡乱冲四的毛病
        //this.comMaxScore = fixScore(this.comMaxScore)
        //this.humMaxScore = fixScore(this.humMaxScore)
        var result = (role == role_1.default.com ? 1 : -1) * (this.comMaxScore - this.humMaxScore);
        // if (config.cache) this.evaluateCache[this.zobrist.code] = result
        return result;
    };
    //启发函数
    /*
     * 变量starBread的用途是用来进行米子计算
     * 所谓米子计算，只是，如果第一步尝试了一个位置A，那么接下来尝试的位置有两种情况：
     * 1: 大于等于活三的位置
     * 2: 在A的米子位置上
     * 注意只有对小于活三的棋才进行starSpread优化
     */
    /*
     * gen 函数的排序是非常重要的，因为好的排序能极大提升AB剪枝的效率。
     * 而对结果的排序，是要根据role来的
     */
    Board.prototype.log = function () {
        config_1.default.log && console.log('star: ' + ((count / total) * 100).toFixed(2) + '%, ' + count + '/' + total);
    };
    Board.prototype.gen = function (role, onlyThrees, starSpread) {
        if (this.count <= 0)
            return [7, 7];
        var fives = [];
        var comfours = [];
        var humfours = [];
        var comblockedfours = [];
        var humblockedfours = [];
        var comtwothrees = [];
        var humtwothrees = [];
        var comthrees = [];
        var humthrees = [];
        var comtwos = [];
        var humtwos = [];
        var neighbors = [];
        var board = this.board;
        var reverseRole = role_1.default.reverse(role);
        // 找到双方的最后进攻点
        var attackPoints = []; // 进攻点
        var defendPoints = []; // 防守点
        // 默认情况下 我们遍历整个棋盘。但是在开启star模式下，我们遍历的范围就会小很多
        // 只需要遍历以两个点为中心正方形。
        // 注意除非专门处理重叠区域，否则不要把两个正方形分开算，因为一般情况下这两个正方形会有相当大的重叠面积，别重复计算了
        if (starSpread && config_1.default.star) {
            var i = this.currentSteps.length - 1;
            while (i >= 0) {
                var p = this.currentSteps[i];
                if ((reverseRole === role_1.default.com && p.scoreCom >= score_1.default.THREE) ||
                    (reverseRole === role_1.default.hum && p.scoreHum >= score_1.default.THREE)) {
                    defendPoints.push(p);
                    break;
                }
                i -= 2;
            }
            var i = this.currentSteps.length - 2;
            while (i >= 0) {
                var p = this.currentSteps[i];
                if ((role === role_1.default.com && p.scoreCom >= score_1.default.THREE) || (role === role_1.default.hum && p.scoreHum >= score_1.default.THREE)) {
                    attackPoints.push(p);
                    break;
                }
                i -= 2;
            }
            if (!attackPoints.length)
                attackPoints.push(this.currentSteps[0].role === role ? this.currentSteps[0] : this.currentSteps[1]);
            if (!defendPoints.length)
                defendPoints.push(this.currentSteps[0].role === reverseRole ? this.currentSteps[0] : this.currentSteps[1]);
        }
        for (var i = 0; i < board.length; i++) {
            for (var j = 0; j < board.length; j++) {
                if (board[i][j] == role_1.default.empty) {
                    if (this.allSteps.length < 6) {
                        if (!this.hasNeighbor(i, j, 1, 1))
                            continue;
                    }
                    else if (!this.hasNeighbor(i, j, 2, 2))
                        continue;
                    var scoreHum = this.humScore[i][j];
                    var scoreCom = this.comScore[i][j];
                    var maxScore = Math.max(scoreCom, scoreHum);
                    if (onlyThrees && maxScore < score_1.default.THREE)
                        continue;
                    var p = [i, j];
                    p.scoreHum = scoreHum;
                    p.scoreCom = scoreCom;
                    p.score = maxScore;
                    p.role = role;
                    total++;
                    /* 双星延伸，以提升性能
                     * 思路：每次下的子，只可能是自己进攻，或者防守对面（也就是对面进攻点）
                     * 我们假定任何时候，绝大多数情况下进攻的路线都可以按次序连城一条折线，那么每次每一个子，一定都是在上一个己方棋子的八个方向之一。
                     * 因为既可能自己进攻，也可能防守对面，所以是最后两个子的米子方向上
                     * 那么极少数情况，进攻路线无法连成一条折线呢?很简单，我们对前双方两步不作star限制就好，这样可以 兼容一条折线中间伸出一段的情况
                     */
                    if (starSpread && config_1.default.star) {
                        var roleScore = role === role_1.default.com ? p.scoreCom : p.scoreHum;
                        var deRoleScore = role === role_1.default.com ? p.scoreHum : p.scoreCom;
                        if (maxScore >= score_1.default.FOUR) {
                        }
                        else if (maxScore >= score_1.default.BLOCKED_FOUR &&
                            starTo(this.currentSteps[this.currentSteps.length - 1], '')) {
                            //star 路径不是很准，所以考虑冲四防守对手最后一步的棋
                        }
                        else if (starTo(p, attackPoints) || starTo(p, defendPoints)) {
                        }
                        else {
                            count++;
                            continue;
                        }
                    }
                    if (scoreCom >= score_1.default.FIVE) {
                        //先看电脑能不能连成5
                        fives.push(p);
                    }
                    else if (scoreHum >= score_1.default.FIVE) {
                        //再看玩家能不能连成5
                        //别急着返回，因为遍历还没完成，说不定电脑自己能成五。
                        fives.push(p);
                    }
                    else if (scoreCom >= score_1.default.FOUR) {
                        comfours.push(p);
                    }
                    else if (scoreHum >= score_1.default.FOUR) {
                        humfours.push(p);
                    }
                    else if (scoreCom >= score_1.default.BLOCKED_FOUR) {
                        comblockedfours.push(p);
                    }
                    else if (scoreHum >= score_1.default.BLOCKED_FOUR) {
                        humblockedfours.push(p);
                    }
                    else if (scoreCom >= 2 * score_1.default.THREE) {
                        //能成双三也行
                        comtwothrees.push(p);
                    }
                    else if (scoreHum >= 2 * score_1.default.THREE) {
                        humtwothrees.push(p);
                    }
                    else if (scoreCom >= score_1.default.THREE) {
                        comthrees.push(p);
                    }
                    else if (scoreHum >= score_1.default.THREE) {
                        humthrees.push(p);
                    }
                    else if (scoreCom >= score_1.default.TWO) {
                        comtwos.unshift(p);
                    }
                    else if (scoreHum >= score_1.default.TWO) {
                        humtwos.unshift(p);
                    }
                    else
                        neighbors.push(p);
                }
            }
        }
        //如果成五，是必杀棋，直接返回
        if (fives.length)
            return fives;
        // 自己能活四，则直接活四，不考虑冲四
        if (role === role_1.default.com && comfours.length)
            return comfours;
        if (role === role_1.default.hum && humfours.length)
            return humfours;
        // 对面有活四冲四，自己冲四都没，则只考虑对面活四 （此时对面冲四就不用考虑了)
        if (role === role_1.default.com && humfours.length && !comblockedfours.length)
            return humfours;
        if (role === role_1.default.hum && comfours.length && !humblockedfours.length)
            return comfours;
        // 对面有活四自己有冲四，则都考虑下
        var fours = role === role_1.default.com ? comfours.concat(humfours) : humfours.concat(comfours);
        var blockedfours = role === role_1.default.com ? comblockedfours.concat(humblockedfours) : humblockedfours.concat(comblockedfours);
        if (fours.length)
            return fours.concat(blockedfours);
        var result = [];
        if (role === role_1.default.com) {
            result = comtwothrees
                .concat(humtwothrees)
                .concat(comblockedfours)
                .concat(humblockedfours)
                .concat(comthrees)
                .concat(humthrees);
        }
        if (role === role_1.default.hum) {
            result = humtwothrees
                .concat(comtwothrees)
                .concat(humblockedfours)
                .concat(comblockedfours)
                .concat(humthrees)
                .concat(comthrees);
        }
        // result.sort(function(a, b) { return b.score - a.score })
        //双三很特殊，因为能形成双三的不一定比一个活三强
        if (comtwothrees.length || humtwothrees.length) {
            return result;
        }
        // 只返回大于等于活三的棋
        if (onlyThrees) {
            return result;
        }
        var twos;
        if (role === role_1.default.com)
            twos = comtwos.concat(humtwos);
        else
            twos = humtwos.concat(comtwos);
        twos.sort(function (a, b) {
            return b.score - a.score;
        });
        result = result.concat(twos.length ? twos : neighbors);
        //这种分数低的，就不用全部计算了
        if (result.length > config_1.default.countLimit) {
            return result.slice(0, config_1.default.countLimit);
        }
        return result;
    };
    Board.prototype.hasNeighbor = function (x, y, distance, count) {
        var board = this.board;
        var len = board.length;
        var startX = x - distance;
        var endX = x + distance;
        var startY = y - distance;
        var endY = y + distance;
        for (var i = startX; i <= endX; i++) {
            if (i < 0 || i >= len)
                continue;
            for (var j = startY; j <= endY; j++) {
                if (j < 0 || j >= len)
                    continue;
                if (i == x && j == y)
                    continue;
                if (board[i][j] != role_1.default.empty) {
                    count--;
                    if (count <= 0)
                        return true;
                }
            }
        }
        return false;
    };
    Board.prototype.toString = function () {
        return this.board
            .map(function (d) {
            return d.join(',');
        })
            .join('\n');
    };
    return Board;
}());
var board = new Board();
exports.default = board;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcYm9hcmQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxtREFBMEM7QUFDMUMscUNBQWdDO0FBQ2hDLCtCQUF1QjtBQUN2QixpQ0FBd0I7QUFDeEIsbUNBQThCO0FBQzlCLG1DQUE2QjtBQUM3Qix5Q0FBb0M7QUFFcEMsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDO0FBQ2QsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDO0FBRWQsK0RBQStEO0FBQy9ELHFCQUFxQjtBQUNyQixJQUFJLFFBQVEsR0FBRyxVQUFVLElBQUk7SUFDekIsSUFBSSxJQUFJLEdBQUcsZUFBQyxDQUFDLElBQUksSUFBSSxJQUFJLElBQUksZUFBQyxDQUFDLFlBQVksRUFBRTtRQUN6QyxJQUFJLElBQUksSUFBSSxlQUFDLENBQUMsWUFBWSxJQUFJLElBQUksR0FBRyxlQUFDLENBQUMsWUFBWSxHQUFHLGVBQUMsQ0FBQyxLQUFLLEVBQUU7WUFDM0QsV0FBVztZQUNYLE9BQU8sZUFBQyxDQUFDLEtBQUssQ0FBQztTQUNsQjthQUFNLElBQUksSUFBSSxJQUFJLGVBQUMsQ0FBQyxZQUFZLEdBQUcsZUFBQyxDQUFDLEtBQUssSUFBSSxJQUFJLEdBQUcsZUFBQyxDQUFDLFlBQVksR0FBRyxDQUFDLEVBQUU7WUFDdEUsT0FBTyxlQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsc0JBQXNCO1NBQ3hDO2FBQU07WUFDSCxhQUFhO1lBQ2IsT0FBTyxlQUFDLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQztTQUNyQjtLQUNKO0lBQ0QsT0FBTyxJQUFJLENBQUM7QUFDaEIsQ0FBQyxDQUFDO0FBRUYsSUFBSSxNQUFNLEdBQUcsVUFBVSxLQUFLLEVBQUUsTUFBTTtJQUNoQyxJQUFJLENBQUMsTUFBTSxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU07UUFBRSxPQUFPLEtBQUssQ0FBQztJQUM1QyxJQUFNLENBQUMsR0FBRyxLQUFLLENBQUM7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QUMsSUFBSSxHQUFHO2dCQUFFLE1BQU07WUFDcEIsTUFBTSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDbkI7UUFFRCxJQUFJO1FBQ0osS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDLElBQUksTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3BDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQ1osQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDakIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDO2dCQUFFLFNBQVM7WUFDN0IsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxHQUFHO2dCQUFFLE1BQU07WUFDaEMsTUFBTSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDbkI7UUFFRCxJQUFJO1FBQ0osS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDLElBQUksTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3BDLElBQUksR0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLEVBQ1osR0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDakIsSUFBSSxHQUFDLEdBQUcsQ0FBQyxJQUFJLEdBQUMsR0FBRyxDQUFDO2dCQUFFLFNBQVM7WUFDN0IsSUFBSSxHQUFDLElBQUksR0FBRyxJQUFJLEdBQUMsSUFBSSxHQUFHO2dCQUFFLFNBQVM7WUFDbkMsTUFBTSxDQUFDLEdBQUMsRUFBRSxHQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDbkI7SUFDTCxDQUFDO0lBRUQsSUFBSTtJQUNKLG1CQUFHLEdBQUgsVUFBSyxDQUFDLEVBQUUsSUFBSTtRQUNSLENBQUMsQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2QsSUFBSSxDQUFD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Q2hDLEtBQUssSUFBSSxDQUFDLEdBQUcsTUFBTSxFQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQ2pDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksR0FBRztvQkFBRSxTQUFTO2dCQUNoQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7b0JBQUUsU0FBUztnQkFDL0IsSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksY0FBQyxDQUFDLEtBQUssRUFBRTtvQkFDeEIsS0FBSyxFQUFFLENBQUM7b0JBQ1IsSUFBSSxLQUFLLElBQUksQ0FBQzt3QkFBRSxPQUFPLElBQUksQ0FBQztpQkFDL0I7YUFDSjtTQUNKO1FBQ0QsT0FBTyxLQUFLLENBQUM7SUFDakIsQ0FBQztJQUVELHdCQUFRLEdBQVI7UUFDSSxPQUFPLElBQUksQ0FBQyxLQUFLO2FBQ1osR0FBRyxDQUFDLFVBQVUsQ0FBQztZQUNaLE9BQU8sQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUN2QixDQUFDLENBQUM7YUFDRCxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7SUFDcEIsQ0FBQztJQUNMLFlBQUM7QUFBRCxDQTlkQSxBQThkQyxJQUFBO0FBRUQsSUFBSSxLQUFLLEdBQUcsSUFBSSxLQUFLLEVBQUUsQ0FBQztBQUV4QixrQkFBZSxLQUFLLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgc2NvcmVQb2ludCBmcm9tICcuL2V2YWx1YXRlLXBvaW50JztcbmltcG9ydCB6b2JyaXN0IGZyb20gJy4vem9icmlzdCc7XG5pbXBvcnQgUiBmcm9tICcuL3JvbGUnO1xuaW1wb3J0IFMgZnJvbSAnLi9zY29yZSc7XG5pbXBvcnQgY29uZmlnIGZyb20gJy4vY29uZmlnJztcbmltcG9ydCBhcnJheSBmcm9tICcuL2FycmFyeSc7XG5pbXBvcnQgc3RhdGlzdGljIGZyb20gJy4vc3RhdGlzdGljJztcblxudmFyIGNvdW50ID0gMDtcbnZhciB0b3RhbCA9IDA7XG5cbi8v5Yay5Zub55qE5YiG5YW25a6e6IKv5a6a5q+U5rS75LiJ6auY77yM5L2G5piv5aaC5p6c6L+Z5qC355qE6K+d5a655piT5b2i5oiQ55uy55uu5Yay5Zub55qE6Zeu6aKY77yM5omA5Lul5aaC5p6c5Y+R546w55S16ISR5pyJ5peg5oSP5LmJ55qE5Yay5Zub77yM5YiZ5bCG5YiG5pWw6ZmN5L2O5Yiw5ZKM5rS75LiJ5LiA5qC3XG4vL+iAjOWvueS6juWGsuWbm+a0u+S4iei/meenjeadgOaji++8jOWImeWwhuWIhuaVsOaPkOmrmOOAglxudmFyIGZpeFNjb3JlID0gZnVuY3Rpb24gKHR5cGUpIHtcbiAgICBpZiAodHlwZSA8IFMuRk9VUiAmJiB0eXBlID49IFMuQkxPQ0tFRF9GT1VSKSB7XG4gICAgICAgIGlmICh0eXBlID49IFMuQkxPQ0tFRF9GT1VSICYmIHR5cGUgPCBTLkJMT0NLRURfRk9VUiArIFMuVEhSRUUpIHtcbiAgICAgICAgICAgIC8v5Y2V54us5Yay5Zub77yM5oSP5LmJ5LiN5aSnXG4gICAgICAgICAgICByZXR1cm4gUy5USFJFRTtcbiAgICAgICAgfSBlbHNlIGlmICh0eXBlID49IFMuQkxPQ0tFRF9GT1VSICsgUy5USFJFRSAmJiB0eXBlIDwgUy5CTE9DS0VEX0ZPVVIgKiAyKSB7XG4gICAgICAgICAgICByZXR1cm4gUy5GT1VSOyAvL+WGsuWbm+a0u+S4ie+8jOavlOWPjOS4ieWIhumrmO+8jOebuOW9k+S6juiHquW3seW9ouaIkOa0u+Wbm1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy/lj4zlhrLlm5sg5q+U5rS75Zub5YiG5pWw5Lmf6auYXG4gICAgICAgICAgICByZXR1cm4gUy5GT1VSICogMjtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdHlwZTtcbn07XG5cbnZhciBzdGFyVG8gPSBmdW5jdGlvbiAocG9pbnQsIHBvaW50cykge1xuICAgIGlmICghcG9pbnRzIHx8ICFwb2ludHMubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgYSA9IHBvaW50O1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIOi3neemu+W/hemhu+WcqDXmraXku6XlhoVcbiAgICAgICAgY29uc3QgYiA9IHBvaW50c1tpXTtcbiAgICAgICAgaWYgKE1hdGguYWJzKGFbMF0gLSBiWzBdKSA+IDQgfHwgTWF0aC5hYnMoYVsxXSAtIGJbMV0pID4gNCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICAvLyDlv4XpobvlnKjnsbPlrZDmlrnlkJHkuIpcbiAgICAgICAgaWYgKCEoYVswXSA9PT0gYlswXSB8fCBhWzFdID09PSBiWzFdIHx8IE1hdGguYWJzKGFbMF0gLSBiWzBdKSA9PT0gTWF0aC5hYnMoYVsxXSAtIGJbMV0pKSkgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbn07XG5cbmNsYXNzIEJvYXJkIHtcbiAgICBldmFsdWF0ZUNhY2hlO1xuICAgIGN1cnJlbnRTdGVwcztcbiAgICBhbGxTdGVwcztcbiAgICBzdGVwc1RhaWw7XG4gICAgem9icmlzdDtcbiAgICBfbGFzdDtcbiAgICBjb3VudDtcbiAgICBib2FyZDtcbiAgICBjb21TY29yZTtcbiAgICBodW1TY29yZTtcbiAgICBzY29yZUNhY2hlO1xuICAgIGNvbU1heFNjb3JlO1xuICAgIGh1bU1heFNjb3JlO1xuICAgIGluaXQgKHNpemVPckJvYXJkKSB7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVDYWNoZSA9IHt9O1xuICAgICAgICB0aGlzLmN1cnJlbnRTdGVwcyA9IFtdOyAvLyDlvZPliY3kuIDmrKHmgJ3ogIPnmoTmraXpqqRcbiAgICAgICAgdGhpcy5hbGxTdGVwcyA9IFtdO1xuICAgICAgICB0aGlzLnN0ZXBzVGFpbCA9IFtdO1xuICAgICAgICB0aGlzLnpvYnJpc3QgPSB6b2JyaXN0O1xuICAgICAgICB6b2JyaXN0LmluaXQoKTsgLy8g5rOo5oSP6YeN5paw5Yid5aeL5YyWXG4gICAgICAgIHRoaXMuX2xhc3QgPSBbZmFsc2UsIGZhbHNlXTsgLy8g6K6w5b2V5pyA5ZCO5LiA5q2lXG4gICAgICAgIHRoaXMuY291bnQgPSAwOyAvLyBjaGVzc21hbiBjb3VudFxuICAgICAgICB2YXIgc2l6ZTtcbiAgICAgICAgaWYgKHNpemVPckJvYXJkLmxlbmd0aCkge1xuICAgICAgICAgICAgdGhpcy5ib2FyZCA9IHNpemVPckJvYXJkO1xuICAgICAgICAgICAgc2l6ZSA9IHRoaXMuYm9hcmQubGVuZ3RoO1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLmJvYXJkLmxlbmd0aDsgaSsrKSB0aGlzLmNvdW50ICs9IHRoaXMuYm9hcmRbaV0uZmlsdGVyKGQgPT4gZCA+IDApLmxlbmd0aDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHNpemUgPSBzaXplT3JCb2FyZDtcbiAgICAgICAgICAgIHRoaXMuYm9hcmQgPSBbXTtcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc2l6ZTsgaSsrKSB7XG4gICAgICAgICAgICAgICAgdmFyIHJvdyA9IFtdO1xuICAgICAgICAgICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgc2l6ZTsgaisrKSB7XG4gICAgICAgICAgICAgICAgICAgIHJvdy5wdXNoKDApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLmJvYXJkLnB1c2gocm93KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBzdGF0aXN0aWMuaW5pdChzaXplKTtcblxuICAgICAgICAvLyDlrZjlgqjlj4zmlrnlvpfliIZcbiAgICAgICAgdGhpcy5jb21TY29yZSA9IGFycmF5LmNyZWF0ZShzaXplLCBzaXplKTtcbiAgICAgICAgdGhpcy5odW1TY29yZSA9IGFycmF5LmNyZWF0ZShzaXplLCBzaXplKTtcblxuICAgICAgICAvLyBzY29yZUNhY2hlW3JvbGVdW2Rpcl1bcm93XVtjb2x1bW5dXG4gICAgICAgIHRoaXMuc2NvcmVDYWNoZSA9IFtcbiAgICAgICAgICAgIFtdLCAvLyBwbGFjZWhvbGRlclxuICAgICAgICAgICAgW1xuICAgICAgICAgICAgICAgIC8vIGZvciByb2xlIDFcbiAgICAgICAgICAgICAgICBhcnJheS5jcmVhdGUoc2l6ZSwgc2l6ZSksXG4gICAgICAgICAgICAgICAgYXJyYXkuY3JlYXRlKHNpemUsIHNpemUpLFxuICAgICAgICAgICAgICAgIGFycmF5LmNyZWF0ZShzaXplLCBzaXplKSxcbiAgICAgICAgICAgICAgICBhcnJheS5jcmVhdGUoc2l6ZSwgc2l6ZSlcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICBbXG4gICAgICAgICAgICAgICAgLy8gZm9yIHJvbGUgMlxuICAgICAgICAgICAgICAgIGFycmF5LmNyZWF0ZShzaXplLCBzaXplKSxcbiAgICAgICAgICAgICAgICBhcnJheS5jcmVhdGUoc2l6ZSwgc2l6ZSksXG4gICAgICAgICAgICAgICAgYXJyYXkuY3JlYXRlKHNpemUsIHNpemUpLFxuICAgICAgICAgICAgICAgIGFycmF5LmNyZWF0ZShzaXplLCBzaXplKVxuICAgICAgICAgICAgXVxuICAgICAgICBdO1xuXG4gICAgICAgIHRoaXMuaW5pdFNjb3JlKCk7XG4gICAgfVxuXG4gICAgaW5pdFNjb3JlICgpIHtcbiAgICAgICAgdmFyIGJvYXJkID0gdGhpcy5ib2FyZDtcblxuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGJvYXJkLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IGJvYXJkW2ldLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgICAgLy8g56m65L2N77yM5a+55Y+M5pa56YO95omT5YiGXG4gICAgICAgICAgICAgICAgaWYgKGJvYXJkW2ldW2pdID09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuaGFzTmVpZ2hib3IoaSwgaiwgMiwgMikpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8v5b+F6aG75piv5pyJ6YK75bGF55qE5omN6KGMXG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgY3MgPSBzY29yZVBvaW50KHRoaXMsIGksIGosIFIuY29tKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBocyA9IHNjb3JlUG9pbnQodGhpcywgaSwgaiwgUi5odW0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jb21TY29yZVtpXVtqXSA9IGNzO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5odW1TY29yZVtpXVtqXSA9IGhzO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChib2FyZFtpXVtqXSA9PSBSLmNvbSkge1xuICAgICAgICAgICAgICAgICAgICAvLyDlr7nnlLXohJHmiZPliIbvvIznjqnlrrbmraTkvY3nva7liIbmlbDkuLowXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY29tU2NvcmVbaV1bal0gPSBzY29yZVBvaW50KHRoaXMsIGksIGosIFIuY29tKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5odW1TY29yZVtpXVtqXSA9IDA7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChib2FyZFtpXVtqXSA9PSBSLmh1bSkge1xuICAgICAgICAgICAgICAgICAgICAvLyDlr7nnjqnlrrbmiZPliIbvvIznlLXohJHkvY3nva7liIbmlbDkuLowXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaHVtU2NvcmVbaV1bal0gPSBzY29yZVBvaW50KHRoaXMsIGksIGosIFIuaHVtKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jb21TY29yZVtpXVtqXSA9IDA7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy/lj6rmm7TmlrDkuIDkuKrngrnpmYTov5HnmoTliIbmlbBcbiAgICAvLyDlj4Lop4EgZXZhbHVhdGUgcG9pbnQg5Lit55qE5Luj56CB77yM5Li65LqG5LyY5YyW5oCn6IO977yM5Zyo5pu05paw5YiG5pWw55qE5pe25YCZ5Y+v5Lul5oyH5a6a5Y+q5pu05paw5p+Q5LiA5Liq5pa55ZCR55qE5YiG5pWwXG4gICAgdXBkYXRlU2NvcmUgKHApIHtcbiAgICAgICAgdmFyIHJhZGl1cyA9IDQsXG4gICAgICAgICAgICBib2FyZCA9IHRoaXMuYm9hcmQsXG4gICAgICAgICAgICBzZWxmID0gdGhpcyxcbiAgICAgICAgICAgIGxlbiA9IHRoaXMuYm9hcmQubGVuZ3RoO1xuXG4gICAgICAgIGZ1bmN0aW9uIHVwZGF0ZSAoeCwgeSwgZGlyKSB7XG4gICAgICAgICAgICB2YXIgcm9sZSA9IHNlbGYuYm9hcmRbeF1beV07XG4gICAgICAgICAgICBpZiAocm9sZSAhPT0gUi5yZXZlcnNlKFIuY29tKSkge1xuICAgICAgICAgICAgICAgIHZhciBjcyA9IHNjb3JlUG9pbnQoc2VsZiwgeCwgeSwgUi5jb20sIGRpcik7XG4gICAgICAgICAgICAgICAgc2VsZi5jb21TY29yZVt4XVt5XSA9IGNzO1xuICAgICAgICAgICAgICAgIHN0YXRpc3RpYy50YWJsZVt4XVt5XSArPSBjcztcbiAgICAgICAgICAgIH0gZWxzZSBzZWxmLmNvbVNjb3JlW3hdW3ldID0gMDtcbiAgICAgICAgICAgIGlmIChyb2xlICE9PSBSLnJldmVyc2UoUi5odW0pKSB7XG4gICAgICAgICAgICAgICAgdmFyIGhzID0gc2NvcmVQb2ludChzZWxmLCB4LCB5LCBSLmh1bSwgZGlyKTtcbiAgICAgICAgICAgICAgICBzZWxmLmh1bVNjb3JlW3hdW3ldID0gaHM7XG4gICAgICAgICAgICAgICAgc3RhdGlzdGljLnRhYmxlW3hdW3ldICs9IGhzO1xuICAgICAgICAgICAgfSBlbHNlIHNlbGYuaHVtU2NvcmVbeF1beV0gPSAwO1xuICAgICAgICB9XG4gICAgICAgIC8vIOaXoOiuuuaYr+S4jeaYr+epuuS9jSDpg73pnIDopoHmm7TmlrBcbiAgICAgICAgLy8gLVxuICAgICAgICBmb3IgKHZhciBpID0gLXJhZGl1czsgaSA8PSByYWRpdXM7IGkrKykge1xuICAgICAgICAgICAgdmFyIHggPSBwWzBdLFxuICAgICAgICAgICAgICAgIHkgPSBwWzFdICsgaTtcbiAgICAgICAgICAgIGlmICh5IDwgMCkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoeSA+PSBsZW4pIGJyZWFrO1xuICAgICAgICAgICAgdXBkYXRlKHgsIHksIDApO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gfFxuICAgICAgICBmb3IgKHZhciBpID0gLXJhZGl1czsgaSA8PSByYWRpdXM7IGkrKykge1xuICAgICAgICAgICAgdmFyIHggPSBwWzBdICsgaSxcbiAgICAgICAgICAgICAgICB5ID0gcFsxXTtcbiAgICAgICAgICAgIGlmICh4IDwgMCkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoeCA+PSBsZW4pIGJyZWFrO1xuICAgICAgICAgICAgdXBkYXRlKHgsIHksIDEpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gXFxcbiAgICAgICAgZm9yICh2YXIgaSA9IC1yYWRpdXM7IGkgPD0gcmFkaXVzOyBpKyspIHtcbiAgICAgICAgICAgIHZhciB4ID0gcFswXSArIGksXG4gICAgICAgICAgICAgICAgeSA9IHBbMV0gKyBpO1xuICAgICAgICAgICAgaWYgKHggPCAwIHx8IHkgPCAwKSBjb250aW51ZTtcbiAgICAgICAgICAgIGlmICh4ID49IGxlbiB8fCB5ID49IGxlbikgYnJlYWs7XG4gICAgICAgICAgICB1cGRhdGUoeCwgeSwgMik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyAvXG4gICAgICAgIGZvciAodmFyIGkgPSAtcmFkaXVzOyBpIDw9IHJhZGl1czsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgeCA9IHBbMF0gKyBpLFxuICAgICAgICAgICAgICAgIHkgPSBwWzFdIC0gaTtcbiAgICAgICAgICAgIGlmICh4IDwgMCB8fCB5IDwgMCkgY29udGludWU7XG4gICAgICAgICAgICBpZiAoeCA+PSBsZW4gfHwgeSA+PSBsZW4pIGNvbnRpbnVlO1xuICAgICAgICAgICAgdXBkYXRlKHgsIHksIDMpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy/kuIvlrZBcbiAgICBwdXQgKHAsIHJvbGUpIHtcbiAgICAgICAgcC5yb2xlID0gcm9sZTtcbiAgICAgICAgdGhpcy5ib2FyZFtwWzBdXVtwWzFdXSA9IHJvbGU7XG4gICAgICAgIHRoaXMuem9icmlzdC5nbyhwWzBdLCBwWzFdLCByb2xlKTtcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZShwKTtcbiAgICAgICAgdGhpcy5hbGxTdGVwcy5wdXNoKHApO1xuICAgICAgICB0aGlzLmN1cnJlbnRTdGVwcy5wdXNoKHApO1xuICAgICAgICB0aGlzLnN0ZXBzVGFpbCA9IFtdO1xuICAgICAgICB0aGlzLmNvdW50Kys7XG4gICAgfVxuXG4gICAgLy8gLy/np7vpmaTmo4vlrZBcbiAgICByZW1vdmUgKHApIHtcbiAgICAgICAgdmFyIHIgPSB0aGlzLmJvYXJkW3BbMF1dW3BbMV1dO1xuICAgICAgICBjb25maWcuZGVidWcgJiYgY29uc29sZS5sb2coJ3JlbW92ZSBbJyArIHAgKyAnXScgKyAnICcgKyByKTtcbiAgICAgICAgdGhpcy56b2JyaXN0LmdvKHBbMF0sIHBbMV0sIHIpO1xuICAgICAgICB0aGlzLmJvYXJkW3BbMF1dW3BbMV1dID0gUi5lbXB0eTtcbiAgICAgICAgdGhpcy51cGRhdGVTY29yZShwKTtcbiAgICAgICAgdGhpcy5hbGxTdGVwcy5wb3AoKTtcbiAgICAgICAgdGhpcy5jdXJyZW50U3RlcHMucG9wKCk7XG4gICAgICAgIHRoaXMuY291bnQtLTtcbiAgICB9XG5cbiAgICAvLyAvL+aClOaji1xuICAgIC8vIGJhY2t3YXJkICgpIHtcbiAgICAvLyAgIGlmKHRoaXMuYWxsU3RlcHMubGVuZ3RoIDwgMikgcmV0dXJuXG4gICAgLy8gICB2YXIgaSA9MDtcbiAgICAvLyAgIHdoaWxlKGk8Mikge1xuICAgIC8vICAgICB2YXIgcyA9IHRoaXMuYWxsU3RlcHNbdGhpcy5hbGxTdGVwcy5sZW5ndGgtMV1cbiAgICAvLyAgICAgdGhpcy5yZW1vdmUocylcbiAgICAvLyAgICAgdGhpcy5zdGVwc1RhaWwucHVzaChzKVxuICAgIC8vICAgICBpKytcbiAgICAvLyAgIH1cbiAgICAvLyB9XG5cbiAgICAvLyAvL+WJjei/m1xuICAgIC8vIGZvcndhcmQgKCkge1xuICAgIC8vICAgaWYodGhpcy5zdGVwc1RhaWwubGVuZ3RoIDwgMikgcmV0dXJuXG4gICAgLy8gICB2YXIgaSA9MDtcbiAgICAvLyAgIHdoaWxlKGk8Mikge1xuICAgIC8vICAgICB2YXIgcyA9IHRoaXMuc3RlcHNUYWlsLnBvcCgpXG4gICAgLy8gICAgIHRoaXMucHV0KHMsIHMucm9sZSlcbiAgICAvLyAgICAgaSsrXG4gICAgLy8gICB9XG4gICAgLy8gfVxuXG4gICAgbG9nU3RlcHMgKCkge1xuICAgICAgICBjb25zb2xlLmxvZygnc3RlcHM6JyArIHRoaXMuYWxsU3RlcHMubWFwKGQgPT4gJ1snICsgZFswXSArICcsJyArIGRbMV0gKyAnXScpLmpvaW4oJywnKSk7XG4gICAgfVxuXG4gICAgLy/mo4vpnaLkvLDliIZcbiAgICAvL+i/memHjOWPqueul+W9k+WJjeWIhu+8jOiAjOS4jeaYr+WcqOepuuS9jeS4i+S4gOatpeS5i+WQjueahOWIhlxuICAgIGV2YWx1YXRlIChyb2xlKSB7XG4gICAgICAgIC8v6L+Z6YeM5Yqg5LqG57yT5a2Y77yM5L2G5piv5bm25rKh5pyJ5o+Q5Y2H6YCf5bqmXG4gICAgICAgIC8vIGlmKGNvbmZpZy5jYWNoZSAmJiB0aGlzLmV2YWx1YXRlQ2FjaGVbdGhpcy56b2JyaXN0LmNvZGVdKSByZXR1cm4gdGhpcy5ldmFsdWF0ZUNhY2hlW3RoaXMuem9icmlzdC5jb2RlXVxuXG4gICAgICAgIC8vIOi/memHjOmDveaYr+eUqOato+aVtOaVsOWIneWni+WMlueahO+8jOaJgOS7peWIneWni+WAvOaYrzBcbiAgICAgICAgdGhpcy5jb21NYXhTY29yZSA9IDA7XG4gICAgICAgIHRoaXMuaHVtTWF4U2NvcmUgPSAwO1xuXG4gICAgICAgIHZhciBib2FyZCA9IHRoaXMuYm9hcmQ7XG5cbiAgICAgICAgLy/pgY3ljoblh7rmnIDpq5jliIbvvIzlvIDplIDkuI3lpKdcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBib2FyZC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBib2FyZFtpXS5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgIGlmIChib2FyZFtpXVtqXSA9PSBSLmNvbSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmNvbU1heFNjb3JlICs9IGZpeFNjb3JlKHRoaXMuY29tU2NvcmVbaV1bal0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoYm9hcmRbaV1bal0gPT0gUi5odW0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5odW1NYXhTY29yZSArPSBmaXhTY29yZSh0aGlzLmh1bVNjb3JlW2ldW2pdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy8g5pyJ5Yay5Zub5bu25Ly45LqG77yM5LiN6ZyA6KaB5LiT6Zeo5aSE55CG5Yay5Zub5rS75LiJXG4gICAgICAgIC8vIOS4jei/h+i/memHjOWBmuS6hui/meS4gOatpe+8jOWPr+S7peWHj+WwkeeUteiEkeiDoeS5seWGsuWbm+eahOavm+eXhVxuICAgICAgICAvL3RoaXMuY29tTWF4U2NvcmUgPSBmaXhTY29yZSh0aGlzLmNvbU1heFNjb3JlKVxuICAgICAgICAvL3RoaXMuaHVtTWF4U2NvcmUgPSBmaXhTY29yZSh0aGlzLmh1bU1heFNjb3JlKVxuICAgICAgICB2YXIgcmVzdWx0ID0gKHJvbGUgPT0gUi5jb20gPyAxIDogLTEpICogKHRoaXMuY29tTWF4U2NvcmUgLSB0aGlzLmh1bU1heFNjb3JlKTtcbiAgICAgICAgLy8gaWYgKGNvbmZpZy5jYWNoZSkgdGhpcy5ldmFsdWF0ZUNhY2hlW3RoaXMuem9icmlzdC5jb2RlXSA9IHJlc3VsdFxuXG4gICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgfVxuXG4gICAgLy/lkK/lj5Hlh73mlbBcbiAgICAvKlxuICAgICAqIOWPmOmHj3N0YXJCcmVhZOeahOeUqOmAlOaYr+eUqOadpei/m+ihjOexs+WtkOiuoeeul1xuICAgICAqIOaJgOiwk+exs+WtkOiuoeeul++8jOWPquaYr++8jOWmguaenOesrOS4gOatpeWwneivleS6huS4gOS4quS9jee9rkHvvIzpgqPkuYjmjqXkuIvmnaXlsJ3or5XnmoTkvY3nva7mnInkuKTnp43mg4XlhrXvvJpcbiAgICAgKiAxOiDlpKfkuo7nrYnkuo7mtLvkuInnmoTkvY3nva5cbiAgICAgKiAyOiDlnKhB55qE57Gz5a2Q5L2N572u5LiKXG4gICAgICog5rOo5oSP5Y+q5pyJ5a+55bCP5LqO5rS75LiJ55qE5qOL5omN6L+b6KGMc3RhclNwcmVhZOS8mOWMllxuICAgICAqL1xuXG4gICAgLypcbiAgICAgKiBnZW4g5Ye95pWw55qE5o6S5bqP5piv6Z2e5bi46YeN6KaB55qE77yM5Zug5Li65aW955qE5o6S5bqP6IO95p6B5aSn5o+Q5Y2HQULliarmnp3nmoTmlYjnjofjgIJcbiAgICAgKiDogIzlr7nnu5PmnpznmoTmjpLluo/vvIzmmK/opoHmoLnmja5yb2xl5p2l55qEXG4gICAgICovXG5cbiAgICBsb2cgKCkge1xuICAgICAgICBjb25maWcubG9nICYmIGNvbnNvbGUubG9nKCdzdGFyOiAnICsgKChjb3VudCAvIHRvdGFsKSAqIDEwMCkudG9GaXhlZCgyKSArICclLCAnICsgY291bnQgKyAnLycgKyB0b3RhbCk7XG4gICAgfVxuICAgIGdlbiAocm9sZSwgb25seVRocmVlcywgc3RhclNwcmVhZCkge1xuICAgICAgICBpZiAodGhpcy5jb3VudCA8PSAwKSByZXR1cm4gWzcsIDddO1xuICAgICAgICB2YXIgZml2ZXMgPSBbXTtcbiAgICAgICAgdmFyIGNvbWZvdXJzID0gW107XG4gICAgICAgIHZhciBodW1mb3VycyA9IFtdO1xuICAgICAgICB2YXIgY29tYmxvY2tlZGZvdXJzID0gW107XG4gICAgICAgIHZhciBodW1ibG9ja2VkZm91cnMgPSBbXTtcbiAgICAgICAgdmFyIGNvbXR3b3RocmVlcyA9IFtdO1xuICAgICAgICB2YXIgaHVtdHdvdGhyZWVzID0gW107XG4gICAgICAgIHZhciBjb210aHJlZXMgPSBbXTtcbiAgICAgICAgdmFyIGh1bXRocmVlcyA9IFtdO1xuICAgICAgICB2YXIgY29tdHdvcyA9IFtdO1xuICAgICAgICB2YXIgaHVtdHdvcyA9IFtdO1xuICAgICAgICB2YXIgbmVpZ2hib3JzID0gW107XG5cbiAgICAgICAgdmFyIGJvYXJkID0gdGhpcy5ib2FyZDtcbiAgICAgICAgdmFyIHJldmVyc2VSb2xlID0gUi5yZXZlcnNlKHJvbGUpO1xuICAgICAgICAvLyDmib7liLDlj4zmlrnnmoTmnIDlkI7ov5vmlLvngrlcbiAgICAgICAgY29uc3QgYXR0YWNrUG9pbnRzID0gW107IC8vIOi/m+aUu+eCuVxuICAgICAgICBjb25zdCBkZWZlbmRQb2ludHMgPSBbXTsgLy8g6Ziy5a6I54K5XG5cbiAgICAgICAgLy8g6buY6K6k5oOF5Ya15LiLIOaIkeS7rOmBjeWOhuaVtOS4quaji+ebmOOAguS9huaYr+WcqOW8gOWQr3N0YXLmqKHlvI/kuIvvvIzmiJHku6zpgY3ljobnmoTojIPlm7TlsLHkvJrlsI/lvojlpJpcbiAgICAgICAgLy8g5Y+q6ZyA6KaB6YGN5Y6G5Lul5Lik5Liq54K55Li65Lit5b+D5q2j5pa55b2i44CCXG4gICAgICAgIC8vIOazqOaEj+mZpOmdnuS4k+mXqOWkhOeQhumHjeWPoOWMuuWfn++8jOWQpuWImeS4jeimgeaKiuS4pOS4quato+aWueW9ouWIhuW8gOeul++8jOWboOS4uuS4gOiIrOaDheWGteS4i+i/meS4pOS4quato+aWueW9ouS8muacieebuOW9k+Wkp+eahOmHjeWPoOmdouenr++8jOWIq+mHjeWkjeiuoeeul+S6hlxuICAgICAgICBpZiAoc3RhclNwcmVhZCAmJiBjb25maWcuc3Rhcikge1xuICAgICAgICAgICAgdmFyIGkgPSB0aGlzLmN1cnJlbnRTdGVwcy5sZW5ndGggLSAxO1xuICAgICAgICAgICAgd2hpbGUgKGkgPj0gMCkge1xuICAgICAgICAgICAgICAgIHZhciBwID0gdGhpcy5jdXJyZW50U3RlcHNbaV07XG4gICAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgICAgICAocmV2ZXJzZVJvbGUgPT09IFIuY29tICYmIHAuc2NvcmVDb20gPj0gUy5USFJFRSkgfHxcbiAgICAgICAgICAgICAgICAgICAgKHJldmVyc2VSb2xlID09PSBSLmh1bSAmJiBwLnNjb3JlSHVtID49IFMuVEhSRUUpXG4gICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgIGRlZmVuZFBvaW50cy5wdXNoKHApO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaSAtPSAyO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB2YXIgaSA9IHRoaXMuY3VycmVudFN0ZXBzLmxlbmd0aCAtIDI7XG4gICAgICAgICAgICB3aGlsZSAoaSA+PSAwKSB7XG4gICAgICAgICAgICAgICAgdmFyIHAgPSB0aGlzLmN1cnJlbnRTdGVwc1tpXTtcbiAgICAgICAgICAgICAgICBpZiAoKHJvbGUgPT09IFIuY29tICYmIHAuc2NvcmVDb20gPj0gUy5USFJFRSkgfHwgKHJvbGUgPT09IFIuaHVtICYmIHAuc2NvcmVIdW0gPj0gUy5USFJFRSkpIHtcbiAgICAgICAgICAgICAgICAgICAgYXR0YWNrUG9pbnRzLnB1c2gocCk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpIC09IDI7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICghYXR0YWNrUG9pbnRzLmxlbmd0aClcbiAgICAgICAgICAgICAgICBhdHRhY2tQb2ludHMucHVzaCh0aGlzLmN1cnJlbnRTdGVwc1swXS5yb2xlID09PSByb2xlID8gdGhpcy5jdXJyZW50U3RlcHNbMF0gOiB0aGlzLmN1cnJlbnRTdGVwc1sxXSk7XG4gICAgICAgICAgICBpZiAoIWRlZmVuZFBvaW50cy5sZW5ndGgpXG4gICAgICAgICAgICAgICAgZGVmZW5kUG9pbnRzLnB1c2goXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFN0ZXBzWzBdLnJvbGUgPT09IHJldmVyc2VSb2xlID8gdGhpcy5jdXJyZW50U3RlcHNbMF0gOiB0aGlzLmN1cnJlbnRTdGVwc1sxXVxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IGJvYXJkLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IGJvYXJkLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgICAgaWYgKGJvYXJkW2ldW2pdID09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuYWxsU3RlcHMubGVuZ3RoIDwgNikge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCF0aGlzLmhhc05laWdoYm9yKGksIGosIDEsIDEpKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmICghdGhpcy5oYXNOZWlnaGJvcihpLCBqLCAyLCAyKSkgY29udGludWU7XG5cbiAgICAgICAgICAgICAgICAgICAgdmFyIHNjb3JlSHVtID0gdGhpcy5odW1TY29yZVtpXVtqXTtcbiAgICAgICAgICAgICAgICAgICAgdmFyIHNjb3JlQ29tID0gdGhpcy5jb21TY29yZVtpXVtqXTtcbiAgICAgICAgICAgICAgICAgICAgdmFyIG1heFNjb3JlID0gTWF0aC5tYXgoc2NvcmVDb20sIHNjb3JlSHVtKTtcblxuICAgICAgICAgICAgICAgICAgICBpZiAob25seVRocmVlcyAmJiBtYXhTY29yZSA8IFMuVEhSRUUpIGNvbnRpbnVlO1xuXG4gICAgICAgICAgICAgICAgICAgIHZhciBwOiBhbnkgPSBbaSwgal07XG4gICAgICAgICAgICAgICAgICAgIHAuc2NvcmVIdW0gPSBzY29yZUh1bTtcbiAgICAgICAgICAgICAgICAgICAgcC5zY29yZUNvbSA9IHNjb3JlQ29tO1xuICAgICAgICAgICAgICAgICAgICBwLnNjb3JlID0gbWF4U2NvcmU7XG4gICAgICAgICAgICAgICAgICAgIHAucm9sZSA9IHJvbGU7XG5cbiAgICAgICAgICAgICAgICAgICAgdG90YWwrKztcbiAgICAgICAgICAgICAgICAgICAgLyog5Y+M5pif5bu25Ly477yM5Lul5o+Q5Y2H5oCn6IO9XG4gICAgICAgICAgICAgICAgICAgICAqIOaAnei3r++8muavj+asoeS4i+eahOWtkO+8jOWPquWPr+iDveaYr+iHquW3sei/m+aUu++8jOaIluiAhemYsuWuiOWvuemdou+8iOS5n+WwseaYr+Wvuemdoui/m+aUu+eCue+8iVxuICAgICAgICAgICAgICAgICAgICAgKiDmiJHku6zlgYflrprku7vkvZXml7blgJnvvIznu53lpKflpJrmlbDmg4XlhrXkuIvov5vmlLvnmoTot6/nur/pg73lj6/ku6XmjInmrKHluo/ov57ln47kuIDmnaHmipjnur/vvIzpgqPkuYjmr4/mrKHmr4/kuIDkuKrlrZDvvIzkuIDlrprpg73mmK/lnKjkuIrkuIDkuKrlt7Hmlrnmo4vlrZDnmoTlhavkuKrmlrnlkJHkuYvkuIDjgIJcbiAgICAgICAgICAgICAgICAgICAgICog5Zug5Li65pei5Y+v6IO96Ieq5bex6L+b5pS777yM5Lmf5Y+v6IO96Ziy5a6I5a+56Z2i77yM5omA5Lul5piv5pyA5ZCO5Lik5Liq5a2Q55qE57Gz5a2Q5pa55ZCR5LiKXG4gICAgICAgICAgICAgICAgICAgICAqIOmCo+S5iOaegeWwkeaVsOaDheWGte+8jOi/m+aUu+i3r+e6v+aXoOazlei/nuaIkOS4gOadoeaKmOe6v+WRoj/lvojnroDljZXvvIzmiJHku6zlr7nliY3lj4zmlrnkuKTmraXkuI3kvZxzdGFy6ZmQ5Yi25bCx5aW977yM6L+Z5qC35Y+v5LulIOWFvOWuueS4gOadoeaKmOe6v+S4remXtOS8uOWHuuS4gOauteeahOaDheWGtVxuICAgICAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICAgICAgaWYgKHN0YXJTcHJlYWQgJiYgY29uZmlnLnN0YXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciByb2xlU2NvcmUgPSByb2xlID09PSBSLmNvbSA/IHAuc2NvcmVDb20gOiBwLnNjb3JlSHVtO1xuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGRlUm9sZVNjb3JlID0gcm9sZSA9PT0gUi5jb20gPyBwLnNjb3JlSHVtIDogcC5zY29yZUNvbTtcblxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG1heFNjb3JlID49IFMuRk9VUikge1xuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXhTY29yZSA+PSBTLkJMT0NLRURfRk9VUiAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXJUbyh0aGlzLmN1cnJlbnRTdGVwc1t0aGlzLmN1cnJlbnRTdGVwcy5sZW5ndGggLSAxXSwgJycpXG4gICAgICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvL3N0YXIg6Lev5b6E5LiN5piv5b6I5YeG77yM5omA5Lul6ICD6JmR5Yay5Zub6Ziy5a6I5a+55omL5pyA5ZCO5LiA5q2l55qE5qOLXG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHN0YXJUbyhwLCBhdHRhY2tQb2ludHMpIHx8IHN0YXJUbyhwLCBkZWZlbmRQb2ludHMpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvdW50Kys7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBpZiAoc2NvcmVDb20gPj0gUy5GSVZFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL+WFiOeci+eUteiEkeiDveS4jeiDvei/nuaIkDVcbiAgICAgICAgICAgICAgICAgICAgICAgIGZpdmVzLnB1c2gocCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoc2NvcmVIdW0gPj0gUy5GSVZFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL+WGjeeci+eOqeWutuiDveS4jeiDvei/nuaIkDVcbiAgICAgICAgICAgICAgICAgICAgICAgIC8v5Yir5oCl552A6L+U5Zue77yM5Zug5Li66YGN5Y6G6L+Y5rKh5a6M5oiQ77yM6K+05LiN5a6a55S16ISR6Ieq5bex6IO95oiQ5LqU44CCXG4gICAgICAgICAgICAgICAgICAgICAgICBmaXZlcy5wdXNoKHApO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNjb3JlQ29tID49IFMuRk9VUikge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29tZm91cnMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChzY29yZUh1bSA+PSBTLkZPVVIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGh1bWZvdXJzLnB1c2gocCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoc2NvcmVDb20gPj0gUy5CTE9DS0VEX0ZPVVIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbWJsb2NrZWRmb3Vycy5wdXNoKHApO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNjb3JlSHVtID49IFMuQkxPQ0tFRF9GT1VSKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBodW1ibG9ja2VkZm91cnMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChzY29yZUNvbSA+PSAyICogUy5USFJFRSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgLy/og73miJDlj4zkuInkuZ/ooYxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXR3b3RocmVlcy5wdXNoKHApO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNjb3JlSHVtID49IDIgKiBTLlRIUkVFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBodW10d290aHJlZXMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChzY29yZUNvbSA+PSBTLlRIUkVFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb210aHJlZXMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChzY29yZUh1bSA+PSBTLlRIUkVFKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBodW10aHJlZXMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChzY29yZUNvbSA+PSBTLlRXTykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29tdHdvcy51bnNoaWZ0KHApO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNjb3JlSHVtID49IFMuVFdPKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBodW10d29zLnVuc2hpZnQocCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSBuZWlnaGJvcnMucHVzaChwKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvL+WmguaenOaIkOS6lO+8jOaYr+W/headgOaji++8jOebtOaOpei/lOWbnlxuICAgICAgICBpZiAoZml2ZXMubGVuZ3RoKSByZXR1cm4gZml2ZXM7XG5cbiAgICAgICAgLy8g6Ieq5bex6IO95rS75Zub77yM5YiZ55u05o6l5rS75Zub77yM5LiN6ICD6JmR5Yay5ZubXG4gICAgICAgIGlmIChyb2xlID09PSBSLmNvbSAmJiBjb21mb3Vycy5sZW5ndGgpIHJldHVybiBjb21mb3VycztcbiAgICAgICAgaWYgKHJvbGUgPT09IFIuaHVtICYmIGh1bWZvdXJzLmxlbmd0aCkgcmV0dXJuIGh1bWZvdXJzO1xuXG4gICAgICAgIC8vIOWvuemdouaciea0u+Wbm+WGsuWbm++8jOiHquW3seWGsuWbm+mDveayoe+8jOWImeWPquiAg+iZkeWvuemdoua0u+WbmyDvvIjmraTml7blr7npnaLlhrLlm5vlsLHkuI3nlKjogIPomZHkuoYpXG5cbiAgICAgICAgaWYgKHJvbGUgPT09IFIuY29tICYmIGh1bWZvdXJzLmxlbmd0aCAmJiAhY29tYmxvY2tlZGZvdXJzLmxlbmd0aCkgcmV0dXJuIGh1bWZvdXJzO1xuICAgICAgICBpZiAocm9sZSA9PT0gUi5odW0gJiYgY29tZm91cnMubGVuZ3RoICYmICFodW1ibG9ja2VkZm91cnMubGVuZ3RoKSByZXR1cm4gY29tZm91cnM7XG5cbiAgICAgICAgLy8g5a+56Z2i5pyJ5rS75Zub6Ieq5bex5pyJ5Yay5Zub77yM5YiZ6YO96ICD6JmR5LiLXG4gICAgICAgIHZhciBmb3VycyA9IHJvbGUgPT09IFIuY29tID8gY29tZm91cnMuY29uY2F0KGh1bWZvdXJzKSA6IGh1bWZvdXJzLmNvbmNhdChjb21mb3Vycyk7XG4gICAgICAgIHZhciBibG9ja2VkZm91cnMgPVxuICAgICAgICAgICAgcm9sZSA9PT0gUi5jb20gPyBjb21ibG9ja2VkZm91cnMuY29uY2F0KGh1bWJsb2NrZWRmb3VycykgOiBodW1ibG9ja2VkZm91cnMuY29uY2F0KGNvbWJsb2NrZWRmb3Vycyk7XG4gICAgICAgIGlmIChmb3Vycy5sZW5ndGgpIHJldHVybiBmb3Vycy5jb25jYXQoYmxvY2tlZGZvdXJzKTtcblxuICAgICAgICB2YXIgcmVzdWx0ID0gW107XG4gICAgICAgIGlmIChyb2xlID09PSBSLmNvbSkge1xuICAgICAgICAgICAgcmVzdWx0ID0gY29tdHdvdGhyZWVzXG4gICAgICAgICAgICAgICAgLmNvbmNhdChodW10d290aHJlZXMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChjb21ibG9ja2VkZm91cnMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChodW1ibG9ja2VkZm91cnMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChjb210aHJlZXMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChodW10aHJlZXMpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyb2xlID09PSBSLmh1bSkge1xuICAgICAgICAgICAgcmVzdWx0ID0gaHVtdHdvdGhyZWVzXG4gICAgICAgICAgICAgICAgLmNvbmNhdChjb210d290aHJlZXMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChodW1ibG9ja2VkZm91cnMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChjb21ibG9ja2VkZm91cnMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChodW10aHJlZXMpXG4gICAgICAgICAgICAgICAgLmNvbmNhdChjb210aHJlZXMpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gcmVzdWx0LnNvcnQoZnVuY3Rpb24oYSwgYikgeyByZXR1cm4gYi5zY29yZSAtIGEuc2NvcmUgfSlcblxuICAgICAgICAvL+WPjOS4ieW+iOeJueauiu+8jOWboOS4uuiDveW9ouaIkOWPjOS4ieeahOS4jeS4gOWumuavlOS4gOS4qua0u+S4ieW8ulxuICAgICAgICBpZiAoY29tdHdvdGhyZWVzLmxlbmd0aCB8fCBodW10d290aHJlZXMubGVuZ3RoKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8g5Y+q6L+U5Zue5aSn5LqO562J5LqO5rS75LiJ55qE5qOLXG4gICAgICAgIGlmIChvbmx5VGhyZWVzKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICB9XG5cbiAgICAgICAgdmFyIHR3b3M7XG4gICAgICAgIGlmIChyb2xlID09PSBSLmNvbSkgdHdvcyA9IGNvbXR3b3MuY29uY2F0KGh1bXR3b3MpO1xuICAgICAgICBlbHNlIHR3b3MgPSBodW10d29zLmNvbmNhdChjb210d29zKTtcblxuICAgICAgICB0d29zLnNvcnQoZnVuY3Rpb24gKGEsIGIpIHtcbiAgICAgICAgICAgIHJldHVybiBiLnNjb3JlIC0gYS5zY29yZTtcbiAgICAgICAgfSk7XG4gICAgICAgIHJlc3VsdCA9IHJlc3VsdC5jb25jYXQodHdvcy5sZW5ndGggPyB0d29zIDogbmVpZ2hib3JzKTtcblxuICAgICAgICAvL+i/meenjeWIhuaVsOS9jueahO+8jOWwseS4jeeUqOWFqOmDqOiuoeeul+S6hlxuICAgICAgICBpZiAocmVzdWx0Lmxlbmd0aCA+IGNvbmZpZy5jb3VudExpbWl0KSB7XG4gICAgICAgICAgICByZXR1cm4gcmVzdWx0LnNsaWNlKDAsIGNvbmZpZy5jb3VudExpbWl0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgfVxuXG4gICAgaGFzTmVpZ2hib3IgKHgsIHksIGRpc3RhbmNlLCBjb3VudCkge1xuICAgICAgICB2YXIgYm9hcmQgPSB0aGlzLmJvYXJkO1xuICAgICAgICB2YXIgbGVuID0gYm9hcmQubGVuZ3RoO1xuICAgICAgICB2YXIgc3RhcnRYID0geCAtIGRpc3RhbmNlO1xuICAgICAgICB2YXIgZW5kWCA9IHggKyBkaXN0YW5jZTtcbiAgICAgICAgdmFyIHN0YXJ0WSA9IHkgLSBkaXN0YW5jZTtcbiAgICAgICAgdmFyIGVuZFkgPSB5ICsgZGlzdGFuY2U7XG4gICAgICAgIGZvciAodmFyIGkgPSBzdGFydFg7IGkgPD0gZW5kWDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoaSA8IDAgfHwgaSA+PSBsZW4pIGNvbnRpbnVlO1xuICAgICAgICAgICAgZm9yICh2YXIgaiA9IHN0YXJ0WTsgaiA8PSBlbmRZOyBqKyspIHtcbiAgICAgICAgICAgICAgICBpZiAoaiA8IDAgfHwgaiA+PSBsZW4pIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIGlmIChpID09IHggJiYgaiA9PSB5KSBjb250aW51ZTtcbiAgICAgICAgICAgICAgICBpZiAoYm9hcmRbaV1bal0gIT0gUi5lbXB0eSkge1xuICAgICAgICAgICAgICAgICAgICBjb3VudC0tO1xuICAgICAgICAgICAgICAgICAgICBpZiAoY291bnQgPD0gMCkgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0b1N0cmluZyAoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmJvYXJkXG4gICAgICAgICAgICAubWFwKGZ1bmN0aW9uIChkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGQuam9pbignLCcpO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5qb2luKCdcXG4nKTtcbiAgICB9XG59XG5cbnZhciBib2FyZCA9IG5ldyBCb2FyZCgpO1xuXG5leHBvcnQgZGVmYXVsdCBib2FyZDtcbiJdfQ==
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/xoxo.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c6a8do41nFAo7pLEnpW5bp7', 'xoxo');
// Script/xoxo.ts

"use strict";
/** @format */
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
var color_1 = require("./color");
var data_1 = require("./data");
var util_1 = require("./util");
var ai_1 = require("./AI/ai");
var res_1 = require("./res");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var xoxoClass = /** @class */ (function (_super) {
    __extends(xoxoClass, _super);
    function xoxoClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.chessContentNode = null;
        _this.toast_Node = null;
        _this.chess_Prefab = null;
        _this.line_Prefab = null;
        _this.border_Prefab = null;
        _this.djszi_Label = null;
        _this.djshong_Label = null;
        _this.breatheMask_Node = null;
        _this.startMy_Node = null;
        _this.startOther_Node = null;
        _this.result_Node = null;
        _this.over_Node = null;
        _this.border_Node = null;
        return _this;
    }
    // onLoad () {}
    xoxoClass.prototype.start = function () {
        var _this = this;
        // 初始化棋格宽度
        var contentWidth = this.chessContentNode.width;
        this.chessContentNode.height = contentWidth;
        data_1.xoxoGameData.boxWidth = ~~(contentWidth / data_1.xoxoGameData.gridLength);
        this.colorClass = this.getComponent(color_1.default);
        this.dzlight_Node = this.colorClass.dzlight_Node;
        this.leftHd_Node = this.colorClass.headleft_Node;
        this.rightHd_Node = this.colorClass.headright_Node;
        // 初始化
        this.init();
        // 棋盘点击事件
        this.chessContentNode.on("touchend", function (e) {
            _this.addChessEvent(e);
        }, this);
    };
    // 倒计时
    xoxoClass.prototype.djsEvent = function () {
        this.schedule(this.djsCallBack, 1);
    };
    xoxoClass.prototype.djsCallBack = function () {
        this.djsNum--;
        if (this.djsNum <= 0) {
            if (data_1.xoxoGameData.bMyTurn) {
                // 对方赢
                this.result(2);
                console.log("倒计时结束，对方赢了");
            }
            else {
                // 自己赢
                this.result(1);
                console.log("倒计时结束，我赢了");
            }
        }
        if (this.djsNum > 0) {
            this.djszi_Label.string = this.djsNum.toString();
            this.djshong_Label.string = this.djsNum.toString();
            if (this.djsNum <= 5 && data_1.xoxoGameData.bMyTurn) {
                this.djszi_Label.node.active = false;
                this.djshong_Label.node.active = true;
                // AudioManager.getIns().playBundleEffect("resources/Audio/djs");
                this.breatheMask_Node.active = true;
                this.breatheMask_Node.opacity = 0;
                cc.tween(this.breatheMask_Node)
                    .to(1, { opacity: 255 }, { easing: "sineOut" })
                    .reverseTime()
                    .repeatForever()
                    .start();
            }
            else {
                this.djszi_Label.node.active = true;
                this.djshong_Label.node.active = false;
            }
        }
        else {
            this.djszi_Label.string = "0";
            this.djshong_Label.string = "0";
            this.breatheMask_Node.active = false;
            this.canClick = false;
        }
    };
    // 绘画棋子
    xoxoClass.prototype.drawChess = function (data) {
        var _this = this;
        this.djsNum = data_1.xoxoGameData.djsNum;
        var row = data.row, col = data.col;
        // 添加棋子
        var chess = cc.instantiate(this.chess_Prefab);
        chess.x = data_1.xoxoGameData.positions[row][col].x;
        chess.y = data_1.xoxoGameData.positions[row][col].y;
        if (data_1.xoxoGameData.gridLength === 13) {
            chess.scale = 0.85;
        }
        this.chessContentNode.addChild(chess);
        this.colorClass.chessAni(chess);
        if (data_1.xoxoGameData.bMyTurn) {
            data_1.xoxoGameData.chessArrNum[row][col] = 1;
        }
        else {
            data_1.xoxoGameData.chessArrNum[row][col] = 2;
        }
        var isWin = this.isWin(row, col);
        data_1.xoxoGameData.bMyTurn = !data_1.xoxoGameData.bMyTurn;
        if (isWin)
            return;
        // 延时
        this.scheduleOnce(function () {
            _this.dzAni();
            _this.scheduleOnce(function () {
                _this.colorClass.dzAni();
            }, 0.1);
            _this.showBorder(row, col);
            _this.canClick = true;
        }, 0.6);
        // 机器人下棋
        if (!data_1.xoxoGameData.bMyTurn) {
            this.canClick = false;
            this.scheduleOnce(function () {
                var location = ai_1.default.turn(row, col);
                var r = location[0];
                var c = location[1];
                _this.scheduleOnce(function () {
                    _this.drawChess({ row: r, col: c });
                }, 0.3);
            }, 1.2);
        }
    };
    // 点击添加棋子
    xoxoClass.prototype.addChessEvent = function (e) {
        var point = this.chessContentNode.convertToNodeSpaceAR(e.getLocation());
        var row = ~~(point.y / data_1.xoxoGameData.boxWidth);
        var col = ~~(point.x / data_1.xoxoGameData.boxWidth);
        // 判断是否空格子
        if (data_1.xoxoGameData.chessArrNum[row][col] === 0 && this.djsNum > 0) {
            if (data_1.xoxoGameData.bMyTurn && this.canClick) {
                this.canClick = false;
                this.breatheMask_Node.active = false;
                this.drawChess({ row: row, col: col });
            }
            else {
                this.toast_Node.active = true;
                this.toast_Node.getChildByName("msg").getComponent(cc.Label).string =
                    "请等待您的对手落子";
                this.toast_Node.opacity = 255;
                cc.tween(this.toast_Node)
                    .to(0.8, { opacity: 0 }, { easing: "quartIn" })
                    .start();
            }
        }
    };
    xoxoClass.prototype.showBorder = function (row, col) {
        // 显示最新下的子的框
        if (this.border_Node) {
            this.border_Node.destroy();
        }
        this.border_Node = cc.instantiate(this.border_Prefab);
        this.border_Node.width = data_1.xoxoGameData.boxWidth;
        this.border_Node.height = data_1.xoxoGameData.boxWidth;
        this.border_Node.x = data_1.xoxoGameData.positions[row][col].x;
        this.border_Node.y = data_1.xoxoGameData.positions[row][col].y;
        this.border_Node.opacity = 0;
        this.chessContentNode.addChild(this.border_Node);
        this.colorClass.borderColor(this.border_Node);
        cc.tween(this.border_Node)
            .to(1, { opacity: 255 }, { easing: "elasticOut" })
            .start();
        // AudioManager.getIns().playBundleEffect("resources/Audio/changeturn");
    };
    xoxoClass.prototype.dzAni = function () {
        if (!data_1.xoxoGameData.bMyTurn) {
            cc.tween(this.dzlight_Node)
                .to(0.5, { x: this.rightHd_Node.x }, { easing: "cubicOut" })
                .start();
        }
        else {
            cc.tween(this.dzlight_Node)
                .to(0.5, { x: this.leftHd_Node.x }, { easing: "cubicOut" })
                .start();
        }
    };
    xoxoClass.prototype.isWin = function (row, col) {
        var _this = this;
        // 判断胜利
        if (util_1.xoxoGameUtil.isWin(row, col)) {
            this.canClick = false;
            // AudioManager.getIns().playBundleEffect("resources/Audio/wuzi");
            var line_1 = cc.instantiate(this.line_Prefab);
            line_1.x =
                data_1.xoxoGameData.positions[data_1.xoxoGameData.winPoint[0]][data_1.xoxoGameData.winPoint[1]].x;
            line_1.y =
                data_1.xoxoGameData.positions[data_1.xoxoGameData.winPoint[0]][data_1.xoxoGameData.winPoint[1]].y;
            if (data_1.xoxoGameData.gridLength === 13) {
                line_1.scale = 0.85;
            }
            this.scheduleOnce(function () {
                _this.chessContentNode.addChild(line_1);
                _this.colorClass.lineAni(line_1);
            }, 1);
            if (data_1.xoxoGameData.bMyTurn) {
                // 我赢
                this.result(1);
                console.log("我赢了");
            }
            else {
                // 对方赢
                console.log("我输了");
                this.result(2);
            }
            return true;
        }
        else {
            // 没棋子下，和棋
            var locations = util_1.xoxoGameUtil.getEmptyLocations(0);
            if (locations.length === 0) {
                console.log("和棋");
                this.result(3);
                return true;
            }
        }
    };
    xoxoClass.prototype.result = function (num) {
        var _this = this;
        this.unschedule(this.djsCallBack);
        this.scheduleOnce(function () {
            _this.result_Node.active = true;
            var sk = _this.result_Node
                .getChildByName("result")
                .getComponent(sp.Skeleton);
            var title = _this.over_Node.getChildByName("title");
            if (num === 1) {
                sk.setAnimation(0, "animation1", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_sl");
                // AudioManager.getIns().playBundleEffect('resources/Audio/v');
            }
            else if (num === 2) {
                sk.setAnimation(0, "animation2", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_sb");
                // AudioManager.getIns().playBundleEffect('resources/Audio/f');
            }
            else {
                sk.setAnimation(0, "animation3", false);
                res_1.resManager.setImg(title, "/images/common_result_ui_title_pj");
                // AudioManager.getIns().playBundleEffect('resources/Audio/p');
            }
            _this.scheduleOnce(function () {
                _this.result_Node.active = false;
                _this.over_Node.active = true;
            }, 2);
        }, 2.5);
    };
    xoxoClass.prototype.again = function () {
        this.init();
    };
    xoxoClass.prototype.init = function () {
        this.initData();
        this.initState();
        this.djsEvent();
        this.node.getComponent(color_1.default).initColor();
    };
    // 初始化组件状态
    xoxoClass.prototype.initState = function () {
        var _this = this;
        this.chessContentNode.removeAllChildren();
        this.over_Node.active = false;
        this.breatheMask_Node.active = false;
        this.canClick = true;
        this.toast_Node.active = false;
        this.toast_Node.opacity = 255;
        this.djszi_Label.node.active = true;
        this.djshong_Label.node.active = false;
        // 底座
        if (data_1.xoxoGameData.bMyTurn) {
            this.dzlight_Node.x = this.leftHd_Node.x;
            this.startMy_Node.active = true;
            this.startMy_Node.opacity = 0;
            cc.tween(this.startMy_Node)
                .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
                .to(0.5, { opacity: 0 }, { easing: "quartIn" })
                .start();
        }
        else {
            this.dzlight_Node.x = this.rightHd_Node.x;
            this.canClick = false;
            this.startOther_Node.active = true;
            this.startOther_Node.opacity = 0;
            cc.tween(this.startOther_Node)
                .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
                .to(0.5, { opacity: 0 }, { easing: "quartIn" })
                .start();
            this.scheduleOnce(function () {
                _this.drawChess({ row: 6, col: 6 });
                ai_1.default.set(6, 6, 2);
            }, 2);
        }
    };
    // 初始化数据
    xoxoClass.prototype.initData = function () {
        ai_1.default.start();
        this.djsNum = data_1.xoxoGameData.djsNum;
        if (localStorage.getItem("myFirst") == "1") {
            data_1.xoxoGameData.bMyTurn = true;
            localStorage.setItem("myFirst", "2");
        }
        else {
            data_1.xoxoGameData.bMyTurn = false;
            localStorage.setItem("myFirst", "1");
        }
        // xoxoGameData.bMyTurn = !!xoxoGameUtil.randomNum(0, 1);
        if (data_1.xoxoGameData.bMyTurn)
            console.log("由我开局");
        data_1.xoxoGameData.colorLeft = util_1.xoxoGameUtil.randomNum(0, 4);
        var colorarr = [0, 1, 2, 3, 4];
        colorarr.splice(data_1.xoxoGameData.colorLeft, 1);
        data_1.xoxoGameData.colorRight = colorarr[util_1.xoxoGameUtil.randomNum(0, 3)];
        // 确定我是o还是x 0: o
        data_1.xoxoGameData.myType = util_1.xoxoGameUtil.randomNum(0, 1);
        data_1.xoxoGameData.positions = [];
        data_1.xoxoGameData.chessArrNum = [];
        // i: 行 j: 列
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            data_1.xoxoGameData.positions.push([]);
            data_1.xoxoGameData.chessArrNum.push([]);
            for (var j = 0; j < data_1.xoxoGameData.gridLength; j++) {
                var x = ~~(data_1.xoxoGameData.boxWidth * (j + 0.55));
                var y = ~~(data_1.xoxoGameData.boxWidth * (i + 0.55));
                data_1.xoxoGameData.positions[i][j] = { x: x, y: y };
                data_1.xoxoGameData.chessArrNum[i][j] = 0;
            }
        }
    };
    __decorate([
        property({ tooltip: "棋盘", type: cc.Node })
    ], xoxoClass.prototype, "chessContentNode", void 0);
    __decorate([
        property({ tooltip: "toast", type: cc.Node })
    ], xoxoClass.prototype, "toast_Node", void 0);
    __decorate([
        property({ tooltip: "棋子预制体", type: cc.Prefab })
    ], xoxoClass.prototype, "chess_Prefab", void 0);
    __decorate([
        property({ tooltip: "五子连线预制体", type: cc.Prefab })
    ], xoxoClass.prototype, "line_Prefab", void 0);
    __decorate([
        property({ tooltip: "边框", type: cc.Prefab })
    ], xoxoClass.prototype, "border_Prefab", void 0);
    __decorate([
        property({ tooltip: "倒计时紫色", type: cc.Label })
    ], xoxoClass.prototype, "djszi_Label", void 0);
    __decorate([
        property({ tooltip: "倒计时红色", type: cc.Label })
    ], xoxoClass.prototype, "djshong_Label", void 0);
    __decorate([
        property({ tooltip: "呼吸蒙层", type: cc.Node })
    ], xoxoClass.prototype, "breatheMask_Node", void 0);
    __decorate([
        property({ tooltip: "由我开始", type: cc.Node })
    ], xoxoClass.prototype, "startMy_Node", void 0);
    __decorate([
        property({ tooltip: "由对方开始", type: cc.Node })
    ], xoxoClass.prototype, "startOther_Node", void 0);
    __decorate([
        property({ tooltip: "结束弹框", type: cc.Node })
    ], xoxoClass.prototype, "result_Node", void 0);
    __decorate([
        property({ tooltip: "再来一局弹框", type: cc.Node })
    ], xoxoClass.prototype, "over_Node", void 0);
    xoxoClass = __decorate([
        ccclass
    ], xoxoClass);
    return xoxoClass;
}(cc.Component));
exports.default = xoxoClass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFx4b3hvLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFZCxpQ0FBaUM7QUFDakMsK0JBQXNDO0FBQ3RDLCtCQUFzQztBQUN0Qyw4QkFBeUI7QUFDekIsNkJBQW1DO0FBRTdCLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQXVDLDZCQUFZO0lBQW5EO1FBQUEscUVBMlZDO1FBelZDLHNCQUFnQixHQUFZLElBQUksQ0FBQztRQUVqQyxnQkFBVSxHQUFZLElBQUksQ0FBQztRQUUzQixrQkFBWSxHQUFjLElBQUksQ0FBQztRQUUvQixpQkFBVyxHQUFjLElBQUksQ0FBQztRQUU5QixtQkFBYSxHQUFjLElBQUksQ0FBQztRQUVoQyxpQkFBVyxHQUFhLElBQUksQ0FBQztRQUU3QixtQkFBYSxHQUFhLElBQUksQ0FBQztRQUUvQixzQkFBZ0IsR0FBWSxJQUFJLENBQUM7UUFFakMsa0JBQVksR0FBWSxJQUFJLENBQUM7UUFFN0IscUJBQWUsR0FBWSxJQUFJLENBQUM7UUFFaEMsaUJBQVcsR0FBWSxJQUFJLENBQUM7UUFFNUIsZUFBUyxHQUFZLElBQUksQ0FBQztRQVExQixpQkFBVyxHQUFZLElBQUksQ0FBQzs7SUEyVDlCLENBQUM7SUF6VEMsZUFBZTtJQUVmLHlCQUFLLEdBQUw7UUFBQSxpQkFtQkM7UUFsQkMsVUFBVTtRQUNWLElBQU0sWUFBWSxHQUFHLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFLLENBQUM7UUFDakQsSUFBSSxDQUFDLGdCQUFnQixDQUFDLE1BQU0sR0FBRyxZQUFZLENBQUM7UUFDNUMsbUJBQVksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDLENBQUMsWUFBWSxHQUFHLG1CQUFZLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLFVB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SSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsTUFBTSxFQUFFLENBQUM7b0RBQ2I7SUFFaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7a0RBQ2xCO0lBRTdCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO29EQUNoQjtJQUUvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQzt1REFDWjtJQUVqQztRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQzttREFDaEI7SUFFN0I7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7c0RBQ2Q7SUFFaEM7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7a0RBQ2pCO0lBRTVCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO2dEQUNyQjtJQXhCUCxTQUFTO1FBRDdCLE9BQU87T0FDYSxTQUFTLENBMlY3QjtJQUFELGdCQUFDO0NBM1ZELEFBMlZDLENBM1ZzQyxFQUFFLENBQUMsU0FBUyxHQTJWbEQ7a0JBM1ZvQixTQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqIEBmb3JtYXQgKi9cblxuaW1wb3J0IGNvbG9yQ2xhc3MgZnJvbSBcIi4vY29sb3JcIjtcbmltcG9ydCB7IHhveG9HYW1lRGF0YSB9IGZyb20gXCIuL2RhdGFcIjtcbmltcG9ydCB7IHhveG9HYW1lVXRpbCB9IGZyb20gXCIuL3V0aWxcIjtcbmltcG9ydCBBSSBmcm9tIFwiLi9BSS9haVwiO1xuaW1wb3J0IHsgcmVzTWFuYWdlciB9IGZyb20gXCIuL3Jlc1wiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgeG94b0NsYXNzIGV4dGVuZHMgY2MuQ29tcG9uZW50IHsgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFxuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuaji+ebmFwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGNoZXNzQ29udGVudE5vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcInRvYXN0XCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgdG9hc3RfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5qOL5a2Q6aKE5Yi25L2TXCIsIHR5cGU6IGNjLlByZWZhYiB9KVxuICBjaGVzc19QcmVmYWI6IGNjLlByZWZhYiA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5LqU5a2Q6L+e57q/6aKE5Yi25L2TXCIsIHR5cGU6IGNjLlByZWZhYiB9KVxuICBsaW5lX1ByZWZhYjogY2MuUHJlZmFiID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLovrnmoYZcIiwgdHlwZTogY2MuUHJlZmFiIH0pXG4gIGJvcmRlcl9QcmVmYWI6IGNjLlByZWZhYiA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5YCS6K6h5pe257Sr6ImyXCIsIHR5cGU6IGNjLkxhYmVsIH0pXG4gIGRqc3ppX0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5YCS6K6h5pe257qi6ImyXCIsIHR5cGU6IGNjLkxhYmVsIH0pXG4gIGRqc2hvbmdfTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLlkbzlkLjokpnlsYJcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBicmVhdGhlTWFza19Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLnlLHmiJHlvIDlp4tcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBzdGFydE15X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIueUseWvueaWueW8gOWni1wiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIHN0YXJ0T3RoZXJfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi57uT5p2f5by55qGGXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgcmVzdWx0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuWGjeadpeS4gOWxgOW8ueahhlwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIG92ZXJfTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgY2FuQ2xpY2s6IGJvb2xlYW47XG4gIGRqc051bTogbnVtYmVyO1xuICBjb2xvckNsYXNzOiBjb2xvckNsYXNzOyAvL2NvbG9yIGNsYXNzXG4gIGR6bGlnaHRfTm9kZTogY2MuTm9kZTtcbiAgbGVmdEhkX05vZGU6IGNjLk5vZGU7XG4gIHJpZ2h0SGRfTm9kZTogY2MuTm9kZTtcbiAgYm9yZGVyX05vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gIC8vIG9uTG9hZCAoKSB7fVxuXG4gIHN0YXJ0KCkge1xuICAgIC8vIOWIneWni+WMluaji+agvOWuveW6plxuICAgIGNvbnN0IGNvbnRlbnRXaWR0aCA9IHRoaXMuY2hlc3NDb250ZW50Tm9kZS53aWR0aDtcbiAgICB0aGlzLmNoZXNzQ29udGVudE5vZGUuaGVpZ2h0ID0gY29udGVudFdpZHRoO1xuICAgIHhveG9HYW1lRGF0YS5ib3hXaWR0aCA9IH5+KGNvbnRlbnRXaWR0aCAvIHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoKTtcbiAgICB0aGlzLmNvbG9yQ2xhc3MgPSB0aGlzLmdldENvbXBvbmVudChjb2xvckNsYXNzKTtcbiAgICB0aGlzLmR6bGlnaHRfTm9kZSA9IHRoaXMuY29sb3JDbGFzcy5kemxpZ2h0X05vZGU7XG4gICAgdGhpcy5sZWZ0SGRfTm9kZSA9IHRoaXMuY29sb3JDbGFzcy5oZWFkbGVmdF9Ob2RlO1xuICAgIHRoaXMucmlnaHRIZF9Ob2RlID0gdGhpcy5jb2xvckNsYXNzLmhlYWRyaWdodF9Ob2RlO1xuICAgIC8vIOWIneWni+WMllxuICAgIHRoaXMuaW5pdCgpO1xuICAgIC8vIOaji+ebmOeCueWHu+S6i+S7tlxuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5vbihcbiAgICAgIFwidG91Y2hlbmRcIixcbiAgICAgIChlOiBjYy5FdmVudC5FdmVudFRvdWNoKSA9PiB7XG4gICAgICAgIHRoaXMuYWRkQ2hlc3NFdmVudChlKTtcbiAgICAgIH0sXG4gICAgICB0aGlzXG4gICAgKTtcbiAgfVxuXG4gIC8vIOWAkuiuoeaXtlxuICBkanNFdmVudCgpIHtcbiAgICB0aGlzLnNjaGVkdWxlKHRoaXMuZGpzQ2FsbEJhY2ssIDEpO1xuICB9XG4gIGRqc0NhbGxCYWNrKCkge1xuICAgIHRoaXMuZGpzTnVtLS07XG4gICAgaWYgKHRoaXMuZGpzTnVtIDw9IDApIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICAvLyDlr7nmlrnotaJcbiAgICAgICAgdGhpcy5yZXN1bHQoMik7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5YCS6K6h5pe257uT5p2f77yM5a+55pa56LWi5LqGXCIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8g6Ieq5bex6LWiXG4gICAgICAgIHRoaXMucmVzdWx0KDEpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIuWAkuiuoeaXtue7k+adn++8jOaIkei1ouS6hlwiKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuZGpzTnVtID4gMCkge1xuICAgICAgdGhpcy5kanN6aV9MYWJlbC5zdHJpbmcgPSB0aGlzLmRqc051bS50b1N0cmluZygpO1xuICAgICAgdGhpcy5kanNob25nX0xhYmVsLnN0cmluZyA9IHRoaXMuZGpzTnVtLnRvU3RyaW5nKCk7XG4gICAgICBpZiAodGhpcy5kanNOdW0gPD0gNSAmJiB4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICB0aGlzLmRqc3ppX0xhYmVsLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZGpzaG9uZ19MYWJlbC5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL2Rqc1wiKTtcbiAgICAgICAgdGhpcy5icmVhdGhlTWFza19Ob2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgICAgY2MudHdlZW4odGhpcy5icmVhdGhlTWFza19Ob2RlKVxuICAgICAgICAgIC50bygxLCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJzaW5lT3V0XCIgfSlcbiAgICAgICAgICAucmV2ZXJzZVRpbWUoKVxuICAgICAgICAgIC5yZXBlYXRGb3JldmVyKClcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZGpzemlfTGFiZWwubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLmRqc2hvbmdfTGFiZWwubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kanN6aV9MYWJlbC5zdHJpbmcgPSBcIjBcIjtcbiAgICAgIHRoaXMuZGpzaG9uZ19MYWJlbC5zdHJpbmcgPSBcIjBcIjtcbiAgICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICAvLyDnu5jnlLvmo4vlrZBcbiAgZHJhd0NoZXNzKGRhdGEpIHtcbiAgICB0aGlzLmRqc051bSA9IHhveG9HYW1lRGF0YS5kanNOdW07XG4gICAgY29uc3QgeyByb3csIGNvbCB9ID0gZGF0YTtcbiAgICAvLyDmt7vliqDmo4vlrZBcbiAgICBsZXQgY2hlc3M6IGNjLk5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmNoZXNzX1ByZWZhYik7XG4gICAgY2hlc3MueCA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLng7XG4gICAgY2hlc3MueSA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLnk7XG4gICAgaWYgKHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoID09PSAxMykge1xuICAgICAgY2hlc3Muc2NhbGUgPSAwLjg1O1xuICAgIH1cbiAgICB0aGlzLmNoZXNzQ29udGVudE5vZGUuYWRkQ2hpbGQoY2hlc3MpO1xuICAgIHRoaXMuY29sb3JDbGFzcy5jaGVzc0FuaShjaGVzcyk7XG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICB4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtjb2xdID0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtW3Jvd11bY29sXSA9IDI7XG4gICAgfVxuICAgIGxldCBpc1dpbiA9IHRoaXMuaXNXaW4ocm93LCBjb2wpO1xuICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gIXhveG9HYW1lRGF0YS5iTXlUdXJuO1xuICAgIGlmIChpc1dpbikgcmV0dXJuO1xuICAgIC8vIOW7tuaXtlxuICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgIHRoaXMuZHpBbmkoKTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5jb2xvckNsYXNzLmR6QW5pKCk7XG4gICAgICB9LCAwLjEpO1xuICAgICAgdGhpcy5zaG93Qm9yZGVyKHJvdywgY29sKTtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSB0cnVlO1xuICAgIH0sIDAuNik7XG4gICAgLy8g5py65Zmo5Lq65LiL5qOLXG4gICAgaWYgKCF4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgdGhpcy5jYW5DbGljayA9IGZhbHNlO1xuICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgICAgICBsZXQgbG9jYXRpb24gPSBBSS50dXJuKHJvdywgY29sKTtcbiAgICAgICAgbGV0IHIgPSBsb2NhdGlvblswXTtcbiAgICAgICAgbGV0IGMgPSBsb2NhdGlvblsxXTtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZHJhd0NoZXNzKHsgcm93OiByLCBjb2w6IGMgfSk7XG4gICAgICAgIH0sIDAuMyk7XG4gICAgICB9LCAxLjIpO1xuICAgIH1cbiAgfVxuXG4gIC8vIOeCueWHu+a3u+WKoOaji+WtkFxuICBhZGRDaGVzc0V2ZW50KGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICBjb25zdCBwb2ludCA9IHRoaXMuY2hlc3NDb250ZW50Tm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihlLmdldExvY2F0aW9uKCkpO1xuICAgIGNvbnN0IHJvdyA9IH5+KHBvaW50LnkgLyB4b3hvR2FtZURhdGEuYm94V2lkdGgpO1xuICAgIGNvbnN0IGNvbCA9IH5+KHBvaW50LnggLyB4b3hvR2FtZURhdGEuYm94V2lkdGgpO1xuICAgIC8vIOWIpOaWreaYr+WQpuepuuagvOWtkFxuICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtjb2xdID09PSAwICYmIHRoaXMuZGpzTnVtID4gMCkge1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuICYmIHRoaXMuY2FuQ2xpY2spIHtcbiAgICAgICAgdGhpcy5jYW5DbGljayA9IGZhbHNlO1xuICAgICAgICB0aGlzLmJyZWF0aGVNYXNrX05vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZHJhd0NoZXNzKHsgcm93LCBjb2wgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRvYXN0X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50b2FzdF9Ob2RlLmdldENoaWxkQnlOYW1lKFwibXNnXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID1cbiAgICAgICAgICBcIuivt+etieW+heaCqOeahOWvueaJi+iQveWtkFwiO1xuICAgICAgICB0aGlzLnRvYXN0X05vZGUub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgY2MudHdlZW4odGhpcy50b2FzdF9Ob2RlKVxuICAgICAgICAgIC50bygwLjgsIHsgb3BhY2l0eTogMCB9LCB7IGVhc2luZzogXCJxdWFydEluXCIgfSlcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBzaG93Qm9yZGVyKHJvdywgY29sKSB7XG4gICAgLy8g5pi+56S65pyA5paw5LiL55qE5a2Q55qE5qGGXG4gICAgaWYgKHRoaXMuYm9yZGVyX05vZGUpIHtcbiAgICAgIHRoaXMuYm9yZGVyX05vZGUuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmJvcmRlcl9Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5ib3JkZXJfUHJlZmFiKTtcbiAgICB0aGlzLmJvcmRlcl9Ob2RlLndpZHRoID0geG94b0dhbWVEYXRhLmJveFdpZHRoO1xuICAgIHRoaXMuYm9yZGVyX05vZGUuaGVpZ2h0ID0geG94b0dhbWVEYXRhLmJveFdpZHRoO1xuICAgIHRoaXMuYm9yZGVyX05vZGUueCA9IHhveG9HYW1lRGF0YS5wb3NpdGlvbnNbcm93XVtjb2xdLng7XG4gICAgdGhpcy5ib3JkZXJfTm9kZS55ID0geG94b0dhbWVEYXRhLnBvc2l0aW9uc1tyb3ddW2NvbF0ueTtcbiAgICB0aGlzLmJvcmRlcl9Ob2RlLm9wYWNpdHkgPSAwO1xuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5hZGRDaGlsZCh0aGlzLmJvcmRlcl9Ob2RlKTtcbiAgICB0aGlzLmNvbG9yQ2xhc3MuYm9yZGVyQ29sb3IodGhpcy5ib3JkZXJfTm9kZSk7XG4gICAgY2MudHdlZW4odGhpcy5ib3JkZXJfTm9kZSlcbiAgICAgIC50bygxLCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJlbGFzdGljT3V0XCIgfSlcbiAgICAgIC5zdGFydCgpO1xuICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL2NoYW5nZXR1cm5cIik7XG4gIH1cblxuICBkekFuaSgpIHtcbiAgICBpZiAoIXhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICBjYy50d2Vlbih0aGlzLmR6bGlnaHRfTm9kZSlcbiAgICAgICAgLnRvKDAuNSwgeyB4OiB0aGlzLnJpZ2h0SGRfTm9kZS54IH0sIHsgZWFzaW5nOiBcImN1YmljT3V0XCIgfSlcbiAgICAgICAgLnN0YXJ0KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNjLnR3ZWVuKHRoaXMuZHpsaWdodF9Ob2RlKVxuICAgICAgICAudG8oMC41LCB7IHg6IHRoaXMubGVmdEhkX05vZGUueCB9LCB7IGVhc2luZzogXCJjdWJpY091dFwiIH0pXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH1cbiAgfVxuXG4gIGlzV2luKHJvdywgY29sKSB7XG4gICAgLy8g5Yik5pat6IOc5YipXG4gICAgaWYgKHhveG9HYW1lVXRpbC5pc1dpbihyb3csIGNvbCkpIHtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICAgIC8vIEF1ZGlvTWFuYWdlci5nZXRJbnMoKS5wbGF5QnVuZGxlRWZmZWN0KFwicmVzb3VyY2VzL0F1ZGlvL3d1emlcIik7XG4gICAgICBsZXQgbGluZTogY2MuTm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMubGluZV9QcmVmYWIpO1xuICAgICAgbGluZS54ID1cbiAgICAgICAgeG94b0dhbWVEYXRhLnBvc2l0aW9uc1t4b3hvR2FtZURhdGEud2luUG9pbnRbMF1dW1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludFsxXVxuICAgICAgICBdLng7XG4gICAgICBsaW5lLnkgPVxuICAgICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zW3hveG9HYW1lRGF0YS53aW5Qb2ludFswXV1bXG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50WzFdXG4gICAgICAgIF0ueTtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuZ3JpZExlbmd0aCA9PT0gMTMpIHtcbiAgICAgICAgbGluZS5zY2FsZSA9IDAuODU7XG4gICAgICB9XG4gICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5hZGRDaGlsZChsaW5lKTtcbiAgICAgICAgdGhpcy5jb2xvckNsYXNzLmxpbmVBbmkobGluZSk7XG4gICAgICB9LCAxKTtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuYk15VHVybikge1xuICAgICAgICAvLyDmiJHotaJcbiAgICAgICAgdGhpcy5yZXN1bHQoMSk7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5oiR6LWi5LqGXCIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8g5a+55pa56LWiXG4gICAgICAgIGNvbnNvbGUubG9nKFwi5oiR6L6T5LqGXCIpO1xuICAgICAgICB0aGlzLnJlc3VsdCgyKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyDmsqHmo4vlrZDkuIvvvIzlkozmo4tcbiAgICAgIGNvbnN0IGxvY2F0aW9ucyA9IHhveG9HYW1lVXRpbC5nZXRFbXB0eUxvY2F0aW9ucygwKTtcbiAgICAgIGlmIChsb2NhdGlvbnMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi5ZKM5qOLXCIpO1xuICAgICAgICB0aGlzLnJlc3VsdCgzKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmVzdWx0KG51bTogbnVtYmVyKSB7XG4gICAgdGhpcy51bnNjaGVkdWxlKHRoaXMuZGpzQ2FsbEJhY2spO1xuICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgIHRoaXMucmVzdWx0X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIGNvbnN0IHNrID0gdGhpcy5yZXN1bHRfTm9kZVxuICAgICAgICAuZ2V0Q2hpbGRCeU5hbWUoXCJyZXN1bHRcIilcbiAgICAgICAgLmdldENvbXBvbmVudChzcC5Ta2VsZXRvbik7XG4gICAgICBjb25zdCB0aXRsZSA9IHRoaXMub3Zlcl9Ob2RlLmdldENoaWxkQnlOYW1lKFwidGl0bGVcIik7XG4gICAgICBpZiAobnVtID09PSAxKSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjFcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9zbGApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL3YnKTtcbiAgICAgIH0gZWxzZSBpZiAobnVtID09PSAyKSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjJcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9zYmApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL2YnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNrLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvbjNcIiwgZmFsc2UpO1xuICAgICAgICByZXNNYW5hZ2VyLnNldEltZyh0aXRsZSwgYC9pbWFnZXMvY29tbW9uX3Jlc3VsdF91aV90aXRsZV9wamApO1xuICAgICAgICAvLyBBdWRpb01hbmFnZXIuZ2V0SW5zKCkucGxheUJ1bmRsZUVmZmVjdCgncmVzb3VyY2VzL0F1ZGlvL3AnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5yZXN1bHRfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5vdmVyX05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIH0sIDIpO1xuICAgIH0sIDIuNSk7XG4gIH1cblxuICBhZ2FpbigpIHtcbiAgICB0aGlzLmluaXQoKTtcbiAgfVxuXG4gIGluaXQoKSB7XG4gICAgdGhpcy5pbml0RGF0YSgpO1xuICAgIHRoaXMuaW5pdFN0YXRlKCk7XG4gICAgdGhpcy5kanNFdmVudCgpO1xuICAgIHRoaXMubm9kZS5nZXRDb21wb25lbnQoY29sb3JDbGFzcykuaW5pdENvbG9yKCk7XG4gIH1cblxuICAvLyDliJ3lp4vljJbnu4Tku7bnirbmgIFcbiAgaW5pdFN0YXRlKCkge1xuICAgIHRoaXMuY2hlc3NDb250ZW50Tm9kZS5yZW1vdmVBbGxDaGlsZHJlbigpO1xuICAgIHRoaXMub3Zlcl9Ob2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuYnJlYXRoZU1hc2tfTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmNhbkNsaWNrID0gdHJ1ZTtcbiAgICB0aGlzLnRvYXN0X05vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy50b2FzdF9Ob2RlLm9wYWNpdHkgPSAyNTU7XG4gICAgdGhpcy5kanN6aV9MYWJlbC5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgdGhpcy5kanNob25nX0xhYmVsLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgLy8g5bqV5bqnXG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICB0aGlzLmR6bGlnaHRfTm9kZS54ID0gdGhpcy5sZWZ0SGRfTm9kZS54O1xuICAgICAgdGhpcy5zdGFydE15X05vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhcnRNeV9Ob2RlLm9wYWNpdHkgPSAwO1xuICAgICAgY2MudHdlZW4odGhpcy5zdGFydE15X05vZGUpXG4gICAgICAgIC50bygxLjUsIHsgb3BhY2l0eTogMjU1IH0sIHsgZWFzaW5nOiBcInF1YXJ0SW5PdXRcIiB9KVxuICAgICAgICAudG8oMC41LCB7IG9wYWNpdHk6IDAgfSwgeyBlYXNpbmc6IFwicXVhcnRJblwiIH0pXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmR6bGlnaHRfTm9kZS54ID0gdGhpcy5yaWdodEhkX05vZGUueDtcbiAgICAgIHRoaXMuY2FuQ2xpY2sgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhcnRPdGhlcl9Ob2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnN0YXJ0T3RoZXJfTm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgIGNjLnR3ZWVuKHRoaXMuc3RhcnRPdGhlcl9Ob2RlKVxuICAgICAgICAudG8oMS41LCB7IG9wYWNpdHk6IDI1NSB9LCB7IGVhc2luZzogXCJxdWFydEluT3V0XCIgfSlcbiAgICAgICAgLnRvKDAuNSwgeyBvcGFjaXR5OiAwIH0sIHsgZWFzaW5nOiBcInF1YXJ0SW5cIiB9KVxuICAgICAgICAuc3RhcnQoKTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgdGhpcy5kcmF3Q2hlc3MoeyByb3c6IDYsIGNvbDogNiB9KTtcbiAgICAgICAgQUkuc2V0KDYsIDYsIDIpO1xuICAgICAgfSwgMik7XG4gICAgfVxuICB9XG5cbiAgLy8g5Yid5aeL5YyW5pWw5o2uXG4gIGluaXREYXRhKCkge1xuICAgIEFJLnN0YXJ0KCk7XG4gICAgdGhpcy5kanNOdW0gPSB4b3hvR2FtZURhdGEuZGpzTnVtO1xuICAgIGlmIChsb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIm15Rmlyc3RcIikgPT0gXCIxXCIpIHtcbiAgICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gdHJ1ZTtcbiAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwibXlGaXJzdFwiLCBcIjJcIik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHhveG9HYW1lRGF0YS5iTXlUdXJuID0gZmFsc2U7XG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIm15Rmlyc3RcIiwgXCIxXCIpO1xuICAgIH1cbiAgICAvLyB4b3hvR2FtZURhdGEuYk15VHVybiA9ICEheG94b0dhbWVVdGlsLnJhbmRvbU51bSgwLCAxKTtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIGNvbnNvbGUubG9nKFwi55Sx5oiR5byA5bGAXCIpO1xuICAgIHhveG9HYW1lRGF0YS5jb2xvckxlZnQgPSB4b3hvR2FtZVV0aWwucmFuZG9tTnVtKDAsIDQpO1xuICAgIGxldCBjb2xvcmFycjogbnVtYmVyW10gPSBbMCwgMSwgMiwgMywgNF07XG4gICAgY29sb3JhcnIuc3BsaWNlKHhveG9HYW1lRGF0YS5jb2xvckxlZnQsIDEpO1xuICAgIHhveG9HYW1lRGF0YS5jb2xvclJpZ2h0ID0gY29sb3JhcnJbeG94b0dhbWVVdGlsLnJhbmRvbU51bSgwLCAzKV07XG4gICAgLy8g56Gu5a6a5oiR5pivb+i/mOaYr3ggMDogb1xuICAgIHhveG9HYW1lRGF0YS5teVR5cGUgPSB4b3hvR2FtZVV0aWwucmFuZG9tTnVtKDAsIDEpO1xuICAgIHhveG9HYW1lRGF0YS5wb3NpdGlvbnMgPSBbXTtcbiAgICB4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW0gPSBbXTtcbiAgICAvLyBpOiDooYwgajog5YiXXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaSsrKSB7XG4gICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zLnB1c2goW10pO1xuICAgICAgeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtLnB1c2goW10pO1xuICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaisrKSB7XG4gICAgICAgIGNvbnN0IHggPSB+fih4b3hvR2FtZURhdGEuYm94V2lkdGggKiAoaiArIDAuNTUpKTtcbiAgICAgICAgY29uc3QgeSA9IH5+KHhveG9HYW1lRGF0YS5ib3hXaWR0aCAqIChpICsgMC41NSkpO1xuICAgICAgICB4b3hvR2FtZURhdGEucG9zaXRpb25zW2ldW2pdID0geyB4LCB5IH07XG4gICAgICAgIHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtqXSA9IDA7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iXX0=
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/util.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9a306Cf6wROubWQPximl/A7', 'util');
// Script/util.ts

"use strict";
/** @format */
Object.defineProperty(exports, "__esModule", { value: true });
exports.xoxoGameUtil = void 0;
var data_1 = require("./data");
var xoxoGameUtilClass = /** @class */ (function () {
    function xoxoGameUtilClass() {
    }
    // 两数随机 包含
    xoxoGameUtilClass.prototype.randomNum = function (n1, n2) {
        n1 = Math.min(n1, n2);
        n2 = Math.max(n1, n2);
        return Math.round(Math.random() * (n2 - n1) + n1);
    };
    // 随机一个障碍格子
    xoxoGameUtilClass.prototype.getZawLocations = function () {
        var locations = this.getEmptyLocations(0);
        var obj = locations[~~(Math.random() * locations.length)];
        data_1.xoxoGameData.chessArrNum[obj.row][obj.col] = 3;
        var _a = [obj.row, obj.col], a = _a[0], b = _a[1];
        return [a, b];
    };
    // 找出相应的格子
    xoxoGameUtilClass.prototype.getEmptyLocations = function (num) {
        var locations = [];
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            for (var j = 0; j < data_1.xoxoGameData.gridLength; j++) {
                if (data_1.xoxoGameData.chessArrNum[i][j] === num) {
                    locations.push({ row: i, col: j });
                }
            }
        }
        return locations;
    };
    // 判断胜利
    xoxoGameUtilClass.prototype.isWin = function (row, col) {
        var nowChess = data_1.xoxoGameData.bMyTurn ? 1 : 2;
        var chNum = 0; // >=5则赢
        // 行判断输赢
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            if (data_1.xoxoGameData.chessArrNum[row][i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 0;
                    data_1.xoxoGameData.winPoint = [row, i - 4];
                    data_1.xoxoGameData.winPointEnd = [row, i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 列判断输赢
        chNum = 0;
        for (var i = 0; i < data_1.xoxoGameData.gridLength; i++) {
            if (data_1.xoxoGameData.chessArrNum[i][col] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 1;
                    data_1.xoxoGameData.winPoint = [i, col];
                    data_1.xoxoGameData.winPointEnd = [i - 4, col];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 右下斜行判断输赢
        chNum = 0;
        // xoxoGameData.gridLength - 1  替换 10
        var pointRow = Math.min(row + col, data_1.xoxoGameData.gridLength - 1);
        var pointCol;
        var length;
        if (row + col >= data_1.xoxoGameData.gridLength - 1) {
            pointCol = row + col - (data_1.xoxoGameData.gridLength - 1);
            length = data_1.xoxoGameData.gridLength - 1 - pointCol + 1;
        }
        else {
            pointCol = 0;
            length = pointRow + 1;
        }
        for (var i = 0; i < length; i++) {
            if (data_1.xoxoGameData.chessArrNum[pointRow - i][pointCol + i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 2;
                    data_1.xoxoGameData.winPoint = [pointRow - i + 4, pointCol + i - 4];
                    data_1.xoxoGameData.winPointEnd = [pointRow - i, pointCol + i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
        // 右上斜行判断输赢
        chNum = 0;
        pointRow = Math.max(row - col, 0);
        if (row - col <= 0) {
            pointCol = col - row;
            length = data_1.xoxoGameData.gridLength - 1 - pointCol + 1;
        }
        else {
            pointCol = 0;
            length = data_1.xoxoGameData.gridLength - 1 - pointRow + 1;
        }
        for (var i = 0; i < length; i++) {
            if (data_1.xoxoGameData.chessArrNum[pointRow + i][pointCol + i] === nowChess) {
                chNum++;
                if (chNum >= 5) {
                    data_1.xoxoGameData.winType = 3;
                    data_1.xoxoGameData.winPoint = [pointRow + i - 4, pointCol + i - 4];
                    data_1.xoxoGameData.winPointEnd = [pointRow + i, pointCol + i];
                    return true;
                }
            }
            else {
                chNum = 0;
            }
        }
    };
    return xoxoGameUtilClass;
}());
exports.xoxoGameUtil = new xoxoGameUtilClass();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFx1dGlsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxjQUFjOzs7QUFFZCwrQkFBc0M7QUFDdEM7SUFBQTtJQXFIQSxDQUFDO0lBcEhDLFVBQVU7SUFDVixxQ0FBUyxHQUFULFVBQVUsRUFBVSxFQUFFLEVBQVU7UUFDOUIsRUFBRSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQ3RCLEVBQUUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUN0QixPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO0lBQ3BELENBQUM7SUFFRCxXQUFXO0lBQ1gsMkNBQWUsR0FBZjtRQUNFLElBQU0sU0FBUyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUM1QyxJQUFNLEdBQUcsR0FBRyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLFNBQVMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1FBQzVELG1CQUFZLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ3pDLElBQUEsS0FBUyxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxFQUExQixDQUFDLFFBQUEsRUFBRSxDQUFDLFFBQXNCLENBQUM7UUFDbEMsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNoQixDQUFDO0lBRUQsVUFBVTtJQUNWLDZDQUFpQixHQUFqQixVQUFrQixHQUFXO1FBQzNCLElBQUksU0FBUyxHQUFHLEVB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U0FDckQ7YUFBTTtZQUNMLFFBQVEsR0FBRyxDQUFDLENBQUM7WUFDYixNQUFNLEdBQUcsbUJBQVksQ0FBQyxVQUFVLEdBQUcsQ0FBQyxHQUFHLFFBQVEsR0FBRyxDQUFDLENBQUM7U0FDckQ7UUFDRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQy9CLElBQUksbUJBQVksQ0FBQyxXQUFXLENBQUMsUUFBUSxHQUFHLENBQUMsQ0FBQyxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUMsS0FBSyxRQUFRLEVBQUU7Z0JBQ3JFLEtBQUssRUFBRSxDQUFDO2dCQUNSLElBQUksS0FBSyxJQUFJLENBQUMsRUFBRTtvQkFDZCxtQkFBWSxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUM7b0JBQ3pCLG1CQUFZLENBQUMsUUFBUSxHQUFHLENBQUMsUUFBUSxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsUUFBUSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztvQkFDN0QsbUJBQVksQ0FBQyxXQUFXLEdBQUcsQ0FBQyxRQUFRLEdBQUcsQ0FBQyxFQUFFLFFBQVEsR0FBRyxDQUFDLENBQUMsQ0FBQztvQkFDeEQsT0FBTyxJQUFJLENBQUM7aUJBQ2I7YUFDRjtpQkFBTTtnQkFDTCxLQUFLLEdBQUcsQ0FBQyxDQUFDO2FBQ1g7U0FDRjtJQUNILENBQUM7SUFDSCx3QkFBQztBQUFELENBckhBLEFBcUhDLElBQUE7QUFFWSxRQUFBLFlBQVksR0FBRyxJQUFJLGlCQUFpQixFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKiogQGZvcm1hdCAqL1xuXG5pbXBvcnQgeyB4b3hvR2FtZURhdGEgfSBmcm9tIFwiLi9kYXRhXCI7XG5jbGFzcyB4b3hvR2FtZVV0aWxDbGFzcyB7XG4gIC8vIOS4pOaVsOmaj+acuiDljIXlkKtcbiAgcmFuZG9tTnVtKG4xOiBudW1iZXIsIG4yOiBudW1iZXIpIHtcbiAgICBuMSA9IE1hdGgubWluKG4xLCBuMik7XG4gICAgbjIgPSBNYXRoLm1heChuMSwgbjIpO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKE1hdGgucmFuZG9tKCkgKiAobjIgLSBuMSkgKyBuMSk7XG4gIH1cblxuICAvLyDpmo/mnLrkuIDkuKrpmpznoo3moLzlrZBcbiAgZ2V0WmF3TG9jYXRpb25zKCk6IG51bWJlcltdIHtcbiAgICBjb25zdCBsb2NhdGlvbnMgPSB0aGlzLmdldEVtcHR5TG9jYXRpb25zKDApO1xuICAgIGNvbnN0IG9iaiA9IGxvY2F0aW9uc1t+fihNYXRoLnJhbmRvbSgpICogbG9jYXRpb25zLmxlbmd0aCldO1xuICAgIHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtvYmoucm93XVtvYmouY29sXSA9IDM7XG4gICAgY29uc3QgW2EsIGJdID0gW29iai5yb3csIG9iai5jb2xdO1xuICAgIHJldHVybiBbYSwgYl07XG4gIH1cblxuICAvLyDmib7lh7rnm7jlupTnmoTmoLzlrZBcbiAgZ2V0RW1wdHlMb2NhdGlvbnMobnVtOiBudW1iZXIpIHtcbiAgICBsZXQgbG9jYXRpb25zID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB4b3hvR2FtZURhdGEuZ3JpZExlbmd0aDsgaSsrKSB7XG4gICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoOyBqKyspIHtcbiAgICAgICAgaWYgKHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtqXSA9PT0gbnVtKSB7XG4gICAgICAgICAgbG9jYXRpb25zLnB1c2goeyByb3c6IGksIGNvbDogaiB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbG9jYXRpb25zO1xuICB9XG5cbiAgLy8g5Yik5pat6IOc5YipXG4gIGlzV2luKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcikge1xuICAgIGxldCBub3dDaGVzcyA9IHhveG9HYW1lRGF0YS5iTXlUdXJuID8gMSA6IDI7XG4gICAgbGV0IGNoTnVtID0gMDsgLy8gPj015YiZ6LWiXG5cbiAgICAvLyDooYzliKTmlq3ovpPotaJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcm93XVtpXSA9PT0gbm93Q2hlc3MpIHtcbiAgICAgICAgY2hOdW0rKztcbiAgICAgICAgaWYgKGNoTnVtID49IDUpIHtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luVHlwZSA9IDA7XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50ID0gW3JvdywgaSAtIDRdO1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludEVuZCA9IFtyb3csIGldO1xuICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaE51bSA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8g5YiX5Yik5pat6L6T6LWiXG4gICAgY2hOdW0gPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgeG94b0dhbWVEYXRhLmdyaWRMZW5ndGg7IGkrKykge1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5jaGVzc0Fyck51bVtpXVtjb2xdID09PSBub3dDaGVzcykge1xuICAgICAgICBjaE51bSsrO1xuICAgICAgICBpZiAoY2hOdW0gPj0gNSkge1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5UeXBlID0gMTtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnQgPSBbaSwgY29sXTtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnRFbmQgPSBbaSAtIDQsIGNvbF07XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoTnVtID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyDlj7PkuIvmlpzooYzliKTmlq3ovpPotaJcbiAgICBjaE51bSA9IDA7XG4gICAgLy8geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxICDmm7/mjaIgMTBcbiAgICBsZXQgcG9pbnRSb3cgPSBNYXRoLm1pbihyb3cgKyBjb2wsIHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoIC0gMSk7XG4gICAgbGV0IHBvaW50Q29sOiBudW1iZXI7XG4gICAgbGV0IGxlbmd0aDogbnVtYmVyO1xuICAgIGlmIChyb3cgKyBjb2wgPj0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxKSB7XG4gICAgICBwb2ludENvbCA9IHJvdyArIGNvbCAtICh4b3hvR2FtZURhdGEuZ3JpZExlbmd0aCAtIDEpO1xuICAgICAgbGVuZ3RoID0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxIC0gcG9pbnRDb2wgKyAxO1xuICAgIH0gZWxzZSB7XG4gICAgICBwb2ludENvbCA9IDA7XG4gICAgICBsZW5ndGggPSBwb2ludFJvdyArIDE7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmICh4b3hvR2FtZURhdGEuY2hlc3NBcnJOdW1bcG9pbnRSb3cgLSBpXVtwb2ludENvbCArIGldID09PSBub3dDaGVzcykge1xuICAgICAgICBjaE51bSsrO1xuICAgICAgICBpZiAoY2hOdW0gPj0gNSkge1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5UeXBlID0gMjtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luUG9pbnQgPSBbcG9pbnRSb3cgLSBpICsgNCwgcG9pbnRDb2wgKyBpIC0gNF07XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50RW5kID0gW3BvaW50Um93IC0gaSwgcG9pbnRDb2wgKyBpXTtcbiAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hOdW0gPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOWPs+S4iuaWnOihjOWIpOaWrei+k+i1olxuICAgIGNoTnVtID0gMDtcbiAgICBwb2ludFJvdyA9IE1hdGgubWF4KHJvdyAtIGNvbCwgMCk7XG4gICAgaWYgKHJvdyAtIGNvbCA8PSAwKSB7XG4gICAgICBwb2ludENvbCA9IGNvbCAtIHJvdztcbiAgICAgIGxlbmd0aCA9IHhveG9HYW1lRGF0YS5ncmlkTGVuZ3RoIC0gMSAtIHBvaW50Q29sICsgMTtcbiAgICB9IGVsc2Uge1xuICAgICAgcG9pbnRDb2wgPSAwO1xuICAgICAgbGVuZ3RoID0geG94b0dhbWVEYXRhLmdyaWRMZW5ndGggLSAxIC0gcG9pbnRSb3cgKyAxO1xuICAgIH1cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoeG94b0dhbWVEYXRhLmNoZXNzQXJyTnVtW3BvaW50Um93ICsgaV1bcG9pbnRDb2wgKyBpXSA9PT0gbm93Q2hlc3MpIHtcbiAgICAgICAgY2hOdW0rKztcbiAgICAgICAgaWYgKGNoTnVtID49IDUpIHtcbiAgICAgICAgICB4b3hvR2FtZURhdGEud2luVHlwZSA9IDM7XG4gICAgICAgICAgeG94b0dhbWVEYXRhLndpblBvaW50ID0gW3BvaW50Um93ICsgaSAtIDQsIHBvaW50Q29sICsgaSAtIDRdO1xuICAgICAgICAgIHhveG9HYW1lRGF0YS53aW5Qb2ludEVuZCA9IFtwb2ludFJvdyArIGksIHBvaW50Q29sICsgaV07XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoTnVtID0gMDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IHhveG9HYW1lVXRpbCA9IG5ldyB4b3hvR2FtZVV0aWxDbGFzcygpO1xuIl19
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/color.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '82f74A6SlJJPI83JL2lQfo0', 'color');
// Script/color.ts

"use strict";
/** @format */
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
var data_1 = require("./data");
var res_1 = require("./res");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var colorClass = /** @class */ (function (_super) {
    __extends(colorClass, _super);
    function colorClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.headleft_Node = null;
        _this.sdleft_Node = null;
        _this.headright_Node = null;
        _this.sdright_Node = null;
        _this.dzlight_Node = null;
        _this.line_Node = null;
        _this.colorArr = ["blue", "green", "orange", "red", "yellow"];
        return _this;
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    colorClass.prototype.start = function () { };
    // update (dt) {}
    //   初始化头像等颜色
    colorClass.prototype.initColor = function () {
        this.colorLeft = this.colorArr[data_1.xoxoGameData.colorLeft];
        this.colorRight = this.colorArr[data_1.xoxoGameData.colorRight];
        if (data_1.xoxoGameData.myType === 0) {
            //我是o
            res_1.resManager.setImg(this.headleft_Node, "/images/ho-" + this.colorLeft);
            res_1.resManager.setImg(this.sdleft_Node, "/images/sd-" + this.colorLeft);
            res_1.resManager.setImg(this.line_Node, "/images/o-" + this.colorLeft);
            res_1.resManager.setImg(this.headright_Node, "/images/hx-" + this.colorRight);
            res_1.resManager.setImg(this.sdright_Node, "/images/sd-" + this.colorRight);
        }
        else {
            //我是x
            res_1.resManager.setImg(this.headleft_Node, "/images/hx-" + this.colorLeft);
            res_1.resManager.setImg(this.sdleft_Node, "/images/sd-" + this.colorLeft);
            res_1.resManager.setImg(this.line_Node, "/images/x-" + this.colorLeft);
            res_1.resManager.setImg(this.headright_Node, "/images/ho-" + this.colorRight);
            res_1.resManager.setImg(this.sdright_Node, "/images/sd-" + this.colorRight);
        }
        // 底座
        if (data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorLeft);
        }
        else {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorRight);
        }
    };
    colorClass.prototype.chessAni = function (chess) {
        var spine = chess.getChildByName("spine").getComponent(sp.Skeleton);
        if (data_1.xoxoGameData.bMyTurn) {
            // 选择对应颜色粒子
            // 选择spine动画
            var aniIndex_1 = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorLeft];
            if (data_1.xoxoGameData.myType === 0) {
                // 粒子轨迹
                chess.getComponent(cc.Animation).play("o_particle");
                // o颜色
                spine.setAnimation(0, "o" + aniIndex_1, false);
            }
            else {
                chess.getComponent(cc.Animation).play("x_particle");
                spine.setAnimation(0, "x" + aniIndex_1, false);
            }
            // 粒子颜色
            chess.getChildByName("o" + aniIndex_1 + "_particle").active = true;
            this.scheduleOnce(function () {
                chess.getChildByName("o" + aniIndex_1 + "_particle").active = false;
            }, 0.6);
        }
        else {
            // 选择对应颜色粒子
            // 选择spine动画
            var aniIndex_2 = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorRight];
            if (data_1.xoxoGameData.myType === 0) {
                chess.getComponent(cc.Animation).play("x_particle");
                spine.setAnimation(0, "x" + aniIndex_2, false);
            }
            else {
                chess.getComponent(cc.Animation).play("o_particle");
                spine.setAnimation(0, "o" + aniIndex_2, false);
            }
            chess.getChildByName("o" + aniIndex_2 + "_particle").active = true;
            this.scheduleOnce(function () {
                chess.getChildByName("o" + aniIndex_2 + "_particle").active = false;
            }, 0.6);
        }
    };
    colorClass.prototype.dzAni = function () {
        if (!data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorRight);
        }
        else {
            res_1.resManager.setImg(this.dzlight_Node, "/images/dz-" + this.colorLeft);
        }
    };
    colorClass.prototype.lineAni = function (line) {
        var aniIndex;
        if (!data_1.xoxoGameData.bMyTurn) {
            // 选择对应颜色粒子
            // 选择spine动画
            aniIndex = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorLeft];
        }
        else {
            aniIndex = data_1.xoxoGameData.spineColor[data_1.xoxoGameData.colorRight];
        }
        var spine = line.getChildByName("spine").getComponent(sp.Skeleton);
        var ab = "";
        switch (data_1.xoxoGameData.winType) {
            case 0:
                ab = "a";
                break;
            case 1:
                ab = "a";
                line.angle = -90;
                break;
            case 2:
                ab = "b";
                line.angle = -45;
                break;
            default:
                ab = "b";
                line.angle = 45;
                break;
        }
        spine.setAnimation(0, "line" + aniIndex + "_" + ab, false);
        var particle = line
            .getChildByName("particle")
            .getComponent(cc.ParticleSystem);
        particle.node.x = 0;
        particle.node.y = 0;
        var w;
        if (data_1.xoxoGameData.winType == 2 || data_1.xoxoGameData.winType == 3) {
            w = data_1.xoxoGameData.boxWidth * 6;
        }
        else {
            w = data_1.xoxoGameData.boxWidth * 4;
        }
        cc.tween(particle.node).to(1, { x: w }, { easing: "smooth" }).start();
        var particle1 = line
            .getChildByName("particle1")
            .getComponent(cc.ParticleSystem);
        particle1.node.x = 0;
        particle1.node.y = 0;
        cc.tween(particle1.node).to(0.8, { x: w }, { easing: "smooth" }).start();
        this.scheduleOnce(function () {
            particle1.node.active = false;
        }, 0.8);
    };
    colorClass.prototype.borderColor = function (node) {
        if (data_1.xoxoGameData.bMyTurn) {
            res_1.resManager.setImg(node, "/images/k-" + this.colorRight);
        }
        else {
            res_1.resManager.setImg(node, "/images/k-" + this.colorLeft);
        }
    };
    __decorate([
        property({ tooltip: "我的棋子", type: cc.Node })
    ], colorClass.prototype, "headleft_Node", void 0);
    __decorate([
        property({ tooltip: "我的闪电", type: cc.Node })
    ], colorClass.prototype, "sdleft_Node", void 0);
    __decorate([
        property({ tooltip: "对方的棋子", type: cc.Node })
    ], colorClass.prototype, "headright_Node", void 0);
    __decorate([
        property({ tooltip: "对方的闪电", type: cc.Node })
    ], colorClass.prototype, "sdright_Node", void 0);
    __decorate([
        property({ tooltip: "底座光", type: cc.Node })
    ], colorClass.prototype, "dzlight_Node", void 0);
    __decorate([
        property({ tooltip: "我的五子", type: cc.Node })
    ], colorClass.prototype, "line_Node", void 0);
    colorClass = __decorate([
        ccclass
    ], colorClass);
    return colorClass;
}(cc.Component));
exports.default = colorClass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxjb2xvci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRWQsK0JBQXNDO0FBQ3RDLDZCQUFtQztBQUU3QixJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQTJKQztRQXpKQyxtQkFBYSxHQUFZLElBQUksQ0FBQztRQUU5QixpQkFBVyxHQUFZLElBQUksQ0FBQztRQUU1QixvQkFBYyxHQUFZLElBQUksQ0FBQztRQUUvQixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUU3QixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUU3QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRTFCLGNBQVEsR0FBYSxDQUFDLE1BQU0sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEtBQUssRUFBRSxRQUFRLENBQUMsQ0FBQzs7SUE2SXBFLENBQUM7SUExSUMsd0JBQXdCO0lBRXhCLGVBQWU7SUFFZiwwQkFBSyxHQUFMLGNBQVMsQ0FBQztJQUVWLGlCQUFpQjtJQUVqQixhQUFhO0lBQ2IsOEJBQVMsR0FBVDtRQUNFLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBWSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1FBQ3ZELElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBWSxDQUFDLFVBQVUsQ0FBQyxDQUFDO1FBQ3pELElBQUksbUJBQVksQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFO1lBQzdCLEtBQUs7WUFDTCxnQkFBVSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsYUFBYSxFQUFFLGdCQUFjLElBQUksQ0FBQyxTQUFXLENBQUMsQ0FBQztZQUN0RSxnQkFBVSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMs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ZUFBYSxJQUFJLENBQUMsVUFBWSxDQUFDLENBQUM7U0FDekQ7YUFBTTtZQUNMLGdCQUFVLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxlQUFhLElBQUksQ0FBQyxTQUFXLENBQUMsQ0FBQztTQUN4RDtJQUNILENBQUM7SUF4SkQ7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7cURBQ2Y7SUFFOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7bURBQ2pCO0lBRTVCO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO3NEQUNmO0lBRS9CO1FBREMsUUFBUSxDQUFDLEVBQUUsT0FBTyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO29EQUNqQjtJQUU3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztvREFDZjtJQUU3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztpREFDbkI7SUFaUCxVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBMko5QjtJQUFELGlCQUFDO0NBM0pELEFBMkpDLENBM0p1QyxFQUFFLENBQUMsU0FBUyxHQTJKbkQ7a0JBM0pvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqIEBmb3JtYXQgKi9cblxuaW1wb3J0IHsgeG94b0dhbWVEYXRhIH0gZnJvbSBcIi4vZGF0YVwiO1xuaW1wb3J0IHsgcmVzTWFuYWdlciB9IGZyb20gXCIuL3Jlc1wiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgY29sb3JDbGFzcyBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE5qOL5a2QXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgaGVhZGxlZnRfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE6Zeq55S1XCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgc2RsZWZ0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuWvueaWueeahOaji+WtkFwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGhlYWRyaWdodF9Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdG9vbHRpcDogXCLlr7nmlrnnmoTpl6rnlLVcIiwgdHlwZTogY2MuTm9kZSB9KVxuICBzZHJpZ2h0X05vZGU6IGNjLk5vZGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0b29sdGlwOiBcIuW6leW6p+WFiVwiLCB0eXBlOiBjYy5Ob2RlIH0pXG4gIGR6bGlnaHRfTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHRvb2x0aXA6IFwi5oiR55qE5LqU5a2QXCIsIHR5cGU6IGNjLk5vZGUgfSlcbiAgbGluZV9Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICBjb2xvckFycjogc3RyaW5nW10gPSBbXCJibHVlXCIsIFwiZ3JlZW5cIiwgXCJvcmFuZ2VcIiwgXCJyZWRcIiwgXCJ5ZWxsb3dcIl07XG4gIGNvbG9yTGVmdDogc3RyaW5nO1xuICBjb2xvclJpZ2h0OiBzdHJpbmc7XG4gIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gIC8vIG9uTG9hZCAoKSB7fVxuXG4gIHN0YXJ0KCkge31cblxuICAvLyB1cGRhdGUgKGR0KSB7fVxuXG4gIC8vICAg5Yid5aeL5YyW5aS05YOP562J6aKc6ImyXG4gIGluaXRDb2xvcigpIHtcbiAgICB0aGlzLmNvbG9yTGVmdCA9IHRoaXMuY29sb3JBcnJbeG94b0dhbWVEYXRhLmNvbG9yTGVmdF07XG4gICAgdGhpcy5jb2xvclJpZ2h0ID0gdGhpcy5jb2xvckFyclt4b3hvR2FtZURhdGEuY29sb3JSaWdodF07XG4gICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgIC8v5oiR5pivb1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5oZWFkbGVmdF9Ob2RlLCBgL2ltYWdlcy9oby0ke3RoaXMuY29sb3JMZWZ0fWApO1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5zZGxlZnRfTm9kZSwgYC9pbWFnZXMvc2QtJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMubGluZV9Ob2RlLCBgL2ltYWdlcy9vLSR7dGhpcy5jb2xvckxlZnR9YCk7XG5cbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuaGVhZHJpZ2h0X05vZGUsIGAvaW1hZ2VzL2h4LSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5zZHJpZ2h0X05vZGUsIGAvaW1hZ2VzL3NkLSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgIH0gZWxzZSB7XG4gICAgICAvL+aIkeaYr3hcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuaGVhZGxlZnRfTm9kZSwgYC9pbWFnZXMvaHgtJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuc2RsZWZ0X05vZGUsIGAvaW1hZ2VzL3NkLSR7dGhpcy5jb2xvckxlZnR9YCk7XG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmxpbmVfTm9kZSwgYC9pbWFnZXMveC0ke3RoaXMuY29sb3JMZWZ0fWApO1xuXG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmhlYWRyaWdodF9Ob2RlLCBgL2ltYWdlcy9oby0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuc2RyaWdodF9Ob2RlLCBgL2ltYWdlcy9zZC0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICB9XG4gICAgLy8g5bqV5bqnXG4gICAgaWYgKHhveG9HYW1lRGF0YS5iTXlUdXJuKSB7XG4gICAgICByZXNNYW5hZ2VyLnNldEltZyh0aGlzLmR6bGlnaHRfTm9kZSwgYC9pbWFnZXMvZHotJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5kemxpZ2h0X05vZGUsIGAvaW1hZ2VzL2R6LSR7dGhpcy5jb2xvclJpZ2h0fWApO1xuICAgIH1cbiAgfVxuICBjaGVzc0FuaShjaGVzczogY2MuTm9kZSkge1xuICAgIGxldCBzcGluZSA9IGNoZXNzLmdldENoaWxkQnlOYW1lKFwic3BpbmVcIikuZ2V0Q29tcG9uZW50KHNwLlNrZWxldG9uKTtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIC8vIOmAieaLqeWvueW6lOminOiJsueykuWtkFxuICAgICAgLy8g6YCJ5oupc3BpbmXliqjnlLtcbiAgICAgIGxldCBhbmlJbmRleCA9IHhveG9HYW1lRGF0YS5zcGluZUNvbG9yW3hveG9HYW1lRGF0YS5jb2xvckxlZnRdO1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgICAgLy8g57KS5a2Q6L2o6L+5XG4gICAgICAgIGNoZXNzLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pLnBsYXkoXCJvX3BhcnRpY2xlXCIpO1xuICAgICAgICAvLyBv6aKc6ImyXG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbyR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcInhfcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgeCR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfVxuICAgICAgLy8g57KS5a2Q6aKc6ImyXG4gICAgICBjaGVzcy5nZXRDaGlsZEJ5TmFtZShgbyR7YW5pSW5kZXh9X3BhcnRpY2xlYCkuYWN0aXZlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgY2hlc3MuZ2V0Q2hpbGRCeU5hbWUoYG8ke2FuaUluZGV4fV9wYXJ0aWNsZWApLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgfSwgMC42KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8g6YCJ5oup5a+55bqU6aKc6Imy57KS5a2QXG4gICAgICAvLyDpgInmi6lzcGluZeWKqOeUu1xuICAgICAgbGV0IGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yUmlnaHRdO1xuICAgICAgaWYgKHhveG9HYW1lRGF0YS5teVR5cGUgPT09IDApIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcInhfcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgeCR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hlc3MuZ2V0Q29tcG9uZW50KGNjLkFuaW1hdGlvbikucGxheShcIm9fcGFydGljbGVcIik7XG4gICAgICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbyR7YW5pSW5kZXh9YCwgZmFsc2UpO1xuICAgICAgfVxuICAgICAgY2hlc3MuZ2V0Q2hpbGRCeU5hbWUoYG8ke2FuaUluZGV4fV9wYXJ0aWNsZWApLmFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgIGNoZXNzLmdldENoaWxkQnlOYW1lKGBvJHthbmlJbmRleH1fcGFydGljbGVgKS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIH0sIDAuNik7XG4gICAgfVxuICB9XG4gIGR6QW5pKCkge1xuICAgIGlmICgheG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKHRoaXMuZHpsaWdodF9Ob2RlLCBgL2ltYWdlcy9kei0ke3RoaXMuY29sb3JSaWdodH1gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzTWFuYWdlci5zZXRJbWcodGhpcy5kemxpZ2h0X05vZGUsIGAvaW1hZ2VzL2R6LSR7dGhpcy5jb2xvckxlZnR9YCk7XG4gICAgfVxuICB9XG4gIGxpbmVBbmkobGluZTogY2MuTm9kZSkge1xuICAgIGxldCBhbmlJbmRleDogbnVtYmVyO1xuICAgIGlmICgheG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIC8vIOmAieaLqeWvueW6lOminOiJsueykuWtkFxuICAgICAgLy8g6YCJ5oupc3BpbmXliqjnlLtcbiAgICAgIGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yTGVmdF07XG4gICAgfSBlbHNlIHtcbiAgICAgIGFuaUluZGV4ID0geG94b0dhbWVEYXRhLnNwaW5lQ29sb3JbeG94b0dhbWVEYXRhLmNvbG9yUmlnaHRdO1xuICAgIH1cbiAgICBsZXQgc3BpbmUgPSBsaW5lLmdldENoaWxkQnlOYW1lKFwic3BpbmVcIikuZ2V0Q29tcG9uZW50KHNwLlNrZWxldG9uKTtcbiAgICBsZXQgYWIgPSBcIlwiO1xuICAgIHN3aXRjaCAoeG94b0dhbWVEYXRhLndpblR5cGUpIHtcbiAgICAgIGNhc2UgMDpcbiAgICAgICAgYWIgPSBcImFcIjtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIDE6XG4gICAgICAgIGFiID0gXCJhXCI7XG4gICAgICAgIGxpbmUuYW5nbGUgPSAtOTA7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAyOlxuICAgICAgICBhYiA9IFwiYlwiO1xuICAgICAgICBsaW5lLmFuZ2xlID0gLTQ1O1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIGFiID0gXCJiXCI7XG4gICAgICAgIGxpbmUuYW5nbGUgPSA0NTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICAgIHNwaW5lLnNldEFuaW1hdGlvbigwLCBgbGluZSR7YW5pSW5kZXh9XyR7YWJ9YCwgZmFsc2UpO1xuICAgIGxldCBwYXJ0aWNsZSA9IGxpbmVcbiAgICAgIC5nZXRDaGlsZEJ5TmFtZShcInBhcnRpY2xlXCIpXG4gICAgICAuZ2V0Q29tcG9uZW50KGNjLlBhcnRpY2xlU3lzdGVtKTtcbiAgICBwYXJ0aWNsZS5ub2RlLnggPSAwO1xuICAgIHBhcnRpY2xlLm5vZGUueSA9IDA7XG4gICAgbGV0IHc7XG4gICAgaWYgKHhveG9HYW1lRGF0YS53aW5UeXBlID09IDIgfHwgeG94b0dhbWVEYXRhLndpblR5cGUgPT0gMykge1xuICAgICAgdyA9IHhveG9HYW1lRGF0YS5ib3hXaWR0aCAqIDY7XG4gICAgfSBlbHNlIHtcbiAgICAgIHcgPSB4b3hvR2FtZURhdGEuYm94V2lkdGggKiA0O1xuICAgIH1cbiAgICBjYy50d2VlbihwYXJ0aWNsZS5ub2RlKS50bygxLCB7IHg6IHcgfSwgeyBlYXNpbmc6IFwic21vb3RoXCIgfSkuc3RhcnQoKTtcbiAgICBsZXQgcGFydGljbGUxID0gbGluZVxuICAgICAgLmdldENoaWxkQnlOYW1lKFwicGFydGljbGUxXCIpXG4gICAgICAuZ2V0Q29tcG9uZW50KGNjLlBhcnRpY2xlU3lzdGVtKTtcbiAgICBwYXJ0aWNsZTEubm9kZS54ID0gMDtcbiAgICBwYXJ0aWNsZTEubm9kZS55ID0gMDtcbiAgICBjYy50d2VlbihwYXJ0aWNsZTEubm9kZSkudG8oMC44LCB7IHg6IHcgfSwgeyBlYXNpbmc6IFwic21vb3RoXCIgfSkuc3RhcnQoKTtcbiAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICBwYXJ0aWNsZTEubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB9LCAwLjgpO1xuICB9XG4gIGJvcmRlckNvbG9yKG5vZGU6IGNjLk5vZGUpIHtcbiAgICBpZiAoeG94b0dhbWVEYXRhLmJNeVR1cm4pIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKG5vZGUsIGAvaW1hZ2VzL2stJHt0aGlzLmNvbG9yUmlnaHR9YCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHJlc01hbmFnZXIuc2V0SW1nKG5vZGUsIGAvaW1hZ2VzL2stJHt0aGlzLmNvbG9yTGVmdH1gKTtcbiAgICB9XG4gIH1cbn1cbiJdfQ==
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/data.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b4275bv2f9JSI/D51SkMC48', 'data');
// Script/data.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.xoxoGameData = void 0;
var xoxoGameData = /** @class */ (function () {
    function xoxoGameData() {
    }
    xoxoGameData.bMyTurn = false; //是否我的回合
    xoxoGameData.myType = 0; //我是o还是x
    xoxoGameData.colorLeft = 0; //左边颜色索引
    xoxoGameData.colorRight = 0; //右边颜色索引
    xoxoGameData.positions = [];
    xoxoGameData.chessArrNum = []; //0:空 1:我 2:对方 3:障碍
    xoxoGameData.gridLength = 13; //棋盘格数
    xoxoGameData.boxWidth = 0; //盒子宽度
    // static initRandomZaw: number = 0; //初始化障碍物个数
    xoxoGameData.djsNum = 60;
    xoxoGameData.spineColor = [1, 2, 5, 4, 3]; //蓝绿橙红黄
    xoxoGameData.winType = 0; // 横 竖 斜下 斜上
    xoxoGameData.winPoint = []; //赢的起点
    xoxoGameData.winPointEnd = []; //赢的终点
    return xoxoGameData;
}());
exports.xoxoGameData = xoxoGameData;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxkYXRhLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0lBQUE7SUFlQSxDQUFDO0lBZFEsb0JBQU8sR0FBWSxLQUFLLENBQUMsQ0FBQyxRQUFRO0lBQ2xDLG1CQUFNLEdBQVcsQ0FBQyxDQUFDLENBQUMsUUFBUTtJQUM1QixzQkFBUyxHQUFXLENBQUMsQ0FBQyxDQUFDLFFBQVE7SUFDL0IsdUJBQVUsR0FBVyxDQUFDLENBQUMsQ0FBQyxRQUFRO0lBQ2hDLHNCQUFTLEdBQXVCLEVBQUUsQ0FBQztJQUNuQyx3QkFBVyxHQUF5QixFQUFFLENBQUMsQ0FBQyxtQkFBbUI7SUFDM0QsdUJBQVUsR0FBVyxFQUFFLENBQUMsQ0FBQyxNQUFNO0lBQy9CLHFCQUFRLEdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTTtJQUNuQywrQ0FBK0M7SUFDeEMsbUJBQU0sR0FBVyxFQUFFLENBQUM7SUFDcEIsdUJBQVUsR0FBYSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU87SUFDL0Msb0JBQU8sR0FBVyxDQUFDLENBQUMsQ0FBQyxZQUFZO0lBQ2pDLHFCQUFRLEdBQWEsRUFBRSxDQUFDLENBQUMsTUFBTTtJQUMvQix3QkFBVyxHQUFhLEVBQUUsQ0FBQyxDQUFDLE1BQU07SUFDM0MsbUJBQUM7Q0FmRCxBQWVDLElBQUE7QUFmWSxvQ0FBWSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjbGFzcyB4b3hvR2FtZURhdGEge1xuICBzdGF0aWMgYk15VHVybjogYm9vbGVhbiA9IGZhbHNlOyAvL+aYr+WQpuaIkeeahOWbnuWQiFxuICBzdGF0aWMgbXlUeXBlOiBudW1iZXIgPSAwOyAvL+aIkeaYr2/ov5jmmK94XG4gIHN0YXRpYyBjb2xvckxlZnQ6IG51bWJlciA9IDA7IC8v5bem6L656aKc6Imy57Si5byVXG4gIHN0YXRpYyBjb2xvclJpZ2h0OiBudW1iZXIgPSAwOyAvL+WPs+i+ueminOiJsue0ouW8lVxuICBzdGF0aWMgcG9zaXRpb25zOiBBcnJheTxBcnJheTxvYnh5Pj4gPSBbXTtcbiAgc3RhdGljIGNoZXNzQXJyTnVtOiBBcnJheTxBcnJheTxudW1iZXI+PiA9IFtdOyAvLzA656m6IDE65oiRIDI65a+55pa5IDM66Zqc56KNXG4gIHN0YXRpYyBncmlkTGVuZ3RoOiBudW1iZXIgPSAxMzsgLy/mo4vnm5jmoLzmlbBcbiAgc3RhdGljIGJveFdpZHRoOiBudW1iZXIgPSAwOyAvL+ebkuWtkOWuveW6plxuICAvLyBzdGF0aWMgaW5pdFJhbmRvbVphdzogbnVtYmVyID0gMDsgLy/liJ3lp4vljJbpmpznoo3niankuKrmlbBcbiAgc3RhdGljIGRqc051bTogbnVtYmVyID0gNjA7XG4gIHN0YXRpYyBzcGluZUNvbG9yOiBudW1iZXJbXSA9IFsxLCAyLCA1LCA0LCAzXTsgLy/ok53nu7/mqZnnuqLpu4RcbiAgc3RhdGljIHdpblR5cGU6IG51bWJlciA9IDA7IC8vIOaoqiDnq5Yg5pac5LiLIOaWnOS4ilxuICBzdGF0aWMgd2luUG9pbnQ6IG51bWJlcltdID0gW107IC8v6LWi55qE6LW354K5XG4gIHN0YXRpYyB3aW5Qb2ludEVuZDogbnVtYmVyW10gPSBbXTsgLy/otaLnmoTnu4jngrlcbn1cblxuaW50ZXJmYWNlIG9ieHkge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn0iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/negamax.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7a42ffHTEBIv78yAqMYHGPF', 'negamax');
// Script/AI/negamax.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
 * 思路：
 * 每次开始迭代前，先生成一组候选列表，然后在迭代加深的过程中不断更新这个列表中的分数
 * 这样迭代的深度越大，则分数越精确，并且，任何时候达到时间限制而中断迭代的时候，能保证这个列表中的分数都是可靠的
 */
var role_1 = require("./role");
var score_1 = require("./score");
var math_1 = require("./math");
var config_1 = require("./config");
var board_1 = require("./board");
var statistic_1 = require("./statistic");
var SCORE = score_1.default;
var MAX = SCORE.FIVE * 10;
var MIN = -1 * MAX;
var count = 0, //每次思考的节点数
PVcut, ABcut, //AB剪枝次数
cacheCount = 0, //zobrist缓存节点数
cacheGet = 0; //zobrist缓存命中数量
var Cache = {};
var start;
/*
 * max min search
 * white is max, black is min
 */
var negamax = function (candidates, role, deep, alpha, beta) {
    count = 0;
    ABcut = 0;
    PVcut = 0;
    board_1.default.currentSteps = [];
    for (var i = 0; i < candidates.length; i++) {
        var p = candidates[i];
        board_1.default.put(p, role);
        var steps = [p];
        var v = r(deep - 1, -beta, -alpha, role_1.default.reverse(role), 1, steps.slice(0), 0);
        v.score *= -1;
        alpha = Math.max(alpha, v.score);
        board_1.default.remove(p);
        p.v = v;
        // 超时判定
        if (+new Date() - start > config_1.default.timeLimit * 1000) {
            console.log('timeout...');
            break; // 超时，退出循环
        }
    }
    config_1.default.log && console.log('迭代完成,deep=' + deep);
    config_1.default.log &&
        console.log(candidates.map(function (d) {
            return ('[' +
                d[0] +
                ',' +
                d[1] +
                ']' +
                ',score:' +
                d.v.score +
                ',step:' +
                d.v.step +
                ',steps:' +
                d.v.steps.join(';') +
                (d.v.c ? ',c:' + [d.v.c.score.steps || []].join(';') : '') +
                (d.v.vct ? ',vct:' + d.v.vct.join(';') : '') +
                (d.v.vcf ? ',vcf:' + d.v.vcf.join(';') : ''));
        }));
    return alpha;
};
var r = function (deep, alpha, beta, role, step, steps, spread) {
    // config.debug && board.logSteps();
    if (config_1.default.cache) {
        var c = Cache[board_1.default.zobrist.code];
        if (c) {
            if (c.deep >= deep) {
                // 如果缓存中的结果搜索深度不比当前小，则结果完全可用
                cacheGet++;
                // 记得clone，因为这个分数会在搜索过程中被修改，会使缓存中的值不正确
                return {
                    score: c.score.score,
                    steps: steps,
                    step: step + c.score.step,
                    c: c
                };
            }
            else {
                // 如果缓存的结果中搜索深度比当前小，那么任何一方出现双三及以上结果的情况下可用
                // 只有这一个缓存策略是会导致开启缓存后会和以前的结果有一点点区别的，其他几种都是透明的缓存策略
                if (math_1.default.greatOrEqualThan(c.score, SCORE.FOUR) || math_1.default.littleOrEqualThan(c.score, -SCORE.FOUR)) {
                    cacheGet++;
                    return c.score;
                }
            }
        }
    }
    var _e = board_1.default.evaluate(role);
    var leaf = {
        score: _e,
        step: step,
        steps: steps
    };
    count++;
    // 搜索到底 或者已经胜利
    // 注意这里是小于0，而不是1，因为本次直接返回结果并没有下一步棋
    if (deep <= 0 || math_1.default.greatOrEqualThan(_e, score_1.default.FIVE) || math_1.default.littleOrEqualThan(_e, -score_1.default.FIVE)) {
        return leaf;
    }
    var best = {
        score: MIN,
        step: step,
        steps: steps
    };
    // 双方个下两个子之后，开启star spread 模式
    var points = board_1.default.gen(role, board_1.default.count > 10 ? step > 1 : step > 3, step > 1);
    if (!points.length)
        return leaf;
    config_1.default.debug && console.log('points:' + points.map(function (d) { return '[' + d[0] + ',' + d[1] + ']'; }).join(','));
    config_1.default.debug && console.log('A~B: ' + alpha + '~' + beta);
    for (var i = 0; i < points.length; i++) {
        var p = points[i];
        board_1.default.put(p, role);
        var _deep = deep - 1;
        var _spread = spread;
        if (_spread < config_1.default.spreadLimit) {
            // 冲四延伸
            if ((role == role_1.default.com && p.scoreHum >= SCORE.FIVE) || (role == role_1.default.hum && p.scoreCom >= SCORE.FIVE)) {
                // _deep = deep+1
                _deep += 2;
                _spread++;
            }
            // 单步延伸策略：双三延伸
            //if ( (role == R.com && p.scoreCom >= SCORE.THREE * 2) || (role == R.hum && p.scoreHum >= SCORE.THREE*2)) {
            //  _deep = deep
            //  _spread ++
            //}
        }
        var _steps = steps.slice(0);
        _steps.push(p);
        var v = r(_deep, -beta, -alpha, role_1.default.reverse(role), step + 1, _steps, _spread);
        v.score *= -1;
        board_1.default.remove(p);
        // 注意，这里决定了剪枝时使用的值必须比MAX小
        if (v.score > best.score) {
            best = v;
        }
        alpha = Math.max(best.score, alpha);
        //AB 剪枝
        // 这里不要直接返回原来的值，因为这样上一层会以为就是这个分，实际上这个节点直接剪掉就好了，根本不用考虑，也就是直接给一个很大的值让他被减掉
        // 这样会导致一些差不多的节点都被剪掉，但是没关系，不影响棋力
        // 一定要注意，这里必须是 greatThan 即 明显大于，而不是 greatOrEqualThan 不然会出现很多差不多的有用分支被剪掉，会出现致命错误
        if (math_1.default.greatOrEqualThan(v.score, beta)) {
            config_1.default.debug && console.log('AB Cut [' + p[0] + ',' + p[1] + ']' + v.score + ' >= ' + beta + '');
            ABcut++;
            v.score = MAX - 1; // 被剪枝的，直接用一个极大值来记录，但是注意必须比MAX小
            v.abcut = 1; // 剪枝标记
            // cache(deep, v) // 别缓存被剪枝的，而且，这个返回到上层之后，也注意都不要缓存
            return v;
        }
    }
    cache(deep, best);
    //console.log('end: role:' + role + ', deep:' + deep + ', best: ' + best)
    return best;
};
var cache = function (deep, score) {
    if (!config_1.default.cache)
        return false;
    if (score.abcut)
        return false; // 被剪枝的不要缓存哦，因为分数是一个极值
    // 记得clone，因为score在搜索的时候可能会被改的，这里要clone一个新的
    var obj = {
        deep: deep,
        score: {
            score: score.score,
            steps: score.steps,
            step: score.step
        },
        board: board_1.default.toString()
    };
    Cache[board_1.default.zobrist.code] = obj;
    // config.debug && console.log('add cache[' + board.zobrist.code + ']', obj)
    cacheCount++;
};
var deeping = function (candidates, role, deep) {
    start = +new Date();
    Cache = {}; // 每次开始迭代的时候清空缓存。这里缓存的主要目的是在每一次的时候加快搜索，而不是长期存储。事实证明这样的清空方式对搜索速度的影响非常小（小于10%)
    var bestScore;
    for (var i = 2; i <= deep; i += 2) {
        bestScore = negamax(candidates, role, i, MIN, MAX);
        //// 每次迭代剔除必败点，直到没有必败点或者只剩最后一个点
        //// 实际上，由于必败点几乎都会被AB剪枝剪掉，因此这段代码几乎不会生效
        //var newCandidates = candidates.filter(function (d) {
        //  return !d.abcut
        //})
        //candidates = newCandidates.length ? newCandidates : [candidates[0]] // 必败了，随便走走
        if (math_1.default.greatOrEqualThan(bestScore, SCORE.FIVE))
            break; // 能赢了
        // 下面这样做，会导致上一层的分数，在这一层导致自己被剪枝的bug，因为我们的判断条件是 >=， 上次层搜到的分数，在更深一层搜索的时候，会因为满足 >= 的条件而把自己剪枝掉
        // if (math.littleThan(bestScore, T.THREE * 2)) bestScore = MIN // 如果能找到双三以上的棋，则保留bestScore做剪枝，否则直接设置为最小值
    }
    // 美化一下
    candidates = candidates.map(function (d) {
        var r = [d[0], d[1]];
        r.score = d.v.score;
        r.step = d.v.step;
        r.steps = d.v.steps;
        if (d.v.vct)
            r.vct = d.v.vct;
        if (d.v.vcf)
            r.vcf = d.v.vcf;
        return r;
    });
    // 排序
    // 经过测试，这个如果放在上面的for循环中（就是每次迭代都排序），反而由于迭代深度太浅，排序不好反而会降低搜索速度。
    candidates.sort(function (a, b) {
        if (math_1.default.equal(a.score, b.score)) {
            // 大于零是优势，尽快获胜，因此取步数短的
            // 小于0是劣势，尽量拖延，因此取步数长的
            if (a.score >= 0) {
                if (a.step !== b.step)
                    return a.step - b.step;
                else
                    return b.score - a.score; // 否则 选取当前分最高的（直接评分)
            }
            else {
                if (a.step !== b.step)
                    return b.step - a.step;
                else
                    return b.score - a.score; // 否则 选取当前分最高的（直接评分)
            }
        }
        else
            return b.score - a.score;
    });
    var result = candidates[0];
    result.min = Math.min.apply(Math, result.steps.map(function (d) { return d.score; }));
    config_1.default.log &&
        console.log('选择节点：' +
            candidates[0] +
            ', 分数:' +
            result.score.toFixed(3) +
            ', 步数:' +
            result.step +
            ', 最小值：' +
            result.min);
    var d = new Date();
    var time = (d - start) / 1000;
    config_1.default.log && console.log('搜索节点数:' + count + ',AB剪枝次数:' + ABcut + ', PV剪枝次数:' + PVcut);
    config_1.default.log &&
        console.log('搜索缓存:' +
            '总数 ' +
            cacheCount +
            ', 命中率 ' +
            ((cacheGet / cacheCount) * 100).toFixed(3) +
            '%, ' +
            cacheGet +
            '/' +
            cacheCount);
    //注意，减掉的节点数实际远远不止 ABcut 个，因为减掉的节点的子节点都没算进去。实际 4W个节点的时候，剪掉了大概 16W个节点
    config_1.default.log &&
        console.log('当前统计：' + count + '个节点, 耗时:' + time.toFixed(2) + 's, NPS:' + Math.floor(count / time) + 'N/S');
    board_1.default.log();
    config_1.default.log && console.log('===============统计表===============');
    config_1.default.debug && statistic_1.default.print(candidates);
    return result;
};
var deepAll = function (role, deep) {
    role = role || role_1.default.com;
    deep = deep === undefined ? config_1.default.searchDeep : deep;
    var candidates = board_1.default.gen(role, false, false);
    return deeping(candidates, role, deep);
};
exports.default = deepAll;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcbmVnYW1heC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7O0dBSUc7QUFDSCwrQkFBdUI7QUFDdkIsaUNBQXdCO0FBQ3hCLCtCQUEwQjtBQUMxQixtQ0FBOEI7QUFDOUIsaUNBQTRCO0FBQzVCLHlDQUFvQztBQUVwQyxJQUFJLEtBQUssR0FBRyxlQUFDLENBQUM7QUFFZCxJQUFJLEdBQUcsR0FBRyxLQUFLLENBQUMsSUFBSSxHQUFHLEVBQUUsQ0FBQztBQUMxQixJQUFJLEdBQUcsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUM7QUFFbkIsSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLFVBQVU7QUFDckIsS0FBSyxFQUNMLEtBQUssRUFBRSxRQUFRO0FBQ2YsVUFBVSxHQUFHLENBQUMsRUFBRSxjQUFjO0FBQzlCLFFBQVEsR0FBRyxDQUFDLENBQUMsQ0FBQyxlQUFlO0FBRWpDLElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQztBQUVmLElBQUksS0FBSyxDQUFDO0FBRVY7OztHQUdHO0FBQ0gsSUFBSSxPQUFPLEdBQUcsVUFBVSxVQUFVLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxLQUFLLEVBQUUsSUFBSTtJQUN2RCxLQUFLLEdBQUcsQ0FBQyxDQUFDO0lBQ1YsS0FBSyxHQUFHLENBQUMsQ0FBQztJQUNWLEtBQUssR0FBRyxDQUFDLENBQUM7SUFDVixlQUFLLENBQUMsWUFBWSxHQUFHLEVBQUUsQ0FBQztJQUV4QixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsVUFBVSxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtRQUN4QyxJQUFJLENBQUMsR0FBRyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDdEIsZUFBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDbkIsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFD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SSxtQkFBUyxDQUFDLEtBQUssQ0FBQyxVQUFVLENBQUMsQ0FBQztJQUM1QyxPQUFPLE1BQU0sQ0FBQztBQUNsQixDQUFDLENBQUM7QUFFRixJQUFJLE9BQU8sR0FBRyxVQUFVLElBQUksRUFBRSxJQUFJO0lBQzlCLElBQUksR0FBRyxJQUFJLElBQUksY0FBQyxDQUFDLEdBQUcsQ0FBQztJQUNyQixJQUFJLEdBQUcsSUFBSSxLQUFLLFNBQVMsQ0FBQyxDQUFDLENBQUMsZ0JBQU0sQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztJQUNyRCxJQUFNLFVBQVUsR0FBRyxlQUFLLENBQUMsR0FBRyxDQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUM7SUFDakQsT0FBTyxPQUFPLENBQUMsVUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztBQUMzQyxDQUFDLENBQUM7QUFDRixrQkFBZSxPQUFPLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5oCd6Lev77yaXG4gKiDmr4/mrKHlvIDlp4vov63ku6PliY3vvIzlhYjnlJ/miJDkuIDnu4TlgJnpgInliJfooajvvIznhLblkI7lnKjov63ku6PliqDmt7HnmoTov4fnqIvkuK3kuI3mlq3mm7TmlrDov5nkuKrliJfooajkuK3nmoTliIbmlbBcbiAqIOi/meagt+i/reS7o+eahOa3seW6pui2iuWkp++8jOWImeWIhuaVsOi2iueyvuehru+8jOW5tuS4lO+8jOS7u+S9leaXtuWAmei+vuWIsOaXtumXtOmZkOWItuiAjOS4reaWrei/reS7o+eahOaXtuWAme+8jOiDveS/neivgei/meS4quWIl+ihqOS4reeahOWIhuaVsOmDveaYr+WPr+mdoOeahFxuICovXG5pbXBvcnQgUiBmcm9tICcuL3JvbGUnO1xuaW1wb3J0IFQgZnJvbSAnLi9zY29yZSc7XG5pbXBvcnQgbWF0aCBmcm9tICcuL21hdGgnO1xuaW1wb3J0IGNvbmZpZyBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgYm9hcmQgZnJvbSAnLi9ib2FyZCc7XG5pbXBvcnQgc3RhdGlzdGljIGZyb20gJy4vc3RhdGlzdGljJztcblxudmFyIFNDT1JFID0gVDtcblxudmFyIE1BWCA9IFNDT1JFLkZJVkUgKiAxMDtcbnZhciBNSU4gPSAtMSAqIE1BWDtcblxudmFyIGNvdW50ID0gMCwgLy/mr4/mrKHmgJ3ogIPnmoToioLngrnmlbBcbiAgICBQVmN1dCxcbiAgICBBQmN1dCwgLy9BQuWJquaeneasoeaVsFxuICAgIGNhY2hlQ291bnQgPSAwLCAvL3pvYnJpc3TnvJPlrZjoioLngrnmlbBcbiAgICBjYWNoZUdldCA9IDA7IC8vem9icmlzdOe8k+WtmOWRveS4reaVsOmHj1xuXG52YXIgQ2FjaGUgPSB7fTtcblxudmFyIHN0YXJ0O1xuXG4vKlxuICogbWF4IG1pbiBzZWFyY2hcbiAqIHdoaXRlIGlzIG1heCwgYmxhY2sgaXMgbWluXG4gKi9cbnZhciBuZWdhbWF4ID0gZnVuY3Rpb24gKGNhbmRpZGF0ZXMsIHJvbGUsIGRlZXAsIGFscGhhLCBiZXRhKSB7XG4gICAgY291bnQgPSAwO1xuICAgIEFCY3V0ID0gMDtcbiAgICBQVmN1dCA9IDA7XG4gICAgYm9hcmQuY3VycmVudFN0ZXBzID0gW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGNhbmRpZGF0ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgdmFyIHAgPSBjYW5kaWRhdGVzW2ldO1xuICAgICAgICBib2FyZC5wdXQocCwgcm9sZSk7XG4gICAgICAgIHZhciBzdGVwcyA9IFtwXTtcbiAgICAgICAgdmFyIHYgPSByKGRlZXAgLSAxLCAtYmV0YSwgLWFscGhhLCBSLnJldmVyc2Uocm9sZSksIDEsIHN0ZXBzLnNsaWNlKDApLCAwKTtcbiAgICAgICAgdi5zY29yZSAqPSAtMTtcbiAgICAgICAgYWxwaGEgPSBNYXRoLm1heChhbHBoYSwgdi5zY29yZSk7XG4gICAgICAgIGJvYXJkLnJlbW92ZShwKTtcbiAgICAgICAgcC52ID0gdjtcblxuICAgICAgICAvLyDotoXml7bliKTlrppcbiAgICAgICAgaWYgKCtuZXcgRGF0ZSgpIC0gc3RhcnQgPiBjb25maWcudGltZUxpbWl0ICogMTAwMCkge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ3RpbWVvdXQuLi4nKTtcbiAgICAgICAgICAgIGJyZWFrOyAvLyDotoXml7bvvIzpgIDlh7rlvqrnjq9cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNvbmZpZy5sb2cgJiYgY29uc29sZS5sb2coJ+i/reS7o+WujOaIkCxkZWVwPScgKyBkZWVwKTtcbiAgICBjb25maWcubG9nICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgY2FuZGlkYXRlcy5tYXAoZnVuY3Rpb24gKGQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICAnWycgK1xuICAgICAgICAgICAgICAgICAgICBkWzBdICtcbiAgICAgICAgICAgICAgICAgICAgJywnICtcbiAgICAgICAgICAgICAgICAgICAgZFsxXSArXG4gICAgICAgICAgICAgICAgICAgICddJyArXG4gICAgICAgICAgICAgICAgICAgICcsc2NvcmU6JyArXG4gICAgICAgICAgICAgICAgICAgIGQudi5zY29yZSArXG4gICAgICAgICAgICAgICAgICAgICcsc3RlcDonICtcbiAgICAgICAgICAgICAgICAgICAgZC52LnN0ZXAgK1xuICAgICAgICAgICAgICAgICAgICAnLHN0ZXBzOicgK1xuICAgICAgICAgICAgICAgICAgICBkLnYuc3RlcHMuam9pbignOycpICtcbiAgICAgICAgICAgICAgICAgICAgKGQudi5jID8gJyxjOicgKyBbZC52LmMuc2NvcmUuc3RlcHMgfHwgW11dLmpvaW4oJzsnKSA6ICcnKSArXG4gICAgICAgICAgICAgICAgICAgIChkLnYudmN0ID8gJyx2Y3Q6JyArIGQudi52Y3Quam9pbignOycpIDogJycpICtcbiAgICAgICAgICAgICAgICAgICAgKGQudi52Y2YgPyAnLHZjZjonICsgZC52LnZjZi5qb2luKCc7JykgOiAnJylcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgKTtcblxuICAgIHJldHVybiBhbHBoYTtcbn07XG5cbnZhciByID0gZnVuY3Rpb24gKGRlZXAsIGFscGhhLCBiZXRhLCByb2xlLCBzdGVwLCBzdGVwcywgc3ByZWFkKSB7XG4gICAgLy8gY29uZmlnLmRlYnVnICYmIGJvYXJkLmxvZ1N0ZXBzKCk7XG4gICAgaWYgKGNvbmZpZy5jYWNoZSkge1xuICAgICAgICB2YXIgYyA9IENhY2hlW2JvYXJkLnpvYnJpc3QuY29kZV07XG4gICAgICAgIGlmIChjKSB7XG4gICAgICAgICAgICBpZiAoYy5kZWVwID49IGRlZXApIHtcbiAgICAgICAgICAgICAgICAvLyDlpoLmnpznvJPlrZjkuK3nmoTnu5PmnpzmkJzntKLmt7HluqbkuI3mr5TlvZPliY3lsI/vvIzliJnnu5Pmnpzlrozlhajlj6/nlKhcbiAgICAgICAgICAgICAgICBjYWNoZUdldCsrO1xuICAgICAgICAgICAgICAgIC8vIOiusOW+l2Nsb25l77yM5Zug5Li66L+Z5Liq5YiG5pWw5Lya5Zyo5pCc57Si6L+H56iL5Lit6KKr5L+u5pS577yM5Lya5L2/57yT5a2Y5Lit55qE5YC85LiN5q2j56GuXG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgc2NvcmU6IGMuc2NvcmUuc2NvcmUsXG4gICAgICAgICAgICAgICAgICAgIHN0ZXBzOiBzdGVwcyxcbiAgICAgICAgICAgICAgICAgICAgc3RlcDogc3RlcCArIGMuc2NvcmUuc3RlcCxcbiAgICAgICAgICAgICAgICAgICAgYzogY1xuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIC8vIOWmguaenOe8k+WtmOeahOe7k+aenOS4reaQnOe0oua3seW6puavlOW9k+WJjeWwj++8jOmCo+S5iOS7u+S9leS4gOaWueWHuueOsOWPjOS4ieWPiuS7peS4iue7k+aenOeahOaDheWGteS4i+WPr+eUqFxuICAgICAgICAgICAgICAgIC8vIOWPquaciei/meS4gOS4que8k+WtmOetlueVpeaYr+S8muWvvOiHtOW8gOWQr+e8k+WtmOWQjuS8muWSjOS7peWJjeeahOe7k+aenOacieS4gOeCueeCueWMuuWIq+eahO+8jOWFtuS7luWHoOenjemDveaYr+mAj+aYjueahOe8k+WtmOetlueVpVxuICAgICAgICAgICAgICAgIGlmIChtYXRoLmdyZWF0T3JFcXVhbFRoYW4oYy5zY29yZSwgU0NPUkUuRk9VUikgfHwgbWF0aC5saXR0bGVPckVxdWFsVGhhbihjLnNjb3JlLCAtU0NPUkUuRk9VUikpIHtcbiAgICAgICAgICAgICAgICAgICAgY2FjaGVHZXQrKztcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGMuc2NvcmU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgdmFyIF9lID0gYm9hcmQuZXZhbHVhdGUocm9sZSk7XG5cbiAgICB2YXIgbGVhZiA9IHtcbiAgICAgICAgc2NvcmU6IF9lLFxuICAgICAgICBzdGVwOiBzdGVwLFxuICAgICAgICBzdGVwczogc3RlcHNcbiAgICB9O1xuXG4gICAgY291bnQrKztcbiAgICAvLyDmkJzntKLliLDlupUg5oiW6ICF5bey57uP6IOc5YipXG4gICAgLy8g5rOo5oSP6L+Z6YeM5piv5bCP5LqOMO+8jOiAjOS4jeaYrzHvvIzlm6DkuLrmnKzmrKHnm7TmjqXov5Tlm57nu5PmnpzlubbmsqHmnInkuIvkuIDmraXmo4tcbiAgICBpZiAoZGVlcCA8PSAwIHx8IG1hdGguZ3JlYXRPckVxdWFsVGhhbihfZSwgVC5GSVZFKSB8fCBtYXRoLmxpdHRsZU9yRXF1YWxUaGFuKF9lLCAtVC5GSVZFKSkge1xuICAgICAgICByZXR1cm4gbGVhZjtcbiAgICB9XG5cbiAgICB2YXIgYmVzdCA9IHtcbiAgICAgICAgc2NvcmU6IE1JTixcbiAgICAgICAgc3RlcDogc3RlcCxcbiAgICAgICAgc3RlcHM6IHN0ZXBzXG4gICAgfTtcbiAgICAvLyDlj4zmlrnkuKrkuIvkuKTkuKrlrZDkuYvlkI7vvIzlvIDlkK9zdGFyIHNwcmVhZCDmqKHlvI9cbiAgICB2YXIgcG9pbnRzID0gYm9hcmQuZ2VuKHJvbGUsIGJvYXJkLmNvdW50ID4gMTAgPyBzdGVwID4gMSA6IHN0ZXAgPiAzLCBzdGVwID4gMSk7XG5cbiAgICBpZiAoIXBvaW50cy5sZW5ndGgpIHJldHVybiBsZWFmO1xuXG4gICAgY29uZmlnLmRlYnVnICYmIGNvbnNvbGUubG9nKCdwb2ludHM6JyArIHBvaW50cy5tYXAoZCA9PiAnWycgKyBkWzBdICsgJywnICsgZFsxXSArICddJykuam9pbignLCcpKTtcbiAgICBjb25maWcuZGVidWcgJiYgY29uc29sZS5sb2coJ0F+QjogJyArIGFscGhhICsgJ34nICsgYmV0YSk7XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHBvaW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICB2YXIgcCA9IHBvaW50c1tpXTtcbiAgICAgICAgYm9hcmQucHV0KHAsIHJvbGUpO1xuXG4gICAgICAgIHZhciBfZGVlcCA9IGRlZXAgLSAxO1xuXG4gICAgICAgIHZhciBfc3ByZWFkID0gc3ByZWFkO1xuXG4gICAgICAgIGlmIChfc3ByZWFkIDwgY29uZmlnLnNwcmVhZExpbWl0KSB7XG4gICAgICAgICAgICAvLyDlhrLlm5vlu7bkvLhcbiAgICAgICAgICAgIGlmICgocm9sZSA9PSBSLmNvbSAmJiBwLnNjb3JlSHVtID49IFNDT1JFLkZJVkUpIHx8IChyb2xlID09IFIuaHVtICYmIHAuc2NvcmVDb20gPj0gU0NPUkUuRklWRSkpIHtcbiAgICAgICAgICAgICAgICAvLyBfZGVlcCA9IGRlZXArMVxuICAgICAgICAgICAgICAgIF9kZWVwICs9IDI7XG4gICAgICAgICAgICAgICAgX3NwcmVhZCsrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8g5Y2V5q2l5bu25Ly4562W55Wl77ya5Y+M5LiJ5bu25Ly4XG4gICAgICAgICAgICAvL2lmICggKHJvbGUgPT0gUi5jb20gJiYgcC5zY29yZUNvbSA+PSBTQ09SRS5USFJFRSAqIDIpIHx8IChyb2xlID09IFIuaHVtICYmIHAuc2NvcmVIdW0gPj0gU0NPUkUuVEhSRUUqMikpIHtcbiAgICAgICAgICAgIC8vICBfZGVlcCA9IGRlZXBcbiAgICAgICAgICAgIC8vICBfc3ByZWFkICsrXG4gICAgICAgICAgICAvL31cbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBfc3RlcHMgPSBzdGVwcy5zbGljZSgwKTtcbiAgICAgICAgX3N0ZXBzLnB1c2gocCk7XG4gICAgICAgIHZhciB2ID0gcihfZGVlcCwgLWJldGEsIC1hbHBoYSwgUi5yZXZlcnNlKHJvbGUpLCBzdGVwICsgMSwgX3N0ZXBzLCBfc3ByZWFkKTtcbiAgICAgICAgdi5zY29yZSAqPSAtMTtcbiAgICAgICAgYm9hcmQucmVtb3ZlKHApO1xuXG4gICAgICAgIC8vIOazqOaEj++8jOi/memHjOWGs+WumuS6huWJquaeneaXtuS9v+eUqOeahOWAvOW/hemhu+avlE1BWOWwj1xuICAgICAgICBpZiAodi5zY29yZSA+IGJlc3Quc2NvcmUpIHtcbiAgICAgICAgICAgIGJlc3QgPSB2O1xuICAgICAgICB9XG4gICAgICAgIGFscGhhID0gTWF0aC5tYXgoYmVzdC5zY29yZSwgYWxwaGEpO1xuICAgICAgICAvL0FCIOWJquaenVxuICAgICAgICAvLyDov5nph4zkuI3opoHnm7TmjqXov5Tlm57ljp/mnaXnmoTlgLzvvIzlm6DkuLrov5nmoLfkuIrkuIDlsYLkvJrku6XkuLrlsLHmmK/ov5nkuKrliIbvvIzlrp7pmYXkuIrov5nkuKroioLngrnnm7TmjqXliarmjonlsLHlpb3kuobvvIzmoLnmnKzkuI3nlKjogIPomZHvvIzkuZ/lsLHmmK/nm7TmjqXnu5nkuIDkuKrlvojlpKfnmoTlgLzorqnku5booqvlh4/mjolcbiAgICAgICAgLy8g6L+Z5qC35Lya5a+86Ie05LiA5Lqb5beu5LiN5aSa55qE6IqC54K56YO96KKr5Ymq5o6J77yM5L2G5piv5rKh5YWz57O777yM5LiN5b2x5ZON5qOL5YqbXG4gICAgICAgIC8vIOS4gOWumuimgeazqOaEj++8jOi/memHjOW/hemhu+aYryBncmVhdFRoYW4g5Y2zIOaYjuaYvuWkp+S6ju+8jOiAjOS4jeaYryBncmVhdE9yRXF1YWxUaGFuIOS4jeeEtuS8muWHuueOsOW+iOWkmuW3ruS4jeWkmueahOacieeUqOWIhuaUr+iiq+WJquaOie+8jOS8muWHuueOsOiHtOWRvemUmeivr1xuICAgICAgICBpZiAobWF0aC5ncmVhdE9yRXF1YWxUaGFuKHYuc2NvcmUsIGJldGEpKSB7XG4gICAgICAgICAgICBjb25maWcuZGVidWcgJiYgY29uc29sZS5sb2coJ0FCIEN1dCBbJyArIHBbMF0gKyAnLCcgKyBwWzFdICsgJ10nICsgdi5zY29yZSArICcgPj0gJyArIGJldGEgKyAnJyk7XG4gICAgICAgICAgICBBQmN1dCsrO1xuICAgICAgICAgICAgdi5zY29yZSA9IE1BWCAtIDE7IC8vIOiiq+WJquaeneeahO+8jOebtOaOpeeUqOS4gOS4quaegeWkp+WAvOadpeiusOW9le+8jOS9huaYr+azqOaEj+W/hemhu+avlE1BWOWwj1xuICAgICAgICAgICAgdi5hYmN1dCA9IDE7IC8vIOWJquaeneagh+iusFxuICAgICAgICAgICAgLy8gY2FjaGUoZGVlcCwgdikgLy8g5Yir57yT5a2Y6KKr5Ymq5p6d55qE77yM6ICM5LiU77yM6L+Z5Liq6L+U5Zue5Yiw5LiK5bGC5LmL5ZCO77yM5Lmf5rOo5oSP6YO95LiN6KaB57yT5a2YXG4gICAgICAgICAgICByZXR1cm4gdjtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNhY2hlKGRlZXAsIGJlc3QpO1xuXG4gICAgLy9jb25zb2xlLmxvZygnZW5kOiByb2xlOicgKyByb2xlICsgJywgZGVlcDonICsgZGVlcCArICcsIGJlc3Q6ICcgKyBiZXN0KVxuICAgIHJldHVybiBiZXN0O1xufTtcblxudmFyIGNhY2hlID0gZnVuY3Rpb24gKGRlZXAsIHNjb3JlKSB7XG4gICAgaWYgKCFjb25maWcuY2FjaGUpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoc2NvcmUuYWJjdXQpIHJldHVybiBmYWxzZTsgLy8g6KKr5Ymq5p6d55qE5LiN6KaB57yT5a2Y5ZOm77yM5Zug5Li65YiG5pWw5piv5LiA5Liq5p6B5YC8XG4gICAgLy8g6K6w5b6XY2xvbmXvvIzlm6DkuLpzY29yZeWcqOaQnOe0oueahOaXtuWAmeWPr+iDveS8muiiq+aUueeahO+8jOi/memHjOimgWNsb25l5LiA5Liq5paw55qEXG4gICAgdmFyIG9iaiA9IHtcbiAgICAgICAgZGVlcDogZGVlcCxcbiAgICAgICAgc2NvcmU6IHtcbiAgICAgICAgICAgIHNjb3JlOiBzY29yZS5zY29yZSxcbiAgICAgICAgICAgIHN0ZXBzOiBzY29yZS5zdGVwcyxcbiAgICAgICAgICAgIHN0ZXA6IHNjb3JlLnN0ZXBcbiAgICAgICAgfSxcbiAgICAgICAgYm9hcmQ6IGJvYXJkLnRvU3RyaW5nKClcbiAgICB9O1xuICAgIENhY2hlW2JvYXJkLnpvYnJpc3QuY29kZV0gPSBvYmo7XG4gICAgLy8gY29uZmlnLmRlYnVnICYmIGNvbnNvbGUubG9nKCdhZGQgY2FjaGVbJyArIGJvYXJkLnpvYnJpc3QuY29kZSArICddJywgb2JqKVxuICAgIGNhY2hlQ291bnQrKztcbn07XG5cbnZhciBkZWVwaW5nID0gZnVuY3Rpb24gKGNhbmRpZGF0ZXMsIHJvbGUsIGRlZXApIHtcbiAgICBzdGFydCA9ICtuZXcgRGF0ZSgpO1xuICAgIENhY2hlID0ge307IC8vIOavj+asoeW8gOWni+i/reS7o+eahOaXtuWAmea4heepuue8k+WtmOOAgui/memHjOe8k+WtmOeahOS4u+imgeebrueahOaYr+WcqOavj+S4gOasoeeahOaXtuWAmeWKoOW/q+aQnOe0ou+8jOiAjOS4jeaYr+mVv+acn+WtmOWCqOOAguS6i+WunuivgeaYjui/meagt+eahOa4heepuuaWueW8j+WvueaQnOe0oumAn+W6pueahOW9seWTjemdnuW4uOWwj++8iOWwj+S6jjEwJSlcblxuICAgIHZhciBiZXN0U2NvcmU7XG4gICAgZm9yICh2YXIgaSA9IDI7IGkgPD0gZGVlcDsgaSArPSAyKSB7XG4gICAgICAgIGJlc3RTY29yZSA9IG5lZ2FtYXgoY2FuZGlkYXRlcywgcm9sZSwgaSwgTUlOLCBNQVgpO1xuICAgICAgICAvLy8vIOavj+asoei/reS7o+WJlOmZpOW/hei0peeCue+8jOebtOWIsOayoeacieW/hei0peeCueaIluiAheWPquWJqeacgOWQjuS4gOS4queCuVxuICAgICAgICAvLy8vIOWunumZheS4iu+8jOeUseS6juW/hei0peeCueWHoOS5jumDveS8muiiq0FC5Ymq5p6d5Ymq5o6J77yM5Zug5q2k6L+Z5q615Luj56CB5Yeg5LmO5LiN5Lya55Sf5pWIXG4gICAgICAgIC8vdmFyIG5ld0NhbmRpZGF0ZXMgPSBjYW5kaWRhdGVzLmZpbHRlcihmdW5jdGlvbiAoZCkge1xuICAgICAgICAvLyAgcmV0dXJuICFkLmFiY3V0XG4gICAgICAgIC8vfSlcbiAgICAgICAgLy9jYW5kaWRhdGVzID0gbmV3Q2FuZGlkYXRlcy5sZW5ndGggPyBuZXdDYW5kaWRhdGVzIDogW2NhbmRpZGF0ZXNbMF1dIC8vIOW/hei0peS6hu+8jOmaj+S+v+i1sOi1sFxuXG4gICAgICAgIGlmIChtYXRoLmdyZWF0T3JFcXVhbFRoYW4oYmVzdFNjb3JlLCBTQ09SRS5GSVZFKSkgYnJlYWs7IC8vIOiDvei1ouS6hlxuICAgICAgICAvLyDkuIvpnaLov5nmoLflgZrvvIzkvJrlr7zoh7TkuIrkuIDlsYLnmoTliIbmlbDvvIzlnKjov5nkuIDlsYLlr7zoh7Toh6rlt7Hooqvliarmnp3nmoRidWfvvIzlm6DkuLrmiJHku6znmoTliKTmlq3mnaHku7bmmK8gPj3vvIwg5LiK5qyh5bGC5pCc5Yiw55qE5YiG5pWw77yM5Zyo5pu05rex5LiA5bGC5pCc57Si55qE5pe25YCZ77yM5Lya5Zug5Li65ruh6LazID49IOeahOadoeS7tuiAjOaKiuiHquW3seWJquaeneaOiVxuICAgICAgICAvLyBpZiAobWF0aC5saXR0bGVUaGFuKGJlc3RTY29yZSwgVC5USFJFRSAqIDIpKSBiZXN0U2NvcmUgPSBNSU4gLy8g5aaC5p6c6IO95om+5Yiw5Y+M5LiJ5Lul5LiK55qE5qOL77yM5YiZ5L+d55WZYmVzdFNjb3Jl5YGa5Ymq5p6d77yM5ZCm5YiZ55u05o6l6K6+572u5Li65pyA5bCP5YC8XG4gICAgfVxuXG4gICAgLy8g576O5YyW5LiA5LiLXG4gICAgY2FuZGlkYXRlcyA9IGNhbmRpZGF0ZXMubWFwKGZ1bmN0aW9uIChkKSB7XG4gICAgICAgIHZhciByOiBhbnkgPSBbZFswXSwgZFsxXV07XG4gICAgICAgIHIuc2NvcmUgPSBkLnYuc2NvcmU7XG4gICAgICAgIHIuc3RlcCA9IGQudi5zdGVwO1xuICAgICAgICByLnN0ZXBzID0gZC52LnN0ZXBzO1xuICAgICAgICBpZiAoZC52LnZjdCkgci52Y3QgPSBkLnYudmN0O1xuICAgICAgICBpZiAoZC52LnZjZikgci52Y2YgPSBkLnYudmNmO1xuICAgICAgICByZXR1cm4gcjtcbiAgICB9KTtcblxuICAgIC8vIOaOkuW6j1xuICAgIC8vIOe7j+i/h+a1i+ivle+8jOi/meS4quWmguaenOaUvuWcqOS4iumdoueahGZvcuW+queOr+S4re+8iOWwseaYr+avj+asoei/reS7o+mDveaOkuW6j++8ie+8jOWPjeiAjOeUseS6jui/reS7o+a3seW6puWkqua1he+8jOaOkuW6j+S4jeWlveWPjeiAjOS8mumZjeS9juaQnOe0oumAn+W6puOAglxuICAgIGNhbmRpZGF0ZXMuc29ydChmdW5jdGlvbiAoYSwgYikge1xuICAgICAgICBpZiAobWF0aC5lcXVhbChhLnNjb3JlLCBiLnNjb3JlKSkge1xuICAgICAgICAgICAgLy8g5aSn5LqO6Zu25piv5LyY5Yq/77yM5bC95b+r6I636IOc77yM5Zug5q2k5Y+W5q2l5pWw55+t55qEXG4gICAgICAgICAgICAvLyDlsI/kuo4w5piv5Yqj5Yq/77yM5bC96YeP5ouW5bu277yM5Zug5q2k5Y+W5q2l5pWw6ZW/55qEXG4gICAgICAgICAgICBpZiAoYS5zY29yZSA+PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKGEuc3RlcCAhPT0gYi5zdGVwKSByZXR1cm4gYS5zdGVwIC0gYi5zdGVwO1xuICAgICAgICAgICAgICAgIGVsc2UgcmV0dXJuIGIuc2NvcmUgLSBhLnNjb3JlOyAvLyDlkKbliJkg6YCJ5Y+W5b2T5YmN5YiG5pyA6auY55qE77yI55u05o6l6K+E5YiGKVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBpZiAoYS5zdGVwICE9PSBiLnN0ZXApIHJldHVybiBiLnN0ZXAgLSBhLnN0ZXA7XG4gICAgICAgICAgICAgICAgZWxzZSByZXR1cm4gYi5zY29yZSAtIGEuc2NvcmU7IC8vIOWQpuWImSDpgInlj5blvZPliY3liIbmnIDpq5jnmoTvvIjnm7TmjqXor4TliIYpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSByZXR1cm4gYi5zY29yZSAtIGEuc2NvcmU7XG4gICAgfSk7XG5cbiAgICB2YXIgcmVzdWx0ID0gY2FuZGlkYXRlc1swXTtcbiAgICByZXN1bHQubWluID0gTWF0aC5taW4uYXBwbHkoXG4gICAgICAgIE1hdGgsXG4gICAgICAgIHJlc3VsdC5zdGVwcy5tYXAoZCA9PiBkLnNjb3JlKVxuICAgICk7XG4gICAgY29uZmlnLmxvZyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICfpgInmi6noioLngrnvvJonICtcbiAgICAgICAgICAgICAgICBjYW5kaWRhdGVzWzBdICtcbiAgICAgICAgICAgICAgICAnLCDliIbmlbA6JyArXG4gICAgICAgICAgICAgICAgcmVzdWx0LnNjb3JlLnRvRml4ZWQoMykgK1xuICAgICAgICAgICAgICAgICcsIOatpeaVsDonICtcbiAgICAgICAgICAgICAgICByZXN1bHQuc3RlcCArXG4gICAgICAgICAgICAgICAgJywg5pyA5bCP5YC877yaJyArXG4gICAgICAgICAgICAgICAgcmVzdWx0Lm1pblxuICAgICAgICApO1xuICAgIGxldCBkOiBhbnkgPSBuZXcgRGF0ZSgpO1xuICAgIHZhciB0aW1lID0gKGQgLSBzdGFydCkgLyAxMDAwO1xuICAgIGNvbmZpZy5sb2cgJiYgY29uc29sZS5sb2coJ+aQnOe0ouiKgueCueaVsDonICsgY291bnQgKyAnLEFC5Ymq5p6d5qyh5pWwOicgKyBBQmN1dCArICcsIFBW5Ymq5p6d5qyh5pWwOicgKyBQVmN1dCk7XG4gICAgY29uZmlnLmxvZyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICfmkJzntKLnvJPlrZg6JyArXG4gICAgICAgICAgICAgICAgJ+aAu+aVsCAnICtcbiAgICAgICAgICAgICAgICBjYWNoZUNvdW50ICtcbiAgICAgICAgICAgICAgICAnLCDlkb3kuK3njocgJyArXG4gICAgICAgICAgICAgICAgKChjYWNoZUdldCAvIGNhY2hlQ291bnQpICogMTAwKS50b0ZpeGVkKDMpICtcbiAgICAgICAgICAgICAgICAnJSwgJyArXG4gICAgICAgICAgICAgICAgY2FjaGVHZXQgK1xuICAgICAgICAgICAgICAgICcvJyArXG4gICAgICAgICAgICAgICAgY2FjaGVDb3VudFxuICAgICAgICApO1xuICAgIC8v5rOo5oSP77yM5YeP5o6J55qE6IqC54K55pWw5a6e6ZmF6L+c6L+c5LiN5q2iIEFCY3V0IOS4qu+8jOWboOS4uuWHj+aOieeahOiKgueCueeahOWtkOiKgueCuemDveayoeeul+i/m+WOu+OAguWunumZhSA0V+S4quiKgueCueeahOaXtuWAme+8jOWJquaOieS6huWkp+amgiAxNlfkuKroioLngrlcbiAgICBjb25maWcubG9nICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgJ+W9k+WJjee7n+iuoe+8micgKyBjb3VudCArICfkuKroioLngrksIOiAl+aXtjonICsgdGltZS50b0ZpeGVkKDIpICsgJ3MsIE5QUzonICsgTWF0aC5mbG9vcihjb3VudCAvIHRpbWUpICsgJ04vUydcbiAgICAgICAgKTtcbiAgICBib2FyZC5sb2coKTtcbiAgICBjb25maWcubG9nICYmIGNvbnNvbGUubG9nKCc9PT09PT09PT09PT09PT3nu5/orqHooag9PT09PT09PT09PT09PT0nKTtcbiAgICBjb25maWcuZGVidWcgJiYgc3RhdGlzdGljLnByaW50KGNhbmRpZGF0ZXMpO1xuICAgIHJldHVybiByZXN1bHQ7XG59O1xuXG52YXIgZGVlcEFsbCA9IGZ1bmN0aW9uIChyb2xlLCBkZWVwKSB7XG4gICAgcm9sZSA9IHJvbGUgfHwgUi5jb207XG4gICAgZGVlcCA9IGRlZXAgPT09IHVuZGVmaW5lZCA/IGNvbmZpZy5zZWFyY2hEZWVwIDogZGVlcDtcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gYm9hcmQuZ2VuKHJvbGUsIGZhbHNlLCBmYWxzZSk7XG4gICAgcmV0dXJuIGRlZXBpbmcoY2FuZGlkYXRlcywgcm9sZSwgZGVlcCk7XG59O1xuZXhwb3J0IGRlZmF1bHQgZGVlcEFsbDtcbiJdfQ==
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/evaluate-point.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2ba23NlEgFOn73b44WVU9jU', 'evaluate-point');
// Script/AI/evaluate-point.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
 * 启发式评价函数
 * 这个是专门给某一个位置打分的，不是给整个棋盘打分的
 * 并且是只给某一个角色打分
 */
var role_1 = require("./role");
var score_1 = require("./score");
/*
 * 表示在当前位置下一个棋子后的分数
 * 为了性能考虑，增加了一个dir参数，如果没有传入则默认计算所有四个方向，如果传入值，则只计算其中一个方向的值
 */
var s = function (b, px, py, role, dir) {
    if (dir === void 0) { dir = undefined; }
    var board = b.board;
    var result = 0, radius = 8, empty = 0;
    var count = 0, block = 0, secondCount = 0; //另一个方向的count
    var len = board.length;
    function reset() {
        count = 1;
        block = 0;
        empty = -1;
        secondCount = 0; //另一个方向的count
    }
    if (dir === undefined || dir === 0) {
        reset();
        // -
        for (var i = py + 1; true; i++) {
            if (i >= len) {
                block++;
                break;
            }
            var t = board[px][i];
            if (t === role_1.default.empty) {
                if (empty == -1 && i < len - 1 && board[px][i + 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_1 = py - 1; true; i_1--) {
            if (i_1 < 0) {
                block++;
                break;
            }
            var t = board[px][i_1];
            if (t === role_1.default.empty) {
                if (empty == -1 && i_1 > 0 && board[px][i_1 - 1] == role) {
                    empty = 0; //注意这里是0，因为是从右往左走的
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][0][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][0][px][py];
    if (dir === undefined || dir === 1) {
        // |
        reset();
        for (var i = px + 1; true; i++) {
            if (i >= len) {
                block++;
                break;
            }
            var t = board[i][py];
            if (t === role_1.default.empty) {
                if (empty == -1 && i < len - 1 && board[i + 1][py] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_2 = px - 1; true; i_2--) {
            if (i_2 < 0) {
                block++;
                break;
            }
            var t = board[i_2][py];
            if (t === role_1.default.empty) {
                if (empty == -1 && i_2 > 0 && board[i_2 - 1][py] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][1][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][1][px][py];
    // \
    if (dir === undefined || dir === 2) {
        reset();
        for (var i_3 = 1; true; i_3++) {
            var x = px + i_3, y = py + i_3;
            if (x >= len || y >= len) {
                block++;
                break;
            }
            var t = board[x][y];
            if (t === role_1.default.empty) {
                if (empty == -1 && x < len - 1 && y < len - 1 && board[x + 1][y + 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_4 = 1; true; i_4++) {
            var x_1 = px - i_4, y_1 = py - i_4;
            if (x_1 < 0 || y_1 < 0) {
                block++;
                break;
            }
            var t = board[x_1][y_1];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_1 > 0 && y_1 > 0 && board[x_1 - 1][y_1 - 1] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][2][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][2][px][py];
    // /
    if (dir === undefined || dir === 3) {
        reset();
        for (var i_5 = 1; true; i_5++) {
            var x_2 = px + i_5, y_2 = py - i_5;
            if (x_2 < 0 || y_2 < 0 || x_2 >= len || y_2 >= len) {
                block++;
                break;
            }
            var t = board[x_2][y_2];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_2 < len - 1 && y_2 > 0 && board[x_2 + 1][y_2 - 1] == role) {
                    empty = count;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                count++;
                continue;
            }
            else {
                block++;
                break;
            }
        }
        for (var i_6 = 1; true; i_6++) {
            var x_3 = px - i_6, y_3 = py + i_6;
            if (x_3 < 0 || y_3 < 0 || x_3 >= len || y_3 >= len) {
                block++;
                break;
            }
            var t = board[x_3][y_3];
            if (t === role_1.default.empty) {
                if (empty == -1 && x_3 > 0 && y_3 < len - 1 && board[x_3 - 1][y_3 + 1] == role) {
                    empty = 0;
                    continue;
                }
                else {
                    break;
                }
            }
            if (t === role) {
                secondCount++;
                empty !== -1 && empty++; //注意这里，如果左边又多了己方棋子，那么empty的位置就变大了
                continue;
            }
            else {
                block++;
                break;
            }
        }
        count += secondCount;
        b.scoreCache[role][3][px][py] = countToScore(count, block, empty);
    }
    result += b.scoreCache[role][3][px][py];
    return result;
};
var countToScore = function (count, block, empty) {
    if (empty === undefined)
        empty = 0;
    //没有空位
    if (empty <= 0) {
        if (count >= 5)
            return score_1.default.FIVE;
        if (block === 0) {
            switch (count) {
                case 1:
                    return score_1.default.ONE;
                case 2:
                    return score_1.default.TWO;
                case 3:
                    return score_1.default.THREE;
                case 4:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 1:
                    return score_1.default.BLOCKED_ONE;
                case 2:
                    return score_1.default.BLOCKED_TWO;
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 1 || empty == count - 1) {
        //第1个是空位
        if (count >= 6) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 2:
                    return score_1.default.TWO / 2;
                case 3:
                    return score_1.default.THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 2:
                    return score_1.default.BLOCKED_TWO;
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 2 || empty == count - 2) {
        //第二个是空位
        if (count >= 7) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 3:
                    return score_1.default.THREE;
                case 4:
                case 5:
                    return score_1.default.BLOCKED_FOUR;
                case 6:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 3:
                    return score_1.default.BLOCKED_THREE;
                case 4:
                    return score_1.default.BLOCKED_FOUR;
                case 5:
                    return score_1.default.BLOCKED_FOUR;
                case 6:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 3 || empty == count - 3) {
        if (count >= 8) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 4:
                case 5:
                    return score_1.default.THREE;
                case 6:
                    return score_1.default.BLOCKED_FOUR;
                case 7:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                    return score_1.default.BLOCKED_FOUR;
                case 7:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                case 7:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 4 || empty == count - 4) {
        if (count >= 9) {
            return score_1.default.FIVE;
        }
        if (block === 0) {
            switch (count) {
                case 5:
                case 6:
                case 7:
                case 8:
                    return score_1.default.FOUR;
            }
        }
        if (block === 1) {
            switch (count) {
                case 4:
                case 5:
                case 6:
                case 7:
                    return score_1.default.BLOCKED_FOUR;
                case 8:
                    return score_1.default.FOUR;
            }
        }
        if (block === 2) {
            switch (count) {
                case 5:
                case 6:
                case 7:
                case 8:
                    return score_1.default.BLOCKED_FOUR;
            }
        }
    }
    else if (empty === 5 || empty == count - 5) {
        return score_1.default.FIVE;
    }
    return 0;
};
exports.default = s;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcZXZhbHVhdGUtcG9pbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7OztHQUlHO0FBQ0gsK0JBQXVCO0FBQ3ZCLGlDQUE0QjtBQUM1Qjs7O0dBR0c7QUFFSCxJQUFJLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxHQUFlO0lBQWYsb0JBQUEsRUFBQSxlQUFlO0lBQzlDLElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQyxLQUFLLENBQUM7SUFDcEIsSUFBSSxNQUFNLEdBQUcsQ0FBQyxFQUNWLE1BQU0sR0FBRyxDQUFDLEVBQ1YsS0FBSyxHQUFHLENBQUMsQ0FBQztJQUNkLElBQUksS0FBSyxHQUFHLENBQUMsRUFDVCxLQUFLLEdBQUcsQ0FBQyxFQUNULFdBQVcsR0FBRyxDQUFDLENBQUMsQ0FBQyxhQUFhO0lBRWxDLElBQUksR0FBRyxHQUFHLEtBQUssQ0FBQyxNQUFNLENBQUM7SUFFdkIsU0FBUyxLQUFLO1FBQ1YsS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNWLEtBQUssR0FBRyxDQUFDLENBQUM7UUFDVixLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDWCxXQUFXLEdBQUcsQ0FBQyxDQUFDLENBQUMsYUFBYTtJQUNsQyxDQUFDO0lBRUQsSUFBSSxHQUFHLEtBQUssU0FBUyxJQUFJLEdBQUcsS0FBSyxDQUFDLEVBQUU7UUFDaEMsS0FBSyxFQUFFLENBQUM7UUFFUixJQUFJO1FBRUosS0FBSyxJQUFJLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUM1QixJQUFJLENBQUMsSUFBSSxHQUFHLEVBQUU7Z0JBQ1YsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1lBQ0QsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3JCLElBQUksQ0FBQyxLQUFLLGNBQUMsQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsSUFBSSxLQUFLLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLElBQUksS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUU7b0JBQ3hELEtBQUssR0FBRyxLQUFLLENBQUM7b0JBQ2QsU0FBUztpQkFDWjtxQkFBTTtvQkFDSCxNQUFNO2lCQUNUO2FBQ0o7WUFDRCxJQUFJLENBQUMsS0FBSyxJQUFJLEVBQUU7Z0JBQ1osS0FBSyxFQUFFLENBQUM7Z0JBQ1IsU0FBUzthQUNaO2lCQUFNO2dCQUNILEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtTQUNKO1FBRUQsS0FBSyxJQUFJLEdBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLElBQUksRUFBRSxHQUFDLEVBQUUsRUFBRTtZQUM1QixJQUFJLEdBQUMsR0FBRyxDQUFDLEVBQUU7Z0JBQ1AsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1lBQ0QsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEdBQUMsQ0FBQyxDQUFDO1lBQ3JCLElBQUksQ0FBQyxLQUFLLGNBQUMsQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsSUFBSSxLQUFLLElBQUksQ0FBQyxDQUFDLElBQUksR0FBQyxHQUFHLENBQUMsSUFBSSxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLElBQUksRUFBRTtvQkFDbEQsS0FBSyxHQUFHLENBQUMsQ0FBQyxDQUFDLGtCQUFrQjtvQkFDN0IsU0FBUztpQkFDWjtxQkFBTTtvQkFDSCxNQUFNO2lCQUNUO2FBQ0o7WUFDRCxJQUFJLENBQUMsS0FBSyxJQUFJLEVBQUU7Z0JBQ1osV0FBVyxFQUFFLENBQUM7Z0JBQ2QsS0FBSyxLQUFLLENBQUMsQ0FBQyxJQUFJLEtBQUssRUFBRSxDQUFDLENBQUMsaUNBQWlDO2dCQUMxRCxTQUFTO2FBQ1o7aUJBQU07Z0JBQ0gsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1NBQ0o7UUFFRCxLQUFLLElBQUksV0FBVyxDQUFDO1FBRXJCLENBQUMsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsWUFBWSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUM7S0FDckU7SUFDRCxNQUFNLElBQUksQ0FBQyxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztJQUV4QyxJQUFJLEdBQUcsS0FBSyxTQUFTLElBQUksR0FBRyxLQUFLLENBQUMsRUFBRTtRQUNoQyxJQUFJO1FBQ0osS0FBSyxFQUFFLENBQUM7UUFFUixLQUFLLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQzVCLElBQUksQ0FBQyxJQUFJLEdBQUcsRUFBRTtnQkFDVixLQUFLLEVBQUUsQ0FBQztnQkFDUixNQUFNO2FBQ1Q7WUFDRCxJQUFJLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDckIsSUFBSSxDQUFDLEtBQUssY0FBQyxDQUFDLEtBQUssRUFBRTtnQkFDZixJQUFJLEtBQUssSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUMsSUFBSSxLQUFLLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRTtvQkFDeEQsS0FBSyxHQUFHLEtBQUssQ0FBQztvQkFDZCxTQUFTO2lCQUNaO3FCQUFNO29CQUNILE1BQU07aUJBQ1Q7YUFDSjtZQUNELElBQUksQ0FBQyxLQUFLLElBQUksRUFBRTtnQkFDWixLQUFLLEVBQUUsQ0FBQztnQkFDUixTQUFTO2FBQ1o7aUJBQU07Z0JBQ0gsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1NBQ0o7UUFFRCxLQUFLLElBQUksR0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLEVBQUUsSUFBSSxFQUFFLEdBQUMsRUFBRSxFQUFFO1lBQzVCLElBQUksR0FBQyxHQUFHLENBQUMsRUFBRTtnQkFDUCxLQUFLLEVBQUUsQ0FBQztnQkFDUixNQUFNO2FBQ1Q7WUFDRCxJQUFJLENBQUMsR0FBRyxLQUFLLENBQUMsR0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDckIsSUFBSSxDQUFDLEtBQUssY0FBQyxDQUFDLEtBQUssRUFBRTtnQkFDZixJQUFJLEtBQUssSUFBSSxDQUFDLENBQUMsSUFBSSxHQUFDLEdBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQyxHQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLElBQUksSUFBSSxFQUFFO29CQUNsRCxLQUFLLEdBQUcsQ0FBQyxDQUFDO29CQUNWLFNBQVM7aUJBQ1o7cUJBQU07b0JBQ0gsTUFBTTtpQkFDVDthQUNKO1lBQ0QsSUFBSSxDQUFDLEtBQUssSUFBSSxFQUFFO2dCQUNaLFdBQVcsRUFBRSxDQUFDO2dCQUNkLEtBQUssS0FBSyxDQUFDLENBQUMsSUFBSSxLQUFLLEVBQUUsQ0FBQyxDQUFDLGlDQUFpQztnQkFDMUQsU0FBUzthQUNaO2lCQUFNO2dCQUNILEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtTQUNKO1FBRUQsS0FBSyxJQUFJLFdBQVcsQ0FBQztRQUVyQixDQUFDLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFlBQVksQ0FBQyxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxDQUFDO0tBQ3JFO0lBQ0QsTUFBTSxJQUFJLENBQUMsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7SUFFeEMsSUFBSTtJQUNKLElBQUksR0FBRyxLQUFLLFNBQVMsSUFBSSxHQUFHLEtBQUssQ0FBQyxFQUFFO1FBQ2hDLEtBQUssRUFBRSxDQUFDO1FBRVIsS0FBSyxJQUFJLEdBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxFQUFFLEdBQUMsRUFBRSxFQUFFO1lBQ3ZCLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFDLEVBQ1YsQ0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFDLENBQUM7WUFDZixJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxJQUFJLEdBQUcsRUFBRTtnQkFDdEIsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1lBQ0QsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3BCLElBQUksQ0FBQyxLQUFLLGNBQUMsQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsSUFBSSxLQUFLLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLElBQUksS0FBSyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksSUFBSSxFQUFFO29CQUMxRSxLQUFLLEdBQUcsS0FBSyxDQUFDO29CQUNkLFNBQVM7aUJBQ1o7cUJBQU07b0JBQ0gsTUFBTTtpQkFDVDthQUNKO1lBQ0QsSUFBSSxDQUFDLEtBQUssSUFBSSxFQUFFO2dCQUNaLEtBQUssRUFBRSxDQUFDO2dCQUNSLFNBQVM7YUFDWjtpQkFBTTtnQkFDSCxLQUFLLEVBQUUsQ0FBQztnQkFDUixNQUFNO2FBQ1Q7U0FDSjtRQUVELEtBQUssSUFBSSxHQUFDLEdBQUcsQ0FBQyxFQUFFLElBQUksRUFBRSxHQUFDLEVBQUUsRUFBRTtZQUN2QixJQUFJLEdBQUMsR0FBRyxFQUFFLEdBQUcsR0FBQyxFQUNWLEdBQUMsR0FBRyxFQUFFLEdBQUcsR0FBQyxDQUFDO1lBQ2YsSUFBSSxHQUFDLEdBQUcsQ0FBQyxJQUFJLEdBQUMsR0FBRyxDQUFDLEVBQUU7Z0JBQ2hCLEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtZQUNELElBQUksQ0FBQyxHQUFHLEtBQUssQ0FBQyxHQUFDLENBQUMsQ0FBQyxHQUFDLENBQUMsQ0FBQztZQUNwQixJQUFJLENBQUMsS0FBSyxjQUFDLENBQUMsS0FBSyxFQUFFO2dCQUNmLElBQUksS0FBSyxJQUFJLENBQUMsQ0FBQyxJQUFJLEdBQUMsR0FBRyxDQUFDLElBQUksR0FBQyxHQUFHLENBQUMsSUFBSSxLQUFLLENBQUMsR0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUU7b0JBQzlELEtBQUssR0FBRyxDQUFDLENBQUM7b0JBQ1YsU0FBUztpQkFDWjtxQkFBTTtvQkFDSCxNQUFNO2lCQUNUO2FBQ0o7WUFDRCxJQUFJLENBQUMsS0FBSyxJQUFJLEVBQUU7Z0JBQ1osV0FBVyxFQUFFLENBQUM7Z0JBQ2QsS0FBSyxLQUFLLENBQUMsQ0FBQyxJQUFJLEtBQUssRUFBRSxDQUFDLENBQUMsaUNBQWlDO2dCQUMxRCxTQUFTO2FBQ1o7aUJBQU07Z0JBQ0gsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1NBQ0o7UUFFRCxLQUFLLElBQUksV0FBVyxDQUFDO1FBRXJCLENBQUMsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsWUFBWSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUM7S0FDckU7SUFDRCxNQUFNLElBQUksQ0FBQyxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztJQUV4QyxJQUFJO0lBQ0osSUFBSSxHQUFHLEtBQUssU0FBUyxJQUFJLEdBQUcsS0FBSyxDQUFDLEVBQUU7UUFDaEMsS0FBSyxFQUFFLENBQUM7UUFFUixLQUFLLElBQUksR0FBQyxHQUFHLENBQUMsRUFBRSxJQUFJLEVBQUUsR0FBQyxFQUFFLEVBQUU7WUFDdkIsSUFBSSxHQUFDLEdBQUcsRUFBRSxHQUFHLEdBQUMsRUFDVixHQUFDLEdBQUcsRUFBRSxHQUFHLEdBQUMsQ0FBQztZQUNmLElBQUksR0FBQyxHQUFHLENBQUMsSUFBSSxHQUFDLEdBQUcsQ0FBQyxJQUFJLEdBQUMsSUFBSSxHQUFHLElBQUksR0FBQyxJQUFJLEdBQUcsRUFBRTtnQkFDeEMsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTTthQUNUO1lBQ0QsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEdBQUMsQ0FBQyxDQUFDLEdBQUMsQ0FBQyxDQUFDO1lBQ3BCLElBQUksQ0FBQyxLQUFLLGNBQUMsQ0FBQyxLQUFLLEVBQUU7Z0JBQ2YsSUFBSSxLQUFLLElBQUksQ0FBQyxDQUFDLElBQUksR0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLElBQUksR0FBQyxHQUFHLENBQUMsSUFBSSxLQUFLLENBQUMsR0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUU7b0JBQ3BFLEtBQUssR0FBRyxLQUFLLENBQUM7b0JBQ2QsU0FBUztpQkFDWjtxQkFBTTtvQkFDSCxNQUFNO2lCQUNUO2FBQ0o7WUFDRCxJQUFJLENBQUMsS0FBSyxJQUFJLEVBQUU7Z0JBQ1osS0FBSyxFQUFFLENBQUM7Z0JBQ1IsU0FBUzthQUNaO2lCQUFNO2dCQUNILEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtTQUNKO1FBRUQsS0FBSyxJQUFJLEdBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxFQUFFLEdBQUMsRUFBRSxFQUFFO1lBQ3ZCLElBQUksR0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFDLEVBQ1YsR0FBQyxHQUFHLEVBQUUsR0FBRyxHQUFDLENBQUM7WUFDZixJQUFJLEdBQUMsR0FBRyxDQUFDLElBQUksR0FBQyxHQUFHLENBQUMsSUFBSSxHQUFDLElBQUksR0FBRyxJQUFJLEdBQUMsSUFBSSxHQUFHLEVBQUU7Z0JBQ3hDLEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtZQUNELElBQUksQ0FBQyxHQUFHLEtBQUssQ0FBQyxHQUFDLENBQUMsQ0FBQyxHQUFDLENBQUMsQ0FBQztZQUNwQixJQUFJLENBQUMsS0FBSyxjQUFDLENBQUMsS0FBSyxFQUFFO2dCQUNmLElBQUksS0FBSyxJQUFJLENBQUMsQ0FBQyxJQUFJLEdBQUMsR0FBRyxDQUFDLElBQUksR0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLElBQUksS0FBSyxDQUFDLEdBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksSUFBSSxFQUFFO29CQUNwRSxLQUFLLEdBQUcsQ0FBQyxDQUFDO29CQUNWLFNBQVM7aUJBQ1o7cUJBQU07b0JBQ0gsTUFBTTtpQkFDVDthQUNKO1lBQ0QsSUFBSSxDQUFDLEtBQUssSUFBSSxFQUFFO2dCQUNaLFdBQVcsRUFBRSxDQUFDO2dCQUNkLEtBQUssS0FBSyxDQUFDLENBQUMsSUFBSSxLQUFLLEVBQUUsQ0FBQyxDQUFDLGlDQUFpQztnQkFDMUQsU0FBUzthQUNaO2lCQUFNO2dCQUNILEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU07YUFDVDtTQUNKO1FBRUQsS0FBSyxJQUFJLFdBQVcsQ0FBQztRQUVyQixDQUFDLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFlBQVksQ0FBQyxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxDQUFDO0tBQ3JFO0lBQ0QsTUFBTSxJQUFJLENBQUMsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7SUFFeEMsT0FBTyxNQUFNLENBQUM7QUFDbEIsQ0FBQyxDQUFDO0FBRUYsSUFBSSxZQUFZLEdBQUcsVUFBVSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDNUMsSUFBSSxLQUFLLEtBQUssU0FBUztRQUFFLEtBQUssR0FBRyxDQUFDLENBQUM7SUFFbkMsTUFBTTtJQUNOLElBQUksS0FBSyxJQUFJLENBQUMsRUFBRTtRQUNaLElBQUksS0FBSyxJQUFJLENBQUM7WUFBRSxPQUFPLGVBQUssQ0FBQyxJQUFJLENBQUM7UUFDbEMsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLEdBQUcsQ0FBQztnQkFDckIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLEdBQUcsQ0FBQztnQkFDckIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLEtBQUssQ0FBQztnQkFDdkIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFdBQVcsQ0FBQztnQkFDN0IsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFdBQVcsQ0FBQztnQkFDN0IsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLGFBQWEsQ0FBQztnQkFDL0IsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQzthQUNqQztTQUNKO0tBQ0o7U0FBTSxJQUFJLEtBQUssS0FBSyxDQUFDLElBQUksS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUU7UUFDMUMsUUFBUTtRQUNSLElBQUksS0FBSyxJQUFJLENBQUMsRUFBRTtZQUNaLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQztTQUNyQjtRQUNELElBQUksS0FBSyxLQUFLLENBQUMsRUFBRTtZQUNiLFFBQVEsS0FBSyxFQUFFO2dCQUNYLEtBQUssQ0FBQztvQkFDRixPQUFPLGVBQUssQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDO2dCQUN6QixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsS0FBSyxDQUFDO2dCQUN2QixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsWUFBWSxDQUFDO2dCQUM5QixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO2FBQ3pCO1NBQ0o7UUFFRCxJQUFJLEtBQUssS0FBSyxDQUFDLEVBQUU7WUFDYixRQUFRLEtBQUssRUFBRTtnQkFDWCxLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsV0FBVyxDQUFDO2dCQUM3QixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsYUFBYSxDQUFDO2dCQUMvQixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsWUFBWSxDQUFDO2dCQUM5QixLQUFLLENBQUM7b0JBQ0YsT0FBTyxlQUFLLENBQUMsWUFBWSxDQUFDO2FBQ2pDO1NBQ0o7S0FDSjtTQUFNLElBQUksS0FBSyxLQUFLLENBQUMsSUFBSSxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRTtRQUMxQyxRQUFRO1FBQ1IsSUFBSSxLQUFLLElBQUksQ0FBQyxFQUFFO1lBQ1osT0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO1NBQ3JCO1FBQ0QsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLEtBQUssQ0FBQztnQkFDdkIsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLGFBQWEsQ0FBQztnQkFDL0IsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQzthQUNqQztTQUNKO0tBQ0o7U0FBTSxJQUFJLEtBQUssS0FBSyxDQUFDLElBQUksS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUU7UUFDMUMsSUFBSSxLQUFLLElBQUksQ0FBQyxFQUFFO1lBQ1osT0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO1NBQ3JCO1FBQ0QsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLEtBQUssQ0FBQztnQkFDdkIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQzthQUNqQztTQUNKO0tBQ0o7U0FBTSxJQUFJLEtBQUssS0FBSyxDQUFDLElBQUksS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUU7UUFDMUMsSUFBSSxLQUFLLElBQUksQ0FBQyxFQUFFO1lBQ1osT0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO1NBQ3JCO1FBQ0QsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQztnQkFDOUIsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLElBQUksQ0FBQzthQUN6QjtTQUNKO1FBRUQsSUFBSSxLQUFLLEtBQUssQ0FBQyxFQUFFO1lBQ2IsUUFBUSxLQUFLLEVBQUU7Z0JBQ1gsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDLENBQUM7Z0JBQ1AsS0FBSyxDQUFDO29CQUNGLE9BQU8sZUFBSyxDQUFDLFlBQVksQ0FBQzthQUNqQztTQUNKO0tBQ0o7U0FBTSxJQUFJLEtBQUssS0FBSyxDQUFDLElBQUksS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUU7UUFDMUMsT0FBTyxlQUFLLENBQUMsSUFBSSxDQUFDO0tBQ3JCO0lBRUQsT0FBTyxDQUFDLENBQUM7QUFDYixDQUFDLENBQUM7QUFFRixrQkFBZSxDQUFDLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5ZCv5Y+R5byP6K+E5Lu35Ye95pWwXG4gKiDov5nkuKrmmK/kuJPpl6jnu5nmn5DkuIDkuKrkvY3nva7miZPliIbnmoTvvIzkuI3mmK/nu5nmlbTkuKrmo4vnm5jmiZPliIbnmoRcbiAqIOW5tuS4lOaYr+WPque7meafkOS4gOS4quinkuiJsuaJk+WIhlxuICovXG5pbXBvcnQgUiBmcm9tICcuL3JvbGUnO1xuaW1wb3J0IHNjb3JlIGZyb20gJy4vc2NvcmUnO1xuLypcbiAqIOihqOekuuWcqOW9k+WJjeS9jee9ruS4i+S4gOS4quaji+WtkOWQjueahOWIhuaVsFxuICog5Li65LqG5oCn6IO96ICD6JmR77yM5aKe5Yqg5LqG5LiA5LiqZGly5Y+C5pWw77yM5aaC5p6c5rKh5pyJ5Lyg5YWl5YiZ6buY6K6k6K6h566X5omA5pyJ5Zub5Liq5pa55ZCR77yM5aaC5p6c5Lyg5YWl5YC877yM5YiZ5Y+q6K6h566X5YW25Lit5LiA5Liq5pa55ZCR55qE5YC8XG4gKi9cblxudmFyIHMgPSBmdW5jdGlvbiAoYiwgcHgsIHB5LCByb2xlLCBkaXIgPSB1bmRlZmluZWQpIHtcbiAgICB2YXIgYm9hcmQgPSBiLmJvYXJkO1xuICAgIHZhciByZXN1bHQgPSAwLFxuICAgICAgICByYWRpdXMgPSA4LFxuICAgICAgICBlbXB0eSA9IDA7XG4gICAgdmFyIGNvdW50ID0gMCxcbiAgICAgICAgYmxvY2sgPSAwLFxuICAgICAgICBzZWNvbmRDb3VudCA9IDA7IC8v5Y+m5LiA5Liq5pa55ZCR55qEY291bnRcblxuICAgIHZhciBsZW4gPSBib2FyZC5sZW5ndGg7XG5cbiAgICBmdW5jdGlvbiByZXNldCAoKSB7XG4gICAgICAgIGNvdW50ID0gMTtcbiAgICAgICAgYmxvY2sgPSAwO1xuICAgICAgICBlbXB0eSA9IC0xO1xuICAgICAgICBzZWNvbmRDb3VudCA9IDA7IC8v5Y+m5LiA5Liq5pa55ZCR55qEY291bnRcbiAgICB9XG5cbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAwKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgLy8gLVxuXG4gICAgICAgIGZvciAodmFyIGkgPSBweSArIDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgaWYgKGkgPj0gbGVuKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbcHhdW2ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA8IGxlbiAtIDEgJiYgYm9hcmRbcHhdW2kgKyAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSBweSAtIDE7IHRydWU7IGktLSkge1xuICAgICAgICAgICAgaWYgKGkgPCAwKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbcHhdW2ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA+IDAgJiYgYm9hcmRbcHhdW2kgLSAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gMDsgLy/ms6jmhI/ov5nph4zmmK8w77yM5Zug5Li65piv5LuO5Y+z5b6A5bem6LWw55qEXG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzBdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bMF1bcHhdW3B5XTtcblxuICAgIGlmIChkaXIgPT09IHVuZGVmaW5lZCB8fCBkaXIgPT09IDEpIHtcbiAgICAgICAgLy8gfFxuICAgICAgICByZXNldCgpO1xuXG4gICAgICAgIGZvciAodmFyIGkgPSBweCArIDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgaWYgKGkgPj0gbGVuKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbaV1bcHldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA8IGxlbiAtIDEgJiYgYm9hcmRbaSArIDFdW3B5XSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSBweCAtIDE7IHRydWU7IGktLSkge1xuICAgICAgICAgICAgaWYgKGkgPCAwKSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHZhciB0ID0gYm9hcmRbaV1bcHldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgaSA+IDAgJiYgYm9hcmRbaSAtIDFdW3B5XSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gMDtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHQgPT09IHJvbGUpIHtcbiAgICAgICAgICAgICAgICBzZWNvbmRDb3VudCsrO1xuICAgICAgICAgICAgICAgIGVtcHR5ICE9PSAtMSAmJiBlbXB0eSsrOyAvL+azqOaEj+i/memHjO+8jOWmguaenOW3pui+ueWPiOWkmuS6huW3seaWueaji+WtkO+8jOmCo+S5iGVtcHR555qE5L2N572u5bCx5Y+Y5aSn5LqGXG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb3VudCArPSBzZWNvbmRDb3VudDtcblxuICAgICAgICBiLnNjb3JlQ2FjaGVbcm9sZV1bMV1bcHhdW3B5XSA9IGNvdW50VG9TY29yZShjb3VudCwgYmxvY2ssIGVtcHR5KTtcbiAgICB9XG4gICAgcmVzdWx0ICs9IGIuc2NvcmVDYWNoZVtyb2xlXVsxXVtweF1bcHldO1xuXG4gICAgLy8gXFxcbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAyKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgdmFyIHggPSBweCArIGksXG4gICAgICAgICAgICAgICAgeSA9IHB5ICsgaTtcbiAgICAgICAgICAgIGlmICh4ID49IGxlbiB8fCB5ID49IGxlbikge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YXIgdCA9IGJvYXJkW3hdW3ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgeCA8IGxlbiAtIDEgJiYgeSA8IGxlbiAtIDEgJiYgYm9hcmRbeCArIDFdW3kgKyAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSAxOyB0cnVlOyBpKyspIHtcbiAgICAgICAgICAgIGxldCB4ID0gcHggLSBpLFxuICAgICAgICAgICAgICAgIHkgPSBweSAtIGk7XG4gICAgICAgICAgICBpZiAoeCA8IDAgfHwgeSA8IDApIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdmFyIHQgPSBib2FyZFt4XVt5XTtcbiAgICAgICAgICAgIGlmICh0ID09PSBSLmVtcHR5KSB7XG4gICAgICAgICAgICAgICAgaWYgKGVtcHR5ID09IC0xICYmIHggPiAwICYmIHkgPiAwICYmIGJvYXJkW3ggLSAxXVt5IC0gMV0gPT0gcm9sZSkge1xuICAgICAgICAgICAgICAgICAgICBlbXB0eSA9IDA7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzJdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bMl1bcHhdW3B5XTtcblxuICAgIC8vIC9cbiAgICBpZiAoZGlyID09PSB1bmRlZmluZWQgfHwgZGlyID09PSAzKSB7XG4gICAgICAgIHJlc2V0KCk7XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IHRydWU7IGkrKykge1xuICAgICAgICAgICAgbGV0IHggPSBweCArIGksXG4gICAgICAgICAgICAgICAgeSA9IHB5IC0gaTtcbiAgICAgICAgICAgIGlmICh4IDwgMCB8fCB5IDwgMCB8fCB4ID49IGxlbiB8fCB5ID49IGxlbikge1xuICAgICAgICAgICAgICAgIGJsb2NrKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2YXIgdCA9IGJvYXJkW3hdW3ldO1xuICAgICAgICAgICAgaWYgKHQgPT09IFIuZW1wdHkpIHtcbiAgICAgICAgICAgICAgICBpZiAoZW1wdHkgPT0gLTEgJiYgeCA8IGxlbiAtIDEgJiYgeSA+IDAgJiYgYm9hcmRbeCArIDFdW3kgLSAxXSA9PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgICAgIGVtcHR5ID0gY291bnQ7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgY291bnQrKztcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgYmxvY2srKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGkgPSAxOyB0cnVlOyBpKyspIHtcbiAgICAgICAgICAgIGxldCB4ID0gcHggLSBpLFxuICAgICAgICAgICAgICAgIHkgPSBweSArIGk7XG4gICAgICAgICAgICBpZiAoeCA8IDAgfHwgeSA8IDAgfHwgeCA+PSBsZW4gfHwgeSA+PSBsZW4pIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdmFyIHQgPSBib2FyZFt4XVt5XTtcbiAgICAgICAgICAgIGlmICh0ID09PSBSLmVtcHR5KSB7XG4gICAgICAgICAgICAgICAgaWYgKGVtcHR5ID09IC0xICYmIHggPiAwICYmIHkgPCBsZW4gLSAxICYmIGJvYXJkW3ggLSAxXVt5ICsgMV0gPT0gcm9sZSkge1xuICAgICAgICAgICAgICAgICAgICBlbXB0eSA9IDA7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0ID09PSByb2xlKSB7XG4gICAgICAgICAgICAgICAgc2Vjb25kQ291bnQrKztcbiAgICAgICAgICAgICAgICBlbXB0eSAhPT0gLTEgJiYgZW1wdHkrKzsgLy/ms6jmhI/ov5nph4zvvIzlpoLmnpzlt6bovrnlj4jlpJrkuoblt7Hmlrnmo4vlrZDvvIzpgqPkuYhlbXB0eeeahOS9jee9ruWwseWPmOWkp+S6hlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBibG9jaysrO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY291bnQgKz0gc2Vjb25kQ291bnQ7XG5cbiAgICAgICAgYi5zY29yZUNhY2hlW3JvbGVdWzNdW3B4XVtweV0gPSBjb3VudFRvU2NvcmUoY291bnQsIGJsb2NrLCBlbXB0eSk7XG4gICAgfVxuICAgIHJlc3VsdCArPSBiLnNjb3JlQ2FjaGVbcm9sZV1bM11bcHhdW3B5XTtcblxuICAgIHJldHVybiByZXN1bHQ7XG59O1xuXG52YXIgY291bnRUb1Njb3JlID0gZnVuY3Rpb24gKGNvdW50LCBibG9jaywgZW1wdHkpIHtcbiAgICBpZiAoZW1wdHkgPT09IHVuZGVmaW5lZCkgZW1wdHkgPSAwO1xuXG4gICAgLy/msqHmnInnqbrkvY1cbiAgICBpZiAoZW1wdHkgPD0gMCkge1xuICAgICAgICBpZiAoY291bnQgPj0gNSkgcmV0dXJuIHNjb3JlLkZJVkU7XG4gICAgICAgIGlmIChibG9jayA9PT0gMCkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLk9ORTtcbiAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5UV087XG4gICAgICAgICAgICAgICAgY2FzZSAzOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMSkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfT05FO1xuICAgICAgICAgICAgICAgIGNhc2UgMjpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVFdPO1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBlbHNlIGlmIChlbXB0eSA9PT0gMSB8fCBlbXB0eSA9PSBjb3VudCAtIDEpIHtcbiAgICAgICAgLy/nrKwx5Liq5piv56m65L2NXG4gICAgICAgIGlmIChjb3VudCA+PSA2KSB7XG4gICAgICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYmxvY2sgPT09IDApIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5UV08gLyAyO1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSAyOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9UV087XG4gICAgICAgICAgICAgICAgY2FzZSAzOlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9USFJFRTtcbiAgICAgICAgICAgICAgICBjYXNlIDQ6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA1OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBlbHNlIGlmIChlbXB0eSA9PT0gMiB8fCBlbXB0eSA9PSBjb3VudCAtIDIpIHtcbiAgICAgICAgLy/nrKzkuozkuKrmmK/nqbrkvY1cbiAgICAgICAgaWYgKGNvdW50ID49IDcpIHtcbiAgICAgICAgICAgIHJldHVybiBzY29yZS5GSVZFO1xuICAgICAgICB9XG4gICAgICAgIGlmIChibG9jayA9PT0gMCkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMSkge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgMzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfVEhSRUU7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAyKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGVtcHR5ID09PSAzIHx8IGVtcHR5ID09IGNvdW50IC0gMykge1xuICAgICAgICBpZiAoY291bnQgPj0gOCkge1xuICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkZJVkU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGJsb2NrID09PSAwKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLlRIUkVFO1xuICAgICAgICAgICAgICAgIGNhc2UgNjpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgICAgICBjYXNlIDc6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICAgICAgY2FzZSA3OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChibG9jayA9PT0gMikge1xuICAgICAgICAgICAgc3dpdGNoIChjb3VudCkge1xuICAgICAgICAgICAgICAgIGNhc2UgNDpcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkJMT0NLRURfRk9VUjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZW1wdHkgPT09IDQgfHwgZW1wdHkgPT0gY291bnQgLSA0KSB7XG4gICAgICAgIGlmIChjb3VudCA+PSA5KSB7XG4gICAgICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYmxvY2sgPT09IDApIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICBjYXNlIDg6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5GT1VSO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJsb2NrID09PSAxKSB7XG4gICAgICAgICAgICBzd2l0Y2ggKGNvdW50KSB7XG4gICAgICAgICAgICAgICAgY2FzZSA0OlxuICAgICAgICAgICAgICAgIGNhc2UgNTpcbiAgICAgICAgICAgICAgICBjYXNlIDY6XG4gICAgICAgICAgICAgICAgY2FzZSA3OlxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gc2NvcmUuQkxPQ0tFRF9GT1VSO1xuICAgICAgICAgICAgICAgIGNhc2UgODpcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHNjb3JlLkZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYmxvY2sgPT09IDIpIHtcbiAgICAgICAgICAgIHN3aXRjaCAoY291bnQpIHtcbiAgICAgICAgICAgICAgICBjYXNlIDU6XG4gICAgICAgICAgICAgICAgY2FzZSA2OlxuICAgICAgICAgICAgICAgIGNhc2UgNzpcbiAgICAgICAgICAgICAgICBjYXNlIDg6XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzY29yZS5CTE9DS0VEX0ZPVVI7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGVtcHR5ID09PSA1IHx8IGVtcHR5ID09IGNvdW50IC0gNSkge1xuICAgICAgICByZXR1cm4gc2NvcmUuRklWRTtcbiAgICB9XG5cbiAgICByZXR1cm4gMDtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IHM7XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/opening.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e71f0rPD1tCBqza0nIPZ1hJ', 'opening');
// Script/AI/opening.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
 * 一个简单的开局库，用花月+浦月必胜开局
 */
var math_1 = require("./math");
/**
 * -2-
 * -1-
 * ---
 */
var opening = /** @class */ (function () {
    function opening() {
    }
    opening.prototype.init = function (board) {
        var s = board.allSteps;
        if (board.board[s[0][0]][s[0][1]] !== 1)
            return false;
        if (s.length > 2)
            return false;
        if (math_1.default.containPoint([
            [6, 7],
            [7, 6],
            [8, 7],
            [7, 8]
        ], s[1])) {
            return this.huayue(board);
        }
        else if (math_1.default.containPoint([
            [6, 6],
            [8, 8],
            [8, 6],
            [6, 8]
        ], s[1])) {
            return this.puyue(board);
        }
        return false;
    };
    opening.prototype.huayue = function (board) {
        console.log('使用花月开局');
        var s = board.steps;
        if (math_1.default.pointEqual(s[1], [6, 7])) {
            if (s.length === 2)
                return [6, 8];
        }
        if (math_1.default.pointEqual(s[1], [7, 6])) {
            if (s.length === 2)
                return [6, 6];
        }
        if (math_1.default.pointEqual(s[1], [8, 7])) {
            if (s.length === 2)
                return [8, 6];
        }
        if (math_1.default.pointEqual(s[1], [7, 8])) {
            if (s.length === 2)
                return [8, 8];
        }
    };
    opening.prototype.puyue = function (board) {
        console.log('使用浦月开局');
        var s = board.steps;
        if (math_1.default.pointEqual(s[1], [6, 6])) {
            if (s.length === 2)
                return [6, 8];
        }
        if (math_1.default.pointEqual(s[1], [8, 6])) {
            if (s.length === 2)
                return [6, 6];
        }
        if (math_1.default.pointEqual(s[1], [8, 8])) {
            if (s.length === 2)
                return [8, 6];
        }
        if (math_1.default.pointEqual(s[1], [6, 8])) {
            if (s.length === 2)
                return [8, 8];
        }
    };
    return opening;
}());
exports.default = new opening();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcb3BlbmluZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOztHQUVHO0FBQ0gsK0JBQTBCO0FBQzFCOzs7O0dBSUc7QUFFSDtJQUFBO0lBZ0VBLENBQUM7SUEvREcsc0JBQUksR0FBSixVQUFNLEtBQUs7UUFDUCxJQUFJLENBQUMsR0FBRyxLQUFLLENBQUMsUUFBUSxDQUFDO1FBQ3ZCLElBQUksS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDO1lBQUUsT0FBTyxLQUFLLENBQUM7UUFDdEQsSUFBSSxDQUFDLENBQUMsTUFBTSxHQUFHLENBQUM7WUFBRSxPQUFPLEtBQUssQ0FBQztRQUMvQixJQUNJLGNBQUksQ0FBQyxZQUFZLENBQ2I7WUFDSSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDTixDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7U0FDVCxFQUNELENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDUCxFQUNIO1lBQ0UsT0FBTyxJQUFJLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO1NBQzdCO2FBQU0sSUFDSCxjQUFJLENBQUMsWUFBWSxDQUNiO1lBQ0ksQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1NBQ1QsRUFDRCxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQ1AsRUFDSDtZQUNFLE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztTQUM1QjtRQUNELE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFDRCx3QkFBTSxHQUFOLFVBQVEsS0FBSztRQUNULE9BQU8sQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDdEIsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQztRQUNwQixJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztRQUNELElBQUksY0FBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUMvQixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFBRSxPQUFPLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQ3JDO1FBQ0QsSUFBSSxjQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQy9CLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxDQUFDO2dCQUFFLE9BQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDckM7UUFDRCxJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztJQUNMLENBQUM7SUFDRCx1QkFBSyxHQUFMLFVBQU8sS0FBSztRQUNSLE9BQU8sQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDdEIsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQztRQUNwQixJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztRQUNELElBQUksY0FBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUMvQixJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFBRSxPQUFPLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQ3JDO1FBQ0QsSUFBSSxjQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQy9CLElBQUksQ0FBQyxDQUFDLE1BQU0sS0FBSyxDQUFDO2dCQUFFLE9BQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDckM7UUFDRCxJQUFJLGNBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDL0IsSUFBSSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUM7Z0JBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNyQztJQUNMLENBQUM7SUFDTCxjQUFDO0FBQUQsQ0FoRUEsQUFnRUMsSUFBQTtBQUVELGtCQUFlLElBQUksT0FBTyxFQUFFLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5LiA5Liq566A5Y2V55qE5byA5bGA5bqT77yM55So6Iqx5pyIK+a1puaciOW/heiDnOW8gOWxgFxuICovXG5pbXBvcnQgbWF0aCBmcm9tICcuL21hdGgnO1xuLyoqXG4gKiAtMi1cbiAqIC0xLVxuICogLS0tXG4gKi9cblxuY2xhc3Mgb3BlbmluZyB7XG4gICAgaW5pdCAoYm9hcmQpIHtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5hbGxTdGVwcztcbiAgICAgICAgaWYgKGJvYXJkLmJvYXJkW3NbMF1bMF1dW3NbMF1bMV1dICE9PSAxKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIGlmIChzLmxlbmd0aCA+IDIpIHJldHVybiBmYWxzZTtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgbWF0aC5jb250YWluUG9pbnQoXG4gICAgICAgICAgICAgICAgW1xuICAgICAgICAgICAgICAgICAgICBbNiwgN10sXG4gICAgICAgICAgICAgICAgICAgIFs3LCA2XSxcbiAgICAgICAgICAgICAgICAgICAgWzgsIDddLFxuICAgICAgICAgICAgICAgICAgICBbNywgOF1cbiAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIHNbMV1cbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5odWF5dWUoYm9hcmQpO1xuICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgbWF0aC5jb250YWluUG9pbnQoXG4gICAgICAgICAgICAgICAgW1xuICAgICAgICAgICAgICAgICAgICBbNiwgNl0sXG4gICAgICAgICAgICAgICAgICAgIFs4LCA4XSxcbiAgICAgICAgICAgICAgICAgICAgWzgsIDZdLFxuICAgICAgICAgICAgICAgICAgICBbNiwgOF1cbiAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIHNbMV1cbiAgICAgICAgICAgIClcbiAgICAgICAgKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5wdXl1ZShib2FyZCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBodWF5dWUgKGJvYXJkKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfkvb/nlKjoirHmnIjlvIDlsYAnKTtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5zdGVwcztcbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgN10pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgOF07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNywgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgN10pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNywgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgOF07XG4gICAgICAgIH1cbiAgICB9XG4gICAgcHV5dWUgKGJvYXJkKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfkvb/nlKjmtabmnIjlvIDlsYAnKTtcbiAgICAgICAgdmFyIHMgPSBib2FyZC5zdGVwcztcbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgOF07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgNl0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbNiwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbOCwgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgNl07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hdGgucG9pbnRFcXVhbChzWzFdLCBbNiwgOF0pKSB7XG4gICAgICAgICAgICBpZiAocy5sZW5ndGggPT09IDIpIHJldHVybiBbOCwgOF07XG4gICAgICAgIH1cbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IG5ldyBvcGVuaW5nKCk7XG4iXX0=
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/math.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '6d5caTzoSZLOKmjwT1fWaK0', 'math');
// Script/AI/math.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var score_1 = require("./score");
var math = /** @class */ (function () {
    function math() {
        this.threshold = 1.15;
    }
    math.prototype.equal = function (a, b) {
        b = b || 0.01;
        return b >= 0
            ? a >= b / this.threshold && a <= b * this.threshold
            : a >= b * this.threshold && a <= b / this.threshold;
    };
    math.prototype.greatThan = function (a, b) {
        return b >= 0 ? a >= (b + 0.1) * this.threshold : a >= (b + 0.1) / this.threshold; // 注意处理b为0的情况，通过加一个0.1 做简单的处理
    };
    math.prototype.greatOrEqualThan = function (a, b) {
        return this.equal(a, b) || this.greatThan(a, b);
    };
    math.prototype.littleThan = function (a, b) {
        return b >= 0 ? a <= (b - 0.1) / this.threshold : a <= (b - 0.1) * this.threshold;
    };
    math.prototype.littleOrEqualThan = function (a, b) {
        return this.equal(a, b) || this.littleThan(a, b);
    };
    math.prototype.containPoint = function (arrays, p) {
        for (var i = 0; i < arrays.length; i++) {
            var a = arrays[i];
            if (a[0] === p[0] && a[1] === p[1])
                return true;
        }
        return false;
    };
    math.prototype.pointEqual = function (a, b) {
        return a[0] === b[0] && a[1] === b[1];
    };
    math.prototype.round = function (score) {
        var neg = score < 0 ? -1 : 1;
        var abs = Math.abs(score);
        if (abs <= score_1.default.ONE / 2)
            return 0;
        if (abs <= score_1.default.TWO / 2 && abs > score_1.default.ONE / 2)
            return neg * score_1.default.ONE;
        if (abs <= score_1.default.THREE / 2 && abs > score_1.default.TWO / 2)
            return neg * score_1.default.TWO;
        if (abs <= score_1.default.THREE * 1.5 && abs > score_1.default.THREE / 2)
            return neg * score_1.default.THREE;
        if (abs <= score_1.default.FOUR / 2 && abs > score_1.default.THREE * 1.5)
            return neg * score_1.default.THREE * 2;
        if (abs <= score_1.default.FIVE / 2 && abs > score_1.default.FOUR / 2)
            return neg * score_1.default.FOUR;
        return neg * score_1.default.FIVE;
    };
    return math;
}());
exports.default = new math();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcbWF0aC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGlDQUF3QjtBQUV4QjtJQUFBO1FBQ0ksY0FBUyxHQUFHLElBQUksQ0FBQztJQTJDckIsQ0FBQztJQTFDRyxvQkFBSyxHQUFMLFVBQU8sQ0FBQyxFQUFFLENBQUM7UUFDUCxDQUFDLEdBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQztRQUNkLE9BQU8sQ0FBQyxJQUFJLENBQUM7WUFDVCxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVM7WUFDcEQsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUM7SUFDN0QsQ0FBQztJQUNELHdCQUFTLEdBQVQsVUFBVyxDQUFDLEVBQUUsQ0FBQztRQUNYLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsNkJBQTZCO0lBQ3BILENBQUM7SUFDRCwrQkFBZ0IsR0FBaEIsVUFBa0IsQ0FBQyxFQUFFLENBQUM7UUFDbEIsT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNwRCxDQUFDO0lBQ0QseUJBQVUsR0FBVixVQUFZLENBQUMsRUFBRSxDQUFDO1FBQ1osT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMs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dXJjZXNDb250ZW50IjpbImltcG9ydCBTIGZyb20gJy4vc2NvcmUnO1xuXG5jbGFzcyBtYXRoIHtcbiAgICB0aHJlc2hvbGQgPSAxLjE1O1xuICAgIGVxdWFsIChhLCBiKSB7XG4gICAgICAgIGIgPSBiIHx8IDAuMDE7XG4gICAgICAgIHJldHVybiBiID49IDBcbiAgICAgICAgICAgID8gYSA+PSBiIC8gdGhpcy50aHJlc2hvbGQgJiYgYSA8PSBiICogdGhpcy50aHJlc2hvbGRcbiAgICAgICAgICAgIDogYSA+PSBiICogdGhpcy50aHJlc2hvbGQgJiYgYSA8PSBiIC8gdGhpcy50aHJlc2hvbGQ7XG4gICAgfVxuICAgIGdyZWF0VGhhbiAoYSwgYikge1xuICAgICAgICByZXR1cm4gYiA+PSAwID8gYSA+PSAoYiArIDAuMSkgKiB0aGlzLnRocmVzaG9sZCA6IGEgPj0gKGIgKyAwLjEpIC8gdGhpcy50aHJlc2hvbGQ7IC8vIOazqOaEj+WkhOeQhmLkuLow55qE5oOF5Ya177yM6YCa6L+H5Yqg5LiA5LiqMC4xIOWBmueugOWNleeahOWkhOeQhlxuICAgIH1cbiAgICBncmVhdE9yRXF1YWxUaGFuIChhLCBiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmVxdWFsKGEsIGIpIHx8IHRoaXMuZ3JlYXRUaGFuKGEsIGIpO1xuICAgIH1cbiAgICBsaXR0bGVUaGFuIChhLCBiKSB7XG4gICAgICAgIHJldHVybiBiID49IDAgPyBhIDw9IChiIC0gMC4xKSAvIHRoaXMudGhyZXNob2xkIDogYSA8PSAoYiAtIDAuMSkgKiB0aGlzLnRocmVzaG9sZDtcbiAgICB9XG4gICAgbGl0dGxlT3JFcXVhbFRoYW4gKGEsIGIpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuZXF1YWwoYSwgYikgfHwgdGhpcy5saXR0bGVUaGFuKGEsIGIpO1xuICAgIH1cblxuICAgIGNvbnRhaW5Qb2ludCAoYXJyYXlzLCBwKSB7XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXJyYXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgYSA9IGFycmF5c1tpXTtcbiAgICAgICAgICAgIGlmIChhWzBdID09PSBwWzBdICYmIGFbMV0gPT09IHBbMV0pIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBwb2ludEVxdWFsIChhLCBiKSB7XG4gICAgICAgIHJldHVybiBhWzBdID09PSBiWzBdICYmIGFbMV0gPT09IGJbMV07XG4gICAgfVxuXG4gICAgcm91bmQgKHNjb3JlKSB7XG4gICAgICAgIHZhciBuZWcgPSBzY29yZSA8IDAgPyAtMSA6IDE7XG4gICAgICAgIHZhciBhYnMgPSBNYXRoLmFicyhzY29yZSk7XG4gICAgICAgIGlmIChhYnMgPD0gUy5PTkUgLyAyKSByZXR1cm4gMDtcbiAgICAgICAgaWYgKGFicyA8PSBTLlRXTyAvIDIgJiYgYWJzID4gUy5PTkUgLyAyKSByZXR1cm4gbmVnICogUy5PTkU7XG4gICAgICAgIGlmIChhYnMgPD0gUy5USFJFRSAvIDIgJiYgYWJzID4gUy5UV08gLyAyKSByZXR1cm4gbmVnICogUy5UV087XG4gICAgICAgIGlmIChhYnMgPD0gUy5USFJFRSAqIDEuNSAmJiBhYnMgPiBTLlRIUkVFIC8gMikgcmV0dXJuIG5lZyAqIFMuVEhSRUU7XG4gICAgICAgIGlmIChhYnMgPD0gUy5GT1VSIC8gMiAmJiBhYnMgPiBTLlRIUkVFICogMS41KSByZXR1cm4gbmVnICogUy5USFJFRSAqIDI7XG4gICAgICAgIGlmIChhYnMgPD0gUy5GSVZFIC8gMiAmJiBhYnMgPiBTLkZPVVIgLyAyKSByZXR1cm4gbmVnICogUy5GT1VSO1xuICAgICAgICByZXR1cm4gbmVnICogUy5GSVZFO1xuICAgIH1cbn1cbmV4cG9ydCBkZWZhdWx0IG5ldyBtYXRoKCk7XG4iXX0=
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/statistic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '35054Pk8jFHdp7ab2wPI0m/', 'statistic');
// Script/AI/statistic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var arrary_1 = require("./arrary");
var Statistic = /** @class */ (function () {
    function Statistic() {
    }
    Statistic.prototype.init = function (size) {
        this.table = arrary_1.default.create(size, size);
    };
    Statistic.prototype.print = function (candidates) {
        console.log(this.table.map(function (r) {
            return r.map(function (i) { return ~~(Math.sqrt(i / 10000)); }).join(',');
        }));
        var max = 0;
        var p;
        for (var i = 0; i < candidates.length; i++) {
            var c = candidates[i];
            var s = this.table[c[0]][c[1]];
            if (s > max) {
                max = s;
                p = [c[0], c[1]];
            }
        }
        console.log('历史表推荐走法:', p);
    };
    return Statistic;
}());
exports.default = new Statistic();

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcc3RhdGlzdGljLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsbUNBQTZCO0FBRTdCO0lBQUE7SUF3QkEsQ0FBQztJQXRCRyx3QkFBSSxHQUFKLFVBQU0sSUFBSTtRQUNOLElBQUksQ0FBQyxLQUFLLEdBQUcsZ0JBQUssQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQzFDLENBQUM7SUFFRCx5QkFBSyxHQUFMLFVBQU8sVUFBVTtRQUNiLE9BQU8sQ0FBQyxHQUFHLENBQ1AsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDO1lBQ3RCLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxVQUFBLENBQUMsSUFBSSxPQUFBLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLEVBQXhCLENBQXdCLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDMUQsQ0FBQyxDQUFDLENBQ0wsQ0FBQztRQUNGLElBQUksR0FBRyxHQUFHLENBQUMsQ0FBQztRQUNaLElBQUksQ0FBQyxDQUFDO1FBQ04sS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFVBQVUsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDeEMsSUFBSSxDQUFDLEdBQUcsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3RCLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDL0IsSUFBSSxDQUFDLEdBQUcsR0FBRyxFQUFFO2dCQUNULEdBQUcsR0FBRyxDQUFDLENBQUM7Z0JBQ1IsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO2FBQ3BCO1NBQ0o7UUFDRCxPQUFPLENBQUMsR0FBRyxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUMvQixDQUFDO0lBQ0wsZ0JBQUM7QUFBRCxDQXhCQSxBQXdCQyxJQUFBO0FBRUQsa0JBQWUsSUFBSSxTQUFTLEVBQUUsQ0FBQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBhcnJheSBmcm9tICcuL2FycmFyeSc7XG5cbmNsYXNzIFN0YXRpc3RpYyB7XG4gICAgdGFibGU7XG4gICAgaW5pdCAoc2l6ZSkge1xuICAgICAgICB0aGlzLnRhYmxlID0gYXJyYXkuY3JlYXRlKHNpemUsIHNpemUpO1xuICAgIH1cblxuICAgIHByaW50IChjYW5kaWRhdGVzKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgdGhpcy50YWJsZS5tYXAoZnVuY3Rpb24gKHIpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gci5tYXAoaSA9PiB+fihNYXRoLnNxcnQoaSAvIDEwMDAwKSkpLmpvaW4oJywnKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICk7XG4gICAgICAgIHZhciBtYXggPSAwO1xuICAgICAgICB2YXIgcDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBjYW5kaWRhdGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB2YXIgYyA9IGNhbmRpZGF0ZXNbaV07XG4gICAgICAgICAgICB2YXIgcyA9IHRoaXMudGFibGVbY1swXV1bY1sxXV07XG4gICAgICAgICAgICBpZiAocyA+IG1heCkge1xuICAgICAgICAgICAgICAgIG1heCA9IHM7XG4gICAgICAgICAgICAgICAgcCA9IFtjWzBdLCBjWzFdXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb25zb2xlLmxvZygn5Y6G5Y+y6KGo5o6o6I2Q6LWw5rOVOicsIHApO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgbmV3IFN0YXRpc3RpYygpO1xuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/AI/score.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ad71b9YERBMr5FtFo6OeRij', 'score');
// Script/AI/score.ts

"use strict";
/*
 * 棋型表示
 * 用一个6位数表示棋型，从高位到低位分别表示
 * 连五，活四，眠四，活三，活二/眠三，活一/眠二, 眠一
 */
Object.defineProperty(exports, "__esModule", { value: true });
// 给单个棋型打分
var score = /** @class */ (function () {
    function score() {
        this.ONE = 10;
        this.TWO = 100;
        this.THREE = 1000;
        this.FOUR = 100000;
        this.FIVE = 10000000;
        this.BLOCKED_ONE = 1;
        this.BLOCKED_TWO = 10;
        this.BLOCKED_THREE = 100;
        this.BLOCKED_FOUR = 10000;
    }
    return score;
}());
exports.default = new score();
// 总分数
// var score = {
//   TWO: 'TWO', // 活二
//   TWO_THREE: 'TWO_THREE', // 双三
//   BLOCK_FOUR: 'BLOCKED_FOUR', // 冲四
//   FOUR_THREE: 'FOUR_THREE', // 冲四活三
//   FOUR: 'FOUR', // 活四
//   FIVE: 'FIVE', // 连五
// }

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcU2NyaXB0XFxBSVxcc2NvcmUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7O0dBSUc7O0FBRUgsVUFBVTtBQUVWO0lBQUE7UUFDSSxRQUFHLEdBQUcsRUFBRSxDQUFDO1FBQ1QsUUFBRyxHQUFHLEdBQUcsQ0FBQztRQUNWLFVBQUssR0FBRyxJQUFJLENBQUM7UUFDYixTQUFJLEdBQUcsTUFBTSxDQUFDO1FBQ2QsU0FBSSxHQUFHLFFBQVEsQ0FBQztRQUNoQixnQkFBVyxHQUFHLENBQUMsQ0FBQztRQUNoQixnQkFBVyxHQUFHLEVBQUUsQ0FBQztRQUNqQixrQkFBYSxHQUFHLEdBQUcsQ0FBQztRQUNwQixpQkFBWSxHQUFHLEtBQUssQ0FBQztJQUN6QixDQUFDO0lBQUQsWUFBQztBQUFELENBVkEsQUFVQyxJQUFBO0FBQ0Qsa0JBQWUsSUFBSSxLQUFLLEVBQUUsQ0FBQztBQUUzQixNQUFNO0FBQ04sZ0JBQWdCO0FBQ2hCLHNCQUFzQjtBQUN0QixrQ0FBa0M7QUFDbEMsc0NBQXNDO0FBQ3RDLHNDQUFzQztBQUN0Qyx3QkFBd0I7QUFDeEIsd0JBQXdCO0FBQ3hCLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICog5qOL5Z6L6KGo56S6XG4gKiDnlKjkuIDkuKo25L2N5pWw6KGo56S65qOL5Z6L77yM5LuO6auY5L2N5Yiw5L2O5L2N5YiG5Yir6KGo56S6XG4gKiDov57kupTvvIzmtLvlm5vvvIznnKDlm5vvvIzmtLvkuInvvIzmtLvkuowv55yg5LiJ77yM5rS75LiAL+ecoOS6jCwg55yg5LiAXG4gKi9cblxuLy8g57uZ5Y2V5Liq5qOL5Z6L5omT5YiGXG5cbmNsYXNzIHNjb3JlIHtcbiAgICBPTkUgPSAxMDtcbiAgICBUV08gPSAxMDA7XG4gICAgVEhSRUUgPSAxMDAwO1xuICAgIEZPVVIgPSAxMDAwMDA7XG4gICAgRklWRSA9IDEwMDAwMDAwO1xuICAgIEJMT0NLRURfT05FID0gMTtcbiAgICBCTE9DS0VEX1RXTyA9IDEwO1xuICAgIEJMT0NLRURfVEhSRUUgPSAxMDA7XG4gICAgQkxPQ0tFRF9GT1VSID0gMTAwMDA7XG59XG5leHBvcnQgZGVmYXVsdCBuZXcgc2NvcmUoKTtcblxuLy8g5oC75YiG5pWwXG4vLyB2YXIgc2NvcmUgPSB7XG4vLyAgIFRXTzogJ1RXTycsIC8vIOa0u+S6jFxuLy8gICBUV09fVEhSRUU6ICdUV09fVEhSRUUnLCAvLyDlj4zkuIlcbi8vICAgQkxPQ0tfRk9VUjogJ0JMT0NLRURfRk9VUicsIC8vIOWGsuWbm1xuLy8gICBGT1VSX1RIUkVFOiAnRk9VUl9USFJFRScsIC8vIOWGsuWbm+a0u+S4iVxuLy8gICBGT1VSOiAnRk9VUicsIC8vIOa0u+Wbm1xuLy8gICBGSVZFOiAnRklWRScsIC8vIOi/nuS6lFxuLy8gfVxuIl19
//------QC-SOURCE-SPLIT------
