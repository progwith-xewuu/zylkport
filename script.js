/* ============ CONFIG: edit this block to update the portfolio ============ */
const C = {
    protect: true, // blocks right-click and inspect shortcuts. Set to false while you're developing.
    name: "Zylk Mandolado",
    short: "Zylk",
    role: "IT Student | Aspiring Developer",
    init: "ZM",
    avatar: "resources/me.jpg", // your picture's file path. This is what every visitor sees.
    email: "zylkmandolado.ap@gmail.com",
    formKey: "df6f30ab-abf8-4b37-8a74-1768be2d4644", // free key from web3forms.com, sends contact messages to your email
    about: "IT student specializing in Software Engineering",
    focus: "Strengthening my web fundamentals on the path to Software Engineering.",
    playing: ["HTML", "CSS", "JavaScript"],
    socials: [
        { n: "GitHub", i: "github", u: "https://github.com/progwith-xewuu", h: "progwith-xewuu" },
        { n: "Facebook", i: "facebook", u: "https://www.facebook.com/xewuonfaya", h: "xewuonfaya" },
        { n: "Instagram", i: "instagram", u: "https://www.instagram.com/rndomzyy/", h: "rndomzyy" },
        { n: "Discord", i: "discord", u: "https://discord.com/users/1409741313292763146", h: "superxewu" }
    ],
    // level: 1 Learning, 2 Practicing, 3 Comfortable. Adjust these to your honest level.
    skills: [
        { g: "Frontend", items: [["HTML", "code", 2], ["CSS", "code", 2], ["JavaScript", "code", 2]] },
        { g: "Programming", items: [["Python", "terminal", 2]] },
        { g: "Game Development", items: [["Godot", "gamepad", 1]] },
        { g: "Other", items: [["UI/UX Design", "layout", 2], ["Graphic Design", "image", 3], ["Multimedia Editing", "film", 3]] }
    ],
    // Add your projects here. Leave img empty for a placeholder tile. Use "" for repo, demo or video to hide that button.
    projects: [
        { name: "Attendance Tracker", desc: "A web-based system for managing student attendance and monitoring real-time attendance records.", tech: ["HTML", "CSS", "JavaScript"], img: "resources/attendancetrack.png", demo: "https://attendancetrackerv2-0.vercel.app" },
        { name: "Piora App", desc: "Piora is a personal expense tracker designed especially for students.", tech: ["HTML", "CSS", "JavaScript"], img: "resources/piora.png", demo: "https://pioratest-v1-3.vercel.app" },
        { name: "Tabi-Tabi po!", desc: "A young boy gets trapped in a haunted world and must defeat supernatural creatures to find his way home.", tech: ["Design & Testing Team", "Godot"], img: "resources/tabipo.png", video: "resources/tabitabipotrailer.mp4" }
    ]
};
const AV=C.avatar;
/* ============ Channels ============ */
const CH=[
 ["Portfolio",[["welcome","Home","Start here."],["about-me","About Me","Who I am, where I study and where I’m headed."],["technical-skills","Skills","What I work with."]]],
 ["Development",[["my-projects","Projects","Everything I’ve built."],["tech-stack","Skills","The tools and languages I use."]]],
 ["Connect",[["contact","Contact","Send me a message."],["social-links","Contact","Find me online."]]]];
