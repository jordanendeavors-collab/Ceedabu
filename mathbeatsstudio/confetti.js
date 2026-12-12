/* Math Beats Studio: a confetti burst for wins. Self-made, no outside code.
   window.__mbConfetti.burst({size:"small"|"big"|"huge", x:0..1, y:0..1, label:"Song saved"})
   Navy, gold and blue to match the site. Light on phones: one canvas, about 1.6 s, then it is removed.
   People who turn on "reduce motion" get a still gold badge instead of falling pieces. */
(function(){
"use strict";
if(window.__mbConfetti)return;
var reduce=false;try{reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
function lum(el){try{var m=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);if(!m||(m.length>3&&+m[3]===0))return -1;return .3*m[0]+.59*m[1]+.11*m[2]}catch(e){return -1}}
function dark(){var b=document.body;if(b.classList.contains("dark")||b.getAttribute("data-theme")==="dark")return true;var l=lum(b);if(l<0)l=lum(document.documentElement);return l>=0&&l<90}
function colors(){return dark()?["#e8eef9","#c8a951","#e0b04a","#7fb0ff","#3d7bea"]:["#0b1f3a","#c8a951","#9a6b00","#2f6fd6","#7fb0ff"]}
var cv=null,ctx=null,parts=[],raf=0,last=0,endAt=0,W=0,H=0,dpr=1;
function setup(){if(cv)return;cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
 cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9500";
 document.body.appendChild(cv);size();ctx=cv.getContext("2d")}
function size(){if(!cv)return;dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
function teardown(){cancelAnimationFrame(raf);raf=0;parts=[];if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);cv=ctx=null}
function frame(now){var dt=Math.min(.05,(now-(last||now))/1000);last=now;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);var alive=0;
 for(var i=0;i<parts.length;i++){var p=parts[i];p.t+=dt;if(p.t>p.life)continue;alive++;
  p.vy+=900*dt;p.vx*=1-1.6*dt;p.vy*=1-1.1*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
  var fade=Math.min(1,(p.life-p.t)/.35);ctx.globalAlpha=fade;ctx.fillStyle=p.c;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);var sq=Math.abs(Math.cos(p.t*p.flip));
  if(p.k===0)ctx.fillRect(-p.s/2,-p.s*.3*sq,p.s,p.s*.6*sq);
  else if(p.k===1){ctx.beginPath();ctx.arc(0,0,p.s*.35,0,6.283);ctx.fill()}
  else star(p.s*.55,sq);ctx.restore()}
 ctx.globalAlpha=1;
 if(alive&&now<endAt)raf=requestAnimationFrame(frame);else teardown()}
function star(r,sq){ctx.beginPath();for(var i=0;i<10;i++){var a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q*(.5+.5*sq))}ctx.closePath();ctx.fill()}
var badge=null,badgeT=0;
function still(label){if(!document.body)return;if(!badge){badge=document.createElement("div");badge.setAttribute("role","status");
 badge.style.cssText="position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9500;pointer-events:none;padding:10px 18px;border-radius:999px;font:700 18px Calibri,Arial,sans-serif;background:#c8a951;color:#0b1f3a;box-shadow:0 4px 18px rgba(0,0,0,.25)";
 document.body.appendChild(badge)}
 badge.textContent="★ "+(label||"Nice work")+" ★";badge.style.display="block";clearTimeout(badgeT);badgeT=setTimeout(function(){badge.style.display="none"},1800)}
function burst(o){o=o||{};if(!document.body)return;
 if(reduce){still(o.label);return}
 var n={small:36,big:80,huge:140}[o.size]||80;if(innerWidth<600)n=Math.round(n*.65);
 setup();var cs=colors(),x0=(o.x==null?.5:o.x)*W,y0=(o.y==null?.35:o.y)*H,huge=o.size==="huge";
 for(var i=0;i<n;i++){var a=-Math.PI/2+(Math.random()-.5)*(huge?2.6:2),sp=(huge?700:520)*(.45+Math.random()*.7);
  var from=huge&&i%2?(i%4===1?0:W):x0;
  parts.push({x:from,y:huge?H*.85:y0,vx:Math.cos(a)*sp+(huge&&i%2?(from===0?260:-260):0),vy:Math.sin(a)*sp,r:Math.random()*6.28,vr:(Math.random()-.5)*14,
   s:7+Math.random()*7,c:cs[i%cs.length],k:i%7===0?2:(i%3===0?1:0),flip:4+Math.random()*8,t:0,life:1.1+Math.random()*.6})}
 if(parts.length>260)parts=parts.slice(-260);
 endAt=performance.now()+2200;if(!raf){last=0;raf=requestAnimationFrame(frame)}}
addEventListener("resize",size);
window.__mbConfetti={burst:burst};
})();
