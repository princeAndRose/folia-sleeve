<div align="center">

<img src="docs/assets/icon.png" width="112" height="112" alt="留声卡" />

<h1>留声卡</h1>

<p><strong>为 <a href="https://github.com/chthollyphile/folia-major">Folia</a> 打造的极简无歌词桌面音乐卡片</strong></p>

<p>
  <img src="https://img.shields.io/github/v/release/princeAndRose/folia-sleeve?style=flat-square&amp;color=e07a52" alt="Version" />
  <img src="https://img.shields.io/badge/Folia-%3E%3D%200.8.2-3b6fd8?style=flat-square" alt="Folia Requirement" />
  <img src="https://img.shields.io/badge/platform-macOS-1f232c?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/license-MIT-4f9a78?style=flat-square" alt="License" />
</p>

<p>
  <a href="https://github.com/princeAndRose/folia-sleeve/releases/latest">下载最新版</a> ·
  <a href="#五种桌面风格">五种风格</a> ·
  <a href="#顺手但不打扰的细节">核心亮点</a> ·
  <a href="#快速安装">快速安装</a> ·
  <a href="#操作指南">操作指南</a> ·
  <a href="#常见问题">常见问题</a>
</p>

<br />

<img src="docs/assets/hero.jpg" width="100%" alt="留声卡五种桌面风格总览" />

</div>

<br />

## 为什么做「留声卡」？

