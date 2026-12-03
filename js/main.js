// Replace these with the real details
var CFG={phoneText:"+91 98XXX XXXXX",tel:"+919800000000",wa:"919800000000",
 // Real photos go here (image URLs or data URIs). Empty = built-in placeholder scenes.
 hero:[],guard:"",photos:{gate:"",city:"",dawn:"",control:"",night:""}};

function svg(body,a,b){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/>'+body+'</svg>')+'")'}
function city(a,b){var s="";for(var i=0;i<16;i++){var h=160+((i*97)%340);s+='<rect x="'+i*105+'" y="'+(900-h)+'" width="96" height="'+h+'" fill="#0B1F3A" opacity=".85"/>';for(var j=0;j<h/60|0;j++)s+='<rect x="'+(i*105+16)+'" y="'+(900-h+20+j*52)+'" width="14" height="20" fill="#C9A24B" opacity=".7"/>'}return svg(s,a,b)}
var SCENES={
 city:city("#2a4f87","#e9b878"),
 dawn:city("#7aa5d6","#f4d9a8"),
 gate:(function(){var s='<rect y="300" width="1600" height="16" fill="#0B1F3A"/><rect y="560" width="1600" height="16" fill="#0B1F3A"/>';for(var i=0;i<30;i++)s+='<rect x="'+i*55+'" y="300" width="10" height="600" fill="#0B1F3A" opacity=".8"/>';return svg(s,"#8fa7c4","#2b3f5e")})(),
 night:svg('<polygon points="300,0 180,900 620,900" fill="#C9A24B" opacity=".3"/><polygon points="900,0 780,900 1220,900" fill="#C9A24B" opacity=".25"/><polygon points="1300,0 1200,900 1560,900" fill="#C9A24B" opacity=".2"/>',"#0a1a33","#1d3a6b"),
 control:(function(){var s="";for(var r=0;r<3;r++)for(var c=0;c<4;c++)s+='<rect x="'+(90+c*370)+'" y="'+(130+r*230)+'" width="330" height="190" rx="6" fill="#3b7bd8" opacity="'+(.35+((r+c)%3)*.15)+'"/>';return svg(s,"#0a1a33","#12305a")})()
};
function pic(n){return CFG.photos[n]?'url("'+CFG.photos[n]+'")':SCENES[n]}

document.querySelectorAll("[data-phone]").forEach(function(e){e.textContent=CFG.phoneText});
document.querySelectorAll("[data-tel]").forEach(function(a){a.href="tel:"+CFG.tel});
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+CFG.wa;a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-bg]").forEach(function(el){el.style.setProperty("--img",pic(el.dataset.bg))});
document.getElementById("careers").style.setProperty("--img",'url("'+document.getElementById("teamImg").src+'")');

// hero sliding backgrounds (home only)
var imgs=CFG.hero.length?CFG.hero.map(function(u){return 'url("'+u+'")'}):[SCENES.city,SCENES.gate,SCENES.night,SCENES.dawn];
var box=document.getElementById("slides");
imgs.forEach(function(u){var d=document.createElement("div");d.className="slide";d.style.backgroundImage=u;box.appendChild(d)});
var sl=box.children,k=0;sl[0].classList.add("on");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(function(){sl[k].classList.remove("on");k=(k+1)%sl.length;sl[k].classList.add("on")},6000);

