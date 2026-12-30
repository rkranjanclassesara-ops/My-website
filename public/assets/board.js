/* ===== LEADERBOARD PAGE: weekly test toppers and all time XP, class wise ===== */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function isoWeek(d){d=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));var day=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-day);var y=d.getUTCFullYear(),w=Math.ceil(((d-new Date(Date.UTC(y,0,1)))/86400000+1)/7);return y+'-W'+(w<10?'0':'')+w;}
var WK=isoWeek(new Date()),mode='week',cls=null,meId=null;
$('#lb-wk').textContent=WK;
$('#lb-classes').innerHTML=['6','7','8','9','10','11','12'].map(function(c){return '<button type="button" class="rkp-cls" data-c="'+c+'"><small>Class</small><b>'+c+'</b></button>';}).join('');
function gate(){
  $('#lb-body').innerHTML='<div class="lb-gate"><h3>Login to see the leaderboard</h3><p>Create a free account in one minute, take the Weekly Test and find your rank in your class.</p><div class="btnrow"><button type="button" class="btn btn-g" id="lb-in">Student Login</button><button type="button" class="btn btn-o" id="lb-up">Sign up free</button></div></div>';
  $('#lb-in').onclick=function(){RKAccount.openLogin();};$('#lb-up').onclick=function(){RKAccount.openSignup();};
}
function paint(rows){
  var list;
  if(mode==='week'){list=rows.filter(function(r){return r.wk===WK&&r.wpct!=null;}).sort(function(a,b){return b.wpct-a.wpct;});}
  else list=rows.slice().sort(function(a,b){return (b.xp||0)-(a.xp||0);});
  if(!list.length){$('#lb-body').innerHTML='<p class="lb-emp">'+(mode==='week'?'No one has taken this week\'s test in Class '+cls+' yet. Be the first!':'No one has practised in Class '+cls+' yet. Be the first!')+'</p><div class="btnrow" style="justify-content:center"><a class="btn btn-g" href="practice.html?c='+cls+'">Take the test</a></div>';return;}
  var h='<div class="lb-l">'+list.slice(0,20).map(function(r,i){var me=r.id===meId;return '<div class="lb-r'+(me?' me':'')+(i<3?' top':'')+'"><span class="n">'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</span><b>'+esc(r.name)+(me?' (You)':'')+'</b><em>'+(mode==='week'?r.wpct+'%':(r.xp||0)+' XP')+'</em></div>';}).join('')+'</div>';
  var idx=list.findIndex(function(r){return r.id===meId;});
  if(idx>=20)h+='<div class="lb-l"><div class="lb-r me"><span class="n">'+(idx+1)+'</span><b>You</b><em>'+(mode==='week'?list[idx].wpct+'%':(list[idx].xp||0)+' XP')+'</em></div></div>';
  $('#lb-body').innerHTML=h;
}
function show(){
  if(!cls)return;
  $$('#lb-classes .rkp-cls').forEach(function(b){b.classList.toggle('on',b.dataset.c===cls);});
  $('#lb-body').innerHTML='<p class="lb-emp">Loading...</p>';
  RKAccount.getBoard(cls).then(paint,function(){$('#lb-body').innerHTML='<p class="lb-emp">Could not load. Please check your internet and try again.</p>';});
}
$('#lb-classes').addEventListener('click',function(e){var b=e.target.closest('.rkp-cls');if(b){cls=b.dataset.c;show();}});
$('#lb-mode').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.m;$$('#lb-mode button').forEach(function(x){x.classList.toggle('on',x===b);});show();});
function start(){
  if(!window.RKAccount||!RKAccount.ready){$('#lb-body').innerHTML='<p class="lb-emp">Leaderboard will start very soon.</p>';return;}
  RKAccount.ready_().then(function(){var m=RKAccount.me();if(!m){gate();return;}meId=m.id;cls=m.cls;show();});
}
window.addEventListener('load',function(){setTimeout(start,700);});
window.addEventListener('rka-auth',start);
})();
