(function(){
"use strict";
var LI="https://www.linkedin.com/in/amy-smithfl2026/",GH="https://github.com/amy-ai-transformation";
var PROJECTS=[
{id:"zip-lens",title:"Zip Lens",cat:"Data",href:"project-zip-lens.html",art:"zip",blurb:"Explore community data with confidence. Understand your community. See what's changing.",cta:"View Project"},
{id:"same-job",title:"Same Job, Different Odds",cat:"Education",href:"project-same-job-different-odds.html",art:"same",blurb:"An interactive learning game about choice, circumstance, and upward mobility.",cta:"View Project"},
{id:"creator",title:"Creator Business Console",cat:"Business tools",href:"project-creator-business-console.html",art:"creator",blurb:"Plan. Pitch. Grow. A business toolkit prototype for content creators.",cta:"View Project"},
{id:"enterprise",title:"Enterprise AI Solution",cat:"Enterprise AI",href:"project-enterprise-ai-solution.html",art:"brain",blurb:"A Microsoft Copilot Studio benefits-extraction agent with enterprise adoption.",cta:"View Case Study"}];
var NAV=[["index.html","Home","home"],["projects.html","Projects","projects"],["tech-stack.html","Tech Stack","stack"],["field-notes.html","Field Notes","notes"],["about.html","About","about"]];
var LOGO='<svg viewBox="0 0 56 48" aria-hidden="true"><path d="M28 3 5 45h8l15-28 15 28h8z" fill="none" stroke="#d9a95a" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 33c8-9 17-14 31-17" fill="none" stroke="#d9a95a" stroke-width="3" stroke-linecap="round"/></svg>';
var LIICON='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0c2038"/><path d="M6 10h2.6v8H6zM7.3 6a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10.6 10H13v1.1c.4-.7 1.3-1.3 2.6-1.3 2.6 0 3.1 1.7 3.1 3.9V18h-2.6v-3.8c0-.9 0-2-1.3-2s-1.4 1-1.4 2V18h-2.6z" fill="#d9a95a"/></svg>';
var page=document.body.getAttribute("data-page")||"";
function el(h){var d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild}
/* header + footer */
var hd=document.getElementById("site-header");
if(hd){
 var links=NAV.map(function(n){
  if(n[2]==="projects"){return '<div class="dd"><button type="button" aria-expanded="false" aria-haspopup="true"'+(page==="projects"?' aria-current="page"':'')+'>Projects <span aria-hidden="true">▾</span></button><div class="menu"><a href="projects.html">All projects</a>'+PROJECTS.map(function(p){return '<a href="'+p.href+'">'+p.title+'</a>'}).join("")+'</div></div>'}
  return '<a href="'+n[0]+'"'+(page===n[2]?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join("");
 hd.className="site";
 hd.innerHTML='<div class="wrap"><a class="brand" href="index.html" aria-label="Amy Smith Portfolio, home">'+LOGO+'<span class="rule"></span><span><b>Amy Smith Portfolio</b><small>Applied AI &amp; Implementation</small></span></a><button class="burger" type="button" aria-expanded="false" aria-controls="mainnav">Menu</button><nav class="nav" id="mainnav" aria-label="Main">'+links+'</nav><a class="btn" href="'+LI+'" target="_blank" rel="noopener">Let\'s Connect '+LIICON+'</a></div>';
 var burger=hd.querySelector(".burger"),nav=hd.querySelector(".nav"),dd=hd.querySelector(".dd"),ddb=dd.querySelector("button");
 burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
 ddb.addEventListener("click",function(e){e.stopPropagation();var o=dd.classList.toggle("open");ddb.setAttribute("aria-expanded",o)});
 document.addEventListener("click",function(){dd.classList.remove("open");ddb.setAttribute("aria-expanded","false")});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){dd.classList.remove("open");ddb.setAttribute("aria-expanded","false")}});
}
var ft=document.getElementById("site-footer");
if(ft){
 ft.innerHTML='<div class="wrap"><div>© 2026 Amy Smith · <a href="'+GH+'" target="_blank" rel="noopener">GitHub</a> · <a href="'+LI+'" target="_blank" rel="noopener">LinkedIn</a><br><small>Each project\'s own documentation is the source of truth for its status, methods, data sources and licensing.</small></div><div class="a11y" role="group" aria-label="Display options"><button type="button" data-opt="big-text" aria-pressed="false">Larger text</button><button type="button" data-opt="hi-contrast" aria-pressed="false">High contrast</button><button type="button" data-opt="calm" aria-pressed="false">Reduce motion</button></div></div>';
 var root=document.documentElement,saved={};
 try{saved=JSON.parse(localStorage.getItem("amy-display")||"{}")}catch(e){}
 ft.querySelectorAll("[data-opt]").forEach(function(b){var k=b.getAttribute("data-opt");
  function set(on){root.classList.toggle(k,on);b.setAttribute("aria-pressed",on)}
  set(!!saved[k]);
  b.addEventListener("click",function(){var on=!root.classList.contains(k);set(on);saved[k]=on;try{localStorage.setItem("amy-display",JSON.stringify(saved))}catch(e){}})});
}
/* art */
var ART={
zip:'<img src="images/zip.jpg" alt="Map of the United States with a Find your community search box" loading="lazy">',
same:'<img src="images/same.jpg" alt="Same Job, Different Odds: figures and a rising arrow" loading="lazy">',
creator:'<img src="images/creator.jpg" alt="Creator Business Console on a laptop beside makeup brushes" loading="lazy">',
brain:'<img src="images/brain.jpg" alt="Glowing network brain in a head profile" loading="lazy">',
sprout:'<img src="images/sprout.jpg" alt="A seedling growing from soil" loading="lazy">',
hero:'<img src="images/hero.jpg" alt="A laptop, a plant and a mug on a wooden desk in a bright room">'};
document.querySelectorAll("[data-art]").forEach(function(n){n.innerHTML=ART[n.getAttribute("data-art")]||""});
/* project cards */
function card(p){return '<article class="card" data-cat="'+p.cat+'"><div class="art" aria-hidden="true">'+ART[p.art]+'</div><div class="body"><span class="tag">'+p.cat+'</span><h3>'+p.title+'</h3><p>'+p.blurb+'</p><a class="more" href="'+p.href+'">'+p.cta+' →</a></div></article>'}
var feat=document.getElementById("featured");if(feat)feat.innerHTML=PROJECTS.map(card).join("");
var list=document.getElementById("project-list");
if(list){list.innerHTML=PROJECTS.map(card).join("");
 var chipbox=document.getElementById("project-chips"),cats=["All"].concat(PROJECTS.map(function(p){return p.cat}));
 chipbox.innerHTML=cats.map(function(c,i){return '<button type="button" class="chip" aria-pressed="'+(i===0)+'" data-c="'+c+'">'+c+'</button>'}).join("");
 chipbox.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;chipbox.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
  var c=b.getAttribute("data-c");list.querySelectorAll(".card").forEach(function(k){k.hidden=!(c==="All"||k.getAttribute("data-cat")===c)})})}
