/* 站点配置：换视频、换仓库、换署名只改这里 */
window.SITE_CONFIG = {
  title: "网络设备高级应用 · 命题实证 14 集",
  subtitle: "每个实验只证一条机制命题，并亲手把它推翻一次",
  author: "潘雨轩",
  license: "MIT",

  /* 本地：视频与 index.html 同目录（lessons 页用 ../） */
  videoBase: "",

  /* 线上：对象存储 / GitHub raw；结尾保留 /。留空 = 始终用本地视频 */
  REMOTE_VIDEO_BASE: "",

  /* GitHub 仓库（放 README、源码；视频随仓库或外部托管） */
  repoUrl: "https://github.com/Panyuxuan-Ops/network-device-advanced-14",

  /* 只读本地 http / file:// 这两类地址时才用本地视频 —— 和参考站一样的判定 */
  isLocalHost() {
    const h = location.hostname;
    return !h || h === "localhost" || h === "127.0.0.1" || location.protocol === "file:";
  },
  videoSrc(file) {
    if (this.isLocalHost() || !this.REMOTE_VIDEO_BASE) {
      return "../" + (this.videoBase ? this.videoBase + "/" : "") + file;
    }
    return this.REMOTE_VIDEO_BASE + file;
  }
};
