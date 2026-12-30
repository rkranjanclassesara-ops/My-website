/* ===== FREE NOTES PAGE: class > subject > chapter ===== */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var DATA={},LOADED={};
window.RKN_ADD=function(c,s,arr){c=String(c);DATA[c]=DATA[c]||{};DATA[c][s]=(DATA[c][s]||[]).concat(arr);};
var BASIC=['Maths','Science','English','Hindi','SST'];
var SUBS={'6':BASIC,'7':BASIC,'8':BASIC,'9':BASIC,'10':BASIC,'11':['Maths','English','History','Geography','Political Science','Economics'],'12':['Maths','English','History','Geography','Political Science','Economics','Psychology','Sociology','Home Science']};
var ICON={Maths:'📐',Science:'🔬',English:'✍️',Hindi:'📖',SST:'🌍',History:'🏛️',Geography:'🗺️','Political Science':'⚖️',Economics:'💹',Psychology:'🧠',Sociology:'👥','Home Science':'🏠'};
var sel={c:null,s:null,ch:null};
function load(c){return new Promise(function(res){if(LOADED[c])return res();var sc=document.createElement('script');sc.src='assets/n/c'+c+'.js?v=1';sc.onload=sc.onerror=function(){LOADED[c]=1;res();};document.head.appendChild(sc);});}
function wa(msg){return 'https://wa.me/919693966317?text='+encodeURIComponent(msg);}
function crumbs(){
  var h='<button type="button" data-k="c">Class '+(sel.c||'')+'</button>';
  if(sel.s)h+=' <span>/</span> <button type="button" data-k="s">'+esc(sel.s)+'</button>';
  if(sel.ch)h+=' <span>/</span> <b>'+esc(sel.ch)+'</b>';
  return sel.c?'<div class="rkn-bc">'+h+'</div>':'';
}
function setUrl(){try{var u='notes.html'+(sel.c?'?c='+encodeURIComponent(sel.c)+(sel.s?'&s='+encodeURIComponent(sel.s)+(sel.ch?'&ch='+encodeURIComponent(sel.ch):''):''):'');history.replaceState(null,'',u);}catch(e){}}
function pickClass(c){
  sel.c=c;sel.s=null;sel.ch=null;setUrl();
  $$('#rkn-classes .rkp-cls').forEach(function(b){b.classList.toggle('on',b.dataset.c===c);});
  $('#rkn-subs').innerHTML='<p class="rkn-load">Loading...</p>';$('#rkn-s2').hidden=false;$('#rkn-s3').hidden=true;$('#rkn-view').hidden=true;
  return load(c).then(function(){
    $('#rkn-subs').innerHTML=SUBS[c].concat(Object.keys(DATA[c]||{}).filter(function(x){return SUBS[c].indexOf(x)<0;})).map(function(s,i){
      var n=(DATA[c]&&DATA[c][s])?DATA[c][s].length:0;
      return '<button type="button" class="rkp-sub" style="--d:'+i+'" data-s="'+esc(s)+'"><span class="i">'+(ICON[s]||'📝')+'</span><strong>'+esc(s)+'</strong><small>'+(n?n+' chapter notes':'Coming soon')+'</small></button>';
    }).join('');
  });
}
function pickSub(s){
  sel.s=s;sel.ch=null;setUrl();
  $$('#rkn-subs .rkp-sub').forEach(function(b){b.classList.toggle('on',b.dataset.s===s);});
  var list=(DATA[sel.c]&&DATA[sel.c][s])||[];
  var h='<div class="rkn-chs">';
  if(list.length)h+=list.map(function(x,i){return '<button type="button" class="rkn-ch" style="--d:'+i+'" data-i="'+i+'"><b>'+(i+1)+'</b><span>'+esc(x.ch)+(x.chh?'<small>'+esc(x.chh)+'</small>':'')+'</span><i>&rsaquo;</i></button>';}).join('');
  else h+='<div class="rkn-soon"><b>Notes for this subject are being added.</b><p>We add new chapters every week. Meanwhile you can practise questions for this subject.</p><a class="btn btn-g btn-sm" href="practice.html?c='+encodeURIComponent(sel.c)+'&s='+encodeURIComponent(s)+'">Practice '+esc(s)+'</a></div>';
  h+='</div>';
  $('#rkn-chl').innerHTML=h;$('#rkn-s3').hidden=false;$('#rkn-view').hidden=true;
  setTimeout(function(){$('#rkn-s3').scrollIntoView({behavior:'smooth',block:'nearest'});},60);
}
function openNote(i){
  var n=DATA[sel.c][sel.s][i];sel.ch=n.ch;setUrl();
  var h='<div class="rkn-card"><div class="rkn-bcw">'+crumbs()+'</div><h2>'+esc(n.ch)+'</h2>'+(n.chh?'<p class="rkn-hi">'+esc(n.chh)+'</p>':'')+'<h4>Remember these</h4><ol class="rkn-pts">'+n.pts.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ol>';
  if(n.fm&&n.fm.length)h+='<h4>Formulas and key facts</h4><div class="rkn-fm">'+n.fm.map(function(f){return '<code>'+esc(f)+'</code>';}).join('')+'</div>';
  if(n.tip)h+='<div class="rkn-tip"><b>Exam tip</b> '+esc(n.tip)+'</div>';
  h+='<div class="rkn-act"><a class="btn btn-g" href="practice.html?c='+encodeURIComponent(sel.c)+'&s='+encodeURIComponent(sel.s)+'&ch='+encodeURIComponent(n.ch)+'">Practice this chapter</a><button type="button" class="btn btn-o" id="rkn-pr">Print</button></div>';
  h+='<div class="rkn-prem"><div><b>Want full handwritten notes?</b><span>Complete chapter wise handwritten PDF notes by our teachers are part of the Premium pack.</span></div><a class="btn btn-w" target="_blank" rel="noopener" href="'+wa('Hello RK Ranjan Classes, I want Premium handwritten notes for Class '+sel.c+' '+sel.s+' ('+n.ch+'). Please share details.')+'">Contact office on WhatsApp</a></div>';
  h+='<p class="rkn-fine">These are short revision notes written for quick recall. For full explanation, follow your NCERT or school textbook and class notes.</p></div>';
  var v=$('#rkn-view');v.innerHTML=h;v.hidden=false;
  $('#rkn-pr').onclick=function(){window.print();};
  $$('[data-k]',v).forEach(function(b){b.onclick=function(){if(b.dataset.k==='c')pickClass(sel.c);else{pickSub(sel.s);}};});
  setTimeout(function(){v.scrollIntoView({behavior:'smooth',block:'start'});},60);
}
$('#rkn-classes').innerHTML=Object.keys(SUBS).map(function(c){return '<button type="button" class="rkp-cls" data-c="'+c+'" aria-label="Class '+c+'"><small>Class</small><b>'+c+'</b></button>';}).join('');
$('#rkn-classes').addEventListener('click',function(e){var b=e.target.closest('.rkp-cls');if(b)pickClass(b.dataset.c);});
$('#rkn-subs').addEventListener('click',function(e){var b=e.target.closest('.rkp-sub');if(b)pickSub(b.dataset.s);});
$('#rkn-chl').addEventListener('click',function(e){var b=e.target.closest('.rkn-ch');if(b)openNote(+b.dataset.i);});
var p=new URLSearchParams(location.search),c0=p.get('c');
if(c0&&SUBS[c0]){pickClass(c0).then(function(){var s=p.get('s');if(s&&SUBS[c0].concat(Object.keys(DATA[c0]||{})).indexOf(s)>=0){pickSub(s);var ch=p.get('ch');if(ch){var l=(DATA[c0]&&DATA[c0][s])||[];for(var i=0;i<l.length;i++)if(l[i].ch===ch){openNote(i);break;}}}});}
})();
