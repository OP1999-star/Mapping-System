const TEACHERS = [
  {name:"Mrs. Mervic M. Mandap",dept:"SHS",sched:[
    ["Monday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Tuesday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Wednesday","1st Sub","10:00","11:30","Statistics","Gr 11-STEM","203","2nd Sub","10:00","11:30","Statistics","Gr 11-STEM","203"],
    ["Thursday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203", "2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"],
    ["Friday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203","2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"]]},
  {name:"Mrs. Mervic M. Mandap",dept:"SHS",sched:[
    ["Monday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Tuesday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Wednesday","1st Sub","10:00","11:30","Statistics","Gr 11-STEM","203","2nd Sub","10:00","11:30","Statistics","Gr 11-STEM","203"],
    ["Thursday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203", "2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"],
    ["Friday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203","2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"]]},
  {name:"Mrs. Mervic M. Mandap",dept:"SHS",sched:[
    ["Monday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Tuesday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Wednesday","1st Sub","10:00","11:30","Statistics","Gr 11-STEM","203","2nd Sub","10:00","11:30","Statistics","Gr 11-STEM","203"],
    ["Thursday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203", "2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"],
    ["Friday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203","2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"]]},
  {name:"Mrs. Mervic M. Mandap",dept:"SHS",sched:[
    ["Monday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Tuesday","1st Sub","6:00","8:30","PR2","Gr 12-Stratos","303","2nd Sub","8:30","10:30","Entrep","Gr 12-Stratos","303"],
    ["Wednesday","1st Sub","10:00","11:30","Statistics","Gr 11-STEM","203","2nd Sub","10:00","11:30","Statistics","Gr 11-STEM","203"],
    ["Thursday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203", "2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"],
    ["Friday","1st Sub","1:00","2:30","Calculus","Gr 12-STEM","203","2nd Sub","1:00","2:30","Calculus","Gr 12-STEM","203"]]},
];

/* ============ MAP MODEL (two floors, kiosk at the top of the stairs) ============ */
const W=800, HALL_Y=70;      /* centerline of the top hallway */
const HALL1_Y=170;           /* centerline of the floor 1 left hallway */
const STAIRS_TOP={x:400,y:52};  /* floor 1 stairs sit at the top; the kiosk stays at the bottom */
const HALL_R1_Y=88;          /* walking lane of the floor 1 right-side hallway, just under the stairs */
const KIOSK={x:400,y:196}, STAIRS={x:400,y:250};
/* Left to right: 2 rooms | corridor + stairs | 2 rooms. Edit the IDs below to rename rooms. */
const SLOTS_X=[30,200,435,605], SLOT_W=165, ROW_Y=100, ROW_H=110;
const LAYOUT={
  1:["ALS Room","Registrar"],
  2:["204","203","202","201"],
  3:["304","303","302","301"],
  4:["404","403","402","401"]
};
const ROOMS=[];
/* Floor 1, left side (first 2 rooms): the hallway is above the stairs and the rooms sit above that hallway.
   Everything else (right side, and all other floors) keeps the original layout. */
Object.entries(LAYOUT).forEach(([f,ids])=>ids.forEach((id,i)=>{
  const above=(+f===1 && i<2);
  ROOMS.push({id,floor:+f,x:SLOTS_X[i],y:above?36:ROW_Y,w:SLOT_W,h:above?104:ROW_H,above});
}));
const SUB={"ALS Room":"Alternative Learning System Room","Registrar":"Inquiries","202":"12 – Montclair","201":"12 – Vanguard",
  "203":"Senior Highschool Computer Lab","204":"Senior Highschool Teachers Faculty Room","301":"12 – Cristwood","302":"12 – Valorian","303":"12 – Stratos","304":"12 – Wellington",
  "401":"12 – Solaris","402":"12 – Orion","403":"12 – Empire","404":"12 – Brixton"
};
const SHORT={"ALS Room":"Alternative Learning System","Registrar":"Inquiries","202":"12–Montclair","201":"12–Vanguard",
  "203":"SHS Computer Lab","204":"SHS Faculty Room","301":"12–Cristwood","302":"12–Valorian","303":"12–Stratos","304":"12–Wellington",
  "401":"12–Solaris","402":"12–Orion","403":"12–Empire","404":"12–Brixton"
};
const $=s=>document.querySelector(s);
let viewFloor=1, route=null;

/* ============ SEARCH ============ */
const q=$("#q"), sugg=$("#sugg");
function renderSugg(){
  const t=q.value.trim().toLowerCase();
  const list=TEACHERS.filter(x=>!t||x.name.toLowerCase().includes(t)||x.dept.toLowerCase().includes(t));
  sugg.innerHTML=list.length?list.map(x=>`<li><button data-n="${x.name}">${x.name}<small>${x.dept}</small></button></li>`).join(""):`<li class="empty">No teacher found. Check the spelling and try again.</li>`;
}
q.addEventListener("input",renderSugg);
q.addEventListener("keydown",e=>{if(e.key==="Enter"){const b=sugg.querySelector("button");if(b)select(b.dataset.n)}});
sugg.addEventListener("click",e=>{const b=e.target.closest("button");if(b)select(b.dataset.n)});

