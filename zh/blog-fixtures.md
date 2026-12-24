# 没有原博客文章，怎样验证重建结果？

## 产品要求

用虚构作品验证内容处理。生成前按输入写出预期，避免从产物漏推缺页。

## 原方案的独立测试设计

原站部分检查依赖既有文章和网址。用自己的样稿建立等价断言。

1. 创建中英文首页和栏目模板。保留布局、字体和界面资源。把 data/excerpts.json 初始化为 {"zh":[],"en":[]}。给 permalinks.json 一个空数组。构建后检查两种首页和缺页。没有公开作品时不显示伪造的作品或摘句。
2. 新建短名为 sample 的英文随笔。另建一篇草稿。把 /en/writing/sample/ 放入永久地址清单。检查正文、英文搜索和订阅中只有公开随笔。把公开随笔改名，旧地址仍应可达。
3. 加入中文译文和短篇。再创建一本有两章的书。检查双向语言切换、短篇直读和章节顺序。给一篇虚构随笔保留 11 个旧片段标识，逐个请求页面并核对目标元素。只数元素会漏掉改名的锚点。
4. 在独立的负例中删除一个冻结页面，检查必须失败。另用未冻结的临时随笔测试正常撤稿。重建后，输出目录、搜索和订阅都应移除该随笔。

## 关联

[作品身份](blog-content.md)决定哪些字段可以改。[构建顺序](blog-checks.md)解释何时检查索引。[发布包核验](verifying-release-packages.md)解释为什么预期清单需要独立来源。

## 重建核对

完成空站和首稿测试后，另建测试站。[sample.json](../shared/blog/sample.json) 按相对路径保存虚构输入。不要把样稿放入生产站。[expected.json](../shared/blog/expected.json) 记录 29 个 HTML、10 个 XML 和 11 张分享图的预期清单。逐项比较路径和图片尺寸，另查[旧址](blog-deploy.md)和[神谕首次激活](blog-oracle.md)。

参照图为中文首页和 /zh/writing/walk/，使用 Edge 159，视口高 820px，设备像素比 1，减少动效。字体与年份会改变像素。

将[手机首页](../shared/blog/evaluator-home-375.png)、[桌面首页](../shared/blog/evaluator-home-1280.png)、[手机正文](../shared/blog/evaluator-reading-375.png)和[桌面正文](../shared/blog/evaluator-reading-1280.png)当作视觉参照。用[阅读位置记录](blog-layout.md)定位偏差。

清单列出样站要比较的结果。它的形成过程未逐项核实。另从作品身份推导应出现和应缺席的页面，保留一次删错冻结页的失败检查。不要用本轮输出覆盖参照。见[独立证据](independent-evidence.md)。
