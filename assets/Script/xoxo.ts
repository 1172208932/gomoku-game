/** @format */

import colorClass from "./color";
import { xoxoGameData } from "./data";
import { xoxoGameUtil } from "./util";
import AI from "./AI/ai";
import { resManager } from "./res";

const { ccclass, property } = cc._decorator;

@ccclass
export default class xoxoClass extends cc.Component {                                                                       
  @property({ tooltip: "棋盘", type: cc.Node })
  chessContentNode: cc.Node = null;
  @property({ tooltip: "toast", type: cc.Node })
  toast_Node: cc.Node = null;
  @property({ tooltip: "棋子预制体", type: cc.Prefab })
  chess_Prefab: cc.Prefab = null;
  @property({ tooltip: "五子连线预制体", type: cc.Prefab })
  line_Prefab: cc.Prefab = null;
  @property({ tooltip: "边框", type: cc.Prefab })
  border_Prefab: cc.Prefab = null;
  @property({ tooltip: "倒计时紫色", type: cc.Label })
  djszi_Label: cc.Label = null;
  @property({ tooltip: "倒计时红色", type: cc.Label })
  djshong_Label: cc.Label = null;
  @property({ tooltip: "呼吸蒙层", type: cc.Node })
  breatheMask_Node: cc.Node = null;
  @property({ tooltip: "由我开始", type: cc.Node })
  startMy_Node: cc.Node = null;
  @property({ tooltip: "由对方开始", type: cc.Node })
  startOther_Node: cc.Node = null;
  @property({ tooltip: "结束弹框", type: cc.Node })
  result_Node: cc.Node = null;
  @property({ tooltip: "再来一局弹框", type: cc.Node })
  over_Node: cc.Node = null;

  canClick: boolean;
  djsNum: number;
  colorClass: colorClass; //color class
  dzlight_Node: cc.Node;
  leftHd_Node: cc.Node;
  rightHd_Node: cc.Node;
  border_Node: cc.Node = null;

  // onLoad () {}

  start() {
    // 初始化棋格宽度
    const contentWidth = this.chessContentNode.width;
    this.chessContentNode.height = contentWidth;
    xoxoGameData.boxWidth = ~~(contentWidth / xoxoGameData.gridLength);
    this.colorClass = this.getComponent(colorClass);
    this.dzlight_Node = this.colorClass.dzlight_Node;
    this.leftHd_Node = this.colorClass.headleft_Node;
    this.rightHd_Node = this.colorClass.headright_Node;
    // 初始化
    this.init();
    // 棋盘点击事件
    this.chessContentNode.on(
      "touchend",
      (e: cc.Event.EventTouch) => {
        this.addChessEvent(e);
      },
      this
    );
  }

  // 倒计时
  djsEvent() {
    this.schedule(this.djsCallBack, 1);
  }
  djsCallBack() {
    this.djsNum--;
    if (this.djsNum <= 0) {
      if (xoxoGameData.bMyTurn) {
        // 对方赢
        this.result(2);
        console.log("倒计时结束，对方赢了");
      } else {
        // 自己赢
        this.result(1);
        console.log("倒计时结束，我赢了");
      }
    }
    if (this.djsNum > 0) {
      this.djszi_Label.string = this.djsNum.toString();
      this.djshong_Label.string = this.djsNum.toString();
      if (this.djsNum <= 5 && xoxoGameData.bMyTurn) {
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
      } else {
        this.djszi_Label.node.active = true;
        this.djshong_Label.node.active = false;
      }
    } else {
      this.djszi_Label.string = "0";
      this.djshong_Label.string = "0";
      this.breatheMask_Node.active = false;
      this.canClick = false;
    }
  }

