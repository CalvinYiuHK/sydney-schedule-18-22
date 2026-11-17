import {fit,hex,TAU,sparkle} from '../../core/index.js';
export const meta={name:'Christmas tree',desc:'A stepped evergreen with warm lights that twinkle in a slow wave, a gold star, ribbon garlands and wrapped gifts.',tags:['christmas','tree','festive','pixel','loop'],size:[220,180],origin:[110,164],duration:6,loop:true,fps:24,bg:'dark',options:{palette:['#153c32','#205544','#317050','#43865a','#6b9b68'],seed:7}};
const decorations=[[-6,-112,0],[10,-96,1],[-15,-85,2],[4,-77,0],[23,-63,1],[-27,-55,0],[-6,-51,1],[16,-37,2],[-33,-27,1],[0,-20,0],[36,-18,0]];
const red=hex('#bc5355'),gold=hex('#eac77c'),ivory=hex('#fff1c8'),dark=hex('#12382e');
function gift(p,x,y,w,h,c){p.rect(x,y,w,h,c);p.rect(x+w-4,y,4,h,dark);p.rect(x+Math.floor(w*.45),y,3,h,gold);p.rect(x,y+5,w,2,gold);p.line(x+w*.5,y,x+w*.3,y-4,gold);p.line(x+w*.5,y,x+w*.7,y-4,gold)}
export function draw(p,t,o){const C=fit(o.palette,5);p.ellipse(0,3,65,7,hex('#102d27'));p.rect(-5,-12,10,17,hex('#886344'));p.rect(-5,-12,3,17,hex('#b38c59'));
for(const [top,H,W] of [[-77,66,45],[-104,56,33],[-128,48,22]]){for(let j=0;j<H;j++){const w=Math.floor((j/H)*W/2)*2+2;const y=top+j;p.rect(-w,y,w*2,1,C[1]);p.rect(-w,y,Math.max(1,w-1),1,C[2]);if(j>H-6)p.rect(-w,y,w*2,1,C[0]);p.px(-w,y,C[3]);if(j%7===0&&j>10){p.line(-w+3,y,-w+9,y+2,C[3]);p.line(w-8,y,w-3,y+2,C[0]);}}}
for(const [cy,w] of [[-100,10],[-74,20],[-44,31]]){for(let x=-w;x<=w;x++){const yy=cy+Math.round(6*(1-(x/w)**2));p.px(x,yy,hex('#bba064'));if(x%6===0)p.px(x,yy+1,hex('#dfc78a'));}}
for(const [x,y,k] of decorations){const tw=.5+.5*Math.sin(TAU*t/6+k*1.7+x*.07+o.seed);p.rect(x-1,y-1,3,4,k===0?red:k===1?gold:ivory);p.px(x-1,y-1,ivory);if(tw>.6)p.glow(x,y,7,gold,(tw-.6)*.35);}
const tw=.5+.5*Math.sin(TAU*t/6);const pts=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?3:7;return [Math.round(Math.cos(a)*r),-137+Math.round(Math.sin(a)*r)]});p.poly(pts,gold);p.line(0,-142,0,-134,ivory);p.line(-3,-137,2,-137,ivory);p.glow(0,-137,16,gold,.1+.12*tw);if(tw>.9)sparkle(p,0,-137,4,ivory,gold,.3);
gift(p,-56,-13,25,20,red);gift(p,22,-10,30,17,hex('#cbac70'));gift(p,43,-20,18,27,hex('#923b43'));
}
