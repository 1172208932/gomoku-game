/** @format */

import { xoxoGameData } from "./data";
class xoxoGameUtilClass {
  // 两数随机 包含
  randomNum(n1: number, n2: number) {
    n1 = Math.min(n1, n2);
    n2 = Math.max(n1, n2);
    return Math.round(Math.random() * (n2 - n1) + n1);
  }

  // 随机一个障碍格子
  getZawLocations(): number[] {
    const locations = this.getEmptyLocations(0);
    const obj = locations[~~(Math.random() * locations.length)];
    xoxoGameData.chessArrNum[obj.row][obj.col] = 3;
    const [a, b] = [obj.row, obj.col];
    return [a, b];
  }

  // 找出相应的格子
  getEmptyLocations(num: number) {
    let locations = [];
    for (let i = 0; i < xoxoGameData.gridLength; i++) {
      for (let j = 0; j < xoxoGameData.gridLength; j++) {
        if (xoxoGameData.chessArrNum[i][j] === num) {
          locations.push({ row: i, col: j });
        }
      }
    }
    return locations;
  }

  // 判断胜利
  isWin(row: number, col: number) {
    let nowChess = xoxoGameData.bMyTurn ? 1 : 2;
    let chNum = 0; // >=5则赢

    // 行判断输赢
    for (let i = 0; i < xoxoGameData.gridLength; i++) {
      if (xoxoGameData.chessArrNum[row][i] === nowChess) {
        chNum++;
        if (chNum >= 5) {
          xoxoGameData.winType = 0;
          xoxoGameData.winPoint = [row, i - 4];
          xoxoGameData.winPointEnd = [row, i];
          return true;
        }
      } else {
        chNum = 0;
      }
    }

    // 列判断输赢
    chNum = 0;
    for (let i = 0; i < xoxoGameData.gridLength; i++) {
      if (xoxoGameData.chessArrNum[i][col] === nowChess) {
        chNum++;
        if (chNum >= 5) {
          xoxoGameData.winType = 1;
          xoxoGameData.winPoint = [i, col];
          xoxoGameData.winPointEnd = [i - 4, col];
          return true;
        }
      } else {
        chNum = 0;
      }
    }

    // 右下斜行判断输赢
    chNum = 0;
    // xoxoGameData.gridLength - 1  替换 10
    let pointRow = Math.min(row + col, xoxoGameData.gridLength - 1);
    let pointCol: number;
    let length: number;
    if (row + col >= xoxoGameData.gridLength - 1) {
      pointCol = row + col - (xoxoGameData.gridLength - 1);
      length = xoxoGameData.gridLength - 1 - pointCol + 1;
    } else {
      pointCol = 0;
      length = pointRow + 1;
    }
    for (let i = 0; i < length; i++) {
      if (xoxoGameData.chessArrNum[pointRow - i][pointCol + i] === nowChess) {
        chNum++;
        if (chNum >= 5) {
          xoxoGameData.winType = 2;
          xoxoGameData.winPoint = [pointRow - i + 4, pointCol + i - 4];
          xoxoGameData.winPointEnd = [pointRow - i, pointCol + i];
          return true;
        }
      } else {
        chNum = 0;
      }
    }

    // 右上斜行判断输赢
    chNum = 0;
    pointRow = Math.max(row - col, 0);
    if (row - col <= 0) {
      pointCol = col - row;
      length = xoxoGameData.gridLength - 1 - pointCol + 1;
    } else {
      pointCol = 0;
      length = xoxoGameData.gridLength - 1 - pointRow + 1;
    }
    for (let i = 0; i < length; i++) {
      if (xoxoGameData.chessArrNum[pointRow + i][pointCol + i] === nowChess) {
        chNum++;
        if (chNum >= 5) {
          xoxoGameData.winType = 3;
          xoxoGameData.winPoint = [pointRow + i - 4, pointCol + i - 4];
          xoxoGameData.winPointEnd = [pointRow + i, pointCol + i];
          return true;
        }
      } else {
        chNum = 0;
      }
    }
  }
}

export const xoxoGameUtil = new xoxoGameUtilClass();
