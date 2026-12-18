"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0, fmt=v=>Number.isFinite(v)?Math.round(v*10)/10:"—", esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icons={home:"M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",road:"M5 4h5v5H5z M14 15h5v5h-5z M7.5 9v4h9v2",game:"M6 8h12a4 4 0 0 1 4 4l-1 5a3 3 0 0 1-5 1l-2-2h-4l-2 2a3 3 0 0 1-5-1l-1-5a4 4 0 0 1 4-4 M7 11v4 M5 13h4 M16 12h.01 M19 14h.01",chart:"M3 3v18h18 M6 16l4-5 4 3 6-8",chat:"M20 11a8 8 0 0 1-8 8H5l-3 3 1-7a8 8 0 1 1 17-4z M8 11h8 M8 14h5",tara:"M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3z",video:"M3 5h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3z M18 10l4-3v10l-4-3",people:"M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-4 M17 3a4 4 0 0 1 0 8",protocol:"M6 4h12v17H6z M9 2h6v4H9z M9 11h6 M9 15h6",bell:"M5 18h14l-2-3V9a5 5 0 0 0-10 0v6z M10 21h4",heart:"M20 5a5 5 0 0 0-8 2 5 5 0 0 0-8-2c-4 4 1 9 8 15 7-6 12-11 8-15z",check:"M5 12l4 4L19 6",clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2",flame:"M12 2c2 5 6 7 6 12a6 6 0 0 1-12 0c0-3 2-6 4-8l2 5z",target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 12h.01",switch:"M3 8h17l-4-4 M21 16H4l4 4",plus:"M12 5v14 M5 12h14",close:"M6 6l12 12 M18 6 6 18",pause:"M8 5v14 M16 5v14",play:"M7 4l14 8-14 8z",send:"M3 3l19 9-19 9 3-9z M6 12h16",lock:"M6 10h12v11H6z M8 10V6a4 4 0 0 1 8 0v4",download:"M12 3v12 M7 10l5 5 5-5 M4 17v4h16v-4",search:"M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M16 16l5 5",info:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 11v6 M12 7h.01",shield:"M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z M8 12l3 3 5-6",settings:"M5 4v16 M12 4v16 M19 4v16 M2 9h6 M9 15h6 M16 7h6"};
const I=n=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[n]||icons.info)+'"/></svg>';
const b=(s,a,cls="btn",icon="")=>'<button class="'+cls+'" data-action="'+a+'">'+(icon?I(icon):"")+s+'</button>';
const T=(size=60)=>'<canvas width="64" height="64" class="taraIcon" style="width:'+size+'px;height:'+size+'px" data-art="tara"></canvas>';
const thumb=(art="balloon")=>'<div class="thumb"><canvas width="100" height="80" data-art="'+art+'"></canvas></div>';
const demoHistory=[{day:"Dec 9",rom:42,mqs:62,fatigue:38,reps:10,total:10,mode:"sample"},{day:"Dec 10",rom:46,mqs:68,fatigue:42,reps:10,total:10,mode:"sample"},{day:"Dec 12",rom:51,mqs:72,fatigue:36,reps:10,total:10,mode:"sample"},{day:"Dec 13",rom:55,mqs:76,fatigue:34,reps:10,total:10,mode:"sample"},{day:"Dec 15",rom:60,mqs:82,fatigue:30,reps:10,total:10,mode:"sample"}];
const defaultPlan={phase:1,sets:2,reps:5,min:20,max:65,target:50,hold:0,rest:30,game:"Balloon Pop",enabled:true,notes:"Sample clinic-approved movement limits for demonstration only."};
const seed={onboard:false,profile:{name:"Alex",condition:"Frozen shoulder",side:"Right",duration:"1–3 months",pain:3,goal:"Reach overhead",limitations:"Reaching and dressing"},plan:defaultPlan,history:demoHistory,additional:[],physChat:[{from:"doctor",text:"Hi Alex! Your shoulder mobility plan is ready. Let me know how your home sessions feel.",time:"Yesterday"}],taraChat:[{from:"tara",text:"Hi! I'm Tara, your recovery companion. I can help you find your assigned exercises, understand your session record, or contact your care team.",time:"Now"}],patients:[{id:"p1",name:"Alex Morgan",initial:"AM",condition:"Frozen shoulder",side:"Right",phase:1,adherence:83,mqs:82,status:"On track"},{id:"p2",name:"Priya Sharma",initial:"PS",condition:"Shoulder mobility",side:"Left",phase:0,adherence:67,mqs:66,status:"Review"},{id:"p3",name:"Rohan Mehta",initial:"RM",condition:"Rotator cuff rehab",side:"Right",phase:2,adherence:92,mqs:87,status:"On track"},{id:"p4",name:"Meera Iyer",initial:"MI",condition:"Frozen shoulder",side:"Left",phase:1,adherence:50,mqs:65,status:"Needs attention"}],otherPlans:{},otherChats:{},otherHistory:{},selected:"p1",clinicTab:"all",assessment:{},seenNotifications:false};
const clone=x=>JSON.parse(JSON.stringify(x)); let state=clone(seed); try{const old=JSON.parse(localStorage.getItem("rehabtara-v4"));if(old)state={...state,...old,plan:{...defaultPlan,...old.plan}}}catch(e){}
const save=()=>{try{localStorage.setItem("rehabtara-v4",JSON.stringify(state))}catch(e){}};
const DEMO_ACCOUNTS={patient:{email:"patient@rehabtara.demo",password:"tara-demo"},clinician:{email:"clinician@rehabtara.demo",password:"tara-demo"}};
let signedIn=null;try{let r=sessionStorage.getItem("rehabtara-demo-role");if(Object.hasOwn(DEMO_ACCOUNTS,r))signedIn=r}catch(e){}
let loginRole=signedIn||"patient",role=signedIn||"patient",page=signedIn?(signedIn==="clinician"?"clinic":state.onboard?"home":"assessment"):"login",step=0,answers={...state.profile},activeChat="phys",session=null,videoAnimation=null,chartMode="rom";
function signIn(){
 const a=DEMO_ACCOUNTS[loginRole],email=$("#loginEmail").value.trim().toLowerCase(),pw=$("#loginPassword").value;
 if(email!==a.email||pw!==a.password){$("#loginError").textContent="Use the sample account shown below to explore this prototype.";return}
 signedIn=role=loginRole;try{sessionStorage.setItem("rehabtara-demo-role",role)}catch(e){}
 page=role==="clinician"?"clinic":state.onboard?"home":"assessment";step=0;answers={...state.profile};render();window.scrollTo(0,0)
}
function signOut(){
 if(session)stopSession(false);closeModal();loginRole=role;try{sessionStorage.removeItem("rehabtara-demo-role")}catch(e){}
 signedIn=null;page="login";render();window.scrollTo(0,0)
}
function brand(){return '<div class="brand"><img class="wordmark" src="rehabtara-logo.png" alt="RehabTara" width="196" height="34"></div>'}
function login(){
 const a=DEMO_ACCOUNTS[loginRole],isPatient=loginRole==="patient";
 return '<div class="loginPage"><div class="loginLeft">'+brand()+'<div class="loginContent"><h1>Welcome to RehabTara.</h1><p class="loginSub">Sign in to your recovery workspace.</p><div class="roleSelector" aria-label="Choose your role"><button type="button" data-action="loginPatient" aria-pressed="'+isPatient+'" class="'+(isPatient?"selected":"")+'">'+I("heart")+'<span><strong>Patient</strong><small>My recovery</small></span></button><button type="button" data-action="loginClinician" aria-pressed="'+!isPatient+'" class="'+(!isPatient?"selected":"")+'">'+I("people")+'<span><strong>Clinician</strong><small>Manage care</small></span></button></div><form id="loginForm" class="loginForm"><div class="field"><label for="loginEmail">Email address</label><input id="loginEmail" type="email" name="email" autocomplete="off" value="'+a.email+'" required></div><div class="field"><label for="loginPassword">Password</label><div class="passwordField"><input id="loginPassword" name="password" type="password" autocomplete="off" value="'+a.password+'" required><button type="button" data-action="togglePassword" id="passwordToggle">Show</button></div></div><div id="loginError" role="alert" class="loginError"></div><button type="submit" class="btn loginSubmit">Sign in as '+(isPatient?"patient":"clinician")+'</button></form><div class="demoNote">'+I("info")+'<span>Demo credentials are prefilled. Please use sample information only.</span></div></div><footer>RehabTara <span>•</span> Clinic-connected rehabilitation prototype</footer></div><aside class="loginVisual"><div class="loginVisualCopy"><h2>Recovery begins<br>with a movement.</h2><p>Connected care. Movement-powered games.</p></div><div class="loginIllustration"><img src="rehabtara-home-recovery.webp" width="1200" height="800" alt="A patient interacting with a camera-tracked Balloon Pop shoulder rehabilitation game at home"></div><div class="loginVisualFoot"><div class="loginMiniTara">'+T(42)+'</div><div><strong>Meet Tara</strong><small>Your recovery companion</small></div></div></aside></div>'
}
const pnav=[["home","home","Overview"],["roadmap","road","Care plan"],["exercises","game","Exercises"],["progress","chart","Progress"],["messages","chat","Messages"],["tara","tara","Ask Tara"]];
const cnav=[["clinic","home","Overview"],["patients","people","Patients"],["protocols","protocol","Care plans"],["cprogress","chart","Analytics"],["cmessages","chat","Messages"],["ctara","tara","Tara assist"]];
const patient=()=>state.patients.find(x=>x.id===state.selected)||state.patients[0];
const currentPlan=()=>state.selected==="p1"?state.plan:(state.otherPlans[state.selected]||clone(defaultPlan));
const currentHist=()=>state.selected==="p1"?state.history:(state.otherHistory[state.selected]||[]);
const today=()=>new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"});
const latest=()=>state.history.at(-1)||{rom:0,mqs:0,fatigue:0,reps:0,total:0};
const phaseNames=["Freezing","Frozen","Thawing"];
const phaseGoals=["Gentle mobility & comfort","Restore controlled mobility","Functional movement & strength"];
const navhtml=(nav,mobile=false)=>nav.map(([id,ico,label])=>'<button data-nav="'+id+'" class="'+(page===id?"active":"")+'" title="'+label+'">'+I(ico)+'<span>'+label+'</span></button>').join("");
function title(t,d="",right=""){return '<div class="headrow"><div><h1>'+t+'</h1>'+(d?'<p>'+d+'</p>':"")+'</div>'+right+'</div>'}
function panelHeading(t,right=""){return '<div class="panelTop"><h2>'+t+'</h2>'+right+'</div>'}
function stat(label,value,ico,sub=""){return '<div class="panel stat"><div class="sicon">'+I(ico)+'</div><small>'+label+'</small><strong>'+value+'</strong>'+(sub?'<span class="hint">'+sub+'</span>':"")+'</div>'}
function navTo(id){if(session&&id!=="session"){stopSession(false)} page=id;render();window.scrollTo({top:0,behavior:"instant"})}
function toast(t){$("#toast").innerHTML='<div class="toast">'+esc(t)+'</div>';setTimeout(()=>{$("#toast").innerHTML=""},3400)}
function modal(t,html){$("#modal").innerHTML='<div class="modalBack" data-action="dismiss"><div class="modalBox" role="dialog" aria-modal="true"><div class="panelTop"><h2>'+t+'</h2>'+b(I("close"),"close","close")+'</div>'+html+'</div></div>';drawArt();$("#modal").querySelector(".modalBox").addEventListener("click",e=>e.stopPropagation());$("#modal .modalBox").addEventListener("click",handleClick)}
function closeModal(){if(videoAnimation){cancelAnimationFrame(videoAnimation);videoAnimation=null}$("#modal").innerHTML=""}
function render(){
 if(!signedIn||page==="login"){$("#app").innerHTML=login();drawArt();return}
 const isP=role==="patient",nav=isP?pnav:cnav;
 if(page==="assessment"){
  $("#app").innerHTML='<div class="assessmentShell"><header class="assessmentHeader">'+brand()+'<div class="topTools"><span class="sessionType">Patient · Demo</span>'+b("Sign out","logout","signOut","switch")+'</div></header><main class="assessmentMain">'+assessment()+'</main></div>';
  drawArt();return
 }
 const names=Object.fromEntries(nav.map(([id,x,l])=>[id,l])),display=page==="session"?"Recovery session":page==="patientdetail"?"Patient record":page==="report"?"Session report":names[page]||"Overview";
 let content=isP?({home,roadmap,exercises,progress,messages:()=>chatPage(false),tara:()=>chatPage(true),session:sessionScreen,report})[page]?.():({clinic,patients,patientdetail:detail,protocols,cprogress:clinicProgress,cmessages:()=>chatPage(false),ctara:clinicTara})[page]?.();
 $("#app").innerHTML='<div class="shell"><aside class="side">'+brand()+'<nav class="nav" aria-label="'+(isP?"Patient":"Clinician")+' navigation">'+navhtml(nav)+'</nav><div class="sideBottom"><div class="workspace"><div class="avatar '+(!isP?"doc":"")+'">'+(isP?esc(state.profile.name.slice(0,2).toUpperCase()):"AS")+'</div><div><strong>'+ (isP?esc(state.profile.name):"Dr. Sharma")+'</strong><small>'+(isP?"Serene Physio":"Serene Physio clinic")+'</small></div></div>'+b("Sign out","logout","signOut","switch")+'</div></aside><main class="main"><header class="topbar"><div class="crumb"><strong>'+display+'</strong></div><div class="topTools"><span class="sessionType">'+(isP?"Patient":"Clinician")+' · Demo</span>'+b("Sign out","logout","mobileSignOut signOut","switch")+'</div></header><div class="mainInner">'+(content||"")+'</div></main></div><div class="mobileNav">'+navhtml(nav,true)+'</div>';
 drawArt();drawCharts();if(page==="session")mountGame();const log=$(".chatlog");if(log)log.scrollTop=log.scrollHeight;
}
function assessment(){
const q=[
{label:"Let’s start with you",intro:"A few details help your care team personalize your recovery journey.",body:'<div class="field"><label class="formlabel" for="aname">First name</label><input id="aname" data-assess="name" placeholder="Your first name" value="'+esc(answers.name)+'"></div><div><div class="formlabel">Which shoulder are you recovering?</div><div class="optionGrid">'+["Left","Right","Both"].map(v=>opt("side",v)).join("")+'</div></div>'},
{label:"Tell us about your shoulder",intro:"Choose the condition already identified by your care team. We won’t diagnose a condition from your answers.",body:'<div class="optionGrid">'+["Frozen shoulder","Shoulder mobility","Rotator cuff rehab","Other / not sure"].map(v=>opt("condition",v)).join("")+'</div><div class="field"><label class="formlabel">How long have you had this issue?</label><select data-assess="duration">'+["Under 2 weeks","2–6 weeks","1–3 months","Over 3 months"].map(v=>'<option '+(answers.duration===v?"selected":"")+'>'+v+'</option>').join("")+'</select></div>'},
{label:"How does your shoulder feel?",intro:"Report your current discomfort. If you have new or severe symptoms, check with your clinician before exercising.",body:'<div class="field"><label class="formlabel">Pain now <strong id="painValue" style="float:right;color:var(--green)">'+answers.pain+' / 10</strong></label><input data-assess="pain" type="range" min="0" max="10" value="'+answers.pain+'"><div style="display:flex;justify-content:space-between;color:var(--muted);font-size:12px"><span>No discomfort</span><span>Severe</span></div></div><div><label class="formlabel">Most difficult activity</label><div class="optionGrid">'+["Reaching and dressing","Sleeping","Lifting objects","Daily activities"].map(v=>opt("limitations",v)).join("")+'</div></div>'},
{label:"What matters most to you?",intro:"Set a personal goal. Your clinician controls clinical progression and exercise prescriptions.",body:'<div class="optionGrid">'+["Reach overhead","Dress comfortably","Return to work","Return to sport"].map(v=>opt("goal",v)).join("")+'</div><div class="notice">'+I("shield")+'<span>Your answers are stored only in this browser. This prototype loads a fictional clinic plan, not a treatment recommendation.</span></div>'}
][step];
return '<div class="headrow"><div><h1>Shoulder assessment</h1><p>Your answers help your care team understand your needs.</p></div>'+b("Explore sample journey","skip","btn secondary")+'</div><div class="onboarding"><div class="onboardLeft"><div class="statusrow"><span class="formlabel">Assessment</span><small>Step '+(step+1)+' of 4</small></div><div class="steps">'+Array.from({length:4},(_,i)=>'<i class="'+(i<=step?"on":"")+'"></i>').join("")+'</div><h1>'+q.label+'</h1><p class="muted">'+q.intro+'</p>'+q.body+'<div class="actions">'+(step?b("Back","back","btn secondary"):"<span></span>")+b(step===3?"Load my recovery journey":"Continue","next")+'</div></div><div class="onboardRight"><canvas width="480" height="450" data-art="welcome"></canvas><div class="quote"><div style="display:flex;align-items:center;gap:12px">'+T(51)+'<div><h2>Meet Tara</h2><p class="muted">Your recovery companion.</p></div></div></div></div></div><p class="footnote">Demo only. Use fictional information; this is not a diagnostic or treatment tool.</p>';
}
function opt(k,v){return '<button class="option '+(answers[k]===v?"selected":"")+'" data-option="'+k+'" data-value="'+esc(v)+'">'+(answers[k]===v?I("check"):"")+esc(v)+'</button>'}
function week(){let now=new Date(), mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));return '<div class="week">'+["M","T","W","T","F","S","S"].map((x,i)=>{let d=new Date(mon);d.setDate(mon.getDate()+i);let label=d.toLocaleDateString("en-IN",{day:"numeric",month:"short"}),alt=d.toLocaleDateString("en-US",{day:"numeric",month:"short"});let done=state.history.some(h=>(h.day===label||h.day===alt)&&h.total>0&&h.reps>=h.total),current=d.toDateString()===now.toDateString();return '<div class="day '+(done?"done":current?"today":"")+'">'+x+'<span>'+(done?"✓":current?"✦":"·")+'</span></div>'}).join("")+'</div>'}
function histChart(history,kind="rom",id=""){return '<canvas class="chart" data-chart="'+kind+'" data-hist="'+esc(JSON.stringify(history))+'" aria-label="'+(kind==="rom"?"Range of motion history":"Movement quality and fatigue history")+'" role="img"></canvas>'}
function home(){
 const hist=state.history,L=latest(),pl=state.plan,completed=hist.some(x=>x.day===today()&&x.mode!=="sample"&&x.reps===x.total);
 const mainAction=pl.enabled?b(completed?"View session recap":"Start today’s session",completed?"latestReport":"start","btn","play"):b("Contact your clinician","messages","btn","chat");
 return title("Hello, "+esc(state.profile.name)+".","Your shoulder recovery",'<span class="conditionLabel">'+I("heart")+' '+esc(state.profile.condition)+' · '+esc(state.profile.side)+'</span>')+
 '<div class="homeColumns"><div class="stack"><section class="sessionHero"><div class="sessionHeroContent"><div class="statusrow"><h2>Today’s session</h2><span class="badge '+(!pl.enabled?"neutral":completed?"":"amber")+'">'+(!pl.enabled?"Paused":completed?"Completed":"To do")+'</span></div><div class="sessionTitle">'+esc(pl.game)+'</div><p>Shoulder abduction · '+pl.sets+' sets × '+pl.reps+' reps</p><div class="sessionActions">'+mainAction+(completed?b("Replay demo","start","btn secondary"):b("View exercises","exercises","link"))+'</div></div><canvas class="sessionArt" width="300" height="190" data-art="welcome" aria-hidden="true"></canvas></section>'+
 '<div class="grid g3 compactStats">'+stat("Latest mobility",L.rom?fmt(L.rom)+"°":"—","target")+stat("Sessions completed",hist.filter(x=>x.reps===x.total).length,"check")+stat("Current phase",phaseNames[pl.phase],"road")+'</div>'+
 '<div class="panel">'+panelHeading("Mobility progress",b("View progress","progress","link"))+histChart(hist)+'<div class="legend"><span><i></i>Projected shoulder elevation</span><span>Sample and recorded sessions</span></div></div>'+
 (state.additional.length?'<div class="panel">'+panelHeading("Additional activities")+state.additional.map(a=>exerciseRow(a.name,a.description,"reach",b("View","extra:"+a.id,"btn secondary small"))).join("")+'</div>':"")+
 '</div><div class="stack"><div class="panel">'+panelHeading("This week")+week()+'</div><div class="panel">'+panelHeading("Care plan",b("View","road","link"))+'<div class="metricList"><div class="metricline"><span>Phase</span><strong>'+phaseNames[pl.phase]+'</strong></div><div class="metricline"><span>Goal</span><strong>'+esc(state.profile.goal)+'</strong></div><div class="metricline"><span>Assigned arm</span><strong>'+esc(state.profile.side)+'</strong></div></div></div><div class="panel careTeam">'+panelHeading("Your physiotherapist")+'<div class="who"><div class="avatar doc">AS</div><div><strong>Dr. Anika Sharma</strong><small>Serene Physio · Sample</small></div></div>'+b("Message","messages","btn secondary blockBtn","chat")+'</div><div class="simpleTara">'+T(52)+'<div><h3>Need help?</h3>'+b("Ask Tara","tara","link","tara")+'</div></div></div></div>'
}
function exerciseRow(name,desc,art,right){return '<div class="exercise">'+thumb(art)+'<div><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></div>'+right+'</div>'}
function roadmap(){return title("Your recovery path","Clinician-assigned phases and recovery details.",b("Start today’s session","start","btn","play"))+'<div class="grid split"><div class="panel">'+panelHeading("Frozen shoulder pathway",'<span class="badge">Phase '+(state.plan.phase+1)+' of 3</span>')+'<div class="notice">'+I("shield")+'<span>Phases are clinician assigned. Completing games doesn’t automatically unlock a new clinical phase.</span></div>'+phaseNames.map((x,i)=>{let active=i===state.plan.phase,past=i<state.plan.phase;return '<div class="phaseRow"><div class="phaseNo '+(active?"current":past?"":"locked")+'">'+(past?"✓":active?"✦":I("lock"))+'</div><div class="phaseBody"><div class="panelTop"><h3>'+x+'</h3><span class="badge '+(active?"": "neutral")+'">'+(active?"Current":past?"Previous":"Clinician review")+'</span></div><p>'+phaseGoals[i]+'</p>'+(active?'<div class="exercise" style="border:0">'+thumb("balloon")+'<div><h3>'+esc(state.plan.game)+'</h3><small>Assigned shoulder abduction</small></div>'+b("Play","start","btn small")+'</div>':"")+'</div></div>'}).join("")+'</div><div class="stack"><div class="panel">'+panelHeading("My recovery profile")+'<div class="metricList">'+[["Condition",state.profile.condition],["Affected side",state.profile.side],["Duration",state.profile.duration],["Personal goal",state.profile.goal],["Reported discomfort",state.profile.pain+"/10"],["Care phase",phaseNames[state.plan.phase]]].map(([a,v])=>'<div class="metricline"><span class="muted">'+a+'</span><strong>'+esc(v)+'</strong></div>').join("")+'</div></div><div class="taraCard">'+T()+'<div><h3>Progress at your pace.</h3><p>You don’t need to rush. Your clinician reviews your recovery before changing your plan.</p>'+b("Chat with care team","messages","btn soft small")+'</div></div></div></div>'}
const videoItems=[{id:"abduction",name:"Meet Balloon Pop",desc:"How the motion-controlled game works",art:"balloon"},{id:"flexion",name:"Shoulder movement library",desc:"Illustrated movement preview",art:"reach"},{id:"rest",name:"Rest & recovery",desc:"Illustrated rest and recovery overview",art:"tara"}];
function exercises(){return title("My exercises","Assigned activities and exercise previews.")+'<div class="grid split"><div class="panel">'+panelHeading("Assigned by your clinician",'<span class="badge">'+(state.plan.enabled?"Active plan":"Paused")+'</span>')+exerciseRow(state.plan.game,"Shoulder abduction · "+state.plan.sets+" sets × "+state.plan.reps+" reps","balloon",b("Start","start","btn","play"))+state.additional.map(x=>exerciseRow(x.name,x.description,"reach",b("View","extra:"+x.id,"btn secondary small"))).join("")+'<div class="notice mt">'+I("info")+'<span>Only play an activity that your clinician has assigned. Stop if you experience new or increasing pain.</span></div></div><div class="panel">'+panelHeading("Your session setup")+'<div class="metricList"><div class="metricline"><span>Arm</span><strong>'+esc(state.profile.side)+'</strong></div><div class="metricline"><span>Sets</span><strong>'+state.plan.sets+'</strong></div><div class="metricline"><span>Repetitions per set</span><strong>'+state.plan.reps+'</strong></div><div class="metricline"><span>Suggested rest</span><strong>'+state.plan.rest+' sec</strong></div></div></div></div><div class="sectionTitle"><h2>Watch & learn</h2><small>Illustrated previews</small></div><div class="grid g3">'+videoItems.map(v=>'<div class="panel videoCard"><div class="videoThumb"><canvas width="300" height="150" data-art="'+v.art+'"></canvas><button class="playbtn" aria-label="Play '+esc(v.name)+'" data-action="video:'+v.id+'">'+I("play")+'</button></div><div class="content"><h3>'+v.name+'</h3><p>'+v.desc+'</p></div></div>').join("")+'</div>'}
function progress(){let L=latest();return title("My progress","See your session history and share a recap with your care team.",b("Export report","export","btn secondary","download"))+'<div class="grid g3">'+stat("Latest recorded mobility",(Number.isFinite(L.rom)?fmt(L.rom)+"°":"—"),"target","2D projected angle")+stat("Sessions",state.history.length,"check","Includes fictional sample records")+stat("Completed repetitions",state.history.reduce((a,x)=>a+x.reps,0),"game","Across all records")+'</div><div class="grid split mt"><div class="panel">'+panelHeading("Mobility trend") +histChart(state.history)+'<div class="legend"><span><i></i>Shoulder elevation</span></div></div><div class="panel">'+panelHeading("Session consistency")+week()+'<p class="muted mt">Your progress is reviewed by your clinician. These measurements do not establish clinical recovery.</p></div></div><div class="panel mt">'+panelHeading("Session history")+'<div class="tablewrap"><table class="table"><thead><tr><th>Date</th><th>Activity</th><th>Repetitions</th><th>Mobility</th><th>Source</th><th></th></tr></thead><tbody>'+state.history.slice().reverse().map((x,i)=>'<tr><td>'+esc(x.day)+'</td><td>Shoulder abduction</td><td>'+x.reps+'/'+x.total+'</td><td>'+fmt(x.rom)+'°</td><td><span class="badge neutral">'+(x.mode==="sample"?"Sample":x.mode==="camera"?"Camera estimate":"Simulated")+'</span></td><td>'+b("View","report:"+(state.history.length-1-i),"link")+'</td></tr>').join("")+'</tbody></table></div></div>'}
let reportIdx=-1;
function report(){const x=state.history[reportIdx<0?state.history.length-1:reportIdx]||latest();return title("Session recap","Your session has been recorded. "+(x.touchOnly?"Touch-only practice; form is not verified.":x.mode==="camera"?"Camera-based estimates.":"This record contains sample or simulated data."),b("Back to dashboard","home","btn secondary"))+'<div class="hero"><canvas class="heroArt" width="360" height="220" data-art="celebrate"></canvas><div class="heroCopy"><span class="badge">'+I("check")+' '+(x.reps===x.total?"Session complete":"Session saved")+'</span><h1>Well done, '+esc(state.profile.name)+'!</h1><p>You completed '+x.reps+' of '+x.total+' assigned reaches. Every session helps your care team understand your progress.</p>'+b("Share with care team","share","btn","send")+'</div></div><div class="grid g3 mt">'+stat("Repetitions",x.reps+"/"+x.total,"check")+stat("Recorded mobility",Number.isFinite(x.rom)?fmt(x.rom)+"°":"—","target","Projected shoulder elevation")+stat("Session status",x.reps===x.total?"Complete":"Stopped","heart","Saved to your dashboard")+'</div><div class="grid g2 mt"><div class="panel">'+panelHeading("Feedback from your session")+'<div class="metricList"><div class="notice">'+I("check")+'<span>'+ (x.touchOnly?"Touch-only practice: balloon contacts are counted, not verified clinical repetitions. Movement estimates are shown only when available.":x.mqs>=75?"Your recorded movement pattern was consistent in this session.":"Some reaches were less consistent. Review your session with your clinician.")+'</span></div><div class="notice">'+I("clock")+'<span>'+(x.touchOnly?(x.rests?"You paused "+x.rests+" time(s).":"You completed the activity at your own pace."):(x.rests?"You took "+x.rests+" recovery pause(s).":"Your session was recorded with set-based pacing."))+'</span></div><div class="notice">'+I("shield")+'<span>Keep following your prescribed limits. Your technical movement and fatigue indicators are available to your clinician.</span></div></div></div><div class="panel">'+panelHeading("Recovery trend")+histChart(state.history)+'<div class="legend"><span><i></i>Projected shoulder elevation</span></div></div></div>'}
function statusFor(x){return '<span class="badge '+(x==="On track"?"": "amber")+'">'+esc(x)+'</span>'}
function clinicStats(){return '<div class="grid g3 compactStats">'+stat("Patients",state.patients.length,"people")+stat("Sessions today",state.history.filter(x=>x.day===today()&&x.mode!=="sample").length,"check")+stat("Needs review",state.patients.filter(x=>x.status!=="On track").length,"protocol")+'</div>'}
function clinic(){return title("Clinic overview","Serene Physio · Shoulder rehabilitation",b("Add patient","addPatient","btn","plus"))+clinicStats()+'<div class="clinicColumns mt"><div class="panel">'+panelHeading("Patients",b("View all","patients","link"))+patientTable(state.patients)+'</div><div class="stack"><div class="panel">'+panelHeading("Tara review",T(42))+'<strong class="reviewCount">'+state.patients.filter(x=>x.status!=="On track").length+'</strong><p class="muted">Patient records need review.</p>'+b("Review recommendations","ctara","btn secondary blockBtn","tara")+'</div><div class="panel">'+panelHeading("Latest session")+'<div class="metricList"><div class="metricline"><span>Patient</span><strong>'+esc(state.profile.name)+'</strong></div><div class="metricline"><span>MQS</span><strong>'+fmt(latest().mqs)+'/100</strong></div><div class="metricline"><span>Fatigue proxy</span><strong>'+fmt(latest().fatigue)+'/100</strong></div><div class="metricline"><span>Projected ROM</span><strong>'+fmt(latest().rom)+'°</strong></div></div><p class="footnote">Experimental indicators · sample data included</p>'+b("View analytics","cprogress","link")+'</div></div></div>'}
function patientTable(arr){return '<div class="tablewrap"><table class="table"><thead><tr><th>Patient</th><th>Phase</th><th>Adherence*</th><th>MQS</th><th>Status</th></tr></thead><tbody>'+arr.map(x=>{let is=x.id==="p1",p=is?state.profile:x,L=is?latest():x,phase=is?state.plan.phase:x.phase;return '<tr data-patient="'+x.id+'"><td><div class="who"><div class="avatar">'+esc(x.initial)+'</div><div><strong>'+esc(is?state.profile.name:x.name)+'</strong><small>'+esc(p.condition)+' · '+esc(p.side)+'</small></div></div></td><td>'+phaseNames[phase]+'</td><td>'+x.adherence+'%</td><td>'+fmt(L.mqs)+'</td><td>'+statusFor(x.status)+'</td></tr>'}).join("")+'</tbody></table><p class="footnote">*Fictional roster adherence values. Select a patient to review their record.</p></div>'}
function patients(){return title("Patients","Manage clinic-connected shoulder rehabilitation.",b("Add patient","addPatient","btn","plus"))+'<div class="panel"><div class="panelTop"><div class="tabs">'+["all","review"].map(x=>'<button data-clinictab="'+x+'" class="'+(state.clinicTab===x?"active":"")+'">'+(x==="all"?"All patients":"Needs review")+'</button>').join("")+'</div><input class="search" id="patientSearch" placeholder="Search patient or condition" style="max-width:280px"></div><div id="patientRows">'+patientTable(state.patients.filter(x=>state.clinicTab!=="review"||x.status!=="On track"))+'</div></div>'}
function detail(){const x=patient(),is=x.id==="p1",p=is?state.profile:x,h=currentHist(),L=h.at(-1)||null,pl=currentPlan();return title("Patient record","Review progress and manage the assigned recovery plan.",b("All patients","patients","btn secondary"))+'<div class="panel"><div class="headrow" style="margin-bottom:0"><div class="profileBig"><div class="avatar">'+esc(x.initial)+'</div><div><h2>'+esc(is?state.profile.name:x.name)+'</h2><p>'+esc(p.condition)+' · '+esc(p.side)+' shoulder</p><div class="statusbar mt" style="margin-top:7px">'+statusFor(x.status)+'<span class="badge neutral">'+phaseNames[pl.phase]+'</span></div></div></div><div class="statusbar">'+b("Message","cmessages","btn secondary","chat")+b("Edit care plan","editPlan","btn","protocol")+'</div></div></div><div class="grid g4 mt">'+stat("Movement quality",L?fmt(L.mqs):"—","chart","0–100 experimental MQS")+stat("Fatigue proxy",L?fmt(L.fatigue):"—","heart","0–100 indirect estimate")+stat("Projected ROM",L?fmt(L.rom)+"°":"—","target","Latest record")+stat("Recorded sessions",h.length,"clock","Includes sample history")+'</div><div class="grid split mt"><div class="panel">'+panelHeading("Movement quality and fatigue")+(h.length?histChart(h,"quality"):'<div class="empty">No session history yet.</div>')+'<div class="legend"><span><i></i>MQS</span><span><i style="background:#d69449"></i>Fatigue proxy</span></div></div><div class="panel">'+panelHeading("Assigned care plan",b("Edit","editPlan","link"))+'<div class="metricList">'+[["Phase",phaseNames[pl.phase]],["Game",pl.game],["Sets × reps",pl.sets+" × "+pl.reps],["Target range",pl.min+"–"+pl.max+"°"],["Target",pl.target+"°"],["Suggested rest",pl.rest+" sec"],["Plan status",pl.enabled?"Active":"Paused"]].map(([a,v])=>'<div class="metricline"><span class="muted">'+a+'</span><strong>'+esc(v)+'</strong></div>').join("")+'</div></div></div><div class="grid split mt"><div class="panel">'+panelHeading("Session records")+'<div class="tablewrap"><table class="table"><thead><tr><th>Date</th><th>MQS</th><th>Fatigue</th><th>FRS</th><th>Reps</th><th>Source</th></tr></thead><tbody>'+h.slice().reverse().map(y=>'<tr><td>'+esc(y.day)+'</td><td>'+fmt(y.mqs)+'</td><td>'+fmt(y.fatigue)+'</td><td>'+ (y.frs==null?"—":fmt(y.frs))+'</td><td>'+y.reps+'/'+y.total+'</td><td>'+esc(y.mode)+'</td></tr>').join("")+'</tbody></table></div></div><div class="panel">'+panelHeading("Tara’s review",T(40))+recommendation(x,h,pl)+'</div></div>'}
function recommendation(x,h,pl){let L=h.at(-1),prev=h.at(-2),text=!L?"No new session data. Record a baseline before considering changes.":L.touchOnly?"Contact-only practice was recorded; review actual movement and symptoms before modifying the care plan.":L.fatigue>70?"Fatigue proxy was elevated. Review exertion, discomfort and movement quality before resuming the next session.":L.mqs<60?"Recent movement quality was below the experimental threshold. Review the target and tracking confidence.":prev&&L.mqs<prev.mqs-7?"Movement quality decreased compared with the previous record. Review the session context and patient feedback.":"The latest record does not trigger the experimental fatigue or movement-quality review rules. Check the patient’s comfort before any progression.";return '<div class="notice">'+I("tara")+'<span>'+esc(text)+'</span></div><div class="mt"><strong>Suggested clinician action</strong><p class="muted" style="margin:8px 0 12px">Review the recorded symptoms and session data, then retain or edit the assigned plan. No automatic clinical change is applied.</p>'+b("Review care plan","editPlan","btn small","protocol")+'</div>'}
function protocols(){return title("Care plans","Configure patient-specific exercises, games and session parameters.",b("New patient","addPatient","btn secondary","plus"))+'<div class="grid split"><div class="panel">'+panelHeading("Assigned plans")+'<div class="field"><label for="assignPatient">Select patient</label><select id="assignPatient">'+state.patients.map(x=>'<option value="'+x.id+'" '+(x.id===state.selected?"selected":"")+'>'+esc(x.id==="p1"?state.profile.name:x.name)+'</option>').join("")+'</select></div><div class="exercise">'+thumb("balloon")+'<div><h3>'+esc(currentPlan().game)+'</h3><small>Shoulder abduction · '+currentPlan().sets+' sets × '+currentPlan().reps+' reps</small></div>'+b("Edit","editPlan","btn small")+'</div>'+(state.selected==="p1"?state.additional.map(a=>exerciseRow(a.name,a.description,"reach",b("Remove","removeExtra:"+a.id,"btn secondary small"))).join(""):"")+'<div class="notice mt">'+I("shield")+'<span>Changes to the sample patient’s plan appear in the patient portal. Clinical phase changes require clinician review.</span></div></div><div class="panel">'+panelHeading("Game library") +exerciseRow("Balloon Pop","Reach-based shoulder abduction","balloon",b("Assign","assignGame:Balloon Pop","btn secondary small"))+exerciseRow("Sky Rings","Alternate target-reach experience","ring",b("Assign","assignGame:Sky Rings","btn secondary small"))+exerciseRow("Guided Shoulder Flexion","Illustrated activity, no scoring","reach",b("Add","assignExtra","btn secondary small"))+'</div></div>'}
function clinicProgress(){return title("Clinical analytics","Review experimental movement indicators and session records.",b("Export current patient","export","btn secondary","download"))+'<div class="panel"><div class="panelTop"><h2>Patient analytics</h2><select class="search" id="assignPatient" style="width:200px">'+state.patients.map(x=>'<option value="'+x.id+'" '+(x.id===state.selected?"selected":"")+'>'+esc(x.id==="p1"?state.profile.name:x.name)+'</option>').join("")+'</select></div><div class="grid g2"><div><h3>MQS and fatigue</h3>'+histChart(currentHist(),"quality")+'</div><div><h3>Projected shoulder elevation</h3>'+histChart(currentHist(),"rom")+'</div></div><div class="notice">'+I("info")+'<span>Research-weighted measures: MQS combines ROM, smoothness, trajectory accuracy, control and path efficiency. Touch-only fatigue estimates use observed performance decline and workload when sufficient samples exist; effort and FRS are not measured in this mode. These are experimental estimates and simulated data may be included.</span></div></div><div class="panel mt">'+panelHeading("Latest patient records")+patientTable(state.patients)+'</div>'}
function clinicTara(){return title("Tara clinical support","Review session indicators before changing a care plan.")+'<div class="grid split"><div class="panel">'+panelHeading("Review queue",T(50))+state.patients.map(x=>'<div style="border-top:1px solid var(--line);padding:16px 0"><div class="who"><div class="avatar">'+x.initial+'</div><div><h3>'+esc(x.id==="p1"?state.profile.name:x.name)+'</h3><small>'+esc(x.condition)+'</small></div></div><p class="muted" style="margin:10px 0">'+(x.status==="On track"?"Review the most recent session before any progression.":"Review reported symptoms, adherence and recorded movement before changing the plan.")+'</p>'+b("Open record","patient:"+x.id,"btn secondary small")+'</div>').join("")+'</div><div class="stack"><div class="taraCard">'+T()+'<div><h3>Tara uses session records</h3><p>Tara uses recorded session metrics to flag review needs. It never independently changes treatment.</p></div></div><div class="panel">'+panelHeading("Selected patient")+'<div class="field"><select id="assignPatient">'+state.patients.map(x=>'<option value="'+x.id+'" '+(x.id===state.selected?"selected":"")+'>'+esc(x.id==="p1"?state.profile.name:x.name)+'</option>').join("")+'</select></div><div class="mt">'+recommendation(patient(),currentHist(),currentPlan())+'</div></div></div></div>'}
function chatPage(tara){let isP=role==="patient",x=patient(),chat=tara?state.taraChat:(!isP&&x.id!=="p1"?(state.otherChats[x.id]||[]):state.physChat);return title(tara?"Ask Tara":isP?"Messages with your physiotherapist":"Patient messages",tara?"Ask about your assigned plan or session history.":"Keep care conversations in one place.",!isP?'<select class="search" id="assignPatient" style="width:200px">'+state.patients.map(y=>'<option value="'+y.id+'" '+(y.id===state.selected?"selected":"")+'>'+esc(y.id==="p1"?state.profile.name:y.name)+'</option>').join("")+'</select>':"")+'<div class="grid split"><div class="panel chat"><div class="panelTop"><div class="who">'+(tara?T(44):'<div class="avatar doc">'+(isP?"AS":x.initial)+'</div>')+'<div><h3>'+(tara?"Tara":isP?"Dr. Anika Sharma":esc(x.id==="p1"?state.profile.name:x.name))+'</h3><small>'+(tara?"Rule-based prototype assistant":"Local sample conversation")+'</small></div></div></div><div class="chatlog">'+(chat.length?chat.map(m=>'<div class="bubble '+((isP&&m.from==="patient")||(!isP&&m.from==="doctor")?"me":"other")+'">'+esc(m.text)+'<div style="font-size:10px;opacity:.7;margin-top:6px">'+esc(m.time||"")+'</div></div>').join(""):'<p class="empty">Start a conversation.</p>')+'</div>'+(tara?'<div class="chips">'+["What is today’s plan?","How is my progress?","What is fatigue?","Contact my physio"].map(v=>'<button data-quick="'+v+'">'+v+'</button>').join("")+'</div>':"")+'<form class="chatinput" id="chatForm"><input required autocomplete="off" id="chatMsg" placeholder="'+(tara?"Ask about your recovery workspace":"Write a message…")+'"><button type="submit" class="btn" aria-label="Send">'+I("send")+'</button></form></div><div class="stack"><div class="taraCard">'+T()+'<div><h3>'+(tara?"A companion, not a clinician.":"Your care stays connected.")+'</h3><p>'+(tara?"Tara can explain your assigned plan and session records. For treatment and symptom questions, contact your physiotherapist.":"Sign out and enter the other demo account to view and reply to messages.")+'</p></div></div><div class="panel">'+panelHeading("Recovery details")+'<div class="metricList"><div class="metricline"><span>Condition</span><strong>'+esc(isP?state.profile.condition:x.condition)+'</strong></div><div class="metricline"><span>Phase</span><strong>'+phaseNames[isP?state.plan.phase:currentPlan().phase]+'</strong></div></div><p class="footnote">Messages stay in this browser and are not delivered to a real healthcare provider.</p></div></div></div>'}
function sendChat(text,tara){if(!text.trim())return;let m={from:role==="patient"?"patient":"doctor",text:text.trim(),time:"Just now"};if(tara){state.taraChat.push(m);let s=text.toLowerCase(),L=latest(),pl=state.plan;let response=s.includes("plan")||s.includes("exercise")?"Your sample plan is "+pl.game+" for shoulder abduction: "+pl.sets+" sets, "+pl.reps+" repetitions per set. Open Exercises to see your assigned activity. Only your clinician can change clinical targets.":s.includes("progress")||s.includes("session")?"Your latest record shows "+fmt(L.rom)+"° projected shoulder elevation and "+L.reps+" completed reaches. View Progress for the trend. These are prototype/sample measurements, not a clinical conclusion.":s.includes("fatigue")?"The fatigue indicator combines performance decline, workload and your reported effort. Touch-only sessions do not automatically pause or assess recovery. Use Pause whenever you need to rest. If you feel pain or unusually tired, stop and contact your clinician.":s.includes("physio")||s.includes("pain")||s.includes("hurt")||s.includes("symptom")?"Please contact your physiotherapist in Messages. I can't assess symptoms or provide a new treatment plan. If symptoms are severe or sudden, seek appropriate medical care.":"I can help you find today’s assigned game, explain your progress record, or navigate to messages. For advice about your condition, ask your care team.";state.taraChat.push({from:"tara",text:response,time:"Now"})}else if(role==="clinician"&&state.selected!=="p1"){(state.otherChats[state.selected]||=[]).push(m)}else state.physChat.push(m);save();render()}
// Research-inspired metrics. Camera features are projected 2D estimates, not a medical assessment.
const weights=[.35,.20,.15,.10,.10,.10],floors=[20,20,100,.25,.5,10];
function scoreMovement(f){let R=clamp(f.rom/Math.max(5,f.targetRom)),S=clamp(1-f.jerk/5000),T=clamp(1-f.error),V=f.velocity<30?clamp(f.velocity/30):f.velocity<=90?1:clamp((180-f.velocity)/90),E=clamp(f.efficiency);return 100*(.25*R+.25*S+.20*T+.15*V+.15*E)}
const vector=f=>[f.mqs,f.velocity,f.jerk,f.reaction,f.duration,f.rom];
function decline(f,base){const v=vector(f),bv=vector(base);return weights.reduce((sum,w,i)=>sum+w*clamp(([2,3,4].includes(i)?v[i]-bv[i]:bv[i]-v[i])/Math.max(Math.abs(bv[i]),floors[i])),0)}
function median(a){let b=a.slice().sort((a,b)=>a-b);return b[Math.floor(b.length/2)]||0}
function baseline(arr){const ks=["mqs","velocity","jerk","reaction","duration","rom"];return Object.fromEntries(ks.map(k=>[k,median(arr.map(x=>x[k]))]))}
function newSession(mode){
 const pl=clone(state.plan);
 return {mode,plan:pl,set:0,rep:0,done:0,total:pl.sets*pl.reps,features:[],fatigueHistory:[],baselineByTarget:{},deteriorations:[],workload:0,rpe:null,frs:null,rests:0,stage:"ready",target:{x:state.profile.side==="Left"?28:72,y:55},targetAngle:pl.target,started:performance.now(),trace:[],restingAngle:0,armLength:0,targetAt:performance.now(),lastFrame:0,reason:"",stream:null,pose:null,raf:null,timer:null,loadToken:0,firstPose:true,hitAt:0,lastArm:null};
}
function sessionScreen(){return title("Shoulder recovery session","Follow the assigned movement at a comfortable pace.",b("Exit session","exit","btn secondary"))+'<div class="gameShell"><div class="gameTop"><div><h2>'+esc(session?.plan.game||state.plan.game)+'</h2><small id="gameStatus">Ready to begin</small></div><div class="statusbar"><span class="badge neutral" id="modeBadge">Choose mode</span><button class="close" data-action="pause" aria-label="Pause">'+I("pause")+'</button></div></div><div class="gameStage" id="gameStage"><canvas class="gameBg" width="480" height="270" data-art="game"></canvas><video id="camera" autoplay muted playsinline hidden></video><canvas class="track" id="tracking" width="960" height="540"></canvas><div class="gamePrompt" id="gamePrompt">Your movement is the game.</div><button class="balloon" id="target" data-action="popTarget" aria-label="Pop simulated balloon" style="display:none"></button><div id="gameOverlay" class="gameOverlay"><div class="inner">'+T(64)+'<h2>Let’s play.</h2><p>Touch balloons with your wrist using camera mode, or tap them in simulation.</p><div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap">'+b("Use my camera","cameraStart","btn","video")+b("Play simulation","demoStart","btn secondary","game")+'</div><p class="footnote" style="margin:12px 0 0">If camera access is blocked, <a href="' + esc(SITE_CAMERA_URL) + '" target="_blank" rel="noopener noreferrer">open in a separate browser tab</a>. Camera mode requires internet access.</p></div></div></div><div class="gameFooter"><div><small id="setLabel">Set 1 of '+state.plan.sets+'</small><div class="reps" id="repDots" style="margin-top:7px"></div></div><div class="statusbar">'+b("Stop / report discomfort","stopGame","btn secondary small","heart")+'</div></div></div><div class="notice mt">'+I("shield")+'<span>Touch-only practice: no form or angle checks. Stay within your clinician-approved movement limits, pause when needed, and stop if you feel discomfort.</span></div>'}
function startGame(){if(!state.plan.enabled){toast("Your plan is paused. Please contact your clinician.");return}session=newSession(null);page="session";render();window.scrollTo(0,0)}
function mountGame(){if(!session)return;updateDots();if(session.plan.game==="Sky Rings")$("#target").classList.add("ring")}
function updateDots(){if(!session||!$("#repDots"))return;$("#setLabel").textContent="Set "+Math.min(session.set+1,session.plan.sets)+" of "+session.plan.sets;$("#repDots").innerHTML=Array.from({length:session.plan.reps},(_,i)=>'<span class="repdot '+(i<session.rep?"filled":"")+'"></span>').join("");$("#gameStatus").textContent=session.stage==="play"?session.done+" / "+session.total+" balloons popped":session.stage==="paused"?"Paused":"Ready to play"}
function overlay(html){let el=$("#gameOverlay");if(el){el.style.display=html?"grid":"none";if(html){el.innerHTML='<div class="inner">'+html+'</div>';drawArt()}}}
function prompt(t){if($("#gamePrompt"))$("#gamePrompt").textContent=t}
function showTarget(){
 const s=session,el=$("#target");if(!s||!el)return;
 const active=s.stage==="play";el.style.display=active?"block":"none";
 el.style.left=s.target.x+"%";el.style.top=s.target.y+"%";
 // A camera target is visual only. Avoid disabled-button opacity and keep its hit box stable.
 el.disabled=false;el.style.pointerEvents=s.mode==="camera"?"none":"auto";
 el.tabIndex=s.mode==="camera"?-1:0;
 el.setAttribute?.("aria-label",s.mode==="camera"?"Balloon target":"Pop simulated balloon");
}
function sampleTarget(){
 const s=session,positions=[[72,52],[86,66],[63,73],[80,39],[60,49],[85,49],[69,68],[57,40]];
 const point=positions[s.done%positions.length];
 s.target={x:state.profile.side==="Left"?100-point[0]:point[0],y:point[1]};
 s.targetAt=performance.now();s.trace=[];showTarget();
}
// Use actual CSS-pixel geometry, rather than a different fixed canvas radius.
function stageGeometry(){
 const stage=$("#gameStage"),target=$("#target");if(!stage||!target)return null;
 const rect=stage.getBoundingClientRect(),bw=target.offsetWidth||76,bh=target.offsetHeight||96;
 if(rect.width<=0||rect.height<=0)return null;
 return {rect,w:rect.width,h:rect.height,bw,bh};
}
function targetContains(wrist,targetRect,stageRect){
 const x=stageRect.left+wrist.x*stageRect.width,y=stageRect.top+wrist.y*stageRect.height;
 const rx=targetRect.width/2+7,ry=targetRect.height/2+7;
 return rx>0&&ry>0&&((x-(targetRect.left+targetRect.width/2))/rx)**2+((y-(targetRect.top+targetRect.height/2))/ry)**2<=1;
}
// Target placement is advisory only: use the plan angle range when possible,
// keep the target stationary between pops, and clamp it fully inside the screen.
function placeCameraTarget(s,arm){
 const g=stageGeometry();if(!g)return;
 const {w,h,bw,bh}=g,wx=arm.wrist.x*w,wy=arm.wrist.y*h,mx=Math.min(w/2,bw/2+10),my=Math.min(h/2,bh/2+12);
 const bottom=Math.max(my,h-bh/2-20);
 const fit=(x,y)=>({x:clamp(x,mx,Math.max(mx,w-mx)),y:clamp(y,my,bottom)});
 const candidates=[];
 if(arm.shoulder&&arm.elbow){
  const sh=arm.shoulder,el=arm.elbow,sx=sh.x*w,sy=sh.y*h;
  const len=Math.hypot((sh.x-el.x)*w,(sh.y-el.y)*h)+Math.hypot((el.x-arm.wrist.x)*w,(el.y-arm.wrist.y)*h);
  const reach=clamp(len,Math.min(w,h)*.14,Math.min(w,h)*.68),dir=arm.side==="Left"?-1:1;
  const min=clamp(Number(s.plan.min)||0,0,179),max=clamp(Number(s.plan.max)||90,min,179),pref=clamp(Number(s.plan.target)||45,min,max);
  const angles=[pref,min+(max-min)*.2,min+(max-min)*.8,(min+max)/2,max,min];
  for(let i=0;i<angles.length;i++){
   const a=angles[(i+s.done)%angles.length]*Math.PI/180;
   for(const radius of [.86,.68,.96,.50]){
    candidates.push(fit(sx+dir*reach*radius*Math.sin(a),sy+reach*radius*Math.cos(a)));
   }
  }
 }
 // If the arm is partly out of view, prefer a nearby on-screen target rather than hiding the game.
 const dx=Math.max(bw*.95,w*.12),dy=Math.max(bh*.95,h*.15);
 for(const [ox,oy] of [[dx,0],[-dx,0],[0,-dy],[0,dy],[dx,-dy],[-dx,-dy],[dx,dy],[-dx,dy]])candidates.push(fit(wx+ox,wy+oy));
 // A new target must not overlap the current wrist, otherwise one contact could score repeatedly.
 const distance=p=>Math.hypot((p.x-wx)/(bw/2+7),(p.y-wy)/(bh/2+7));
 let next=candidates.find(p=>distance(p)>1.32);
 if(!next)next=candidates.reduce((best,p)=>distance(p)>distance(best)?p:best,fit(w*.5,h*.5));
 s.target={x:next.x/w*100,y:next.y/h*100};
 s.targetAt=performance.now();s.trace=[];showTarget();
}
function beginMode(mode){let s=session;if(!s)return;s.mode=mode;$("#modeBadge").textContent=mode==="demo"?"Simulation · no camera":"Wrist contact · camera";if(mode==="camera")launchCamera();else beginPlaying()}
const POSE_VERSION="0.10.21";
const POSE_CDNS=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@"+POSE_VERSION,"https://unpkg.com/@mediapipe/tasks-vision@"+POSE_VERSION];
const POSE_MODEL="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";
const SITE_CAMERA_URL=window.location.origin+window.location.pathname;
function cameraOpenLink(){return '<a class="btn secondary" href="'+esc(SITE_CAMERA_URL)+'" target="_blank" rel="noopener noreferrer">Open in browser</a>'}
function cameraFailure(s,stage,e){
 if(session!==s)return;
 cleanupCamera(s);s.stage="ready";if($("#modeBadge"))$("#modeBadge").textContent="Camera not connected";
 const name=e?.name||"Error";
 let heading="Camera unavailable",message="Please check your camera and try again.";
 if(stage==="policy"){heading="Camera access is blocked in this view";message="Open RehabTara in its own browser tab, then allow camera access when prompted."}
 else if(stage==="unsupported"){heading="Camera not supported";message="Open the secure RehabTara page in a recent version of Chrome, Edge or Firefox."}
 else if(stage==="camera"){
  if(name==="NotAllowedError"||name==="SecurityError"){heading="Camera permission is blocked";message="Use the camera or site settings icon beside the browser address, allow camera access for RehabTara, then select Try camera again. If this is an embedded preview, open the separate browser tab."}
  else if(name==="NotFoundError"||name==="DevicesNotFoundError"){heading="No camera found";message="Connect or enable your webcam and check your operating system’s camera privacy settings."}
  else if(name==="NotReadableError"||name==="TrackStartError"||name==="AbortError"){heading="Camera is busy or unavailable";message="Close other apps using your webcam and make sure camera access is enabled in your operating system."}
  else{message="Check your webcam, browser permissions, and operating system camera settings."}
 }else if(stage==="video"){heading="Camera connected, but video could not start";message="Try again after closing other apps using your webcam."}
 else if(stage==="model"){heading="Camera works, but motion tracking did not load";message="The MediaPipe runtime or model could not be downloaded. Check your internet connection and open RehabTara in a separate browser tab. You can retry without refreshing."}
 console.warn("RehabTara camera initialization:",stage,name,e?.message||"");
 overlay(T(56)+'<h2>'+heading+'</h2><p>'+message+'</p><div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap">'+b("Try camera again","cameraStart","btn","video")+cameraOpenLink()+b("Play simulation","demoStart","btn secondary","game")+'</div>');
}
function cameraPolicyBlocked(){
 let policy=document.permissionsPolicy||document.featurePolicy;
 try{return !!policy&&typeof policy.allowsFeature==="function"&&!policy.allowsFeature("camera")}catch(e){return false}
}
function cameraActive(s,token){return session===s&&s.mode==="camera"&&s.loadToken===token}
function timed(p,ms,message){let id;return Promise.race([p,new Promise((_,reject)=>{id=setTimeout(()=>reject(new Error(message)),ms)})]).finally(()=>clearTimeout(id))}
async function loadPose(s,token){
 let error;
 for(let i=0;i<POSE_CDNS.length;i++){
  if(!cameraActive(s,token))throw new Error("Camera setup cancelled");
  const base=POSE_CDNS[i];
  overlay('<h2>Loading motion tracking…</h2><p>Camera connected. '+(i?"Trying an alternative model server.":"Preparing MediaPipe pose detection.")+' Keep this tab open.</p>'+b("Cancel and simulate","demoStart","btn secondary"));
  let promise;
  try{
   const mp=await timed(import(base+"/vision_bundle.mjs"),18000,"Pose module download timed out");
   if(!cameraActive(s,token))throw new Error("Camera setup cancelled");
   const files=await timed(mp.FilesetResolver.forVisionTasks(base+"/wasm"),12000,"Vision runtime initialization timed out");
   if(!cameraActive(s,token))throw new Error("Camera setup cancelled");
   promise=mp.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:POSE_MODEL,delegate:"CPU"},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6,minTrackingConfidence:.6});
   const model=await timed(promise,30000,"Pose model loading timed out");
   if(!cameraActive(s,token)){model.close();throw new Error("Camera setup cancelled")}
   return model;
  }catch(e){error=e;console.warn("RehabTara pose runtime",base,e?.message);if(promise)promise.then(p=>p.close()).catch(()=>{});}
 }
 throw error||new Error("Pose model unavailable");
}
async function launchCamera(){
 const s=session;if(!s)return;
 cleanupCamera(s);const token=++s.loadToken;s.stage="loading";
 if(cameraPolicyBlocked()){cameraFailure(s,"policy",new Error("Camera disabled by browser permissions policy"));return}
 if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){cameraFailure(s,"unsupported",new Error("Secure camera API unavailable"));return}
 overlay('<h2>Connecting camera…</h2><p>Allow camera access when the browser asks. Your camera stays on this device.</p>'+b("Cancel and simulate","demoStart","btn secondary"));
 let stage="camera";
 try{
  let stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"user"},width:{ideal:960},height:{ideal:540}},audio:false});
  if(!cameraActive(s,token)){stream.getTracks().forEach(t=>t.stop());return}
  s.stream=stream;stage="video";let video=$("#camera");video.srcObject=stream;video.hidden=false;await timed(video.play(),12000,"Video playback timed out");
  if(!cameraActive(s,token))return;
  stage="model";s.pose=await loadPose(s,token);
  if(!cameraActive(s,token)){s.pose?.close();s.pose=null;return}
  beginPlaying();cameraLoop();
 }catch(e){if(!cameraActive(s,token))return;cameraFailure(s,stage,e)}
}
function beginPlaying(){const s=session;s.stage="play";s.targetAt=performance.now();s.trace=[];s.firstPose=true;overlay(null);prompt(s.mode==="demo"?"Tap a balloon to pop it.":"Touch the balloon with your wrist.");sampleTarget();showTarget();updateDots()}
function demoFeature(probe=false){const s=session,d=s.done,declineValue=probe?0:Math.max(0,d-3);const baselineAngle=s.plan.target;const f={rom:Math.max(1,baselineAngle-(probe?0:d%3)),targetRom:baselineAngle,jerk:probe?180:200+declineValue*120,velocity:probe?54:Math.max(18,58-declineValue*4),error:probe?.035:.05+declineValue*.015,efficiency:probe?.94:Math.max(.55,.95-declineValue*.035),reaction:probe?.65:.65+.08*declineValue,duration:probe?2.1:2.1+.22*declineValue};f.mqs=scoreMovement(f);return f}
function calculateFatigue(f){const s=session;let D=clamp((s.targetAngle/85+1)/2),key=Math.round(s.targetAngle/10)*10+"-"+(D<.4?"easy":D<.7?"moderate":"challenging"),a=s.baselineByTarget[key]||=[];if(a.length<3&&s.workload*100<=45&&s.rpe<=3)a.push(f);s.baselineByTarget[key]=a;let P=a.length?clamp(decline(f,baseline(a))/.4):0;s.deteriorations.push(P);s.workload=clamp(s.workload+f.duration*(.5+D)/90);let F=100*(.55*mean(s.deteriorations.slice(-5))+.25*s.workload)/.80;return F}
function burst(){let x=session.target.x,y=session.target.y;const el=document.createElement("span");el.className="popFx";el.textContent="✦";el.style.left=x+"%";el.style.top=y+"%";$("#gameStage")?.append(el);setTimeout(()=>el.remove(),700)}
function onRep(f){
 const s=session;if(!s||s.stage!=="play")return;
 // Counts are independent of motion quality, angles, hold time, or fatigue.
 const value=f||{rom:null,mqs:null,duration:null};s.features.push(value);
 if(Number.isFinite(value.mqs)&&Number.isFinite(value.duration))s.fatigueHistory.push(calculateFatigue(value));
 s.done++;s.rep++;burst();
 if(s.done>=s.total){finish(true);return}
 if(s.rep>=s.plan.reps){s.set++;s.rep=0}
 s.trace=[];s.targetAt=performance.now();
 if(s.mode==="demo")sampleTarget();else if(s.lastArm)placeCameraTarget(s,s.lastArm);else sampleTarget();
 prompt(s.mode==="demo"?"Tap the next balloon.":"Touch the next balloon with your wrist.");
 showTarget();updateDots();
}
function cleanupCamera(s){s.loadToken=(s.loadToken||0)+1;if(s.raf)cancelAnimationFrame(s.raf);if(s.stream)s.stream.getTracks().forEach(t=>t.stop());s.stream=null;if(s.pose)try{s.pose.close()}catch(e){}s.pose=null;if($("#camera")){$("#camera").srcObject=null;$("#camera").hidden=true}}
function stopSession(saveResult=false){if(!session)return;if(saveResult){finish(false);return}const s=session;session=null;cleanupCamera(s);if(s.timer)clearInterval(s.timer)}
function finish(complete){
 if(!session)return;const s=session;cleanupCamera(s);if(s.timer)clearInterval(s.timer);
 const f=s.features,angles=f.map(x=>x.rom).filter(Number.isFinite),quality=f.map(x=>x.mqs).filter(Number.isFinite);
 const h={day:today(),rom:angles.length?Math.max(...angles):null,mqs:quality.length?mean(quality):null,fatigue:s.fatigueHistory.length?s.fatigueHistory.at(-1):null,frs:null,reps:s.done,total:s.total,mode:s.mode==="camera"?"camera":"simulation",touchOnly:true,measuredReps:quality.length,rests:s.rests,reason:s.reason,features:f};
 state.history.push(h);state.patients[0].mqs=h.mqs;state.patients[0].status="Review";save();session=null;reportIdx=state.history.length-1;page="report";render();window.scrollTo(0,0);
}
function angle(a,b,c){let v=[a.x-b.x,a.y-b.y],w=[c.x-b.x,c.y-b.y],d=Math.hypot(...v)*Math.hypot(...w);return d>0?Math.acos(clamp((v[0]*w[0]+v[1]*w[1])/d,-1,1))*180/Math.PI:0}
function extract(trace,s){let t=trace;if(t.length<4)return null;let a=t[0],z=t.at(-1),duration=Math.max(.08,(z.t-a.t)/1000),ref= Math.max(1,s.armLength),path=0,error=0,dx=z.x-a.x,dy=z.y-a.y,disp=Math.hypot(dx,dy);for(let i=1;i<t.length;i++){path+=Math.hypot(t[i].x-t[i-1].x,t[i].y-t[i-1].y);error+=Math.abs(dy*(t[i].x-a.x)-dx*(t[i].y-a.y))/Math.max(1,disp)/ref}let count=Math.max(5,Math.round(duration*30)),raw=Array.from({length:count},(_,i)=>{let tt=a.t+(z.t-a.t)*i/(count-1),j=t.findIndex(p=>p.t>=tt);if(j<=0)return t[0].angle;let p=t[j-1],q=t[j],r=(tt-p.t)/Math.max(1,q.t-p.t);return p.angle+(q.angle-p.angle)*r});let smooth=raw.map((v,i)=>mean(raw.slice(Math.max(0,i-2),i+3))),dt=duration/(count-1),vel=smooth.slice(1).map((v,i)=>(v-smooth[i])/dt),acc=vel.slice(1).map((v,i)=>(v-vel[i])/dt),jerk=acc.slice(1).map((v,i)=>(v-acc[i])/dt);let peak=Math.max(...raw),start=s.restingAngle||0,rom=Math.max(0,peak-start);let f={rom,targetRom:Math.max(5,s.targetAngle-start),jerk:Math.sqrt(mean(jerk.map(x=>x*x))),velocity:Math.max(...vel.map(Math.abs)),error:error/Math.max(1,t.length-1),efficiency:disp/Math.max(1,path),reaction:Math.max(0,(a.t-s.targetAt)/1000),duration};f.mqs=scoreMovement(f);return f}
function trackedArm(lm,side){
 const ids=side==="Left"?[11,13,15]:[12,14,16];
 const convert=i=>{
  const p=lm[i];if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||(p.visibility??1)<.35)return null;
  return {x:1-p.x,y:p.y};
 };
 const wrist=convert(ids[2]);if(!wrist)return null;
 return {side,wrist,shoulder:convert(ids[0]),elbow:convert(ids[1])};
}
function drawTrackedArm(ctx,can,arm,hit){
 const q=p=>({x:p.x*can.width,y:p.y*can.height});
 const sh=arm.shoulder&&q(arm.shoulder),el=arm.elbow&&q(arm.elbow),wr=q(arm.wrist);
 ctx.strokeStyle="#baffde";ctx.shadowColor="#35efac";ctx.shadowBlur=12;ctx.lineWidth=5;
 ctx.beginPath();if(sh&&el){ctx.moveTo(sh.x,sh.y);ctx.lineTo(el.x,el.y)}
 if(el){ctx.moveTo(el.x,el.y);ctx.lineTo(wr.x,wr.y)}ctx.stroke();ctx.shadowBlur=0;
 for(const p of [sh,el,wr].filter(Boolean)){
  ctx.fillStyle="#f1fff7";ctx.beginPath();ctx.arc(p.x,p.y,9,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=p===wr&&hit?"#13ef65":"#36cdb8";ctx.beginPath();ctx.arc(p.x,p.y,6,0,Math.PI*2);ctx.fill();
 }
}
function cameraFeature(s,arm,can,now){
 // Metrics describe the attempt when enough landmarks are available. They are never hit conditions.
 if(!arm.shoulder||!arm.elbow)return;
 const p=q=>({x:q.x*can.width,y:q.y*can.height}),sh=p(arm.shoulder),el=p(arm.elbow),wr=p(arm.wrist);
 const a=angle({x:sh.x,y:sh.y+100},sh,el),len=Math.hypot(el.x-sh.x,el.y-sh.y)+Math.hypot(wr.x-el.x,wr.y-el.y);
 if(!Number.isFinite(a)||!Number.isFinite(len)||len<1)return;
 s.armLength=len;s.trace.push({x:wr.x,y:wr.y,angle:a,t:now});
 if(s.trace.length>450)s.trace.shift();
}
function cameraLoop(){
 const s=session;if(!s||s.mode!=="camera"||!s.pose)return;
 const video=$("#camera"),can=$("#tracking"),ctx=can.getContext("2d");
 if(video.readyState>=2&&performance.now()-s.lastFrame>30){
  const now=performance.now();s.lastFrame=now;
  try{
   const result=s.pose.detectForVideo(video,now),lm=result.landmarks?.[0];
   ctx.clearRect(0,0,can.width,can.height);
   if(lm){
    const sides=state.profile.side==="Both"?["Right","Left"]:[state.profile.side==="Left"?"Left":"Right"];
    const arms=sides.map(side=>trackedArm(lm,side)).filter(Boolean);
    const g=stageGeometry();
    if(arms.length&&g){
     const target=$("#target");
     let arm=arms[0];
     // When both arms are assigned allow either wrist to hit.
     let rect=target.getBoundingClientRect();
     // Honor a touch even on the very first detected frame. Otherwise set a reachable initial target.
     if(s.stage==="play"&&s.firstPose){
      s.firstPose=false;
      if(!arms.some(a=>targetContains(a.wrist,rect,g.rect)))placeCameraTarget(s,arm);
      rect=target.getBoundingClientRect();
     }
     const contact=s.stage==="play"&&arms.find(a=>targetContains(a.wrist,rect,g.rect));
     if(contact)arm=contact;
     arms.forEach(a=>drawTrackedArm(ctx,can,a,a===contact||now-s.hitAt<180));
     if(s.stage==="play"){
      if(s.lastArm&&s.lastArm.side!==arm.side)s.trace=[];
      s.lastArm=arm;cameraFeature(s,arm,can,now);
      if(contact){
       s.hitAt=now;
       let f=null;try{f=extract(s.trace,s)}catch(e){console.warn("Optional movement estimate unavailable",e)}
       if(!f&&s.trace.length){f={rom:Math.max(...s.trace.map(p=>p.angle)),mqs:null,duration:null}}
       onRep(f);
      }
     }
    }
   }
   // Landmark loss never hides, moves, or resets the target.
  }catch(e){console.warn("Pose frame unavailable",e)}
 }
 if(session===s&&s.pose)s.raf=requestAnimationFrame(cameraLoop);
}
// Original pixel illustrations, rendered at low resolution for a crisp game-like appearance.
function pix(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const sprite=[
".......YY.......","......YYYY......","...Y.YYYYYY.Y...","...YYYYYYYYYY...","....YYYYYYYY....","..YYYYYYYYYYYY..",".YYYYYYYYYYYYYY.","YYYYWWYYYYWWYYYY","YYYYWKYYYYKWYYYY","YYYYYYYYYYYYYYYY",".YYYYPPYYPPYYYY.","..YYYYYYYYYYYY..","...DGGGGGGGGD...","....GGGGGGGG....","....GGGGGGGG....","...DD......DD..."];
function mascot(ctx,x,y,s=2){const colors={Y:"#F9D778",W:"#fff9dd",K:"#254431",P:"#e9a074",G:"#4e9a62",D:"#296441"};sprite.forEach((r,j)=>[...r].forEach((c,i)=>{if(colors[c])pix(ctx,x+i*s,y+j*s,s,s,colors[c])}));}
function balloonArt(c,x,y,s=1,col="#edaa74"){const a=["...XXXXX...","..XXXXXXX..",".XXXXXXXXX.","XXXXXXXXXXX","XXXXXXXXXXX","XXXXXXXXXXX",".XXXXXXXXX.","..XXXXXXX..","...XXXXX...","....XXX....",".....X.....","....XXX....",".....X.....",".....X....."];a.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==="X")pix(c,x+i*s,y+j*s,s,s,col)}));pix(c,x+2*s,y+2*s,2*s,3*s,"#fff3ce");pix(c,x+8*s,y+4*s,s,4*s,"#c47b52")}
function tree(c,x,y,s=1){pix(c,x+5*s,y+8*s,3*s,13*s,"#7f7047");pix(c,x+2*s,y+4*s,9*s,9*s,"#6ca25e");pix(c,x,y+6*s,14*s,6*s,"#6ca25e");pix(c,x+4*s,y,6*s,5*s,"#4b8b53");pix(c,x+2*s,y+3*s,4*s,4*s,"#87b976");pix(c,x+10*s,y+7*s,3*s,4*s,"#4b8b53")}
function star(c,x,y,s=1){pix(c,x+s,y,s,s*3,"#f9e7aa");pix(c,x,y+s,s*3,s,"#f9e7aa")}
function landscape(c,w,h,variant){pix(c,0,0,w,h,"#cde6cb");for(let i=0;i<5;i++){let x=(i*53+11)%(w+25)-12,y=8+(i*9)%23;pix(c,x,y,22,4,"#edf6e5");pix(c,x+5,y-3,12,5,"#edf6e5");pix(c,x+4,y+4,13,2,"#edf6e5")}pix(c,w-25,8,15,15,"#f5e7ab");for(let x=0;x<w;x+=8){let a=Math.round((Math.sin(x*.045)+1)*8);pix(c,x,h-34-a,8,35+a,"#aacd9c");let b=Math.round((Math.cos(x*.061)+1)*10);pix(c,x,h-21-b,8,22+b,"#87bc80")}pix(c,0,h-16,w,16,"#6da66b");pix(c,0,h-16,w,3,"#a1ca86");for(let i=0;i<12;i++){let x=(i*31+7)%w,y=h-6-(i*3)%9;pix(c,x,y,2,2,i%2?"#b8d498":"#ebedb1")}if(variant!=="game"){tree(c,w-24,h-43,1.2);tree(c,w-54,h-38,.8)}}
function person(c,x,y,pose=.7,s=1.5){let skin="#dca17b",pants="#526e64",shirt="#4a986c",hair="#334f3d";pix(c,x-5*s,y-16*s,10*s,10*s,skin);pix(c,x-5*s,y-18*s,10*s,4*s,hair);pix(c,x-7*s,y-6*s,14*s,17*s,shirt);pix(c,x-6*s,y+10*s,5*s,14*s,pants);pix(c,x+1*s,y+10*s,5*s,14*s,pants);pix(c,x-8*s,y+24*s,7*s,3*s,"#315447");pix(c,x+1*s,y+24*s,7*s,3*s,"#315447");c.strokeStyle=skin;c.lineWidth=4*s;c.lineCap="square";c.beginPath();c.moveTo(x-7*s,y-3*s);c.lineTo(x-10*s,y+8*s);c.stroke();let a=pose*Math.PI/2;let tx=x+7*s+Math.sin(a)*21*s,ty=y-3*s+Math.cos(a)*21*s;c.beginPath();c.moveTo(x+7*s,y-3*s);c.lineTo(tx,ty);c.stroke();return {x:tx,y:ty}}
function drawArt(){document.querySelectorAll("canvas[data-art]").forEach(el=>{let type=el.dataset.art;if(type==="animated")return;let c=el.getContext("2d"),W=el.width,H=el.height;if(type==="tara"){c.clearRect(0,0,W,H);mascot(c,8,7,3);return}let w=Math.round(W/2),h=Math.round(H/2),off=document.createElement("canvas");off.width=w;off.height=h;let a=off.getContext("2d");a.imageSmoothingEnabled=false;if(["garden","welcome","celebrate","clinic","game"].includes(type)){landscape(a,w,h,type);if(type!=="game"){let cx=type==="welcome"?w*.48:w*.68,cy=type==="welcome"?h*.47:h*.5,ss=type==="welcome"?4:2.4;mascot(a,cx-8*ss,cy-8*ss,ss);balloonArt(a,cx+22,cy-30,1.7,"#e9a06a");balloonArt(a,cx-34,cy-20,1.3,"#f5c96a");for(let i=0;i<5;i++)star(a,cx-30+(i*19)%63,cy-36+(i*13)%55,1.6);if(type==="clinic"){pix(a,15,h-52,38,30,"#fbfdf7");pix(a,17,h-50,34,17,"#bce0b6");pix(a,27,h-28,14,6,"#428157");pix(a,32,h-48,4,13,"#40895f");pix(a,27,h-43,14,4,"#40895f")}}}
else {pix(a,0,0,w,h,"#e0efda");pix(a,0,h-6,w,6,"#a9d099");if(type==="balloon"){balloonArt(a,w*.38,h*.13,Math.min(w,h)/19,"#ecaa70");star(a,w*.2,h*.28,2)}else if(type==="ring"){a.strokeStyle="#eeb957";a.lineWidth=6;a.beginPath();a.arc(w*.5,h*.47,Math.min(w,h)*.27,0,Math.PI*2);a.stroke()}else if(type==="reach"){person(a,w*.43,h*.4,.95,Math.min(w,h)/42);star(a,w*.73,h*.27,1.5)}}
c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;c.drawImage(off,0,0,W,H)})}
function drawCharts(){document.querySelectorAll("canvas[data-chart]").forEach(el=>{let hist=[];try{hist=JSON.parse(el.dataset.hist)}catch(e){}const width=Math.max(260,el.clientWidth),height=180,dpr=Math.min(devicePixelRatio||1,2);el.width=width*dpr;el.height=height*dpr;let c=el.getContext("2d");c.scale(dpr,dpr);let l=37,r=width-30,top=10,bot=height-26,quality=el.dataset.chart==="quality",max=quality?100:Math.max(80,Math.ceil(Math.max(...hist.map(x=>x.rom),0)/20)*20);c.font="11px system-ui";c.fillStyle="#829286";c.strokeStyle="#e7eee4";for(let i=0;i<=4;i++){let v=max*i/4,y=bot-(bot-top)*i/4;c.beginPath();c.moveTo(l,y);c.lineTo(r,y);c.stroke();c.fillText(Math.round(v)+(quality?"":"°"),1,y+3)}if(!hist.length){c.fillText("No recorded sessions",l+12,80);return}let a=hist.slice(-10),xs=i=>l+(r-l)*(a.length===1?.5:i/(a.length-1)),ys=v=>bot-clamp(v/max)*(bot-top);const line=(key,col,area)=>{if(area&&a.every(p=>Number.isFinite(p[key]))){let g=c.createLinearGradient(0,top,0,bot);g.addColorStop(0,"#a4d79b55");g.addColorStop(1,"#e8f3e300");c.beginPath();c.moveTo(xs(0),bot);a.forEach((p,i)=>c.lineTo(xs(i),ys(p[key])));c.lineTo(xs(a.length-1),bot);c.closePath();c.fillStyle=g;c.fill()}c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();a.forEach((p,i)=>{if(!Number.isFinite(p[key]))return; if(i&&Number.isFinite(a[i-1][key]))c.lineTo(xs(i),ys(p[key]));else c.moveTo(xs(i),ys(p[key]))});c.stroke();a.forEach((p,i)=>{if(!Number.isFinite(p[key]))return;c.beginPath();c.fillStyle=col;c.arc(xs(i),ys(p[key]),3.5,0,Math.PI*2);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(xs(i),ys(p[key]),1.3,0,Math.PI*2);c.fill()})};line(quality?"mqs":"rom","#219052",true);if(quality)line("fatigue","#d69449",false);c.fillStyle="#829286";c.textAlign="center";a.forEach((p,i)=>{if(a.length<=5||i%2===0||i===a.length-1)c.fillText(String(p.day),xs(i),height-7)})})}
function playVideo(id){let v=videoItems.find(x=>x.id===id)||videoItems[0];modal(v.name,'<video controls autoplay playsinline style="width:100%;border-radius:13px;background:#d4e8cd" src="demo-'+esc(id)+'.mp4"></video><p class="muted mt">Original illustrated product walkthrough. This is not an exercise prescription; follow the movement and dose assigned to you.</p>')}
function editPlan(){let p=currentPlan();modal("Edit care plan",'<form id="planForm" class="stack"><div class="notice">'+I("shield")+'<span>Sample clinician controls. Validate real clinical limits independently before prescribing.</span></div><div class="grid g2 formrow"><div class="field"><label>Clinical phase</label><select name="phase">'+phaseNames.map((x,i)=>'<option value="'+i+'" '+(i===p.phase?"selected":"")+'>'+x+'</option>').join("")+'</select></div><div class="field"><label>Reach game</label><select name="game">'+["Balloon Pop","Sky Rings"].map(x=>'<option '+(p.game===x?"selected":"")+'>'+x+'</option>').join("")+'</select></div>'+[["sets","Sets",p.sets,1,5],["reps","Repetitions per set",p.reps,1,15],["min","Minimum projected angle (°)",p.min,10,105],["max","Maximum projected angle (°)",p.max,10,110],["target","Target angle (°)",p.target,10,110],["hold","Hold duration (seconds)",p.hold,0,5],["rest","Between-set rest (seconds)",p.rest,15,120]].map(([n,l,v,min,max])=>'<div class="field"><label>'+l+'</label><input type="number" name="'+n+'" value="'+v+'" min="'+min+'" max="'+max+'" required></div>').join("")+'</div><div class="field"><label>Clinician notes</label><textarea name="notes" rows="2">'+esc(p.notes)+'</textarea></div><label style="display:flex;gap:10px;align-items:center"><input type="checkbox" name="enabled" '+(p.enabled?"checked":"")+' style="accent-color:var(--green)"> Plan active</label><button class="btn" type="submit">Save patient plan</button></form>')}
function addPatient(){modal("Add sample patient",'<form id="patientForm" class="stack"><div class="notice">'+I("info")+'<span>Use fictional details only in this local prototype.</span></div><div class="field"><label>Patient name</label><input name="name" required maxlength="50" placeholder="Sample patient"></div><div class="grid g2"><div class="field"><label>Condition</label><select name="condition"><option>Frozen shoulder</option><option>Shoulder mobility</option><option>Rotator cuff rehab</option></select></div><div class="field"><label>Affected side</label><select name="side"><option>Right</option><option>Left</option></select></div></div><button class="btn" type="submit">Add to workspace</button></form>')}
function exportReport(){const hist=role==="patient"?state.history:currentHist();const csv=["date,source,completed_reps,assigned_reps,projected_rom,mqs,fatigue_proxy,frs",...hist.map(x=>[x.day,x.mode,x.reps,x.total,fmt(x.rom),fmt(x.mqs),fmt(x.fatigue),x.frs==null?"":fmt(x.frs)].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="RehabTara-session-report.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast("Session report exported. Sample data is labeled in the file.")}
function handleClick(e){let el=e.target.closest("button,[data-patient],[data-action]");if(!el)return;let {action,nav,option,value,patient:p,quick,clinictab}=el.dataset;
if(el.classList.contains("modalBack")&&e.target!==el)return;
if(!signedIn){
 if(action==="loginPatient"||action==="loginClinician"){loginRole=action==="loginPatient"?"patient":"clinician";render();return}
 if(action==="togglePassword"){let f=$("#loginPassword");f.type=f.type==="password"?"text":"password";$("#passwordToggle").textContent=f.type==="password"?"Show":"Hide";return}
 return
}
if(action==="logout"||action==="switch"){signOut();return}
if(option){answers[option]=value;render();return}
if(quick){sendChat(quick,true);return}
if(clinictab){state.clinicTab=clinictab;render();return}
if(p){state.selected=p;save();navTo("patientdetail");return}
if(nav){if(role==="patient"&&!state.onboard&&nav!=="home"){toast("Complete the assessment or explore the sample journey first.");return}if(role==="patient"&&!state.onboard&&nav==="home"){navTo("assessment");return}navTo(nav);return}
if(!action)return;
if(["dismiss","close"].includes(action)){closeModal();return}

if(action==="reset"){modal("Reset workspace?",'<p class="muted">This clears all locally stored sample profiles, plans and session records.</p><div class="actions mt">'+b("Cancel","close","btn secondary")+b("Reset sample data","confirmReset","btn danger")+'</div>');return}
if(action==="confirmReset"){stopSession(false);state=clone(seed);save();role="patient";page="assessment";step=0;answers={...state.profile};closeModal();render();toast("Sample workspace reset.");return}
if(action==="notifications"){modal("Notifications",'<div class="notice">'+I("bell")+'<span>Sample clinic: Your shoulder care plan is available. Check Messages for the care team’s note.</span></div>');return}
if(action==="next"){if(step===0&&!answers.name.trim()){toast("Please enter a first name.");return}if(step<3){step++;render()}else{state.profile={...answers,name:answers.name.trim()||"Alex"};state.onboard=true;state.patients[0].name=state.profile.name;state.patients[0].initial=state.profile.name.slice(0,2).toUpperCase();state.patients[0].condition=state.profile.condition;state.patients[0].side=state.profile.side;state.plan.enabled=answers.condition==="Frozen shoulder"&&answers.side!=="Both"&&answers.pain<7;save();navTo("home");toast(state.plan.enabled?"Your sample clinic plan is ready.":"Your sample record is saved. Plan paused for clinician review.")}return}
if(action==="back"){step=Math.max(0,step-1);render();return}
if(action==="skip"){state.onboard=true;save();navTo("home");return}
if(action==="start"){startGame();return}
if(action==="demoStart"||action==="cameraStart"){if(session)cleanupCamera(session);beginMode(action==="demoStart"?"demo":"camera");return}

if(action==="popTarget"){if(session?.mode==="demo"&&session.stage==="play")onRep(demoFeature());return}

if(action==="pause"){let s=session;if(!s||s.stage!=="play")return;s.stage="paused";s.trace=[];s.rests++;showTarget();overlay(T(58)+'<h2>Paused</h2><p>Rest whenever you need to.</p>'+b("Resume","resume","btn")+b("End session","stopGame","btn secondary"));return}
if(action==="resume"){if(!session||session.stage!=="paused")return;session.stage="play";session.trace=[];session.targetAt=performance.now();overlay(null);showTarget();updateDots();return}
if(action==="exit"||action==="stopGame"){if(!session){navTo("home");return}modal("End this session?",'<p class="muted">You can save completed reaches and return to your dashboard. If you feel discomfort, stop and contact your clinician.</p><div class="actions mt">'+b("Continue","close","btn secondary")+b("Save and end","endConfirm","btn danger")+'</div>');return}
if(action==="endConfirm"){closeModal();if(session&&session.mode){session.reason="Stopped by user";finish(false)}else{stopSession(false);navTo("home")}return}
if(action==="latestReport"){reportIdx=state.history.length-1;navTo("report");return}
if(action.startsWith("report:")){reportIdx=Number(action.split(":")[1]);navTo("report");return}
if(action==="share"){let x=state.history[reportIdx]||latest();state.physChat.push({from:"patient",text:"Shared session recap: "+x.day+" · "+x.reps+"/"+x.total+" reaches · "+fmt(x.rom)+"° projected mobility · "+x.mode+" record.",time:"Just now"});save();toast("Recap added to your local care conversation.");return}
if(action==="export"){exportReport();return}
if(action==="messages"){navTo("messages");return}
if(action==="cmessages"){navTo("cmessages");return}
if(action==="addPatient"){addPatient();return}
if(action==="editPlan"){editPlan();return}
if(action.startsWith("patient:")){state.selected=action.split(":")[1];save();navTo("patientdetail");return}
if(action.startsWith("assignGame:")){let pl=clone(currentPlan());pl.game=action.split(":")[1];if(state.selected==="p1")state.plan=pl;else state.otherPlans[state.selected]=pl;save();render();toast("Game assigned to selected patient.");return}
if(action==="assignExtra"){if(state.selected!=="p1"){toast("Illustrated activity assignment is available for the sample patient.");return}if(!state.additional.length)state.additional.push({id:"flex",name:"Guided Shoulder Flexion",description:"Illustrated preview · clinician review required"});save();render();toast("Activity added to the patient plan.");return}
if(action.startsWith("removeExtra:")){state.additional=state.additional.filter(x=>x.id!==action.split(":")[1]);save();render();toast("Activity removed.");return}
if(action.startsWith("extra:")){playVideo("flexion");return}
if(action.startsWith("video:")){playVideo(action.split(":")[1]);return}
if(["home","roadmap","exercises","progress","tara","patients","protocols","clinic","ctara","cprogress","cmessages"].includes(action)){navTo(action);return}
if(action==="road"){navTo("roadmap");return}
}
document.addEventListener("click",handleClick);
document.addEventListener("input",e=>{let k=e.target.dataset.assess;if(k){answers[k]=k==="pain"?Number(e.target.value):e.target.value;if(k==="pain"&&$("#painValue"))$("#painValue").textContent=answers[k]+" / 10"}if(e.target.id==="rpeInput"&&session){session.rpe=Number(e.target.value);$("#rpeValue").textContent=session.rpe+"/10"}if(e.target.id==="patientSearch"){let s=e.target.value.toLowerCase();$("#patientRows").innerHTML=patientTable(state.patients.filter(x=>(state.clinicTab!=="review"||x.status!=="On track")&&((x.id==="p1"?state.profile.name:x.name)+" "+x.condition).toLowerCase().includes(s)))}})
document.addEventListener("change",e=>{if(e.target.id==="assignPatient"){state.selected=e.target.value;save();render()}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="loginForm"){signIn();return}if(!signedIn)return;if(e.target.id==="chatForm"){sendChat($("#chatMsg").value,page==="tara");return}if(e.target.id==="planForm"){let f=new FormData(e.target),p={};for(let k of ["phase","sets","reps","min","max","target","hold","rest"])p[k]=Number(f.get(k));p.game=f.get("game");p.notes=f.get("notes");p.enabled=f.has("enabled");if(p.min>p.max||p.target<p.min||p.target>p.max){toast("Target must be inside the assigned angle range.");return}if(state.selected==="p1")state.plan=p;else state.otherPlans[state.selected]=p;patient().phase=p.phase;save();closeModal();render();toast("Care plan saved. Patient portal updated.");return}if(e.target.id==="patientForm"){let f=new FormData(e.target),n=f.get("name").trim();if(!n)return;let id="p"+Date.now();state.patients.push({id,name:n,initial:n.split(" ").map(s=>s[0]).join("").slice(0,2),condition:f.get("condition"),side:f.get("side"),phase:0,adherence:0,mqs:0,status:"Review"});state.otherPlans[id]={...defaultPlan,enabled:false,phase:0};state.selected=id;save();closeModal();navTo("patientdetail");toast("Sample patient created.")}});
window.addEventListener("resize",()=>{drawCharts();if(session)showTarget()});
window.addEventListener("beforeunload",()=>{if(session)cleanupCamera(session)});
render();
