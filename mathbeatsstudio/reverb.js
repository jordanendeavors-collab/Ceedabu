/* Math Beats Studio: reverb engine (added Dec 22, 2026)
   Every room here is worked out on this device from math: a few early bounces, then thousands of tiny random
   echoes that die away, with the high notes dying first the way they do in a real room. No recordings, no
   outside files, nothing sent anywhere. The same numbers are used live and when saving, so a saved song
   has the room you heard.
   Bass guard: each room lets almost nothing below about 250 Hz through, so kick and bass stay tight and the
   room can't pile up into a low hum.
   One room is shared by the whole song (each track sends its own amount into it), which keeps phones happy.
   Used by studio.html and kids.html. */
(function(root){
"use strict";
/* s: seconds until the sound has died away. pre: ms before the room answers. hi: how bright it starts (Hz).
   lo: how dark it ends (Hz). grow: ms for the echoes to thicken. early: how strong the first bounces are. */
var ROOMS={
 small:{n:"Small room",s:.45,pre:4,hi:7500,lo:3000,grow:4,early:.9,d:"A bedroom or a booth. Close and quick, good for fast beats."},
 live:{n:"Live room",s:.95,pre:10,hi:8500,lo:2600,grow:10,early:.8,d:"A band room with wood walls. Natural on drums, guitars and horns."},
 plate:{n:"Plate",s:1.5,pre:8,hi:11000,lo:4200,grow:1,early:0,d:"The bright studio sound from old records. Smooth on piano, vocals and leads."},
 hall:{n:"Big hall",s:2.4,pre:24,hi:7000,lo:1900,grow:35,early:.5,d:"A concert hall. Wide and warm for strings, choir and slow songs."},
 church:{n:"Church",s:3.8,pre:32,hi:5600,lo:1500,grow:60,early:.35,d:"Stone and high ceilings. The longest tail, best with few notes."}};
var ORDER=["small","live","plate","hall","church"];
function rng(s){return function(){s=(s+0x6D2B79F5)|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* second-order high-pass, run over the array in place */
function hp(x,sr,f,q){var w=2*Math.PI*f/sr,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al,b0=(1+c)/2/a0,b1=-(1+c)/a0,b2=b0,a1=-2*c/a0,a2=(1-al)/a0,x1=0,x2=0,y1=0,y2=0;
 for(var i=0;i<x.length;i++){var v=x[i],y=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=y;x[i]=y}}
var cache={},keys=[];
function shape(sr,k){
 var id=k+"|"+sr;if(cache[id])return cache[id];
 var R=ROOMS[k]||ROOMS.live,pre=Math.round(R.pre*sr/1000),n=Math.ceil(R.s*sr)+pre,ch=[],c,i;
 for(c=0;c<2;c++){
  var r=rng(7919*(ORDER.indexOf(k)+1)+c*104729),x=new Float32Array(n),lp=0,lp2=0,grow=Math.max(1,R.grow*sr/1000),L=n-pre,out=Math.floor(L*.9);
  for(i=0;i<L;i++){
   var t=i/L,fc=R.lo+(R.hi-R.lo)*Math.exp(-4*t),a=1-Math.exp(-2*Math.PI*fc/sr);
   lp+=a*(r()*2-1-lp);lp2+=a*(lp-lp2);
   var e=Math.exp(-6.91*t)*(1-Math.exp(-i/grow));if(i>out)e*=(L-i)/(L-out);
   x[pre+i]=lp2*e}
  if(R.early){var pk=0;for(i=0;i<n;i++)if(Math.abs(x[i])>pk)pk=Math.abs(x[i]);
   for(var q=0;q<9;q++){var at=Math.round(pre*.4+(.004+.05*Math.pow((q+r()*.8)/9,1.3))*sr*(R.s<.6?.5:1)),g=pk*R.early*1.6*Math.pow(.82,q)*(r()<.5?-1:1);
    if(at+4<n){x[at]+=g*.3;x[at+1]+=g*.6;x[at+2]+=g*.6;x[at+3]+=g*.3}}}
  hp(x,sr,250,.54);hp(x,sr,250,1.31);
  ch.push(x)}
 /* every room gets the same total energy, so changing rooms changes the space and not the loudness */
 var E=0;for(c=0;c<2;c++)for(i=0;i<n;i++)E+=ch[c][i]*ch[c][i];
 var gn=1/Math.sqrt(E/2);for(c=0;c<2;c++)for(i=0;i<n;i++)ch[c][i]*=gn;
 cache[id]=ch;keys.push(id);if(keys.length>4)delete cache[keys.shift()];return ch}
function ir(ctx,k){var ch=shape(ctx.sampleRate,k),b=ctx.createBuffer(2,ch[0].length,ctx.sampleRate);
 for(var c=0;c<2;c++){if(b.copyToChannel)b.copyToChannel(ch[c],c);else b.getChannelData(c).set(ch[c])}return b}
/* one shared room: everything connected to .input comes back out of dest with the room around it */
function make(ctx,dest,room,level){
 var o={ctx:ctx,room:ROOMS[room]?room:"live",input:ctx.createGain(),level:ctx.createGain()},cur=null;
 o.input.channelCount=1;o.input.channelCountMode="explicit";o.input.channelInterpretation="speakers";
 o.level.gain.value=level;o.level.connect(dest);
 function room1(k){var c=ctx.createConvolver(),g=ctx.createGain();c.normalize=false;c.buffer=ir(ctx,k);o.input.connect(c);c.connect(g);g.connect(o.level);return{c:c,g:g}}
 cur=room1(o.room);
 /* swap rooms with a short cross-fade, so there is no click while it plays */
 o.setRoom=function(k){if(!ROOMS[k]||k===o.room)return;var t=ctx.currentTime,old=cur;o.room=k;cur=room1(k);cur.g.gain.setValueAtTime(0,t);cur.g.gain.linearRampToValueAtTime(1,t+.12);
  old.g.gain.setValueAtTime(1,t);old.g.gain.linearRampToValueAtTime(0,t+.25);try{o.input.disconnect(old.c)}catch(e){}
  setTimeout(function(){try{old.c.disconnect();old.g.disconnect()}catch(e){}},600)};
 o.setLevel=function(v){o.level.gain.setTargetAtTime(v,ctx.currentTime,.03)};
 return o}
root.MBReverb={rooms:ROOMS,order:ORDER,make:make,shape:shape,seconds:function(k){return(ROOMS[k]||ROOMS.live).s}};
})(typeof window!=="undefined"?window:globalThis);