function select(name){
  const t=TEACHERS.find(x=>x.name===name); if(!t) return;
  q.value=t.name; sugg.innerHTML="";
  const ini=t.name.split(" ").map(s=>s[0]).slice(0,2).join("");
  $("#result").innerHTML=`
   <div class="profile"><div class="avatar">${ini}</div><div><b>${t.name}</b><span>${t.dept}</span></div></div>
   <div class="tablewrap">
   <table>
   <thead>
   <tr>
   <th>Day</th>
   <th>No. of Subj</th>
   <th>Time</th>
   <th>Subject</th>
   <th>Section</th>
   <th>Room</th>
   <th>No. of Subj</th>
   <th>Time</th>
   <th>Subject</th>
   <th>Section</th>
   <th>Room</th>
   </tr>
   </thead>
   <tbody>
   ${t.sched.map(s=>`<tr data-day="${s[0]}" data-s="${s[1]}" data-e="${s[2]}">
    <td>${s[0]}</td>
    <td>${s[1]}</td>
    <td>${s[2]}–${s[3]}</td>
    <td>${s[4]}</td>
    <td>${s[5]}</td>
    <td><a class="room" href="#room-${encodeURIComponent(s[6])}" data-room="${s[6]}">${s[6]}</a></td>
    <td>${s[7]}</td>
    <td>${s[8]}–${s[9]}</td>
    <td>${s[10]}</td>
    <td>${s[11]}</td>
    <td><a class="room" href="#room-${encodeURIComponent(s[12])}" data-room="${s[12]}">${s[12]}</a></td>
   </tr>`).join("")}
   </tbody></table></div>`;
  markNow();
}
$("#result").addEventListener("click",e=>{
  const a=e.target.closest("a.room"); if(!a) return;
  e.preventDefault(); goTo(a.dataset.room);
  $("#map").scrollIntoView({behavior:"smooth",block:"center"});
});

/* highlight the class happening now */
function markNow(){
  const d=new Date(), dm=["","M","T","W","Th","F"][d.getDay()]||"", mins=d.getHours()*60+d.getMinutes();
  const dayMatch=(s)=>{const days=s.replace("Th","H").replace("TTH","TH");return days.split("").some(c=>(c==="H"?"Th":c)===dm||(c==="T"&&dm==="T"))};
  const pm=h=>{let [H,M]=h.split(":").map(Number);if(H<7)H+=12;return H*60+M};
  document.querySelectorAll("#result tbody tr").forEach(tr=>{
    const on=dayMatch(tr.dataset.day)&&mins>=pm(tr.dataset.s)&&mins<pm(tr.dataset.e);
    tr.classList.toggle("now",on);
  });
}

/* ============ ROUTING ============ */
function door(r){   /* rooms above a hallway open on their bottom edge; the rest on their top edge */
  return {x:r.x+r.w/2,y:r.above?r.y+r.h:r.y};
}
function goTo(id){
  const r=ROOMS.find(x=>x.id===id); if(!r) return;
  const d=door(r), hy=r.above?HALL1_Y:(r.floor===1?HALL_R1_Y:HALL_Y);            /* hy = hallway this room opens onto */
  const inside={x:d.x,y:r.above?d.y-36:d.y+36};
  const path=[KIOSK,{x:KIOSK.x,y:hy},{x:d.x,y:hy},d,inside];
  const leg=[];
  for(let f=1;f<r.floor;f++) leg.push({floor:f,pts:f===1?[KIOSK,{x:400,y:HALL_R1_Y},STAIRS_TOP]:[KIOSK,STAIRS]});   /* climb the stairs floor by floor */
  leg.push({floor:r.floor,pts:path});
  route={room:r,leg,inside};
  viewFloor=r.floor; draw(); directions();
}
function directions(){
  const r=route.room, east=r.x<400, el=$("#dir");
  const ids=LAYOUT[r.floor];
  const order=east?ids.slice(0,2).reverse():ids.slice(2);   /* nearest the stairs first */
  const ord=["1st","2nd","3rd","4th"][order.indexOf(r.id)];
  const turn=east?"left":"right";                            /* which way to walk along the hallway */
  const doorSide=r.above?(east?"right":"left"):turn;         /* rooms above the hallway are on the opposite side */
  const nm=`<b>${r.id}</b>${SUB[r.id]?" ("+SUB[r.id]+")":""}`;
  const steps=[`Start at the kiosk <b>(You are here)</b>, at the top of the stairs.`];
  if(r.floor>1) steps.push(`Walk straight ahead to the <b>stairs</b> at the top of the corridor and go up to <b>Floor ${r.floor}</b>.`);
  steps.push(`Walk straight ahead to the <b>main hallway</b>.`);
  steps.push(`Turn <b>${turn}</b> and walk to the <b>${ord} door</b> on your ${doorSide}.`);
  steps.push(`Turn ${doorSide} into ${nm}.`);
  el.hidden=false; el.innerHTML=`<b>How to get to ${r.id}</b><ol>${steps.map(x=>`<li>${x}</li>`).join("")}</ol>`;
}

