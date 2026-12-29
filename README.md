# Junyuan Shang · 尚骏远

[简体中文](README.zh-CN.md) · [Homepage](https://sjy1203.github.io/?lang=en) · [Research Atlas](https://sjy1203.github.io/atlas/?lang=en)

*I architect LLMs.* I [<del>pre</del>](https://x.com/elonmusk/status/2133966959637397889)train [ERNIE](https://arxiv.org/abs/2602.04705) at Baidu.

My research spans medical AI, graph learning and language model architecture. Explore four recent papers through interactive diagrams.

- [GDHC](https://sjy1203.github.io/gdhc/) — What should a layer remember?
- [MoUE](https://sjy1203.github.io/moue/) — How can layers share experts?
- [ITT](https://sjy1203.github.io/itt/) — Which tokens need another pass?
- [ERNIE 5.0](https://sjy1203.github.io/ernie5/) — How can one model support different compute budgets?

The [Visitor Atlas preview](https://sjy1203.github.io/?lang=en#visitor-preview) uses sample data. [Umami](https://umami.is/privacy-faq) analytics stay private.

## Local preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). After editing [the publication index](atlas/papers.json), run `python3 package.py ../dist` to rebuild the site and create an offline copy.

Design inspired by [Sebastian Raschka](https://sebastianraschka.com/) and [Tim Xu](https://timxsy.com/). Map data from [Natural Earth](https://www.naturalearthdata.com/). [Font licenses](FONT-LICENSES.txt).
