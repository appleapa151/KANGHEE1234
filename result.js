'use strict';

const [bottom, selectedTop] = OOTDOutfit.read(location.search);
const items = [bottom, selectedTop].filter(Boolean);
const stars = OOTDOutfit.score(items);
const themes = {
  home: {
    title: '집안 뒹굴뒹굴', mood: '오늘은 집에서 푹 쉬고 싶은 날!', paper: '#fff',
    ink: '#274d79', lining: '#b9d6ef', mark: '#5786b7',
    bedding: 'diary-blue-bedding.webp',
    photoStickers: ['diary-monster.webp', 'diary-iphone.webp', 'diary-keyboard.webp', 'diary-mouse.webp']
  },
  school: {
    title: '학교 등교', mood: '가볍고 귀여운 등교 코디 완성!', paper: '#fffaf0',
    ink: '#315f51', lining: '#a7d9be', mark: '#68aa91',
    photoStickers: ['diary-school-earphones.webp', 'diary-school-notes.webp', 'diary-school-backpack.webp', 'diary-school-coffee.webp']
  },
  show: {
    title: '패션쇼', mood: '오늘의 주인공은 바로 나!', paper: '#fff8f6',
    ink: '#21171b', lining: '#861d30', mark: '#96223a',
    photoStickers: ['diary-show-camera.webp', 'diary-show-gem.webp', 'diary-show-roses.webp', 'diary-show-heels.webp']
  }
};
const key = stars === 5 ? 'show' : stars >= 3 ? 'school' : 'home';
const theme = themes[key];
document.querySelector('.result-stage').dataset.theme = key;
const canvas = document.querySelector('#journal');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#result-status');
const download = document.querySelector('#download');
const {width, height} = canvas;
const diaryExport = document.createElement('canvas');

document.querySelector('#return').href = 'game.html' + OOTDOutfit.query(items);
canvas.setAttribute('aria-label', [
  theme.title + ' 다이어리', '꾸밈농도 별 ' + stars + '개',
  '상의 ' + (selectedTop?.name ?? '선택 안 함'), '하의 ' + (bottom?.name ?? '선택 안 함')
].join(', '));

function image(filename) {
  const source = new Image();
  source.src = 'asset-' + filename;
  return source.decode().then(() => source);
}
function rect(x, y, w, h, radius, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}
function text(value, x, y, size, color = theme.ink, font = 'WILDgag Bold', maxWidth, weight = 900) {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px "' + font + '", sans-serif';
  if (maxWidth) ctx.fillText(value, x, y, maxWidth);
  else ctx.fillText(value, x, y);
}
function paper(x, y, w, h, angle, paint) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle * Math.PI / 180);
  ctx.shadowColor = '#53334340';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  rect(0, 0, w, h, 9, paint);
  ctx.restore();
}
function drawDesk(grain, ctx) {
  const light = ctx.createLinearGradient(0, 0, width, height);
  light.addColorStop(0, '#e6c5a2');
  light.addColorStop(.45, '#d9b08a');
  light.addColorStop(1, '#b9825f');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  for (let y = 4; y < height; y += 4) {
    const bend = 7 + 6 * Math.sin(y * .071);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(490, y - bend, 1160, y + bend, width, y - 3);
    ctx.strokeStyle = y % 12 ? '#895e4221' : '#fff0d63b';
    ctx.lineWidth = y % 12 ? .8 : 1.55;
    ctx.stroke();
  }
  ctx.lineWidth = 1;

  ctx.fillStyle = ctx.createPattern(grain, 'repeat');
  ctx.fillRect(0, 0, width, height);
}

