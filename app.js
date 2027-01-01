const $=s=>document.querySelector(s), page=document.body.dataset.page;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=(a,b,now)=>`<div class="row${now?' now':''}"><div>${a}</div><div>${b}</div></div>`;
const shown=l=>l.filter(x=>x.show!==false);
const slug=j=>String(j.company).toLowerCase().replace(/[^a-z0-9]+/g,'-');
const jobs=(d,full)=>shown(d.experience).map((j,i)=>{const h=`<h3>${esc(j.role)}, ${esc(j.company)}</h3>`;const r=row(esc(j.dates),h+(full&&j.details?list(j.details):`<p>${esc(j.description)}</p>`)+(full?'':'<p><u>View details</u></p>'),i==0);return full?`<section id="${slug(j)}">${r}</section>`:`<a class="job" href="experience.html#${slug(j)}">${r}</a>`}).join('');
const work=d=>shown(d.projects).map(p=>row(`<a href="${esc(p.link)}">${esc(p.title)}</a>`,esc(p.summary))).join('');
const list=l=>`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const views={
home:d=>`<h1>${esc(d.profile.headline)}</h1><p>${esc(d.profile.intro)}</p><h2>Experience</h2>${jobs(d)}<h2>Projects</h2>${work(d)}`,
about:d=>`<h1>About me</h1>${d.about.bio.map(p=>`<p>${esc(p)}</p>`).join('')}<h2>Skills</h2>${list(d.about.skills)}<h2>Education</h2>${d.education.map(e=>row(esc(e.dates),`${esc(e.course)}<br>${esc(e.school)}`)).join('')}<h2>Certifications</h2>${list(d.about.certifications)}<h2>Achievements</h2>${list(d.about.achievements)}`,
experience:d=>`<h1>Experience</h1>${jobs(d,true)}`,
projects:d=>`<h1>Projects</h1>${work(d)}`,
contact:d=>`<h1>Get in touch</h1><p><a href="mailto:${esc(d.profile.email)}">${esc(d.profile.email)}</a><br>${esc(d.profile.phone)}<br>${esc(d.profile.location)}</p><form><input name="from_name" placeholder="Your name" required><input name="from_email" type="email" placeholder="Your email" required><textarea name="message" rows="5" placeholder="Message" required></textarea><button>Send message</button><p role="status"></p></form>`};
function form(){const f=$('form'),s=f.querySelector('[role=status]');f.onsubmit=async e=>{e.preventDefault();s.textContent='Sending…';
try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:'service_786a4u4',template_id:'template_f7hbjoo',user_id:'4CJ9i2VpNdjfLl2u0',template_params:Object.fromEntries(new FormData(f))})});
if(!r.ok)throw 0;f.reset();s.textContent='Message sent.'}catch{s.textContent='Message not sent. Please email me directly.'}}}
fetch('content.json').then(r=>r.json()).then(d=>{
$('header').innerHTML=`<a href="index.html">${esc(d.profile.name)}</a><nav>${['index:Home','about:About','experience:Experience','projects:Projects','contact:Contact'].map(x=>{const[h,t]=x.split(':');return`<a href="${h}.html"${t.toLowerCase()==page?' aria-current="page"':''}>${t}</a>`}).join('')}</nav>`;
$('main').innerHTML=views[page](d);
$('footer').innerHTML=`<span>${esc(d.profile.location)}</span><a href="${esc(d.profile.linkedin)}">LinkedIn</a>`;
if(page=='contact')form();
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}).catch(()=>$('main').textContent='Content could not load. Check content.json for a missing comma or quote.');
