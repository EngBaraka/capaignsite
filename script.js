/* Public script: reads localStorage and renders site sections; handles modals & supporter form */

// Keys: allianceLogo, manifesto, aspirants (object), delegates (array), votingUpdates (array), supporters (array)
const LS = {
  LOGO: 'allianceLogo',
  MANIFESTO: 'manifesto',
  ASPIRANTS: 'aspirants_v1', // object keyed by position
  DELEGATES: 'delegates_v1',
  VOTING: 'votingUpdates',
  SUPPORTERS: 'supporters_v1'
};

// Default sample data (only if LS empty)
const defaultAspirants = {
  Chairperson: { name: 'Vacant', school: '—', position: 'Chairperson', photo: 'img/default-person.png' },
  'Vice Chairperson': { name: 'Vacant', school: '—', position: 'Vice Chairperson', photo: 'img/default-person.png' },
  'Secretary General': { name: 'Vacant', school: '—', position: 'Secretary General', photo: 'img/default-person.png' },
  'Academic & Finance Secretary': { name: 'Vacant', school: '—', position: 'Academic & Finance Secretary', photo: 'img/default-person.png' },
  'Sports & Social Welfare Secretary': { name: 'Vacant', school: '—', position: 'Sports & Social Welfare Secretary', photo: 'img/default-person.png' }
};
const defaultDelegates = [
  // example entries (optional)
];

// helpers
function readLS(key, fallback){ try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback }catch(e){return fallback}}
function writeLS(key, val){ localStorage.setItem(key, JSON.stringify(val)) }

// render logo
function renderLogo(){
  const src = localStorage.getItem(LS.LOGO);
  const img = document.getElementById('allianceLogo');
  const placeholder = document.getElementById('logoPlaceholder');
  if (src){ img.src = src; img.style.display='block'; placeholder.style.display='none' }
  else { img.style.display='none'; placeholder.style.display='block' }
}

// manifesto modal
const manifestoModal = document.getElementById('manifestoModal');
const manifestoBody = document.getElementById('manifestoBody');
const readManifestoBtn = document.getElementById('readManifestoBtn');
const closeManifesto = document.getElementById('closeManifesto');

function renderManifesto(){
  const m = localStorage.getItem(LS.MANIFESTO) || 'Our coalition stands for transparency, inclusion and progress for all MKU students.';
  manifestoBody.innerHTML = `<p>${m.replace(/\n/g,'<br>')}</p>`;
}
readManifestoBtn.addEventListener('click', ()=> {
  renderManifesto();
  manifestoModal.classList.add('show');
  manifestoModal.setAttribute('aria-hidden','false');
});
closeManifesto.addEventListener('click', ()=> {
  manifestoModal.classList.remove('show');
  manifestoModal.setAttribute('aria-hidden','true');
});
manifestoModal.addEventListener('click', (e) => { if (e.target === manifestoModal) { manifestoModal.classList.remove('show') } });

// aspirants rendering (square)
function renderAspirants(){
  let asp = readLS(LS.ASPIRANTS, null);
  if (!asp){ asp = defaultAspirants; writeLS(LS.ASPIRANTS, asp); }
  const grid = document.getElementById('aspirantsGrid');
  grid.innerHTML = '';
  const order = ['Chairperson','Vice Chairperson','Secretary General','Academic & Finance Secretary','Sports & Social Welfare Secretary'];
  order.forEach(pos => {
    const a = asp[pos] || { name:'Vacant', school:'—', position:pos, photo:'img/default-person.png' };
    const div = document.createElement('div'); div.className='asp-card';
    div.innerHTML = `
      <img src="${a.photo}" class="asp-photo" alt="${a.name}">
      <div class="asp-name">${a.name}</div>
      <div class="asp-school">${a.school}</div>
      <div class="asp-pos">${a.position}</div>
    `;
    grid.appendChild(div);
  });
}

// delegates rendering grouped by school
function renderDelegates(){
  const schools = ['School of Business','School of Social Sciences','School of Computing and informatics','School of Finance and Accounting'];
  const delegates = readLS(LS.DELEGATES, defaultDelegates);
  const wrapper = document.getElementById('delegatesWrapper');
  wrapper.innerHTML = '';
  schools.forEach(s => {
    const group = document.createElement('div'); group.className='school-group';
    group.innerHTML = `<div class="school-title">${s}</div>`;
    const list = document.createElement('div'); list.className='delegate-list';
    const filtered = delegates.filter(d => d.school === s);
    if (filtered.length===0){
      list.innerHTML = `<p class="muted">No delegates listed for ${s}.</p>`;
    } else {
      filtered.forEach(d => {
        const c = document.createElement('div'); c.className='delegate-card';
        c.innerHTML = `<img class="delegate-photo" src="${d.photo}" alt="${d.name}"><div class="delegate-name">${d.name}</div><div class="delegate-reg">${d.regno}</div>`;
        list.appendChild(c);
      });
    }
    group.appendChild(list);
    wrapper.appendChild(group);
  });
}

// voting posts
function renderVoting(){
  const posts = readLS(LS.VOTING, []);
  const out = document.getElementById('votingPosts');
  out.innerHTML = '';
  if (!posts.length) out.innerHTML = '<p class="muted">No voting updates yet.</p>';
  posts.forEach(p => {
    const el = document.createElement('div'); el.className='voting-post';
    el.textContent = `🗳️ ${p}`;
    out.appendChild(el);
  });
}

// supporter modal
const supporterModal = document.getElementById('supporterModal');
const countMeBtn = document.getElementById('countMeBtn');
const closeSupporter = document.getElementById('closeSupporter');
const supporterForm = document.getElementById('supporterForm');

countMeBtn.addEventListener('click', ()=> { supporterModal.classList.add('show'); supporterModal.setAttribute('aria-hidden','false') });
closeSupporter.addEventListener('click', ()=> { supporterModal.classList.remove('show') });
supporterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('supName').value.trim();
  const school = document.getElementById('supSchool').value.trim();
  const contact = document.getElementById('supContact').value.trim();
  const supporters = readLS(LS.SUPPORTERS, []);
  supporters.push({ name, school, contact, created: new Date().toISOString() });
  writeLS(LS.SUPPORTERS, supporters);
  alert('Thanks! You have been added to the supporter list.');
  supporterModal.classList.remove('show');
  supporterForm.reset();
});
//footer year
document.getElementById("year").textContent = new Date().getFullYear();

// admin quick link (prompts credentials; tells user to open admin.html for full management)
document.getElementById('adminLink').addEventListener('click', (e)=>{
  e.preventDefault();
  const user = prompt('Admin username:');
  const pass = prompt('Admin password:');
  if (user==='admin' && pass==='12345') {
    window.location.href = 'admin.html';
  } else {
    alert('Access denied.');
  }
});

// init
document.getElementById('year').textContent = new Date().getFullYear();
renderLogo();
renderManifesto();
renderAspirants();
renderDelegates();
renderVoting();


