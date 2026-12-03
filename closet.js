'use strict';

const wardrobe = document.querySelector('.wardrobe');
const pages = wardrobe.querySelector('.wardrobe-pages');
const tabs = document.querySelector('.wardrobe-tabs');
const card = document.querySelector('.item-card');
const cardImage = card.querySelector('img');
const entry = document.querySelector('.entry');
const overlay = document.querySelector('.item-overlay');
let activeItemButton;
const sections = [
  {name: '안꾸', material: '색연필', color: 'blue'},
  {name: '꾸안꾸', material: '수채화', color: 'mint'},
  {name: '꾸꾸꾸', material: '실사', color: 'pink'}
];
const descriptions = {
  '1-1': "집에서 항상 입는 나의 단짝 홈웨어 룩!\n이걸 입으면 귀여움력이 상승하는 것 같아서\n기분이 좋다. ㅎㅎ",
  '1-2': '엄마가 사 준 뉴발란스 트레이닝 팬츠.\n통이 넓고 두꺼워 겨울에도 입기 좋다.\n회색이라 어떤 옷이든 잘 어울려!',
  '1-3': '중학생 때부터 입었던 잠옷.\n너무 편해서 아직까지 소중히 입고 있다.',
  '1-4': "언제 어디든 편하고 무난하게 걸칠 수 있는 재킷!\n녹색을 좋아해 자주 손이 간다.",
  '1-5': "꽃무늬라 밖에서는 입지 못하지만...\n여름이건 겨울이건 집에서는 항상 입는다.\n고무줄이 느슨해서 입기 편해!",
  '2-1': "과잠이라 너무 덥거나 추운 날씨가 아니라면!\n어디든 걸칠 수 있다.\n다들 입고 있기 때문에 소속감이 들어서 좋아~",
  '2-2': "기모 안감이 있어 가을과 겨울에 입기 좋은 옷.\n브라운 컬러라 어떤 옷이든 소화 가능!",
  '2-3': "기장이 길어서 티셔츠랑 같이 입었을 때\n오버핏처럼 보여서 좋다.\n최근 지퍼가 고장 나서 매일 아침 고생 중…",
  '2-4': '주로 발표를 할 때 학교에 입고 오는 치마이다.\n차분하고 지적으로 보이고 싶어!',
  '2-5': "최근 부츠컷이 유행한다고 해서 구매해 봤다.\n기장이 너무 길어 굽이 있는 신발이 아니라면\n조금 질질 끌린다는 게 함정…",
  '3-1': "옷을 잘 입는 사람들의 공통점은\n레이어드를 잘하는 것이라 생각한다.\n나도 패피가 된다면 소화해 보고 싶어!",
  '3-2': "반짝이는 핑크 스팽글이 마치..\n옛날 아이돌 뮤직비디오에 나오는 의상 같다.\n다들 한 번쯤은 생각하지 않는가?\n엄청 튀는 옷을 입어 보고 싶다고…!",
  '3-3': "비슷한 옷을 자라에서 구매했지만..\n도트무늬에 도전하는 게 무서워서\n아직 밖에서 입어 본 적은 없다.",
  '3-4': "백화점에서 팔 법한 어른 옷이라\n나중에 도전해 보고 싶다.\n개인적으로 코트는 단추가 많을수록\n멋있다고 생각한다.",
  '3-5': "뭔가 오토바이를 타면서 입어야 할 것 같은 옷…\n나는 멋있는 옷이 잘 안 어울리는 편이어서\n그런지 동경하게 된다."
};
const imagePath = item => 'asset-browse-' + item.id + '.webp';

function showItem(item, section, button) {
  card.dataset.color = section.color;
  cardImage.src = imagePath(item);
  cardImage.alt = item.name;
  document.querySelector('#item-name').textContent = item.name;
  document.querySelector('#item-style').textContent = section.name;
  const level = document.querySelector('#item-level');
  level.textContent = '★'.repeat(item.score) + '☆'.repeat(3 - item.score);
  level.setAttribute('aria-label', '별 ' + item.score + '개');
  document.querySelector('#item-material').textContent = section.material;
  document.querySelector('#item-description').textContent = descriptions[item.id];
  activeItemButton = button;
  overlay.hidden = false;
  entry.inert = true;
  card.show();
  card.querySelector('.item-close').focus();
}

sections.forEach((section, index) => {
  const panel = document.createElement('section');
  panel.className = 'wardrobe-page';
  panel.setAttribute('aria-label', section.name + ' 옷장 칸');
  panel.innerHTML = '<div class="compartment folds" aria-hidden="true"><span></span></div>' +
    '<div class="compartment accessories" aria-hidden="true"><i class="box"></i><i class="box"></i><i class="box"></i></div>' +
    '<div class="compartment hat-shelf" aria-hidden="true"><span></span><i></i></div>' +
    '<div class="compartment hanging"></div>' +
    '<div class="compartment drawer" aria-hidden="true"><span></span></div>' +
    '<div class="compartment lower-shelf" aria-hidden="true"><i class="shoes"></i><i class="bag"></i><i class="box"></i></div>';
  const hanging = panel.querySelector('.hanging');
  for (const item of OOTD.garments.filter(item => item.score === index + 1)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'garment';
    button.setAttribute('aria-label', item.name + ' 의상 정보');
    button.title = item.name;
    const hook = document.createElement('span');
    hook.className = 'hook';
    const picture = new Image();
    picture.src = imagePath(item);
    picture.alt = '';
    picture.draggable = false;
    button.append(hook, picture);
    button.addEventListener('click', () => showItem(item, section, button));
    hanging.append(button);
  }
  pages.append(panel);
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.textContent = section.name;
  tab.addEventListener('click', () => goTo(index));
  tabs.append(tab);
});