var nav=document.getElementById("nav"),links=document.getElementById("links"),burger=document.getElementById("burger");
burger.addEventListener("click",function(){var o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
links.addEventListener("click",function(e){if(e.target.tagName==="A")links.classList.remove("open")});
addEventListener("scroll",function(){nav.classList.toggle("solid",scrollY>30)},{passive:true});

function showTab(k){["quote","join"].forEach(function(n){document.getElementById("p-"+n).hidden=(n!==k);document.getElementById("t-"+n).setAttribute("aria-selected",n===k)})}
document.getElementById("t-quote").onclick=function(){showTab("quote")};
document.getElementById("t-join").onclick=function(){showTab("join")};
document.querySelectorAll("[data-tab]").forEach(function(a){a.addEventListener("click",function(){showTab(a.dataset.tab)})});

var FLOWS={
quote:{title:"New security booking request",steps:[
 {q:"What do you need security for?",f:[{k:"Service",o:["Manned guarding","Office security","Residential society","Event security","Night patrol","Bouncers and escorts"]}]},
 {q:"Tell us about the site",f:[{k:"Shift",l:"Shift",o:["Day","Night","24 hours"]},{k:"Guards",l:"Number of guards",t:"number",min:1},{k:"Location",l:"Site location (city and area)"}]},
 {q:"How can we reach you?",f:[{k:"Name",l:"Your name"},{k:"Company",l:"Company"},{k:"Phone",l:"Phone number",t:"tel"},{k:"Notes",l:"Anything else (optional)",req:false}]}
]},
join:{title:"New job application",steps:[
 {q:"Which role are you applying for?",f:[{k:"Position",o:["Security guard","Supervisor","Bouncer"]}]},
 {q:"How much experience do you have?",f:[{k:"Experience",o:["Fresher","1 to 3 years","3 to 5 years","5+ years","Ex-serviceman"]}]},
 {q:"Tell us about you",f:[{k:"Name",l:"Full name"},{k:"Age",l:"Age",t:"number",min:18,max:60},{k:"City",l:"City"},{k:"Phone",l:"Phone number",t:"tel"}]}
]}};

function mount(kind){
 var F=FLOWS[kind],slot=document.querySelector('.slot[data-kind="'+kind+'"]'),n=F.steps.length,cur=0;
 var h='<div class="prog" aria-hidden="true">'+F.steps.map(function(){return "<i></i>"}).join("")+'</div><p class="stepno" aria-live="polite"></p>';
 F.steps.forEach(function(st,i){
  h+='<fieldset class="step" hidden><legend>'+st.q+'</legend>';
  st.f.forEach(function(x,j){
   var id=kind+i+j;
   if(x.o){
    if(x.l)h+='<span class="sub">'+x.l+'</span>';
    h+='<div class="chips" role="radiogroup">'+x.o.map(function(o){return '<label class="chip"><input type="radio" name="'+x.k+'" value="'+o+'" required><span>'+o+'</span></label>'}).join("")+'</div>';
   }else{
    h+='<div class="fld"><label for="'+id+'">'+x.l+'</label><input id="'+id+'" name="'+x.k+'" type="'+(x.t||"text")+'"'+(x.req===false?"":" required")+(x.min?' min="'+x.min+'"':"")+(x.max?' max="'+x.max+'"':"")+(x.t==="tel"?' inputmode="tel" pattern="[0-9+ ]{10,15}" autocomplete="tel"':"")+'></div>';
   }
  });
  h+='</fieldset>';
 });
 h+='<p class="err" role="alert"></p><div class="nav2"><button type="button" class="back">Back</button><button type="button" class="btn next">Continue</button></div>';
 var f=document.createElement("form");f.className="wiz";f.noValidate=true;f.innerHTML=h;
 slot.innerHTML="";slot.appendChild(f);
 var steps=f.querySelectorAll(".step"),bars=f.querySelectorAll(".prog i"),err=f.querySelector(".err"),back=f.querySelector(".back"),next=f.querySelector(".next");
 function go(i){
  cur=i;err.textContent="";
  steps.forEach(function(s,x){s.hidden=x!==i});
  bars.forEach(function(b,x){b.classList.toggle("on",x<=i)});
  f.querySelector(".stepno").textContent="Step "+(i+1)+" of "+n;
  back.hidden=i===0;next.textContent=i===n-1?"Send on WhatsApp":"Continue";
 }
 function ok(){
  var bad=null;
  steps[cur].querySelectorAll("input").forEach(function(e){if(!bad&&!e.checkValidity())bad=e});
  if(!bad){err.textContent="";return true}
  err.textContent=bad.type==="radio"?"Please choose an option.":bad.type==="tel"?"Enter a valid phone number (10 to 15 digits).":"Please fill in this field.";
  if(bad.type!=="radio")bad.focus();
  return false;
 }
 function send(){
  var lines=[F.title];
  new FormData(f).forEach(function(v,k){if(String(v).trim())lines.push(k+": "+v)});
  window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
  slot.innerHTML='<div class="done" role="status"><h3>Details ready.</h3><p>WhatsApp has opened with your '+(kind==="quote"?"request":"application")+'. Press send there to finish.</p><button type="button" class="btn ghost again">Start again</button></div>';
  slot.querySelector(".again").onclick=function(){mount(kind)};
 }
 next.onclick=function(){if(!ok())return;cur===n-1?send():go(cur+1)};
 back.onclick=function(){go(cur-1)};
 f.addEventListener("submit",function(e){e.preventDefault();next.onclick()});
 // single-choice steps move on by themselves after a tap
 steps.forEach(function(st,i){var c=st.querySelectorAll(".chips"),o=st.querySelectorAll("input:not([type=radio])");
  if(c.length===1&&!o.length)st.addEventListener("change",function(){setTimeout(function(){if(cur===i&&i<n-1)go(i+1)},220)});
 });
 go(0);
}
mount("quote");mount("join");

var counted=false;
function count(){document.querySelectorAll("[data-n]").forEach(function(el){var end=+el.dataset.n,t0=null;function step(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(end*p)+(p===1?"+":"");if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})}
var fc=document.querySelector(".facts");
if("IntersectionObserver" in window){new IntersectionObserver(function(en,ob){if(en[0].isIntersecting&&!counted){counted=true;count();ob.disconnect()}}).observe(fc)}else{count()}
