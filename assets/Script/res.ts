/** @format */
class ResManager {
  constructor() {}
  setImg(item, url: string) {
    let node = item.node ? item.node : item;
    cc.resources.load(url, cc.SpriteFrame, (err, asset) => {
      node.getComponent(cc.Sprite).spriteFrame = asset;
    });
  }
}
export const resManager = new ResManager();
