'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const all = (query, scope=document) => Array.from(scope.querySelectorAll(query));
  const icons={
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
    link:'<path d="m9.2 12.7 5.5-5.5a4 4 0 0 1 5.6 5.7l-3.4 3.4a4 4 0 0 1-5.5.1" transform="translate(0 -3)"/><path d="m14.8 11.3-5.5 5.5a4 4 0 0 1-5.6-5.7l3.4-3.4a4 4 0 0 1 5.5-.1" transform="translate(0 3)"/>',
    left:'<path d="m15 5-7 7 7 7"/>',
    cards:'<rect x="6" y="4" width="15" height="12" rx="1.6"/><path d="M3 8v10.5Q3 20 4.5 20H18M9 13l3.5-4 3 3 1.5-1.5 2 2"/>',
    github:'<path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.24.7-3.92-1.37-3.92-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.03 1.8 2.73 1.28 3.4.98.11-.76.41-1.28.74-1.58-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.19-3.11-.12-.3-.51-1.48.11-3.08 0 0 .97-.31 3.19 1.19a10.95 10.95 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.62 1.6.23 2.78.11 3.08a4.48 4.48 0 0 1 1.19 3.11c0 4.47-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.16c0 .31.2.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
    x:'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M1.3 1.3H8L13.4 9l6.7-7.7h2L14.3 10.2l8.6 12.5h-6.6l-5.9-8.5-7.3 8.5h-2l8.4-9.8Zm2.9 1.5 12.9 18.5H20L7.2 2.8Z"/>',
    scholar:'<path stroke="none" fill="currentColor" d="M0 9.4 12 .6l12 8.8-5 4.3a7.6 7.6 0 0 0-14 0Z"/><circle stroke="none" fill="currentColor" cx="12" cy="17.05" r="6.5"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.4"/><path d="m15 15 5.4 5.4"/>',
    grad:'<path d="m1 9 11-5 11 5-11 5L1 9Zm4 2v6c4 3 10 3 14 0v-6m3-1v7"/>',
    down:'<path d="m5 9 7 7 7-7"/>',
    right:'<path d="m9 5 7 7-7 7"/>',
    layers:'<path d="m2 7 10-5 10 5-10 5-10-5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
    code:'<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
    'arrow-up':'<path d="M6 18 18 6M7 6h11v11"/>',
    up:'<path d="M12 21V3M4 11l8-8 8 8"/>',
    moon:'<path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z"/>',
    sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
    play:'<path fill="currentColor" d="M6 4q0-2 2-.9l13 8q1 .9 0 1.8l-13 8Q6 22 6 20Z" stroke-width="0"/>',
    close:'<path d="M5 5l14 14M5 19 19 5"/>',
  };
  function svg(name) {
    return '<svg class="icon icon-'+name+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
  }
  function decorate(scope) {
    all('i[data-icon]',scope).forEach(el=>{el.outerHTML=svg(el.dataset.icon)});
  }
  function copyLabel(id,label) {
    const el=$(id);
    el.setAttribute('aria-label',label);el.title=label;
  }
  const setTxt=(id,text)=>{$(id).textContent=text};
  const storage={
    get(k){try{return localStorage.getItem('js-home-'+k)}catch{return null}},
    set(k,v){try{localStorage.setItem('js-home-'+k,v)}catch{}}
  };

  const root=document.documentElement;
  let en=root.lang==='en';
  const tr=(english,chinese)=>en?english:chinese;
  const external=link=>{link.target='_blank';link.rel='noopener noreferrer';return link};
  all('a[href^="https://"]').forEach(external);
  all('[data-zh]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.textContent});
  all('[data-label-zh]').forEach(el=>{el.dataset.labelEn=el.getAttribute('aria-label')});
  decorate(document);


  const study=root.dataset.study;
  const atlasPage=root.hasAttribute('data-atlas-page');
  const portable=typeof EMBEDDED!=='undefined';
  const onDisk=location.protocol==='file:';
  const language=new URLSearchParams(location.search).get('lang');
  if(language==='en'||language==='zh')en=language==='en';
  function fade(what){
    const name='switching-'+what;
    root.classList.add(name);
    setTimeout(()=>root.classList.remove(name),245);
  }
  let homeLabels;
  function themeLabel(){
    const night=root.dataset.theme==='dark';
    $('theme').innerHTML=svg(night?'sun':'moon');
    copyLabel('theme',night?tr('Use light theme','切换浅色模式'):tr('Use dark theme','切换深色模式'));
    document.querySelector('meta[name="theme-color"]').content=night?'#14181d':'#ffffff';
  }
  function localize(){
    root.lang=tr('en','zh-CN');
    all('[data-zh]').forEach(el=>{el.textContent=tr(el.dataset.en,el.dataset.zh)});
    all('[data-label-zh]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.labelEn,el.dataset.labelZh)));
    setTxt('language',tr('中文','EN'));
    $('language').lang=tr('zh-CN','en');
    $('language').title=tr('用中文阅读','Read in English');
    document.querySelector('.media-locales')?.setAttribute('aria-label',tr('Media language','内容语言'));
    themeLabel();
    if(!study&&!atlasPage){
      homeLabels();
      const button=$('trot');
      if(button)button.title=button.getAttribute('aria-label');
    }
    document.dispatchEvent(new Event('site-language'));
  }
  $('theme').onclick=()=>{
    fade('theme');
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    storage.set('theme',root.dataset.theme);
    themeLabel();
  };
  $('language').onclick=()=>{
    const visitorPanel=$('visitor-panel');
    // A sticky header receiving focus can nudge the footer just past the fold.
    const keepFooter=visitorPanel&&!visitorPanel.hidden&&!root.hasAttribute('data-atlas-open')&&
      visitorPanel.closest('footer').getBoundingClientRect().top<innerHeight+24;
    fade('language');
    en=!en;
    storage.set('language',tr('en','zh'));
    if(!study&&!atlasPage&&(language==='en'||language==='zh')){
      const url=new URL(location.href);
      url.searchParams.set('lang',tr('en','zh'));
      try{history.replaceState(history.state,'',url)}catch{}
    }
    localize();
    if(study)showStudy(true);
    if(keepFooter)requestAnimationFrame(()=>{
      const follow=()=>{if(!visitorPanel.hidden)visitorPanel.closest('footer').scrollIntoView({block:'end'})};
      follow();
      document.fonts?.ready.then(follow);
    });
  };
  if(atlasPage){localize();return}
  const viewer=$('viewer'),finder=$('finder'),stage=$('stage');
  all('dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  }));
  const asset=path=>portable?EMBEDDED[path]||path:(study?'../':'')+path;
  let key,kind,lang,page=0;
  function clearStage(){
    const video=stage.querySelector('video');
    if(video){video.pause();video.onerror=null;video.removeAttribute('src');video.load()}
    stage.classList.remove("enlarged");
    stage.replaceChildren();
  }
  function renderMedia(){
    clearStage();
    const work=PUBLICATIONS[key],data=work[kind][lang];
    const cards=kind==='cards';
    const chinese=lang==='zh';
    viewer.dataset.aspect=chinese?'portrait':'landscape';
    viewer.dataset.mode=kind;
    setTxt('media-title',work.title+' · '+(cards?tr('Cards','图解'):tr('Video','视频')));
    all('[data-locale]',viewer).forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===lang)));
    $('card-nav').hidden=!cards;
    if(!cards)setTxt('position','');
    $('post-source').href=data.source;
    $('post-source').querySelector('span').textContent=chinese?tr('RedNote','小红书原帖'):tr('View on X','X 原帖');
    $('media-paper').href=work.paper;
    const caption=$('caption-text');
    caption.replaceChildren();
    stage.lang=caption.lang=chinese?'zh-CN':'en';
    if(cards){
      const item=data.items[page];
      const image=new Image();
      image.alt=item.text;
      image.src=asset(item.file);
      image.draggable=false;
      const frame=document.createElement('button');
      frame.type='button';
      frame.className='card-frame';
      function labelZoom(big){
        frame.title=big?tr('Zoom out','缩小图解'):tr('Zoom in','放大图解');
        frame.setAttribute('aria-label',frame.title);
        frame.setAttribute('aria-pressed',String(big));
      }
      labelZoom(false);
      frame.append(image);
      stage.append(frame);
      frame.onclick=event=>{
        const bounds=image.getBoundingClientRect();
        const x=event.detail?(event.clientX-bounds.left)/bounds.width:.5;
        const y=event.detail?(event.clientY-bounds.top)/bounds.height:.5;
        const big=stage.classList.toggle('enlarged');
        labelZoom(big);
        if(big){
          stage.scrollLeft=x*stage.scrollWidth-stage.clientWidth/2;
          stage.scrollTop=y*stage.scrollHeight-stage.clientHeight/2;
        }
      };
      setTxt('position',(page+1)+' / '+data.items.length);
      $('prev').disabled=page===0;
      $('next').disabled=page===data.items.length-1;
      caption.textContent=item.text;
    }else{
      const video=document.createElement('video');
      video.controls=true;
      video.playsInline=true;
      video.poster=asset(data.cover);
      video.preload='metadata';
      video.setAttribute('aria-label',work.title+' '+(chinese?'中文讲解':'in English'));
      video.onerror=()=>{
        const a=external(document.createElement('a'));
        a.href=data.source;
        a.textContent=tr('Watch the original video','打开原帖观看视频');
        stage.replaceChildren(a);
      };
      video.src=asset(data.file);
      stage.append(video);
      for(const line of data.text){
        const p=document.createElement('p');
        p.textContent=line;
        caption.append(p);
      }
    }
    viewer.scrollTop=0;
  }
  function openMedia(id){
    [key,kind]=id.split('-');
    lang=tr('en','zh');
    page=0;
    $('caption-box').open=false;
    renderMedia();
    viewer.showModal();
    $('close-viewer').focus({preventScroll:true});
  }
  function move(step){
    if(!viewer.open||kind!=='cards')return;
    const total=PUBLICATIONS[key].cards[lang].items.length;
    if(page+step<0||page+step>=total)return;
    page+=step;
    renderMedia();
  }
  all('[data-media]').forEach(el=>el.onclick=event=>{
    // Keep the original post available to browsers opening a link in a new tab.
    if(el.matches('a')){
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
    }
    openMedia(el.dataset.media);
  });
  all('[data-locale]',viewer).forEach(el=>el.onclick=()=>{
    if(lang===el.dataset.locale)return;
    lang=el.dataset.locale;
    page=0;
    renderMedia();
  });
  $('prev').onclick=()=>move(-1);
  $('next').onclick=()=>move(1);
  viewer.onkeydown=e=>{
    if(kind==='cards'&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      move(e.key==='ArrowLeft'?-1:1);
    }
  };
  let touch=null;
  stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch||kind!=='cards'||stage.classList.contains('enlarged'))return;
    const last=e.changedTouches[0],x=last.clientX-touch.clientX,y=last.clientY-touch.clientY;
    if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4)move(x<0?1:-1);
    touch=null;
  },{passive:true});
  $('close-viewer').onclick=()=>viewer.close();
  viewer.onclose=()=>{if(!viewer.open)clearStage()};

  // Each step has a label and a caption in both languages.
  const notes={
    "gdhc": [
      [
        "Mix",
        "混合",
        "In this example, four streams carry 1, 3, 5 and 7. Averaging each pair gives 2, 2, 6 and 6. The mean is still 4.",
        "以四条残差流为例。把 1、3、5、7 两两取平均，得到 2、2、6、6。整体均值仍是 4。"
      ],
      [
        "Retain",
        "保留",
        "Decay halves all four values to 1, 1, 3 and 3. Selective erasure removes one more unit from each of the last two streams, leaving 1, 1, 2 and 2.",
        "全局衰减先把数值减半，得到 1、1、3、3。再沿写入方向选择性擦除，后两条流各减 1，剩下 1、1、2、2。"
      ],
      [
        "Write",
        "写入",
        "Now add 2 to each of the last two streams. The result is 1, 1, 4 and 4. The layer controls how much to keep and how much to write separately.",
        "最后往后两条流各写入 2，得到 1、1、4、4。这样，保留多少旧信息、写入多少新信息就可以分开控制。"
      ]
    ],
    "moue": [
      [
        "Layer 1",
        "第 1 层",
        "One token calls two experts. One is specific to this layer. The red expert, U, belongs to a pool shared across layers.",
        "这个词元先调用两个专家。一个属于本层，红色的 U 则来自跨层共享的专家池。"
      ],
      [
        "Layer 2",
        "第 2 层",
        "The same token now takes a different route. It calls two other experts and skips U on this pass.",
        "同一个词元在第二层走另一条路，调用另外两个专家。这一层没有选中 U。"
      ],
      [
        "Layer 3",
        "第 3 层",
        "The token calls U again, using exactly the weights it used in layer 1. The two layers can share an expert while keeping their own attention weights.",
        "第三层又选中了 U，复用的正是第一层那一套专家权重。两个层的注意力权重仍然各自独立。"
      ]
    ],
    "itt": [
      [
        "Route",
        "路由",
        "Tokens enter the layer together. A router decides which tokens should spend more computation here.",
        "词元一起进入这一层。路由器判断哪些词元值得在这里多算一步。"
      ],
      [
        "Revisit",
        "再算一步",
        "The highlighted token passes through the same layer again. It gets an extra step of computation using the same weights.",
        "红色词元沿回路再次经过这一层，复用同一套参数，获得额外的一步计算。"
      ],
      [
        "Continue",
        "继续",
        "The updated token moves on with the rest. Different tokens can take different numbers of steps within one model.",
        "更新后的词元和其他词元一起进入下一层。同一个模型里，不同词元可以经历不同的计算步数。"
      ]
    ],
    "ernie5": [
      [
        "Depth",
        "深度",
        "Elastic training lets a single checkpoint support models of different depths. A shallower model uses fewer Transformer layers.",
        "弹性训练让同一个检查点支持不同深度的模型。取出层数更少的子网，就能得到更浅的模型。"
      ],
      [
        "Width",
        "宽度",
        "A narrower subnetwork keeps fewer experts in each mixture-of-experts layer. This changes how many experts are available to the router.",
        "更窄的子网在每个混合专家层里保留更少的专家，路由器可供选择的专家总数也随之改变。"
      ],
      [
        "Sparsity",
        "稀疏度",
        "With the expert pool held fixed, the router can activate fewer experts for each token. That changes compute per token without shrinking the stored model.",
        "保持专家池大小不变，让每个词元只激活更少的专家，就能减少计算量，存储的模型大小不变。"
      ]
    ]
  };

  // The SVG remains a drawing. Native links over its stations share the same
  // routes as site search, including relative URLs and the single-file atlas.
  function linkPreview(preview,url,narrow){
    if(!preview||typeof ATLAS_STOPS==='undefined')return ()=>{};
    const drawing=preview.querySelector('.atlas-drawing');
    const view=drawing.querySelector('svg').viewBox.baseVal;
    const credit=preview.querySelector('.peek-credit');
    const subject=preview.querySelector('.peek-subject');
    let current=null,hovered=null,focused=null,release;
    function highlight(point){
      clearTimeout(release);
      if(current!==point){
        current?.link.classList.remove('pointed');
        current?.work?.classList.remove('atlas-match');
        current=point;
        preview.classList.toggle('peeking',!!point);
        point?.link.classList.add('pointed');
        point?.work?.classList.add('atlas-match');
      }
      if(!point)return;
      const {short,year,caption}=point.paper;
      credit.querySelector('b').textContent=short;
      const time=credit.querySelector('time');
      time.textContent=time.dateTime=String(year);
      subject.textContent=tr(...caption);
    }
    // Both ends share one transient selection. Never follow a link, move
    // focus or scroll in response to hover. Restore keyboard focus on exit.
    function connect(element,point){
      element.addEventListener('pointerenter',event=>{
        if(narrow.matches||event.pointerType==='touch')return;
        hovered=point;
        highlight(point);
      });
      element.addEventListener('pointerleave',event=>{
        if(event.pointerType==='touch'||hovered!==point)return;
        hovered=null;
        // Bridge short gaps between stations without flashing the overview.
        if(current===point&&focused!==point)release=setTimeout(()=>highlight(focused),75);
      });
      element.addEventListener('focusin',event=>{
        if(narrow.matches||!event.target.matches(':focus-visible'))return;
        focused=point;
        highlight(point);
      });
      element.addEventListener('focusout',event=>{
        if(focused!==point||element.contains(event.relatedTarget))return;
        focused=null;
        if(current===point)highlight(hovered);
      });
    }
    // Use the actual SVG coordinates, so hit areas stay centered as the
    // right column scales. The order is chronological, then top to bottom.
    const points=[];
    for(const [id,paper] of Object.entries(ATLAS_STOPS)){
      const mark=drawing.querySelector('[data-stop="'+id+'"]');
      if(!mark)continue;
      const link=document.createElement('a');
      const x=mark.cx.baseVal.value,y=mark.cy.baseVal.value;
      link.className='atlas-point';
      link.dataset.paper=id;
      link.style.left=(x-view.x)/view.width*100+'%';
      link.style.top=(y-view.y)/view.height*100+'%';
      link.tabIndex=points.length?-1:0;
      const work=paper.figure?$(paper.figure):null;
      const point={link,id,paper,x,y,work};
      points.push(point);
      connect(link,point);
      if(work)connect(work,point);
      link.onfocus=()=>{
        for(const p of points)p.link.tabIndex=p===point?0:-1;
      };
      drawing.append(link);
    }
    // A single tab stop for the sketch. Left and right follow years,
    // while up and down visit the other works in a column.
    drawing.addEventListener('keydown',event=>{
      if(event.altKey||event.metaKey||event.ctrlKey)return;
      const here=points.find(p=>p.link===event.target);
      if(!here)return;
      const key=event.key;
      if(key==='Escape'){
        event.preventDefault();
        reset();
        $('atlas-entry').focus({preventScroll:true});
        return;
      }
      let target;
      if(key==='Home')target=points[0];
      else if(key==='End')target=points.at(-1);
      else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
        const horizontal=key==='ArrowLeft'||key==='ArrowRight';
        const sign=key==='ArrowLeft'||key==='ArrowUp'?-1:1;
        const choices=points.filter(p=>horizontal?(p.x-here.x)*sign>0:p.x===here.x&&(p.y-here.y)*sign>0);
        const dist=p=>Math.abs(p.x-here.x)*view.height+Math.abs(p.y-here.y);
        target=choices.sort((a,b)=>dist(a)-dist(b))[0];
      }else return;
      event.preventDefault();
      target?.link.focus();
    });
    function reset(){
      hovered=focused=null;
      highlight(null);
    }
    narrow.addEventListener('change',reset);
    window.addEventListener('pagehide',reset);
    window.addEventListener('hashchange',reset);
    return ()=>{
      for(const {link,id,paper} of points){
        link.href=url(id);
        link.setAttribute('aria-label',[paper.short,paper.year,tr(...paper.caption)].join(' · '));
        link.setAttribute('aria-description',paper.title);
      }
      if(current)highlight(current);
    };
  }

  function home(){
    const atlas=$('atlas-entry');
    const workFirst=root.hasAttribute('data-work-first');
    const landing=$('home');
    const atlasURL=id=>portable?'#atlas'+(id?'/map/'+id:''):
      'atlas/'+(onDisk?'index.html':'')+(en?'':'?lang=zh')+(id?'#map/'+id:'');
    const preview=atlas?.closest('.atlas-preview');
    const narrow=matchMedia('(max-width:664px)');
    const updatePreview=linkPreview(preview,atlasURL,narrow);
    // Measure both columns before changing layout. A second tap reverses from
    // the visible height, and content returns to its natural size at rest.
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const folds=new Map();
    const settle=()=>Array.from(folds.values()).forEach(finish=>finish());
    const box=el=>el.getBoundingClientRect();
    function unfold(control,panels,open,apply,{base=0,anchor=null,items=[]}={}){
      const previous=folds.get(control);
      const from=panels.map(panel=>box(panel).height);
      const trigger=box(control),startY=window.scrollY;
      previous?.(false);
      root.classList.add('unfolding');
      if(open)apply();
      const to=panels.map(panel=>open?box(panel).height:base);
      const distance=Math.max(...to.map((value,i)=>Math.abs(value-from[i])));
      const duration=reduced.matches||distance<1?0:Math.min(open?490:380,(open?260:190)+distance*.35);
      let shift=0;
      if(anchor){
        // Show the whole list when it fits. For a long list, make room for
        // its first entry instead of scrolling past the new content.
        const edge=box(document.querySelector('.site-head')).bottom+18;
        const above=box(anchor).top-edge;
        const extra=trigger.bottom+distance+24-innerHeight;
        shift=open?Math.max(0,extra<=above?extra:trigger.top+Math.min(210,innerHeight*.36)-innerHeight):
          Math.max(-distance,Math.min(0,above));
      }
      if(!duration){
        if(!open)apply();
        if(shift)window.scrollTo(0,startY+shift);
        if(!folds.size)root.classList.remove('unfolding');
        updateNav();
        return;
      }
      const accents=[];
      let frame,expectedY=startY;
      if(!open)items.forEach(item=>item.inert=true);
      panels.forEach((panel,i)=>{
        panel.classList.add('revealing');
        if(open&&!previous&&panel.animate&&to[i]>from[i]){
          const top=box(panel).top;
          for(const item of items){
            if(!panel.contains(item)||!box(item).height)continue;
            const ratio=Math.max(0,Math.min(1,(box(item).top-top-from[i])/(to[i]-from[i])));
            // Invert the height easing so each item fades in as its edge appears.
            const delay=Math.min(duration-160,duration*Math.sqrt(1-Math.cbrt(1-ratio)));
            accents.push(item.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
              {duration:160,delay,easing:'ease-out',fill:'backwards'}));
          }
        }
      });
      function finish(commit=true){
        cancelAnimationFrame(frame);
        accents.forEach(a=>a.cancel());
        if(commit&&!open)apply();
        if(!open)items.forEach(item=>item.inert=false);
        panels.forEach(panel=>{
          panel.style.removeProperty('height');
          panel.classList.remove('revealing');
        });
        folds.delete(control);
        if(!folds.size)root.classList.remove('unfolding');
        if(commit)updateNav();
      }
      folds.set(control,finish);
      const start=performance.now();
      function tick(now){
        const t=Math.max(0,Math.min(1,(now-start)/duration));
        const eased=1-(1-t*t)**3;
        if(shift&&Math.abs(window.scrollY-expectedY)>2)shift=0;
        panels.forEach((panel,i)=>{panel.style.height=(from[i]+(to[i]-from[i])*eased)+'px'});
        if(shift){
          expectedY=startY+shift*eased;
          window.scrollTo(0,expectedY);
        }
        if(t<1)frame=requestAnimationFrame(tick);
        else finish();
      }
      tick(start);
    }
    for(const event of ['hashchange','pagehide','beforeprint','resize'])window.addEventListener(event,settle);
    document.addEventListener('site-language',settle);
    reduced.addEventListener?.('change',settle);
    // Keep the map and country data off the critical path. The portable
    // edition already contains the renderer and never loads a remote file.
    const visitors=$('visitor-atlas'),visitorPanel=$('visitor-panel');
    if(visitors&&visitorPanel){
      let mapLoading=false;
      const isOpen=()=>visitors.getAttribute('aria-expanded')==='true';
      const linked=()=>['#visitor-atlas','#visitor-preview'].includes(location.hash);
      function positionMap(){
        if(isOpen()&&linked()&&!root.hasAttribute('data-atlas-open')){
          visitors.closest('footer').scrollIntoView({block:'end'});
        }
      }
      function loadMap(){
        if(mapLoading||visitorPanel.dataset.ready)return;
        const wait=visitorPanel.querySelector('.visitor-wait');
        wait.textContent=tr('Loading map…','正在加载地图…');
        if(portable){mountVisitorAtlas(visitorPanel);return}
        mapLoading=true;
        const script=document.createElement('script');
        script.src='visitors.js';
        script.onload=()=>{
          mapLoading=false;
          const visible=box(visitors).top>=0&&box(visitors).top<innerHeight;
          mountVisitorAtlas(visitorPanel);
          if(visible&&isOpen()&&!folds.has(visitors))visitorPanel.scrollIntoView({block:'nearest'});
        };
        script.onerror=()=>{
          mapLoading=false;
          script.remove();
          const retry=document.createElement('button');
          retry.type='button';
          retry.dataset.zh='地图加载失败，点击重试';
          retry.dataset.en='Couldn’t load the map. Retry';
          retry.textContent=tr(retry.dataset.en,retry.dataset.zh);
          retry.onclick=loadMap;
          wait.removeAttribute('data-zh');
          wait.replaceChildren(retry);
        };
        document.head.append(script);
      }
      function toggleVisitors(open,direct=false){
        visitors.setAttribute('aria-expanded',String(open));
        if(open)loadMap();
        const apply=()=>{
          visitorPanel.hidden=!open;
          if(!open&&visitorPanel.hasAttribute('data-preview')){
            visitorPanel.removeAttribute('data-preview');
            visitorPanel.dispatchEvent(new Event('visitor-view'));
          }
        };
        if(direct){
          settle();
          apply();
          requestAnimationFrame(positionMap);
        }else{
          unfold(visitors,[visitorPanel],open,apply,{anchor:visitors,items:[visitorPanel.firstElementChild]});
        }
      }
      function visitLink(){
        if(!linked())return;
        visitorPanel.toggleAttribute('data-preview',location.hash==='#visitor-preview');
        visitorPanel.dispatchEvent(new Event('visitor-view'));
        toggleVisitors(true,true);
      }
      visitors.hidden=false;
      visitors.onclick=()=>{
        if(isOpen()&&linked()){
          try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
        }
        toggleVisitors(!isOpen());
      };
      visitors.closest('footer').addEventListener('keydown',event=>{
        if(event.key==='Escape'&&isOpen()){
          visitors.focus({preventScroll:true});
          visitors.click();
        }
      });
      window.addEventListener('hashchange',visitLink);
      // On a narrow screen, font reflow and scroll restoration can move a
      // freshly loaded fragment away from the footer after the first layout.
      if(linked())window.addEventListener('pageshow',()=>{
        requestAnimationFrame(positionMap);
        document.fonts?.ready.then(positionMap);
      },{once:true});
      visitLink();
    }
    // Each date is one group. Without scripts the complete list stays readable.
    const updateRows=all('#timeline > li');
    const filters=all('#update-filters button');
    const archiveButton=$('timeline-more');
    const updates=$('updates');
    const latestCount=3;
    // In a single column, keep just the overview link next to Selected Work.
    if(workFirst){
      const side=updates.parentElement,heading=document.querySelector('.work-heading');
      const placeAtlas=()=>{
        if(preview)preview.querySelector('.atlas-drawing').inert=narrow.matches;
        if(narrow.matches)heading.append(preview||atlas);
        else side.insertBefore(preview||atlas,updates);
      };
      placeAtlas();
      narrow.addEventListener('change',placeAtlas);

      // Keep the real card decks, videos and original posts behind Media.
      for(const toggle of all('.media-toggle')){
        const group=$(toggle.getAttribute('aria-controls'));
        group.hidden=true;
        toggle.hidden=false;
        toggle.onclick=()=>{
          const open=toggle.getAttribute('aria-expanded')==='false';
          toggle.setAttribute('aria-expanded',String(open));
          unfold(toggle,[group],open,()=>{group.hidden=!open},{items:all('button,a',group)});
        };
      }
    }
    let updateFilter='all',expandedTimeline=false;
    let timelineOrigin=null,viaArchiveButton=false;

    // Older links to a preprint or illustrated post now point into one paper row.
    function updateForHash(){
      const target=$(location.hash.slice(1));
      return target?.closest('#timeline > li');
    }
    function showUpdates(){
      const selected=updateRows.filter(row=>
        updateFilter==='all'||row.dataset.kind.split(' ').includes(updateFilter)
      );
      const filtered=updateFilter!=='all';
      const shown=filtered||expandedTimeline?selected:selected.slice(0,latestCount);
      const current=updateForHash();
      for(const row of updateRows){
        row.hidden=!shown.includes(row);
        row.classList.toggle('first-update',row===shown[0]);
        row.classList.toggle('last-update',row===shown[shown.length-1]);
        row.classList.toggle('current-update',row===current);
      }
      // The unfiltered, three-date digest and the full archive share the same list.
      if(workFirst){
        const mode=expandedTimeline?'archive':'recent';
        if(landing.dataset.feed!==mode){
          landing.dataset.feed=mode;
          if(expandedTimeline)updates.prepend(archiveButton);
          else $('timeline').after(archiveButton);
        }
      }
      $('update-filters').hidden=workFirst&&!expandedTimeline;
      filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===updateFilter)));
      archiveButton.hidden=workFirst?!expandedTimeline&&updateRows.length<=latestCount:filtered||selected.length<=latestCount;
      archiveLabel();
      setTxt('update-status',tr('Showing '+shown.length+' of '+selected.length+' dates',
        '共 '+selected.length+' 个日期，已显示 '+shown.length+' 个'));
    }
    function archiveLabel(){
      archiveButton.setAttribute('aria-expanded',String(expandedTimeline));
      if(workFirst){
        archiveButton.querySelector('span').textContent=expandedTimeline?
          tr('Back to home','返回首页'):tr('Full timeline','完整时间线');
        return;
      }
      archiveButton.querySelector('span').textContent=expandedTimeline?
        tr('Show recent updates','只看近期动态'):tr('View full timeline','查看完整时间线');
    }
    function updateAddress(id){
      const url=new URL(location.href);
      url.hash=id;
      try{history.replaceState(history.state,'',url)}catch{}
    }
    function chooseUpdates(type,full){
      folds.get(archiveButton)?.();
      updateFilter=type;
      expandedTimeline=full;
      showUpdates();
      updateNav();
    }
    function restoreUpdates(){
      const id=location.hash.slice(1);
      const filter=filters.find(button=>button.id&&button.id===id);
      const row=updateForHash();
      if(workFirst){
        const full=!!filter||!!row||id==='timeline';
        const changed=expandedTimeline!==full;
        if(!changed&&!full&&id!=='updates')return;
        const viaButton=viaArchiveButton;
        viaArchiveButton=false;
        const origin=viaButton&&!full?timelineOrigin:null;
        if(!full)timelineOrigin=null;
        chooseUpdates(filter?filter.dataset.filter:'all',full);
        // A destination can be hidden during native hash navigation. Wait
        // until the appropriate layout and any linked older work are visible.
        requestAnimationFrame(()=>{
          if(location.hash.slice(1)!==id||root.hasAttribute('data-atlas-open'))return;
          const target=full?(row||updates):$(id||'top');
          if(origin){
            // Keep the same reading position if the layout did not change.
            const sameLayout=origin.width===innerWidth&&origin.language===root.lang;
            const offset=sameLayout?origin.y:box(archiveButton).top+scrollY-origin.top;
            window.scrollTo(0,offset);
          }else if(full&&!row)window.scrollTo(0,0);
          else target?.scrollIntoView({block:'start'});
          if(viaButton)archiveButton.focus({preventScroll:true});
          updateNav();
        });
        return;
      }
      if(!filter&&!row&&id!=='timeline'&&id!=='updates'){
        document.querySelector('#timeline .current-update')?.classList.remove('current-update');
        return;
      }
      chooseUpdates(filter?filter.dataset.filter:'all',!!row||id==='timeline');
      // Filter buttons and older dates may be hidden when the browser first scrolls.
      if(filter||row||id==='timeline'){
        requestAnimationFrame(()=>{
          if(location.hash==='#'+id)(row||$('updates')).scrollIntoView({block:'start'});
        });
      }
    }
    filters.forEach(button=>button.onclick=()=>{
      updateAddress(button.id||(workFirst?'timeline':'updates'));
      chooseUpdates(button.dataset.filter,workFirst);
    });
    archiveButton.onclick=()=>{
      if(workFirst){
        viaArchiveButton=true;
        if(!expandedTimeline)timelineOrigin={
          hash:location.hash||'#top',top:box(archiveButton).top,y:scrollY,
          width:innerWidth,language:root.lang
        };
        location.hash=expandedTimeline?(timelineOrigin?.hash||'#top'):'#timeline';
        return;
      }
      expandedTimeline=!expandedTimeline;
      updateAddress(expandedTimeline?'timeline':'updates');
      archiveLabel();
      const list=$('timeline'),last=updateRows[latestCount-1];
      const base=box(last).bottom-box(list).top-parseFloat(getComputedStyle(last).paddingBottom);
      unfold(archiveButton,[list],expandedTimeline,showUpdates,{
        base,anchor:$('updates'),items:updateRows.slice(latestCount)
      });
    };
    window.addEventListener('hashchange',restoreUpdates);

    const papers=$('earlier'),past=$('past');
    let expandedWork=!papers.hidden;
    function earlier(){
      past.setAttribute('aria-expanded',String(expandedWork));
      past.querySelector('span').textContent=expandedWork?tr('Show less','收起'):tr('Earlier work','更早的研究');
    }
    // Links in the bio can point to a paper inside the collapsed archive.
    const linkedWork=()=>$(location.hash.slice(1))?.closest('#earlier article');
    function revealLinkedWork(){
      const article=linkedWork();
      if(!article||!papers.hidden)return;
      expandedWork=true;
      papers.hidden=false;
      earlier();
      requestAnimationFrame(()=>{
        if(article===linkedWork()&&expandedWork)article.scrollIntoView({block:'start'});
      });
    }
    window.addEventListener('hashchange',revealLinkedWork);
    function labels(){
      if(atlas)atlas.href=atlasURL();
      updatePreview();
      all('#timeline [data-label-zh]').forEach(el=>el.title=el.getAttribute('aria-label'));
      document.querySelector('.red-profile').title=tr('RedNote','小红书');
      $('query').placeholder=tr('Search updates, papers, writing and projects','搜索动态、论文、文章和开源项目');
      setTxt('find-title',tr('Search','搜索'));
      copyLabel('search',tr('Search this site (/)','站内搜索 (/)'));
      copyLabel('hide-search',tr('Close','关闭'));
      earlier();
      showUpdates();
    }
    homeLabels=labels;
    localize();

    // The compact profile is the default. A link to #about opens the full bio.
    const bio=$('long-bio');
    const handle=bio.querySelector('summary');
    const copy=bio.querySelector('.bio-copy'),affiliations=document.querySelector('.affiliations');
    if(copy&&affiliations)handle.addEventListener('click',event=>{
      event.preventDefault();
      const open=!bio.open||bio.classList.contains('closing');
      bio.classList.toggle('closing',!open);
      unfold(handle,[copy,affiliations],open,()=>{
        bio.open=open;
        bio.classList.remove('closing');
      },{items:all('.bio-copy p,.alma li')});
    });
    function syncBio(){
      if(location.hash==='#about')bio.open=true;
      else if(!location.hash||location.hash==='#top')bio.open=false;
    }
    syncBio();
    window.addEventListener('hashchange',syncBio);
    bio.addEventListener('toggle',()=>{
      const url=new URL(location.href);
      if(bio.open&&url.hash!=='#about')url.hash='about';
      else if(!bio.open&&url.hash==='#about')url.hash='';
      else return;
      try{history.replaceState(history.state,'',url)}catch{}
      updateNav();
    });

    past.onclick=()=>{
      expandedWork=!expandedWork;
      if(!expandedWork&&linkedWork())updateAddress('past');
      earlier();
      unfold(past,[papers],expandedWork,()=>{papers.hidden=!expandedWork},
        {anchor:papers,items:all('article',papers)});
    };
    const nav=all('.navigation a');
    const anchors=nav.map(a=>$(a.hash.slice(1)));
    function updateNav(){
      const edge=document.querySelector('.site-head').getBoundingClientRect().bottom+66;
      const top=el=>el.getBoundingClientRect().top;
      // A linked paper can already be at the scroll limit on a tall screen.
      const target=$(location.hash.slice(1));
      const selected=anchors.indexOf(target?.closest('section')||target);
      let current=0;
      for(let i=1;i<anchors.length;i++) {
        if(top(anchors[i])<=edge&&(!current||top(anchors[i])>top(anchors[current])+5))current=i;
      }
      const atEnd=window.scrollY>1&&window.scrollY+innerHeight>=root.scrollHeight-3;
      if(atEnd)current=nav.length-1;
      if(selected>0&&(Math.abs(top(target)-edge)<70||atEnd&&top(target)>0))current=selected;
      if(workFirst&&expandedTimeline)current=anchors.indexOf(updates);
      nav.forEach((a,i)=>{
        if(i===current)a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
        anchors[i].toggleAttribute('data-location',i===current&&i!==0);
      });
    }
    for (const event of ['scroll','resize','hashchange','load']) window.addEventListener(event,updateNav,{passive:true});
    revealLinkedWork();
    restoreUpdates();
    updateNav();

    function searchResults(){
      const terms=$('query').value.trim().toLowerCase().split(/\s+/);
      const results=$('results');
      results.replaceChildren();
      function add(type,label,text,url,id){
        if(!terms.every(token=>(type+' '+label+' '+text).toLowerCase().includes(token)))return;
        const el=document.createElement(id?'button':'a');
        el.className='search-result';
        const category=document.createElement('span');
        category.textContent=type;
        el.append(category,document.createTextNode(label));
        if(id)el.onclick=()=>{
          finder.close();
          if(typeof id==='function')id();else openMedia(id);
        };
        else if(url.startsWith('atlas/')){
          el.href=url;
          el.onclick=()=>finder.close();
        }else if(url.startsWith('#')){
          el.href=url;
          el.onclick=()=>{finder.close();if(location.hash===url)restoreUpdates()};
        }
        else{external(el);el.href=url;el.onclick=()=>finder.close()}
        results.append(el);
      }
      for(const el of all('[data-index]')){
        const post=el.classList.contains('post');
        const type=post?tr('Writing','观点'):el.classList.contains('repo')?tr('Code','开源'):tr('Research','研究');
        const label=post?el.querySelector('a span').textContent:el.dataset.index;
        const aliases=all('[data-zh]:not(.figure-key span)',el).map(d=>d.dataset.zh+' '+d.dataset.en).join(' ');
        add(type,label,[el.dataset.index,el.dataset.keywords,el.querySelector('.paper-info')?.textContent||el.textContent,aliases].join(' '),el.querySelector('a').href);
        const diagram=el.querySelector('.margin-figure[href]');
        if(terms[0]&&diagram){
          const caption=diagram.querySelector('.figure-key span').textContent+' · '+el.querySelector('h3').textContent;
          const keywords=[el.dataset.index,el.dataset.keywords,'figure diagram schematic 原理图 图解 示意图',aliases,notes[el.id].flat().join(' ')].join(' ');
          add(tr('Figure','原理图'),caption,keywords,null,()=>diagram.click());
        }
        for(const action of all('.work-links [data-media]',el)){
          const [name,mode]=action.dataset.media.split('-');
          const isFilm=mode==='film';
          add(isFilm?tr('Video','视频'):tr('Cards','图解'),PUBLICATIONS[name].title+' · '+(isFilm?tr('Watch the video','观看视频'):tr('Browse the slides','浏览图解')),el.dataset.index+' '+(isFilm?'film video 视频 讲解':'cards 图解 卡片')+' X RedNote 小红书',null,action.dataset.media);
        }
      }
      if(atlas&&terms[0]){
        add(tr('Research','研究'),tr('Research Atlas','研究图谱'),'Research Atlas 论文地图 研究图谱 研究路线 研究方向',atlasURL());
        if(typeof ATLAS_SEARCH!=='undefined')for(const [id,name,keywords] of ATLAS_SEARCH){
          add(tr('Atlas','图谱'),name,keywords,atlasURL(id));
        }
      }
      if(terms[0])for(const row of updateRows){
        const date=row.querySelector('time');
        const captions=all('p',row);
        const label=captions.map(p=>{
          const span=p.querySelector(en?'.en':'.zh')||p.querySelector('[data-zh]');
          return span.textContent;
        }).join(' ');
        const aliases=all('[data-zh]',row).map(d=>d.dataset.zh+' '+d.dataset.en).join(' ');
        const paper=row.querySelector('a[href^="#"]');
        const title=paper?$(paper.hash.slice(1))?.dataset.index:'';
        const sources=all('[data-label-zh]',row).map(d=>d.dataset.labelZh+' '+d.dataset.labelEn).join(' ');
        const categories=filters.filter(b=>row.dataset.kind.split(' ').includes(b.dataset.filter))
          .map(b=>b.dataset.en+' '+b.dataset.zh).join(' ');
        add(tr('Updates','动态'),date.textContent+' · '+label,
          [row.textContent,date.dateTime,aliases,categories,sources,title].join(' '),'#'+row.id);
      }
      if(!results.childElementCount){
        const p=document.createElement('p');
        p.textContent=tr('No matches. Try “GDHC” or “MoUE”.','没有找到相关内容，试试“GDHC”或“MoUE”。');
        results.append(p);
      }
    }
    $('search').onclick=()=>{
      $('query').value='';
      searchResults();
      finder.showModal();
      $('query').focus();
      finder.scrollTop=0;
    };
    $('query').oninput=()=>{searchResults();finder.scrollTop=0};
    $('query').onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Enter'){e.preventDefault();$('results').firstElementChild?.click()}
      if(e.key==='ArrowDown'){e.preventDefault();$('results').firstElementChild?.focus()}
    };
    document.addEventListener('keydown',e=>{
      if(e.key==='/'&&!root.hasAttribute('data-atlas-open')&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.isComposing&&!document.querySelector('dialog[open]')){
        e.preventDefault();$('search').click();
      }
    });

  }
  // A single reader serves the home-page dialog and the four standalone pages.
  const figure=$('figure-viewer'),stepBox=$('figure-steps'),sheet=$('figure-paper');
  const pageLink=$('figure-page'),copy=$('copy-figure'),manual=$('manual-copy');
  let work=study,steps=[],step=0,modeButtons=[],copyTimer;
  const slug=i=>steps[i][0].toLowerCase().replaceAll(' ','-');
  function address(){
    const target=new URL((study?'./':work+'/')+(onDisk?'index.html':''),location.href);
    target.searchParams.set('lang',tr('en','zh'));
    target.hash=slug(step);
    return target;
  }
  function resetCopy(){
    clearTimeout(copyTimer);
    copy.querySelector('span').textContent=tr('Copy link','复制链接');
    manual.hidden=true;
    setTxt('copy-status','');
  }
  function selectStep(index,focus=false,changeURL=true){
    step=(index+steps.length)%steps.length;
    const phase=String(step+1);
    modeButtons.forEach((el,i)=>el.setAttribute('aria-pressed',String(step===i)));
    sheet.dataset.step=phase;
    all('[data-phase]',sheet).forEach(part=>{
      const relevant=part.dataset.phase.split(' ').includes(phase);
      part.classList.toggle('dim',!relevant);
      part.classList.toggle('lit',relevant);
    });
    const [, ,english,chinese]=steps[step];
    setTxt('figure-copy',tr(english,chinese));
    const restart=step===steps.length-1;
    $('next-figure').querySelector('span').textContent=restart?tr('Start over','回到第一步'):tr('Next','下一步');
    $('next-figure').classList.toggle('restart',restart);
    if(focus)modeButtons[step].focus({preventScroll:true});
    resetCopy();
    if(!study&&!portable)pageLink.href=address();
    if(study&&changeURL){
      try{history.replaceState(history.state,'',address())}catch{}
    }
  }
  function mount(id){
    work=id;
    steps=notes[id];
    modeButtons=steps.map(([name,zh],i)=>{
      const b=document.createElement('button');
      b.type='button';b.textContent=tr(name,zh);
      b.setAttribute('aria-controls','figure-copy');
      b.onclick=()=>selectStep(i);
      return b;
    });
    stepBox.replaceChildren(...modeButtons);
  }
  function showStudy(sync){
    mount(study);
    const selected=steps.findIndex((_,i)=>slug(i)===location.hash.slice(1));
    selectStep(sync?step:Math.max(0,selected),false,sync);
    // Preserve the language of a shared page when following a link to a sibling figure.
    for(const a of all('[data-related]')){
      const next=new URL(a.href);
      next.searchParams.set('lang',tr('en','zh'));
      a.href=next;
    }
  }
  if(study){
    localize();
    showStudy(false);
    window.addEventListener('hashchange',()=>showStudy(false));
  }else{
    home();
    all('.margin-figure').forEach(trigger=>{
      const paper=trigger.closest('article');
      if(onDisk&&!portable)trigger.href+='index.html';
      // Reuse the original accessible diagram link and localized action label.
      // The text and the thumbnail open the same reader and share its deep link.
      let action;
      if(root.hasAttribute('data-work-first')){
        const paperLink=paper.querySelector('.work-links a');
        const label=trigger.querySelector('.figure-action');
        action=document.createElement('a');
        action.href=trigger.href;
        action.className='read-figure';
        action.append(label.cloneNode(true),trigger.querySelector('.figure-key svg').cloneNode(true));
        paperLink.after(action);
        paperLink.classList.add('paper-link');
        trigger.classList.add('illustration');
      }
      if(!figure.showModal||!notes[paper.id])return;
      const read=e=>{
        if(!portable&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
        e.preventDefault();
        const link=paper.querySelector('h3 a');
        figure.querySelector('.figure-num').textContent=trigger.querySelector('.figure-key span').textContent;
        setTxt('figure-title',link.textContent);
        $('figure-source').href=link.href;
        sheet.replaceChildren(trigger.querySelector('.plot').cloneNode(true));
        mount(paper.id);
        selectStep(0);
        figure.showModal();
        figure.scrollTop=0;
        $('close-figure').focus({preventScroll:true});
      };
      trigger.onclick=read;
      if(action){
        action.setAttribute('aria-haspopup','dialog');
        action.setAttribute('aria-controls','figure-viewer');
        action.onclick=read;
      }
    });
    $('close-figure').onclick=()=>figure.close();
    figure.onclose=()=>{resetCopy();sheet.replaceChildren();stepBox.replaceChildren()};
  }
  $('next-figure').onclick=()=>selectStep(step+1);
  (study?document:figure).addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||viewer.open||e.target.matches('input,textarea'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      selectStep(step+(e.key==='ArrowRight'?1:-1),true);
    }
  });
  if(portable)pageLink.hidden=true;
  copy.hidden=onDisk||portable;
  copy.onclick=async()=>{
    const link=address().href;
    resetCopy();
    try{
      await navigator.clipboard.writeText(link);
      if(address().href!==link)return;
      const msg=tr('Copied','已复制');
      copy.querySelector('span').textContent=msg;
      setTxt('copy-status',msg);
      copyTimer=setTimeout(resetCopy,1800);
    }catch{
      manual.value=link;
      manual.hidden=false;
      manual.focus();
      manual.select();
      setTxt('copy-status',tr('Link selected. Copy it with your keyboard.','链接已选中，请用键盘复制。'));
    }
  };

  // Outlined IBM Plex Mono labels keep the figures legible in renderers without a font engine.
  const numbers={
    "+2": "M-2.755 -0.505V-2.209H-4.385V-2.763H-2.755V-4.466H-2.135V-2.763H-0.505V-2.209H-2.135V-0.505ZM4.377 0H0.579V-0.701L2.478 -2.412Q2.893 -2.787 3.162 -3.183Q3.431 -3.578 3.431 -4.018V-4.116Q3.431 -4.629 3.162 -4.91Q2.893 -5.192 2.364 -5.192Q1.842 -5.192 1.561 -4.927Q1.28 -4.662 1.141 -4.222L0.53 -4.45Q0.611 -4.703 0.754 -4.943Q0.897 -5.183 1.117 -5.371Q1.337 -5.558 1.65 -5.672Q1.964 -5.787 2.38 -5.787Q2.804 -5.787 3.134 -5.664Q3.464 -5.542 3.688 -5.322Q3.912 -5.102 4.03 -4.8Q4.148 -4.499 4.148 -4.14Q4.148 -3.814 4.055 -3.529Q3.961 -3.244 3.794 -2.983Q3.627 -2.722 3.394 -2.474Q3.162 -2.225 2.877 -1.98L1.288 -0.595H4.377Z",
    "1": "M-1.752 0V-0.595H-0.122V-5.183H-0.179L-1.614 -3.847L-2.013 -4.279L-0.505 -5.689H0.562V-0.595H2.062V0Z",
    "2": "M1.932 0H-1.866V-0.701L0.033 -2.412Q0.448 -2.787 0.717 -3.183Q0.986 -3.578 0.986 -4.018V-4.116Q0.986 -4.629 0.717 -4.91Q0.448 -5.192 -0.082 -5.192Q-0.603 -5.192 -0.884 -4.927Q-1.165 -4.662 -1.304 -4.222L-1.915 -4.45Q-1.834 -4.703 -1.691 -4.943Q-1.549 -5.183 -1.328 -5.371Q-1.108 -5.558 -0.795 -5.672Q-0.481 -5.787 -0.065 -5.787Q0.359 -5.787 0.689 -5.664Q1.019 -5.542 1.243 -5.322Q1.467 -5.102 1.585 -4.8Q1.703 -4.499 1.703 -4.14Q1.703 -3.814 1.61 -3.529Q1.516 -3.244 1.349 -2.983Q1.182 -2.722 0.949 -2.474Q0.717 -2.225 0.432 -1.98L-1.157 -0.595H1.932Z",
    "3": "M-0.244 -3.276Q0.35 -3.276 0.648 -3.541Q0.945 -3.806 0.945 -4.222V-4.279Q0.945 -4.735 0.656 -4.963Q0.367 -5.192 -0.098 -5.192Q-0.554 -5.192 -0.835 -4.992Q-1.117 -4.792 -1.296 -4.466L-1.809 -4.857Q-1.703 -5.029 -1.549 -5.196Q-1.394 -5.363 -1.186 -5.493Q-0.978 -5.624 -0.705 -5.705Q-0.432 -5.787 -0.082 -5.787Q0.285 -5.787 0.603 -5.693Q0.921 -5.599 1.157 -5.416Q1.394 -5.232 1.528 -4.963Q1.663 -4.694 1.663 -4.352Q1.663 -4.075 1.577 -3.855Q1.491 -3.635 1.341 -3.472Q1.19 -3.309 0.986 -3.195Q0.782 -3.081 0.554 -3.024V-2.991Q0.791 -2.942 1.011 -2.832Q1.231 -2.722 1.402 -2.547Q1.573 -2.372 1.675 -2.123Q1.777 -1.875 1.777 -1.557Q1.777 -1.19 1.634 -0.884Q1.491 -0.579 1.235 -0.363Q0.978 -0.147 0.615 -0.024Q0.253 0.098 -0.187 0.098Q-0.562 0.098 -0.852 0.016Q-1.141 -0.065 -1.365 -0.204Q-1.589 -0.342 -1.756 -0.513Q-1.923 -0.685 -2.054 -0.872L-1.54 -1.263Q-1.426 -1.092 -1.304 -0.954Q-1.182 -0.815 -1.023 -0.713Q-0.864 -0.611 -0.66 -0.554Q-0.456 -0.497 -0.187 -0.497Q0.416 -0.497 0.738 -0.774Q1.06 -1.051 1.06 -1.565V-1.63Q1.06 -2.135 0.746 -2.412Q0.432 -2.69 -0.196 -2.69H-0.872V-3.276Z",
    "4": "M0.636 0V-1.117H-2.168V-1.72L0.293 -5.689H1.288V-1.679H2.135V-1.117H1.288V0ZM-1.557 -1.679H0.636V-5.159H0.603Z",
    "5": "M1.638 -5.094H-0.905L-1.068 -2.918H-1.011Q-0.799 -3.203 -0.538 -3.37Q-0.277 -3.537 0.179 -3.537Q0.554 -3.537 0.868 -3.419Q1.182 -3.301 1.41 -3.073Q1.638 -2.844 1.769 -2.522Q1.899 -2.201 1.899 -1.785Q1.899 -1.369 1.769 -1.023Q1.638 -0.676 1.386 -0.428Q1.133 -0.179 0.774 -0.041Q0.416 0.098 -0.041 0.098Q-0.399 0.098 -0.681 0.016Q-0.962 -0.065 -1.178 -0.204Q-1.394 -0.342 -1.557 -0.513Q-1.72 -0.685 -1.85 -0.872L-1.337 -1.263Q-1.223 -1.092 -1.104 -0.954Q-0.986 -0.815 -0.831 -0.713Q-0.676 -0.611 -0.481 -0.554Q-0.285 -0.497 -0.024 -0.497Q0.562 -0.497 0.876 -0.815Q1.19 -1.133 1.19 -1.695V-1.76Q1.19 -2.323 0.872 -2.641Q0.554 -2.958 -0.041 -2.958Q-0.448 -2.958 -0.672 -2.82Q-0.897 -2.681 -1.084 -2.478L-1.663 -2.559L-1.459 -5.689H1.638Z",
    "6": "M0.008 0.098Q-0.44 0.098 -0.799 -0.053Q-1.157 -0.204 -1.406 -0.485Q-1.654 -0.766 -1.789 -1.174Q-1.923 -1.581 -1.923 -2.086Q-1.923 -2.722 -1.732 -3.28Q-1.54 -3.839 -1.243 -4.299Q-0.945 -4.76 -0.579 -5.114Q-0.212 -5.469 0.139 -5.689H1.019Q0.554 -5.355 0.192 -5.037Q-0.171 -4.719 -0.448 -4.372Q-0.725 -4.026 -0.913 -3.631Q-1.1 -3.236 -1.223 -2.738L-1.182 -2.722Q-0.978 -3.073 -0.644 -3.305Q-0.31 -3.537 0.22 -3.537Q0.595 -3.537 0.905 -3.415Q1.214 -3.293 1.443 -3.064Q1.671 -2.836 1.797 -2.51Q1.923 -2.184 1.923 -1.785Q1.923 -1.369 1.785 -1.023Q1.646 -0.676 1.398 -0.428Q1.149 -0.179 0.795 -0.041Q0.44 0.098 0.008 0.098ZM0 -0.481Q0.587 -0.481 0.909 -0.799Q1.231 -1.117 1.231 -1.695V-1.76Q1.231 -2.339 0.909 -2.657Q0.587 -2.975 0 -2.975Q-0.587 -2.975 -0.909 -2.657Q-1.231 -2.339 -1.231 -1.76V-1.695Q-1.231 -1.117 -0.909 -0.799Q-0.587 -0.481 0 -0.481Z",
    "7": "M-1.035 0 1.19 -5.102H-1.304V-4.042H-1.915V-5.689H1.883V-5.086L-0.302 0Z"
  };
  // Save only the selected phase. Inline the drawing properties so it works outside the website.
  $('save-figure').onclick=()=>{
    const original=sheet.querySelector('.plot'),art=original.cloneNode(true),ns=art.namespaceURI;
    const src=[original,...all('*',original)],dst=[art,...all('*',art)];
    src.forEach((elem,i)=>{
      const node=dst[i],style=getComputedStyle(elem);
      if(elem.matches('.trace,.mini,.cue:not(.lit)')){node.remove();return}
      for(const name of ['fill','stroke','stroke-width','stroke-dasharray','text-anchor']){
        const value=style.getPropertyValue(name);
        if(value)node.setAttribute(name,value);
      }
      if(elem.classList.contains('dim'))node.setAttribute('opacity','.24');
      if(elem.classList.contains('grid-etch'))node.setAttribute('opacity','.68');
      if(elem.localName==='text'){
        if(Object.hasOwn(numbers,elem.textContent)){
          const outline=document.createElementNS(ns,'path');
          outline.setAttribute('d',numbers[elem.textContent]);
          outline.setAttribute('transform','translate('+elem.getAttribute('x')+' '+elem.getAttribute('y')+')');
          outline.setAttribute('fill',style.fill);
          outline.setAttribute('stroke','none');
          outline.setAttribute('aria-label',elem.textContent);
          node.replaceWith(outline);
          return;
        }
        node.setAttribute('font-family','monospace');
        node.setAttribute('font-size',style.fontSize);
      }
      for(const name of ['class','data-phase','style','aria-hidden','focusable'])node.removeAttribute(name);
    });
    art.setAttribute('width',1104);art.setAttribute('height',732);
    art.setAttribute('role','img');
    const back=document.createElementNS(ns,'rect');
    back.setAttribute('width','184');back.setAttribute('height','122');
    back.setAttribute('fill',getComputedStyle(root).getPropertyValue('--page').trim());
    back.setAttribute('stroke','none');
    const title=document.createElementNS(ns,'title'),desc=document.createElementNS(ns,'desc');
    title.textContent=$('figure-title').textContent+' · '+modeButtons[step].textContent+' — Junyuan Shang';
    desc.textContent=$('figure-copy').textContent;
    art.prepend(title,desc,back);
    const blob=new Blob([new XMLSerializer().serializeToString(art)],{type:'image/svg+xml;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download=work+'-'+(step+1)+'-'+slug(step)+'-'+tr('en','zh')+'.svg';
    a.hidden=true;
    figure.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };

})();

