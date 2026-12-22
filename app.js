"use strict";
const data=window.COURSE, chapters=data.chapters, sections=chapters.flatMap(c=>c.sections.map(s=>({...s,chapter:c})));
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const main=$("#main");
const labModules=[
  {title:"图形联想",theme:"geometry",description:"从抽象图形出发，开展视觉联想与形象转化。"},
  {title:"词卡剧情接龙",theme:"words",description:"通过词语组合，探索短片剧情与集体创意。"},
  {title:"气温实验室",theme:"temperature",description:"从温度感受出发，探索感官经验的视觉表达。"},
  {title:"听觉实验室",theme:"sound",description:"从声音出发，探索节奏、形态与影像的关联。"}
];
const caseDefinitions=[
  {name:"苹果《1984》",art:"1984",tag:"广告史",section:"c1s1",find:"经典案例：万宝路牛仔、苹果",desc:"电视广告时代与经典影视广告",color:"#344f74"},
  {name:"M&M’s：只溶在口，不溶在手",art:"M&M’s",tag:"策略理论",section:"c2s2",find:"案例：M&M",desc:"USP · 独特销售主张",color:"#a93629"},
  {name:"大众银行《梦骑士》",art:"梦骑士",tag:"策略理论",section:"c2s2",find:"案例：大众银行《梦骑士》",desc:"ESP · 情感销售主张",color:"#28534d"},
  {name:"海飞丝：去屑",art:"去屑",tag:"策略理论",section:"c2s2",find:"案例：海飞丝",desc:"定位理论 · 品牌认知",color:"#344f74"},
  {name:"徐志胜 × 爱慕先生",art:"关联 / 原创 / 冲击",tag:"策略理论",section:"c2s2",find:"案例：徐志胜×爱慕先生",desc:"ROI · 关联性、原创性和冲击力",color:"#ad781d"},
  {name:"四大奶茶品牌",art:"品牌性格",tag:"策略理论",section:"c2s2",find:"综合案例：四",desc:"品牌性格与消费者认同",color:"#624873"},
  {name:"芭比娃娃的品牌转型",art:"芭比",tag:"策略理论",section:"c2s2",find:"综合案例：芭比娃娃",desc:"品牌形象与身份认同",color:"#a93629"},
  {name:"《恋与深空》",art:"恋与深空",tag:"策略理论",section:"c2s2",find:"恋与深空：IMC",desc:"IMC · 整合营销传播",color:"#624873"},
  {name:"宝洁多品牌战略",art:"多品牌",tag:"策略理论",section:"c2s2",find:"宝洁公司的多品牌战略",desc:"市场细分与定位的综合案例",color:"#344f74"},
  {name:"农夫山泉广告发展史",art:"天然水",tag:"策略理论",section:"c2s2",find:"农夫山泉广告发展史",desc:"七大理论的综合串讲",color:"#28534d"},
  {name:"田中达也 · 微型摄影",art:"微型日历",tag:"视觉创意",section:"c3s1",find:"日本微型摄影师田中达也",desc:"持续创作、观察与日常物品",color:"#ad781d"},
  {name:"蜷川实花与日常观察",art:"色彩 / 感受",tag:"视觉创意",section:"c3s1",find:"蜷川实花：灵感",desc:"自然与生活的视觉发现",color:"#a93629"},
  {name:"原研哉与日常设计",art:"日常设计",tag:"视觉创意",section:"c3s1",find:"原研哉：创意",desc:"从熟悉事物发现陌生视角",color:"#28534d"},
  {name:"AI贺岁广告：威王",art:"马年创意",tag:"AI与创意",section:"c3s8",find:"威王捕捉",desc:"广告创意与AI执行的协作",color:"#ad781d"}
];
const cases=caseDefinitions.map(k=>{const s=sections.find(x=>x.id===k.section);const b=s?.blocks.find(x=>x.text?.includes(k.find));return{...k,href:"#read/"+k.section+(b?"/"+b.id:"")};});
let currentFilter="全部",present=false;
try{present=localStorage.getItem("ad-textbook-present")==="1"}catch(e){}
function title(text){document.title=text+" · 影视广告设计";}
function chapterArt(c){return '<div class="chapter-graphic graphic-'+c.number+'" style="--c:'+c.color+'" aria-hidden="true"><b>'+["一","二","三","四","五"][c.number-1]+"</b></div>"}
function chapCard(c){return '<a class="chapter-card" href="#book/'+c.id+'">'+chapterArt(c)+'<div class="chapter-label"><small>第'+["一","二","三","四","五"][c.number-1]+'章</small><h3>'+esc(c.short)+'</h3><p>'+esc(c.subtitle)+'</p></div><div class="chapter-meta">'+c.sections.length+' 节</div></a>'}
function mini(m,full){return '<article class="lab-mini"><div class="lab-shape shape-'+m.theme+'" aria-hidden="true"></div>'+(full?'<div class="lab-module-body"><h3>'+m.title+'</h3><p>'+m.description+'</p><span class="status">活动待设计</span></div>':'<h3>'+m.title+'</h3>')+'</article>'}
function caseTile(c){return '<a class="case-tile" href="'+c.href+'"><div class="case-art" style="--c:'+c.color+'"><strong>'+esc(c.art)+'</strong></div><h3>'+esc(c.name)+'</h3><p>'+esc(c.desc)+'</p></a>'}
function status(s){return '<span class="status '+(s.status==="正文已导入"?"done":"")+'">'+esc(s.status)+'</span>'}
function home(){
  title("首页");
  main.innerHTML='<section class="hero"><div class="hero-copy"><div><div class="hero-en">Advertising in motion</div><h1>影视广告<br>设计</h1><p>从商业策略到视觉表达，从影像创意到文化思考。</p></div><div class="hero-actions"><a class="filled-link" href="#book">开始阅读教材</a><a class="outline-link" href="#lab">通感实验室</a></div></div><div class="hero-art" role="img" aria-label="柔和的珊瑚红、暖白与深蓝弥散渐变"><div class="hero-diffusion"></div><div class="hero-ring"></div></div></section><div class="strap"><span>蔡逍遥 · 艺术学院课程教材</span><span>五章 · 26 节 · 持续编写</span></div><div class="container"><section class="home-section"><div class="section-heading"><div><h2>教材目录</h2><p>从概念、策略到创意、制作与文化审视。</p></div><a class="outline-link" href="#book">查看完整目录</a></div><div class="chapter-grid">'+chapters.map(chapCard).join("")+'</div></section></div><section class="lab-feature"><div><h2>通感实验室</h2><p>用观察、联想与感官体验激发学生的创意，将不同的感受转化为影像表达。</p><a class="outline-link" href="#lab">进入实验室</a></div><div class="lab-preview">'+labModules.map(x=>mini(x,false)).join("")+'</div></section><div class="container"><section class="home-section"><div class="section-heading"><div><h2>案例馆</h2><p>在真实广告与艺术创作案例中理解策略和视觉语言。</p></div><a class="outline-link" href="#cases">浏览案例</a></div><div class="case-preview">'+[cases[2],cases[9],cases[10]].map(caseTile).join("")+'</div></section></div>';
}
function book(chapterID){
 title("教材目录");
 const c=chapters.find(x=>x.id===chapterID);
 const list=c?[c]:chapters;
 main.innerHTML='<div class="container"><section class="page-intro"><h1>'+(c?esc(c.title):"教材目录")+'</h1><p>'+(c?esc(c.subtitle):"教材正文与原有提纲已按五章组织。尚未编写完成的节保留待补充标记。")+'</p>'+(c?'<div style="margin-top:20px"><a class="outline-link" href="#book">查看全部章节</a></div>':'')+'</section><div class="book-list">'+list.map(ch=>'<section class="book-row"><a href="#read/'+ch.sections[0].id+'">'+chapterArt(ch)+'<h2>'+esc(ch.title)+'</h2><p>'+esc(ch.subtitle)+'</p></a><ul class="section-list">'+ch.sections.map(s=>'<li><a href="#read/'+s.id+'"><span>'+esc(s.title)+'</span>'+status(s)+'</a></li>').join("")+'</ul></section>').join("")+'</div></div>';
}
function lab(){
 title("通感实验室");
 main.innerHTML='<div class="container lab-page"><section class="page-intro"><h1>通感实验室</h1><div class="lab-intro"><p>从图形、语言、温度与声音出发，开展感官体验、联想与影像创意训练。这是《影视广告设计》的独立课堂实践模块。</p><div><a class="outline-link" href="#read/c3s3">阅读：感官通感训练</a></div></div></section><div class="lab-preview">'+labModules.map(x=>mini(x,true)).join("")+'</div><div class="pending-note">四项课堂活动已保留入口与主题框架；游戏规则、互动方式、课堂流程及提交要求将在后续编写。</div></div>';
}
function catalog(){
 title("案例馆");
 main.innerHTML='<div class="container"><section class="page-intro"><h1>案例馆</h1><p>从教材中索引已出现的案例，点击案例可跳转至对应的原文分析。当前以文字索引为主，影像资料与来源将在后续核查、补充。</p></section><div class="filters" aria-label="分类筛选">'+["全部","广告史","策略理论","视觉创意","AI与创意"].map(k=>'<button class="filter '+(currentFilter===k?'active':'')+'" data-filter="'+esc(k)+'" aria-pressed="'+(currentFilter===k)+'">'+esc(k)+'</button>').join("")+'</div><div class="catalog-grid">'+cases.filter(c=>currentFilter==="全部"||c.tag===currentFilter).map(caseTile).join("")+'</div></div>';
}
function renderBlocks(blocks){
 let html="",isList=false;
 function close(){if(isList){html+="</ul>";isList=false}}
 for(const b of blocks){
  if(b.type!=="li")close();
  if(b.type==="heading"){html+='<h'+b.level+' id="'+b.id+'">'+esc(b.text)+'</h'+b.level+'>'}
  else if(b.type==="table"){
    const multi=b.rows[0]?.length>1;
    html+='<div id="'+b.id+'" class="table-wrap" tabindex="0" role="region" aria-label="教材表格"><table class="'+(multi?'':'one')+'">';
    if(multi){html+='<thead><tr>'+b.rows[0].map(c=>'<th scope="col">'+esc(c)+'</th>').join("")+'</tr></thead>'}
    html+='<tbody>'+b.rows.slice(multi?1:0).map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  }else if(b.type==="li"){
    if(!isList){html+="<ul>";isList=true}html+='<li id="'+b.id+'">'+esc(b.text)+'</li>';
  }else{
    html+='<p id="'+b.id+'"'+(b.type==="prompt"?' class="prompt"':'')+'>'+esc(b.text)+'</p>';
  }
 }
 close();return html;
}
function reader(id,anchor){
 const s=sections.find(x=>x.id===id);if(!s){book();return}
 const c=s.chapter, pos=sections.indexOf(s);title(s.short);
 const sidebar=chapters.map(x=>'<details class="sidebar-chap" '+(x.id===c.id?'open':'')+'><summary>'+esc(x.title)+'</summary>'+x.sections.map(y=>'<a href="#read/'+y.id+'" '+(y.id===s.id?'class="current" aria-current="page"':'')+'>'+esc(y.title)+'</a>').join("")+'</details>').join("");
 const outlines=s.blocks.filter(b=>b.type==="heading"&&b.level===3);
 const outline=outlines.length>=3?'<details class="chapter-outline"><summary>本节内容索引</summary>'+outlines.map(b=>'<a href="#read/'+id+'/'+b.id+'">'+esc(b.text)+'</a>').join("")+'</details>':'';
 const note=s.status==="待补充"?'<aside class="pending-note"><strong>编写中</strong>　此节保留原有提纲或已有片段，正文、案例与课堂练习尚待补充。</aside>':'';
 const labNote=s.id==="c3s3"?'<a class="filled-link" href="#lab">通感实验室</a>':'';
 const caveat=s.id==="c2s2"||s.id==="c2s3"||s.id==="c2s4"?'<aside class="draft-note">涉及饮用水与健康的内容为广告宣传及营销案例，不代表经核实的健康结论。</aside>':'';
 main.innerHTML='<div class="reader '+(present?'present':'')+'" style="--accent:'+c.color+'"><aside class="reader-side" id="reader-side"><a href="#book" class="side-back">完整教材目录</a><button class="filter" id="toggle-contents" aria-expanded="false">章节导航</button>'+sidebar+'</aside><article class="reader-body"><div class="reader-tools"><a href="#book/'+c.id+'">'+esc(c.title)+'</a><button id="present-toggle" aria-pressed="'+present+'">'+(present?'退出授课模式':'授课模式')+'</button></div><header class="reader-header"><p class="eyebrow">第'+c.number+'章 · 第'+s.number+'节</p><h1>'+esc(s.short)+'</h1>'+status(s)+'</header><div class="reader-content">'+note+'<p class="draft-note">教材原稿导入版 · 史实、引文、案例数据及来源尚待核查。</p>'+caveat+outline+renderBlocks(s.blocks)+(s.blocks.length===0?'<p>内容尚未填写。</p>':'')+labNote+'</div><nav class="reader-bottom" aria-label="相邻章节">'+(pos>0?'<a href="#read/'+sections[pos-1].id+'"><small>上一节</small>'+esc(sections[pos-1].short)+'</a>':'<a href="#book"><small>返回</small>教材目录</a>')+(pos<sections.length-1?'<a href="#read/'+sections[pos+1].id+'"><small>下一节</small>'+esc(sections[pos+1].short)+'</a>':'<a href="#book"><small>返回</small>教材目录</a>')+'</nav></article></div>';
 $("#present-toggle").addEventListener("click",()=>{present=!present;try{localStorage.setItem("ad-textbook-present",present?"1":"0")}catch(e){};const el=$(".reader");el.classList.toggle("present",present);$("#present-toggle").textContent=present?"退出授课模式":"授课模式";$("#present-toggle").setAttribute("aria-pressed",String(present))});
 $("#toggle-contents").addEventListener("click",()=>{const el=$("#reader-side"); const flag=el.classList.toggle("expanded");$("#toggle-contents").setAttribute("aria-expanded",String(flag));});
 if(anchor)requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView({block:"start",behavior:"auto"}));
}
function route(){
 const [page,id,anchor]=location.hash.slice(1).split("/");
 const active=page==="read"?"book":page;
 document.querySelectorAll("[data-nav]").forEach(a=>{const on=a.dataset.nav===active;a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 $("#nav").classList.remove("open");$("#menu-toggle").setAttribute("aria-expanded","false");
 if(!anchor)window.scrollTo(0,0);
 if(page==="book")book(id);else if(page==="lab")lab();else if(page==="cases")catalog();else if(page==="read")reader(id,anchor);else home();
}
$("#menu-toggle").addEventListener("click",()=>{const open=$("#nav").classList.toggle("open");$("#menu-toggle").setAttribute("aria-expanded",String(open));});
main.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b){currentFilter=b.dataset.filter;catalog();}});
const searchDialog=$("#search-dialog"),input=$("#search-input"),results=$("#search-results");
$("#search-toggle").addEventListener("click",()=>{searchDialog.showModal();input.focus();});
input.addEventListener("input",()=>{
 const q=input.value.trim().toLocaleLowerCase();
 if(!q){results.innerHTML="<p>输入关键词开始查找。</p>";return}
 const hits=[];
 for(const s of sections){
  if((s.title+s.chapter.title).toLocaleLowerCase().includes(q))hits.push({name:s.short,desc:s.chapter.title,href:"#read/"+s.id});
  for(const b of s.blocks){
   const t=b.text??b.rows?.map(r=>r.join(" ")).join(" ")??"";
   if(t.toLocaleLowerCase().includes(q)){const i=t.toLocaleLowerCase().indexOf(q);hits.push({name:s.short,desc:t.slice(Math.max(0,i-30),i+90),href:"#read/"+s.id+"/"+b.id});break}
  }
 }
 for(const m of labModules)if((m.title+m.description).toLocaleLowerCase().includes(q))hits.unshift({name:m.title,desc:"通感实验室",href:"#lab"});
 for(const c of cases)if((c.name+c.desc).toLocaleLowerCase().includes(q))hits.unshift({name:c.name,desc:c.desc,href:c.href});
 results.innerHTML=hits.length?hits.slice(0,24).map(h=>'<a href="'+h.href+'"><h3>'+esc(h.name)+'</h3><p>'+esc(h.desc)+'</p></a>').join(""):'<p>未找到对应内容。</p>';
});
results.addEventListener("click",e=>{if(e.target.closest("a"))searchDialog.close();});
window.addEventListener("hashchange",route);
route();
