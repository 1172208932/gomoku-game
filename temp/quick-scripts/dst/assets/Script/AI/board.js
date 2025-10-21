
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