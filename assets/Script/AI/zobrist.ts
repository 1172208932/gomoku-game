import { xoxoGameData } from '../data';
import R from './role';
class Zobrist {
    size = xoxoGameData.gridLength;
    code;
    com;
    hum;
    init () {
        this.com = [];
        this.hum = [];
        for (var i = 0; i < this.size * this.size; i++) {
            this.com.push(this._rand());
            this.hum.push(this._rand());
        }

        this.code = this._rand();
    }
    _rand () {
        return ~~(Math.random() * 100000000 + 1);
    }
    go (x, y, role) {
        var index = this.size * x + y;
        this.code ^= role == R.com ? this.com[index] : this.hum[index];
        return this.code;
    }
}

var z = new Zobrist();
z.init();

export default z;