const panels = Array.from(pages.children);
const tabButtons = Array.from(tabs.children);
const [previous, next] = document.querySelectorAll('.wardrobe-step');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let drag = null;
let suppressClick = false;
const themeDetails = [
  document.querySelector('.entry-heading .diary-title'),
  document.querySelector('.diary-corners')
];
let themeAnimations = [];

function updateNavigation() {
  const color = sections[current].color;
  const changed = wardrobe.dataset.color && wardrobe.dataset.color !== color;
  wardrobe.dataset.color = color;
  if (changed && !reduceMotion.matches) {
    themeAnimations.forEach(animation => animation.cancel());
    themeAnimations = themeDetails.map(element => element.animate(
      [{opacity: .55}, {opacity: 1}], {duration: 270, easing: 'ease-out'}
    ));
  }
  tabButtons.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
  previous.disabled = current === 0;
  next.disabled = current === panels.length - 1;
}
function goTo(index) {
  const target = Math.max(0, Math.min(index, panels.length - 1));
  pages.scrollTo({left: target * pages.clientWidth, behavior: reduceMotion.matches ? 'instant' : 'smooth'});
}
updateNavigation();
previous.addEventListener('click', () => goTo(current - 1));
next.addEventListener('click', () => goTo(current + 1));
pages.addEventListener('scroll', () => {
  if (drag || !pages.clientWidth) return;
  const visible = Math.max(0, Math.min(panels.length - 1, Math.round(pages.scrollLeft / pages.clientWidth)));
  if (visible === current) return;
  current = visible;
  updateNavigation();
}, {passive: true});
pages.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
});
pages.addEventListener('pointerdown', event => {
  suppressClick = false;
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  drag = {start: event.clientX, left: pages.scrollLeft, page: Math.round(pages.scrollLeft / pages.clientWidth)};
});
pages.addEventListener('pointermove', event => {
  if (!drag) return;
  if (!event.buttons) { drag = null; pages.classList.remove('is-dragging'); return; }
  const distance = drag.start - event.clientX;
  if (!suppressClick && Math.abs(distance) < 8) return;
  suppressClick = true;
  if (!pages.hasPointerCapture(event.pointerId)) pages.setPointerCapture(event.pointerId);
  pages.classList.add('is-dragging');
  pages.scrollLeft = drag.left + distance * pages.clientWidth / pages.getBoundingClientRect().width;
});
function endDrag(event) {
  if (!drag) return;
  const {start, page} = drag;
  drag = null;
  pages.classList.remove('is-dragging');
  const distance = start - event.clientX;
  if (suppressClick) goTo(page + (Math.abs(distance) > 35 ? Math.sign(distance) : 0));
}
pages.addEventListener('pointerup', endDrag);
pages.addEventListener('pointercancel', endDrag);
pages.addEventListener('click', event => {
  if (!suppressClick || event.detail === 0) return;
  suppressClick = false;
  event.stopImmediatePropagation();
  event.preventDefault();
}, true);
overlay.addEventListener('click', () => card.close());
card.addEventListener('close', () => {
  overlay.hidden = true;
  entry.inert = false;
  activeItemButton?.focus({preventScroll: true});
});
card.addEventListener('keydown', event => {
  if (event.key === 'Escape') card.close();
  if (event.key === 'Tab') event.preventDefault();
});

const doorTrack = wardrobe.querySelector('.wardrobe-door-track');
const door = doorTrack.querySelector('.wardrobe-door');
const navigation = wardrobe.querySelector('.wardrobe-nav');
const dressUpLink = entry.querySelector('.dress-up-link');
let doorDrag = null;
let openingDoor = false;

doorTrack.hidden = false;
for (const control of [pages, navigation, dressUpLink]) control.inert = true;

function openDoor() {
  if (openingDoor) return;
  openingDoor = true;
  const restoreFocus = document.activeElement === door;
  door.style.setProperty('--slide', '104%');
  function revealWardrobe() {
    if (doorTrack.hidden) return;
    doorTrack.hidden = true;
    for (const control of [pages, navigation, dressUpLink]) control.inert = false;
    if (restoreFocus) pages.focus({preventScroll: true});
  }
  if (reduceMotion.matches) {
    revealWardrobe();
  } else {
    door.addEventListener('transitionend', revealWardrobe, {once: true});
    setTimeout(revealWardrobe, 400);
  }
}

door.addEventListener('pointerdown', event => {
  if (openingDoor || doorDrag || !event.isPrimary || event.button !== 0) return;
  doorDrag = {id: event.pointerId, x: event.clientX, width: door.getBoundingClientRect().width};
  door.setPointerCapture(event.pointerId);
  door.classList.add('is-sliding');
});
door.addEventListener('pointermove', event => {
  if (doorDrag?.id !== event.pointerId) return;
  const progress = (event.clientX - doorDrag.x) / doorDrag.width;
  door.style.setProperty('--slide', Math.max(0, Math.min(104, progress * 100)) + '%');
});
function finishDoorDrag(event) {
  if (doorDrag?.id !== event.pointerId) return;
  const distance = event.clientX - doorDrag.x;
  const threshold = Math.min(100, doorDrag.width * .22);
  doorDrag = null;
  door.classList.remove('is-sliding');
  if (event.type === 'pointerup' && distance >= threshold) openDoor();
  else door.style.removeProperty('--slide');
}
door.addEventListener('pointerup', finishDoorDrag);
door.addEventListener('pointercancel', finishDoorDrag);
door.addEventListener('lostpointercapture', finishDoorDrag);
door.addEventListener('click', event => {
  if (event.detail === 0) openDoor();
});
