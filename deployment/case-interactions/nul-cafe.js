'use strict';
(()=>{
 const base='assets/nul-cafe/';
 const captions={espresso:'浓缩咖啡萃取',pour:'品牌纸杯',iced:'冰咖啡',takeaway:'外带包装'};
 const alts={espresso:'浓缩咖啡的萃取特写',pour:'橙色品牌咖啡杯接取浓缩咖啡',iced:'透明杯中的冰咖啡',takeaway:'手持橙色品牌外带袋',palette:'黑橙品牌配色',typography:'品牌中英文字体',posters:'咖啡产品系列海报',cups:'品牌杯具与餐盒',packaging:'品牌包装套装完整展示',applications:'杯袋包装与日常物件的应用系统',lifestyle:'服装与咖啡外带袋的品牌应用',campaign:'冰咖啡户外广告',signage:'门店外立面上的品牌招牌',construction:'标志的几何构成',lettering:'字标比例规范',concept:'品牌概念与图形语言',pattern:'标志重复形成的品牌纹样',tote:'品牌帆布袋'};
 Object.assign(alts,{"construction-detail": "标志的几何构成", "lettering-detail": "字标比例规范", "concept-poster": "以字标构成的品牌概念海报", "poster-a": "原点浓缩系列海报", "poster-b": "橙色咖啡杯系列海报", "poster-c": "冰拿铁系列海报", "poster-d": "黑咖啡系列海报", "packaging-photo": "黑橙包装全套实景", "cups-photo": "手持咖啡杯的品牌应用", "box-photo": "手持餐盒的品牌应用", "hoodie-photo": "品牌卫衣应用", "carry-photo": "咖啡外带袋的随身应用", "tote-photo": "悬挂帆布袋的品牌应用", "campaign-photo": "冰咖啡户外广告", "signage-photo": "门店外立面招牌", "objects-bags": "橙色与黑色外带袋", "objects-cups": "挂耳咖啡与外带杯", "objects-paper": "品牌纸品、封套与标签", "objects-masks": "品牌口罩的黑橙应用"});
 const sizes={"construction-detail":[1656,958],"carry-photo":[990,1483],"hoodie-photo":[987,1479],"lettering":[2400,1350],"poster-d":[613,828],"espresso":[1080,1440],"applications":[2400,1899],"construction":[2400,1350],"tote":[2400,1350],"packaging-photo":[2400,1920],"objects-paper":[1632,645],"lettering-detail":[1848,526],"signage":[2400,1350],"poster-b":[654,866],"pattern":[2400,1350],"objects-cups":[792,759],"ice-wordmark":[2102,357],"palette":[2400,1350],"pour":[1301,1948],"packaging":[2400,1922],"posters":[2043,2400],"cups-photo":[1600,2400],"poster-c":[646,879],"campaign-photo":[2400,1595],"box-photo":[1601,2400],"typography":[2400,1350],"signage-photo":[2400,1601],"objects-bags":[1296,778],"lifestyle":[2400,1350],"cups":[2400,1350],"concept-poster":[1032,1147],"objects-masks":[552,645],"poster-a":[648,871],"campaign":[2400,1350],"tote-photo":[1662,1108],"concept":[2400,1350],"iced":[889,1333],"takeaway":[1186,1776]};
 const pic=(key,cls='',eager=false)=>`<figure class="${cls}"><img src="${base+key}.webp" alt="NUL CAFE — ${alts[key]||key}" width="${sizes[key][0]}" height="${sizes[key][1]}" loading="${eager?'eager':'lazy'}" decoding="async"></figure>`;
 const dialog=document.createElement('dialog');dialog.id='nul-cafe-case';dialog.className='nu-dialog';dialog.setAttribute('aria-labelledby','nu-title');
 dialog.innerHTML=`<div class="nu-progress" aria-hidden="true"></div><nav class="nu-nav" aria-label="案例导航"><button class="nu-home" data-nu-close type="button" aria-label="返回 KAY 作品集"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12H2m8-8-8 8 8 8"/></svg>KAY</button><button class="nu-ice-demo" type="button" aria-label="重播液态效果"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 10a8.8 8.8 0 1 1 1.6 7M3.5 4v6h6"/></svg></button></nav>
 <div class="nu-scroll" tabindex="0" aria-label="NUL CAFE 案例内容">
 <header class="nu-ice" aria-labelledby="nu-title">
   <h2 id="nu-title" class="sr-only">NUL CAFE</h2>
   <div class="nu-ice-word" aria-hidden="true"><i></i><i></i></div>
   <canvas tabindex="0" aria-label="移动指针或滑动屏幕，咖啡流过字标显出冰块。按回车重播。"></canvas>
   <div class="nu-sign" aria-hidden="true"></div>
   <div class="nu-ice-bottom">
     <p>Something from Nothing.<span>無中生有。</span></p>
     <button class="nu-next" type="button" aria-label="向下浏览品牌设计">Scroll <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M4 14l8 8 8-8"/></svg></button>
   </div>
 </header>
 <section class="nu-identity"><div class="nu-identity-head nu-reveal"><h3>Null, but not Void.</h3><p>NUL CAFE 的视觉设计从「未定义」出发。黑与橙、几何标志与重复的纹样，贯穿纸杯、海报与街角的门店。</p></div><div class="nu-lockup nu-reveal"><div class="nu-symbol-panel"><img src="${base}symbol.png" alt="NUL CAFE 几何标志" loading="lazy"></div><div class="nu-letter-panel"><img src="${base}wordmark.png" alt="NUL CAFE 品牌字标" loading="lazy"><p>Empty to Fill.</p></div></div><div class="nu-standards">${pic('construction-detail','nu-reveal')}${pic('lettering-detail','nu-reveal')}</div><div class="nu-concept">${pic('concept-poster','nu-reveal')}<div class="nu-reveal"><h3>标志与纹样</h3><p>标志采用简洁的几何形状。重复排列后，形成包装、海报和周边使用的纹样。</p></div></div><div class="nu-foundation-row"><div class="nu-color-study nu-reveal"><span class="nu-color-orange"></span><span class="nu-color-black"></span><span class="nu-color-white"></span><p>品牌配色</p></div>${pic('typography','nu-reveal')}</div><div class="nu-pattern" aria-label="由标志延展的完整品牌纹样"><div class="nu-pattern-track">${pic('pattern')}</div></div></section>
 <section class="nu-story" aria-label="从萃取到外带的滚动影像"><div class="nu-story-pin"><div class="nu-story-list">${['espresso','pour','iced','takeaway'].map(k=>pic(k)).join('')}</div><p class="nu-story-copy"><span>Nothing to prove.</span><span>Everything to think.</span></p><div class="nu-story-caption"><span>浓缩咖啡萃取</span><span class="nu-story-count">01 / 04</span></div></div></section>
 <section class="nu-posters"><div class="nu-chapter nu-reveal"><h3>咖啡海报</h3><p>以浓缩、拿铁和黑咖啡为主题的系列海报。</p></div><div class="nu-poster-pair">${pic('poster-a','nu-reveal')}${pic('poster-b','nu-reveal')}</div><div class="nu-poster-pair">${pic('poster-c','nu-reveal')}${pic('poster-d','nu-reveal')}</div></section>
 <section class="nu-packaging"><div class="nu-chapter nu-reveal"><h3>包装设计</h3><p>纸杯、餐盒、手提袋与配套纸品。</p></div>${pic('packaging-photo','nu-packaging-hero nu-reveal')}<div class="nu-photo-pair">${pic('cups-photo','nu-reveal')}${pic('box-photo','nu-reveal')}</div></section>
 <section class="nu-application"><div class="nu-chapter nu-reveal"><h3>品牌应用</h3><p>外带袋、挂耳咖啡、纸品与口罩。</p></div><div class="nu-object-row">${pic('objects-bags','nu-reveal')}${pic('objects-cups','nu-reveal')}</div><div class="nu-object-row nu-object-row--paper">${pic('objects-paper','nu-reveal')}${pic('objects-masks','nu-reveal')}</div></section>
 <section class="nu-life"><div class="nu-chapter nu-reveal"><h3>服装与周边</h3><p>卫衣、外带袋和帆布袋的应用展示。</p></div><div class="nu-photo-pair">${pic('hoodie-photo','nu-reveal')}${pic('carry-photo','nu-reveal')}</div><div class="nu-tote-feature">${pic('tote-photo','nu-reveal')}<div class="nu-tote-signature nu-reveal"><img src="${base}wordmark.png" alt="NUL CAFE 品牌字标" loading="lazy"><img src="${base}symbol.png" alt="几何标志的旋转应用" loading="lazy"><p>品牌帆布袋</p></div></div></section>
 <section class="nu-space"><div class="nu-chapter nu-reveal"><h3>户外广告<br>与门店招牌</h3><p>广告与招牌在街景中的应用效果。</p></div>${pic('campaign-photo','nu-campaign-hero nu-reveal')}${pic('signage-photo','nu-signage-hero nu-reveal')}</section>
 <footer class="nu-end"><div class="nu-end-links"><button data-nu-close type="button">返回精选作品 ↗</button><a href="mailto:1402864637@qq.com">1402864637@qq.com ↗</a></div></footer>
 </div>`;
 document.body.append(dialog);
 const scroller=dialog.querySelector('.nu-scroll'),nav=dialog.querySelector('.nu-nav'),progress=dialog.querySelector('.nu-progress'),story=dialog.querySelector('.nu-story'),list=dialog.querySelector('.nu-story-list'),pattern=dialog.querySelector('.nu-pattern');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=n=>Math.max(0,Math.min(1,n)),mix=(a,b,p)=>a+(b-a)*p,ease=p=>p*p*(3-2*p);
 let raf=0,lastTime=0,currentY=0,lastFocus=null,metrics=null;
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{root:scroller,threshold:.045,rootMargin:'0px 0px -3% 0px'});dialog.querySelectorAll('.nu-reveal').forEach(e=>observer.observe(e));
 function measure(){if(!dialog.open)return;metrics={w:scroller.clientWidth,h:scroller.clientHeight,storyTop:story.offsetTop,storyRange:Math.max(1,story.offsetHeight-scroller.clientHeight),patternTop:pattern.offsetTop};ice.resize();schedule();}
 function storyPaint(y){
  const {w,h,storyTop,storyRange}=metrics,p=clamp((y-storyTop)/storyRange),shrink=ease(clamp(p/.28)),travel=ease(clamp((p-.3)/.65));
  const width=mix(w*.94,Math.min(w*(w<800?.60:.30),h*.58*.75),shrink),height=mix(h*.86,h*.58,shrink),top=mix(h*.07,h*.21,shrink),shift=travel*(height+18)*3;
  list.style.width=width+'px';list.style.top=top+'px';list.style.setProperty('--nu-frame-h',height+'px');list.style.transform=`translate(-50%,${-shift}px)`;
  const [left,right]=dialog.querySelectorAll('.nu-story-copy span');
  left.style.transform=`translate(${-shrink*w*(w<800?.12:.22)}px,${-shrink*h*.11}px)`;right.style.transform=`translate(${shrink*w*(w<800?.12:.22)}px,${shrink*h*.11}px)`;
  const idx=Math.min(3,Math.round(travel*3)),key=['espresso','pour','iced','takeaway'][idx];
  dialog.querySelector('.nu-story-caption>span').textContent=captions[key];dialog.querySelector('.nu-story-count').textContent=String(idx+1).padStart(2,'0')+' / 04';story.dataset.progress=p.toFixed(4);
 }
 function paint(time){raf=0;if(!dialog.open||!metrics)return;const dt=lastTime?Math.min((time-lastTime)/1000,.05):1/60;lastTime=time;const y=scroller.scrollTop;
  currentY+= (y-currentY)*(1-Math.exp(-dt*16));if(Math.abs(y-currentY)<.1)currentY=y;
  ice.visible(y<hero.offsetHeight);
  replay.hidden=y>hero.offsetHeight*.72 || reduced.matches;
  nav.classList.toggle('nu-in-cover',y<hero.offsetHeight*.88);
  progress.style.transform=`scaleX(${y/Math.max(1,scroller.scrollHeight-metrics.h)})`;
  nav.classList.toggle('is-light',[...dialog.querySelectorAll('[data-nu-light]')].some(el=>y+55>el.offsetTop&&y+55<el.offsetTop+el.offsetHeight));
  if(!reduced.matches){if(y+metrics.h>metrics.storyTop&&y<metrics.storyTop+story.offsetHeight)storyPaint(currentY);if(y+metrics.h>metrics.patternTop&&y<metrics.patternTop+pattern.offsetHeight)pattern.style.setProperty('--pattern-y',((y-metrics.patternTop)*.08).toFixed(2)+'px');if(Math.abs(y-currentY)>.1)schedule();}
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(paint)}
 const hero=dialog.querySelector('.nu-ice');
 const ice=createIce(hero);
 const replay=nav.querySelector('.nu-ice-demo');
 replay.addEventListener('click',ice.demo);
 dialog.querySelector('.nu-next').addEventListener('click',()=>scroller.scrollTo({top:hero.offsetHeight,behavior:reduced.matches?'instant':'smooth'}));
 scroller.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',measure);dialog.querySelectorAll('img').forEach(el=>el.addEventListener('load',measure,{once:true}));
 function open(source,fromHistory=false){if(dialog.open)return;lastFocus=source||document.activeElement;dialog.showModal();scroller.scrollTop=0;currentY=0;lastTime=0;document.title='NUL CAFE — KAY';if(!fromHistory)history.pushState({...history.state,kayNulCafe:true},'','#nul-cafe');scroller.focus({preventScroll:true});measure();ice.visible(true);if(!reduced.matches)storyPaint(0);schedule();}
 function closeNow(){if(!dialog.open)return;dialog.close();ice.stop();document.title='KAY — Selected Works';lastFocus?.focus({preventScroll:true});lastFocus=null;}
 function close(){if(history.state?.kayNulCafe&&location.hash==='#nul-cafe')history.back();else{if(location.hash==='#nul-cafe')history.replaceState(history.state,'',location.pathname+location.search);closeNow()}}
 function sync(){if(location.hash==='#nul-cafe'){if(!dialog.open)open(null,true)}else closeNow()}
 dialog.querySelectorAll('[data-nu-close]').forEach(el=>el.addEventListener('click',close));dialog.addEventListener('cancel',e=>{e.preventDefault();close()});window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);reduced.addEventListener('change',()=>{ice.stop();measure();if(dialog.open)ice.demo()});window.openNulCafeCase=open;sync();

 // A small density field holds the gesture in screen space. The lettering
 // and the refraction over it are shaded separately at display resolution.
 function createIce(section){
  let canvas=section.querySelector('canvas');
  const field=document.createElement('canvas'), ctx=field.getContext('2d',{willReadFrequently:true});
  const ice=new Image(),logo=new Image();
  logo.fetchPriority=ice.fetchPriority='high';
  logo.src=base+'wordmark.png';
  ice.src=base+'ice-wordmark.webp';
  const ink=document.createElement('canvas');
  ink.width=ink.height=120;
  const pen=ink.getContext('2d'),drop=pen.createRadialGradient(60,60,0,60,60,60);
  for(let i=0;i<=20;i++){
   const d=i/20;
   drop.addColorStop(d,'rgba(255,255,255,'+Math.pow(1-d*d,3)+')');
  }
  pen.fillStyle=drop;pen.fillRect(0,0,120,120);
  let w=0,h=0,small=0,rows=false,scale=1;
  let pixelBudget=2300000,slowFrames=0;
  let visible=false,ready=false,frame=0,timer=0,last=0,elapsed=0,playing=false,prev=null,stamp=0;
  let touches=[],wordRects=[],draw,poster;
  function fitCanvas(){
   // The dry wordmark is always a separate, full-resolution CSS mask.
   const ratio=Math.min(devicePixelRatio,2,Math.sqrt(pixelBudget/(w*h)));
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  function resize(){
   const width=section.clientWidth,height=section.clientHeight;
   if(!width||!height)return;
   if(w===width&&h===height)return;
   w=width;h=height;small=Math.min(w,h);rows=w<=h;
   fitCanvas();
   scale=Math.min(1,720/Math.max(w,h));
   field.width=Math.round(w*scale);field.height=Math.round(h*scale);
   const box=section.getBoundingClientRect();
   wordRects=[...section.querySelectorAll('.nu-ice-word i')].map(el=>{
    const r=el.getBoundingClientRect();
    return [(r.left-box.left)/w,(r.top-box.top)/h,r.width/w,r.height/h];
   });
   touches=[];prev=null;
   if(visible)demo();
  }
  function createRenderer(){
   const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,depth:false,stencil:false});
   if(!gl)throw Error('WebGL unavailable');
   const program=gl.createProgram();
   const shader=(type,source)=>{
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);gl.deleteShader(s);
   };
   shader(gl.VERTEX_SHADER,`
    attribute vec2 position;
    varying vec2 uv;
    void main(){
     gl_Position=vec4(position,0.,1.);
     uv=vec2(position.x,-position.y)*.5+.5;
    }`);
   shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec2 uv;
    uniform sampler2D letters,ice,trail,grain;
    uniform vec4 upper,lower;
    uniform vec2 screen;
    uniform float t,hasIce;
    const vec3 orange=vec3(.9333,.60,.1216);
    vec2 noise(vec2 p){
     return texture2D(grain,p/128.).rg-.5;
    }
    vec2 lettering(vec2 point){
     bool bottom=lower.z>0.&&point.y>.5;
     vec4 bounds=bottom?lower:upper;
     vec2 q=(point-bounds.xy)/bounds.zw;
     if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))return vec2(-1.);
     if(lower.z>0.)q.x=bottom?.483+.517*q.x:.4065*q.x;
     return q;
    }
    vec4 sampleLogo(sampler2D tex,vec2 pos){
     vec2 q=lettering(pos);
     if(q.x<0.)return vec4(0.);
     return texture2D(tex,q);
    }
    float field(vec2 p){return texture2D(trail,p).a;}
    float band(float x,float center,float width){
     return 1.-smoothstep(0.,width,abs(x-center));
    }
    void main(){
     if(field(uv)<.004){gl_FragColor=vec4(0.);return;}
     vec2 norm=min(screen.x,screen.y)/screen;
     vec2 p=uv/norm;
     vec2 flow=noise(p*5.+vec2(-t*.45,t*.31));
     flow+=.29*noise(p*11.+vec2(t*.21,-t*.57)+flow*.7);
     vec2 q=uv+flow*.044*norm;
     float d=field(q);
     if(d<.035){gl_FragColor=vec4(0.);return;}
     vec2 dx=vec2(norm.x*.005,0.);
     vec2 dy=vec2(0.,norm.y*.005);
     vec2 grad=vec2(field(q+dx)-field(q-dx),field(q+dy)-field(q-dy));
     vec2 edge=grad*inversesqrt(dot(grad,grad)+.00001);
     float bulge=1.-smoothstep(.20,.80,d);
     float pool=smoothstep(.238,.27,d);
     vec2 deep=flow+.5*noise(p*3.6+flow+vec2(t*.37,t*.13));
     vec2 eddy=noise(p*8.+deep*2.5-t*.21);
     vec2 swell=grad*6.+deep*.42+eddy*.09;
     vec2 offset=norm*(swell*.024+bulge*edge*.021);
     vec4 cold=sampleLogo(ice,uv+offset);
     vec4 base=sampleLogo(letters,uv+offset);
     cold=mix(vec4(orange,base.a),cold,hasIce);
     float path=smoothstep(.15,.46,d);
     float caustic=.5+.5*sin(9.*(d+deep.x*.66+eddy.x*.14)+flow.y*2.);
     vec3 coffee=mix(vec3(.135,.034,.011),vec3(.59,.202,.027),clamp(.45+deep.y*.55+caustic*.23-bulge*.32,0.,1.));
     coffee+=vec3(.26,.106,.018)*band(d,.42,.14);
     vec3 color=mix(coffee,cold.rgb*vec3(1.,.98,.95),cold.a*path);
     // Reflections from a broad softbox and two strip lights on the meniscus.
     float facing=dot(edge,vec2(.44,.898));
     float rim=band(d,.299,.044)*(.24+.76*abs(facing));
     float glint=band(d,.348,.047)*smoothstep(.50,.97,facing+flow.y*.42);
     float sheen=band(swell.y-.51*swell.x,.50,.18);
     float strip=band(swell.y-.51*swell.x,.69,.044);
     color+=vec3(1.,.66,.34)*(rim*.85+glint*.78+strip*.29+sheen*.18);
     color+=vec3(.93,.63,.32)*band(d,.55,.13)*smoothstep(.3,.94,-facing)*.62;
     color+=vec3(.8,.9,1.)*glint*.63;
     color*=1.-.5*band(d,.261,.022);
     float outer=smoothstep(.035,.26,d);
     gl_FragColor=vec4(color*pool,mix(.57*outer,1.,pool));
    }`);
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   const a=gl.getAttribLocation(program,'position');
   gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   const loc=name=>gl.getUniformLocation(program,name);
   const textures=['letters','ice','trail','grain'].map((key,i)=>{
    const texture=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.uniform1i(loc(key),i);
    for(const par of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,par,gl.LINEAR);
    for(const par of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,par,i===3?gl.REPEAT:gl.CLAMP_TO_EDGE);
    return texture;
   });
   const data=new Uint8Array(128*128*4);
   let seed=7001;
   for(let i=0;i<data.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    data[i]=seed>>>24;
   }
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,128,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
   const upload=(i,img)=>{
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,textures[i]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
   };
   upload(0,logo);upload(1,logo);
   const upper=loc('upper'),lower=loc('lower'),screen=loc('screen'),time=loc('t'),hasIce=loc('hasIce');
   let frozen=false,fw=0,fh=0;
   return seconds=>{
    if(!frozen&&ice.complete&&ice.naturalWidth){
     upload(1,ice);frozen=true;
    }
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform4fv(upper,wordRects[0]);gl.uniform4fv(lower,wordRects[1]);
    gl.uniform2f(screen,canvas.width,canvas.height);gl.uniform1f(time,seconds);
    gl.uniform1f(hasIce,frozen?1:0);
    if(fw!==field.width||fh!==field.height){
     upload(2,field);
     fw=field.width;fh=field.height;
    }else{
     gl.activeTexture(gl.TEXTURE2);
     gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,field);
    }
    gl.drawArrays(gl.TRIANGLES,0,3);
   };
  }
  function createFlatRenderer(target=canvas){
   const out=target.getContext('2d');
   const paint=document.createElement('canvas'),layer=paint.getContext('2d');
   function word(c,asset){
    wordRects.forEach(([x,y,r,b],i)=>{
     if(!r)return;
     const start=i?.483:0,span=rows?(i?.517:.4065):1;
     c.drawImage(asset,start*asset.width,0,span*asset.width,asset.height,x*target.width,y*target.height,r*target.width,b*target.height);
    });
   }
   // Use the same density threshold on devices without WebGL. A short
   // lookup table turns the field into an amber surface with a bright rim.
   const palette=Array.from({length:256},(_,i)=>{
    const d=i/255;
    const band=(x,r)=>Math.max(0,1-Math.abs(d-x)/r);
    const light=band(.32,.06)*100+band(.45,.13)*74+band(.56,.055)*34;
    return [82+45*d+light,21+18*d+light*.7,5+10*d+light*.28,255*clamp((d-.215)*16)];
   });
   return ()=>{
    const {width,height}=field;
    if(paint.width!==width||paint.height!==height){paint.width=width;paint.height=height}
    const image=ctx.getImageData(0,0,width,height);
    const data=image.data;
    for(let i=0;i<data.length;i+=4){
     const alpha=data[i+3];
     if(alpha<54){data[i+3]=0;continue}
     const color=palette[alpha];
     const light=alpha<120?Math.min(145,Math.max(0,((data[i+width*4+3]||alpha)-alpha)*5)):0;
     data[i]=color[0]+light;data[i+1]=color[1]+light;data[i+2]=color[2]+.8*light;data[i+3]=color[3];
    }
    layer.putImageData(image,0,0);
    out.clearRect(0,0,target.width,target.height);
    out.drawImage(paint,0,0,target.width,target.height);
    out.globalCompositeOperation='source-atop';
    if(ice.complete&&ice.naturalWidth)word(out,ice);
    else if(logo.complete&&logo.naturalWidth)word(out,logo);
    out.globalCompositeOperation='source-over';
   };
  }
  // Paint the opening arc immediately while textures decode and shaders compile.
  function prime(){
   if(ready||poster||!w)return;
   poster=document.createElement('canvas');
   poster.setAttribute('aria-hidden','true');
   poster.width=field.width;poster.height=field.height;
   canvas.before(poster);
   ctx.clearRect(0,0,field.width,field.height);
   sweep(0);
   createFlatRenderer(poster)();
  }
  function initialize(){
   try{
    draw=createRenderer();section.dataset.renderer='liquid';
   }catch(err){
    const flat=canvas.cloneNode();
    canvas.replaceWith(flat);canvas=flat;draw=createFlatRenderer();section.dataset.renderer='2d';
   }
   ready=true;
   if(dialog.open&&visible){resize();wake()}
  }
  function dab(x,y,r,opacity=1){
   if(r<.7)return;
   ctx.globalAlpha=opacity;
   ctx.drawImage(ink,(x-r)*scale,(y-r)*scale,2*r*scale,2*r*scale);
  }
  // A pre-filled arc is already present on the first paint, even if the
  // pointer hasn't moved. Pausing or leaving the cover stops all drawing.
  function sweep(time){
   const head=.52+time*.32;
   const point=u=>{
    const bend=Math.sin(u*8.2-1.72+time*.46);
    if(rows)return [w*(.52+.26*bend),h*(.1+.80*u)];
    return [w*u,h*.50+small*(.17*bend-.27*(u-.46))];
   };
   const step=.029*small/(rows?h:w);
   for(let i=0;i<.67;i+=step){
    const u=head-i,[x,y]=point(u);
    const a=Math.sqrt(clamp((.65-i)/.55));
    const radius=small*(rows?.29:.235)*a*(.86+.24*Math.sin(u*18-time*2)+.10*Math.cos(u*33));
    dab(x,y,radius,.30);
   }
   for(let i=0;i<14;i++){
    const u=head-.018-i*.043;
    const [x,y]=point(u);
    const side=(i%2?1:-1)*small*(.12+.091*Math.abs(Math.sin(i*137.4+time*.4)));
    const size=(.009+.032*Math.pow(.5+.5*Math.cos(i*5.67),2))*small*(1-i/20);
    dab(x+(rows?side:0),y+(rows?0:side),size);
   }
  }
  function tick(now){
   frame=0;
   if(!ready||!visible||!dialog.open||document.hidden||!w)return;
   const dt=last?Math.min(.095,Math.max(0,(now-last)/1000)):0;
   slowFrames=dt>.043?slowFrames+1:0;
   if(slowFrames>=4&&canvas.width*canvas.height>390000){
    pixelBudget=Math.max(380000,canvas.width*canvas.height*.56);
    fitCanvas();slowFrames=0;
   }
   last=now;
   ctx.clearRect(0,0,field.width,field.height);
   ctx.globalCompositeOperation='source-over';
   if(playing){
    sweep(elapsed);
    if(!reduced.matches)elapsed+=dt;
    if(elapsed>2.65)playing=false;
   }
   touches=touches.filter(p=>p.age<p.life);
   for(const p of touches){
    p.age+=dt;
    const age=clamp(p.age/p.life);
    p.x+=p.dx*dt;p.y+=p.dy*dt;
    p.dx*=Math.exp(-dt*3);p.dy=p.dy*Math.exp(-dt*3)+dt*small*.08;
    const fade=1-ease(age);
    dab(p.x,p.y,p.r*Math.sqrt(fade),p.strength*fade);
   }
   draw(reduced.matches?0:now*.001);
   if(poster){poster.remove();poster=null}
   if(!section.dataset.ready)section.dataset.ready='true';
   if(reduced.matches)return;
   if(playing||touches.length)wake();
   else{
    last=0;
    timer=setTimeout(demo,2800);
   }
  }
  function wake(){
   clearTimeout(timer);
   if(!frame&&ready&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function respond(e){
   if(!visible||reduced.matches||!w)return;
   const box=section.getBoundingClientRect();
   const x=e.clientX-box.left,y=e.clientY-box.top,now=performance.now();
   const old=prev&&now-prev.t<135?prev:{x,y,t:now};
   const dx=x-old.x,dy=y-old.y,length=Math.hypot(dx,dy);
   const speed=clamp(length/(Math.max(now-old.t,1)*1.6));
   const count=Math.max(1,Math.ceil(length/(small*.033)));
   const radius=small*(rows?.246:.19);
   if(!prev||old.t===now){
    touches.push({x,y,r:radius,dx:0,dy:0,age:0,life:1.08,strength:1});
   }
   for(let i=1;i<=count;i++){
    const k=i/count;
    const r=radius*(.88+.16*Math.sin(now*.012)+speed*.19);
    touches.push({x:old.x+dx*k,y:old.y+dy*k,r,dx:dx*1.3,dy:dy*1.3,age:0,life:1.12,strength:.48});
   }
   if(length>small*.012&&now-stamp>45){
    stamp=now;
    const side=Math.sin(now*12)>0?1:-1;
    const push=small*side*(.25+speed*.21)/length;
    touches.push({x,y,r:small*(.021+.028*speed),dx:-dy*push,dy:dx*push,age:0,life:1.36,strength:1});
   }
   if(touches.length>120)touches.splice(0,touches.length-120);
   prev={x,y,t:now};wake();
  }
  function demo(){
   if(!visible||!dialog.open)return;
   last=0;elapsed=0;playing=true;prev=null;touches=[];
   wake();
  }
  function stop(){
   cancelAnimationFrame(frame);clearTimeout(timer);
   frame=last=0;playing=visible=false;touches=[];prev=null;
  }
  function setVisible(on){
   if(on===visible)return;
   if(!on){stop();return}
   visible=true;prime();demo();
  }
  section.addEventListener('pointerenter',respond);
  section.addEventListener('pointerdown',respond);
  section.addEventListener('pointermove',respond);
  section.addEventListener('pointerleave',()=>{prev=null});
  section.addEventListener('pointercancel',()=>{prev=null});
  section.addEventListener('keydown',e=>{
   if(e.target===canvas&&(e.key==='Enter'||e.key===' ')){e.preventDefault();demo()}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(dialog.open)setVisible(scroller.scrollTop<h)});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;delete section.dataset.ready});
  canvas.addEventListener('webglcontextrestored',initialize);
  logo.decode().then(initialize,()=>{draw=createFlatRenderer();section.dataset.renderer='2d';ready=true;wake()});
  ice.decode().then(()=>{if(reduced.matches)wake()}).catch(()=>{});
  return {resize,demo,stop,visible:setVisible};
 }

})();
