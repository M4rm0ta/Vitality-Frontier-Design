# Vitality Frontier Design

**15 个网页动效 Skill**，每个都附中文接入指南和独立 HTML 示例。下载后用浏览器打开就能体验。

[下载完整 ZIP](https://github.com/M4rm0ta/Vitality-Frontier-Design/archive/refs/heads/main.zip) · [浏览技能目录](skills) · [查看交互测试](tests/smoke.cjs)

| [01　视差滚动 · Parallax Scroll](skills/vf-parallax/SKILL.md) | [08　遮罩展开 · Mask Reveal](skills/vf-mask-wipe/SKILL.md) |
| :---: | :---: |
| [![海岸日落随滚动分层移动，近处松林比远山移动得更快](gallery/parallax.gif)](skills/vf-parallax/SKILL.md) | [![夜色从山谷底部向上展开，夕阳变为弯月，再反向还原](gallery/mask-wipe.gif)](skills/vf-mask-wipe/SKILL.md) |
| 近岸先掠过，远山缓缓退去。 | 山形不动，夜色从谷底升起。 |

<details>
<summary>查看完整动效手册界面</summary>

![Vitality 网页动效手册，默认展示分层海岸日落视差](gallery/preview.jpg)

</details>

## 先看效果，再选技能

1. 解压整个仓库，用浏览器打开根目录的 [index.html](index.html)。在 GitHub 点开 HTML 看到的是源码，交互预览请用解压后的文件。
2. 桌面端从侧栏切换，手机端从顶部菜单切换。按预览下方的提示滚动、悬停或点按。也可以直接打开某一项的 `assets/demo.html`。
3. 把想用的 `skills/vf-…` 文件夹完整复制到目标项目的 `.agents/skills/`，或复制到个人目录 `~/.agents/skills/` 供多个项目使用。保留每项的 `SKILL.md`、`agents/` 和 `assets/`。详见 [Codex 技能目录说明](https://developers.openai.com/codex/skills/)。
4. 在目标项目的 Codex 中使用预览页的「复制」按钮提供的语句。例如安装 `vf-mask-wipe` 后，可以这样提出需求。

> 用 $vf-mask-wipe 让首页实景图随滚动从下往上揭开夜景，往回滚时还原。保留原导航和购买按钮，减少动态时把两幅图顺序展示。

仅预览无需安装。技能示例可以迁移到现有项目，注意按组件范围应用样式，并在组件卸载时回收事件监听、观察器和动画。

## 原片里的 9 种动效

根据 Leo边减边设计的[《网站设计师必懂的9种动效》](https://www.douyin.com/video/7711359316334234899)逐段核对。时间为主要演示画面的约略区间。示例重新设计了画面、文字和代码，未收录原视频、音轨或原站素材。交互参数为本库的实现选择。

| 顺序 | 演示时间 | 技能与说明 | 适合的需求 |
| --- | --- | --- | --- |
| 01 | 00:02–00:04 | [视差滚动](skills/vf-parallax/SKILL.md) · `$vf-parallax` | 首屏景物远慢近快 |
| 02 | 00:07–00:09 | [吸顶导航](skills/vf-sticky-nav/SKILL.md) · `$vf-sticky-nav` | 长页面保留章节入口 |
| 03 | 00:13–00:15 | [滚动渐显](skills/vf-scroll-reveal/SKILL.md) · `$vf-scroll-reveal` | 内容进入视口时依次露出 |
| 04 | 00:18–00:20 | [悬停菜单](skills/vf-hover-menu/SKILL.md) · `$vf-hover-menu` | 分类导航展开多栏链接 |
| 05 | 00:23–00:26 | [开场动画](skills/vf-brand-intro/SKILL.md) · `$vf-brand-intro` | 标志亮相后交给首屏 |
| 06 | 00:29–00:31 | [跑马灯](skills/vf-marquee/SKILL.md) · `$vf-marquee` | 合作标志匀速循环 |
| 07 | 00:34–00:37 | [横向滚动](skills/vf-horizontal-scroll/SKILL.md) · `$vf-horizontal-scroll` | 横向浏览作品，用户控制速度 |
| 08 | 00:40–00:42 | [遮罩展开](skills/vf-mask-wipe/SKILL.md) · `$vf-mask-wipe` | 下一张全幅图从下向上揭开 |
| 09 | 00:45–00:47 | [滚动叙事](skills/vf-scrollytelling/SKILL.md) · `$vf-scrollytelling` | 沿连续插画路径分章阅读 |

## 6 种精选扩展

| 顺序 | 技能与说明 | 适合的需求 | 设计与技术参考 |
| --- | --- | --- | --- |
| 10 | [列表重排](skills/vf-flip-sort/SKILL.md) · `$vf-flip-sort` | 排序后追踪同一列表项 | [Paul Lewis · FLIP Your Animations](https://aerotwist.com/blog/flip-your-animations/) |
| 11 | [双图对比](skills/vf-compare-slider/SKILL.md) · `$vf-compare-slider` | 拖动滑杆对照两张图 | [CodyHouse · Accessible Image Comparison](https://codyhouse.co/ds/components/info/accessible-img-compare-slider) |
| 12 | [磁吸按钮](skills/vf-magnetic-button/SKILL.md) · `$vf-magnetic-button` | 鼠标靠近时给主按钮轻微反馈 | [Codrops · Magnetic Buttons](https://tympanus.net/codrops/2020/08/05/magnetic-buttons/) |
| 13 | [路径描边](skills/vf-svg-draw/SKILL.md) · `$vf-svg-draw` | 按笔顺画出签名或路线 | [MDN · stroke-dashoffset](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-dashoffset) |
| 14 | [卡片堆叠](skills/vf-card-stack/SKILL.md) · `$vf-card-stack` | 逐张叠放案例封面 | [Bram.us · Scroll-driven card stack](https://www.bram.us/2024/10/13/scroll-driven-animated-card-stack-with-scroll-snap-events/) |
| 15 | [共享元素转场](skills/vf-shared-element/SKILL.md) · `$vf-shared-element` | 从缩略图连贯进入详情再返回 | [MDN · Using the View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using) |

## 怎么选

- 想在进入视口时播一次，选滚动渐显。希望反向滚动能还原进度，选遮罩展开或滚动叙事。
- 想让标志自动移动，选跑马灯。需要用户逐项阅读和操作，选横向滚动。
- 想对照同一构图的两个版本，选双图对比。希望把列表封面放大进入详情，选共享元素转场。

## 可访问性与验证

示例响应系统的「减少动态效果」偏好。跑马灯可以暂停，开场可以跳过，悬停菜单也可以点按或通过键盘展开。共享元素转场在缺少 View Transition API 时直接切换内容。相关设计参考 [WAI 导航展开模式](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)、[暂停与停止](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)和[交互触发的动画](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)。

如需复跑交互测试，在仓库根目录使用 Node.js 和 Playwright。以下依赖只用于测试。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/smoke.cjs
```

也可设置 `CHROME_PATH` 指向已有的 Chrome 可执行文件，跳过浏览器下载。测试覆盖每项主要交互、目录切换、触屏模拟及减少动态下的窄屏布局。模拟测试不能替代真机和读屏器验收。
