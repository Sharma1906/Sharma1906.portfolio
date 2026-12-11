/* ======= EDIT YOUR DETAILS HERE ======= */
const CONFIG = {
  email: "manisharma1906@gmail.com",
  phone: "+91 8072633086",
  linkedin: "https://www.linkedin.com/in/sharma1906/",
  github: "https://github.com/Sharma1906",
  resumeUrl: "assets/Mani-Sharma-Resume.docx",
  photo: "assets/profile.png"           // profile photo shown in the hero
};

const PROJECTS = [
  { id:"bank", name:"Online Banking Management System", tag:"FULL STACK",
    desc:"A banking application designed to manage user registration, authentication, and banking operations.",
    tech:["Java","Spring Boot","PostgreSQL","HTML","CSS","JavaScript"], repo:"", demo:"",
    icon:'<path d="M3 10 12 4l9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/>' },
  { id:"todo", name:"To-Do List Application", tag:"FRONTEND",
    desc:"A task management application with add, update, delete, and persistent task storage features.",
    tech:["HTML","CSS","JavaScript","Local Storage"], repo:"", demo:"",
    icon:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>' },
  { id:"auth", name:"User Authentication System", tag:"BACKEND",
    desc:"A secure user authentication application with registration and login functionality.",
    tech:["Node.js","Express.js","PostgreSQL","JWT"], repo:"", demo:"",
    icon:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>' },
  { id:"weather", name:"Angular Weather Dashboard", tag:"FRONTEND",
    desc:"A weather dashboard with a city search interface and weather information.",
    tech:["Angular","TypeScript","HTML","CSS"], repo:"", demo:"",
    icon:'<path d="M17.5 19H8a5 5 0 1 1 1.6-9.7A6 6 0 0 1 21 12.5 3.5 3.5 0 0 1 17.5 19z"/>' }
];
const SHORT = {bank:"Bank", todo:"To-Do", auth:"Auth", weather:"Weather"};

const SKILLS = [
  { group:"Frontend", note:"interfaces", icon:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8"/>',
    items:[["HTML5","HTML"],["CSS3","CSS"],["JavaScript","JavaScript"],["Angular","Angular"],["TypeScript","TypeScript"]] },
  { group:"Backend", note:"server & logic", icon:'<path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
    items:[["Core Java","Java"],["Object-Oriented Programming","Java"],["Spring Boot","Spring Boot"],["JDBC"],["Hibernate / JPA"],["REST APIs"]] },
  { group:"Database", note:"data & queries", icon:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    items:[["PostgreSQL","PostgreSQL"],["MySQL"],["SQL","PostgreSQL"]] },
  { group:"Tools", note:"workflow", icon:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    items:[["Eclipse IDE"],["Visual Studio Code"],["Git"],["GitHub"],["Postman"],["Maven"]] }
];

const SOFT = ["Problem Solving","Team Collaboration","Quick Learning","Adaptability","Communication","Time Management"];
/* ====================================== */

const $ = s => document.querySelector(s);
const svg = (inner, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Links */
document.querySelectorAll('.js-linkedin').forEach(a => a.href = CONFIG.linkedin);
document.querySelectorAll('.js-github').forEach(a => a.href = CONFIG.github);
document.querySelectorAll('.js-linkedin-text').forEach(a => a.textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, ''));
document.querySelectorAll('.js-github-text').forEach(a => a.textContent = CONFIG.github.replace(/^https?:\/\//, ''));
$('#emailText').textContent = CONFIG.email;
$('#emailText').href = `mailto:${CONFIG.email}`;
$('#phoneText').textContent = CONFIG.phone;
$('#phoneText').href = `tel:${CONFIG.phone.replace(/[^\d+]/g, '')}`;
$('#year').textContent = new Date().getFullYear();
if (CONFIG.photo) $('#portrait').innerHTML = `<img src="${esc(CONFIG.photo)}" alt="Mani Sharma M" width="768" height="1154" loading="eager">`;

/* Skills */
$('#skillsGrid').innerHTML = SKILLS.map(g => `
  <article class="skill-group glass">
    <div class="sg-head"><span class="sg-icon">${svg(g.icon)}</span><div><h3>${g.group}</h3><small>${g.note}</small></div></div>
    <ul class="skill-list">${g.items.map(([name, tech]) => {
      const used = tech ? PROJECTS.filter(p => p.tech.includes(tech)).map(p => SHORT[p.id]) : [];
      return `<li class="skill"><span class="skill-name">${name}</span>${used.length ? `<span class="uses" aria-label="Used in ${used.join(', ')}">${used.map(u => `<span class="use">${u}</span>`).join('')}</span>` : ''}</li>`;
    }).join('')}</ul>
  </article>`).join('');
$('#skillsKey').innerHTML = '<span><span class="use">Bank</span> etc. = project that uses this skill</span>';

/* Projects */
$('#projectsGrid').innerHTML = PROJECTS.map((p, i) => {
  const repo = p.repo || CONFIG.github;
  const ghLabel = p.repo ? 'View code' : 'GitHub profile';
  const demo = p.demo
    ? `<a class="btn btn-ghost btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">${svg('<path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>')}Live demo</a>`
    : `<span class="btn btn-ghost btn-sm" aria-disabled="true" title="Live demo not deployed yet">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}Demo coming soon</span>`;
  const position = String(i+1).padStart(2,'0');
  return `
  <article class="project glass project--${p.id}" role="group" aria-roledescription="slide" aria-label="Project ${i+1} of ${PROJECTS.length}: ${esc(p.name)}">
    <div class="p-copy">
      <div class="p-top"><span class="p-tag">PROJECT ${position} · ${p.tag}</span><span class="p-count">${position} / ${String(PROJECTS.length).padStart(2,'0')}</span></div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <ul class="chips" aria-label="Technologies">${p.tech.map(t => `<li class="chip">${t}</li>`).join('')}</ul>
      <div class="p-actions">
        <a class="btn btn-primary btn-sm" href="${esc(repo)}" target="_blank" rel="noopener">${svg('<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.7 5 5 0 0 0-.1-3.8s-1.2-.3-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.7 5.1 2 5.1 2a5 5 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.5 9.5c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/>')}${ghLabel}</a>
        ${demo}
      </div>
    </div>
    <div class="p-art" aria-hidden="true">
      <span class="p-art-orbit p-art-orbit--one"></span><span class="p-art-orbit p-art-orbit--two"></span>
      <span class="p-art-index">${position}</span>
      <span class="p-art-icon">${svg(p.icon)}</span>
      <div class="p-art-stack">${p.tech.slice(0,3).map(t => `<span>${t}</span>`).join('')}</div>
      <span class="p-art-caption">BUILT WITH PURPOSE</span>
    </div>
  </article>`;
}).join('');
const projectSlides = [...$('#projectsGrid').querySelectorAll('.project')];
const projectDots = $('#projectDots'), projectCount = $('#projectCount');
let activeProject = 0;
projectDots.innerHTML = PROJECTS.map((p, i) => `<button class="slider-dot" type="button" aria-label="Go to project ${i+1}: ${esc(p.name)}" aria-pressed="${i === 0}"></button>`).join('');
function showProject(index){
  activeProject = (index + projectSlides.length) % projectSlides.length;
  $('#projectsGrid').style.setProperty('--active-slide', `${activeProject * -100}%`);
  projectSlides.forEach((slide, i) => {
    const active = i === activeProject;
    slide.setAttribute('aria-hidden', String(!active));
    slide.inert = !active;
    projectDots.children[i].setAttribute('aria-pressed', String(active));
  });
  projectCount.textContent = `${String(activeProject + 1).padStart(2,'0')} / ${String(projectSlides.length).padStart(2,'0')}`;
}
$('#projectPrev').addEventListener('click', () => showProject(activeProject - 1));
$('#projectNext').addEventListener('click', () => showProject(activeProject + 1));
projectDots.addEventListener('click', e => {
  const dot = e.target.closest('.slider-dot');
  if (dot) showProject([...projectDots.children].indexOf(dot));
});
$('#projectSlider').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); showProject(activeProject - 1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); showProject(activeProject + 1); }
});
showProject(0);
projectSlides.forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

