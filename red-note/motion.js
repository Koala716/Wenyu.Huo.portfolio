const film = document.querySelector('.film');
const slides = [...film.querySelectorAll('figure')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
function center(slide) {
  return slide.offsetLeft + slide.offsetWidth / 2 - film.clientWidth / 2;
}
function update() {
  let index = 0;
  for (let i = 1; i < slides.length; i++) {
    if (Math.abs(center(slides[i]) - film.scrollLeft) < Math.abs(center(slides[index]) - film.scrollLeft)) index = i;
  }
  if (index === current) return;
  slides[current]?.classList.remove('active');
  current = index;
  const slide = slides[current];
  slide.classList.add('active');
  document.querySelector('#step-origin').textContent = slide.dataset.origin;
  document.querySelector('#step-title').textContent = slide.dataset.title;
  const subtitle = document.querySelector('#step-subtitle');
  subtitle.textContent = slide.dataset.subtitle;
  subtitle.style.visibility = slide.dataset.subtitle ? 'visible' : 'hidden';
  document.querySelector('#step-copy').textContent = slide.dataset.copy;
}
function go(index) {
  if (!slides[index]) return;
  film.scrollTo({left:center(slides[index]),behavior:reduceMotion.matches?'instant':'smooth'});
}
film.addEventListener('keydown', event => {
  const targets = {ArrowLeft:current - 1,ArrowRight:current + 1,Home:0,End:slides.length - 1};
  if (event.key in targets) {event.preventDefault();go(targets[event.key]);}
});
let wheelTime = 0;
film.addEventListener('wheel', event => {
  if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  const target = current + Math.sign(event.deltaY);
  if (!slides[target]) return;
  event.preventDefault();
  if (performance.now() - wheelTime > 350) {
    go(target);
    wheelTime = performance.now();
  }
}, {passive:false});
film.addEventListener('scroll', update, {passive:true});
new ResizeObserver(update).observe(film);
update();
const hero = document.querySelector('.hero');
let motionFrame = 0;
function drawCover() {
  motionFrame = 0;
  const distance = -hero.getBoundingClientRect().top;
  const drift = reduceMotion.matches ? 0 : Math.max(0, Math.min(1, distance / hero.offsetHeight)) * 20;
  hero.style.setProperty('--cover-drift', drift + 'px');
}
function scheduleCover() {
  if (!motionFrame) motionFrame = requestAnimationFrame(drawCover);
}
addEventListener('scroll', scheduleCover, {passive:true});
reduceMotion.addEventListener('change', scheduleCover);
drawCover();
if ('IntersectionObserver' in window) {
  const focusObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('in-focus', entry.isIntersecting);
  }, {rootMargin:'-30% 0px -35%'});
  document.querySelectorAll('.specs article').forEach(article => focusObserver.observe(article));
}
if (parent !== self && new URLSearchParams(location.search).has('embedded')) {
  const back = () => parent.postMessage({type:'project-navigation',hash:'#projects'},location.origin);
  document.querySelector('.back').addEventListener('click',event => {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey) {event.preventDefault();back();}
  });
  addEventListener('keydown',event => {if (event.key === 'Escape') back();});
}
const chapterNav = document.querySelector('.chapters');
const chapterLinks = [...chapterNav.querySelectorAll('a')];
const chapterTargets = chapterLinks.map(link => document.querySelector(link.hash));
function markChapter() {
  const cutoff = document.querySelector('.bar').getBoundingClientRect().bottom + 24;
  let selected = chapterTargets.findLastIndex(target => target.getBoundingClientRect().top <= cutoff);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) selected = chapterLinks.length - 1;
  chapterLinks.forEach((link, i) => {
    if (i !== selected) link.removeAttribute('aria-current');
    else if (!link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current','location');
      chapterNav.scrollLeft += link.getBoundingClientRect().left - chapterNav.getBoundingClientRect().left - (chapterNav.clientWidth-link.offsetWidth)/2;
    }
  });
}
addEventListener('scroll',markChapter,{passive:true});
addEventListener('resize',markChapter);
addEventListener('load',markChapter);
markChapter();

const nextProject = document.querySelector('.next-project');
nextProject.addEventListener('click', event => {
  if (parent !== self && new URLSearchParams(location.search).has('embedded') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    parent.postMessage({type:'project-navigation',hash:'#project/goal'},location.origin);
  }
});
const strategy = document.querySelector('#strategy .cards');
if ('IntersectionObserver' in window) {
  strategy.classList.add('reveal-ready');
  const strategyObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      strategy.classList.add('revealed');
      strategyObserver.disconnect();
    }
  }, {threshold:.15});
  strategyObserver.observe(strategy);
}
// Reserve the tallest caption at the current width across every slide.
const caption = document.querySelector('.step-copy > div');
let captionWidth = 0;
function sizeCaption() {
  const width = caption.getBoundingClientRect().width;
  if (!width) return;
  const measure = caption.cloneNode(true);
  measure.removeAttribute('aria-live');
  measure.querySelectorAll('[id]').forEach(el => {
    const original = caption.querySelector('#' + el.id);
    const computed = getComputedStyle(original);
    for (const property of ['font','line-height','letter-spacing','margin','max-width','min-block-size']) {
      el.style.setProperty(property,computed.getPropertyValue(property));
    }
    el.removeAttribute('id');
  });
  Object.assign(measure.style,{position:'fixed',left:'-10000px',top:'0',width:width+'px',height:'auto',minHeight:'0',visibility:'hidden',pointerEvents:'none'});
  caption.parentElement.append(measure);
  let height = 0;
  for (const slide of slides) {
    measure.querySelector('.flow-origin').textContent = slide.dataset.origin;
    measure.querySelector('h2').textContent = slide.dataset.title;
    measure.querySelector('h3').textContent = slide.dataset.subtitle || ' ';
    measure.querySelector('p:not(.flow-origin)').textContent = slide.dataset.copy;
    height = Math.max(height,measure.getBoundingClientRect().height);
  }
  measure.remove();
  caption.style.minHeight = Math.ceil(height)+'px';
  captionWidth = width;
}
new ResizeObserver(() => {
  if (Math.abs(caption.getBoundingClientRect().width-captionWidth) > .5) sizeCaption();
}).observe(caption);
document.fonts.ready.then(sizeCaption);
sizeCaption();
