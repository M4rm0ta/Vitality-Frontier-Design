const effects = [
  {
    "name": "vf-parallax",
    "title": "视差滚动",
    "en": "Parallax Scroll",
    "action": "向下滚动，看近岸与远山错开",
    "brief": "让近景比远景移动得快，为平面画面营造纵深。适合有明确前后层次的首屏。",
    "prompt": "给当前首页做分层视差，近景比背景移动得快，保留原有标题和链接，减弱动态时展示静态构图",
    "at": "00:02–00:04"
  },
  {
    "name": "vf-sticky-nav",
    "title": "吸顶导航",
    "en": "Sticky Navigation",
    "action": "向下滚动让导航吸顶，或点章节名跳转",
    "brief": "让章节操作始终在手边。导航到达视口顶部后停住，当前章节随阅读位置更新。",
    "prompt": "给产品页加吸顶章节导航，处理移动端换行、锚点遮挡和当前章节高亮",
    "at": "00:07–00:09"
  },
  {
    "name": "vf-scroll-reveal",
    "title": "滚动渐显",
    "en": "Scroll Reveal",
    "action": "滚动到下组海报，看同一行依次显现",
    "brief": "让进入视口的内容依次淡入，把注意力引向新的分组。回看时保留已经读过的内容。",
    "prompt": "让作品列表进入视口时分组渐显，回滚不重复播放，键盘聚焦和减少动态时立即显示",
    "at": "00:13–00:15"
  },
  {
    "name": "vf-hover-menu",
    "title": "悬停菜单",
    "en": "Hover Menu",
    "action": "悬停或点按「系列」，按 Esc 收起",
    "brief": "从导航展开多栏链接，让用户在当前页面就能看清下一步去哪里。",
    "prompt": "把现有分类导航做成可悬停展开的多栏菜单，触屏可点按，Esc 关闭并恢复焦点",
    "at": "00:18–00:20"
  },
  {
    "name": "vf-brand-intro",
    "title": "开场动画",
    "en": "Brand Intro",
    "action": "点击「重播开场」，也可以在动画中跳过",
    "brief": "用一个短促的标志动作引出首屏。标题与操作提前就位，动画随时可以跳过。",
    "prompt": "为品牌首页加一次短标志开场，支持跳过、直接访问内页锚点和减少动态",
    "at": "00:23–00:26"
  },
  {
    "name": "vf-marquee",
    "title": "跑马灯",
    "en": "Seamless Marquee",
    "action": "看标志循环移动，点暂停或继续",
    "brief": "让一组标志以均匀速度连续经过视口。保留暂停按钮，方便读者停下来看。",
    "prompt": "把合作方标志做成无缝循环展示带，支持暂停，减少动态时显示静态列表",
    "at": "00:29–00:31"
  },
  {
    "name": "vf-horizontal-scroll",
    "title": "横向滚动",
    "en": "Horizontal Scroll",
    "action": "左右滑动卡片，或点箭头翻页",
    "brief": "让读者自己控制浏览节奏。露出下一张卡片的一部分，提示横向还有内容。",
    "prompt": "把作品卡片做成横向吸附列表，支持触摸、方向键和按钮，保留页面纵向滚动",
    "at": "00:34–00:37"
  },
  {
    "name": "vf-mask-wipe",
    "title": "遮罩展开",
    "en": "Mask Reveal",
    "action": "向下滚动揭开夜景，向上滚动还原",
    "brief": "两张画面保持原来的尺寸，只移动它们之间的分界线。适合展示同一场景的两种状态。",
    "prompt": "在两幅主视觉之间实现随滚动从下往上的遮罩展开，支持反向滚动和静态降级",
    "at": "00:40–00:42"
  },
  {
    "name": "vf-scrollytelling",
    "title": "滚动叙事",
    "en": "Scrollytelling",
    "action": "沿曲线向下滚动，依次阅读三个章节",
    "brief": "以一条贯穿页面的路径串起多个场景，让图形进度和章节内容一起推进。",
    "prompt": "把现有三段故事排成一条连续 SVG 插画路径，随着滚动显示各章并支持回看",
    "at": "00:45–00:47"
  },
  {
    "name": "vf-flip-sort",
    "title": "列表重排",
    "en": "FLIP Reorder",
    "action": "切换排序，跟踪同一张唱片的新位置",
    "brief": "重新排序时让每项沿路径移动到新位置，帮助读者追踪刚才关注的对象。",
    "prompt": "给当前列表加 FLIP 排序动画，快速连点也要平滑，DOM 与阅读顺序同步",
    "ref": [
      "Paul Lewis · FLIP Your Animations",
      "https://aerotwist.com/blog/flip-your-animations/"
    ]
  },
  {
    "name": "vf-compare-slider",
    "title": "双图对比",
    "en": "Image Comparison",
    "action": "左右拖动分界线，或聚焦后用方向键微调",
    "brief": "保持两张图的构图对齐，让读者用拖动距离决定左右各显示多少。",
    "prompt": "为两张对齐的图片加前后对比滑杆，支持键盘、触屏、百分比读数和无脚本回退",
    "ref": [
      "CodyHouse · Accessible Image Comparison",
      "https://codyhouse.co/ds/components/info/accessible-img-compare-slider"
    ]
  },
  {
    "name": "vf-magnetic-button",
    "title": "磁吸按钮",
    "en": "Magnetic Button",
    "action": "在按钮边缘移动指针，再点击切换配色",
    "brief": "让按钮的视觉层轻微靠近指针，移出后回弹。真实点击区固定，操作不会追着鼠标跑。",
    "prompt": "给主行动按钮做轻量磁吸回弹，保留点击区域和业务事件，触屏或减少动态时静止",
    "ref": [
      "Codrops · Magnetic Buttons",
      "https://tympanus.net/codrops/2020/08/05/magnetic-buttons/"
    ]
  },
  {
    "name": "vf-svg-draw",
    "title": "路径描边",
    "en": "SVG Line Drawing",
    "action": "点击「重新描绘」，观察线条沿路径绘制",
    "brief": "沿着笔画方向画出一条完整的线，适合签名、路线图和线性标志。",
    "prompt": "让当前 SVG 沿真实路径分笔描绘，支持重播，减少动态时保持完整图形",
    "ref": [
      "MDN · stroke-dashoffset",
      "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-dashoffset"
    ]
  },
  {
    "name": "vf-card-stack",
    "title": "卡片堆叠",
    "en": "Stacking Cards",
    "action": "向下滚动，观察下一张卡片压住上一张",
    "brief": "让每张卡片在不同高度停下。前一张保留一条可辨识的边，提示已经浏览过的顺序。",
    "prompt": "将案例封面编排为原生滚动卡片堆叠，短屏、放大或减少动态时回到正常列表",
    "ref": [
      "Bram.us · Scroll-driven card stack",
      "https://www.bram.us/2024/10/13/scroll-driven-animated-card-stack-with-scroll-snap-events/"
    ]
  },
  {
    "name": "vf-shared-element",
    "title": "共享元素转场",
    "en": "Shared Element",
    "action": "点击唱片封面进入详情，再点返回或按 Esc",
    "brief": "让同一个封面从列表移动到详情。用户能看清打开的是哪一项，返回后仍能找到它。",
    "prompt": "为列表与详情添加共享封面转场，保留返回位置、键盘焦点和不支持 API 时的直接切换",
    "ref": [
      "MDN · Using the View Transition API",
      "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using"
    ]
  }
]
const get = selector => document.querySelector(selector)
const links = [...document.querySelectorAll('nav a')]
const frame = get('iframe')
const picker = get('select')
const statusText = get('[role=status]')
const source = get('#source')
let index = 0
let timer
function clearStatus() {
  clearTimeout(timer)
  get('#copy span').textContent = '复制'
  statusText.textContent = ''
}
function show() {
  clearStatus()
  index = Math.max(0,effects.findIndex(item => item.name === location.hash.slice(1)))
  const item = effects[index]
  const dir = 'skills/'+item.name+'/'
  links.forEach((link,i) => {
    if (index === i) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  })
  const nav = get('nav')
  const active = links[index]
  if (nav.clientHeight && (active.offsetTop < nav.scrollTop ||
      active.offsetTop + active.offsetHeight > nav.scrollTop + nav.clientHeight)) {
    nav.scrollTop = active.offsetTop - nav.clientHeight/2
  }
  picker.value = item.name
  document.title = item.title+' · Vitality'
  get('h1').textContent = item.title
  get('#english').textContent = item.en
  get('#brief').textContent = item.brief
  get('#action').textContent = item.action
  get('#prompt').textContent = '用 $'+item.name+' '+item.prompt+'。'
  get('#doc').href = dir+'SKILL.md'
  get('#open').href = dir+'assets/demo.html'
  frame.title = item.title+'交互演示'
  // Replace the embedded document without creating another gallery history step.
  frame.contentWindow.location.replace(get('#open').href)
  source.href = item.ref ? item.ref[1] : 'https://www.douyin.com/video/7711359316334234899'
  source.textContent = item.ref ? '设计参考 · '+item.ref[0]+' ↗' : '原片 · Leo边减边设计　'+item.at+' ↗'
}
function step(n) {
  location.hash = effects[(index+n+effects.length)%effects.length].name
}
get('#prev').onclick = () => step(-1)
get('#next').onclick = () => step(1)
picker.onchange = () => { location.hash = picker.value }
get('#reset').onclick = () => {
  frame.src = get('#open').href
}
get('#copy').onclick = async () => {
  clearStatus()
  const prompt = get('#prompt')
  const value = prompt.textContent
  try {
    await navigator.clipboard.writeText(value)
    if (value !== prompt.textContent) return
    get('#copy span').textContent = '已复制'
    statusText.textContent = '已复制调用语句'
  } catch {
    if (value !== prompt.textContent) return
    const range = document.createRange()
    range.selectNodeContents(prompt)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    statusText.textContent = '已选中，请手动复制'
  }
  timer = setTimeout(clearStatus,2600)
}
window.addEventListener('hashchange',show)
show()