/* Soft skills */
const softIcon = '<path d="M20 6 9 17l-5-5"/>';
$('#softGrid').innerHTML = SOFT.map(s => `<div class="soft-item">${svg(softIcon)}<span>${s}</span></div>`).join('');

/* Mobile nav */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks'), menuIcon = $('#menuIcon');
function setMenu(open){
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuIcon.setAttribute('d', open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
const certificateModal = $('#certificateModal'), certificateTriggers = [...document.querySelectorAll('[data-certificate]')], closeCertificateBtn = $('#closeCertificate');
let certificateTrigger = null;
function setupCredentialToggle(toggle, items){
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    const open = !expanded;
    if (!open && items.contains(document.activeElement)) toggle.focus();
    toggle.setAttribute('aria-expanded', String(open));
    items.hidden = !open;
    items.classList.toggle('is-open', open);
  });
}
setupCredentialToggle($('#certificatesToggle'), $('#certificateItems'));
setupCredentialToggle($('#offerLettersToggle'), $('#offerLetterItems'));
function showCertificate(e){
  const trigger = e.currentTarget;
  certificateTrigger = trigger;
  const data = trigger.dataset;
  const certificateKind = $('#certificateKind'), certificateImage = $('#certificateImage'), certificateDocument = $('#certificateDocument'), certificateProof = $('#certificateProof'), certificatePreview = $('.certificate-preview');
  certificateKind.textContent = data.kind;
  certificateKind.dataset.verified = String(data.kind === 'VERIFIED CERTIFICATE');
  certificateKind.classList.toggle('offer-kicker', data.kind === 'OFFER LETTER');
  $('#certificateTitle').textContent = data.title;
  $('#certificateDescription').textContent = data.description;
  const isPdf = data.format === 'pdf';
  certificatePreview.classList.toggle('is-document', isPdf);
  certificateImage.hidden = isPdf;
  certificateDocument.hidden = !isPdf;
  if (isPdf) {
    certificateDocument.title = data.imageAlt;
    certificateDocument.src = `${data.image}#toolbar=0&navpanes=0&view=FitH`;
  } else {
    certificateDocument.src = 'about:blank';
    certificateImage.src = data.image;
    certificateImage.alt = data.imageAlt;
  }
  $('#certificateMeta').textContent = data.meta;
  certificateProof.href = data.proof;
  certificateProof.download = isPdf ? (data.download || 'Mani-Sharma-M.pdf') : '';
  certificateProof.textContent = `${data.proofLabel} ↗`;
  certificateModal.hidden = false;
  closeCertificateBtn.focus();
}
function closeCertificate(){
  if (!certificateModal.hidden) {
    certificateModal.hidden = true;
    $('#certificateDocument').src = 'about:blank';
    certificateTrigger.focus();
  }
}
certificateTriggers.forEach(trigger => trigger.addEventListener('click', showCertificate));
closeCertificateBtn.addEventListener('click', closeCertificate);
certificateModal.addEventListener('click', e => { if (e.target === certificateModal) closeCertificate(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { setMenu(false); closeResume(); closeCertificate(); }
  if (e.key === 'Tab' && !certificateModal.hidden) {
    const focusable = [...certificateModal.querySelectorAll('button:not([disabled]), a[href]')];
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* Active nav link */
const links = [...navLinks.querySelectorAll('a')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['about','skills','projects','certifications','experience','education','contact'].forEach(id => io.observe(document.getElementById(id)));

/* Technology ticker */
const stackMarquee = $('#stackMarquee'), tickerToggle = $('#tickerToggle');
tickerToggle.addEventListener('click', () => {
  const paused = stackMarquee.classList.toggle('is-paused');
  tickerToggle.setAttribute('aria-pressed', String(paused));
  tickerToggle.title = paused ? 'Resume animation' : 'Pause animation';
  tickerToggle.innerHTML = svg(paused ? '<path d="M7 4v16l13-8z"/>' : '<path d="M8 5v14M16 5v14"/>');
});

/* Scroll reveals */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const revealItems = [...document.querySelectorAll('.sec-head, .about-intro, .journey, .journey-item, .skill-group, .project-slider, .t-item, .edu, .soft-item, .c-item, #contactForm, footer .f-id, footer .socials, .f-copy')];
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', `${index % 4 * 70}ms`);
    revealObserver.observe(item);
  });
}

/* Back to top */
const toTop = $('#toTop'), floatingContact = $('#floatingContact');
function updateFloatingActions(){
  const show = scrollY > 520;
  toTop.classList.toggle('show', show);
  floatingContact.classList.toggle('show', show);
  floatingContact.setAttribute('aria-hidden', String(!show));
  floatingContact.tabIndex = show ? 0 : -1;
}
addEventListener('scroll', updateFloatingActions, { passive: true });
updateFloatingActions();
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

/* Resume */
const resumeBtn = $('#resumeBtn'), modal = $('#resumeModal');
if (CONFIG.resumeUrl) {
  resumeBtn.href = CONFIG.resumeUrl;
  resumeBtn.download = CONFIG.resumeUrl.split('/').pop() || 'Mani-Sharma-Resume';
}
else resumeBtn.addEventListener('click', e => { e.preventDefault(); modal.hidden = false; $('#closeModal').focus(); });
function closeResume(){ if (!modal.hidden) { modal.hidden = true; resumeBtn.focus(); } }
$('#closeModal').addEventListener('click', closeResume);
modal.addEventListener('click', e => { if (e.target === modal) closeResume(); });

/* Copy helpers */
async function copyText(text, btn){
  const old = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
  catch { btn.textContent = 'Select & copy'; const sel = getSelection(); const r = document.createRange(); const t = btn.closest('.c-item, .result')?.querySelector('span, pre'); if (t) { r.selectNodeContents(t); sel.removeAllRanges(); sel.addRange(r); } }
  setTimeout(() => btn.textContent = old, 1800);
}
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copyText(CONFIG[b.dataset.copy], b)));

