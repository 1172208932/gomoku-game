import S from './score';

class math {
    threshold = 1.15;
    equal (a, b) {
        b = b || 0.01;
        return b >= 0
            ? a >= b / this.threshold && a <= b * this.threshold
            : a >= b * this.threshold && a <= b / this.threshold;
    }
    greatThan (a, b) {
        return b >= 0 ? a >= (b + 0.1) * this.threshold : a >= (b + 0.1) / this.threshold; // 注意处理b为0的情况，通过加一个0.1 做简单的处理
    }
    greatOrEqualThan (a, b) {
        return this.equal(a, b) || this.greatThan(a, b);
    }
    littleThan (a, b) {
        return b >= 0 ? a <= (b - 0.1) / this.threshold : a <= (b - 0.1) * this.threshold;
    }
    littleOrEqualThan (a, b) {
        return this.equal(a, b) || this.littleThan(a, b);
    }

    containPoint (arrays, p) {
        for (var i = 0; i < arrays.length; i++) {
            var a = arrays[i];
            if (a[0] === p[0] && a[1] === p[1]) return true;
        }
        return false;
    }

    pointEqual (a, b) {
        return a[0] === b[0] && a[1] === b[1];
    }

    round (score) {
        var neg = score < 0 ? -1 : 1;
        var abs = Math.abs(score);
        if (abs <= S.ONE / 2) return 0;
        if (abs <= S.TWO / 2 && abs > S.ONE / 2) return neg * S.ONE;
        if (abs <= S.THREE / 2 && abs > S.TWO / 2) return neg * S.TWO;
        if (abs <= S.THREE * 1.5 && abs > S.THREE / 2) return neg * S.THREE;
        if (abs <= S.FOUR / 2 && abs > S.THREE * 1.5) return neg * S.THREE * 2;
        if (abs <= S.FIVE / 2 && abs > S.FOUR / 2) return neg * S.FOUR;
        return neg * S.FIVE;
    }
}
export default new math();
