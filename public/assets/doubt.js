/* ===== DOUBT BOX: the question goes to the institute WhatsApp. A photo is shared through the phone share sheet. ===== */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s);};
var file=null;
function fill(){
  if(!window.RKAccount||!RKAccount.ready_)return;
  RKAccount.ready_().then(function(){var m=RKAccount.me&&RKAccount.me();if(!m)return;if(!$('#db-n').value)$('#db-n').value=m.name||'';if(!$('#db-c').value)$('#db-c').value=m.cls||'';});
}
window.addEventListener('load',function(){setTimeout(fill,900);});
$('#db-f').addEventListener('change',function(){
  file=this.files&&this.files[0]||null;var pv=$('#db-pv');
  if(file){if(file.size>8*1024*1024){file=null;this.value='';pv.hidden=true;$('#db-e').textContent='Photo is too big. Please choose a photo under 8 MB.';$('#db-e').hidden=false;return;}
    pv.src=URL.createObjectURL(file);pv.hidden=false;$('#db-e').hidden=true;}else pv.hidden=true;
});
$('#db-form').addEventListener('submit',function(e){
  e.preventDefault();
  var n=$('#db-n').value.trim(),c=$('#db-c').value,s=$('#db-s').value,ch=$('#db-ch').value.trim(),q=$('#db-q').value.trim(),er=$('#db-e'),ok=$('#db-ok');
  er.hidden=true;ok.hidden=true;
  if(!n||!c||!s||(!q&&!file)){er.textContent='Please fill name, class, subject and write your doubt (or add a photo).';er.hidden=false;return;}
  var msg='Doubt from RK Ranjan Classes website\nName: '+n+'\nClass: '+c+'\nSubject: '+s+(ch?'\nChapter: '+ch:'')+'\n\nDoubt: '+(q||'(see photo)');
  var done=function(){ok.hidden=false;};
  if(file&&navigator.canShare&&navigator.share){
    try{if(navigator.canShare({files:[file]})){navigator.share({files:[file],text:msg}).then(done,function(){});return;}}catch(x){}
  }
  window.open('https://wa.me/919693966317?text='+encodeURIComponent(msg),'_blank');
  ok.innerHTML=file?'<b>WhatsApp opened with your question.</b> Please attach your photo in that chat and press send.':'<b>WhatsApp opened with your question.</b> Press send and we will reply soon.';ok.hidden=false;
});
})();