/* Contact form */
const form = $('#contactForm');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email, like name@company.com.',
  subject: v => v.trim().length >= 3 || 'Add a short subject.',
  message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
};
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true, first = null;
  for (const [k, test] of Object.entries(rules)) {
    const el = form.elements[k], res = test(el.value), f = el.closest('.field');
    const bad = res !== true;
    f.classList.toggle('invalid', bad);
    f.querySelector('.err').textContent = bad ? res : '';
    el.setAttribute('aria-invalid', bad);
    if (bad) { ok = false; first = first || el; }
  }
  if (!ok) { first.focus(); return; }
  const d = Object.fromEntries(new FormData(form));
  const message = `${d.message.trim()}\n\n— ${d.name.trim()}\n${d.email.trim()}`;
  const body = `To: ${CONFIG.email}\nSubject: ${d.subject.trim()}\n\n${message}`;
  $('#resultText').textContent = `Your email draft is ready. Open it in your email app and press Send, or copy the message and email it to ${CONFIG.email}.`;
  $('#resultBody').textContent = body;
  $('#openEmail').href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject.trim())}&body=${encodeURIComponent(message)}`;
  $('#formResult').hidden = false;
  $('#copyMsg').onclick = function(){ copyText(body, this); };
});
form.addEventListener('input', e => {
  const f = e.target.closest('.field');
  if (f && f.classList.contains('invalid') && rules[e.target.name](e.target.value) === true) { f.classList.remove('invalid'); f.querySelector('.err').textContent = ''; }
});
