# Junyuan Shang

个人学术主页，支持中英文、深浅主题、站内搜索和论文媒体阅读。页面使用相对路径，部署时无需构建或安装依赖。

简介和双栏版式参考 [Sebastian Raschka 的个人主页](https://sebastianraschka.com/)。

## 发布到 GitHub Pages

把压缩包内的文件放到个人主页仓库根目录。保留隐藏文件 `.nojekyll`。在仓库的 Settings → Pages 选择从对应分支的根目录发布。首页为 `index.html`。

## 抓取规则和机器可读资料

- 在站点根目录的 `robots.txt` 中，`ClaudeBot`、`Claude-SearchBot` 和 `Claude-User` 分别对应 [Anthropic 的训练、搜索和用户请求抓取](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)。其他爬虫可以访问公开资料。
- 对 [Claude-Agent 托管浏览器](https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf) 也声明了相同偏好。抓取规则依赖访问方遵守，无法限制普通浏览器、公开仓库副本或第三方转载。规则适用于该域名的所有路径。
- 打包时从主页的 Person 数据和图谱论文库生成 [llms.txt](llms.txt) 和 [sitemap.xml](sitemap.xml)。前者提供姓名、研究方向、代表作和公开来源，后者列出各页面的正式网址。请保留这两个文件和 [robots.txt](robots.txt)。
- 更换域名时同步更新 `index.html` 的 canonical 链接、Person 的 url 和 `robots.txt` 的 Sitemap 地址，执行打包命令后提交更新。

## 编辑

- 姓名下的一句话放在 `index.html` 的 `#tagline`。英文和中文分别写在 `.en` 与 `.zh` 中，`<em>` 标出需要强调的词。改动后同步更新页面描述、Open Graph 描述和 Person 结构化数据。
- 首屏在 `index.html` 的 `.bio` 里用 `del` 划去「pre」和「预」。点击这几个字可读[马斯克在 X 上的回复](https://x.com/elonmusk/status/2133966959637397889)，悬停提示取自[我的回应](https://x.com/junyuan_shang/status/2134132515749446069)。ERNIE 仍链接到技术报告。
- 头像下的双语座右铭「大道至简 · Simplicity runs deep.」始终可见，文字在 `.profile-photo .motto` 里。点击「More about me」显示研究方向、文心经历和论文影响，末尾单列 2027 年计划。英文和中文正文分别在 `#long-bio .bio-copy .en` 和 `#long-bio .bio-copy .zh`。分享带 `#about` 的网址可直接展开。
- ERNIE 各版本的发布年份写在版本链接的 `title` 和 `aria-label` 里。[百度 2023 年第二季度公告](https://ir.baidu.com/news-releases/news-release-details/baidu-announces-second-quarter-2023-results/)记录了 3.5 的发布。5.0 的模型发布时间为 2025 年，技术报告发表于 2026 年，分别标注。
- 代表作链接指向主页论文条目。直达 `#ernie-doc`、`#nacl`、`#dha` 或 `#mohd` 会展开「Earlier work」。百度最高奖链接指向 `#honors`，引用数链接指向作者的 Google Scholar 个人页。手动更新引用数时请同步中英文。2026 年 12 月 29 日核对时总引用为 3,720 次，主页沿用「超过 3,500 次」。
- 「More about me」「Media」「Earlier work」共用 `app.js` 的 `unfold` 函数。再次点击可从当前位置反向切换。开启系统的「减少动态效果」时，三处都直接切换内容。
- 联系区只使用 X 和小红书的公开主页。论文、随笔、项目和联系方式都在 `index.html`，`data-index` 和 `data-keywords` 用于双语搜索。
- 中英文原帖链接、配图顺序、替代文字与视频逐字稿在 `media.js`。社交平台的公开分享链接可能受登录或时效影响，更新分享链接时可按笔记 ID 在 `index.html` 和 `media.js` 中同时替换。HTML 属性里的 & 符号需转义为 `&amp;`。
- `assets/gdhc` 含中英文演示视频、封面、图解和列表缩略图，`assets/moue` 含中英文图解，首张英文图解兼作缩略图。中英文图解的首张是本站专用 SVG 示意图。视频里的论文联系行已隐去。更新媒体前请同时检查封面、字幕和视频画面。播放文件在打开媒体时加载，视频使用原片内嵌字幕。图解可以点按放大，使用左右键或在手机上滑动翻页。站内播放器不依赖社交平台的嵌入组件。
- `app.js` 处理语言切换、主题、搜索与媒体查看。`style.css` 管理字号、颜色和窄屏排版。

## 印章与头像

- 页头的「抱印」在首页内联 SVG .hug 中。小马、前蹄及印面可分别控制。浏览器小图标单用简化的「尚」印，见 assets/monogram.svg。头像仍是原来的 X 照片 `assets/junyuan-shang.jpg`。圆角由样式控制。
- 名字里的「骏」化成了一匹小马。手动展开介绍时，小马会在头像右上角点一下头。移动指针时，朱红色短线沿着照片边缘跟随。点照片或页头的小马，或用 Tab 聚焦后按回车或空格，小马会跑一圈。开启系统的「减少动态效果」时，小马会留在印章上，点击头像或印章只出现一颗红心。
- 修改动画时，在 `index.html` 的 `.orbit` 里调整线稿和轨道，在 `app.js` 末尾调整步幅或时长。小马在空闲时不会持续刷新。

## 版式和交互式插图

- 首页先展示四篇代表作。宽屏左栏接着列出早期论文和开源项目，右栏依次是图谱、最近三条动态和随笔。窄屏在代表作标题旁保留图谱入口。选择「How it works」或线稿可打开分步图解，GDHC 和 MoUE 的视频、卡片与原帖收在「Media」下。
- 浅色页面采用纯白 `#FFFFFF`。标题用墨色 `#151D29`，链接用墨灰 `#454541`，正文中的链接带细下划线。朱红 `#AC2C29` 用于姓氏、当前栏目和链接交互反馈。深色模式下链接为暖灰 `#D0CFC8`。深浅主题的颜色集中在 `style.css` 开头。
- 签名句的英文用 [Newsreader](https://github.com/productiontype/Newsreader)，中文用 [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC)。正文使用 [DM Sans](https://github.com/googlefonts/dm-fonts) 和系统中文字体，日期、会议名和图号使用 [IBM Plex Mono](https://github.com/IBM/plex)。本地字体和原始许可分别在 `assets/fonts` 和 `FONT-LICENSES.txt`。中文宋体子集包含「大道至简」和签名句。改句子时缺字会回退到系统字体。
- 四张示意图在 `index.html` 的 `.margin-figure` 内。每张图复用同一份 SVG 作缩略图和放大图。`data-phase` 指定每步要强调的路径。对应中英文标题、说明在 `app.js` 的 `notes` 中，键名与论文的 `id` 相同。鼠标经过论文或键盘聚焦时，图中路径短暂高亮。启用系统减少动态效果后直接显示静态图。
- 点按线稿或用键盘打开，随后点步骤名、按左右方向键或选择「下一步」。按 Esc 可返回原文。按 `/` 搜索，例如输入 `GDHC diagram` 或 `专家 原理图`，也能直接打开对应图解。图解意在解释方法，数量和比例仅为示意。[GDHC](https://arxiv.org/abs/2612.29156) 与 [MoUE](https://arxiv.org/abs/2603.04971) 的例子取自本站原有卡片。[ITT](https://arxiv.org/abs/2502.13842) 图解描述重复使用同一层，[ERNIE 5.0](https://arxiv.org/html/2602.04705v1) 图解区分深度、宽度、稀疏度。
- 指向「视频」或「图解」时会显示原有宣传材料的小图，点按直接打开播放器或图集。网页没有背景动画。站内展示所需的素材均在本地，外部原帖和论文链接需要网络连接。单文件版内嵌所有媒体和字体，部署时使用分文件的发布包。

## 分享图解

- 四个目录 `gdhc/`、`moue/`、`itt/`、`ernie5/` 自带独立的 `index.html`。例如 `gdhc/?lang=zh#retain` 会打开中文版的第二步，`moue/?lang=en#layer-3` 会打开英文版的第三步。网址支持仓库子目录。
- 主页点插图后可选「独立页面」，也可用浏览器直接在新标签页打开插图链接。在网站版点「复制链接」可以分享当前步骤和语言。预览用的本机地址只适合本机访问，正式分享请使用发布后的网址。
- 「SVG」将当前步骤、标题、文字说明和配色导出为独立的矢量图。直接打开磁盘文件时隐藏复制链接。单文件版保留三步交互、SVG 下载和媒体播放器，所有图解都在同一个文件里。
- 若要更新图解，修改主页上四篇论文的 `article` 和 `app.js` 中的 `notes`，保留其 JSON 格式及论文 ID。运行文末打包命令会一并刷新四个目录里的网页，无需手工维护第二份资料。

## 研究图谱

宽屏右栏的首项是 [Research Atlas](atlas/index.html)，图中标出了从 2017 年医疗 AI 到 2026 年大模型架构的研究历程。小屏幕下同一入口移至「Selected Work」标题右侧。进入图谱后，可以在 [线路图](atlas/index.html?lang=zh#map/encase) 和 [架构剖面](atlas/index.html?lang=en#architecture/moue) 之间切换，当前论文会保留。

在双栏首页，代表作和图谱共用同一处高亮。悬停或用键盘聚焦 GDHC、MoUE、ITT、ERNIE 5.0 的论文条目时，右栏对应节点亮起，图下方显示论文及公开年份。反向浏览节点时，左栏会标出对应标题。其余节点保持独立预览。联动关系取自 `atlas/papers.json` 中各篇论文的 `figure` 字段，和分步图解共用同一个首页条目 ID。

将鼠标移到右栏的小圆点上，图下方会显示对应的论文简称、公开年份和简短说明。点击即可选中完整图谱中的那篇论文。标题与空白处仍然通向总览。用 Tab 从标题进入线路后，左右方向键切换年份，上下方向键选择同年的工作。Home 和 End 可跳到首项和末项，Enter 打开当前论文，Esc 返回图谱标题。开启「减少动态效果」后，提示直接切换。手机窄屏保留单个图谱入口，进入图谱后可逐项选择。

选择 [ITT](atlas/index.html?lang=zh#map/itt)、[MoUE](atlas/index.html?lang=zh#map/moue) 或 [GDHC](atlas/index.html?lang=zh#map/gdhc)，可以在论文上方对照三种利用 Transformer 深度的思路。点击名称或用左右方向键切换，Home 和 End 分别跳到第一篇和最后一篇。线路总览同步标出三项工作的共同分支。选择其他论文时对照行收起。该行仅比较三篇代表作，[深度主题](atlas/index.html?lang=zh#map/gdhc/depth) 仍列出该方向的所有工作。

线路图用 12 项代表作串起六个年份。桌面端从左向右，窄屏从上向下。点年份可以选中该阶段的代表作，键盘聚焦年份后也可用方向键切换。年份等距排列，间距只表示先后。标题概括当年选出的工作，其他方向可能同时在进行。线路按研究主题连接，双圈表示主题交叉。图中没有引用关系或作者贡献排名。

每个标签页首次进入[线路总览](atlas/index.html)时，线路从 2017 年的 ENCASE 依次延伸到 GDHC，全程约 2.6 秒，结束后保持静止。点标题旁的小箭头可跳过或重播，按 Esc 也能跳过。播放中选择论文、年份或主题会立即结束动画并沿用所选内容。直达论文、主题、完整索引或架构剖面时不会播放。开启系统「减少动态效果」时直接显示完整图。播放记录只写入当前标签页的 `sessionStorage`，浏览器禁用存储时只在当前文档内记忆。

绘制时序在 `atlas/atlas.js` 中由 `lead`、`step`、`landing` 控制，单位为毫秒。各段起止时间取自两端论文所在的年份列，桌面与手机共用同一进度。动画只更新 SVG 线段、站点和年份高亮，不切换论文详情，也不依赖外部库或视频。

例如，2019 年的 [GAMENet](atlas/index.html?lang=zh#map/game) 展示了图记忆，[G-BERT](atlas/index.html?lang=zh#map/gbert) 展示了医疗数据上的图预训练。点击图下方的 [记忆](atlas/index.html?lang=zh#map/game/memory) 或 [训练](atlas/index.html?lang=zh#map/gbert/training)，可按年份查看这个方向的全部工作。同年论文放在一行，点「总览」返回。按 `/` 可搜索 [完整索引](atlas/index.html#atlas-library)。

收录范围以 2026 年 12 月 27 日的 [Google Scholar 个人页](https://scholar.google.com/citations?user=hU5tOV4AAAAJ&hl=en&pagesize=100) 为准。57 条记录中有 15 条专利及专利申请，另有 4 条重复记录。ERNIE 3.0 的四条记录合为一条，MoHD 的预印本与 ICML 论文合为一条。索引共收录 38 项论文、预印本与技术报告。每篇可以分属多个主题，只计一次。年份采用索引所链接版本对应的发表或公开年份，已录用但尚未正式出版的论文另列录用信息。

- 在 `atlas/papers.json` 的 `works` 中维护论文。每项使用固定的 `id`、站点短名 `short`、完整标题 `title`、可选的详情短标题 `display`、年份 `year`、出处 `venue` 与原文网址 `href`。`tag` 和 `summary` 依次填写英文和中文。`themes` 的第一项为默认所属主题。
- 研究主线的顺序取自 `depth` 主题的 `anchors`。`thread.title` 存放对照标题，`thread.ideas` 按同一组论文 ID 存放简短的中英文说明。
- 已有首页搜索条目的论文标记 `home` 为 true。`accepted` 记录确认录用的会议和年份。`figure` 复用首页文章的分步图解，值与首页论文的 `id` 一致。其余线稿写在 `atlas/drawings.svg` 的 `jya-论文ID` 符号里，缺少线稿时会显示对应主题的图。
- `milestones` 维护按时间排序的代表作。`name` 是中英文阶段名，英文在前。`focus` 指定点击年份选中的论文，`stops` 列出同一年展示的论文 ID。构建时从论文的 `year` 读取和校验年份。修改站点时，同步调整 `atlas/atlas.js` 中 `layout()` 的线路和 `index.html` 的 `.atlas-route` 线稿。每个论文圆点对应一个唯一的 `data-stop`，值为论文 ID。打包时会检查这些 ID 与 `stops` 一一对应，自动更新 `atlas/search.js` 里的缩略图信息。悬停范围跟随线稿坐标，无需另写位置或年份。
- `themes` 中的 `anchors` 控制架构剖面默认列出的论文。各层图形在 `atlas/layers.svg`。新增论文会自动进入主题年表、剖面展开项和完整索引，无需改动总览。
- 主模板为 `atlas/page.tpl`。在站点根目录执行文末打包命令，`atlas/build.py` 会同步生成 `atlas/index.html` 和 `atlas/search.js`。提交时保留这两个生成文件，GitHub Pages 可直接托管。

## 动态和荣誉

- `#updates` 默认显示最近三个日期。「Full timeline」打开全宽的完整时间线，点「Back to home」回到原来的阅读位置。用 `#timeline` 直达完整时间线，或用 `#update-papers`、`#update-posts`、`#honors` 直达论文、社交或荣誉。每个日期也可通过对应条目的 `id` 分享。搜索覆盖全部条目和两种语言。
- 新动态直接加到 `index.html` 的 `#timeline` 列表中，按时间倒序排列。复制相近的 `<li>`，换用唯一的 `id` 并更新 `data-kind`、日期、中英文内容及原始链接。同日的多条内容可用多个 `<p>`。分类为 `papers`、`posts`、`honors`，多项用空格分隔。无需另建数据文件。默认显示的日期数由 `app.js` 的 `latestCount` 控制。
- 每篇论文只保留一条录用动态。预印本、X 和小红书图解、视频入口放在同一条记录的 `.update-links` 中。标为 `papers posts` 即可同时在两个分类中出现。时间线采用本人分享录用消息的日期，链接的中英文说明里保留各自的发布日期，搜索也能匹配这些日期。已有的预印本和图解锚点仍可定位到合并后的动态。
- 视频链接按语言分别指向 X 和小红书，普通点击打开站内播放器。通过浏览器在新标签页打开链接会访问对应的原帖。
- `<time datetime="…">` 的精度与来源一致，可用 `YYYY`、`YYYY-MM` 或 `YYYY-MM-DD`。同时更新英文文本与 `data-zh`。社交动态按北京时间记录原帖发布日期。arXiv 提交时间取 v1，论文发表月份取正式论文集。没有确证的日期或事迹留待补充。
- 百度最高奖和国家奖学金按本人简历记至年份。竞赛参照 [SemEval 任务报告](https://aclanthology.org/2022.semeval-1.146.pdf#page=7)、[X-PuDu 论文](https://aclanthology.org/2022.semeval-1.152/) 和 [PhysioNet 获奖公告](https://physionet.org/news/post/326/)。站点不附简历原件。

## 本地预览与打包

用浏览器打开 `index.html`，也可在当前目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 [本地预览](http://127.0.0.1:8000/)。

执行 `python3 package.py ../dist` 可生成可直接打开的单文件 HTML 和 GitHub Pages 压缩包。打包使用 Python 3.9 或更新版本的标准库。压缩包只收录正式主页及其依赖与维护文档。

### 工作与教育经历

展开「More about me」时，宽屏在头像下方显示百度及两所学校的经历，窄屏在介绍末尾显示。职务、任职时间、专业、学位及就读年份来自本人提供的简介。更新时请同步修改 `index.html` 中的 `.alma.en` 和 `.alma.zh`。机构名、职务或专业、学位与时间分别在 `.institution`、`.field` 和 `.degree` 中。请核对页面顶部 Person 数据中的 `jobTitle` 和各 `time` 元素的 `datetime` 属性。

百度标识来自现有的 ERNIE 项目素材，归百度所有。`assets/baidu.png` 保留原图，页面用 SVG 的 `viewBox` 显示蓝色熊掌部分。

两枚校徽来自学校官网，保留原色与比例，归相应学校所有。图片随网站和离线版一起打包。公开使用前请查阅学校的标识使用规范。

- [北京大学官网](https://www.pku.edu.cn/) 的[红色校徽](https://www.pku.edu.cn/pku_logo_red.png)及[北大标识系统](https://vim.pku.edu.cn/xzzq/)。
- [华中科技大学标识系统](https://vi.hust.edu.cn/) 的[标准校徽](https://vi.hust.edu.cn/imgs/jc_icon1.png)及[校徽规范](https://vi.hust.edu.cn/jcbf/bzgf/xhgf.htm)。
- 教育经历排版参考 [Shuyao “Tim” Xu 的主页](https://timxsy.com/)。
