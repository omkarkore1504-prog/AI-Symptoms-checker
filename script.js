var LV=["Low","Moderate","High","Emergency"];
var NEXT=["Monitor your symptoms and use self-care. See a doctor if they get worse.","Consult a doctor within a few days.","Consult a doctor or hospital today.","Seek immediate medical attention or call emergency services (112)."];
var SYM={
"fever":{w:2,syn:["fever","feverish","high temperature","temperature"]},
"cough":{w:1,syn:["cough","coughing"]},
"sore throat":{w:1,syn:["sore throat","throat pain","throat ache"]},
"runny nose":{w:1,syn:["runny nose","running nose","blocked nose","nasal congestion"]},
"sneezing":{w:1,syn:["sneezing","sneeze"]},
"headache":{w:1,syn:["headache","head ache","head pain"]},
"body ache":{w:1,syn:["body ache","body pain","muscle pain","myalgia"]},
"fatigue":{w:1,syn:["fatigue","tired","tiredness","weakness","exhausted"]},
"chills":{w:1,syn:["chills","shivering"]},
"nausea":{w:1,syn:["nausea","nauseous","feel sick"]},
"vomiting":{w:2,syn:["vomiting","vomit","throwing up"]},
"diarrhea":{w:2,syn:["diarrhea","diarrhoea","loose motion","loose stools"]},
"abdominal pain":{w:2,syn:["abdominal pain","stomach pain","belly pain","stomach ache"]},
"chest pain":{w:3,syn:["chest pain","chest discomfort","chest tightness","chest pressure"]},
"shortness of breath":{w:3,syn:["shortness of breath","breathless","breathlessness","difficulty breathing","cant breathe"]},
"wheezing":{w:2,syn:["wheezing","wheeze"]},
"sweating":{w:2,syn:["sweating","sweat","sweaty"]},
"palpitations":{w:2,syn:["palpitations","racing heart","fast heartbeat"]},
"dizziness":{w:2,syn:["dizzy","dizziness","lightheaded"]},
"fainting":{w:3,syn:["fainting","fainted","passed out","blackout"]},
"confusion":{w:3,syn:["confused","confusion","disoriented"]},
"stiff neck":{w:3,syn:["stiff neck","neck stiffness"]},
"numbness one side":{w:3,syn:["numbness one side","one sided weakness","face drooping","numb arm"]},
"slurred speech":{w:3,syn:["slurred speech","difficulty speaking"]},
"rash":{w:1,syn:["rash","skin rash"]},
"joint pain":{w:1,syn:["joint pain","joint ache"]},
"burning urination":{w:2,syn:["burning urination","burning while urinating","painful urination"]},
"frequent urination":{w:1,syn:["frequent urination","urinating frequently"]}
};
var CON=[
{n:"Common cold",f:1,u:0,s:["runny nose","sneezing","sore throat","cough","headache"]},
{n:"Influenza",f:0.95,u:1,s:["fever","chills","body ache","fatigue","cough","headache","sore throat"]},
{n:"Streptococcal pharyngitis",f:0.8,u:1,s:["sore throat","fever","headache","nausea"]},
{n:"Gastroenteritis",f:0.9,u:1,s:["nausea","vomiting","diarrhea","abdominal pain","fever"]},
{n:"Urinary tract infection",f:0.8,u:1,s:["burning urination","frequent urination","abdominal pain","fever"]},
{n:"Migraine",f:0.9,u:0,s:["headache","nausea","dizziness"]},
{n:"Asthma flare-up",f:0.6,u:2,s:["wheezing","shortness of breath","cough"]},
{n:"Pneumonia",f:0.5,u:2,s:["fever","cough","shortness of breath","chest pain","fatigue","chills"]},
{n:"Dengue",f:0.5,u:2,s:["fever","headache","body ache","joint pain","rash","nausea"]},
{n:"Heart attack",f:0.3,u:3,s:["chest pain","shortness of breath","sweating","nausea","dizziness"]},
{n:"Stroke",f:0.3,u:3,s:["numbness one side","slurred speech","confusion","headache","dizziness"]},
{n:"Meningitis",f:0.2,u:3,s:["fever","stiff neck","headache","confusion","nausea"]}
];
var RULES=[
{id:"R-01",all:["chest pain","shortness of breath"],why:"Chest pain with breathlessness (possible heart or lung emergency)"},
{id:"R-02",all:["chest pain","sweating"],why:"Chest pain with sweating (possible heart attack)"},
{id:"R-03",any:["slurred speech","numbness one side"],why:"Stroke warning sign"},
{id:"R-04",all:["stiff neck","fever"],why:"Fever with stiff neck (possible meningitis)"},
{id:"R-05",all:["fainting"],any:["chest pain","palpitations"],why:"Fainting with chest pain or racing heart"},
{id:"R-06",all:["confusion","fever"],why:"Fever with confusion"}
];
var st={sel:{},sev:2,age:"adult"};

