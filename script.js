
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
menuIcon.addEventListener('click', ()=>{
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});
if(typeof Typed !== 'undefined'){
  new Typed('.typed-role',{
    strings:['Web Developer','MERN Stack Developer','Java Learner'],
    typeSpeed:90,
    backSpeed:60,
    backDelay:1200,
    loop:true
  });
}
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');
const observerOptions = { root:null, rootMargin:'-20% 0px -40% 0px', threshold:0 };
const obsCallback = entries => {
  entries.forEach(entry=>{
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`.navbar a[href="#${id}"]`);
    if(entry.isIntersecting){
      navLinks.forEach(l=>l.classList.remove('active'));
      if(link) link.classList.add('active');
    }
  });
};
const observer = new IntersectionObserver(obsCallback, observerOptions);
sections.forEach(sec=>observer.observe(sec));
const skillData = [
  {name:'HTML',percent:90},
  {name:'CSS',percent:85},
  {name:'JavaScript',percent:85},
  {name:'React + Redux',percent:80},
  {name:'Node.js + Express',percent:75},
  {name:'MongoDB',percent:70},
  {name:'MySQL',percent:65},
  {name:'Java DSA',percent:80},
];
const skillsContainer = document.querySelector('.skills-grid');
if(skillsContainer){
  skillsContainer.innerHTML='';
  skillData.forEach(skill=>{
    skillsContainer.innerHTML+=`
      <div class="skill-card">
        <div class="skill-icon">💻</div>
        <h3>${skill.name}</h3>
        <div class="progress-wrap" data-progress="${skill.percent}">
          <div class="progress-bar"><span></span></div>
          <div class="progress-percent">0%</div>
        </div>
      </div>
    `;
  });
  const progressWraps = document.querySelectorAll('.progress-wrap');
  const progObserver = new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const wrap=entry.target;
        const percent=parseInt(wrap.getAttribute('data-progress'),10)||0;
        const bar=wrap.querySelector('.progress-bar span');
        const percentText=wrap.querySelector('.progress-percent');
        setTimeout(()=>{bar.style.width=percent+'%'},120);
        let start=0;
        const duration=1000;
        const stepTime=Math.abs(Math.floor(duration/(percent||1)));
        const timer=setInterval(()=>{
          start+=1;
          percentText.textContent=start+'%';
          if(start>=percent) clearInterval(timer);
        },stepTime);
        obs.unobserve(wrap);
      }
    });
  },{root:null,threshold:0.35});
  progressWraps.forEach(w=>progObserver.observe(w));
}
const modal = document.querySelector('#projectModal');
const modalBody = document.querySelector('#modalBody');
const modalClose = document.querySelector('#modalClose');
document.querySelectorAll('.project-circle').forEach(proj=>{
  proj.addEventListener('click', ()=>{
    modal.classList.add('show');
    const title = proj.querySelector('h4')?.innerText || '';
    const desc = proj.querySelector('p')?.innerText || '';
    const imgSrc = proj.querySelector('img')?.src || '';
    modalBody.innerHTML=`<img src="${imgSrc}"><h3>${title}</h3><p>${desc}</p>`;
  });
});
modalClose.addEventListener('click', ()=>modal.classList.remove('show'));
modal.addEventListener('click', e=>{if(e.target===modal) modal.classList.remove('show');});

