/* Math Beats Studio: jump to a spot in the studio's own playback.
   Drag the bar to pick a bar of the song, or skip back/forward 10 seconds.
   Works before Play too: the song then starts at the chosen bar.
   Uses window.__mb from studio.html. Car and lock-screen seek buttons call window.__mbSeek. */
(function(){
"use strict";
var MB=window.__mb;if(!MB||!MB.seekBar)return;
function $(q){return document.querySelector(q)}
function fmt(t){t=Math.max(0,Math.floor(t||0));var s=t%60;return Math.floor(t/60)+":"+(s<10?"0":"")+s}
function total(){try{return MB.S.songOn?MB.songBars():Math.max(1,MB.S.bars|0||8)}catch(e){return 8}}
function curBar(){var n=total();if(MB.playing())return Math.floor((MB.step()||0)/16)%n;return Math.min(n-1,MB.seekFrom?MB.seekFrom():0)}
function secAt(b){try{return MB.barsToSec(b)}catch(e){return 0}}
function barAt(sec){var n=total(),b=0;while(b<n-1&&secAt(b+1)<=sec+.01)b++;return b}
function go(b){var n=total();b=Math.max(0,Math.min(n-1,b|0));MB.seekBar(b,true);paint(b);note(b)}
var noteT=0;function note(b){clearTimeout(noteT);noteT=setTimeout(function(){try{MB.msg(MB.playing()?"Jumped to bar "+(b+1)+".":"Press Play to start at bar "+(b+1)+".")}catch(e){}},250)}
function skip(d){var b=curBar(),t=secAt(b)+d;var nb=barAt(Math.max(0,t));if(nb===b&&d>0)nb=b+1;if(nb===b&&d<0)nb=b-1;go(nb)}

var css=document.createElement("style");
css.textContent=
 '.skStrip{display:flex;align-items:center;gap:6px;margin:-2px 0 8px}'+
 '.skStrip input,.skMini{flex:1;min-width:60px;height:28px;margin:0;accent-color:var(--gold,#9a6b00);cursor:pointer}'+
 '.skStrip button{min-width:48px;min-height:40px;padding:2px 8px;font-size:13px;flex:none}'+
 '.skLbl{font-size:12px;color:var(--mute);flex:none;font-variant-numeric:tabular-nums;min-width:7.5em;text-align:right}'+
 '#smDock .skMini{width:100%;height:22px;margin-top:2px}'+
 'body.sm .skStrip{display:none}';
document.head.appendChild(css);

var strip=document.createElement("div");strip.className="skStrip";strip.setAttribute("role","group");strip.setAttribute("aria-label","Spot in the song");
strip.innerHTML='<button type="button" data-k="-10" aria-label="Back 10 seconds">&#8634; 10</button>'+
 '<input type="range" id="skRange" min="0" max="7" step="1" value="0" aria-label="Bar to play from">'+
 '<button type="button" data-k="10" aria-label="Forward 10 seconds">10 &#8635;</button>'+
 '<span class="skLbl" id="skLbl">Bar 1 of 8</span>';
var prog=$(".prog");if(prog&&prog.parentNode)prog.parentNode.insertBefore(strip,prog.nextSibling);

var drag=false,mini=null;
function wire(r){
 r.addEventListener("input",function(){drag=true;paint(+r.value,true)});
 r.addEventListener("change",function(){drag=false;go(+r.value)});
}
wire($("#skRange"));
strip.addEventListener("click",function(e){var b=e.target.closest("button[data-k]");if(b)skip(+b.getAttribute("data-k"))});

function mountMini(){if(mini)return;var pos=$("#smDock .smPos");if(!pos)return;
 mini=document.createElement("input");mini.type="range";mini.className="skMini";mini.min=0;mini.step=1;mini.value=0;mini.setAttribute("aria-label","Bar to play from");
 pos.appendChild(mini);wire(mini)}

function paint(b,dragging){var n=total();if(b==null)b=curBar();
 var lbl="Bar "+(b+1)+" of "+n+" · "+fmt(secAt(b))+" / "+fmt(secAt(n));
 [$("#skRange"),mini].forEach(function(r){if(!r)return;r.max=n-1;if(!dragging||r!==document.activeElement)r.value=b;r.setAttribute("aria-valuetext","Bar "+(b+1)+" of "+n)});
 var l=$("#skLbl");if(l)l.textContent=lbl}

var last=-2;
function loop(){mountMini();if(!drag){var b=curBar();if(b!==last){last=b;paint(b)}}setTimeout(loop,MB.playing()?250:800)}
loop();

window.__mbSeek={
 go:go,skip:skip,
 toSec:function(s){go(barAt(Math.max(0,s)))},
 where:function(){var n=total();return{bar:curBar(),bars:n,at:secAt(curBar()),dur:secAt(n)}}
};
})();
