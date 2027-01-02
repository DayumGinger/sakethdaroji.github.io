const $=s=>document.querySelector(s), page=document.body.dataset.page;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=(a,b,now)=>`<div class="row${now?' now':''}"><div>${a}</div><div>${b}</div></div>`;
const shown=l=>l.filter(x=>x.show!==false);
const slug=j=>String(j.company).toLowerCase().replace(/[^a-z0-9]+/g,'-');
const jobs=(d,full)=>shown(d.experience).map((j,i)=>{const h=`<h3>${esc(j.role)}, ${esc(j.company)}</h3>`;const r=row(esc(j.dates),h+(full&&j.details?list(j.details):`<p>${esc(j.description)}</p>`)+(full?'':'<p><u>View details</u></p>'),i==0);return full?`<section id="${slug(j)}">${r}</section>`:`<a class="job" href="experience.html#${slug(j)}">${r}</a>`}).join('');
const work=d=>shown(d.projects).map(p=>row(`<a href="${esc(p.link)}">${esc(p.title)}</a>`,esc(p.summary))).join('');
const list=l=>`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function tabs(d){return `<h1>Experience</h1><p>My career, newest first. Open a role to see the work behind it.</p><ol class="line">`+
shown(d.experience).map(j=>`<li id="${slug(j)}"><time>${esc(j.dates)}</time><details class="role"><summary><b>${esc(j.company)}</b><span>${esc(j.role)}</span>${j.numbers?.length?`<em>${esc(j.numbers[0][0])} ${esc(j.numbers[0][1])}</em>`:''}</summary><p>${esc(j.description)}</p>
${j.numbers?.length?`<div class="nums">${j.numbers.map(n=>`<div><strong>${esc(n[0])}</strong>${esc(n[1])}</div>`).join('')}</div>`:''}
${j.problems?`<h3>Problems I solved</h3><p>Select one to see what I did.</p>${j.problems.map((p,i)=>`<details${i?'':' open'}><summary>${esc(p[0])}</summary><p>${esc(p[1])}</p></details>`).join('')}`:''}
${j.tools?`<h3>Skills and tools</h3><div class="chips">${j.tools.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}</details></li>`).join('')+'</ol>'}
function wire(){const pick=id=>{const r=[...document.querySelectorAll('.line li')],on=r.find(x=>x.id==id)||r[0];on.querySelector('.role').open=true;if(id)on.scrollIntoView()};
addEventListener('hashchange',()=>pick(location.hash.slice(1)));pick(location.hash.slice(1))}
function proj(d){return `<h1>Projects</h1>`+shown(d.projects).map(p=>`<article class="case"><h2>${esc(p.title)}</h2><div class="chips">${(p.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><ol class="steps">${(p.story||[]).map((t,n)=>`<li><h3>${['Problem','Approach','Result'][n]}</h3><p>${esc(t)}</p></li>`).join('')}</ol><a href="${esc(p.link)}">Open case study →</a></article>`).join('')}
const views={
home:d=>`<h1>${esc(d.profile.headline)}</h1><p>${esc(d.profile.intro)}</p><p class="cta"><a href="experience.html">See my work</a><a href="contact.html">Get in touch</a></p><div class="nums">${d.home.numbers.map(n=>`<div><strong>${esc(n[0])}</strong>${esc(n[1])}</div>`).join('')}</div>`,
about:d=>`<h1>About me</h1><p class="cta"><a href="resume.pdf" target="_blank" rel="noopener">View resume</a><a href="resume.pdf" download="Saketh_S_Daroji_Resume.pdf">Download PDF</a></p>${d.about.bio.map(p=>`<p>${esc(p)}</p>`).join('')}<h2>Skills</h2>${list(d.about.skills)}<h2>Education</h2>${d.education.map(e=>row(esc(e.dates),`${esc(e.course)}<br>${esc(e.school)}`)).join('')}<h2>Certifications</h2>${list(d.about.certifications)}<h2>Achievements</h2>${list(d.about.achievements)}`,
experience:tabs,
projects:proj,
contact:d=>`<h1>Get in touch</h1><p><a href="mailto:${esc(d.profile.email)}">${esc(d.profile.email)}</a><br>${esc(d.profile.phone)}<br>${esc(d.profile.location)}</p><form><input name="from_name" placeholder="Your name" required><input name="from_email" type="email" placeholder="Your email" required><textarea name="message" rows="5" placeholder="Message" required></textarea><button>Send message</button><p role="status"></p></form>`};
function form(){const f=$('form'),s=f.querySelector('[role=status]');f.onsubmit=async e=>{e.preventDefault();s.textContent='Sending…';
try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:'service_786a4u4',template_id:'template_f7hbjoo',user_id:'4CJ9i2VpNdjfLl2u0',template_params:Object.fromEntries(new FormData(f))})});
if(!r.ok)throw 0;f.reset();s.textContent='Message sent.'}catch{s.textContent='Message not sent. Please email me directly.'}}}
fetch('content.json').then(r=>r.json()).then(d=>{
$('header').innerHTML=`<a href="index.html">${esc(d.profile.name)}</a><nav>${['experience:Experience','projects:Projects','about:About'].map(x=>{const[h,t]=x.split(':');return`<a href="${h}.html"${t.toLowerCase()==page?' aria-current="page"':''}>${t}</a>`}).join('')}</nav>`;
$('main').innerHTML=views[page](d);
$('footer').innerHTML=`<span>${esc(d.profile.location)}</span><a href="${esc(d.profile.linkedin)}">LinkedIn</a>`;
if(page=='contact')form();
if(page=='experience')wire();
}).catch(()=>$('main').textContent='Content could not load. Check content.json for a missing comma or quote.');
