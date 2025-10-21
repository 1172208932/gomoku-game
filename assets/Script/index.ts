const { ccclass, property } = cc._decorator;

@ccclass
export default class Home extends cc.Component {
  @property({ tooltip: "开始按钮", type: cc.Node })
  btnStart: cc.Node = null;

  @property({ tooltip: "侧边栏", type: cc.Node })
  btnJump: cc.Node = null;

  onLoad() {
    // 监听从后台返回（用于判断是否从侧边栏回来）
    if (typeof tt !== "undefined" && tt && tt.onShow) {
      tt.onShow((res: any) => {
        // 抖音文档：从侧边栏进入会多两个字段
        // launch_from = 'homepage'  &&  location = 'sidebar_card'
        const fromSidebar =
          res?.launch_from === "homepage" && res?.location === "sidebar_card";
        if (fromSidebar) {
          this.onSidebarReturnReward();
        }
      });
    }
  }

  onClickGoSidebar() {
    if (typeof tt === "undefined" || !tt) {
      return;
    }

    // （可选）检查宿主是否支持“侧边栏场景”
    if (tt.checkScene) {
      tt.checkScene({
        scene: "sidebar",
        success: () => {
          this.openSidebar();
        },
        fail: (err) => {
          console.log("checkScene fail:", err);
        },
      });
    } else {
      // 旧基础库没有 checkScene，就直接尝试跳转
      this.openSidebar();
    }
  }

  private openSidebar() {
    // （可选）如果你要对接“福利活动”，可以先拿活动id再跳（需 ≥ 2.?? 见文档）
    // tt.getSidebarActivity?.({
    //   success: (res) => {
    //     const activityId = res?.data?.[0];
    //     this.doNavigateSidebar(activityId);
    //   },
    //   fail: () => this.doNavigateSidebar(),
    // });

    this.doNavigateSidebar();
  }

  private doNavigateSidebar(activityId?: string) {
    tt.navigateToScene?.({
      scene: "sidebar",
      // 一般不必传 activityId；若接运营活动，则传
      // activityId,
      success: () => {
        console.log("navigateToScene -> sidebar success");
      },
      fail: (err) => {
        console.log("navigateToScene fail:", err);
      },
    });
  }
  private onSidebarReturnReward() {
    // TODO: 发放奖励、弹提示等（示例）
    // 例如：加金币/道具
    // GameStore.addCoins(50);
    // 弹窗/UI动效...
  }

  start() {
    this.btnStart.on(cc.Node.EventType.TOUCH_END, this.onClickStart, this);
    if (this.btnJump) {
      this.btnJump.on(
        cc.Node.EventType.TOUCH_END,
        this.onClickGoSidebar,
        this
      );
    }
  }

  onClickStart() {
    cc.director.loadScene("xoxo");
  }
}