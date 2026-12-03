'use strict';

{
  const stage = document.querySelector('#stage');
  const frame = document.querySelector('#frame');
  const fit = () => {
    const scale = frame.getBoundingClientRect().width / stage.offsetWidth;
    stage.style.transform = 'scale(' + scale + ')';
  };
  fit();
  new ResizeObserver(fit).observe(frame);
}