function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;
for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1)),i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1]&&(d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1));return d[m][n]}
function extract(text){var w=text.toLowerCase().replace(/['\u2019]/g,"").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean),found={};
Object.keys(SYM).forEach(function(s){SYM[s].syn.forEach(function(p){var k=p.split(" ").length;
for(var i=0;i+k<=w.length;i++){var g=w.slice(i,i+k).join(" ");
if(g===p||(p.length>=5&&lev(g,p)<=(p.length>=11?2:1)))found[s]=1}})});return Object.keys(found)}

function assess(inp){var t0=performance.now(),set={},i;
extract(inp.text||"").forEach(function(s){set[s]=1});(inp.selected||[]).forEach(function(s){set[s]=1});
var sx=Object.keys(set);
if(!sx.length)return{status:"need_more",ms:performance.now()-t0};
var raw=CON.map(function(c){var m=c.s.filter(function(s){return set[s]}).length;
return{n:c.n,u:c.u,m:m,r:m?c.f*(0.5*m/c.s.length+0.5*m/sx.length):0}}).filter(function(c){return c.m});
var tot=raw.reduce(function(a,c){return a+c.r},0);raw.forEach(function(c){c.p=c.r/tot});
raw.sort(function(a,b){return b.p-a.p});var top=raw.slice(0,3);
var sum=0;sx.forEach(function(s){sum+=SYM[s].w*inp.sev});
var d=inp.days<=1?1:inp.days<=3?1.1:inp.days<=7?1.15:1.2,a=inp.age==="adult"?1:1.25;
var U=Math.min(1,a*d*sum/18),lvl=U>=0.5?2:U>=0.25?1:0,why=[];
why.push("Urgency score "+U.toFixed(2)+" from "+sx.length+" symptom(s), reported severity and duration"+(a>1?", with an age adjustment":""));
var flags=RULES.filter(function(r){return(!r.all||r.all.every(function(s){return set[s]}))&&(!r.any||r.any.some(function(s){return set[s]}))});
if(top.length&&top[0].u>=2&&top[0].m>=3&&top[0].p>=0.35){var e=top[0].u===3?3:2;if(e>lvl){lvl=e;why.push("Symptom pattern is close to "+top[0].n+", which is treated as "+LV[e].toLowerCase()+" priority")}}
if(flags.length){lvl=3;flags.forEach(function(f){why.push("Safety rule "+f.id+": "+f.why)})}
var low=sx.length<2||(top.length&&top[0].p<0.35);
if(!flags.length)why.push("No red-flag symptom combination detected");
return{status:"ok",sx:sx,top:top,U:U,lvl:lvl,flags:flags,why:why,low:low,ms:performance.now()-t0}}

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function render(r){var o=document.getElementById("out"),h="";
if(r.status==="need_more"){o.innerHTML='<div class="note">We could not find any symptoms in your input. Describe what you feel in a few words (for example "fever and headache") or pick symptoms from the list.</div>';return}
h+=gauge(r.lvl)+'<div class="band p'+r.lvl+'"><h2>Priority: '+LV[r.lvl]+'</h2><p>'+NEXT[r.lvl]+'</p>';
if(r.lvl===3)h+='<a class="solid" href="tel:112">Call 112</a><a href="https://www.google.com/maps/search/hospital+near+me" target="_blank" rel="noopener">Find nearest hospital</a>';
h+='</div>';
if(r.low)h+='<div class="note">Confidence is low because few symptoms were matched. Add more symptoms for a better assessment, or consult a professional.</div>';
h+='<div class="card"><h3>Possible conditions (not a diagnosis)</h3><div style="margin-top:8px">';
r.top.forEach(function(c){var p=Math.round(c.p*100);h+='<div class="bar"><span>'+esc(c.n)+'</span><div><i style="width:'+p+'%"></i></div><b>'+p+'%</b></div>'});
h+='</div></div><div class="card"><h3>Why this priority?</h3><ul>';
r.why.forEach(function(x){h+='<li>'+esc(x)+'</li>'});
h+='</ul><p class="disc">Symptoms understood: '+r.sx.map(esc).join(", ")+'. Response time: '+r.ms.toFixed(1)+' ms. This is automated guidance, not a medical diagnosis.</p></div>';
o.innerHTML=h;var nd=document.getElementById("needle");if(nd)requestAnimationFrame(function(){requestAnimationFrame(function(){nd.style.transform="rotate("+(-90+22.5+45*r.lvl)+"deg)"})});o.scrollIntoView({behavior:"smooth",block:"start"})}

function getInput(){return{text:document.getElementById("txt").value,selected:Object.keys(st.sel),days:+document.getElementById("dur").value,sev:st.sev,age:st.age}}
function chips(){var c=document.getElementById("chips");c.innerHTML="";Object.keys(SYM).filter(function(s){return !st.reg||inReg(s)}).forEach(function(s){var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=s;
b.setAttribute("aria-pressed",!!st.sel[s]);b.onclick=function(){if(st.sel[s])delete st.sel[s];else st.sel[s]=1;b.setAttribute("aria-pressed",!!st.sel[s])};c.appendChild(b)})}
function seg(id,key){document.querySelectorAll("#"+id+" button").forEach(function(b){b.onclick=function(){st[key]=key==="sev"?+b.dataset.v:b.dataset.v;
document.querySelectorAll("#"+id+" button").forEach(function(x){x.setAttribute("aria-pressed",x===b)})}})}
function tables(){
document.getElementById("rules").innerHTML="<tr><th>Rule</th><th>Condition</th><th>Meaning</th></tr>"+RULES.map(function(r){return"<tr><td>"+r.id+"</td><td>"+(r.all?"all of: "+r.all.join(", "):"")+(r.all&&r.any?"; ":"")+(r.any?"any of: "+r.any.join(", "):"")+"</td><td>"+esc(r.why)+"</td></tr>"}).join("");
document.getElementById("cons").innerHTML="<tr><th>Condition</th><th>Typical urgency</th><th>Symptoms</th></tr>"+CON.map(function(c){return"<tr><td>"+esc(c.n)+"</td><td>"+LV[c.u]+"</td><td>"+c.s.join(", ")+"</td></tr>"}).join("");
document.getElementById("syms").innerHTML="<tr><th>Symptom</th><th>Weight</th><th>Synonyms</th></tr>"+Object.keys(SYM).map(function(s){return"<tr><td>"+esc(s)+"</td><td>"+SYM[s].w+"</td><td>"+SYM[s].syn.map(esc).join(", ")+"</td></tr>"}).join("")}
function addSym(name,w){name=name.trim().toLowerCase();if(!name||SYM[name])return false;SYM[name]={w:Math.min(3,Math.max(1,w||1)),syn:[name]};return true}

document.querySelectorAll("nav button").forEach(function(b){b.onclick=function(){document.querySelectorAll("nav button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
["check","kb","test"].forEach(function(id){document.getElementById(id).classList.toggle("hide",id!==b.dataset.t)})}});
document.getElementById("run").onclick=function(){render(assess(getInput()))};
document.getElementById("clear").onclick=function(){st.sel={};document.getElementById("txt").value="";document.getElementById("out").innerHTML="";chips()};
document.getElementById("addsym").onclick=function(){var ok=addSym(document.getElementById("ns").value,+document.getElementById("nw").value);
document.getElementById("addmsg").textContent=ok?"Symptom added. It now appears in the checker.":"Enter a new symptom name that is not already in the list.";if(ok){chips();tables();document.getElementById("ns").value=""}};

var TESTS=[
["TC_001","Valid input: fever, cough, 3 days, moderate, adult","Conditions and priority returned",function(){var r=assess({text:"fever, cough",days:3,sev:2,age:"adult"});return[r.status==="ok"&&r.top.length>0&&r.lvl>=0,r.top[0].n+" / "+LV[r.lvl]]}],
["TC_002","Emergency combination: chest pain, shortness of breath, sweating","Priority Emergency, alert shown",function(){var r=assess({text:"chest pain, shortness of breath, sweating",days:1,sev:2,age:"adult"});return[r.lvl===3&&r.flags.length>0,LV[r.lvl]+", rules "+r.flags.map(function(f){return f.id}).join(" ")]}],
["TC_003","Empty input","Validation message, no assessment",function(){var r=assess({text:"",selected:[],days:1,sev:2,age:"adult"});return[r.status==="need_more",r.status]}],
["TC_004","Ambiguous input: I feel bad","Request more details",function(){var r=assess({text:"I feel bad",days:1,sev:2,age:"adult"});return[r.status==="need_more",r.status]}],
["TC_005","Misspelled: feaver, haedache","Normalized to fever, headache",function(){var x=extract("feaver, haedache");return[x.indexOf("fever")>-1&&x.indexOf("headache")>-1,x.join(", ")]}],
["TC_006","Same symptoms, adult vs elderly","Priority raised for elderly",function(){var a=assess({text:"fever, cough, headache",days:3,sev:2,age:"adult"}),e=assess({text:"fever, cough, headache",days:3,sev:2,age:"elder"});return[e.lvl>a.lvl,"adult "+LV[a.lvl]+", elderly "+LV[e.lvl]]}],
["TC_007","Admin adds a new symptom","Symptom available in the input",function(){var ok=addSym("test symptom zz",2),has=!!SYM["test symptom zz"];delete SYM["test symptom zz"];chips();tables();return[ok&&has,"added and removed"]}],
["TC_008","Response time","Within 3 seconds",function(){var r=assess({text:"fever, cough, sore throat",days:3,sev:2,age:"adult"});return[r.ms<3000,r.ms.toFixed(2)+" ms"]}],
["TC_009","Disclaimer display","Disclaimer visible on the page",function(){var d=document.getElementById("disclaimer");return[!!d&&d.textContent.indexOf("not a medical diagnosis")>-1,"present"]}]];
document.getElementById("runtests").onclick=function(){var h="<tr><th>Case</th><th>Description</th><th>Expected</th><th>Actual</th><th>Status</th></tr>";
TESTS.forEach(function(t){var r;try{r=t[3]()}catch(e){r=[false,"error: "+e.message]}
h+="<tr><td>"+t[0]+"</td><td>"+esc(t[1])+"</td><td>"+esc(t[2])+"</td><td>"+esc(r[1])+"</td><td class='"+(r[0]?"ok":"bad")+"'>"+(r[0]?"Pass":"Fail")+"</td></tr>"});
document.getElementById("tt").innerHTML=h};
var REG={head:["headache","dizziness","confusion","stiff neck","slurred speech","numbness one side","sore throat","runny nose","sneezing"],chest:["chest pain","shortness of breath","wheezing","cough","palpitations","sweating"],belly:["abdominal pain","nausea","vomiting","diarrhea","burning urination","frequent urination"],body:["fever","chills","fatigue","body ache","joint pain","rash","fainting"]};
var RN={head:"Head and neck",chest:"Chest and breathing",belly:"Stomach and urinary",body:"Whole body, skin and limbs"};
function inReg(s){var r=REG[st.reg];if(r&&r.indexOf(s)>-1)return true;return st.reg==="body"&&!Object.keys(REG).some(function(k){return REG[k].indexOf(s)>-1})}
function mapInit(){var sh=document.querySelectorAll("[data-r]");function set(r){st.reg=st.reg===r?"":r;sh.forEach(function(x){x.setAttribute("aria-pressed",x.dataset.r===st.reg)});document.getElementById("regname").textContent=st.reg?RN[st.reg]:"All symptoms";chips()}
sh.forEach(function(x){x.onclick=function(){set(x.dataset.r)};x.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();set(x.dataset.r)}}})}
function arcP(a,b){var f=function(d){var t=d*Math.PI/180;return(120+90*Math.cos(t)).toFixed(1)+" "+(120+90*Math.sin(t)).toFixed(1)};return"M"+f(a)+" A90 90 0 0 1 "+f(b)}
function gauge(l){var s='<div class="gauge"><svg viewBox="0 0 240 140" role="img" aria-label="Urgency dial pointing to '+LV[l]+'">';
for(var i=0;i<4;i++)s+='<path d="'+arcP(182+45*i,223+45*i)+'" fill="none" stroke="var(--c'+i+')" stroke-width="18" stroke-linecap="round" opacity="'+(i===l?1:.35)+'"/>';
s+='<g id="needle" style="transform-origin:120px 120px;transform:rotate(-90deg);transition:transform 1.2s cubic-bezier(.2,1.5,.4,1)"><line x1="120" y1="120" x2="120" y2="44" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="120" r="8" fill="var(--ink)"/></g>';
return s+'<text x="30" y="138" font-size="11" fill="var(--mut)" text-anchor="middle">Low</text><text x="210" y="138" font-size="11" fill="var(--mut)" text-anchor="middle">Emergency</text></svg></div>'}
chips();mapInit();seg("sev","sev");seg("age","age");tables();
