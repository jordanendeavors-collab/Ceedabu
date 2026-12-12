/* Math Beats Studio: art.js (added Dec 12, 2026)
   Original pictures for the site, drawn in code from real curves: sine waves, Lissajous
   figures, standing waves, a helix. No outside images, no downloads, works offline.
   MBArt.svg(kind, opts) returns an <svg> string. Every picture sits on a dark "scope screen"
   so it reads the same in light and dark mode. */
(function(w){
"use strict";
var W=120,H=80;
function f(n){return Math.round(n*10)/10}
function path(fn,n,a,b){var d="",i,t,p;for(i=0;i<=n;i++){t=a+(b-a)*i/n;p=fn(t);d+=(i?"L":"M")+f(p[0])+" "+f(p[1])}return d}
function line(d,c,sw,op){return'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round"'+(op?' opacity="'+op+'"':"")+"/>"}
function dot(x,y,r,c,op){return'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+r+'" fill="'+c+'"'+(op?' opacity="'+op+'"':"")+"/>"}
function hsl(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;var a=s*Math.min(l,1-l);function c(n){var k=(n+h/30)%12,v=l-a*Math.max(-1,Math.min(k-3,9-k,1));return("0"+Math.round(v*255).toString(16)).slice(-2)}return"#"+c(0)+c(8)+c(4)}
var uid=0;
function frame(body,o){o=o||{};var id="mba"+(++uid),h=o.hue==null?220:o.hue;
 return'<svg class="mbArt" viewBox="0 0 '+W+" "+H+'" role="img" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">'+
  '<defs><radialGradient id="'+id+'" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="'+hsl(h,55,22)+'"/><stop offset="1" stop-color="'+hsl(h+30,60,7)+'"/></radialGradient></defs>'+
  '<rect width="'+W+'" height="'+H+'" fill="url(#'+id+')"/>'+
  (o.grid===false?"":'<path d="M0 20H120M0 40H120M0 60H120M30 0V80M60 0V80M90 0V80" stroke="#ffffff" stroke-opacity=".06" stroke-width="1"/>')+
  body+"</svg>"}
var GOLD="#e9bd57",RED="#ff6b6b",TEAL="#4fd8c8",BLUE="#7fb0ff",WHITE="#f2f5fb",PINK="#ff8fc8",GREEN="#8be28b",VIOLET="#b79cff";
var K={
 /* album cover: a Lissajous figure. seed picks the ratio, hue the color */
 cover:function(o){var s=o.seed||0,R=[[3,2],[5,4],[2,1],[3,4],[5,3],[4,3],[1,2],[5,2],[3,1],[2,3],[4,5],[5,6]],r=R[s%R.length],ph=0.6+(s*0.37)%2.4,h=o.hue==null?(s*47)%360:o.hue;
  var d=path(function(t){return[60+29*Math.sin(r[0]*t+ph),40+29*Math.sin(r[1]*t)]},360,0,6.2832);
  return frame(line(d,hsl(h,90,70),3.4,.25)+line(d,hsl(h,95,78),1.4)+dot(60,40,2.2,WHITE,.9),{hue:h,grid:false})},
 /* pitch: three waves at 1, 3/2 and 2 times the root */
 wave:function(o){return frame(line(path(function(t){return[t,40+16*Math.sin(t/120*6.2832*2)]},120,0,120),GOLD,2.2)+
  line(path(function(t){return[t,40+12*Math.sin(t/120*6.2832*3)]},120,0,120),RED,1.6,.85)+
  line(path(function(t){return[t,40+9*Math.sin(t/120*6.2832*4)]},120,0,120),TEAL,1.4,.8),o)},
 /* clips and scenes: a step grid with some cells lit */
 grid:function(o){var b="",x,y,on=[[0,0],[2,0],[4,0],[6,0],[1,1],[5,1],[0,2],[3,2],[4,2],[7,2],[2,3],[6,3]],C=[GOLD,RED,TEAL,BLUE];
  for(y=0;y<4;y++)for(x=0;x<8;x++){var lit=on.some(function(p){return p[0]===x&&p[1]===y});b+='<rect x="'+(9+x*13)+'" y="'+(10+y*15)+'" width="10" height="12" rx="2.5" fill="'+(lit?C[y]:"#ffffff")+'" fill-opacity="'+(lit?1:.08)+'"/>'}
  return frame(b+'<rect x="46" y="6" width="12" height="68" rx="3" fill="none" stroke="'+WHITE+'" stroke-opacity=".7" stroke-width="1.5"/>',o)},
 /* instruments: a plucked string, first three standing-wave shapes */
 string:function(o){var b="",C=[GOLD,TEAL,PINK];[1,2,3].forEach(function(n,i){var a=20-i*5;b+=line(path(function(t){return[10+t,40+a*Math.sin(n*Math.PI*t/100)]},80,0,100),C[i],2-i*.3,.9);b+=line(path(function(t){return[10+t,40-a*Math.sin(n*Math.PI*t/100)]},80,0,100),C[i],1,.35)});
  return frame(b+dot(10,40,3,WHITE)+dot(110,40,3,WHITE),o)},
 /* lights: fiber strands in many colors */
 strands:function(o){var b="",i;for(i=0;i<9;i++){var h=i*40,a=8+i*2,k=1+i%3,p=i*.8;b+=line(path(function(t){return[t,40+a*Math.sin(t/120*6.2832*k*.8+p)]},90,0,120),hsl(h,95,65),1.6,.85)}return frame(b,{hue:250,grid:false})},
 /* finished song: stars joined into a melody line with note heads */
 song:function(o){var P=[[14,56],[30,44],[46,50],[62,28],[78,36],[94,20],[108,30]],b="",d="";P.forEach(function(p,i){d+=(i?"L":"M")+p[0]+" "+p[1]});b+=line(d,BLUE,1.2,.6);
  P.forEach(function(p,i){b+=dot(p[0],p[1],i%2?2.4:3.2,i%2?WHITE:GOLD)});
  b+='<g fill="'+GOLD+'"><ellipse cx="40" cy="70" rx="4" ry="3"/><rect x="43" y="54" width="1.6" height="16"/><ellipse cx="72" cy="66" rx="4" ry="3"/><rect x="75" y="50" width="1.6" height="16"/><rect x="43" y="52" width="33.6" height="3"/></g>';return frame(b,o)},
 /* constellation: a seven-star shape with the light falling off the bright ones */
 stars:function(o){var P=[[24,18],[44,26],[58,38],[66,40],[74,42],[92,56],[34,62]],b="",i;
  b+=line("M24 18L44 26L58 38L66 40L74 42L92 56M58 38L34 62",BLUE,1,.55);
  for(i=0;i<26;i++)b+=dot((i*37)%120,(i*53)%80,.7,WHITE,.45);
  P.forEach(function(p,i){b+=dot(p[0],p[1],5,GOLD,.18)+dot(p[0],p[1],i===3?3.2:2.2,i===3?GOLD:WHITE)});return frame(b,{hue:235})},
 /* DNA: a double helix with rungs */
 dna:function(o){var b="",i;b+=line(path(function(t){return[t,40+20*Math.sin(t/120*6.2832*1.5)]},120,4,116),TEAL,2);
  b+=line(path(function(t){return[t,40-20*Math.sin(t/120*6.2832*1.5)]},120,4,116),PINK,2);
  for(i=0;i<14;i++){var x=8+i*8,y=20*Math.sin(x/120*6.2832*1.5);b+='<path d="M'+x+" "+f(40+y)+"V"+f(40-y)+'" stroke="'+WHITE+'" stroke-opacity=".45" stroke-width="1.4"/>'}return frame(b,o)},
 /* body map: seven stations up a line, warm at the base to violet at the top */
 body:function(o){var b=line("M60 74V6",WHITE,1.2,.35),i;for(i=0;i<7;i++){var y=70-i*10.5;b+=dot(60,y,7,hsl(i*44,90,60),.22)+dot(60,y,3.6,hsl(i*44,90,62))}
  return frame(b,{hue:270})},
 /* demo: a play button inside spreading rings */
 play:function(o){var b="",i;for(i=1;i<5;i++)b+='<circle cx="60" cy="40" r="'+(8+i*8)+'" fill="none" stroke="'+GOLD+'" stroke-opacity="'+(.6-i*.12)+'" stroke-width="1.4"/>';
  return frame(b+'<circle cx="60" cy="40" r="13" fill="'+GOLD+'"/><path d="M56 33L67 40L56 47Z" fill="#14233f"/>',o)},
 /* crest and trough: one wave with its top and bottom marked */
 crest:function(o){var b=line("M6 40H114",WHITE,1,.3)+line(path(function(t){return[t,40-24*Math.sin((t-6)/108*6.2832*1.5)]},120,6,114),TEAL,2.6);
  b+=dot(24,16,3.4,GOLD)+dot(60,64,3.4,RED)+dot(96,16,3.4,GOLD);
  b+='<text x="24" y="10" fill="'+GOLD+'" font-size="7" text-anchor="middle" font-family="Calibri,Arial,sans-serif">crest</text><text x="60" y="77" fill="'+RED+'" font-size="7" text-anchor="middle" font-family="Calibri,Arial,sans-serif">trough</text>';return frame(b,o)},
 /* kids: big bright boxes */
 kids:function(o){var b="",C=[RED,GOLD,TEAL,BLUE,PINK,GREEN],x,y;for(y=0;y<2;y++)for(x=0;x<3;x++)b+='<rect x="'+(14+x*32)+'" y="'+(10+y*32)+'" width="28" height="28" rx="7" fill="'+C[y*3+x]+'"/>';
  return frame(b+'<path d="M54 22L66 30L54 38Z" fill="#14233f"/>',{hue:200})},
 /* brain: a side-view outline with a few lit areas */
 brain:function(o){var b='<path d="M22 50C14 40 18 22 34 18C40 8 58 8 66 14C80 8 98 16 100 30C110 36 106 54 94 56C92 64 80 68 72 62C66 70 50 68 46 62C34 66 24 60 22 50Z" fill="#ffffff" fill-opacity=".07" stroke="'+WHITE+'" stroke-opacity=".7" stroke-width="1.5"/>';
  b+='<path d="M80 62C84 70 92 72 96 66" fill="none" stroke="'+WHITE+'" stroke-opacity=".5" stroke-width="1.4"/>';
  b+=dot(40,30,7,GOLD,.55)+dot(64,46,6,TEAL,.6)+dot(86,34,6,PINK,.55)+dot(52,22,4,BLUE,.6);return frame(b,o)},
 /* word songs: a speech bubble with notes */
 words:function(o){var b='<path d="M18 14H102A8 8 0 0 1 110 22V48A8 8 0 0 1 102 56H52L38 70V56H18A8 8 0 0 1 10 48V22A8 8 0 0 1 18 14Z" fill="#ffffff" fill-opacity=".08" stroke="'+WHITE+'" stroke-opacity=".6" stroke-width="1.4"/>';
  b+='<g fill="'+GOLD+'"><ellipse cx="36" cy="42" rx="5" ry="3.6"/><rect x="40" y="24" width="1.8" height="18"/><ellipse cx="62" cy="38" rx="5" ry="3.6" fill="'+TEAL+'"/><rect x="66" y="20" width="1.8" height="18" fill="'+TEAL+'"/><ellipse cx="86" cy="42" rx="5" ry="3.6" fill="'+PINK+'"/><rect x="90" y="24" width="1.8" height="18" fill="'+PINK+'"/></g>';return frame(b,o)},
 /* gemstone: a cut crystal */
 gem:function(o){var b='<path d="M40 22H80L94 36L60 70L26 36Z" fill="'+PINK+'" fill-opacity=".35" stroke="'+WHITE+'" stroke-opacity=".8" stroke-width="1.4"/>';
  b+='<path d="M26 36H94M40 22L50 36L60 70L70 36L80 22M50 36L60 22L70 36" fill="none" stroke="'+WHITE+'" stroke-opacity=".55" stroke-width="1.1"/>'+dot(48,28,2,WHITE,.9);return frame(b,{hue:320})},
 /* wave family: four curves side by side */
 family:function(o){var b="",C=[BLUE,GOLD,TEAL,PINK];
  b+=line(path(function(t){return[6+t,30-10*Math.exp(-Math.pow((t-12)/6,2))]},40,0,24),C[0],1.8);
  b+=line(path(function(t){return[34+t,30-14*Math.exp(-Math.pow((t-12)/4,2))]},40,0,24),C[1],1.8);
  b+=line(path(function(t){return[64+t,26+10*Math.sin(t/24*6.2832)]},40,0,24),C[2],1.8);
  b+=line(path(function(t){return[92+t,26+12*Math.exp(-Math.pow((t-12)/6,2))*Math.cos(t*1.4)]},60,0,24),C[3],1.8);
  b+=line("M6 60H114",WHITE,1,.25)+line(path(function(t){return[t,60-8*Math.sin(t/120*6.2832*3)*Math.exp(-t/90)]},120,6,114),WHITE,1.2,.6);return frame(b,o)},
 /* share a post: a sound wave leaving a speaker */
 post:function(o){var b='<path d="M30 32H42L58 20V60L42 48H30Z" fill="'+GOLD+'"/>';[0,1,2].forEach(function(i){b+='<path d="M'+(66+i*10)+" "+(28-i*6)+"Q"+(74+i*12)+" 40 "+(66+i*10)+" "+(52+i*6)+'" fill="none" stroke="'+WHITE+'" stroke-opacity="'+(.9-i*.25)+'" stroke-width="2" stroke-linecap="round"/>'});return frame(b,o)},
 /* song beats: piano keys turning into a wave */
 beats:function(o){var b="",i;for(i=0;i<7;i++)b+='<rect x="'+(8+i*8)+'" y="18" width="7" height="44" rx="1.5" fill="'+WHITE+'" fill-opacity=".9"/>';
  [0,1,3,4,5].forEach(function(i){b+='<rect x="'+(13+i*8)+'" y="18" width="5" height="26" rx="1" fill="#14233f"/>'});
  b+=line(path(function(t){return[64+t,40+14*Math.sin(t/50*6.2832*1.5)*(1-t/70)]},70,0,50),RED,2.4);
  b+=dot(100,22,2.4,GOLD)+dot(108,58,2,TEAL);return frame(b,o)},
 /* album: three covers fanned out */
 album:function(o){var b="",H=[38,200,320],i;for(i=0;i<3;i++){var x=26+i*18,y=14+i*4,r=[[3,2],[5,4],[2,1]][i];
  b+='<rect x="'+x+'" y="'+y+'" width="44" height="44" rx="4" fill="'+hsl(H[i],55,18)+'" stroke="'+WHITE+'" stroke-opacity=".5" stroke-width="1"/>';
  b+=line(path(function(t){return[x+22+17*Math.sin(r[0]*t),y+22+17*Math.sin(r[1]*t)]},140,0,6.2832),hsl(H[i],90,70),1.3)}return frame(b,o)},
 /* Christmas stars: a star with a ring of bells */
 bell:function(o){var b="",i;for(i=0;i<22;i++)b+=dot((i*29)%120,(i*41)%80,.8,WHITE,.5);
  b+='<path d="M60 10L64 24L78 24L67 33L71 47L60 38L49 47L53 33L42 24L56 24Z" fill="'+GOLD+'"/>';
  b+='<path d="M28 52Q28 44 34 44Q40 44 40 52L42 60H26Z" fill="'+RED+'"/>'+dot(34,62,2,RED);
  b+='<path d="M80 52Q80 44 86 44Q92 44 92 52L94 60H78Z" fill="'+TEAL+'"/>'+dot(86,62,2,TEAL);return frame(b,{hue:230})}
};
/* small line icons for section labels and control bars (use currentColor) */
var I={
 play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
 rec:'<circle cx="12" cy="12" r="6" fill="currentColor"/>',
 save:'<path d="M12 4v10m-5-5l5 5 5-5M5 19h14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 tune:'<path d="M4 12c2.5-6 5.5-6 8 0s5.5 6 8 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
 scenes:'<rect x="4" y="5" width="7" height="6" rx="1.5" fill="currentColor"/><rect x="13" y="5" width="7" height="6" rx="1.5" fill="currentColor" opacity=".5"/><rect x="4" y="13" width="7" height="6" rx="1.5" fill="currentColor" opacity=".5"/><rect x="13" y="13" width="7" height="6" rx="1.5" fill="currentColor"/>',
 add:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 listen:'<path d="M5 14v-2a7 7 0 0114 0v2M5 14h3v5H5zM16 14h3v5h-3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
 make:'<path d="M9 18V6l10-2v12" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="7" cy="18" r="2.6" fill="currentColor"/><circle cx="17" cy="16" r="2.6" fill="currentColor"/>',
 learn:'<path d="M3 9l9-4 9 4-9 4zM7 11v4c3 2 7 2 10 0v-4" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
 stage:'<rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6 14c2-4 4-4 6 0s4 4 6 0" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9 20h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 desk:'<path d="M6 4v16M12 4v16M18 4v16" stroke="currentColor" stroke-width="1.6" opacity=".5"/><rect x="3.5" y="13" width="5" height="3" rx="1" fill="currentColor"/><rect x="9.5" y="7" width="5" height="3" rx="1" fill="currentColor"/><rect x="15.5" y="10" width="5" height="3" rx="1" fill="currentColor"/>',
 tracks:'<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="8" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="17" r="2" fill="currentColor"/>',
 labs:'<path d="M9 4h6M10 4v6l-5 9h14l-5-9V4" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>',
 more:'<path d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z" fill="currentColor"/>'
};
w.MBArt={
 svg:function(kind,o){var k=K[kind]||K.wave;return k(o||{})},
 icon:function(name){return'<svg class="mbIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(I[name]||I.more)+"</svg>"},
 kinds:Object.keys(K)
};
})(window);
