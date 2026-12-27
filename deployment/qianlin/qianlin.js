(() => {
  'use strict';
  const base='assets/qianlin/';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const names=['海参礼盒','燕窝礼盒','陈皮罐装','手提纸袋','品牌卡片','燕窝礼盒组合'];
  const photos=['sea','open','peel','bag','card','nest'];
  const finishes=['透明 PET · 香槟金烫印','香槟金烫印 · 多层击凸','金属箔面材 · 局部 3D UV'];
  const seals=['花窗','飞燕','水纹','圆印','折扇','锦纹'];
  // Silhouettes are defined in the 600 × 480 proof coordinate system.
  // The viewer always uses the entire unmasked photograph.
  const outlines=[
    'M147 165 Q153 162 155 154 C176 67 330 41 385 106 Q390 113 403 113 C499 120 547 261 466 308 Q460 312 459 321 C448 420 270 463 206 378 Q201 372 193 371 C93 365 51 210 147 165Z',
    'M285 54 Q291 52 297 54 L393 70 Q399 71 404 75 L475 126 Q480 129 481 135 L505 210 Q507 216 506 220 L492 304 Q491 310 488 313 L434 387 Q431 391 426 392 L321 427 Q316 429 310 427 L198 406 Q191 405 186 401 L113 336 Q110 333 109 328 L96 241 Q96 235 98 231 L125 152 Q127 148 130 145 L188 84 Q191 80 198 78Z',
    'M127 93 L159 76 Q164 73 171 72 C264 60 409 79 498 123 L528 154 Q533 160 529 166 Q477 270 498 383 Q500 392 493 397 L457 420 Q453 422 447 422 Q275 451 82 356 L56 322 Q52 316 56 309 Q125 202 122 103 Q122 96 127 93Z',
    'M80 238 A220 176.5 0 1 0 520 238 A220 176.5 0 1 0 80 238Z',
    'M59 284 C153 139 360 83 529 182 Q534 185 530 189 L438 290 Q435 294 430 291 Q397 274 365 271 C384 332 297 350 270 293 Q243 307 223 340 Q221 343 215 341 L61 289 Q58 288 59 284Z',
    'M102 294 L175 114 Q176 111 182 109 L258 73 Q262 71 268 72 L421 99 Q425 100 428 103 L486 162 Q490 165 487 172 L450 355 Q449 360 444 363 L354 412 Q350 414 345 413 L161 378 Q158 377 155 373 L103 298Z'
  ];

  const sections=[
    ['项目概览','Overview','cover'],['乾林印记','The Seal','mark'],
    ['产品包装','Packaging','sea'],['品牌应用','Applications','card'],
    ['封签工艺','Labels','seal4'],['门店形象','Storefront','store']
  ];
  const heading=i=>`<h2 class="ql-heading">${sections[i][0]}<small lang="en">${sections[i][1]}</small></h2>`;

  const colors=[['乾林蓝','Qianlin Blue','#0753B0'],['深海蓝','Deep Navy','#071E49'],['香槟金','Champagne Gold','#F4DCAA']];
  const icon=(path)=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  const left=icon('M3 12h18M10 5 3 12l7 7'),right=icon('M3 12h18M14 5l7 7-7 7');
  const closeIcon=icon('M4 4l16 16M4 20 20 4');
  const raster=file=>base+file+'.webp?v='+({gift:5,sea:5,nest:4}[file]||3);
  const img=(file,alt,attrs='loading="lazy"')=>`<img src="${['mark','latin','name'].includes(file)?base+file+'.svg':raster(file)}" alt="${alt}" ${attrs}>`;
  const photo=(i,klass='')=>`<figure class="ql-photo ${klass}" data-reveal>
    <button data-detail="${i}" aria-label="放大查看${names[i]}">${img(photos[i],names[i])}<span class="ql-zoom">+</span></button>
    <figcaption>${names[i]}</figcaption>
  </figure>`;
  const dialog=document.createElement('dialog');
  dialog.className='ql';
  dialog.setAttribute('aria-label','乾林滋补 · 品牌识别与包装设计');
  dialog.innerHTML=`
  <div class="ql-top">
    <button class="ql-back" data-exit aria-label="返回 KAY 作品集">${left}<strong>KAY</strong></button>
    <button class="ql-toggle" aria-expanded="false" aria-controls="ql-nav">项目目录<i></i></button>
  </div>
  <div class="ql-flow" tabindex="-1">
    <section class="ql-opening" data-section="0">
      <div class="ql-stage">
        <div class="ql-intro" data-section="1">
          <div class="ql-lines"></div>
          ${heading(1)}
          <div class="ql-drag"><i></i>左右拖动印章<i></i></div>
          <div class="ql-footerline">

            <button class="ql-control"></button>
          </div>
        </div>
        <div class="ql-hero">
          <div class="ql-gift">${img('gift','海参礼盒及透明内盒','fetchpriority="high"')}</div>
          <div class="ql-floor"></div>
          <h1 class="ql-lockup">${img('name','乾林滋补','')}${img('latin','Qianlin Zibu','class="ql-latin"')}</h1>
          <div class="ql-footerline">
            <button class="ql-scroll" data-to="1">SCROLL ${icon('M12 2v20M5 15l7 7 7-7')}</button>
          </div>
        </div>
        <button class="ql-seal" aria-label="乾林金属印章，左右拖动或使用方向键旋转，点击重播">
          <span class="ql-fallback"></span><canvas class="ql-metal" aria-hidden="true"></canvas>
        </button>
      </div>
    </section>
    <section class="ql-story ql-pad" data-reveal>
      <h2>一枚印记<br>从礼盒到门店</h2>
      <p>「乾」与「林」上下相叠，木字的撇捺向两侧伸展，与印框相连。从海参礼盒的绳扣、燕窝瓶盖到门店招牌，都能认出这枚金印。</p>
    </section>
    <section class="ql-palette ql-pad" aria-label="品牌色彩">
      <div class="ql-sample" data-reveal><div class="ql-grid"></div>
        <div class="ql-signature">${img('mark','','')}${img('latin','','')}${img('name','乾林滋补','')}</div>
      </div>
      <div class="ql-swatches" data-reveal>
        ${colors.map(([cn,en,c],i)=>`<button style="background:${c}" data-color="${i}" aria-pressed="${i===1}">
          <span>${cn}<small>${en}</small></span><span>${c}</span>
        </button>`).join('')}
      </div>
    </section>
    <section class="ql-pack" data-section="2">
      <header class="ql-chapter ql-pad" data-reveal>${heading(2)}</header>
      <div class="ql-wipe">
        <div class="ql-spread">
          ${photo(0,'ql-wide')}
          ${photo(5,'ql-wide')}
        </div>
      </div>
      <div class="ql-pair ql-pad">
        ${photo(1)}
        <div class="ql-peel" data-reveal>
          <button class="ql-flip" aria-pressed="false" aria-label="切换陈皮罐和标签展开图">
            <span>${img('peel','陈皮罐装')}</span><span>${img('label','陈皮罐身展开设计')}</span>
          </button>
          <div class="ql-caption"><span>陈皮罐装</span><button class="ql-switch">查看展开图 ${right}</button></div>
        </div>
      </div>
    </section>
    <section data-section="3" class="ql-print">
      <header class="ql-chapter ql-pad" data-reveal>${heading(3)}</header>
      <div class="ql-bag">${photo(3,'ql-wide')}</div>
      <div class="ql-card ql-pad">
        <div data-reveal>
          ${img('mark','','')}
          <h3>把印记带走</h3>
          <p>卡片正面，金印居于中英文字标之间。翻到背面，纸袋上的波浪与花纹在深蓝底色上交错浮现。</p>
        </div>
        ${photo(4)}
      </div>
    </section>
    <section class="ql-labels" data-section="4" aria-label="标签，滚动或左右拖动旋转，点击查看">
      <svg class="ql-masks" aria-hidden="true"><defs>
        <filter id="ql-fine-detail" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.72" result="soft"/>
          <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.52" k3="-0.52"/>
        </filter>
        <filter id="ql-satin-detail" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.72" result="soft"/>
          <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.24" k3="-0.24"/>
        </filter>
        ${outlines.map((path,i)=>`<clipPath id="ql-cut-${i}" clipPathUnits="objectBoundingBox"><path d="${path}" transform="scale(${1/600} ${1/480})"/></clipPath>`).join('')}
      </defs></svg>
      <div class="ql-orbit">
        <div class="ql-track">
          <div class="ql-hub">
            ${heading(4)}
            <div>
              <button data-turn="-1" aria-label="逆时针转动标签">${left}</button>
              <button data-turn="1" aria-label="顺时针转动标签">${right}</button>
            </div>
          </div>
          ${seals.map((n,i)=>`<button class="ql-label" data-label="${i}" aria-label="查看${n}标签细节">
            <span style="clip-path:url(#ql-cut-${i})">${img('seal'+(i+1),n+'标签','loading="lazy" draggable="false"')}</span>
          </button>`).join('')}
        </div>
      </div>
    </section>
    <section class="ql-store" data-section="5">
      <header class="ql-chapter ql-pad" data-reveal>${heading(5)}</header>
      <figure class="ql-front" data-reveal>
        <button data-detail="${photos.length}" aria-label="放大查看门店全景">${img('store','乾林滋补蓝金门店外立面')}<span class="ql-zoom">+</span></button>
      </figure>
    </section>
    <div class="ql-end" data-reveal role="img" aria-label="乾林滋补品牌标志">
      <div class="ql-pattern"></div>
    </div>
    <div class="ql-foot ql-pad">
      <button data-exit>${left} 返回作品集</button>
      ${img('mark','乾林','')}
      <button data-to="0">回到顶部 ${icon('M12 22V2M5 9l7-7 7 7')}</button>
    </div>
  </div>
  <nav class="ql-nav" id="ql-nav" aria-label="项目目录" inert>
    ${sections.map(([cn,en,key],i)=>`<button data-to="${i}"><span>${cn}</span><em lang="en">${en}</em>${img(key,'')}</button>`).join('')}
  </nav>
  <dialog class="ql-view" aria-label="查看细节">
    <button class="ql-dismiss" aria-label="关闭大图">${closeIcon}</button>
    <button class="ql-zoom-photo" aria-label="查看原尺寸细节" aria-pressed="false"><img alt=""></button>
    <div><button data-step="-1" aria-label="上一张">${left}</button><span aria-live="polite"></span><button data-step="1" aria-label="下一张">${right}</button></div>
  </dialog>`;
  document.body.append(dialog);
  const $=selector=>dialog.querySelector(selector);
  const all=selector=>[...dialog.querySelectorAll(selector)];
  const flow=$('.ql-flow'), top=$('.ql-top'), stage=$('.ql-stage'), seal=$('.ql-seal');
  const toggle=$('.ql-toggle'), nav=$('.ql-nav'), view=$('.ql-view'), canvas=$('canvas');
  const hero=$('.ql-hero'),intro=$('.ql-intro'),control=$('.ql-control');
  const clip=t=>Math.max(0,Math.min(1,t));
  const ease=t=>clip(t)**2*(3-2*clip(t));
  let owner, renderer, frame, last, clock=0, pause=false, lastProgress=0, visible=false;
  let drag, yaw=0, lift=0, tilt=0, tip=0, moved=false;
  let menu=false,items=[],current=0,flip=false;
  const blocks=all('[data-section]');
  const wipe=$('.ql-wipe'), panel=$('.ql-spread');
  let pinTop=0,travel=1,lead=0,fullAt=0,holdEnd=0;
  let previousY=0,gestureTime=-Infinity,holdUntil=0;
  function resetHold(){
    previousY=flow.scrollTop;
    gestureTime=-Infinity;
    holdUntil=0;
  }
  function noteGesture(){
    gestureTime=performance.now();
  }
  // Only brake the residual momentum of a quick forward gesture. The rest of
  // the page, reverse motion, keyboard navigation and menu jumps stay native.
  function onScroll(){
    const now=performance.now();
    const y=flow.scrollTop;
    if(y<previousY)holdUntil=0;
    if(!reduced.matches&&!menu&&!view.open&&now-gestureTime<450){
      if(previousY<fullAt&&y>=fullAt)holdUntil=now+1100;
      if(now<holdUntil&&y>holdEnd)flow.scrollTop=holdEnd;
    }
    previousY=flow.scrollTop;
    dirty=true;start();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}
  },{root:flow,rootMargin:'0px 0px 4% 0px'});
  function menuState(show,focus=true){
    menu=show; nav.inert=!show;flow.inert=show;start();
    toggle.setAttribute('aria-expanded',String(show));
    toggle.innerHTML=show?'关闭 '+closeIcon:'项目目录<i></i>';
    dialog.classList.toggle('menu-open',show);
    if(focus)(show?nav.querySelector('button'):toggle).focus({preventScroll:true});
  }
  function jump(i){
    if(menu)menuState(false,false);
    const y=i===1?stage.clientHeight*1.04:blocks[i].getBoundingClientRect().top+flow.scrollTop;
    resetHold();
    flow.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'});
    flow.focus({preventScroll:true});
  }
  function palette(i){
    const box=$('.ql-sample');
    box.style.backgroundColor=colors[i][2];
    box.classList.toggle('gold',i===2);
    all('[data-color]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  }
  const zoom=view.querySelector('.ql-zoom-photo');
  function resetZoom(){
    zoom.setAttribute('aria-pressed','false');
    zoom.setAttribute('aria-label','查看原尺寸细节');
    zoom.style.removeProperty('--detail');
  }
  function focusPoint(e){
    const box=zoom.getBoundingClientRect();
    const x=clip((e.clientX-box.left)/box.width);
    const y=clip((e.clientY-box.top)/box.height);
    zoom.style.setProperty('--point',e.detail===0&&e.type==='click'?'50% 50%':(x*100)+'% '+(y*100)+'%');
  }
  zoom.addEventListener('click',e=>{
    if(zoom.getAttribute('aria-pressed')==='true'){resetZoom();return}
    const image=zoom.querySelector('img');
    focusPoint(e);
    zoom.style.setProperty('--detail',Math.min(3.5,Math.max(1.5,image.naturalWidth/image.clientWidth)));
    zoom.setAttribute('aria-pressed','true');
    zoom.setAttribute('aria-label','还原全图');
  });
  zoom.addEventListener('pointermove',e=>{
    if(zoom.getAttribute('aria-pressed')==='true')focusPoint(e);
  });
  function showItem(i){
    current=(i+items.length)%items.length;
    const [file,alt]=items[current],el=view.querySelector('img');
    resetZoom();
    el.alt=alt;
    if(file.startsWith('zoom/')){
      // Use the already loaded image while the full-resolution photograph downloads.
      const preview=base+file.slice(5)+'.webp?v=3';
      const full=base+file+'.webp';
      const preload=new Image();
      el.src=preview;
      preload.src=full;
      preload.decode().then(()=>{
        if(view.open&&items[current][0]===file)el.src=full;
      }).catch(()=>{});
    }else el.src=raster(file);
    view.querySelector('span').textContent=`0${current+1} / 0${items.length}　${alt}`;
    if(!view.open)view.showModal();
  }
  function turn(){
    flip=!flip;
    $('.ql-flip').setAttribute('aria-pressed',flip);
    $('.ql-switch').innerHTML=(flip?'查看罐装':'查看展开图')+' '+right;
  }
  function setPause(value){
    pause=value;
    control.innerHTML=pause?icon('M6 4v16l13-8Z')+'播放动效':icon('M8 5v14M16 5v14')+'暂停动效';
    start();
  }
  dialog.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(!btn){if(e.target===view)view.close();return}
    const d=btn.dataset;
    if(btn===toggle)menuState(!menu);
    if('exit' in d)exit();
    if('to' in d)jump(Number(d.to));
    if('color' in d)palette(Number(d.color));
    if('detail' in d){
      items=photos.map((p,i)=>[p,names[i]]);
      items.push(['store','乾林滋补门店']);
      showItem(Number(d.detail));
    }
    if('label' in d){
      items=seals.map((n,i)=>['zoom/seal'+(i+1),n+' · '+finishes[i<3?0:i<5?1:2]]);
      showItem(Number(d.label));
    }
    if('turn' in d)turnOrbit(Number(d.turn));
    if('step' in d)showItem(current+Number(d.step));
    if(btn.matches('.ql-dismiss'))view.close();
    if(btn.matches('.ql-flip,.ql-switch'))turn();
    if(btn===control){yaw=0;setPause(!pause)}
    if(btn===seal&&(!moved||!e.detail)){
      if(lastProgress<.5)jump(1);
      else{clock=.6;yaw=0;setPause(false)}
    }
  });
  dialog.addEventListener('keydown',e=>{
    const dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
    if(!dir)return;
    if(view.open){e.preventDefault();showItem(current+dir)}
    else if(!menu&&Math.abs(orbit.getBoundingClientRect().top)<height*.35){
      e.preventDefault();turnOrbit(dir);
    }
    else if(e.target===seal){e.preventDefault();yaw+=dir*.4;start()}
  });
  seal.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    drag={start:e.clientX,yaw};moved=false;seal.setPointerCapture(e.pointerId);
  });
  seal.addEventListener('pointermove',e=>{
    if(!drag)return;
    const delta=e.clientX-drag.start;
    moved ||= Math.abs(delta)>4;
    yaw=drag.yaw+delta*.014;start();
  });
  seal.addEventListener('lostpointercapture',()=>{drag=null;start()});
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches)return;
    lift=(e.clientX/stage.clientWidth-.5)*.55;
    tip=(e.clientY/stage.clientHeight-.5)*.45;
  });
  stage.addEventListener('pointerleave',()=>{lift=tip=0});
  const orbit=$('.ql-orbit'),track=$('.ql-track'),labels=all('.ql-label');
  const step=Math.PI*2/labels.length;
  const slots=[5,3,1,4,0,2]; // Clockwise from the top, arranged by foil tone.
  let radiusX,radiusY,scrollAngle=0,offset=0,angle=0,orbitDrag,swiped=false;
  function paintOrbit(){
    labels.forEach((button,i)=>{
      const a=angle+slots[i]*step, x=Math.sin(a), y=-Math.cos(a);
      const scale=(1+.045*y)*(i===4?1.09:1);
      button.style.transform=`translate3d(${radiusX*x}px,${radiusY*y}px,0) translate(-50%,-50%) scale(${scale/2})`;
    });
  }
  function turnOrbit(dir){
    offset+=dir*step;
    start();
  }
  orbit.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('[data-turn]'))return;
    swiped=false;
    orbitDrag={x:e.clientX,y:e.clientY,offset,id:e.pointerId};
  });
  orbit.addEventListener('pointermove',e=>{
    if(orbitDrag?.id!==e.pointerId)return;
    const dx=e.clientX-orbitDrag.x;
    if(!swiped){
      if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-orbitDrag.y))return;
      swiped=true;
      orbit.setPointerCapture(e.pointerId);
      orbit.classList.add('dragging');
    }
    offset=orbitDrag.offset+dx/radiusX*1.35;
    start();
  });
  function releaseOrbit(e){
    if(orbitDrag?.id!==e.pointerId)return;
    orbitDrag=null;
    orbit.classList.remove('dragging');
    if(swiped){offset=Math.round(offset/step)*step;start()}
  }
  window.addEventListener('pointerup',releaseOrbit);
  window.addEventListener('pointercancel',releaseOrbit);
  orbit.addEventListener('click',e=>{
    if(swiped&&e.detail&&!e.target.closest('[data-turn]'))e.stopPropagation();
  },true);
  let spin=0, startX, startY, startSize, endSize, width, height, dirty=true;
  function measure(){
    if(!dialog.open)return;
    width=stage.clientWidth;height=stage.clientHeight;
    if(!reduced.matches){
      pinTop=parseFloat(getComputedStyle(panel).top);
      const run=getComputedStyle(wipe,'::after');
      travel=parseFloat(run.height);
      lead=Math.min(.6*travel,Math.max(.18*travel,pinTop-wipe.previousElementSibling.offsetHeight+.05*height));
      fullAt=flow.scrollTop+wipe.getBoundingClientRect().top-pinTop+travel;
      holdEnd=Math.round(fullAt+parseFloat(run.paddingBottom)*.8);
    }
    resetHold();
    radiusX=track.clientWidth/2;radiusY=track.clientHeight/2;
    paintOrbit();
    seal.style.cssText='';
    startX=seal.offsetLeft;startY=seal.offsetTop;startSize=seal.offsetWidth;
    endSize=Math.min(width*.90,height*.58);

    dirty=true;start();
  }
  function layout(){
    const y=flow.scrollTop;
    const ring=blocks[4].getBoundingClientRect();
    const navMid=top.offsetHeight/2;
    top.classList.toggle('on-paper',ring.top<=navMid&&ring.bottom>navMid);
    scrollAngle=reduced.matches?0:clip(-ring.top/Math.max(1,ring.height-orbit.offsetHeight))*Math.PI*2;
    if(ring.bottom<=0||ring.top>=height){
      if(angle!==scrollAngle+offset){angle=scrollAngle+offset;paintOrbit()}
    }
    top.style.setProperty('--read',clip(y/(flow.scrollHeight-flow.clientHeight)));
    top.classList.toggle('shade',y>height*1.4);
    visible=y<blocks[0].offsetHeight;
    if(visible){
      const p=reduced.matches?Number(y>height*.53):ease(y/(height*.93));
      if(p>.95&&lastProgress<=.95)clock=0;
      lastProgress=p;
      hero.style.clipPath=`inset(0 0 ${p*100}% 0)`;
      hero.style.transform=`translateY(${-p*6}%)`;
      hero.style.opacity=1-ease(p*1.6);
      hero.inert=p>.55;
      intro.style.opacity=ease((p-.35)/.65);
      intro.inert=p<=.55;
      seal.style.left=(startX+(width/2-startX)*p)+'px';
      seal.style.top=(startY+(height*.50-startY)*p)+'px';
      seal.style.width=(startSize+(endSize-startSize)*p)+'px';
    }
    if(!reduced.matches){
      const distance=pinTop-wipe.getBoundingClientRect().top;
      const progress=ease((distance-lead)/(travel-lead));
      panel.style.setProperty('--cut',(100-progress*100)+'%');
      panel.firstElementChild.inert=progress>.5;
      panel.lastElementChild.inert=progress<=.5;
      for(const el of all('.ql-bag .ql-wide,.ql-front')){
        const r=el.getBoundingClientRect();
        if(r.top>height||r.bottom<0)continue;
        const z=clip((height-r.top)/(height+r.height));
        el.style.setProperty('--pan',(z-.5)*7+'%');
        el.style.setProperty('--scale',1.045+.14*(1-ease(z*1.65)));
        if(el.classList.contains('ql-front')){
          const arrive=1-ease(z*2.15);
          el.style.clipPath=`inset(0 ${8*arrive}%)`;
          el.style.setProperty('--pan','0%');
          el.style.setProperty('--scale',1+.09*arrive);
        }
      }
    }
    dirty=false;
  }
  function start(){
    if(!frame&&dialog.open&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  let orbitTime=0;
  function tick(now){
    frame=0;
    if(dirty)layout();
    if(!dialog.open||menu||view.open)return;
    const delta=scrollAngle+offset-angle;
    if(delta){
      const settle=reduced.matches||orbitDrag||Math.abs(delta)<.0006;
      const elapsed=Math.min(45,now-orbitTime);
      orbitTime=now;
      angle=settle?scrollAngle+offset:angle+delta*(1-Math.exp(-elapsed/85));
      paintOrbit();
      if(!settle)start();
    }
    if(!visible)return;
    const canvasSize=Math.min(1152,Math.ceil((lastProgress===0?startSize:endSize)*devicePixelRatio*1.4));
    if(canvas.width!==canvasSize)canvas.height=canvas.width=canvasSize;
    const dt=Math.min((now-last)/1000||0,.05);
    last=now;
    const auto=!pause&&!drag;
    if(auto)clock+=dt;
    if(!drag&&!pause)yaw*=Math.exp(-dt*3.5);
    tilt+=(tip-tilt)*.085;spin+=(lift-spin)*.085;
    const p=lastProgress;
    const phase=p>.95?clip(((clock%5.8)-.82)/2.97):0;
    const rotation=2*Math.PI*ease(phase);
    const bounce= Math.sin(phase*Math.PI);
    const rx=(pause?0:tilt+.095*Math.sin(clock*1.44))+.35*bounce;
    const ry=yaw+(pause?0:spin+.16*Math.sin(clock*1.28))+rotation+Math.PI*2*ease(p);
    if(renderer)renderer(clock,rx,ry,phase);
    else{
      const mark=$('.ql-fallback');
      mark.style.transform=`perspective(900px) rotateX(${rx}rad) rotateY(${ry}rad)`;
      mark.style.backgroundPosition=50+40*Math.sin(clock*2)+'% 50%';
    }
    if(auto||drag)start();
  }
  flow.addEventListener('wheel',noteGesture,{passive:true});
  flow.addEventListener('touchmove',noteGesture,{passive:true});
  flow.addEventListener('keydown',resetHold);
  flow.addEventListener('scroll',onScroll,{passive:true});
  new ResizeObserver(measure).observe(stage);
  document.addEventListener('visibilitychange',start);
  view.addEventListener('close',start);

  reduced.addEventListener('change',()=>{
    if(reduced.matches){
      clock=0;
      all('.ql-spread figure').forEach(figure=>figure.inert=false);
      all('.ql-wide,.ql-front').forEach(el=>el.removeAttribute('style'));
    }
    setPause(reduced.matches);measure();
  });
  canvas.addEventListener('webglcontextlost',()=>{renderer=null;seal.classList.remove('rendered')});
  let prepared=false;
  function open(source,fromHash=false){
    if(dialog.open)return;
    owner=source||document.activeElement;
    if(!fromHash)history.pushState({...history.state,kayQL:true},'','#qianlin');
    document.title='乾林滋补 Qianlin Zibu — KAY';
    dialog.showModal();
    flow.scrollTop=0;
    angle=offset=scrollAngle=0;
    flow.focus({preventScroll:true});
    last=performance.now();clock=yaw=spin=tilt=lift=tip=0;
    if(flip)turn();
    palette(1);
    setPause(reduced.matches);
    for(const el of all('[data-reveal]')){
      el.classList.remove('shown');observer.observe(el);
    }
    measure();layout();
    if(!prepared){
      prepared=true;
      window.createQianlinMetal(canvas).then(draw=>{
        if(!draw)return;
        renderer=draw;seal.classList.add('rendered');start();
      }).catch(error=>console.warn('Using vector seal',error));
    }
  }
  function dismiss(){
    if(!dialog.open)return;
    if(view.open)view.close();
    menuState(false,false);observer.disconnect();
    cancelAnimationFrame(frame);frame=0;
    dialog.close();
    document.title='KAY — Selected Works';
    owner?.focus({preventScroll:true});
  }
  function exit(){
    dismiss();
    if(!isCase())return;
    if(history.state?.kayQL)history.back();
    else history.replaceState(history.state,'',location.pathname+location.search);
  }
  dialog.addEventListener('cancel',e=>{
    if(e.target!==dialog)return;
    e.preventDefault();
    if(menu){menuState(false);start()}else exit();
  });
  const destinations={'#qianlin':0,'#qianlin/seal':1,'#qianlin/packaging':2,'#qianlin/labels':4};
  const isCase=()=>Object.hasOwn(destinations,location.hash);
  function sync(){
    if(!isCase()){dismiss();return}
    const wasOpen=dialog.open;
    open(null,true);
    if(destinations[location.hash]||wasOpen){
      const destination=blocks[destinations[location.hash]];
      resetHold();
      if(destination===intro)flow.scrollTop=stage.clientHeight*1.04;
      else flow.scrollTop+=destination.getBoundingClientRect().top;
      layout();
    }
  }
  window.addEventListener('hashchange',sync);
  window.addEventListener('popstate',sync);
  window.openQianlinCase=open;
  sync();
})();
