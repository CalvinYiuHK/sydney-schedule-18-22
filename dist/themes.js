import {art} from './art.js';
const d=designs[activeDesign];
document.querySelector('header>.eyebrow').textContent=d.tag;
document.querySelector('h1').innerHTML=d.title;
document.querySelector('.headline>div').insertAdjacentHTML('beforeend',`<p class="hero-description">${d.desc}</p>`);
document.querySelector('.headline').insertAdjacentHTML('beforeend',`<div class="hero-art" aria-hidden="true">${art[activeDesign]}<canvas id="warmFx" width="320" height="180"></canvas><span class="art-caption">${activeDesign==='xmas'?'A little Christmas magic':activeDesign==='postcard'?'From Sydney, with love':activeDesign==='cafe'?'Good company, served daily':activeDesign==='garden'?'Take your time here':activeDesign==='arcade'?'Tap to celebrate':'Save you a spot on the blanket'}</span></div>`);
document.querySelector('main').insertAdjacentHTML('afterbegin',`<div class="design-bar"><a href="designs.html">← All 5 designs</a><label>Current look <select id="designSelect" aria-label="Choose website design">${Object.entries(designs).map(([id,c],i)=>`<option value="${id}" ${id===activeDesign?'selected':''}>${i+1}. ${c.name}</option>`).join('')}</select></label></div>`);
document.querySelector('#designSelect').onchange=e=>{const url=new URL(location.href);url.searchParams.set('design',e.target.value);location.href=url.href};
document.querySelector('.toolbar>span').textContent='18–22 December · Sydney, together';
document.querySelector('footer').insertAdjacentHTML('beforeend','<a href="https://github.com/patch-gg/pixelfx" target="_blank" rel="noopener noreferrer">Pixel animations by pixelfx</a>');
import {createFrame,clearFrame,createFx,composite} from './pixelfx/src/core/index.js';
import * as butterfly from './pixelfx/src/fx/critters/butterfly.js';
import * as sun from './pixelfx/src/fx/holy/sunburst.js';
import * as petals from './pixelfx/src/fx/weather/cherry-blossoms.js';
import * as christmasCats from './pixelfx/src/fx/critters/christmas-cats.js?v=5';
import * as christmasTree from './pixelfx/src/fx/nature/christmas-tree.js';
import * as snow from './pixelfx/src/fx/weather/snow.js';
import * as confetti from './pixelfx/src/fx/ui/confetti.js';
const canvas=document.querySelector('#warmFx'),ctx=canvas.getContext('2d'),frame=createFrame(320,180),img=ctx.createImageData(320,180);
const warm=['#4a2c2a','#6e3d28','#9e562d','#c97b39','#edaf55','#f5d79c','#fff2d8'];
const gold=['#7d462c','#ad6335','#d18c3e','#eaa846','#f2bb55','#f8d375','#fce6a2','#fff2cf'];
let effects=[],last=0,elapsed=0,raf,paused=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function reset(){effects=activeDesign==='xmas'?[createFx(christmasTree,{x:160,y:159,light:.45}),createFx(christmasCats,{x:160,y:166,light:0}),createFx(snow,{x:160,y:170,light:.03,palette:['#204c40','#315f4d','#547c60','#789679','#aabd9c','#cccfb2','#ebdfbf','#fff8e9']})]:activeDesign==='picnic'?[createFx(butterfly,{x:165,y:50,palette:warm,light:.04})]:activeDesign==='postcard'?[createFx(sun,{x:265,y:43,palette:gold,light:.04})]:activeDesign==='cafe'?[createFx(sun,{x:263,y:51,palette:gold,rays:5,light:.02})]:activeDesign==='garden'?[createFx(petals,{x:160,y:170,light:0,palette:['#623d46','#9d5666','#c8798c','#e7a2ae','#f4c4ca','#ffdfd7']})]:[createFx(sun,{x:193,y:38,palette:gold,rays:6,light:0})];elapsed=0;last=0;}
function paint(dt){clearFrame(frame);effects.forEach((f,i)=>f.update(activeDesign==='xmas'&&i===1?dt*2:dt));if(activeDesign==='xmas'){effects[1].draw(frame,'back');effects[0].draw(frame,'front');effects[1].draw(frame,'front');effects[2].draw(frame,'front')}else{effects.forEach(f=>f.draw(frame,'front'))};effects=effects.filter(f=>!f.done());composite(frame,img.data,null);ctx.putImageData(img,0,0)}
function tick(now){if(paused)return;const dt=last?Math.min((now-last)/1000,.05):1/24;last=now;elapsed+=dt;if(elapsed>8&&activeDesign!=='xmas')return;paint(dt);raf=requestAnimationFrame(tick)}
function play(){cancelAnimationFrame(raf);reset();if(reduced.matches){effects.forEach(f=>f.update(1));paint(0);return}raf=requestAnimationFrame(tick)}
if(activeDesign==='arcade'){const scene=document.querySelector('.hero-art');scene.removeAttribute('aria-hidden');scene.setAttribute('role','button');scene.setAttribute('tabindex','0');scene.setAttribute('aria-label','Play a small confetti celebration');const celebrate=()=>{if(reduced.matches)return;cancelAnimationFrame(raf);reset();effects.push(createFx(confetti,{x:160,y:170,light:.02,palette:['#a64249','#d47c45','#e8b94f','#708449','#5d8792','#b77c83','#edb7a2']}));raf=requestAnimationFrame(tick)};scene.onclick=celebrate;scene.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();celebrate()}}}
document.addEventListener('visibilitychange',()=>{paused=document.hidden;if(paused)cancelAnimationFrame(raf);else{last=0;if(elapsed<8||activeDesign==='xmas')raf=requestAnimationFrame(tick)}});
reduced.addEventListener('change',play);play();

if(activeDesign==='xmas'){
 document.querySelector('.design-bar').innerHTML='<a class="xmas-wordmark" href="./">Sydney, together<span aria-hidden="true">✦</span></a><a href="designs.html">Other looks</a>';
 document.querySelector('header>.eyebrow').hidden=true;
 document.querySelector('.headline>div:first-child').insertAdjacentHTML('afterbegin','<p class="xmas-kicker">Christmas in Sydney</p>');
}
