# 发布前怎样证明检查的是本次生成的站点？

## 产品要求

从本次输入独立列出预期页面、语言、旧址和片段。对照实际产物。不能仅从输出枚举预期，否则遗漏的文章不会进入检查。参见[发布包核验](verifying-release-packages.md)。

## 复现冻结原方案

冻结配置用 Hugo 0.168.0、Node.js ≥22.12 与 npm。HUGO 指定程序或从 PATH 查找。用 hugo.toml、ES 模块和 package.json。content、layouts、assets、data、static、scripts 分放作品、模板、样式与脚本、摘句、静态文件和构建工具。public 仅放输出。初装生成锁文件，之后用 npm ci。

cheerio 1.1.2 · @resvg/resvg-js 2.6.2 · @fontsource-variable/inter 5.2.8 · fontkit ^2.0.4 · subset-font ^2.4.0

npm run build 先从稿件和界面生成字体子集，再运行下列命令。

```sh
hugo --minify --cleanDestinationDir
```

复制 public/zh/404.html 到 public/404.html。按语言解析双链和反链，再建搜索索引。按新页面元数据制图，最后核验。失败即停。单跑 Hugo 缺后处理，单跑 npm test 只查已有输出。

推送前运行 npm run check:release，依次执行 npm run build、npm test 和 node scripts/check-links.mjs --online。最后一步重新扫描同一批产物，匿名核验仓库公开性。任一步失败即停。准备好依赖和字体后，模拟接口拒绝访问，构建与预览应不发起仓库请求，发布检查应停止。另用源码链接和禁用仓库验证本地拒绝。

按[撤稿样例](blog-fixtures.md)连建两次，核对磁盘、搜索和订阅。另测小说与双语邀请。

1. 用 permalinks.json 核对冻结路径下的 index.html。遍历 HTML 中的 href、src、data-index 和 og:image。同源目录补 index.html。检查文件和目标 HTML 的片段 id。拒绝残留的 agent.md。按[公开引用](blog-references.md)规则本地拦截源码链接、非法仓库名和禁用仓库。构建不调用 GitHub 仓库接口。安装依赖或补齐缺失字体源仍可能联网。
2. 核对两种语言的年表、订阅顺序、首页前 5 篇、搜索结果集合和锚点。摘句必须完整落在对应文章的一个索引块中。检查导航、互译、规范网址、站点地图、结构化日期、分享图尺寸和对比度。检查[字体二进制](blog-subset.md)。

## 失败判据

分别制造冻结页面缺失、锚点失效、缺字和双链重名。前三项应导致检查失败。重名双链按规则退化为纯文字并告警，需单独审阅。原站还检查一个双语历史样例及 11 个旧锚点。重建时用[自拟样稿](blog-fixtures.md)保留等价断言。静态检查通过后仍须检查[实际阅读体验](blog-access.md)。
