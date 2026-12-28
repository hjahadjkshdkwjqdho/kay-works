'use strict';
(() => {
  const base = 'assets/form-else/';
  const sizes = [[1672,940],[2400,1350],[2400,1350],[2400,1350],[2400,1350],[2400,1350],[2400,1350],[2400,1350],[1672,941],[1672,941],[1420,1108],[2400,1350],[1672,941],[2400,1350],[3840,2160],[2400,1350]];
  const descriptions = ['FORM ELSE 银色耳机品牌主视觉','蓝色背景中的佩戴者与完整品牌字标','Beyond a defined form 品牌概念','流动、转折、开放，图形标志设计释义','FORM ELSE 字标与环绕视觉','耳机头梁和耳罩细节与品牌图形','完整品牌色彩体系','人物剪影与品牌标志双联画面','品牌门店空间应用','品牌发布会空间应用','品牌包装、手袋、卡片及印刷物全览','Less noise. More you. 人物与户外海报','Break the form. 横向广告屏应用','社交媒体、穿戴设备与产品视觉三联画面','五组完整手机视觉应用','银色品牌配件与服饰应用'];
  const board = (n, classes = '', eager = false) => {
    const [w,h] = sizes[n-1];
    return `<figure class="fe-figure ${classes}" data-fe-board="${n}"><button class="fe-image-button" aria-label="放大查看${descriptions[n-1]}" data-fe-zoom="${n}"><img src="${base}board-${String(n).padStart(2,'0')}.webp" width="${w}" height="${h}" alt="${descriptions[n-1]}" loading="${eager?'eager':'lazy'}" decoding="async"></button></figure>`;
  };
  const mark = (kind, cls = '') => `<img class="fe-mark ${cls}" src="${base}${kind}.svg" alt="FORM ELSE ${kind==='symbol'?'图形标志':'原始品牌字标'}" width="${kind==='symbol'?1572:1504}" height="${kind==='symbol'?729:119}">`;
  const qualities = [
    ['流动','M1 9Q8 -5 15 9T29 9','环绕的轮廓，勾勒专属的聆听空间。'],
    ['转折','M1 11L8 4L15 14L22 4L29 8','曲面的转向，唤起新的感知。'],
    ['开放','M1 9Q5 9 11 3M1 9Q5 9 11 15M29 9Q25 9 19 3M29 9Q25 9 19 15','开放的留白，让表达由你定义。']
  ];
  const dialog = document.createElement('dialog');
  dialog.id = 'form-else-case';
  dialog.className = 'fe-dialog';
  dialog.setAttribute('aria-labelledby','fe-title');
  dialog.innerHTML = `    <nav class="fe-nav" aria-label="FORM ELSE 项目导航">
      <a class="fe-nav-logo" href="#form-else" aria-label="返回 FORM ELSE 开头">${mark('wordmark')}</a>
      <div class="fe-nav-chapters"><a href="#fe-concept" data-fe-anchor=".fe-concept">Concept</a><a href="#fe-identity" data-fe-anchor=".fe-identity">Identity</a><a href="#fe-experience" data-fe-anchor=".fe-spaces">Experience</a></div>
      <button class="fe-back" data-fe-close>Back to works</button>
    </nav>
    <div class="fe-scroll" tabindex="0" aria-label="FORM ELSE 品牌设计案例">
      <section class="fe-hero" data-fe-theme="dark" aria-labelledby="fe-title">
        <h1 id="fe-title" class="fe-sr-only">FORM ELSE — Beyond a defined form.</h1>
        <figure class="fe-figure fe-hero-product"><button class="fe-image-button" data-fe-zoom="1" aria-label="查看完整耳机主视觉"><img src="${base}hero-original.webp" width="3840" height="2160" alt="FORM ELSE 原始高清银色耳机主视觉" fetchpriority="high" decoding="async"></button></figure>
        <div class="fe-hero-caption"><p>形态之外，<br>自有可能。</p><span>Headphones<br>Brand identity</span></div>
      </section>
      <section class="fe-concept fe-pad" data-fe-theme="dark" aria-labelledby="fe-concept-title">
        <div class="fe-idea-copy">
          <h2 id="fe-concept-title">Beyond a<br>defined form.</h2>
          <p>FORM 是形态，ELSE 是另一种可能。</p>
        </div>
        <button class="fe-sound" aria-label="切换下一种声波形态">
          <canvas aria-hidden="true"></canvas>
          <span class="fe-emblem"></span>
        </button>
        <div class="fe-qualities">
          <div class="fe-modes" role="group" aria-label="切换标志声波形态">
            ${qualities.map(([name,line],i)=>`<button data-fe-shape="${i}" aria-pressed="${!i}"><svg viewBox="0 0 30 18" aria-hidden="true"><path d="${line}"/></svg>${name}</button>`).join('')}
          </div>
          <p aria-live="polite">${qualities[0][2]}</p>
        </div>
      </section>
      <section class="fe-person fe-reveal" data-fe-theme="dark">${board(2,'',true)}</section>
      <section class="fe-identity" data-fe-theme="dark" aria-label="耳机形态与品牌识别">
        <div class="fe-detail-heading fe-pad"><p>Form, in detail.</p><h2>让声音，成为<br>表达自我的另一种形态。</h2></div>
        ${board(6,'fe-detail-board fe-reveal fe-reveal-scale')}
      </section>
      <section class="fe-colors fe-pad" data-fe-theme="light" aria-label="品牌色彩">
        <div class="fe-color-heading"><h2>Colour palette</h2><p>FORM ELSE</p></div>
        <div class="fe-swatches" aria-label="品牌原始色值"><div style="--swatch:#000006"><span>Night</span><span>#000006</span></div><div style="--swatch:#16487c"><span>Primary blue</span><span>#16487C</span></div><div style="--swatch:#3f82b8"><span>Blue</span><span>#3F82B8</span></div><div style="--swatch:#c1e4fa"><span>Ice blue</span><span>#C1E4FA</span></div><div style="--swatch:#fdfdfd"><span>White</span><span>#FDFDFD</span></div></div>
      </section>
      <section data-fe-theme="light">${board(8,'fe-interlude fe-reveal')}</section>
      <section class="fe-spaces" data-fe-theme="dark" aria-label="品牌空间应用">
        <div class="fe-space-heading fe-pad"><h2>品牌进入空间。</h2><p>FORM ELSE / Environments</p></div>
        ${board(9,'fe-store fe-reveal fe-reveal-scale')}
        ${board(10,'fe-theatre fe-reveal')}
      </section>
      <section class="fe-packaging" data-fe-theme="light" aria-label="包装与印刷物">
        <div class="fe-packaging-heading fe-pad"><h2>Packaging &<br>printed matter.</h2><p>品牌的日常触点。</p></div>
        ${board(11,'fe-packaging-board fe-reveal')}
      </section>
      <section class="fe-campaign" data-fe-theme="light" aria-labelledby="fe-campaign-title">
        <div class="fe-campaign-intro"><h2 id="fe-campaign-title">Less noise.<br><span>More you.</span></h2>${board(12,'fe-campaign-board fe-reveal')}</div>
        ${board(13,'fe-screen-board fe-reveal fe-reveal-scale')}
      </section>
      <section class="fe-digital" data-fe-theme="light" aria-label="数字应用">
        <div class="fe-digital-heading fe-pad"><h2>Digital expressions</h2><p>Your sound. Your form.</p></div>
        <div class="fe-triptych">${[1,2,3].map(n=>`<figure class="fe-reveal" style="--fe-delay:${(n-1)*80}ms"><img src="${base}digital-${n}.webp" width="1021" height="1540" alt="${['品牌社交媒体形象','品牌穿戴设备应用','耳机形态与细节'][n-1]}" loading="lazy"></figure>`).join('')}</div>
        ${board(15,'fe-phones fe-reveal')}
      </section>
      <section class="fe-accessories" data-fe-theme="light" aria-label="配件与服饰">${board(16,'fe-reveal')}</section>
      <footer class="fe-end" data-fe-theme="dark" aria-label="FORM ELSE 品牌字标">
        <div class="fe-end-top"><span>Beyond a defined form.</span></div>
        <div class="fe-marquee" aria-label="FORM ELSE"><div class="fe-marquee-track"><div class="fe-marquee-unit">${mark('wordmark')}</div><div class="fe-marquee-unit" aria-hidden="true">${mark('wordmark')}</div></div></div>
        <div class="fe-end-bottom"><p>形态之外，自有可能。</p><button data-fe-close>Back to selected works</button></div>
      </footer>
    </div>
`;
  document.body.append(dialog);
  const zoom = document.createElement('dialog');
  zoom.className = 'fe-zoom';
  zoom.setAttribute('aria-label','查看完整设计画面');
  zoom.innerHTML = '<button aria-label="关闭放大图片">×</button><img alt="">';
  document.body.append(zoom);
  const scroller = dialog.querySelector('.fe-scroll');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, observer, controller, lastFocus, enteredFromHome = false;
  let previousTitle = '';
  const motionNodes = [...dialog.querySelectorAll('.fe-reveal')];
  const concept=dialog.querySelector('.fe-concept');
  const modes=Array.from(concept.querySelectorAll('[data-fe-shape]'));
  const sound=concept.querySelector('.fe-sound');
  const canvas=sound.querySelector('canvas');
  const context=canvas.getContext('2d');
  const emblem=concept.querySelector('.fe-emblem');
  let soundObserver,soundFrame=0,visible=false,size=0,phase=0,then=0;
  let pointerX=0,pointerY=0,dx=0,dy=0,selected=0,turn=0,apart=0;

  // Each contour is a section through the same wave field. Stretch, twist and
  // separate the sections as the listener changes between the logo studies.
  const half=80;
  const circle=new Float64Array((half+1)*4);
  function setArcs(){
    const limit=Math.PI*.5-apart*.2;
    for(let i=0;i<=half;i++){
      const angle=(2*i/half-1)*limit;
      circle[4*i]=Math.cos(angle);circle[4*i+1]=Math.sin(angle);
      circle[4*i+2]=Math.cos(angle*2);circle[4*i+3]=Math.sin(angle*2);
    }
  }
  function drawContours(){
    setArcs();
    context.clearRect(0,0,size,size);
    context.save();
    context.translate(size*(.5+dx*.013),size*(.5+dy*.012));
    context.rotate(-.26+dy*.06+.045*Math.sin(phase*.62));
    context.scale(1-.08*apart-.04*turn,1-.19*turn-.12*apart);
    const count=size>800?52:42;
    const ink=context.createLinearGradient(-size*.28,-size*.26,size*.21,size*.34);
    ink.addColorStop(0,'#438ad2');ink.addColorStop(.3,'#ddf7ff');
    ink.addColorStop(.5,'#7fc3ff');ink.addColorStop(.9,'#d7f9ff');
    context.strokeStyle=ink;
    context.lineWidth=Math.max(1.05,size*.00091);
    for(let j=0;j<count;j++){
      const f=j/(count-1),t=f*2-1;
      const b=phase+f*4+dx*1.1;
      const c=Math.cos(b),s=Math.sin(b);
      const rx=.37+t*.06,ry=.231+t*.068;
      const tilt=turn*.98*t+Math.sin(phase*.48+f*2.2)*.09;
      const ct=Math.cos(tilt),st=Math.sin(tilt);
      context.globalAlpha=.38+.16*Math.cos(phase*1.7+f*6.28);
      context.beginPath();
      for(let side=1;side>=-1;side-=2){
        for(let i=0;i<=half;i++){
          const u=circle[i*4]*side,v=circle[i*4+1]*side;
          const u2=circle[i*4+2],v2=circle[i*4+3];
          const ripple=v2*c-u2*s, drift=u2*c+v2*s;
          const x=u*rx+.031*drift+apart*(.026*side-.021*ripple);
          const y=v*ry+(.054+.017*t)*ripple+turn*.023*u2+apart*.039*v;
          const drawX=(x*ct-y*st)*size,drawY=(x*st+y*ct)*size;
          if(!i)context.moveTo(drawX,drawY);
          else context.lineTo(drawX,drawY);
        }
      }
      context.stroke();
    }
    context.restore();
  }
  function animateSound(now){
    soundFrame=0;
    if(!visible||!dialog.open||document.hidden||zoom.open||!context)return;
    if(!size){
      size=Math.min(1900,Math.round(canvas.clientWidth*Math.min(Math.max(devicePixelRatio,1.5),2)));
      canvas.height=canvas.width=size;
    }
    const elapsed=Math.min((now-then)/1000,.05);
    then=now;
    const ease=reduced.matches?1:1-Math.exp(-elapsed*5.5);
    if(!reduced.matches)phase+=elapsed*.44;
    dx+=((reduced.matches?0:pointerX)-dx)*ease;
    dy+=((reduced.matches?0:pointerY)-dy)*ease;
    turn+=((selected===1?1:0)-turn)*ease;
    apart+=((selected===2?1:0)-apart)*ease;
    drawContours();
    emblem.style.transform=`translate(${dx*-1.5}%,${dy*-3}%) rotate(${-4+dx*4}deg) scale(.5)`;
    emblem.style.backgroundPosition=(48+39*Math.sin(phase+dx))+'% 50%';
    if(!reduced.matches)requestSound();
  }
  function requestSound(){
    if(!soundFrame&&visible&&dialog.open)soundFrame=requestAnimationFrame(animateSound);
  }
  function startSound(signal){
    if(!context)return;
    size=0;
    soundObserver=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      requestSound();
    },{root:scroller});
    soundObserver.observe(concept);
    window.addEventListener('resize',()=>{size=0;requestSound();},{signal});
    reduced.addEventListener('change',requestSound,{signal});
    document.addEventListener('visibilitychange',requestSound,{signal});
    zoom.addEventListener('close',requestSound,{signal});
  }
  function stopSound(){
    visible=false;
    soundObserver?.disconnect();
    cancelAnimationFrame(soundFrame);
    soundFrame=0;
    pointerX=pointerY=dx=dy=0;
  }
  concept.addEventListener('pointermove',event=>{
    if(reduced.matches||event.pointerType==='touch')return;
    const rect=concept.getBoundingClientRect();
    pointerX=(event.clientX-rect.left)/rect.width*2-1;
    pointerY=(event.clientY-rect.top)/rect.height*2-1;
  },{passive:true});
  concept.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});
  function setQuality(index) {
    selected=(index+modes.length)%modes.length;
    modes.forEach((mode,j)=>mode.setAttribute('aria-pressed',selected===j));
    concept.querySelector('.fe-qualities p').textContent=qualities[selected][2];
    requestSound();
  }
  modes.forEach((button,index)=>button.addEventListener('click',()=>setQuality(index)));
  concept.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    setQuality(selected+(event.key==='ArrowRight'?1:-1));
    if(event.target!==sound)modes[selected].focus({preventScroll:true});
  });
  let startX=null,swiped=false;
  sound.addEventListener('pointerdown',event=>{
    startX=event.clientX;
    swiped=false;
  });
  sound.addEventListener('pointercancel',()=>{startX=null;});
  sound.addEventListener('pointerup',event=>{
    if(startX!==null&&Math.abs(event.clientX-startX)>40){
      swiped=true;
      setQuality(selected+(event.clientX<startX?1:-1));
    }
    startX=null;
  });
  sound.addEventListener('click',event=>{
    if(!swiped||!event.detail)setQuality(selected+1);
  });
  function update() {
    frame = 0;
    const y = scroller.scrollTop;
    dialog.style.setProperty('--fe-hero-shift',reduced.matches?'0px':`${Math.min(65,y*.07)}px`);
    dialog.style.setProperty('--fe-hero-scale',reduced.matches?1:1+Math.min(.035,y/22000));
    const surface = [...dialog.querySelectorAll('[data-fe-theme]')].find(section=>{
      const rect=section.getBoundingClientRect();
      return rect.top<=70&&rect.bottom>70;
    });
    const light=surface?.dataset.feTheme==='light';
    dialog.querySelector('.fe-nav').classList.toggle('fe-nav-light',light);
    dialog.classList.toggle('fe-scrolled',y>80);
    const footer=dialog.querySelector('.fe-end').getBoundingClientRect();
    const atEnd=footer.top<=30&&footer.bottom>=scroller.clientHeight*.9;
    dialog.classList.toggle('fe-at-end',atEnd);
    dialog.querySelector('.fe-nav').inert=atEnd;
    const unit=dialog.querySelector('.fe-marquee-unit');
    const seconds=unit.getBoundingClientRect().width/Math.max(45,innerWidth*.17);
    dialog.style.setProperty('--fe-marquee-duration',seconds+'s');
  }
  function schedule() { if(dialog.open&&!frame) frame=requestAnimationFrame(update); }
  function closeNow() {
    if(!dialog.open)return;
    zoom.close();dialog.querySelector('.fe-end').classList.remove('fe-footer-active');
    stopSound();controller?.abort();observer?.disconnect();cancelAnimationFrame(frame);frame=0;
    dialog.close();document.title=previousTitle||'KAY — Selected Works';
    if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
  }
  function close() {
    closeNow();
    if(enteredFromHome&&history.state?.kayFormElse)history.back();
    else if(isFormElse())history.replaceState(history.state,'',location.pathname+location.search);
  }
  function open(source, fromHistory = false) {
    if(dialog.open)return;
    previousTitle=document.title;lastFocus=source||document.activeElement;
    enteredFromHome=!fromHistory;
    dialog.classList.remove('fe-ready','fe-at-end');
    dialog.querySelector('.fe-nav').inert=false;
    dialog.showModal();scroller.scrollTop=0;document.title='FORM ELSE — KAY';
    if(!fromHistory)history.pushState({...history.state,kayFormElse:true},'','#form-else');
    controller=new AbortController();
    scroller.addEventListener('scroll',schedule,{passive:true,signal:controller.signal});
    startSound(controller.signal);
    window.addEventListener('resize',schedule,{signal:controller.signal});
    observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.target.matches('.fe-end')){entry.target.classList.toggle('fe-footer-active',entry.isIntersecting);return;}
      if(entry.isIntersecting){entry.target.classList.add('fe-visible');observer.unobserve(entry.target);}
    }),{root:scroller,rootMargin:'0px 0px -8% 0px',threshold:.04});
    motionNodes.forEach(node=>{node.classList.remove('fe-visible');observer.observe(node);});
    observer.observe(dialog.querySelector('.fe-end'));
    scroller.focus({preventScroll:true});schedule();
    const hero=dialog.querySelector('.fe-hero-product img');
    hero.decode().catch(()=>{}).then(()=>{if(dialog.open)requestAnimationFrame(()=>dialog.classList.add('fe-ready'));});
  }
  dialog.querySelectorAll('[data-fe-close]').forEach(button=>button.addEventListener('click',close));
  dialog.querySelector('.fe-nav-logo').addEventListener('click',event=>{event.preventDefault();scroller.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});});
  dialog.querySelectorAll('[data-fe-anchor]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();
    const section=dialog.querySelector(link.dataset.feAnchor);
    goTo(section,reduced.matches?'instant':'smooth');
  }));
  dialog.querySelectorAll('[data-fe-zoom]').forEach(button=>button.addEventListener('click',()=>{
    const original=button.querySelector('img'),img=zoom.querySelector('img');img.src=original.src;img.alt=original.alt;zoom.showModal();
  }));
  zoom.querySelector('button').addEventListener('click',()=>zoom.close());
  zoom.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();zoom.close();}
  });
  zoom.addEventListener('click',event=>{if(event.target===zoom)zoom.close();});
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  function goTo(section,behavior){
    const top=scroller.scrollTop+section.getBoundingClientRect().top-dialog.querySelector('.fe-nav').offsetHeight;
    scroller.scrollTo({top,behavior});
  }
  const isFormElse=()=>location.hash==='#form-else'||location.hash==='#form-else/idea';
  function sync(){
    if(!isFormElse())return closeNow();
    open(null,true);
    if(location.hash==='#form-else/idea')goTo(concept,'instant');
    else scroller.scrollTop=0;
  }
  window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);
  window.openFormElseCase=open;sync();
})();
