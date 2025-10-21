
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