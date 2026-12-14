import {dressGoal} from './goal-motion.js';
import { mountGoalCase } from './goal-case.js';
import { mountCase } from './case-studies.js';
import { addCaseDepth } from './case-extra.js';
import { mountLabs } from './motion-labs.js';
import { mountAppStudio } from './app-studio.js?v=1214b';
import { mountProjectDirection } from './project-directions.js';

const key = new URLSearchParams(location.search).get('project') === 'echo' ? 'echo' : 'goal';
const host = document.querySelector('#case');
const dialog = document.querySelector('#image-dialog');
document.title = key.toUpperCase() + ' — Lisa Hu';
document.body.dataset.project = key;
host.classList.add(key + '-story');

try {
  if (key === 'goal') {
    mountGoalCase(host);
    mountAppStudio(host, key);
    host.querySelector('#goal-prototype-slot').after(host.querySelector('#goal-app'));
  } else {
    mountCase(host, key);
    addCaseDepth(host, key);
    mountLabs(host, key);
    mountAppStudio(host, key);
    mountProjectDirection(host, key);
  }
} catch (error) {
  console.error('Project failed to initialize', error);
  if (!host.querySelector('h1')) {
    const message = document.createElement('p');
    message.textContent = '项目详情加载失败。';
    const back = document.createElement('a');
    back.href = '#projects';
    back.className = 'case-back';
    back.textContent = '返回项目集';
    host.replaceChildren(message, back);
  }
}

for (const link of host.querySelectorAll('a[href="#projects"],a[href^="#project/"]')) {
  link.setAttribute('href', '../' + link.hash);
  link.target = '_parent';
}
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || dialog.open || event.defaultPrevented) return;
  host.querySelector('.case-back')?.click();
});

if (key === 'goal') {
  upgradePhoneScreens().catch((error) => console.warn('Using project image previews', error));
}

async function upgradePhoneScreens() {
  const response = await fetch('./app-screens.json');
  if (!response.ok) throw new Error('Prototype screens could not be loaded');
  const designs = await response.json();
  const resize = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      target.querySelector('.case-screen').style.transform =
        'scale(' + contentRect.width / 430 + ',' + contentRect.height / 932 + ')';
    }
  });
  for (const phone of host.querySelectorAll('.r-phone[data-screen-open]')) {
    const artboard = designs[phone.dataset.screenOpen];
    if (!artboard) continue;
    const template = document.createElement('template');
    template.innerHTML = artboard;
    if (phone.dataset.screenOpen === '156:13083') {
      // Use the complete camera navigation, without the older menu underneath it.
      const oldNavigation = template.content.querySelector('[data-node-id="151:18143"]');
      const cameraNavigation = oldNavigation?.querySelector('[data-node-id="156:13092"]');
      if (cameraNavigation) oldNavigation.replaceWith(cameraNavigation);
      template.content.querySelector('[data-node-id="156:13083"]').classList.add('camera-preview');
      // The display preview shows the camera's idle state without its temporary hint.
      for (const hint of template.content.querySelectorAll('[data-node-id="151:18060"], [data-node-id="151:18061"]')) {
        hint.remove();
      }
      for (const photo of template.content.querySelectorAll('img[src$="fc3dc632-fdc7-4dd6-989b-4c8ab0b994b3.webp"]')) {
        photo.src = 'assets/goal-camera-photo.jpg';
      }
    }
    for (const control of template.content.querySelectorAll('button, a')) {
      const placeholder = document.createElement('span');
      placeholder.className = control.className;
      placeholder.style.cssText = control.style.cssText;
      placeholder.append(...control.childNodes);
      control.replaceWith(placeholder);
    }
    const preview = document.createElement('span');
    preview.className = 'case-screen studio-stage';
    preview.inert = true;
    preview.setAttribute('aria-hidden', 'true');
    preview.append(template.content);
    if(key==='goal') dressGoal(preview,phone.dataset.screenOpen,null,false);
    preview.style.transform = 'scale(' + phone.clientWidth / 430 + ',' + phone.clientHeight / 932 + ')';
    phone.replaceChildren(preview);
    resize.observe(phone);
  }
}

const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const inPortfolio = parent !== self && new URLSearchParams(location.search).has('embedded');
if (inPortfolio) {
  host.addEventListener('click', (event) => {
    const link = event.target.closest('a[target="_parent"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    parent.postMessage({type:'project-navigation', hash:link.hash}, location.origin);
  });
}

function stageProject() {
  if (!motionAllowed || !Element.prototype.animate) return;
  const cover = host.querySelector('#goal-intro, #echo-intro');
  const introductory = cover ? [
    cover.querySelector('img'),
    cover.querySelector('h1'),
    cover.querySelector('.r-cover-bottom, .editorial-intro-bottom'),
  ].filter(Boolean) : [];
  introductory.forEach((node, index) => {
    node.animate([{ opacity:0, translate:'0 14px' },{ opacity:1, translate:'0 0' }],
      { duration:510, delay:index * 100, fill:'backwards', easing:'cubic-bezier(.16,1,.3,1)' });
  });
  const sections = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      sections.unobserve(entry.target);
      const chapters = [...entry.target.querySelectorAll('h2, h3, figure, .r-layer-phones, .bi-table')]
        .filter((node, _, list) => !list.some((other) => other !== node && other.contains(node)))
        .slice(0, 6);
      chapters.forEach((node, index) => {
        node.animate([{ opacity:0, translate:'0 14px' },{ opacity:1, translate:'0 0' }],
          { duration:420, delay:index * 50, fill:'backwards', easing:'cubic-bezier(.16,1,.3,1)' });
      });
    }
  }, { root:host, threshold:.07 });
  host.querySelectorAll(':scope > section').forEach((section) => {
    if (section !== cover) sections.observe(section);
  });
}
if (inPortfolio) {
  const onReveal = (event) => {
    if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'reveal-project') return;
    removeEventListener('message', onReveal);
    stageProject();
  };
  addEventListener('message', onReveal);
} else {
  stageProject();
}
