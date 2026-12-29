# 尚骏远 · Junyuan Shang

[English](README.md) · [个人主页](https://sjy1203.github.io/?lang=zh) · [研究图谱](https://sjy1203.github.io/atlas/?lang=zh)

*我做大模型架构。* 我在百度[<del>预</del>](https://x.com/elonmusk/status/2133966959637397889)训练[文心大模型](https://arxiv.org/abs/2602.04705)。

我的研究从医疗 AI、图学习一路延伸到大模型架构。下面四篇代表作都有交互式图解。

- [GDHC](https://sjy1203.github.io/gdhc/?lang=zh) — 每一层应该保留哪些信息？
- [MoUE](https://sjy1203.github.io/moue/?lang=zh) — 不同层如何共享专家？
- [ITT](https://sjy1203.github.io/itt/?lang=zh) — 哪些词元值得再想一次？
- [ERNIE 5.0](https://sjy1203.github.io/ernie5/?lang=zh) — 一个模型如何适应不同的算力预算？

[访客图谱预览](https://sjy1203.github.io/?lang=zh#visitor-preview)使用示例数据，真实的 [Umami](https://umami.is/privacy-faq) 统计仅站主可见。

## 本地预览

运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后打开[本地主页](http://127.0.0.1:8000/)。更新[论文索引](atlas/papers.json)后，运行 `python3 package.py ../dist` 重新生成网站和离线版。

页面设计参考 [Sebastian Raschka](https://sebastianraschka.com/) 和 [Tim Xu](https://timxsy.com/) 的个人主页。地图数据来自 [Natural Earth](https://www.naturalearthdata.com/)。[字体许可](FONT-LICENSES.txt)。
