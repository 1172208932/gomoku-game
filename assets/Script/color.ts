/** @format */

import { xoxoGameData } from "./data";
import { resManager } from "./res";

const { ccclass, property } = cc._decorator;

@ccclass
export default class colorClass extends cc.Component {
  @property({ tooltip: "我的棋子", type: cc.Node })
  headleft_Node: cc.Node = null;
  @property({ tooltip: "我的闪电", type: cc.Node })
  sdleft_Node: cc.Node = null;
  @property({ tooltip: "对方的棋子", type: cc.Node })
  headright_Node: cc.Node = null;
  @property({ tooltip: "对方的闪电", type: cc.Node })
  sdright_Node: cc.Node = null;
  @property({ tooltip: "底座光", type: cc.Node })
  dzlight_Node: cc.Node = null;
  @property({ tooltip: "我的五子", type: cc.Node })
  line_Node: cc.Node = null;

  colorArr: string[] = ["blue", "green", "orange", "red", "yellow"];
  colorLeft: string;
  colorRight: string;
  // LIFE-CYCLE CALLBACKS:

  // onLoad () {}

  start() {}

  // update (dt) {}

  //   初始化头像等颜色
  initColor() {
    this.colorLeft = this.colorArr[xoxoGameData.colorLeft];
    this.colorRight = this.colorArr[xoxoGameData.colorRight];
    if (xoxoGameData.myType === 0) {
      //我是o
      resManager.setImg(this.headleft_Node, `/images/ho-${this.colorLeft}`);
      resManager.setImg(this.sdleft_Node, `/images/sd-${this.colorLeft}`);
      resManager.setImg(this.line_Node, `/images/o-${this.colorLeft}`);

      resManager.setImg(this.headright_Node, `/images/hx-${this.colorRight}`);
      resManager.setImg(this.sdright_Node, `/images/sd-${this.colorRight}`);
    } else {
      //我是x
      resManager.setImg(this.headleft_Node, `/images/hx-${this.colorLeft}`);
      resManager.setImg(this.sdleft_Node, `/images/sd-${this.colorLeft}`);
      resManager.setImg(this.line_Node, `/images/x-${this.colorLeft}`);

      resManager.setImg(this.headright_Node, `/images/ho-${this.colorRight}`);
      resManager.setImg(this.sdright_Node, `/images/sd-${this.colorRight}`);
    }
    // 底座
    if (xoxoGameData.bMyTurn) {
      resManager.setImg(this.dzlight_Node, `/images/dz-${this.colorLeft}`);
    } else {
      resManager.setImg(this.dzlight_Node, `/images/dz-${this.colorRight}`);
    }
  }
  chessAni(chess: cc.Node) {
    let spine = chess.getChildByName("spine").getComponent(sp.Skeleton);
    if (xoxoGameData.bMyTurn) {
      // 选择对应颜色粒子
      // 选择spine动画
      let aniIndex = xoxoGameData.spineColor[xoxoGameData.colorLeft];
      if (xoxoGameData.myType === 0) {
        // 粒子轨迹
        chess.getComponent(cc.Animation).play("o_particle");
        // o颜色
        spine.setAnimation(0, `o${aniIndex}`, false);
      } else {
        chess.getComponent(cc.Animation).play("x_particle");
        spine.setAnimation(0, `x${aniIndex}`, false);
      }
      // 粒子颜色
      chess.getChildByName(`o${aniIndex}_particle`).active = true;
      this.scheduleOnce(() => {
        chess.getChildByName(`o${aniIndex}_particle`).active = false;
      }, 0.6);
    } else {
      // 选择对应颜色粒子
      // 选择spine动画
      let aniIndex = xoxoGameData.spineColor[xoxoGameData.colorRight];
      if (xoxoGameData.myType === 0) {
        chess.getComponent(cc.Animation).play("x_particle");
        spine.setAnimation(0, `x${aniIndex}`, false);
      } else {
        chess.getComponent(cc.Animation).play("o_particle");
        spine.setAnimation(0, `o${aniIndex}`, false);
      }
      chess.getChildByName(`o${aniIndex}_particle`).active = true;
      this.scheduleOnce(() => {
        chess.getChildByName(`o${aniIndex}_particle`).active = false;
      }, 0.6);
    }
  }
  dzAni() {
    if (!xoxoGameData.bMyTurn) {
      resManager.setImg(this.dzlight_Node, `/images/dz-${this.colorRight}`);
    } else {
      resManager.setImg(this.dzlight_Node, `/images/dz-${this.colorLeft}`);
    }
  }
  lineAni(line: cc.Node) {
    let aniIndex: number;
    if (!xoxoGameData.bMyTurn) {
      // 选择对应颜色粒子
      // 选择spine动画
      aniIndex = xoxoGameData.spineColor[xoxoGameData.colorLeft];
    } else {
      aniIndex = xoxoGameData.spineColor[xoxoGameData.colorRight];
    }
    let spine = line.getChildByName("spine").getComponent(sp.Skeleton);
    let ab = "";
    switch (xoxoGameData.winType) {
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
    spine.setAnimation(0, `line${aniIndex}_${ab}`, false);
    let particle = line
      .getChildByName("particle")
      .getComponent(cc.ParticleSystem);
    particle.node.x = 0;
    particle.node.y = 0;
    let w;
    if (xoxoGameData.winType == 2 || xoxoGameData.winType == 3) {
      w = xoxoGameData.boxWidth * 6;
    } else {
      w = xoxoGameData.boxWidth * 4;
    }
    cc.tween(particle.node).to(1, { x: w }, { easing: "smooth" }).start();
    let particle1 = line
      .getChildByName("particle1")
      .getComponent(cc.ParticleSystem);
    particle1.node.x = 0;
    particle1.node.y = 0;
    cc.tween(particle1.node).to(0.8, { x: w }, { easing: "smooth" }).start();
    this.scheduleOnce(() => {
      particle1.node.active = false;
    }, 0.8);
  }
  borderColor(node: cc.Node) {
    if (xoxoGameData.bMyTurn) {
      resManager.setImg(node, `/images/k-${this.colorRight}`);
    } else {
      resManager.setImg(node, `/images/k-${this.colorLeft}`);
    }
  }
}