/* ============ DRAW MAP ============ */
function marker(color,text){
  return `<circle class="pulse" cx="${KIOSK.x}" cy="${KIOSK.y}" r="12" fill="${color}"/>
  <circle cx="${KIOSK.x}" cy="${KIOSK.y}" r="9" fill="${color}" stroke="#fff" stroke-width="3"/>
  <rect x="${KIOSK.x-52}" y="${KIOSK.y+16}" width="104" height="22" rx="11" fill="${color}"/>
  <text x="${KIOSK.x}" y="${KIOSK.y+31}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Segoe UI,sans-serif">${text}</text>`;
}
function halls(f){
  if(f===1) return `<rect class="hall" x="21" y="55" width="756" height="150"/>
    <rect class="hall" x="430" y="40" width="349" height="60"/>
    <rect class="hall" x="370" y="76" width="60" height="129"/>
    <text class="hallt" x="195" y="175">MAIN HALLWAY</text>
    <text class="hallt" x="620" y="130">MAIN HALLWAY</text>`;
  return `<rect class="hall" x="21" y="40" width="758" height="60"/>
    <text class="hallt" x="620" y="75">MAIN HALLWAY</text>
    <text class="hallt" x="180" y="75">MAIN HALLWAY</text>`;
}
function draw(){
  const f=viewFloor, rooms=ROOMS.filter(r=>r.floor===f);
  const dest=route&&route.room;
  let s=`<rect width="${W}" height="300" fill="var(--soft)"/>
  <rect x="20" y="20" width="760" height="270" rx="14" fill="var(--card)" stroke="var(--blue)" stroke-width="3"/>
  ${halls(f)}`;
  rooms.forEach(r=>{
    const c=dest&&dest.id===r.id;
    s+=`<g><rect class="rm${c?" dest":""}" data-room="${r.id}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8"/>
    <text class="rt" x="${r.x+r.w/2}" y="${r.y+r.h/2}">${r.id}</text>
    ${SHORT[r.id]?`<text class="rs" x="${r.x+r.w/2}" y="${r.y+r.h/2+18}">${SHORT[r.id]}</text>`:""}</g>`;
  });
  if(f===1){   /* floor 1: stairs at the top */
    s+=`<rect class="stairs" x="370" y="28" width="60" height="75" rx="6"/>`;
    for(let i=0;i<7;i++) s+=`<line x1="376" y1="${36+i*8}" x2="424" y2="${36+i*8}" stroke="#3b0a12" stroke-width="2"/>`;
    s+=`<text class="rs" x="400" y="100" style="fill:#3b0a12;font-weight:700">Stairs</text>`;
  }else{       /* other floors: stairs at the bottom */
    s+=`<rect class="stairs" x="370" y="205" width="60" height="75" rx="6"/>`;
    for(let i=0;i<5;i++) s+=`<line x1="376" y1="${232+i*10}" x2="424" y2="${232+i*10}" stroke="#3b0a12" stroke-width="2"/>`;
    s+=`<text class="rs" x="400" y="220" style="fill:#3b0a12;font-weight:700">Stairs</text>`;
  }
  if(route){
    const lg=route.leg.find(l=>l.floor===f);
    if(lg){
      const p=lg.pts.map(a=>`${a.x},${a.y}`).join(" ");
      s+=`<polyline class="routebase" points="${p}"/><polyline class="route" points="${p}"/>`;
    }
    if(dest&&dest.floor===f){
      const p=route.inside;
      s+=`<circle class="pulse" cx="${p.x}" cy="${p.y}" r="14" fill="var(--route)"/>
      <path d="M${p.x} ${p.y+8}c-14-14-14-26 0-26s14 12 0 26z" fill="var(--route)" stroke="#fff" stroke-width="2" transform="translate(0,-6)"/>
      <circle cx="${p.x}" cy="${p.y-18}" r="4" fill="#fff"/>`;
    }
  }
  if(f===1) s+=marker("#800000","YOU ARE HERE");
  else if(route&&route.leg.some(l=>l.floor===f)) s+=marker("#800000","FROM STAIRS");
  $("#map").innerHTML=s;
  $("#maptitle").textContent=`Floor ${f} map`+(dest?` — to ${dest.id}`:"");
  tabs();
}
function tabs(){
  $("#tabs").innerHTML=Object.keys(LAYOUT).map(Number).map(n=>`<button aria-pressed="${viewFloor===n}" data-f="${n}">Floor ${n}</button>`).join("");
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){viewFloor=+b.dataset.f;draw()}});
$("#map").addEventListener("click",e=>{const r=e.target.closest(".rm");if(r)goTo(r.dataset.room)});

/* ============ CLOCK / INIT ============ */
function tick(){const d=new Date();$("#clock").textContent=d.toLocaleDateString([], {weekday:"short",month:"short",day:"numeric"})+"  "+d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});markNow()}
tick();setInterval(tick,30000);
renderSugg();draw();
