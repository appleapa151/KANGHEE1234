'use strict';

let [currentBottom, currentTop] = OOTDOutfit.read(location.search);
const tiles = new Map();
const loaded = new Map();
const gameError = document.querySelector('#game-error');
const garmentPath = item => 'asset-' + item.id + '.png';

function loadImage(path) {
  if (!loaded.has(path)) {
    const image = new Image();
    image.src = window.OOTD_OFFLINE?.[path] ?? path;
    const ready = image.decode().then(() => image).catch(error => {
      loaded.delete(path);
      throw error;
    });
    loaded.set(path, ready);
  }
  return loaded.get(path);
}

function outfit() {
  return [currentBottom, currentTop].filter(Boolean);
}

function update() {
  const items = outfit();
  for (const [slot, item] of [['bottom', currentBottom], ['top', currentTop]]) {
    const image = document.getElementById(slot);
    image.hidden = !item;
    if (!item) {
      image.removeAttribute('src');
      continue;
    }
    image.src = garmentPath(item);
  }
  for (const [item, button] of tiles) {
    button.setAttribute('aria-pressed', String(items.includes(item)));
  }
  const score = OOTDOutfit.score(items);
  document.querySelector('#score').value = score + '점';
  document.querySelectorAll('.stars span').forEach((star, index) => {
    star.classList.toggle('is-filled', index < score);
  });
}

const groups = [
  {name: '안꾸', score: 1},
  {name: '꾸안꾸', score: 2},
  {name: '꾸꾸꾸', score: 3}
];
for (const group of groups) {
  const shelf = document.createElement('section');
  shelf.className = 'shelf';
  shelf.setAttribute('aria-label', group.name + ' 의상');
  shelf.innerHTML = '<div class="shelf-label">' + group.name + '</div><div class="tiles"></div>';
  document.querySelector('#shelves').append(shelf);

  for (const item of OOTD.garments.filter(garment => garment.score === group.score)) {
    const button = document.createElement('button');
    button.className = 'tile';
    button.type = 'button';
    button.title = item.name;
    button.setAttribute('aria-label', item.name);
    button.setAttribute('aria-pressed', 'false');
    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 280;
    canvas.setAttribute('aria-hidden', 'true');
    button.append(canvas);
    shelf.querySelector('.tiles').append(button);
    tiles.set(item, button);

    loadImage(garmentPath(item)).then(garment => {
      const context = canvas.getContext('2d');
      // Frame the existing closet thumbnail only. The worn layer uses the full PNG.
      const [x, y, w, h] = item.thumbnail;
      const scale = Math.min(180 / w, 204 / h);
      context.drawImage(garment, x, y, w, h, (canvas.width - w * scale) / 2, (canvas.height - h * scale) / 2, w * scale, h * scale);
    }).catch(() => {
      button.textContent = item.name;
      gameError.textContent = '일부 의상 이미지를 불러오지 못했어요.';
    });

    button.addEventListener('click', () => {
      if (item.slot === 'top') {
        currentTop = currentTop === item ? null : item;
      } else {
        currentBottom = currentBottom === item ? null : item;
      }
      update();
    });
  }
}

document.querySelector('#reset').addEventListener('click', () => {
  currentTop = null;
  currentBottom = null;
  update();
});

const audio = document.querySelector('#bgm');
const music = document.querySelector('#music');
audio.src = OOTD.music;
audio.volume = .5;
for (const event of ['play', 'pause']) {
  audio.addEventListener(event, () => {
    music.setAttribute('aria-pressed', String(!audio.paused));
    music.title = audio.paused ? 'BGM 재생' : 'BGM 일시정지';
    document.querySelector('#music-state').textContent = audio.paused ? 'BGM OFF' : 'BGM ON';
  });
}
music.addEventListener('click', async () => {
  gameError.textContent = '';
  if (!audio.paused) {
    audio.pause();
    return;
  }
  try {
    await audio.play();
  } catch {
    gameError.textContent = '배경음악 파일을 재생할 수 없어요.';
  }
});

update();
const save = document.querySelector('#save');
const diaryLoading = document.querySelector('#diary-loading');
const gameStage = document.querySelector('#stage');
save.addEventListener('click', () => {
  const destination = 'result.html' + OOTDOutfit.query(outfit());
  diaryLoading.hidden = false;
  gameStage.inert = true;
  // Give the loading cover a frame to paint before leaving this document.
  requestAnimationFrame(() => requestAnimationFrame(() => location.assign(destination)));
});
window.addEventListener('pageshow', () => {
  diaryLoading.hidden = true;
  gameStage.inert = false;
});
