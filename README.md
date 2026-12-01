# WingHexExplorer2 网站

这是 WingHexExplorer2 的宣传、文档和技术博客源码。站点使用 Jekyll 和 Minimal Mistakes，部署在 `Wing-summer/WingHexExplorer2Wiki`，公开路径为 `/WingHexExplorer2Wiki`。

## 本地预览

```sh
bundle install
bundle exec jekyll serve
```

访问终端输出的站点地址。生产构建可使用 `JEKYLL_ENV=production bundle exec jekyll build`。GitHub Pages 工作流随 `main` 分支更新触发。

## 更新文档

- 新版教程在 `_docs/zh/` 和 `_docs/en/` 下按相同路径组织，`translation_url` 指向对方的公开链接。新增章节时同步更新 `_data/navigation.yml` 的两套指南侧栏。
- Luau 示例的围栏使用 `lua`，让 Rouge 在构建时标记关键字、字符串、数字和注释。正文继续使用 Luau 作为语言名称。
- 技术文章放在 `_posts/`，使用 `series: technical` 和稳定的 `/posts/<slug>/` 地址。
- 发布前在 `_data/project.yml` 更新产品源码和 SDK 的引用，核对下载、教程示例及 SDK 版本号。站点随对应的 Luau 正式发行版发布。

## 补齐截图

截图组件以文章中的 `id` 读取 `_data/screenshots.yml`。截图与文章语言一致，用 `-zh`、`-en` 标记。分别在程序的深色和浅色主题下拍摄同一状态，优先使用隔离配置和固定样本。每个主题使用无损的 Adam7 交错 PNG。以 2 倍像素密度重拍时，把原图登记在 `high_density`，再从它导出对应的 1 倍图，保持取景一致。浏览器按像素密度延迟加载，点击可打开分辨率最高的版本。

```yaml
user-self-binary-zh:
  dark: {path: /assets/screenshots/user-self-binary-zh-dark.png, width: 1436, height: 568, high_density: /assets/screenshots/user-self-binary-zh-dark@2x.png}
  light: {path: /assets/screenshots/user-self-binary-zh-light.png, width: 1436, height: 568, high_density: /assets/screenshots/user-self-binary-zh-light@2x.png}
```

网站初次访问时跟随系统主题。站点主题按钮切换截图并保存浏览器偏好。教程图及技术原理图用可编辑的 SVG，存入 `assets/figures/`。涉及偏移、字节值或执行顺序的图应在正文给出可读的等价说明。