async function render() {
  const [[grain, doll, bedding, ...clothes], photoStickers, schoolScene, runwayScene] = await Promise.all([Promise.all([
    image('diary-white-grain.png'),
    image('doll.png'), theme.bedding ? image(theme.bedding) : null, ...items.map(item => image(item.id + '.png'))
  ]),
    Promise.all((theme.photoStickers ?? []).map(image)),
    key === 'school' ? Promise.all(['diary-school-campus.webp', 'diary-school-path.webp', 'diary-school-cat.webp'].map(image)) : null,
    key === 'show' ? Promise.all(['diary-show-runway.webp', 'diary-show-sunglasses.webp'].map(image)) : null,
    document.fonts.load('900 30px "WILDgag Bold"'),
    document.fonts.load('400 22px "Memoment Kkukkukk"', theme.mood + ' 선택 안 함'),
    document.fonts.load('900 92px "HS Jiptokki Round"')
  ]);

  const page = {x: (width - 700) / 2, y: 44, w: 700, h: 914};
  ctx.save();
  ctx.shadowColor = '#4a281a59';
  ctx.shadowBlur = 35;
  ctx.shadowOffsetY = 20;
  rect(page.x - 12, page.y + 3, page.w + 24, page.h + 14, 24, theme.lining);
  ctx.restore();
  rect(page.x - 5, page.y + 10, page.w + 10, page.h, 19, '#e6d9cd');
  rect(page.x, page.y, page.w, page.h, 18, theme.paper, theme.mark);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = ctx.createPattern(grain, 'repeat');
  ctx.fillRect(page.x, page.y, page.w, page.h);
  ctx.strokeStyle = theme.mark + '35';
  for (let y = page.y + 142; y < page.y + page.h - 18; y += 24) {
    ctx.beginPath();
    ctx.moveTo(page.x + 65, y);
    ctx.lineTo(page.x + page.w - 22, y);
    ctx.stroke();
  }
  ctx.restore();

  for (let y = page.y + 49; y < page.y + page.h - 24; y += 55) {
    rect(page.x + 20, y, 17, 19, 8, '#4d4d4d');
    for (const offset of [3, 10]) {
      const ringY = y + offset;
      const silver = ctx.createLinearGradient(0, ringY, 0, ringY + 6);
      silver.addColorStop(0, '#999');
      silver.addColorStop(0.35, '#f7f7f7');
      silver.addColorStop(0.65, '#ccc');
      silver.addColorStop(1, '#747474');
      rect(page.x - 25, ringY, 57, 6, 3, silver, '#727272');
    }
  }

  ctx.save();
  ctx.translate(page.x, page.y);
  ctx.textAlign = 'center';
  text("TODAY'S OOTD", 370, 102, 62, theme.ink, 'HS Jiptokki Round');
  text(theme.title + ' 다이어리', 370, 142, 26);
  ctx.textAlign = 'left';

  if (bedding) {
    ctx.save();
    ctx.shadowColor = '#26446538';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(bedding, 46, 170, 410, 640);
    ctx.restore();
  } else if (!schoolScene) {
    paper(101, 195, 340, 614, -3, theme.lining);
    paper(84, 184, 349, 628, 0, '#fffdf9');
    paper(184, 172, 135, 27, -5, theme.lining);
  }
  if (schoolScene) {
    const [campus, path] = schoolScene;
    const pathWidth = 300;
    const pathHeight = pathWidth * path.height / path.width;
    ctx.drawImage(path, 108, 807 - pathHeight, pathWidth, pathHeight);
    // Square image with a broader bottom margin, like a classic instant print.
    paper(89, 226, 339, 410, 0, '#fff');
    const photoSize = 307;
    const crop = Math.min(campus.width, campus.height);
    ctx.drawImage(campus, (campus.width - crop) * 0.78, (campus.height - crop) / 2,
      crop, crop, 105, 242, photoSize, photoSize);
  }
  if (runwayScene) {
    ctx.drawImage(runwayScene[0], 96, 196, 325, 604);
  }

  // Scale and anchor every original layer together, preserving the outfit alignment.
  const scale = .35;
  const left = 84 + (349 - doll.width * scale) / 2;
  for (const layer of [doll, ...clothes]) {
    ctx.drawImage(layer, left, 211, layer.width * scale, layer.height * scale);
  }

  if (runwayScene) {
    const sunglasses = runwayScene[1];
    const glassesWidth = 108;
    const glassesHeight = glassesWidth * sunglasses.height / sunglasses.width;
    ctx.drawImage(sunglasses, left + 493 * scale - glassesWidth / 2,
      211 + 344 * scale - glassesHeight / 2, glassesWidth, glassesHeight);
  }

  if (schoolScene) {
    const cat = schoolScene[2];
    const catWidth = 106;
    const catHeight = catWidth * cat.height / cat.width;
    ctx.save();
    ctx.shadowColor = '#46354a45';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    ctx.drawImage(cat, 116 - catWidth / 2, 686 - catHeight / 2, catWidth, catHeight);
    ctx.restore();
  }

  paper(459, 365, 207, 280, 0, bedding ? '#f0f7ff' : '#fffdf8');
  paper(511, 352, 95, 25, 4, theme.lining);
  text('STYLE LEVEL', 478, 411, 22);
  text('★'.repeat(stars) + '☆'.repeat(5 - stars), 478, 452, 27, theme.mark);
  text('상의', 478, 492, 17);
  text(selectedTop?.name ?? '선택 안 함', 478, 524, 16, '#392e3a',
    'Memoment Kkukkukk', 173, 400);
  text('하의', 478, 566, 17);
  text(bottom?.name ?? '선택 안 함', 478, 598, 16, '#392e3a',
    'Memoment Kkukkukk', 173, 400);

  ctx.save();
  ctx.translate(107, 834);
  ctx.rotate(-2 * Math.PI / 180);
  paper(0, 0, 428, 55, 0, bedding ? '#eaf4ff' : '#fff9e9');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = theme.ink;
  ctx.font = '400 22px "Memoment Kkukkukk", sans-serif';
  ctx.fillText(theme.mood, 214, 27.5, 380);
  ctx.restore();
  const spots = [[462, 274, -12, 58], [565, 328, 11, 62], [478, 768, -9, 64], [590, 816, 10, 62]];
  photoStickers.forEach((photo, i) => {
    const showSpots = [[462, 274, 0, 67], [565, 328, 11, 62], [478, 768, 0, 91], [590, 816, 10, 72]];
    const [x, y, angle, size] = (key === 'show' ? showSpots : spots)[i];
    const isSchoolBackpack = key === 'school' && i === 2;
    const scale = Math.min(size * 2.5 / photo.width, size * 1.7 / photo.height)
      * (isSchoolBackpack ? 1.75 : 1);
    const w = photo.width * scale;
    const h = photo.height * scale;
    ctx.save();
    ctx.translate(x + 30, y - 29);
    ctx.rotate(angle * Math.PI / 180);
    ctx.shadowColor = '#26344855';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(photo, -w / 2, -h / 2, w, h);
    ctx.restore();
  });
  ctx.restore();
  // Capture the diary before drawing the desk behind it.
  const crop = {x: page.x - 26, y: page.y - 1, w: page.w + 39, h: page.h + 20};
  diaryExport.width = crop.w;
  diaryExport.height = crop.h;
  diaryExport.getContext('2d').drawImage(
    canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h
  );

  // Preserve the desk's normal layering by compositing it as a single image.
  const desk = document.createElement('canvas');
  desk.width = width;
  desk.height = height;
  drawDesk(grain, desk.getContext('2d'));
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  ctx.drawImage(desk, 0, 0);
  ctx.restore();
  download.disabled = false;
}

render().catch(() => {
  status.textContent = '다이어리 이미지를 불러오지 못했어요. 다시 코디하기를 눌러 주세요.';
}).finally(() => {
  document.querySelector('.result-stage').inert = false;
  document.querySelector('#diary-loading').hidden = true;
});

download.addEventListener('click', () => {
  diaryExport.toBlob(blob => {
    if (!blob) {
      status.textContent = '이미지를 저장하지 못했어요. 다시 시도해 주세요.';
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'MY-OOTD-' + key + '.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }, 'image/png');
});
