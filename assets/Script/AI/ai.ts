import m from './negamax';
import R from './role';
import config from './config';
import board from './board';
import opening from './opening';
import { xoxoGameData } from "../data";

class AiClass {
    //初始化,开始游戏
    // first 是否电脑先手
    start () {
        board.init(xoxoGameData.gridLength);
    }

    //电脑下棋
    begin () {
        let p;
        if (board.allSteps.length > 1) {
            p = opening.init(board);
        }
        p = p || m(undefined, config.searchDeep);
        board.put(p, R.com);
        return p;
    }

    //下子并计算
    turn (x, y) {
        this.set(x, y, R.hum);
        return this.begin();
    }

    //只下子，不做计算
    set (x, y, r) {
        board.put([x, y], r);
    }
}
export default new AiClass();
