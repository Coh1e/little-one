# 搜索引擎和订阅器怎样发现正确的语言版本？

## 产品要求

让读者订阅当前语言的全部公开随笔。页面、订阅项和[分享图](blog-cards.md)应指向同一语言的内容。草稿和小说不进入随笔订阅。缺页不应被收录。

## 当前实现

可收录页用本页绝对 canonical 和实际存在的 hreflang。JSON-LD 首页为 WebSite，随笔为 BlogPosting，其他普通页为 WebPage。按当前语言版本取发布日期。

| 语言键 | HTML lang 与 JSON-LD inLanguage | Open Graph locale |
|---|---|---|
| zh | zh-CN | zh_CN |
| en | en | en_US |

随笔优先用明确的 description，否则把自动摘要转为纯文本并还原实体。先将有别名的双链换为别名，再去掉其余双链的方括号。用 Hugo 的 truncate 150 处理并去掉首尾空白。此时还没有运行[正文链接解析](blog-links.md)。因此摘要显示别名不能证明目标有效。

页面声明同语言首页下的 index.xml。RSS 2.0 按日期降序、同日权重升序输出所有已发布随笔。每项含标题、绝对地址、同地址的 guid、带时区的 pubDate 和经过 XML 转义的摘要。站点地图用于发现可访问页面，不能用随笔订阅项数推断全站页数。

## 验证

发布[单语和双语样稿](blog-translations.md)，比较 canonical、切换目标、结构化日期和订阅链接。用带 & 和双链别名的摘要核对解析后的文本。加入一篇短篇小说和一篇草稿，确认两者均未进入随笔订阅。

## 重建核对

首页标题只用站名。其他页面的标题用「页面名 · 站名」。可收录页面的 JSON-LD 都有 @context、@type、name、url、description、inLanguage 和 image。随笔加 headline、datePublished 和 author。同步设置 article:published_time。twitter:card 为 summary_large_image。Open Graph 包含 title、site_name、type、locale、url、description、image、image:alt、image:width 和 image:height。随笔类型为 article，其余为 website。图片使用绝对地址。

原方案还为 posts、fiction 和分章书目录生成 index.xml。每份文件的 self 指向自身，条目仍取同语言随笔。用[虚构样稿](blog-fixtures.md)比对路径和条目。其他技术栈若只保留主订阅，应记录兼容差异。 对照原栈时另查 sitemap.xml、zh/sitemap.xml 和 en/sitemap.xml 的实际产物。

## 哪些字段随页面类型变化？

- 首页使用站名。章节的浏览器标题使用原章名加站名。正文 h1 按[章节规则](blog-books.md)编号。样稿的浏览器标题是「first · 未经授权」，正文标题是「第 1 章　first」。根目录的 Hugo 跳转页标题为中文首页绝对地址。
- 缺页标题为「404 · 站名」。保留 noindex 和订阅入口。省略摘要、canonical、语言版本链接、Open Graph、推特卡片和 JSON-LD。
- 普通页面先用页面描述。缺失时用当前语言的站点描述。随笔改用前述摘要规则。页面摘要、og:description 和 JSON-LD 的 description 共用结果。替换站点配置后按新值验证。
- 随笔的 author 为 Organization。name 是当前语言站名，url 是同语言首页绝对地址。仅在当前语言有匹配摘句时生成 share-quote，取第一条，同时用作 og:image:alt。无摘句时仅用标题作替代文字。其他页面用站名作替代文字。对照[分享图](blog-cards.md)核查。
