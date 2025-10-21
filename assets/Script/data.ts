export class xoxoGameData {
  static bMyTurn: boolean = false; //是否我的回合
  static myType: number = 0; //我是o还是x
  static colorLeft: number = 0; //左边颜色索引
  static colorRight: number = 0; //右边颜色索引
  static positions: Array<Array<obxy>> = [];
  static chessArrNum: Array<Array<number>> = []; //0:空 1:我 2:对方 3:障碍
  static gridLength: number = 13; //棋盘格数
  static boxWidth: number = 0; //盒子宽度
  // static initRandomZaw: number = 0; //初始化障碍物个数
  static djsNum: number = 60;
  static spineColor: number[] = [1, 2, 5, 4, 3]; //蓝绿橙红黄
  static winType: number = 0; // 横 竖 斜下 斜上
  static winPoint: number[] = []; //赢的起点
  static winPointEnd: number[] = []; //赢的终点
}

interface obxy {
  x: number;
  y: number;
}