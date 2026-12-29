'use strict';
(() => {
  // A single selection drives both views. The full bibliography remains usable without JS.
  const $ = id => document.getElementById(id);
  const screen=$('atlas-screen');
  if(!screen)return;
  const root=document.documentElement;
  const portable=!root.hasAttribute('data-atlas-page');
  const onDisk=location.protocol==='file:';
  const catalog=JSON.parse($('atlas-data').textContent);
  const papers=new Map(catalog.works.map(row=>[row.id,row]));
  const themes=new Map(catalog.themes.map(row=>[row.id,row]));
  const byTheme=key=>catalog.works.filter(row=>row.themes.includes(key));
  const el=(tag,cls,txt)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(txt!=null)n.textContent=txt;
    return n;
  };
  const svgNS='http://www.w3.org/2000/svg';
  const button=(cls,txt)=>{
    const b=el('button',cls,txt);
    b.type='button';
    return b;
  };
  const label=(el,text)=>el.setAttribute('aria-label',text);
  const pressed=(el,state)=>el.setAttribute('aria-pressed',String(state));
  const index=()=>root.lang.startsWith('zh')?1:0;
  const tr=(en,zh)=>index()?zh:en;
  const color=id=>'var(--line-'+id+')';
  const paperLabel=p=>p.short+' · '+p.tag[index()]+' · '+venue(p);
  const venue=p=>(p.venue==='Technical report'?tr('Technical report','技术报告'):p.venue)+' '+p.year;
  const initial=catalog.milestones.at(-1).focus;
  let mode='map',area='',selected=initial,overview=initial;
  const network=$('atlas-network'),focusRoute=$('atlas-focus'),map=$('atlas-map');
  const rails=$('atlas-rails'),stops=$('atlas-stations');
  const stack=$('atlas-architecture'),key=$('atlas-key'),reading=$('atlas-reading');
  const views=$('atlas-views'),library=$('atlas-library'),query=$('atlas-query');
  const onAtlas=()=>!portable||/^#atlas(?:\/|$|-library$)/.test(location.hash);
  const baseTitle=document.title;
  // In the single file the hash selects the view. Skipping the header must
  // keep that hash so the currently selected paper stays on screen.
  if(portable)document.querySelector('.skip').addEventListener('click',event=>{
    if(!onAtlas())return;
    event.preventDefault();
    screen.focus({preventScroll:true});
    screen.scrollIntoView({block:'start'});
  });
  const currentURL=()=>{
    const url=new URL(location.href);
    if(!portable)url.searchParams.set('lang',tr('en','zh'));
    url.hash=(portable?'atlas/':'')+mode+'/'+selected+(area?'/'+area:'');
    return url;
  };
  function updateURL(){
    try{history.replaceState(history.state,'',currentURL())}catch{}
  }
  function loadSelection(){
    const hash=location.hash.slice(1).split('/');
    if(hash[0]==='atlas')hash.shift();
    mode=hash[0]==='architecture'?'architecture':'map';
    selected=papers.has(hash[1])?hash[1]:initial;
    area=papers.get(selected).themes.includes(hash[2])?hash[2]:'';
    if(!area&&!stations.has(selected)&&mode==='map')area=papers.get(selected).themes[0];
  }
  function paperButton(p,cls){
    const b=button(cls);
    b.dataset.work=p.id;
    b.setAttribute('aria-controls','atlas-reading');
    b.style.setProperty('--line',color(p.themes[0]));
    return b;
  }
  function toggleTheme(id){
    const old=area;
    area=old===id?'':id;
    if(area&&!papers.get(selected).themes.includes(area)){
      selected=themes.get(area).anchors[0];
    }else if(!area&&mode==='map'&&!stations.has(selected)){
      const previous=old||papers.get(selected).themes[0];
      selected=themes.get(previous).anchors.find(k=>stations.has(k))||overview;
    }
    refresh(true);
  }
  function changeMode(to){
    if(mode===to)return;
    mode=to;
    if(mode==='map'&&!area&&!stations.has(selected))area=papers.get(selected).themes[0];
    refresh(true);
  }
  function pick(id,topic){
    if(!papers.has(id))return;
    selected=id;
    if(topic!==undefined)area=topic;
    if(area&&!papers.get(id).themes.includes(area))area='';
    if(mode==='map'&&!area&&!stations.has(id))area=papers.get(id).themes[0];
    refresh(true);
  }
  // All actions have keyboard equivalents. On short screens, expose the selected
  // paper without taking the active station out of view.
  function expose(source){
    requestAnimationFrame(()=>{
      if(!onAtlas()||!source||!source.isConnected)return;
      const active=source.getBoundingClientRect(),detail=reading.getBoundingClientRect();
      const clearance=document.querySelector('.site-head').getBoundingClientRect().bottom+12;
      const amount=Math.min(detail.bottom-innerHeight+12,active.top-clearance);
      if(amount>6)window.scrollBy({top:amount,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
  }
  views.querySelectorAll('button').forEach(b=>b.onclick=()=>changeMode(b.dataset.mode));

  // Three ways of using depth, sharing the same selection as both atlas views.
  // Keep the buttons mounted so keyboard focus stays with the reader.
  const depth=themes.get('depth'),thread=$('atlas-thread');
  const ideas=depth.anchors.map((id,i)=>{
    const p=papers.get(id),b=paperButton(p,'atlas-idea');
    b.append(el('strong','',p.short),el('span'));
    b.onclick=()=>{pick(id);expose(b)};
    b.onkeydown=e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:ideas.length-1}[e.key];
      if(!ideas[next])return;
      e.preventDefault();
      ideas[next].focus({preventScroll:true});
      ideas[next].click();
    };
    $('atlas-ideas').append(b);
    return b;
  });
  function renderThread(){
    const active=depth.anchors.includes(selected);
    thread.hidden=!active;
    network.classList.toggle('has-depth',active);
    if(!active)return;
    $('atlas-thread-title').textContent=depth.thread.title[index()];
    for(const b of ideas){
      const id=b.dataset.work;
      b.lastElementChild.textContent=depth.thread.ideas[id][index()];
      pressed(b,id===selected);
    }
  }

  // The same milestones read across the page on desktop and down it on
  // mobile. Each column is a selected year, not a fixed duration.
  const stations=new Map(),milestones=[],column=new Map();
  const yearStrip=$('atlas-years');
  const phases=catalog.milestones;
  yearStrip.style.setProperty('--years',phases.length);
  for(const [i,phase] of phases.entries()){
    const year=papers.get(phase.focus).year;
    const jump=button('atlas-year');
    const date=el('time','',year);
    date.dateTime=String(year);
    jump.append(date,el('span'));
    jump.setAttribute('aria-controls','atlas-reading');
    jump.onclick=()=>{pick(phase.focus,'');expose(jump)};
    jump.onpointerenter=e=>{
      if(e.pointerType==='mouse')for(const id of phase.stops)stations.get(id).classList.add('same-year');
    };
    jump.onpointerleave=()=>{for(const id of phase.stops)stations.get(id).classList.remove('same-year')};
    jump.onkeydown=e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      const at={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-1,ArrowDown:i+1,Home:0,End:phases.length-1}[e.key];
      if(at==null)return;
      e.preventDefault();
      const next=milestones[Math.max(0,Math.min(at,phases.length-1))];
      next.focus({preventScroll:true});
      next.click();
    };
    yearStrip.append(jump);
    milestones.push(jump);
    for(const id of phase.stops){
      const p=papers.get(id),b=paperButton(p,'atlas-stop');
      column.set(id,i);
      b.append(el('i'),el('span','',p.short));
      if(p.themes.length>1)b.classList.add('junction');
      if(depth.anchors.includes(id))b.classList.add('depth-stop');
      b.onclick=()=>{pick(id,'');expose(b)};
      b.onpointerenter=e=>{if(e.pointerType==='mouse')jump.classList.add('pointed')};
      b.onpointerleave=()=>jump.classList.remove('pointed');
      b.onfocus=()=>jump.classList.toggle('focused',b.matches(':focus-visible'));
      b.onblur=()=>jump.classList.remove('focused');
      stations.set(id,b);
      stops.append(b);
    }
  }
  const lines=new Map();
  for(const id of ['','health','memory','training','sparse','depth','decoding','video']){
    const b=button('atlas-filter');
    b.dataset.topic=id;
    if(id){b.style.setProperty('--line',color(id));b.append(el('i'))}
    b.append(el('span'));
    b.onclick=()=>toggleTheme(id);
    lines.set(id,b);
    key.append(b);
  }
  const tracks=[];
  const drawPath=(id,pts,radius,from,to)=>{
    const path=document.createElementNS(svgNS,'path');
    const xy=p=>p[0].toFixed(2)+' '+p[1].toFixed(2);
    function toward(p,q){
      const dx=q[0]-p[0],dy=q[1]-p[1],f=Math.min(.48,radius/(Math.hypot(dx,dy)||1));
      return [p[0]+dx*f,p[1]+dy*f];
    }
    let d='M'+xy(pts[0]);
    for(let i=1;i<pts.length-1;i++){
      const a=pts[i];
      d+=' L'+xy(toward(a,pts[i-1]))+' Q'+xy(a)+' '+xy(toward(a,pts[i+1]));
    }
    d+=' L'+xy(pts.at(-1));
    path.setAttribute('d',d);
    path.setAttribute('stroke',color(id));
    path.dataset.topic=id;
    // The colored strokes and their labels open the same route.
    const hit=path.cloneNode();
    hit.classList.add('route-target');
    hit.setAttribute('stroke','transparent');
    hit.onclick=()=>{emphasize('');toggleTheme(id)};
    previewTopic(hit,id);
    rails.prepend(hit);
    rails.append(path);
    path.setAttribute('pathLength','1');
    tracks.push({path,from,to});
  };
  function layout(){
    const w=network.clientWidth,h=network.clientHeight;
    if(!w||!h)return;
    const narrow=yearStrip.clientWidth<w-1;
    // Measure the labels themselves to keep stations on the year axis even
    // with larger text or fractional container widths.
    const centers=milestones.map(b=>narrow?b.offsetTop+b.offsetHeight/2:b.offsetLeft+b.offsetWidth/2);
    const start=narrow?yearStrip.clientWidth+24:yearStrip.offsetHeight+47;
    const finish=narrow?w-37:h-44;
    const vector=(t,v)=>narrow?[v,t]:[t,v];
    const a={};
    const place=(id,fraction,side)=>{
      const i=column.get(id),t=centers[i];
      const v=start+(finish-start)*fraction;
      const [x,y]=vector(t,v);
      a[id]=[t,v];
      const b=stations.get(id);
      b.style.left=x+'px';b.style.top=y+'px';
      b.dataset.side=narrow?(i===phases.length-1?'s':'e'):side;
    };
    place('encase',narrow ? .35 : .5,'n');
    for(const id of ['game','doc','nacl','itt','gdhc'])place(id,0,'n');
    for(const id of ['gbert','e3','mor'])place(id,narrow ? .69 : 1,'s');
    place('mohd',.5,'s');
    place('moue',.5,'s');
    place('e5',1,'s');
    tracks.length=0;
    rails.replaceChildren();
    rails.setAttribute('viewBox','0 0 '+w+' '+h);
    const connect=(theme,from,to,inset=.29,end=.73)=>{
      const [t1,v1]=a[from],[t2,v2]=a[to],dt=t2-t1;
      const nodes=[vector(t1,v1)];
      if(Math.abs(v1-v2)>1)nodes.push(vector(t1+dt*inset,v1),vector(t1+dt*end,v2));
      nodes.push(vector(t2,v2));
      drawPath(theme,nodes,narrow?12:17,from,to);
    };
    connect('health','encase','game',.25,.72);
    connect('health','encase','gbert',.25,.72);
    connect('memory','game','doc');
    connect('memory','doc','nacl');
    connect('training','gbert','e3');
    connect('training','e3','mor');
    connect('training','mor','e5',.16,.45);
    connect('sparse','nacl','mohd');
    connect('sparse','mor','mohd');
    connect('sparse','mohd','moue');
    connect('depth','itt','gdhc');
    connect('depth','itt','moue',.32,.76);
    // Paint the fork once, including the stretch shared by both branches.
    const wash=document.createElementNS(svgNS,'path');
    wash.classList.add('depth-wash');
    wash.setAttribute('d',tracks.filter(t=>t.path.dataset.topic===depth.id).map(t=>t.path.getAttribute('d')).join(' '));
    rails.prepend(wash);
    if(tracing)paintTrace(tracing.elapsed);
  }

  // One short pass along the dates. Only the ink and markers change.
  // GDHC stays selected, so the reading pane, URL and screen reader stay still.
  const replay=$('atlas-replay');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const seenKey='js-home-atlas-intro-v1';
  let seen=false,tracing=null;
  try{seen=sessionStorage.getItem(seenKey)==='1'}catch{}
  // Milliseconds. The last red branch reaches GDHC just after its peers.
  const lead=145,step=410,landing=160;
  const arrival=id=>lead+step*column.get(id)+(id===initial?landing:0);
  const duration=arrival(initial)+240;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>x*x*(3-2*x);
  function paintTrace(ms){
    for(const {path,from,to} of tracks){
      const start=arrival(from),u=clamp((ms-start)/(arrival(to)-start));
      // 1.5 starts in the blank part of the dash, hiding the round line cap.
      const offset=u===0?1.5:1-(.68*u+.32*smooth(u));
      path.style.strokeDashoffset=offset;
    }
    for(const [id,b] of stations){
      if(column.get(id)===0)continue;
      const fade=id===initial?210:125;
      const opacity=smooth(clamp((ms-arrival(id)+38)/fade));
      b.style.opacity=opacity;
    }
    const current=Math.min(phases.length-1,Math.max(0,Math.floor((ms-lead+55)/step)));
    if(current!==tracing.current){
      milestones[tracing.current]?.classList.remove('arriving');
      milestones[current].classList.add('arriving');
      tracing.current=current;
    }
    const ring=smooth(clamp((ms-arrival(initial))/240));
    stations.get(initial).style.setProperty('--halo',(7*ring)+'px');
  }
  function updateReplay(){
    replay.hidden=mode!=='map'||!!area||reduced.matches;
    replay.title=tracing?tr('Skip to the end','直接看完整线路'):tr('Replay timeline','重播研究历程');
    label(replay,replay.title);
  }
  function finishTrace(){
    if(!tracing)return;
    cancelAnimationFrame(tracing.frame);
    milestones[tracing.current]?.classList.remove('arriving');
    tracing=null;
    screen.removeAttribute('data-tracing');
    for(const t of tracks)t.path.style.removeProperty('stroke-dashoffset');
    for(const b of stations.values())b.style.removeProperty('opacity');
    stations.get(initial).style.removeProperty('--halo');
    updateReplay();
  }
  function playTrace(){
    if(reduced.matches||!onAtlas()||mode!=='map'||area||tracing)return;
    if(selected!==initial)pick(initial,'');
    seen=true;
    try{sessionStorage.setItem(seenKey,'1')}catch{}
    emphasize('');
    const run=tracing={elapsed:0,current:-1};
    screen.setAttribute('data-tracing','');
    updateReplay();
    paintTrace(0);
    const advance=now=>{
      if(tracing!==run)return;
      if(run.start===undefined)run.start=now;
      run.elapsed=now-run.start;
      if(run.elapsed>=duration){finishTrace();return}
      paintTrace(run.elapsed);
      run.frame=requestAnimationFrame(advance);
    };
    run.frame=requestAnimationFrame(advance);
  }
  replay.onclick=()=>tracing?finishTrace():playTrace();
  function interrupt(event){
    if(tracing&&!replay.contains(event.target))finishTrace();
  }
  document.addEventListener('pointerdown',interrupt,true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')finishTrace();
    else if(e.key!=='Enter'&&e.key!==' ')interrupt(e);
  },true);
  document.addEventListener('focusin',interrupt,true);
  window.addEventListener('pagehide',finishTrace);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finishTrace()});
  reduced.addEventListener?.('change',()=>{finishTrace();updateReplay()});

  function previewTopic(node,id){
    // Scrolling to the selected paper can move a rail under a stationary pointer.
    node.onpointermove=e=>{
      if(e.pointerType==='mouse'&&network.dataset.preview!==id)emphasize(id);
    };
    node.onpointerleave=()=>emphasize('');
  }
  function emphasize(id){
    if(tracing)return;
    // A topic with no visible station should not dim the entire map.
    if(id&&![...stations.keys()].some(k=>papers.get(k).themes.includes(id)))id='';
    if(id)network.dataset.preview=id;
    else delete network.dataset.preview;
    for(const p of rails.children)p.classList.toggle('dim',!!id&&id!==p.dataset.topic);
    for(const [k,b] of stations)b.classList.toggle('dim',!!id&&!papers.get(k).themes.includes(id));
  }
  for(const [id,b] of lines){
    previewTopic(b,id);
    b.onfocus=()=>{if(b.matches(':focus-visible'))emphasize(id)};
    b.onblur=()=>emphasize('');
  }
  function renderLines(){
    for(const [id,b] of lines){
      const title=id?themes.get(id).label[index()]:tr('Overview','总览');
      b.lastElementChild.textContent=title;
      if(id==='health'){
        b.lastElementChild.textContent=tr('Health','医疗');
        b.lastElementChild.append(el('span','atlas-extra',tr(' & graphs','与图学习')));
      }
      pressed(b,id===area);
      label(b,id?title+' · '+byTheme(id).length+tr(' papers',' 篇论文'):tr('Overview by year','按年份总览'));
    }
    network.hidden=!!area;
    focusRoute.hidden=!area;
    if(!area){
      overview=selected;
      for(const [i,jump] of milestones.entries()){
        const phase=phases[i];
        jump.lastElementChild.textContent=phase.name[index()];
        jump.title=tr('View ','查看 ')+papers.get(phase.focus).short;
        if(i===column.get(selected))jump.setAttribute('aria-current','step');
        else jump.removeAttribute('aria-current');
      }
    }
    for(const [id,b] of stations){
      label(b,paperLabel(papers.get(id)));
      pressed(b,id===selected);
    }
    if(!area){layout();emphasize('');return}
    const route=$('atlas-route'),theme=themes.get(area);
    $('atlas-question').textContent=theme.question[index()];
    route.style.setProperty('--line',color(area));
    if(route.dataset.area!==area){
      route.replaceChildren();
      route.dataset.area=area;
      const list=byTheme(area).reverse().sort((a,b)=>a.year-b.year);
      const rows=new Map();
      for(const p of list){
        if(!rows.has(p.year)){
          const row=el('div','atlas-period'),annual=el('div','atlas-annual');
          const date=el('time','',p.year);
          date.dateTime=String(p.year);
          row.append(date,el('i'),annual);
          route.append(row);
          rows.set(p.year,annual);
        }
        const b=button('atlas-biblio',p.short);
        b.setAttribute('aria-controls','atlas-reading');
        b.dataset.work=p.id;
        b.onclick=()=>{pick(p.id,theme.id);expose(b)};
        rows.get(p.year).append(b);
      }
    }
    for(const b of route.querySelectorAll('button')){
      label(b,paperLabel(papers.get(b.dataset.work)));
      pressed(b,selected===b.dataset.work);
    }
    for(const row of route.children){
      row.classList.toggle('current',!!row.querySelector('[aria-pressed=true]'));
    }
  }

  // Exploded view. The same work can appear in more than one layer.
  const layers=new Map();
  for(const [i,t] of catalog.themes.entries()){
    const layer=el('div','atlas-layer'),art=button('atlas-slab');
    const source=$('stack-'+t.id);
    const drawing=document.createElementNS(svgNS,'svg');
    drawing.setAttribute('viewBox',source.getAttribute('viewBox'));
    drawing.setAttribute('aria-hidden','true');
    drawing.setAttribute('preserveAspectRatio','xMidYMid meet');
    drawing.append(...[...source.children].map(n=>n.cloneNode(true)));
    art.append(drawing);
    const note=el('div','atlas-chapter');
    const number=el('span','atlas-number',String(i+1).padStart(2,'0'));
    number.setAttribute('aria-hidden','true');
    const text=el('div'),name=el('h2'),show=button('atlas-chapter-title');
    name.append(show);
    const list=el('div','atlas-choices');
    list.id='atlas-papers-'+t.id;
    const more=button('atlas-more');
    const listOfWorks=byTheme(t.id);
    const ids=[...new Set([...t.anchors,...listOfWorks.map(p=>p.id)])];
    const choices=ids.map(id=>{
      const p=papers.get(id),b=paperButton(p,'atlas-choice');
      b.textContent=id==='titan'?'Titan':p.short;
      b.onclick=()=>{pick(id,area===t.id?area:'');expose(b)};
      list.append(b);
      return b;
    });
    const interact=()=>{
      if(ids.length>t.anchors.length)toggleTheme(t.id);
      else {
        const k=ids.indexOf(selected);
        pick(ids[(k+1)%ids.length],'');
        expose(show);
      }
    };
    for(const ctrl of [show,art,more]){
      ctrl.setAttribute('aria-controls',list.id);
      ctrl.onclick=interact;
    }
    list.append(more);
    text.append(name,list);note.append(number,text);layer.append(art,note);
    stack.append(layer);
    layers.set(t.id,{layer,art,show,more,choices,theme:t});
  }
  function renderLayers(){
    for(const [id,{layer,art,show,more,choices,theme}] of layers){
      const expanded=area===id,extra=choices.length-theme.anchors.length;
      const active=papers.get(selected).themes.includes(id);
      layer.classList.toggle('selected',active);
      layer.classList.toggle('expanded',expanded);
      const name=theme.name[index()];
      show.textContent=name;
      const description=extra?(expanded?tr('Show fewer','收起'):tr('Show all papers','显示全部论文')):tr('Next paper','下一篇');
      label(art,name+' · '+description);
      let hidden=0;
      for(const b of choices){
        const p=papers.get(b.dataset.work);
        const chosen=p.id===selected;
        b.hidden=!expanded&&!chosen&&!theme.anchors.includes(p.id);
        if(b.hidden)hidden++;
        label(b,paperLabel(p));pressed(b,chosen);
      }
      more.hidden=!extra||(!hidden&&!expanded);
      more.textContent=expanded?tr('Less','收起'):'+'+hidden;
      label(more,name+' · '+description);
      if(extra)for(const ctrl of [art,show,more])ctrl.setAttribute('aria-expanded',String(expanded));
    }
  }
  let shareTimer;
  function clearShare(){
    clearTimeout(shareTimer);
    $('atlas-shared').textContent='';
    $('atlas-url').hidden=true;
  }
  function renderDetail(){
    const p=papers.get(selected);
    const title=$('atlas-current'),picture=reading.querySelector('.atlas-picture');
    title.textContent=p.display||p.title;
    $('atlas-subject').textContent=thread.hidden?p.tag[index()]:p.short;
    $('atlas-venue').textContent=p.accepted
      ? venue(p)+' · '+p.accepted+tr(' (accepted)',' 已录用')
      : venue(p);
    $('atlas-description').textContent=p.summary[index()];
    const src=$('atlas-source');
    src.href=p.href;src.title=p.title;
    label(src,tr('Paper','论文原文')+' · '+p.title);
    const figure=$('atlas-diagram');
    figure.hidden=!p.figure;
    if(p.figure){
      figure.href=portable?'#'+p.figure:'../'+p.figure+'/'+(onDisk?'index.html':'')+'?lang='+tr('en','zh');
      figure.onclick=portable?e=>{
        e.preventDefault();
        document.querySelector('#'+p.figure+' .margin-figure').click();
      }:null;
    }
    if(picture.dataset.paper!==p.id){
      picture.dataset.paper=p.id;
      const sample=$('jya-'+p.id)||$('stack-'+p.themes[0]);
      const svg=document.createElementNS(svgNS,'svg');
      svg.setAttribute('viewBox',sample.getAttribute('viewBox'));
      svg.setAttribute('class',sample.id.startsWith('jya-')?'plot':'atlas-layer-art');
      svg.append(...[...sample.children].map(n=>n.cloneNode(true)));
      picture.replaceChildren(svg);
    }
    clearShare();
    $('atlas-share').hidden=onDisk||portable;
    document.title=tr('Research Atlas · Junyuan Shang','研究图谱 · 尚骏远');
  }
  $('atlas-share').onclick=async()=>{
    const href=currentURL().href;
    clearShare();
    try{
      await navigator.clipboard.writeText(href);
      if(href!==currentURL().href)return;
      $('atlas-shared').textContent=tr('Copied','已复制');
      shareTimer=setTimeout(clearShare,1900);
    }catch{
      const box=$('atlas-url');
      box.value=href;box.hidden=false;box.focus();box.select();
    }
  };

  // The library is a flat, deduplicated index. Its titles link to the papers.
  const references=[...$('atlas-list').children];
  const searchTerms=new Map();
  for(const li of references){
    const p=papers.get(li.dataset.reference);
    const b=button('atlas-locate');
    b.onclick=()=>{
      pick(p.id,mode==='map'&&stations.has(p.id)?'':p.themes[0]);
      const target=mode==='map'?(area?$('atlas-route').querySelector('[data-work="'+p.id+'"]'):stations.get(p.id)):
        stack.querySelector('[data-work="'+p.id+'"]:not([hidden])');
      target?.focus({preventScroll:true});
      $('atlas-interactive').scrollIntoView({block:'start'});
    };
    li.append(b);
    const subjects=p.themes.map(id=>themes.get(id));
    searchTerms.set(p.id,[p.id,p.short,p.year,p.venue,p.title,p.href,p.accepted||'',...p.tag,...p.summary,
      ...subjects.flatMap(t=>[...t.label,...t.name])].join(' ').toLowerCase());
  }
  function filter(){
    const words=query.value.trim().toLowerCase().split(/\s+/);
    let count=0;
    for(const li of references){
      li.hidden=!words.every(w=>searchTerms.get(li.dataset.reference).includes(w));
      if(!li.hidden)count++;
    }
    $('atlas-found').textContent=count+' / '+references.length;
    $('atlas-empty').hidden=!!count;
  }
  query.oninput=filter;
  function visitLibrary(focus=true){
    library.open=true;
    if(focus)query.focus({preventScroll:true});
    library.scrollIntoView({block:'start'});
  }
  $('atlas-jump').onclick=e=>{e.preventDefault();visitLibrary()};
  $('atlas-top').onclick=e=>{
    e.preventDefault();
    window.scrollTo({top:0});
    $('atlas-back').focus({preventScroll:true});
  };
  window.addEventListener('keydown',e=>{
    if(!onAtlas()||e.metaKey||e.ctrlKey||e.altKey||e.isComposing||document.querySelector('dialog[open]'))return;
    if(e.key==='/'&&e.target!==query){e.preventDefault();visitLibrary()}
    if(e.key==='Escape'&&e.target===query&&!query.value){
      library.open=false;
      library.querySelector('summary').focus();
      e.preventDefault();
    }
  });
  function localize(){
    query.placeholder=tr('Search by title, topic, venue or year','按标题、主题、会议或年份搜索');
    $('atlas-back').href=portable?'#research':(onDisk?'../index.html':'../')+'#research';
    for(const li of references){
      const p=papers.get(li.dataset.reference),b=li.querySelector('button');
      b.textContent=tr('Locate','定位');
      label(b,tr('Locate ','定位 ')+p.short);
      li.querySelector('.atlas-ref-info span').textContent=p.venue==='Technical report'?tr('Technical report','技术报告'):p.venue;
    }
    filter();
  }
  function refresh(write=false){
    finishTrace();
    const diagram=mode==='architecture';
    map.hidden=diagram;
    screen.querySelector('.atlas-years').hidden=!diagram&&!area;
    stack.hidden=!diagram;
    for(const b of views.children)pressed(b,b.dataset.mode===mode);
    if(diagram)renderLayers();else renderLines();
    updateReplay();
    renderThread();
    renderDetail();
    if(write)updateURL();
  }
  const sync=()=>{
    finishTrace();
    const open=onAtlas(),last=root.hasAttribute('data-atlas-open');
    if(portable){
      root.toggleAttribute('data-atlas-open',open);
      screen.hidden=!open;
      $('trot').disabled=open;
      document.querySelector('.skip').href=open?'#atlas':'#main';
      if(!open){
        document.title=baseTitle;
        if(last){
          const target=$(location.hash.slice(1)||'research');
          requestAnimationFrame(()=>{
            target?.scrollIntoView({block:'start'});
            if(target===$('research'))$('atlas-entry').focus({preventScroll:true});
          });
        }
        return;
      }
      if(!last){
        window.scrollTo({top:0});
        $('atlas-back').focus({preventScroll:true});
      }
    }
    loadSelection();
    localize();
    refresh();
    if(location.hash==='#atlas-library')visitLibrary(false);
    // A direct link to a paper, theme or the library takes precedence.
    const plainEntry=portable?location.hash==='#atlas':!location.hash||location.hash==='#map';
    if(!seen&&plainEntry)playTrace();
  };
  library.open=false;
  screen.querySelector('.atlas-search').hidden=false;
  views.hidden=$('atlas-interactive').hidden=false;
  document.addEventListener('site-language',()=>{
    if(onAtlas()){localize();refresh(true)}
  });
  window.addEventListener('hashchange',sync);
  if(window.ResizeObserver)new ResizeObserver(layout).observe(network);
  else window.addEventListener('resize',layout,{passive:true});
  sync();
})();