const RAIL=[["Home","welcome","home"],["About Me","about-me","user"],["Projects","my-projects","code"],["Skills","technical-skills","layers"],["Contact","contact","mail"]];
const META={};CH.forEach(([,l])=>l.forEach(([id,g,t])=>META[id]={g,t}));
/* ============ Helpers ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const I={
home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
hash:'<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
sliders:'<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
cap:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
layout:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
film:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
play:'<polygon points="6 3 20 12 6 21 6 3"/>',
chev:'<path d="m6 9 6 6 6-6"/>',
facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
discord:'<path fill="currentColor" stroke="none" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>',
instagram:'<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
gamepad:'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>'};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||""}</svg>`;
const PH=`<span class="ph">placeholder</span>`;
const lnk=(u,t,c="btn g")=>`<a class="${c}" href="${u}" target="_blank" rel="noopener"${u==="#"?" data-ph":""}>${t}</a>`;
const pfImg=()=>AV?`<img src="${AV}" alt="${C.name}">`:C.init;
const av=s=>`<div class="av pf" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.38)}px">${pfImg()}</div>`;
const pfw=(s,cls,extra="")=>`<span class="${cls}">${av(s)}${extra}</span>`;
const LV=["","Learning","Practicing","Comfortable"];
const bar=n=>`<div class="bar" role="img" aria-label="${LV[n]}">${[1,2,3].map(i=>`<i class="${i<=n?"f":""}"></i>`).join("")}</div>`;
const intro=(id,t)=>`<div class="intro"><div class="big">#</div><h1>Welcome to #${id}!</h1><p>This is the start of the #${id} channel. ${t}</p></div>`;
const proj=p=>`<article class="card proj"><div class="pv">${p.img?`<img src="${p.img}" alt="${p.name} preview">`:ic("image",36)}</div>
<h3>${p.demo||p.repo?lnk(p.demo||p.repo,p.name,"link"):p.name}${p.ph?PH:""}</h3><p>${p.desc}</p>
<div style="margin-top:8px">${p.tech.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
<div class="row">${p.video?`<button class="btn" data-video="${p.video}" data-title="${p.name}">${ic("play",16)} Play video</button>`:""}${p.repo?lnk(p.repo,ic("github",16)+" GitHub"):""}${p.demo?lnk(p.demo,ic("ext",16)+" Live demo"):""}</div></article>`;
const projects=()=>C.projects.length?`<div class="grid">${C.projects.map(proj).join("")}</div>`:`<p class="empty">No projects here yet.</p>`;
const goCard=(id,i,t,d)=>`<button class="card" style="text-align:left;cursor:pointer;color:inherit" data-go="${id}"><h3><span class="tile">${ic(i)}</span>${t}</h3><p>${d}</p></button>`;
/* ============ Channel views ============ */
const V={
welcome:()=>`<div class="msg">${av(40)}<div><b>${C.short}</b><span class="bot">DEV</span>
<div class="embed hero"><div class="ban"></div><h2>Hey, I’m ${C.short}.</h2>
<p>I’m an IT student specializing in Software Engineering. I’m learning to build for the web with HTML, CSS, JavaScript and Python, and I like mixing code with design and multimedia.</p>
<div class="row"><button class="btn" data-go="my-projects">View My Projects</button><button class="btn g" data-go="contact">Contact Me</button></div></div></div></div>
<div class="lbl">Jump to a channel</div><div class="grid">${goCard("about-me","user","#about-me","Background and interests.")}${goCard("technical-skills","layers","#technical-skills","Languages and tools.")}${goCard("my-projects","code","#my-projects","Things I’ve built.")}${goCard("contact","mail","#contact","Say hello.")}</div>`,
"about-me":()=>`<div class="grid">
<div class="card" style="grid-column:1/-1"><h3>Background</h3><p>I am a creative and tech-driven individual with a passion for visual storytelling and digital development. I have experience in video editing and creating publication materials (pubmats), where I explore creativity through visual design, composition, and storytelling. I also have an interest in web development, where I enjoy building functional and visually appealing websites using HTML, CSS, and JavaScript. I continuously strive to improve my creative and technical skills while combining design and technology to create meaningful digital experiences.</p></div>
<div class="card" style="grid-column:1/-1"><h3><span class="tile">${ic("cap")}</span>Education</h3>
<p style="color:var(--t1)">Information Technology, specializing in Software Engineering.</p>
<p style="margin-top:6px">School: First City Providential College</p>
<p>Year level: 2nd Year Student</p>
</div>
<div class="card"><h3>Career interests</h3><p>Web Development and Website Design<br>Front-End Development<br>Software Testing and Debugging</p></div>
<div class="card"><h3>Personal interests</h3><p>Video Editing and Cinematography<br>Learning New Programming Languages and Technologies</p></div></div>`,
"technical-skills":()=>`${C.skills.map(g=>`<div class="lbl">${g.g}</div><div class="grid">${g.items.map(([n,i,l])=>`<div class="card"><h3><span class="tile">${ic(i)}</span>${n}</h3><p>${LV[l]}</p>${bar(l)}</div>`).join("")}</div>`).join("")}
<p class="mut" style="margin-top:16px">Bars show how comfortable I feel, not mastery.</p>`,
"my-projects":projects,
"tech-stack":()=>C.skills.map(g=>`<div class="lbl">${g.g}</div><div>${g.items.map(([n,i])=>`<span class="chip">${ic(i,14)}${n}</span>`).join("")}</div>`).join("")+`<div class="lbl">Currently exploring</div><div>${C.playing.map(n=>`<span class="chip s">${n}</span>`).join("")}</div>`,
contact:()=>`<div class="two"><div class="embed" style="margin:0"><h3>Send a message</h3>
<form id="cf" novalidate><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none"><label class="fl" for="n">Name</label><input class="fi" id="n" name="name" autocomplete="name"><div class="err" data-e="name"></div>
<label class="fl" for="e">Email</label><input class="fi" id="e" name="email" type="email" autocomplete="email"><div class="err" data-e="email"></div>
<label class="fl" for="m">Message</label><textarea class="fi" id="m" name="message"></textarea><div class="err" data-e="message"></div>
<button class="btn" type="submit" style="margin-top:8px">${ic("send",16)} Send message</button></form></div>
<div><div class="card"><h3><span class="tile">${ic("mail")}</span>Email</h3><p>${C.email||`<span class="empty">Set your email in CONFIG</span>${PH}`}</p></div>
<div class="lbl">Find me online</div>${C.socials.map(s=>`<div class="soc">${ic(s.i,18)}<span>${lnk(s.u,s.n,"link")}</span></div>`).join("")}</div></div><div id="sent"></div>`,
"social-links":()=>`<div class="grid">${C.socials.map(s=>`<div class="card"><h3><span class="tile">${ic(s.i)}</span>${s.n}</h3><p>@${s.h}${s.u==="#"?PH:""}</p><div class="row" style="margin-top:12px">${lnk(s.u,ic("ext",16)+" Open")}</div></div>`).join("")}</div>`
};
/* ============ Chrome (rail, channels, profile) ============ */
$("#rail").innerHTML=`<button class="ri logo pf" data-go="welcome" data-tip="${C.name}" aria-label="Home">${pfImg()}</button><div class="sep"></div>`+RAIL.map(([l,id,i])=>`<button class="ri" data-go="${id}" data-g="${l}" data-tip="${l}" aria-label="${l}">${ic(i,22)}</button>`).join("");
$("#clist").innerHTML=CH.map(([c,l])=>`<div class="grp"><button class="cat">${ic("chev",12)}${c}</button>${l.map(([id])=>`<button class="ch" data-go="${id}" data-id="${id}">${ic("hash",18)}${id}</button>`).join("")}</div>`).join("");
$("#user").innerHTML=`${pfw(32,"avw",`<i class="dot" style="width:12px;height:12px;border-width:2px"></i>`)}<div class="who"><b>${C.name}</b><small>${C.role}</small></div><button class="ib" data-go="about-me" aria-label="Profile settings">${ic("sliders",18)}</button>`;
$("#menu").innerHTML=ic("menu");$("#memtog").innerHTML=ic("users");$("#th").innerHTML=`<span class="mut">${ic("hash",22)}</span>`;
$("#mem").innerHTML=`<div class="mban"></div>${pfw(80,"mav",`<i class="dot"></i>`)}
<div class="pc"><h3>${C.name}</h3><div class="mut" style="font-size:14px">${C.role}</div><span class="chip s">Aspiring developer</span><hr>
<h4>About me</h4><p>${C.about}</p><h4>Current focus</h4><p>${C.focus}</p>
<h4>Technologies I use</h4><div>${["HTML","CSS","JavaScript","Python","Godot"].map(t=>`<span class="chip">${t}</span>`).join("")}</div><hr>
<h4>Connect</h4>${C.socials.map(s=>`<div class="soc">${ic(s.i,16)}${lnk(s.u,s.n,"link")}</div>`).join("")}</div>
<div class="pc"><h4 style="margin-top:0">Playing around with</h4>${C.playing.map(t=>`<div class="act"><span class="tile">${ic("code",18)}</span><div>${t}<small>Exploring</small></div></div>`).join("")}</div>`;
/* ============ Behaviour ============ */
function toast(t){const e=document.createElement("div");e.className="toast";e.innerHTML=`${ic("hash",16)}<span></span>`;e.lastChild.textContent=t;$("#toasts").append(e);setTimeout(()=>{e.classList.add("out");setTimeout(()=>e.remove(),250)},3800)}
function closeAll(){$("#nav").classList.remove("open");$("#mem").classList.remove("open");$("#bd").classList.remove("on")}
function open(el){closeAll();$(el).classList.add("open");$("#bd").classList.add("on")}
function playVideo(src,title){
  const d=document.createElement("dialog");
  d.style.cssText="width:min(800px,92vw);margin:auto;padding:0;border:0;border-radius:12px;background:#1e1f22;color:#fff";
  d.innerHTML=`<div style="padding:12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px"><b></b><button class="btn g">Close</button></div>
<video controls autoplay playsinline style="display:block;width:100%;max-height:70vh"></video></div>`;
  d.querySelector("b").textContent=title;
  const v=d.querySelector("video");
  v.onerror=()=>toast("Video not found. Check the file name in CONFIG.");
  v.src=src;
  const shut=()=>d.close();
  d.querySelector("button").onclick=shut;
  d.onclick=e=>{if(e.target===d)shut()}; // click outside to close
  d.onclose=()=>{v.pause();removeEventListener("hashchange",shut);d.remove()};
  addEventListener("hashchange",shut);
  document.body.append(d);
  d.showModal();
}
function show(id){
  if(!META[id])id="welcome";const m=META[id];
  $("#view").innerHTML=`<div class="wrap fade">${id==="welcome"?"":intro(id,m.t)}${V[id]()}</div>`;$("#view").scrollTop=0;
  $$(".ch").forEach(b=>b.classList.toggle("on",b.dataset.id===id));
  $$(".ri[data-g]").forEach(b=>b.classList.toggle("on",b.dataset.g===m.g));
  $("#tn").textContent=id;$("#tt").textContent=m.t;$("#msgbar").textContent=`Message #${id}`;
  closeAll();bindForm();
}
function bindForm(){
  const f=$("#cf");if(!f)return;
  const sent=$("#sent"),btn=f.querySelector("button[type=submit]"),label=btn.innerHTML;
  f.onsubmit=async e=>{
    e.preventDefault();const d=Object.fromEntries(new FormData(f)),er={};
    const name=d.name.trim(),email=d.email.trim(),message=d.message.trim();
    if(name.length<2)er.name="Enter your name (at least 2 characters).";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))er.email="Enter a valid email address, like name@example.com.";
    if(message.length<10)er.message="Write a message of at least 10 characters.";
    ["name","email","message"].forEach(k=>{f[k].classList.toggle("bad",!!er[k]);f.querySelector(`[data-e=${k}]`).textContent=er[k]||""});
    if(Object.keys(er).length){toast("Fix the highlighted fields to send your message.");return}
    btn.disabled=true;btn.textContent="Sending…";
    try{
      const res=await fetch("https://api.web3forms.com/submit",{
        method:"POST",
        headers:{"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify({access_key:C.formKey,subject:"Portfolio message from "+name,from_name:name,name,email,message,botcheck:!!d.botcheck})
      });
      const out=await res.json();
      if(!out.success)throw new Error(out.message);
      const m=document.createElement("div");m.className="msg";
      m.innerHTML=`<div class="av" style="width:40px;height:40px"></div><div><b></b><span class="bot">SENT</span><div class="embed"><div class="t"></div><div class="mut" style="margin-top:8px">Delivered to ${C.short}’s email.</div></div></div>`;
      m.querySelector(".av").textContent=name[0].toUpperCase();
      m.querySelector("b").textContent=name;m.querySelector(".t").textContent=message;
      sent.prepend(m);f.reset();toast("Message sent.");
    }catch(err){
      console.error(err);
      const a=document.createElement("a");a.className="link";a.textContent="Send it from your email app instead";
      a.href=`mailto:${C.email}?subject=${encodeURIComponent("Portfolio message from "+name)}&body=${encodeURIComponent(message+"\n\n"+email)}`;
      sent.replaceChildren(a);
      toast("Message not sent. Try again or use the email link.");
    }finally{
      btn.disabled=false;btn.innerHTML=label;
    }
  };
}
document.addEventListener("click",e=>{
  const vb=e.target.closest("[data-video]");if(vb){playVideo(vb.dataset.video,vb.dataset.title);return}
  const p=e.target.closest("[data-ph]");if(p){e.preventDefault();toast("This link is a placeholder. Add your URL in CONFIG.");return}
  const g=e.target.closest("[data-go]");if(g){e.preventDefault();location.hash=g.dataset.go;show(g.dataset.go);return}
  const c=e.target.closest(".cat");if(c)c.parentElement.classList.toggle("shut");c&&c.classList.toggle("shut");
});
$("#menu").onclick=()=>open("#nav");$("#memtog").onclick=()=>open("#mem");$("#bd").onclick=closeAll;
$("#msgbar").onclick=()=>toast("This server is read-only. Message me in #contact.");
addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
addEventListener("hashchange",()=>show(location.hash.slice(1)));
show(location.hash.slice(1));
setTimeout(()=>toast("Welcome! Pick a channel to explore."),900);

/* ============ Block right-click and inspect shortcuts ============ */
if (C.protect) {
    const warn = () => toast("Inspect tools are disabled on this site.");
    // Disable the right-click menu (so there's no "Inspect" option)
    addEventListener("contextmenu", e => {
        if (e.target.closest("input,textarea")) return; // remove this line to block the form fields too
        e.preventDefault();
        warn();
    });
    // Block F12, Ctrl/Cmd+Shift+I/J/C, and view-source shortcuts
    addEventListener("keydown", e => {
        const mod = e.ctrlKey || e.metaKey;
        const blocked =
            e.code === "F12" ||
            (mod && e.shiftKey && ["KeyI", "KeyJ", "KeyC"].includes(e.code)) ||
            (e.metaKey && e.altKey && ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(e.code)) ||
            (mod && e.code === "KeyU");
        if (blocked) {
            e.preventDefault();
            warn();
        }
    });
}