[Folia](https://github.com/chthollyphile/folia-major) 最迷人的是它的桌面歌词舞台。但当主窗口收起、专心工作时，桌面上总少一个轻量又耐看的角落——既能一眼认出正在放什么歌，又能顺手暂停、收藏、切循环模式或点播队列里的下一首。

**留声卡**把歌词完整留给 Folia 主舞台，桌面上的音乐卡片随专辑封面取色。黑胶跟着播放状态转动，移入鼠标即可操作，点开曲目单就能选歌。

---

## 五种桌面风格

在卡片任意位置 **右键点击** 即可随时切换，每种风格独立记忆停靠位置，互不干扰。

### 01 · 弹性海报（默认推荐）

常态下是一张克制的 `1:1` 方形专辑海报，右下角配有一枚旋转黑胶与拉丝银悬浮唱臂（随歌曲进度平滑内移，暂停自动抬针）。鼠标移至底部时，卡片自然延展出由封面下半部柔焦散色而成的**流光融色**三排操作区（也可在右键切换「哑光抽页」质感）。

<div align="center">
  <img src="docs/assets/showcase-elastic.jpg" width="100%" alt="弹性海报：常态、流光融色展开与深浅背面曲目单" />
</div>

- 拖到屏幕底边或 Dock 附近时，展开方向自动转为**向上延展**，不会裁出屏幕。
- 鼠标停留在海报上半部片刻，文字柔和隐去，独享纯净专辑原图（可在设置中开关）。

---

### 02 · 弧形贴边黑胶（专注办公首选）

去掉生硬的矩形侧边条，像一张真实黑胶半嵌在屏幕左或右边缘，沿盘面外弧镌刻歌名（支持**静态歌名 / 环形流动 / 无字**三种刻字样式）。鼠标靠近时平滑抽出封套，一根拉丝银 S 形唱臂从封套右上角优雅搭到黑胶上。

<div align="center">
  <img src="docs/assets/showcase-edge.jpg" width="100%" alt="弧形贴边黑胶：贴边蚀刻、抽出封套与背面曲目单" />
</div>

- 支持停靠在屏幕**左侧或右侧**，唱臂与贴纸自动镜像适配。
- **双击封套封面**即可贴上或撕掉复古 `FAV ★` 收藏贴纸。
- 打开曲目单时唱臂与贴纸柔和退让，不遮挡按钮与歌单。

---

### 03 横向卡片 · 04 常驻遥控器 · 05 封面竖卡

这三款卡片适合不同的可用空间。

<div align="center">
  <img src="docs/assets/showcase-compact.jpg" width="100%" alt="横向卡片、常驻遥控器与封面竖卡" />
</div>

| 风格 | 适合场景 | 亮点说明 |
| :--- | :--- | :--- |
| **横向卡片** | 屏幕顶部 / 底部边角 | 轻薄条形一眼看清歌名、乐手与进度，点音符列表向下（贴底自动向上）滑出队列抽屉 |
| **常驻遥控器** | 最小化占位高频切歌 | 提供「常驻按钮」与「单行胶囊」两款迷你形态，点击封面展开歌曲详情，点击列表按钮打开队列抽屉 |
| **封面竖卡** | 桌面摆件与氛围展示 | 提供「3D 唱机」「俯视唱机」「简洁封面」三种外观，可自定义 3D 唱机角度与唱片转速 |

---

## 顺手但不打扰的细节

- **播放模式一键切换**：支持**顺序播放 → 列表循环 → 单曲循环**，带顶部轻提示并与 Folia 主界面实时双向同步。
- **音符列表 & 曲目点播**：点击「音符列表」按钮即可浏览当前播放队列、随时点播切歌或一键**打乱**后续待播顺序。切歌后列表保持打开且记住滚动位置，方便连续试听，点桌面任意空白处、再点列表图标或按 `Esc` 即可收起。
- **深浅封面自适应**：自动采样当前专辑封面的色调与明暗，深色专辑沉静通透、浅色专辑呈现温润纸感，文字与毛玻璃曲目单始终清晰可读。
- **按需读取封面**。留声卡从系统媒体信息或 Folia 取得封面。在提供网络图片地址时，模组会请求对应的图片服务器。封面取色在本机完成，模组没有统计上报功能。

---

## 快速安装

> 适用环境：**macOS** + **Folia `0.8.2` 及以上版本**

1. 在 [GitHub Releases](https://github.com/princeAndRose/folia-sleeve/releases/latest) 的 Assets 里下载 `folia-sleeve-x.y.z.zip`。GitHub 自动生成的 Source code 压缩包只供开发使用。
2. 打开 Folia 的「设置 → 模组」，开启模组系统与社区模组。GitHub 提供的安装包未经 Folium 市场签名。
3. 把 ZIP 拖入模组列表，确认启用和授权。更新时同样拖入新版 ZIP，随后重新确认启用。

如需检查文件完整性，可同时下载同名的 `.zip.sha256` 文件，在下载目录执行 `shasum -a 256 -c folia-sleeve-x.y.z.zip.sha256`，将 `x.y.z` 替换为实际版本号。

### 权限说明

| 权限 | 用途 |
| --- | --- |
| `playback.control` | 播放、暂停、切歌、跳转进度、切换收藏与循环模式、点播及打乱队列 |
| `filesystem.data` | 通过 Folia 的模组存储保存各款卡片的窗口位置 |

模组通过 Electron 在桌面创建独立窗口，播放指令交给 Folia 执行。右键可切换样式、锁定位置或调整置顶。

---

## 操作指南

| 操作 | 效果 |
| :--- | :--- |
| **拖动封面 / 歌名 / 黑胶** | 自由移动卡片位置（自动记忆每种风格的停靠坐标） |
| **右键点击卡片** | 快速切换风格、播放模式、打开播放列表、打乱队列、调整尺寸（80%–140%）、保持置顶、锁定位置、减少动效等 |
| **单击外露的黑胶**（弧形贴边黑胶） | 播放或暂停当前歌曲 |
| **双击封面**（弧形贴边黑胶） | 快速收藏 / 取消收藏当前歌曲 |
| **悬停 / 拖动进度条** | 实时浮现当前 / 总时长标尺并精准跳转 |
| **`Space` 空格键**（卡片聚焦时） | 播放 / 暂停 |
| **`Esc` 键** | 关闭播放列表或折叠展开区 |
| **全局快捷键** | 可在 Folia「设置」中为「显示或隐藏留声卡」绑定系统全局快捷键 |

---

## 常见问题

<details>
<summary><strong>卡片不小心拖到屏幕外或找不到怎么办？</strong></summary>

打开 Folia 的命令面板或「设置 → 模组 → 留声卡」，执行 **「找回留声卡并重置位置」** 即可立刻回到主屏幕。如果卡片可见，也可直接右键选择 **「重置位置」**。

</details>

<details>
<summary><strong>为什么收听私人 FM 时无法「打乱」队列？</strong></summary>

私人 FM 由推荐流实时驱动，Folia 本身不提供对私人 FM 的队列洗牌。切回普通歌单或专辑队列后，「打乱」按钮会自动恢复可用。

</details>

<details>
<summary><strong>队列有几百首歌会不会卡顿？</strong></summary>

留声卡按当前播放曲目居中分页读取队列，每页最多 200 首。可在列表顶部或底部翻页。若队列刚刚发生变化，点播旧条目时会先刷新列表并提示重新选择。

</details>

<details>
<summary><strong>不喜欢唱片旋转或想更省电怎么办？</strong></summary>

在卡片上右键勾选 **「减少动效」** 即可关闭唱片旋转与过渡动画。留声卡也会自动遵循 macOS 系统辅助功能中的「减弱动态效果」设置。

</details>

---

<details>
<summary><strong>🛠️ 本地构建与开发（面向贡献者）</strong></summary>

使用 Node.js 24、npm 和 Python 3.13 即可运行测试与打包，无需安装第三方依赖。

```bash
# 运行单元测试（布局几何、状态快照、队列与播放模式桥接）
npm test

# 从 mod/ 生成可安装的 ZIP 与 SHA-256 校验文件，输出至 dist/
npm run package
```

仓库包含以下目录。

- `mod/`：模组源码与清单（打包为可安装的 `folia-sleeve-<version>.zip`）
- `test/`：单元测试、可视化调试页与预览图渲染脚本
- `docs/assets/`：图标与文档展示素材

</details>

## 发布新版本

[GitHub Actions](https://github.com/princeAndRose/folia-sleeve/actions/workflows/release.yml) 会在 `main` 分支推送、拉取请求和手动运行时检查脚本、运行测试并打包。只有推送匹配版本的 `vX.Y.Z` 标签才会创建 GitHub Release。

1. 同步更新 `package.json` 和 `mod/mod.json` 的版本号，提交到 `main`。新增运行文件时也要更新 `package_mod.py` 中的文件清单。
2. 等待该提交的检查通过，在对应提交上执行以下命令。

```bash
tag=v$(node -p "require('./mod/mod.json').version")
npm run package -- --tag "$tag"
git tag -a "$tag" -m "留声卡 $tag"
git push origin "refs/tags/$tag"
```

发布任务会复核校验文件，上传经过检查的 ZIP 和 SHA-256 文件。Folia 模组市场有独立的[提交与审核流程](https://github.com/chthollyphile/folia-major/blob/main/docs/folium/contributing.md#6-发布到模组市场)。提交时填写对应的 Git 标签和源码目录 `mod`。

## 致谢与协议

- 感谢 [Folia](https://github.com/chthollyphile/folia-major) 提供优雅的桌面歌词舞台与开放的 Folium 模组生态。
- 本项目基于 [MIT License](LICENSE) 开源。