// A brief nod for the biography. Only the portrait and seal start a lap.
(() => {
  const frame=document.querySelector('.portrait-frame');
  if(!frame)return;
  const seal=document.getElementById('trot');
  const part=s=>frame.querySelector(s);
  const path=part('.route'),rider=part('.pony'),tail=part('.tail'),head=part('.head');
  const legs=['.near.fore','.far.fore','.near.hind','.far.hind'].map(part);
  const pivots=[[27,39,1],[35,40,-1],[58,40,-1],[47,40,1]];
  const track=part('.thread'),dot=part('.droplet'),heart=part('.pony-heart');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const L=path.getTotalLength();
  const samples=Array.from({length:144},(_,i)=>path.getPointAtLength(L*i/144));
  const set=(el,pose)=>el.setAttribute('transform',pose);
  const arc=(d,width)=>{
    track.setAttribute('stroke-dasharray',width+' '+(L-width));
    track.setAttribute('stroke-dashoffset',-d);
  };
  let size=.59,run=0,timer,atRest=true;
  let nod=[];
  function endNod(){
    nod.forEach(animation=>animation.cancel());
    nod=[];
  }
  document.getElementById('long-bio')?.addEventListener('toggle',event=>{
    endNod();
    // Direct links and history restoration do not replay the greeting.
    if(!event.target.querySelector('.bio-copy.revealing')||!event.target.open||
       !atRest||motion.matches||!rider.animate)return;
    const pose=(x,y,angle)=>'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+size+')';
    const perch=pose(182,4,0);
    nod.push(rider.animate([
      {opacity:0,transform:pose(190,14,8)},
      {opacity:1,transform:perch,offset:.25},
      {opacity:1,transform:perch,offset:.72},
      {opacity:0,transform:pose(188,12,5)}
    ],{duration:830,easing:'ease-in-out'}));
    nod.push(head.animate([
      {transform:'rotate(0deg)'},{transform:'rotate(-13deg)'},{transform:'rotate(0deg)'}
    ],{delay:170,duration:360,easing:'ease-in-out'}));
    nod[0].onfinish=endNod;
  });
  let gliding=0,position=0,destination=0;
  function release(){
    frame.classList.remove('following');
    cancelAnimationFrame(gliding);
    gliding=0;
  }
  function glide(){
    const gap=destination-position;
    position+=Math.abs(gap)<.65?gap:.28*gap;
    const distance=(position%L+L)%L;
    const p=path.getPointAtLength(distance);
    set(dot,'translate('+p.x+' '+p.y+')');
    arc(distance-34,68);
    gliding=position===destination?0:requestAnimationFrame(glide);
  }
  const measure=()=>{
    size=Math.min(.94,Math.max(.59,92/frame.clientWidth));
    if(atRest)rest();
  };
  function rest(){
    atRest=true;
    frame.classList.remove('trotting');
    seal?.classList.remove('away');
    set(rider,'translate(194 227) scale('+size+')');
    [tail,head,...legs].forEach(el=>el.removeAttribute('transform'));
    set(heart,'translate('+(194-32*size)+' '+(227-37*size)+') scale('+size+')');
    arc(-112,66);
  }
  function stop(){
    endNod();
    cancelAnimationFrame(run);
    clearTimeout(timer);
    release();
    frame.classList.remove('greeting');
    rest();
  }
  function greet(){
    frame.classList.add('greeting');
    timer=setTimeout(()=>frame.classList.remove('greeting'),900);
  }
  function follow(e){
    if(e.pointerType==='touch'||motion.matches||!atRest)return;
    const box=frame.getBoundingClientRect();
    const dx=(e.clientX-box.left)*220/box.width-110;
    const dy=(e.clientY-box.top)*220/box.height-110;
    if(Math.hypot(dx,dy)<10)return;
    const edge=117/Math.max(Math.abs(dx),Math.abs(dy));
    const x=110+dx*edge,y=110+dy*edge;
    let nearest=Infinity,n=0;
    samples.forEach((p,i)=>{
      const distance=(p.x-x)**2+(p.y-y)**2;
      if(distance<nearest){nearest=distance;n=i}
    });
    // Glide by the shortest path, including across the start of the loop.
    destination=n*L/samples.length;
    if(!frame.classList.contains('following')){
      frame.classList.add('following');
      position=destination;
    }
    destination+=L*Math.round((position-destination)/L);
    if(!gliding)glide();
  }
  frame.addEventListener('pointerenter',follow);
  frame.addEventListener('pointermove',follow);
  frame.addEventListener('pointerleave',release);
  frame.addEventListener('pointercancel',release);
  frame.addEventListener('click',()=>{
    if(!atRest)return;
    stop();
    if(motion.matches){greet();return}
    atRest=false;
    seal?.classList.add('away');
    frame.classList.add('trotting');
    const start=performance.now();
    // Diagonal pairs of legs move together. Keep the head upright on both vertical edges.
    function lap(now){
      const t=Math.max(0,(now-start)/2770);
      if(t>=1){rest();greet();return}
      const tau=2*Math.PI;
      const u=t-.54*Math.sin(t*tau)/tau;
      const d=u*L,p=path.getPointAtLength(d),next=path.getPointAtLength((d+2)%L);
      const gait=10*tau*u;
      const blend=Math.min(1,t*12,(1-t)*12);
      const stride=Math.sin(gait)*blend;
      const hop=4.3*blend*Math.sin(gait-.4)**2;
      const roll=(next.y-p.y)*6.4+stride*2;
      // A brief turn at the midpoint of either vertical lets the pony look where it is going.
      const turn=Math.max(-1,Math.min(1,(p.y-110)/25));
      const sx=(turn<0?-1:1)*(.16+.84*Math.abs(turn));
      set(rider,'translate('+p.x+' '+(p.y-hop)+') rotate('+roll+') scale('+size*sx+' '+size+')');
      legs.forEach((limb,i)=>{
        const [x,y,direction]=pivots[i];
        set(limb,'rotate('+(direction*stride*27)+' '+x+' '+y+')');
      });
      set(tail,'rotate('+(-19*blend+stride*13)+' 63 30)');
      set(head,'rotate('+(Math.cos(gait*2)*4*blend)+' 26 25)');
      arc(d-124,Math.max(1,96*blend));
      run=requestAnimationFrame(lap);
    }
    run=requestAnimationFrame(lap);
  });
  if(window.ResizeObserver)new ResizeObserver(measure).observe(frame);
  else window.addEventListener('resize',measure,{passive:true});
  motion.addEventListener?.('change',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  measure();
  frame.disabled=false;
  if(!seal)return;
  seal.disabled=false;
  seal.addEventListener('click',()=>{
    // In the full timeline, reveal the portrait before starting the lap.
    if(frame.closest('[data-feed="archive"]')){
      window.addEventListener('hashchange',()=>{
        if(location.hash==='#top')requestAnimationFrame(()=>frame.click());
      },{once:true});
      location.hash='top';
      return;
    }
    const box=frame.getBoundingClientRect();
    if(box.top<document.querySelector('.site-head').getBoundingClientRect().bottom+12||box.bottom>innerHeight-14){
      window.scrollTo({top:0,behavior:'instant'});
    }
    frame.click();
  });
})();

