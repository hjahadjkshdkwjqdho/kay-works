'use strict';
const image = document.querySelector('img');
image.decode().then(
  () => { document.querySelector('#status').textContent = '测试页、脚本和图片已加载。'; },
  () => { document.querySelector('#status').textContent = '图片加载失败。'; }
);