  // 绘画棋子
  drawChess(data) {
    this.djsNum = xoxoGameData.djsNum;
    const { row, col } = data;
    // 添加棋子
    let chess: cc.Node = cc.instantiate(this.chess_Prefab);
    chess.x = xoxoGameData.positions[row][col].x;
    chess.y = xoxoGameData.positions[row][col].y;
    if (xoxoGameData.gridLength === 13) {
      chess.scale = 0.85;
    }
    this.chessContentNode.addChild(chess);
    this.colorClass.chessAni(chess);
    if (xoxoGameData.bMyTurn) {
      xoxoGameData.chessArrNum[row][col] = 1;
    } else {
      xoxoGameData.chessArrNum[row][col] = 2;
    }
    let isWin = this.isWin(row, col);
    xoxoGameData.bMyTurn = !xoxoGameData.bMyTurn;
    if (isWin) return;
    // 延时
    this.scheduleOnce(() => {
      this.dzAni();
      this.scheduleOnce(() => {
        this.colorClass.dzAni();
      }, 0.1);
      this.showBorder(row, col);
      this.canClick = true;
    }, 0.6);
    // 机器人下棋
    if (!xoxoGameData.bMyTurn) {
      this.canClick = false;
      this.scheduleOnce(() => {
        let location = AI.turn(row, col);
        let r = location[0];
        let c = location[1];
        this.scheduleOnce(() => {
          this.drawChess({ row: r, col: c });
        }, 0.3);
      }, 1.2);
    }
  }

  // 点击添加棋子
  addChessEvent(e: cc.Event.EventTouch) {
    const point = this.chessContentNode.convertToNodeSpaceAR(e.getLocation());
    const row = ~~(point.y / xoxoGameData.boxWidth);
    const col = ~~(point.x / xoxoGameData.boxWidth);
    // 判断是否空格子
    if (xoxoGameData.chessArrNum[row][col] === 0 && this.djsNum > 0) {
      if (xoxoGameData.bMyTurn && this.canClick) {
        this.canClick = false;
        this.breatheMask_Node.active = false;
        this.drawChess({ row, col });
      } else {
        this.toast_Node.active = true;
        this.toast_Node.getChildByName("msg").getComponent(cc.Label).string =
          "请等待您的对手落子";
        this.toast_Node.opacity = 255;
        cc.tween(this.toast_Node)
          .to(0.8, { opacity: 0 }, { easing: "quartIn" })
          .start();
      }
    }
  }

  showBorder(row, col) {
    // 显示最新下的子的框
    if (this.border_Node) {
      this.border_Node.destroy();
    }
    this.border_Node = cc.instantiate(this.border_Prefab);
    this.border_Node.width = xoxoGameData.boxWidth;
    this.border_Node.height = xoxoGameData.boxWidth;
    this.border_Node.x = xoxoGameData.positions[row][col].x;
    this.border_Node.y = xoxoGameData.positions[row][col].y;
    this.border_Node.opacity = 0;
    this.chessContentNode.addChild(this.border_Node);
    this.colorClass.borderColor(this.border_Node);
    cc.tween(this.border_Node)
      .to(1, { opacity: 255 }, { easing: "elasticOut" })
      .start();
    // AudioManager.getIns().playBundleEffect("resources/Audio/changeturn");
  }

  dzAni() {
    if (!xoxoGameData.bMyTurn) {
      cc.tween(this.dzlight_Node)
        .to(0.5, { x: this.rightHd_Node.x }, { easing: "cubicOut" })
        .start();
    } else {
      cc.tween(this.dzlight_Node)
        .to(0.5, { x: this.leftHd_Node.x }, { easing: "cubicOut" })
        .start();
    }
  }

  isWin(row, col) {
    // 判断胜利
    if (xoxoGameUtil.isWin(row, col)) {
      this.canClick = false;
      // AudioManager.getIns().playBundleEffect("resources/Audio/wuzi");
      let line: cc.Node = cc.instantiate(this.line_Prefab);
      line.x =
        xoxoGameData.positions[xoxoGameData.winPoint[0]][
          xoxoGameData.winPoint[1]
        ].x;
      line.y =
        xoxoGameData.positions[xoxoGameData.winPoint[0]][
          xoxoGameData.winPoint[1]
        ].y;
      if (xoxoGameData.gridLength === 13) {
        line.scale = 0.85;
      }
      this.scheduleOnce(() => {
        this.chessContentNode.addChild(line);
        this.colorClass.lineAni(line);
      }, 1);
      if (xoxoGameData.bMyTurn) {
        // 我赢
        this.result(1);
        console.log("我赢了");
      } else {
        // 对方赢
        console.log("我输了");
        this.result(2);
      }
      return true;
    } else {
      // 没棋子下，和棋
      const locations = xoxoGameUtil.getEmptyLocations(0);
      if (locations.length === 0) {
        console.log("和棋");
        this.result(3);
        return true;
      }
    }
  }