// The public Umami website ID only enables writes. No API credentials or
// share links belong in the site. The private report is never read here.
(() => {
  const websiteId='726dfb38-a65a-4056-9b4a-afdbc9d9b377';
  if(!websiteId||location.origin!=='https://sjy1203.github.io'||typeof EMBEDDED!=='undefined'||
     location.hash==='#visitor-preview'||navigator.globalPrivacyControl||
     ['1','yes'].includes(navigator.doNotTrack))return;

  // Each HTML document is one page. The atlas, language switcher, timeline
  // and diagrams update history and fragments without triggering pageviews.
  const canonical=document.querySelector('link[rel="canonical"]');
  if(!canonical)return;
  const url=new URL(canonical.href).pathname;
  let referrer='';
  try{
    const source=new URL(document.referrer);
    if(/^https?:$/.test(source.protocol)&&source.origin!==location.origin)referrer=source.origin+'/';
  }catch{}
  const tracker=document.createElement('script');
  tracker.src='https://cloud.umami.is/script.js';
  tracker.async=true;
  tracker.referrerPolicy='no-referrer';
  Object.assign(tracker.dataset,{
    websiteId,domains:location.hostname,autoTrack:'false',doNotTrack:'true',
    excludeHash:'true',excludeSearch:'true'
  });
  tracker.onload=()=>{
    if(typeof window.umami?.track!=='function')return;
    const record=name=>{
      // Send a canonical path and a referring origin. Never forward a search
      // term, URL parameters, form values, a profile or an outbound URL.
      window.umami.track(({website,hostname,title,language})=>
        ({website,hostname,title,language,url,referrer,...(name?{name}:{})}));
    };
    record();
    const papers=new Map();
    const library=document.getElementById('atlas-data');
    if(library){
      for(const paper of JSON.parse(library.textContent).works)papers.set(paper.href,paper.short);
    }
    for(const item of document.querySelectorAll('article.work')){
      const link=item.querySelector('h3 a');
      if(link)papers.set(link.href,item.querySelector('[data-short]')?.dataset.short||link.textContent.trim());
    }
    const study=document.documentElement.dataset.study;
    if(study){
      const paper=document.getElementById('figure-source');
      if(paper)papers.set(paper.href,document.querySelector('[data-short]')?.dataset.short||
        document.getElementById('figure-title').textContent.trim());
    }
    document.addEventListener('click',event=>{
      const link=event.target.closest?.('a,button');
      if(!link)return;
      if(link.dataset.media==='gdhc-film')record('Video · GDHC');
      else if(papers.has(link.href))record('Paper · '+papers.get(link.href));
    },true);
  };
  document.head.append(tracker);
})();
