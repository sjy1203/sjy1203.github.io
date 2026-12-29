<main class="wrap" id="atlas-screen" aria-labelledby="atlas-title" tabindex="-1">
  <div class="atlas-nav">
    <a id="atlas-back" href="../index.html#research"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H2m5.4-5.4L2 8l5.4 5.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg><span data-zh="代表作">Selected Work</span></a>
    <nav id="atlas-views" aria-label="Atlas views" data-label-zh="图谱视图" hidden>
      <button type="button" data-mode="map" aria-pressed="true" aria-controls="atlas-map" data-zh="线路图">Map</button>
      <button type="button" data-mode="architecture" aria-pressed="false" aria-controls="atlas-architecture" data-zh="架构剖面">Architecture</button>
    </nav>
  </div>
  <div class="atlas-heading">
    <h1 id="atlas-title"><span class="en" lang="en">Research <em>Atlas</em><b>.</b></span><span class="zh" lang="zh-CN">研究图谱<b>。</b></span></h1>
    <button type="button" id="atlas-replay" aria-label="Replay timeline" aria-controls="atlas-network" hidden>
      <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 3v5h5M3 8a7.1 7.1 0 1 1 .65 5.65"/>
        <path d="M3 10h10m-4-4 4 4-4 4m8-10v12"/>
      </svg>
    </button>
    <span class="atlas-years" dir="ltr">{{years}}</span>
    <a href="#atlas-library" id="atlas-jump"><span data-zh="{{count}} 篇论文">{{count}} papers</span> <span aria-hidden="true">↓</span></a>
  </div>
  <div id="atlas-interactive" hidden>
    <div id="atlas-map">
      <div id="atlas-network" role="group" aria-label="Research milestones, from medical AI to LLM architecture" data-label-zh="从医疗 AI 到大模型架构的代表作" aria-describedby="atlas-legend">
        <div id="atlas-years" role="group" aria-label="Jump to a milestone" data-label-zh="选择研究阶段"></div>
        <svg id="atlas-rails" fill="none" aria-hidden="true"></svg>
        <div id="atlas-stations"></div>
        <p id="atlas-legend" class="sr-only" data-zh="按代表作的公开年份排列。线路连接相同主题，双圈标出交叉主题。">Milestones follow the years of selected papers. Lines connect shared themes. Double circles mark papers spanning several themes.</p>
      </div>
      <div id="atlas-focus" hidden>
        <h2 id="atlas-question"></h2>
        <div id="atlas-route" role="group" aria-labelledby="atlas-question"></div>
      </div>
      <div id="atlas-key" role="group" aria-label="Research themes" data-label-zh="研究主题"></div>
    </div>
    <div id="atlas-architecture" hidden role="group" aria-label="Papers grouped by research focus" data-label-zh="按研究对象分组的论文">
    </div>
    <div id="atlas-thread" role="group" aria-labelledby="atlas-thread-title" hidden>
      <h2 id="atlas-thread-title"></h2>
      <div id="atlas-ideas"></div>
    </div>
    <article id="atlas-reading" aria-labelledby="atlas-current">
      <div class="atlas-picture" aria-hidden="true"></div>
      <div class="atlas-summary" aria-live="polite" aria-atomic="true">
        <p class="atlas-meta"><span id="atlas-subject"></span><span id="atlas-venue"></span></p>
        <h2 id="atlas-current"></h2>
        <p id="atlas-description"></p>
        <div class="atlas-actions">
          <a id="atlas-source" target="_blank" rel="noopener noreferrer"><span data-zh="论文原文">Paper</span><i data-icon="arrow-up"></i></a>
          <a id="atlas-diagram"><span data-zh="分步图解">How it works</span><span aria-hidden="true">→</span></a>
          <button type="button" id="atlas-share" hidden><span data-zh="复制链接">Copy link</span><i data-icon="link"></i></button>
          <span id="atlas-shared" role="status"></span>
        </div>
        <input type="text" id="atlas-url" readonly hidden aria-label="Link to this paper" data-label-zh="这项工作的图谱链接">
      </div>
    </article>
  </div>
  <details id="atlas-library" open>
    <summary><h2><span data-zh="全部论文">All papers</span><small>{{count}}</small></h2><i data-icon="down"></i></summary>
    <div class="atlas-search" hidden>
      <i data-icon="search"></i>
      <input type="search" id="atlas-query" aria-label="Search the papers" data-label-zh="搜索论文" placeholder="Search by title, topic, venue or year" autocomplete="off" spellcheck="false">
      <span id="atlas-found" role="status" aria-live="polite"></span>
    </div>
    <ol id="atlas-list" role="list">
      {{library}}
    </ol>
    <p id="atlas-empty" hidden data-zh="没有匹配的论文。试试其他关键词。">No matching papers. Try a different search.</p>
  </details>
  <footer class="atlas-footer">
    <a href="https://scholar.google.com/citations?user=hU5tOV4AAAAJ&amp;hl=en&amp;pagesize=100" target="_blank" rel="noopener noreferrer"><span data-zh="谷歌学术">Google Scholar</span><i data-icon="arrow-up"></i></a>
    <a href="#top" id="atlas-top"><span data-zh="回到顶部">Back to top</span><i data-icon="up"></i></a>
  </footer>
  <svg width="0" height="0" aria-hidden="true" focusable="false" class="atlas-defs"><defs>
    {{drawings}}
  </defs></svg>
  <script type="application/json" id="atlas-data">{{data}}</script>
</main>
