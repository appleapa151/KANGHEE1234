'use strict';

{
  const audio = document.querySelector('#bgm');
  const button = document.querySelector('#music');
  const label = document.querySelector('#music-state');
  const error = document.querySelector('#music-error') ?? document.querySelector('#game-error');
  const key = 'my-ootd-bgm';
  let preference;
  try {
    preference = sessionStorage.getItem(key);
  } catch {
    // Playback remains available where storage is disabled.
  }

  audio.src = OOTD.music;
  audio.volume = .5;
  let waitingForGesture = preference === 'on' ||
    (preference !== 'off' && audio.hasAttribute('data-autoplay'));

  function syncButton() {
    button.setAttribute('aria-pressed', String(!audio.paused));
    button.title = audio.paused ? 'BGM 재생' : 'BGM 일시정지';
    label.textContent = audio.paused ? 'BGM OFF' : 'BGM ON';
  }

  function remember(enabled) {
    try {
      sessionStorage.setItem(key, enabled ? 'on' : 'off');
    } catch {
      // Storage is optional.
    }
  }

  function startOnGesture(event) {
    if (!waitingForGesture || button.contains(event.target)) return;
    waitingForGesture = false;
    audio.play().catch(() => {});
  }

  audio.addEventListener('play', () => {
    waitingForGesture = false;
    remember(true);
    syncButton();
  });
  audio.addEventListener('pause', syncButton);
  document.addEventListener('pointerup', startOnGesture);
  document.addEventListener('keydown', startOnGesture);
  if (waitingForGesture) audio.play().catch(() => {});

  button.addEventListener('click', async () => {
    waitingForGesture = false;
    error.textContent = '';
    if (!audio.paused) {
      remember(false);
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      error.textContent = '배경음악 파일을 재생할 수 없어요.';
    }
  });
}
