# 网络设备高级应用 · 命题实证 14 集

> 毕业设计配套教学网站：把 14 段教学视频、14 条可反驳命题、14 个唯一条件反证和 42 道随堂练习组织成一套翻页式学习流程。
>
> **零依赖、零构建、纯静态**：无需 npm、无需框架、无第三方 CDN；双击 `index.html` 即可运行。
>
> 🌐 在线地址：**https://panyuxuan-ops.github.io/network-device-advanced-14/**
>
> 📦 仓库地址：https://github.com/Panyuxuan-Ops/network-device-advanced-14

---

## 一、这个站是什么

每一集是一集「实证」：

- **一集只证一条命题**（主题原句 = 这一集动画证明的原理）；
- **S4 反证只改一个关键条件**（改掉它，结论立刻不成立）；
- 围绕它配 6 页学习流程 + 一段教学视频 + 3 道随堂选择题；
- 术语全用**华为版**；画面里不得出现时长/进度/时间码/命令行。

参考同类项目（[network-device-course](https://gitee.com/Xsy20060329/network-device-course)）的工程做法：纯静态站 + 数据驱动 + 视频播完自动弹题。

## 二、目录结构

```
毕业设计/
├── index.html                  首页：14 集 · 4 单元 · 42 题 · 使用三步
├── catalog.html                课程目录：14 集卡片，可按单元筛选
├── propositions.html           命题表：14 条命题 + 反证 + 出处（一页纸）
├── lessons/
│   ├── 01.html … 14.html       每集学习页（6 页翻页，内容由 lesson.js 按集渲染）
├── animations/
│   └── 1.html … 14.html        交互版动画（原 epNN.html，可暂停/字幕/任意秒跳转）
├── assets/
│   ├── css/style.css           全站样式（深色科技风、幻灯片、弹窗、响应式）
│   ├── js/
│   │   ├── config.js           站点参数：标题、作者、视频来源、GitHub 仓库
│   │   ├── data.js             全部内容数据：4 单元 + 14 集 + 42 题
│   │   ├── common.js           导航、首页/目录/命题表渲染、学习进度
│   │   └── lesson.js           翻页引擎、视频播完弹题、答案折叠、进度存储
│   └── posters/01.jpg … 14.jpg 视频封面（ffmpeg 抽帧）
├── 1.mp4 … 14.mp4              教学视频（与 index.html 同目录）
├── 启动网站.bat                 一键本地预览（优先起本地 http，没有则直接打开）
├── README.md
└── LICENSE                     MIT
```

> 视频放在站点根目录；学习页里的引用是 `../1.mp4`。`config.js` 的 `videoBase` 为空。

## 三、本地怎么跑

**方式 1（推荐）**：双击 `启动网站.bat`。
脚本会优先用 Python 起一个本地 http 服务（`http://127.0.0.1:8080/`）并打开浏览器；没有 Python 时直接以 `file://` 打开 `index.html`。

**方式 2**：直接双击 `index.html`。

**方式 3**：命令行起静态服务器：

```bash
python -m http.server 8080 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8080/
```

## 四、每一集的学习页：6 页

| 页 | 内容 |
|---|---|
| 1 · 命题卡 | 主题原句（大字）+ 课程节 + 档位 + 出处 |
| 2 · 条件与机制 | 三条要点，把条件铺清楚 |
| 3 · 反证 | S4 唯一改动的条件 + 改动之后 |
| 4 · 视频 | 本集视频；**只有完整播放结束才自动弹出 3 道题** |
| 5 · 随堂练习 | 3 道单选；答案默认隐藏，点「查看答案」展开解析 |
| 6 · 小结 | 三条要点 + 下一集入口 |

快捷键：`←` `→` `Home` `End` 翻页；弹窗 `Esc` 关闭。

## 五、改内容只改一个文件：`assets/js/data.js`

每集一条记录：

```js
{
  id: "01", no: "EP01", unit: 1, title: "VLAN 之间，ARP 过不去",
  grade: "A", video: "1.mp4", duration: "03:57",
  theorem: "……分属不同 VLAN 的两台 PC……无法完成 ARP……",
  counter: "PC2 的接入端口 VLAN 20 → VLAN 10，立刻通。",
  source: "3.1.1 实训任务一：RSTP 的缺陷验证",
  tags: ["VLAN","ARP","Trunk"],
  guide: [/* 3 条 */], takeaways: [/* 3 条 */],
  quiz: [ { q:"…", options:["A","B","C","D"], answer:0, explain:"…" }, /* ×3 */ ]
}
```

- 换视频：把新的 `N.mp4` 放到根目录（同名覆盖）即可；
- 换封面：覆盖 `assets/posters/01.jpg` 等；
- 换题目：改 `quiz`（固定 3 题）；
- 换单元：改 `units`。

## 六、视频来源与线上部署

- 本地 / `file://`：直接读根目录的 `1.mp4 – 14.mp4`。
- 线上：改 `assets/js/config.js` 的 `REMOTE_VIDEO_BASE`：

```js
REMOTE_VIDEO_BASE: "https://raw.githubusercontent.com/Panyuxuan-Ops/<仓库名>/main/videos/"
```

非本机访问时，学习页会从该地址取视频。

**GitHub Pages 步骤（概要）**：

1. 新建仓库（如 `network-device-advanced-14`）；
2. 推送本站源码 + `videos/1.mp4…`（注意：单文件 >100 MB 不可用；本站视频 ≤ 26 MB，可直传 GitHub，但仓库总大小建议 <1 GB）；
3. Settings → Pages → Deploy from a branch → `main` / `/ (root)`；
4. 等 1–2 分钟，访问 `https://<用户名>.github.io/<仓库名>/`。

> 若把视频随源码放仓库会让仓库变得很大，可把视频放到 Release 资产 / 对象存储，再把 `REMOTE_VIDEO_BASE` 指过去。

## 七、自检（本地跑过的）

```text
JS 语法：config.js / data.js / common.js / lesson.js 均通过 node --check
数据：14 集 × 3 题 = 42 题，每题 4 选项、answer 0–3、explain 非空
页面：14 个 lesson 页 data-ep 与 data.js 的 id 一一对应
封面：14 张 poster 由 14 个视频抽帧生成
```

## 八、许可

代码 MIT；视频与课程资料版权归原作者所有，仅供教学与学习交流使用。
