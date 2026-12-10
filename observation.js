'use strict';

{
  const records = [
    {
      date: '10월 20일',
      photos: [
        ['asset-log-oct20-shirt.webp', '흰색 강아지 반팔 티셔츠'],
        ['asset-log-oct20-hoodie.webp', '남색 후드집업'],
      ], weather: 'partly', weatherLabel: '해와 구름', temperature: '12.6°C / 20.8°C',
      tags: '#새벽이동 #시험기간 #보온성 #등교시러',
      fields: [
        ['주요 일정', '새벽 6시 출발, 아침 수업, 저녁 전 귀가'], ['이동', '서울에서 천안으로 이동'],
        ['상의', '흰색 반팔 티셔츠, 남색 후드집업'], ['하의', '검정 트레이닝 바지'],
        ['아우터', '검정 경량패딩'], ['액세서리', '하늘색 MLB 모자'],
        ['주요 색상', '흰색, 남색, 검정색'], ['선택 이유', '새벽 추위 대비, 장거리 이동 시 편안함'],
      ],
    },
    {
      date: '10월 21일',
      photos: [
        ['asset-log-oct21-jacket.webp', '초록색 과잠'],
        ['asset-log-oct21-pants.webp', '회색 와이드 스웨트팬츠'],
      ], weather: 'rain', weatherLabel: '비', temperature: '4.8°C / 17.4°C',
      tags: '#시험기간 #비 #강풍 #짧은수업 #그저 눈에 보이는 걸 입어',
      fields: [
        ['주요 일정', '수업 1개, 왕복 약 2시간 이동'], ['날씨', '아침부터 비, 강한 바람'],
        ['상의', '회색 오버핏 후드티'], ['하의', '회색 트레이닝 바지'], ['아우터', '우리 과 과잠'],
        ['주요 색상', '회색, 초록색'], ['선택 이유', '짧은 수업 일정, 옷이 고민될 때는 역시 과잠'],
      ],
    },
    {
      date: '10월 22일',
      photos: [
        ['asset-log-oct22-jacket.webp', '카멜 코듀로이 재킷'],
        ['asset-log-oct22-pants.webp', '검정 부츠컷 바지'],
      ], weather: 'moon', weatherLabel: '달', temperature: '5°C / 15°C',
      tags: '#새벽이동 #시험기간 #보온성 #등교시러',
      fields: [
        ['주요 일정', '시험 응시 후 저녁 두정동 야시장 방문'], ['상의', '뉴발란스 검정 반팔 티셔츠'],
        ['하의', '검정 바지'], ['아우터', '브라운 골덴 점퍼'], ['액세서리', '검정 모자'],
        ['주요 색상', '검정색, 갈색'], ['선택 이유', '저녁 야시장 방문! 쌀쌀한 밤을 대비하는 코디라 선택함'],
      ],
    },
    {
      date: '10월 25일',
      photos: [['asset-log-oct25-collage.webp', '검정 가죽 재킷과 반바지']], weather: 'sun', weatherLabel: '해', temperature: '13°C / 22°C',
      tags: '#쇼핑 #시험끝 #가을여자',
      fields: [
        ['주요 일정', '친구들과 만나 오랜만에 쇼핑'], ['상의', '흰색 이너 긴팔 티셔츠'],
        ['하의', '검정 반바지'], ['아우터', '갈색 오버핏 레더 재킷'], ['액세서리', '갈색 가죽 핸드백, 검정 롱부츠'],
        ['주요 색상', '검정색, 갈색'], ['선택 이유', '친구들과 만나는 날이라 평소보다 멋을 내고 싶었다.'],
      ],
    },
    {
      date: '10월 29일',
      photos: [['asset-log-oct29-collage.webp', '초록색 아디다스 상의와 파란 NY 모자']], weather: 'rain', weatherLabel: '비', temperature: '3°C / 13°C',
      tags: '#추위비와 #1교시',
      fields: [
        ['주요 일정', '수업 끝나고 민서와 다이소 구경'], ['상의', '초록색 아디다스 츄리닝'],
        ['하의', '회색 바지'], ['아우터', '검정 경량패딩'], ['액세서리', '하늘색 모자'],
        ['주요 색상', '초록색, 검정색'], ['선택 이유', '1교시라 비몽사몽한 상태로 눈에 보이는 걸 주워 입었다.'],
      ],
    },
  ];

  const music = document.querySelector('#music');
  const view = document.querySelector('.observation-view');
  const desk = document.querySelector('#diary-desk');
  const board = document.querySelector('#observation-board');
  const openBoard = document.querySelector('#open-board');
  const backToDesk = document.querySelector('#back-to-desk');
  const overview = document.querySelector('#board-overview');
  const notes = document.querySelector('#observation-notes');
  const detail = document.querySelector('#observation-detail');
  const paper = detail.querySelector('.observation-paper');
  const closeDetail = document.querySelector('#close-observation');
  const fields = document.querySelector('#observation-fields');
  const photos = document.querySelector('#observation-photos');
  let activeNote;

  function showBoard(open) {
    view.classList.toggle('is-board-open', open);
    desk.inert = open;
    board.inert = !open;
    (open ? backToDesk : openBoard).focus({ preventScroll: true });
  }

  function hideRecord() {
    detail.hidden = true;
    overview.inert = false;
    music.inert = false;
    activeNote.focus({ preventScroll: true });
  }

  function showRecord(record, note) {
    activeNote = note;
    document.querySelector('#observation-date').textContent = record.date;
    document.querySelector('#observation-tags').textContent = record.tags;
    document.querySelector('#observation-temperature').textContent = '최저 / 최고 기온  ' + record.temperature;
    fields.replaceChildren(...record.fields.flatMap(([label, value]) => {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      return [term, description];
    }));
    photos.hidden = !record.photos;
    photos.replaceChildren(...(record.photos ?? []).map(([src, alt]) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = alt;
      return image;
    }));
    const noteBox = note.getBoundingClientRect();
    const boardBox = board.getBoundingClientRect();
    const scale = boardBox.width / board.offsetWidth;
    paper.style.setProperty('--note-x', ((noteBox.left + noteBox.width / 2 - boardBox.left) / scale - board.offsetWidth / 2) + 'px');
    paper.style.setProperty('--note-y', ((noteBox.top + noteBox.height / 2 - boardBox.top) / scale - board.offsetHeight / 2) + 'px');
    paper.style.setProperty('--note-color', getComputedStyle(note).getPropertyValue('--note-color').trim() || '#fff1a7');
    overview.inert = true;
    music.inert = true;
    detail.hidden = false;
    paper.scrollTop = 0;
    closeDetail.focus({ preventScroll: true });
  }

  for (const record of records) {
    const note = document.createElement('button');
    note.type = 'button';
    note.className = 'observation-note';
    note.setAttribute('aria-haspopup', 'dialog');
    const illustration = document.createElement('span');
    illustration.className = 'observation-weather';
    illustration.dataset.weather = record.weather;
    illustration.setAttribute('role', 'img');
    illustration.setAttribute('aria-label', record.weatherLabel);
    const date = document.createElement('span');
    date.textContent = record.date;
    note.append(illustration, date);
    note.addEventListener('click', () => showRecord(record, note));
    notes.append(note);
  }

  openBoard.addEventListener('click', () => showBoard(true));
  backToDesk.addEventListener('click', () => showBoard(false));
  closeDetail.addEventListener('click', hideRecord);
  detail.addEventListener('click', event => {
    if (event.target === detail) hideRecord();
  });
  board.addEventListener('keydown', event => {
    if (event.key === 'Tab' && !detail.hidden) {
      event.preventDefault();
      closeDetail.focus();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      if (detail.hidden) showBoard(false);
      else hideRecord();
    }
  });
}
