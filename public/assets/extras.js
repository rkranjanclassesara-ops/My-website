/* ===== HOME EXTRAS: Daily Question and Topper of the Month ===== */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dayNo(){var d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);}

/* ---- Daily question ---- */
function daily(){
  var box=$('#dq');if(!box||!window.RK_DAILY)return;
  var cls=ls('rk_dq_cls')||'10';if(!RK_DAILY[cls])cls='10';
  function paint(){
    var pool=RK_DAILY[cls],q=pool[dayNo()%pool.length],key='rk_dq_'+dayKey()+'_'+cls,done=ls(key);
    var h='<div class="dq-top"><div class="dq-cls">'+Object.keys(RK_DAILY).map(function(c){return '<button type="button" data-c="'+c+'" class="'+(c===cls?'on':'')+'">Class '+c+'</button>';}).join('')+'</div><span class="dq-date">'+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})+'</span></div>';
    h+='<div class="dq-q"><small>'+esc(q.s)+' &middot; '+esc(q.ch)+'</small><h3>'+esc(q.q)+'</h3></div><div class="dq-o">';
    q.o.forEach(function(o,i){
      var cl='';if(done!==null){if(i===q.a)cl=' ok';else if(String(i)===done)cl=' bad';}
      h+='<button type="button" data-i="'+i+'" class="'+cl+'"'+(done!==null?' disabled':'')+'><u>'+'ABCD'[i]+'</u><span>'+esc(o)+'</span></button>';
    });
    h+='</div>';
    if(done!==null){h+='<div class="dq-e"><b>'+(String(q.a)===done?'Correct! Well done.':'Not this time.')+'</b> '+esc(q.e)+'<div class="dq-n">Come back tomorrow for a new question. <a href="practice.html?c='+cls+'">Practice Class '+cls+' now</a></div></div>';}
    else h+='<p class="dq-h">Tap an answer. A new question comes every day.</p>';
    box.innerHTML=h;
  }
  box.addEventListener('click',function(e){
    var c=e.target.closest('[data-c]');if(c){cls=c.dataset.c;ls('rk_dq_cls',cls);paint();return;}
    var o=e.target.closest('[data-i]');if(o&&!o.disabled){ls('rk_dq_'+dayKey()+'_'+cls,o.dataset.i);paint();}
  });
  paint();
}

/* ---- Topper of the month ---- */
function topper(){
  var box=$('#tom');if(!box)return;
  var d=window.RK_TOM||{items:[]},it=(d.items||[]).slice(0,3);
  if(!it.length){
    box.innerHTML='<div class="tom-empty"><div class="tom-ic">&#127942;</div><div><h3>This month\'s topper spot is waiting for you</h3><p>Take the Weekly Test, top the class leaderboard and see your name here.</p></div><div class="btnrow"><a class="btn btn-g btn-sm" href="practice.html">Take a test</a><a class="btn btn-o btn-sm" href="leaderboard.html">See leaderboard</a></div></div>';
    return;
  }
  box.innerHTML='<div class="tom-g">'+it.map(function(t,i){return '<div class="gc tom-c" data-tilt><span class="tom-r">'+(i===0?'&#127941; Topper':'&#11088; Star')+'</span>'+(t.photo?'<img src="'+esc(t.photo)+'" alt="'+esc(t.name)+'" loading="lazy"/>':'')+'<h3>'+esc(t.name)+'</h3><p>'+(t.cls?'Class '+esc(t.cls)+' &middot; ':'')+esc(t.line||'')+'</p></div>';}).join('')+'</div>';
}
function go(){daily();topper();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