  result(num: number) {
    this.unschedule(this.djsCallBack);
    this.scheduleOnce(() => {
      this.result_Node.active = true;
      const sk = this.result_Node
        .getChildByName("result")
        .getComponent(sp.Skeleton);
      const title = this.over_Node.getChildByName("title");
      if (num === 1) {
        sk.setAnimation(0, "animation1", false);
        resManager.setImg(title, `/images/common_result_ui_title_sl`);
        // AudioManager.getIns().playBundleEffect('resources/Audio/v');
      } else if (num === 2) {
        sk.setAnimation(0, "animation2", false);
        resManager.setImg(title, `/images/common_result_ui_title_sb`);
        // AudioManager.getIns().playBundleEffect('resources/Audio/f');
      } else {
        sk.setAnimation(0, "animation3", false);
        resManager.setImg(title, `/images/common_result_ui_title_pj`);
        // AudioManager.getIns().playBundleEffect('resources/Audio/p');
      }
      this.scheduleOnce(() => {
        this.result_Node.active = false;
        this.over_Node.active = true;
      }, 2);
    }, 2.5);
  }

  again() {
    this.init();
  }

  init() {
    this.initData();
    this.initState();
    this.djsEvent();
    this.node.getComponent(colorClass).initColor();
  }

  // 初始化组件状态
  initState() {
    this.chessContentNode.removeAllChildren();
    this.over_Node.active = false;
    this.breatheMask_Node.active = false;
    this.canClick = true;
    this.toast_Node.active = false;
    this.toast_Node.opacity = 255;
    this.djszi_Label.node.active = true;
    this.djshong_Label.node.active = false;
    // 底座
    if (xoxoGameData.bMyTurn) {
      this.dzlight_Node.x = this.leftHd_Node.x;
      this.startMy_Node.active = true;
      this.startMy_Node.opacity = 0;
      cc.tween(this.startMy_Node)
        .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
        .to(0.5, { opacity: 0 }, { easing: "quartIn" })
        .start();
    } else {
      this.dzlight_Node.x = this.rightHd_Node.x;
      this.canClick = false;
      this.startOther_Node.active = true;
      this.startOther_Node.opacity = 0;
      cc.tween(this.startOther_Node)
        .to(1.5, { opacity: 255 }, { easing: "quartInOut" })
        .to(0.5, { opacity: 0 }, { easing: "quartIn" })
        .start();
      this.scheduleOnce(() => {
        this.drawChess({ row: 6, col: 6 });
        AI.set(6, 6, 2);
      }, 2);
    }
  }

  // 初始化数据
  initData() {
    AI.start();
    this.djsNum = xoxoGameData.djsNum;
    if (localStorage.getItem("myFirst") == "1") {
      xoxoGameData.bMyTurn = true;
      localStorage.setItem("myFirst", "2");
    } else {
      xoxoGameData.bMyTurn = false;
      localStorage.setItem("myFirst", "1");
    }
    // xoxoGameData.bMyTurn = !!xoxoGameUtil.randomNum(0, 1);
    if (xoxoGameData.bMyTurn) console.log("由我开局");
    xoxoGameData.colorLeft = xoxoGameUtil.randomNum(0, 4);
    let colorarr: number[] = [0, 1, 2, 3, 4];
    colorarr.splice(xoxoGameData.colorLeft, 1);
    xoxoGameData.colorRight = colorarr[xoxoGameUtil.randomNum(0, 3)];
    // 确定我是o还是x 0: o
    xoxoGameData.myType = xoxoGameUtil.randomNum(0, 1);
    xoxoGameData.positions = [];
    xoxoGameData.chessArrNum = [];
    // i: 行 j: 列
    for (let i = 0; i < xoxoGameData.gridLength; i++) {
      xoxoGameData.positions.push([]);
      xoxoGameData.chessArrNum.push([]);
      for (let j = 0; j < xoxoGameData.gridLength; j++) {
        const x = ~~(xoxoGameData.boxWidth * (j + 0.55));
        const y = ~~(xoxoGameData.boxWidth * (i + 0.55));
        xoxoGameData.positions[i][j] = { x, y };
        xoxoGameData.chessArrNum[i][j] = 0;
      }
    }
  }
}