/* project pager */
var pg=document.getElementById("pager");
if(pg){var i=PROJECTS.findIndex(function(p){return p.id===pg.getAttribute("data-id")}),pv=PROJECTS[(i+3)%4],nx=PROJECTS[(i+1)%4];
 pg.innerHTML='<a class="nextlink" href="'+pv.href+'">← '+pv.title+'</a><a class="nextlink" href="'+nx.href+'">'+nx.title+' →</a>'}
/* tabs */
document.querySelectorAll(".tabs").forEach(function(t){var tabs=t.querySelectorAll("[role=tab]"),ps=t.querySelectorAll("[role=tabpanel]");
 function sel(k){tabs.forEach(function(x,j){var on=x===k;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;ps[j].hidden=!on})}
 tabs.forEach(function(x,j){x.addEventListener("click",function(){sel(x)});x.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){var n=tabs[(j+d+tabs.length)%tabs.length];n.focus();sel(n)}})});sel(tabs[0])});
/* same job demo */
var dm=document.getElementById("odds-demo");
if(dm){var base=50,out=document.getElementById("odds-out"),bar=dm.querySelector(".meter i"),score=document.getElementById("odds-val");
 function upd(){var s=base;dm.querySelectorAll(".opt[aria-pressed=true]").forEach(function(b){s+=+b.getAttribute("data-w")});s=Math.max(5,Math.min(95,s));bar.style.width=s+"%";score.textContent=s;
  var n=dm.querySelectorAll(".opt[aria-pressed=true]").length;out.textContent=n?"Two people can hold the same job and still face different circumstances. In the game, those circumstances shape the choices available to each player.":"Pick a few circumstances to see how the picture shifts."}
 dm.querySelectorAll(".opt").forEach(function(b){b.addEventListener("click",function(){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");upd()})});upd()}
/* field notes filter */
var nl=document.getElementById("note-list");
if(nl){var chips=document.getElementById("note-chips"),q=document.getElementById("note-q"),cur="All",empty=document.getElementById("note-empty");
 function run(){var t=q.value.toLowerCase(),n=0;nl.querySelectorAll(".entry").forEach(function(e){var ok=(cur==="All"||e.getAttribute("data-topic")===cur)&&(!t||e.textContent.toLowerCase().indexOf(t)>-1);e.hidden=!ok;if(ok)n++});empty.hidden=n>0}
 chips.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;chips.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===b)});cur=b.getAttribute("data-t");run()});
 q.addEventListener("input",run)}
})();
