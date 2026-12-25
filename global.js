const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
function setMenu(open) {
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);
  toggle.textContent = open ? '×' : '☰';
}
toggle.onclick = () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
nav.onclick = () => setMenu(false);
document.addEventListener('click',event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const choices = document.querySelector('.choices');
const questions = [...choices.querySelectorAll('button')];
choices.hidden = false;
choices.setAttribute('role', 'tablist');
function selectQuestion(selected) {
  questions.forEach(tab => {
    const active = selected === tab;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.tabIndex = active ? 0 : -1;
    tab.setAttribute('aria-selected', active);
    panel.hidden = !active;
  });
}
questions.forEach((tab, index) => {
  const panel = document.getElementById(tab.getAttribute('aria-controls'));
  tab.id = panel.id + '-tab';
  tab.setAttribute('role', 'tab');
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.onclick = () => selectQuestion(tab);
  tab.onkeydown = event => {
    const next = {Home:0, End:questions.length-1, ArrowLeft:index-1, ArrowRight:index+1,
      ArrowUp:index-1, ArrowDown:index+1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = questions[(next + questions.length) % questions.length];
    selectQuestion(target);
    target.focus();
  };
});
selectQuestion(questions[0]);

const canvas = document.querySelector('canvas');
function drawContours() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio,2);
  canvas.width = width*ratio;
  canvas.height = height*ratio;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  const ink = ctx.createLinearGradient(0,0,width,0);
  ink.addColorStop(.12,'#28aaa900');
  ink.addColorStop(.59,'#41b9bc65');
  ink.addColorStop(1,'#488ecd60');
  ctx.strokeStyle=ink;
  ctx.lineWidth=.8;
  for(let line=0;line<48;line++){
    const offset=line/47;
    ctx.beginPath();
    ctx.moveTo(0,height*(1.12-offset*.2));
    ctx.bezierCurveTo(width*.37,height*(.6+offset*.46),width*.49,height*(1.42-offset*.91),width*.72,height*(.67-offset*.36));
    ctx.bezierCurveTo(width*.84,height*(.25+offset*.46),width*.94,height*(.34-offset*.26),width*1.04,height*(.03+offset*.44));
    ctx.stroke();
  }
}
new ResizeObserver(drawContours).observe(canvas);
const pictures = ['app-map.jpg','app-gaps.jpg','app-tenders.jpg'];
const tabs = document.querySelectorAll('.tabs button');
const capture = document.querySelector('.capture');
const summary = document.querySelector('#summary');
const enlarge = document.querySelector('.barline a');
tabs.forEach((tab,index) => {
  tab.onclick = () => {
    tabs.forEach(button => button.setAttribute('aria-pressed',button === tab));
    summary.hidden = index !== 0;
    capture.hidden = index === 0;
    if(index) {
      capture.src = pictures[index];
      capture.alt = tab.textContent + ' screenshot';
    }
    enlarge.href = pictures[index];
  };
});
const modal = document.querySelector('dialog');
const full = modal.querySelector('img');
document.querySelectorAll('.zoom').forEach(button => {
  button.onclick = event => {
    if (!modal.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    full.src = button.href;
    full.alt = button.querySelector('img')?.alt || (summary.hidden ? capture.alt : 'Ibandronic acid register map and legend');
    modal.showModal();
    full.parentElement.scrollLeft = 0;
  };
});
modal.querySelector('button').onclick = () => modal.close();
modal.onclick = event => {
  if(event.target === modal) modal.close();
};
const video = document.querySelector('video');
document.querySelectorAll('[data-seek]').forEach(button => {
  button.onclick = () => {
    video.currentTime = Number(button.dataset.seek);
    video.play().catch(() => video.controls = true);
  };
});
