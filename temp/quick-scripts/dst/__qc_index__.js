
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