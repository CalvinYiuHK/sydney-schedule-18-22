import {hex,TAU,fit} from '../../core/index.js';
export const meta={name:'Christmas cats',desc:'A round blue-and-white British Shorthair and a black-and-white tuxedo scamper round each other, tails lifted, paws cycling and bodies bounding.',tags:['cat','pet','christmas','running','loop'],size:[320,72],origin:[160,50],duration:8,loop:true,fps:24,bg:'dark',options:{palette:['#263336','#7b858c','#a6adb0','#f6efe0','#dab879'],seed:2}};
function cat(p,x,y,dir,breed,phase,C){
 const run=Math.floor(phase*8)%4,bob=run%2?-1:0; y+=bob;
 const ink=breed?hex('#1c2428'):C[1],lit=breed?hex('#435853'):C[2],white=C[3],shadow=C[0];
 const S=1.5,r=(u,v,w,h,c)=>p.rect(x+(dir>0?u:-u-w)*S,y+v*S,w*S,h*S,c),line=(a,b,c,d,col)=>p.line(x+dir*a*S,y+b*S,x+dir*c*S,y+d*S,col);
 p.ellipse(x,y+1,16,2,hex('#12392e'),.5);
 // A raised tail follows the body, with a small independent swish.
 const sw=Math.sin(phase*TAU)*2;line(-7,-8,-12,-10,ink);line(-12,-10,-14,-15+sw,ink);line(-14,-15+sw,-12,-18+sw,lit);line(-13,-14+sw,-12,-17+sw,ink);
 r(-8,-10,14,breed?7:8,ink);r(-6,-11,10,2,lit);r(-8,-9,2,5,lit);r(-3,-5,8,2,white);
 const legs=run===0?[[-6,0],[3,-2]]:run===1?[[-3,-1],[6,0]]:run===2?[[-7,-2],[4,0]]:[[-5,0],[1,-1]];
 for(const [u,v] of legs){r(u,-4,3,4+v,ink);r(u+ (run%2?1:-1),-1+v,4,2,white);}
 // British Shorthair: broader head and cheeks. Tuxedo: slimmer with pointed ears.
 r(3,-14,breed?8:9,9,ink);r(2,-12,breed?9:11,6,ink);r(4,-15,6,2,lit);
 r(3,breed?-17:-16,3,breed?5:4,ink);r(9,breed?-17:-16,3,breed?5:4,ink);if(!breed){r(3,-9,9,4,lit);r(5,-9,6,5,white);}r(4,-16,1,2,hex('#b78986'));r(10,-16,1,2,hex('#b78986'));
 r(6,-9,6,4,white);r(5,-7,4,4,white);if(!breed)r(9,-12,3,5,white);else r(8,-11,2,5,white);
 r(9,-11,1,1,C[4]);r(10,-11,1,1,shadow);r(12,-9,1,1,hex('#b98079'));line(11,-7,13,-7,white);
}
function runners(p,t,o,back){const C=fit(o.palette,5),a=TAU*t/8;const positions=[{phase:a,breed:0,step:t+.3},{phase:a-.8,breed:1,step:t+.85}];
 for(const q of positions){const x=-102*Math.cos(q.phase),y=-3+7*Math.sin(q.phase);if((y < -3)!==back)continue;const dir=Math.sin(q.phase)>=0?1:-1;cat(p,x,y,dir,q.breed,q.step,C);}}
export function drawBack(p,t,o){runners(p,t,o,true)}
export function draw(p,t,o){runners(p,t,o,false)}
