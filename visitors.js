'use strict';

// Loaded on demand. Only an approved monthly summary belongs here. Never
// embed a private dashboard URL, export of sessions or analytics API key.
// Published format: {month: 'YYYY-MM', visits: {countryCode: count}}.
function mountVisitorAtlas(panel){
  if(panel.dataset.ready)return;
  const published=null;
  const example={CN:86,US:64,GB:37,JP:28,BR:19,AU:12};
  const labels={
    CN:['China','中国'],US:['United States','美国'],GB:['United Kingdom','英国'],
    JP:['Japan','日本'],BR:['Brazil','巴西'],AU:['Australia','澳大利亚']
  };
  // Public-domain Natural Earth 1:110m. A run of dots for each scanline of
  // land, plus fixed region label positions. No visitor coordinates.
  const land='M265 15h16M315 15h26M240 20h11M255 20h1M260 20h16M280 20h66M405 20h6M510 20h6M205 25h1M250 25h11M280 25h66M400 25h1M205 30h1M240 30h11M290 30h56M460 30h1M505 30h36M185 35h6M195 35h11M225 35h1M230 35h1M240 35h11M255 35h6M295 35h41M455 35h1M485 35h1M490 35h1M495 35h1M500 35h71M590 35h11M120 40h36M165 40h16M185 40h1M195 40h16M220 40h1M230 40h1M245 40h1M260 40h6M300 40h36M405 40h21M470 40h1M480 40h6M495 40h131M630 40h6M645 40h6M90 45h6M100 45h1M120 45h121M260 45h16M290 45h31M400 45h41M455 45h31M495 45h166M115 50h116M235 50h6M250 50h1M260 50h6M295 50h11M340 50h11M395 50h11M415 50h16M440 50h221M105 55h116M250 55h6M295 55h6M385 55h16M415 55h226M650 55h11M105 60h11M145 60h71M245 60h11M265 60h1M385 60h6M395 60h11M420 60h196M620 60h6M630 60h1M645 60h1M105 65h1M150 65h71M245 65h26M365 65h6M390 65h1M400 65h1M415 65h196M645 65h6M150 70h81M240 70h36M360 70h6M370 70h1M390 70h1M405 70h1M410 70h201M645 70h6M155 75h76M240 75h36M360 75h1M370 75h6M385 75h236M625 75h1M650 75h1M155 80h101M275 80h1M375 80h246M630 80h1M155 85h1M160 85h86M250 85h6M280 85h1M375 85h246M630 85h1M155 90h96M260 90h1M375 90h21M405 90h21M445 90h16M470 90h151M150 95h96M360 95h21M395 95h6M410 95h16M455 95h6M475 95h136M635 95h1M150 100h86M360 100h16M405 100h1M415 100h1M430 100h36M475 100h121M605 100h6M635 100h1M150 105h81M360 105h11M400 105h1M405 105h1M415 105h1M425 105h41M480 105h116M610 105h1M635 105h1M150 110h81M365 110h1M375 110h21M445 110h156M615 110h1M630 110h6M155 115h71M360 115h36M445 115h156M155 120h1M160 120h61M360 120h46M415 120h11M435 120h1M445 120h161M160 125h31M220 125h1M355 125h81M440 125h1M445 125h21M475 125h131M165 130h21M220 130h1M225 130h1M350 130h91M445 130h26M480 130h1M485 130h121M160 135h1M170 135h16M350 135h91M450 135h21M510 135h91M610 135h1M170 140h11M220 140h1M345 140h101M455 140h36M515 140h36M555 140h41M610 140h1M170 145h16M200 145h1M225 145h1M345 145h101M455 145h31M520 145h21M560 145h21M180 150h21M225 150h1M235 150h1M345 150h106M460 150h26M520 150h16M565 150h16M185 155h1M195 155h6M205 155h1M345 155h106M460 155h16M525 155h6M570 155h16M200 160h11M345 160h111M465 160h1M525 160h6M570 160h21M205 165h1M345 165h116M475 165h1M525 165h6M580 165h11M210 170h1M220 170h1M225 170h6M235 170h16M350 170h126M530 170h1M535 170h1M570 170h1M625 170h1M225 175h31M355 175h116M535 175h1M575 175h1M225 180h46M360 180h1M390 180h81M565 180h1M575 180h6M605 180h6M220 185h51M395 185h71M570 185h1M580 185h1M600 185h6M220 190h51M395 190h66M575 190h6M595 190h11M615 190h6M630 190h1M215 195h71M395 195h61M580 195h1M595 195h11M615 195h1M640 195h1M650 195h1M215 200h81M400 200h51M580 200h6M640 200h1M645 200h16M215 205h91M400 205h51M650 205h16M220 210h86M405 210h46M600 210h1M650 210h1M655 210h1M665 210h1M225 215h76M405 215h46M695 215h1M225 220h71M405 220h51M635 220h11M230 225h66M400 225h56M470 225h1M625 225h1M635 225h6M655 225h6M235 230h61M400 230h51M465 230h6M620 230h26M655 230h6M240 235h56M400 235h41M465 235h6M615 235h46M240 240h56M405 240h36M460 240h6M605 240h61M240 245h46M405 245h36M460 245h6M600 245h66M240 250h41M405 250h31M600 250h71M240 255h41M410 255h26M595 255h71M240 260h36M410 260h21M595 260h71M240 265h36M410 265h16M595 265h16M630 265h31M240 270h26M595 270h1M640 270h16M240 275h26M640 275h16M240 280h16M700 280h1M240 285h16M645 285h1M245 290h11M685 290h1M240 295h11M680 295h1M245 300h11M245 305h6M250 310h1M255 310h1';
  const centers={"AD":[378,95],"AE":[481,137],"AF":[500,113],"AL":[412,99],"AM":[458,100],"AO":[411,219],"AR":[254,267],"AT":[400,85],"AU":[635,246],"AZ":[462,100],"BA":[408,92],"BB":[257,161],"BD":[549,136],"BE":[383,78],"BF":[372,162],"BG":[421,95],"BH":[473,132],"BI":[435,199],"BJ":[380,167],"BN":[603,181],"BO":[248,229],"BR":[277,219],"BS":[226,131],"BT":[548,128],"BW":[422,242],"BY":[424,71],"BZ":[201,152],"CA":[205,58],"CD":[422,195],"CF":[417,175],"CG":[407,191],"CH":[388,86],"CI":[364,174],"CL":[240,277],"CM":[400,180],"CN":[577,117],"CO":[229,183],"CR":[208,168],"CU":[223,142],"CY":[438,112],"CZ":[402,80],"DE":[392,77],"DJ":[459,163],"DK":[390,67],"DO":[237,147],"DZ":[380,129],"EC":[219,194],"EE":[419,61],"EG":[432,131],"EH":[351,136],"ER":[450,155],"ES":[369,100],"ET":[453,173],"FI":[420,52],"FJ":[724,232],"FK":[272,306],"FR":[380,86],"GA":[399,192],"GB":[371,70],"GE":[455,97],"GH":[373,173],"GL":[316,31],"GM":[345,160],"GN":[355,167],"GQ":[393,186],"GR":[415,102],"GT":[197,157],"GW":[346,163],"GY":[258,179],"HK":[597,140],"HN":[204,157],"HR":[405,88],"HT":[234,147],"HU":[410,85],"ID":[578,193],"IE":[361,73],"IL":[441,121],"IN":[529,139],"IQ":[457,116],"IR":[479,118],"IS":[344,49],"IT":[395,90],"JM":[223,149],"JO":[444,121],"JP":[635,109],"KE":[450,190],"KG":[512,97],"KH":[581,162],"KP":[609,101],"KR":[615,109],"KW":[466,124],"KZ":[497,81],"LA":[576,146],"LB":[443,114],"LI":[392,85],"LK":[535,174],"LR":[356,176],"LS":[429,258],"LT":[416,69],"LU":[386,80],"LV":[418,65],"LY":[410,130],"MA":[361,119],"MC":[389,93],"MD":[426,85],"ME":[410,95],"MG":[467,234],"MK":[415,97],"ML":[371,148],"MM":[562,142],"MN":[563,88],"MO":[596,140],"MR":[356,146],"MT":[402,110],"MU":[488,237],"MV":[521,184],"MW":[441,222],"MX":[177,136],"MY":[601,185],"MZ":[450,223],"NA":[408,238],"NC":[697,239],"NE":[394,151],"NG":[390,169],"NI":[207,162],"NL":[385,74],"NO":[391,56],"NP":[536,127],"NZ":[695,281],"OM":[487,140],"PA":[216,171],"PE":[231,221],"PG":[661,204],"PH":[617,165],"PK":[506,124],"PL":[409,75],"PR":[245,149],"PS":[442,118],"PT":[360,102],"PY":[258,241],"QA":[474,133],"RO":[420,88],"RS":[413,92],"RU":[451,62],"RW":[435,195],"SA":[462,137],"SB":[691,209],"SD":[433,154],"SE":[406,47],"SG":[582,188],"SI":[402,88],"SK":[409,82],"SL":[352,171],"SN":[346,156],"SO":[465,183],"SR":[264,181],"SS":[435,174],"SV":[200,160],"SY":[447,112],"SZ":[436,252],"TD":[412,156],"TF":[498,301],"TG":[377,171],"TH":[574,156],"TJ":[510,105],"TL":[625,211],"TM":[484,101],"TN":[392,115],"TR":[439,102],"TT":[254,166],"TW":[610,137],"TZ":[444,205],"UA":[432,80],"UG":[441,186],"US":[194,102],"UY":[269,266],"UZ":[493,97],"VE":[247,174],"VN":[580,141],"VU":[704,226],"XK":[413,95],"YE":[465,156],"ZA":[420,259],"ZM":[427,225],"ZW":[434,234]};
  const body=panel.querySelector('.visitor-body');
  body.innerHTML=`
    <div class="visitor-world">
      <svg viewBox="0 0 750 330" aria-hidden="true" focusable="false">
        <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.95" stroke-dasharray=".01 4.99"/>
      </svg>
      <div class="visitor-points" aria-hidden="true"></div>
      <span class="visitor-tag" aria-hidden="true" hidden></span>
    </div>
    <div class="visitor-aside">
      <div class="visitor-empty"></div>
      <div class="visitor-report" hidden>
        <div class="visitor-labels"><strong></strong><span></span></div>
        <ol class="visitor-list"></ol>
      </div>
      <button type="button" class="visitor-mode"></button>
    </div>`;
  panel.dataset.ready='true';
  const find=selector=>body.querySelector(selector);
  find('svg path').setAttribute('d',land);
  const dots=find('.visitor-points'),list=find('ol'),mode=find('.visitor-mode');
  const empty=find('.visitor-empty'),report=find('.visitor-report'),tag=find('.visitor-tag');
  const tr=(en,zh)=>document.documentElement.lang==='en'?en:zh;
  let selected='',preview=panel.hasAttribute('data-preview');
  function placeName(code,names){
    return labels[code]?tr(...labels[code]):names?.of(code)||code;
  }
  function render(){
    const locale=tr('en','zh-CN');
    const names=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames(locale,{type:'region'}):null;
    const totals=preview?example:published?.visits;
    const rows=Object.entries(totals||{}).filter(([code,n])=>
      /^[A-Z]{2}$/.test(code)&&centers[code]&&Number.isSafeInteger(n)&&n>=10
    ).sort((a,b)=>b[1]-a[1]);
    empty.hidden=rows.length>0;
    report.hidden=!rows.length;
    mode.hidden=!!published&&!preview;
    mode.textContent=preview?tr('Exit preview','退出预览'):tr('View sample map','查看示例地图');
    dots.replaceChildren();
    list.replaceChildren();
    tag.hidden=true;
    if(!rows.length){
      const title=document.createElement('p'),note=document.createElement('span');
      title.textContent=tr('Around the world','来自世界各地');
      note.textContent=tr('Visitor statistics are private.','访问统计仅站主可见。');
      empty.replaceChildren(title,note);
      return;
    }
    find('.visitor-labels strong').textContent=preview?tr('Sample data','示例数据'):published.month;
    find('.visitor-labels span').textContent=tr('Visits','访问次数');
    const marks=new Map();
    function highlight(code){
      const current=marks.get(code);
      for(const [id,{row,dot}] of marks){
        row.classList.toggle('active',id===code);
        row.setAttribute('aria-pressed',String(id===selected));
        dot.classList.toggle('active',id===code);
      }
      tag.hidden=!current;
      if(!current)return;
      const {dot,name,number,x,y}=current;
      tag.textContent=name+' · '+number;
      tag.style.left=dot.style.left;
      tag.style.top=dot.style.top;
      tag.classList.toggle('west',x<160);
      tag.classList.toggle('east',x>590);
      tag.classList.toggle('below',y<68);
    }
    for(const [code,n] of rows){
      const [x,y]=centers[code],name=placeName(code,names),number=n.toLocaleString(locale);
      const dot=document.createElement('span');
      dot.className='visitor-pin';
      dot.style.left=x/750*100+'%';
      dot.style.top=y/330*100+'%';
      dot.style.setProperty('--diameter',(5+4*Math.sqrt(n/rows[0][1])).toFixed(1)+'px');
      const li=document.createElement('li'),row=document.createElement('button');
      row.type='button';
      const title=document.createElement('span'),count=document.createElement('span');
      title.textContent=name;
      count.textContent=number;
      row.append(title,count);
      row.setAttribute('aria-label',name+tr(', '+number+' visits','，访问 '+number+' 次'));
      marks.set(code,{dot,row,name,number,x,y});
      for(const el of [row,dot]){
        el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')highlight(code)});
        el.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')highlight(selected)});
        el.onclick=()=>{selected=selected===code?'':code;highlight(selected)};
      }
      row.onfocus=()=>highlight(code);
      row.onblur=()=>highlight(selected);
      li.append(row);list.append(li);dots.append(dot);
    }
    highlight(selected);
  }
  function setPreview(value){
    selected='';
    preview=value;
    panel.toggleAttribute('data-preview',preview);
    render();
  }
  mode.onclick=()=>{
    setPreview(!preview);
    if(location.hash==='#visitor-preview'&&!preview){
      try{history.replaceState(history.state,'','#visitor-atlas')}catch{}
    }
    if(mode.hidden)document.getElementById('visitor-atlas').focus({preventScroll:true});
    panel.scrollIntoView({block:'nearest'});
  };
  panel.addEventListener('visitor-view',()=>setPreview(panel.hasAttribute('data-preview')));
  document.addEventListener('site-language',render);
  render();
}
