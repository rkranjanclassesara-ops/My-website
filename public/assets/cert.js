/* ===== RK RANJAN CLASSES : CERTIFICATE =====
   Template image (image/cert-tpl.webp) + real logo + live text: name, reason, certificate number, date, percent.
   RKCert.download({name,cls,sub,pct,score,n,no}) */
(function(){
'use strict';
var W=1492,H=1054;
var SERIF='"Playfair Display","Cormorant Garamond",Georgia,"Times New Roman",serif';
var NAVY='#0c2a63';
function ls(x,v){try{x.letterSpacing=v;}catch(e){}}
function wrap(x,text,maxW){var w=String(text).split(' '),l='',o=[];w.forEach(function(t){var u=l?l+' '+t:t;if(x.measureText(u).width>maxW&&l){o.push(l);l=t;}else l=u;});if(l)o.push(l);return o;}
function dstr(){var d=new Date(),m=['January','February','March','April','May','June','July','August','September','October','November','December'];return d.getDate()+' '+m[d.getMonth()]+' '+d.getFullYear();}
function draw(o,tpl,logo){
  var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  if(tpl)x.drawImage(tpl,0,0,W,H);else{x.fillStyle='#fff';x.fillRect(0,0,W,H);}
  x.textAlign='center';x.textBaseline='alphabetic';
  var pct=Math.round(o.pct),dist=pct>=90;
  // soft watermark of the real logo
  if(logo){x.save();x.globalAlpha=.07;var ww=560,wh=ww*logo.height/logo.width;x.drawImage(logo,746-ww/2,545-wh/2,ww,wh);x.restore();}
  // highlighted outer border
  var bgd=x.createLinearGradient(0,0,W,H);bgd.addColorStop(0,'#f6dd86');bgd.addColorStop(.35,'#c9a227');bgd.addColorStop(.65,'#f6dd86');bgd.addColorStop(1,'#b8921c');
  x.save();x.shadowColor='rgba(246,221,134,.9)';x.shadowBlur=9;x.strokeStyle=bgd;x.lineWidth=3;x.strokeRect(7,7,W-14,H-14);x.restore();
  x.strokeStyle='rgba(246,221,134,.55)';x.lineWidth=1.2;x.strokeRect(13,13,W-26,H-26);
  // real logo
  var LX=746,LY=82;
  x.save();x.shadowColor='rgba(15,45,107,.3)';x.shadowBlur=14;x.shadowOffsetY=4;x.fillStyle='#fff';x.beginPath();x.arc(LX,LY,77,0,7);x.fill();x.restore();
  var gl=x.createLinearGradient(LX-77,LY-77,LX+77,LY+77);gl.addColorStop(0,'#a9811a');gl.addColorStop(.4,'#f3dc82');gl.addColorStop(.7,'#c9a227');gl.addColorStop(1,'#8f6b10');
  x.strokeStyle=gl;x.lineWidth=5;x.beginPath();x.arc(LX,LY,77,0,7);x.stroke();
  if(logo){var lw=134,lh=lw*logo.height/logo.width;x.drawImage(logo,LX-lw/2,LY-lh/2,lw,lh);}
  // name
  var name=String(o.name||'Student').replace(/\s+/g,' ').trim();
  var fs=112;x.font='italic 700 '+fs+'px '+SERIF;while(x.measureText(name).width>800&&fs>44){fs-=4;x.font='italic 700 '+fs+'px '+SERIF;}
  var g=x.createLinearGradient(0,500,0,590);g.addColorStop(0,'#1b4aa8');g.addColorStop(1,'#0a2360');
  x.save();x.shadowColor='rgba(201,162,39,.55)';x.shadowBlur=0;x.shadowOffsetX=2;x.shadowOffsetY=2;x.fillStyle=g;x.fillText(name,746,568);x.restore();
  // reason
  var what=(dist?'outstanding':'commendable')+' performance in the Class '+o.cls+' '+o.sub+' practice test, scoring '+pct+'%'+(o.score!=null?' ('+o.score+' out of '+o.n+')':'')+' with '+(dist?'excellent understanding and dedication.':'sincere effort and dedication.');
  x.fillStyle=NAVY;x.font='italic 500 31px '+SERIF;
  var lines=wrap(x,'for '+what,1200);if(lines.length>2){x.font='italic 500 27px '+SERIF;lines=wrap(x,'for '+what,1260);}
  lines.slice(0,3).forEach(function(t,i){x.fillText(t,746,654+i*40);});
  // number and date
  x.fillStyle=NAVY;x.font='700 29px '+SERIF;ls(x,'1px');x.fillText(String(o.no||'RKRC-PTC-01'),212,816);
  x.font='700 28px '+SERIF;ls(x,'0px');x.fillText(dstr(),212,911);
  // seal
  var gg=x.createRadialGradient(745,805,5,745,805,70);gg.addColorStop(0,'#0b5a2a');gg.addColorStop(1,'#00391a');
  x.fillStyle=gg;x.beginPath();x.ellipse(745,810,60,40,0,0,7);x.fill();x.fillStyle='#00381a';x.fillRect(683,826,125,20);
  x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=4;x.shadowOffsetY=2;
  x.font='700 54px '+SERIF;x.fillText(pct+'%',745,817);
  x.shadowBlur=0;x.shadowOffsetY=0;x.fillStyle='#f5d36e';x.font='700 16px '+SERIF;ls(x,'0.5px');x.fillText(dist?'DISTINCTION':'MERIT',745,843);ls(x,'0px');
  return c;
}
function show(blob,name){
  var old=document.getElementById('rkc-ov');if(old)old.remove();
  var url=URL.createObjectURL(blob),ov=document.createElement('div');ov.id='rkc-ov';
  ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(3,10,25,.93);overflow:auto;padding:16px;display:flex;flex-direction:column;align-items:center;gap:12px';
  ov.innerHTML='<img alt="Certificate" style="width:100%;max-width:900px;border-radius:10px;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.5)"/><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><a id="rkc-dl" style="background:#f5b942;color:#3a2800;font-weight:800;padding:12px 20px;border-radius:12px;text-decoration:none">Download</a><button id="rkc-sh" type="button" style="background:#1fa65a;color:#fff;font-weight:800;padding:12px 20px;border-radius:12px;border:0;cursor:pointer">Share on WhatsApp</button><button id="rkc-x" type="button" style="background:#fff;color:#111;font-weight:800;padding:12px 20px;border-radius:12px;border:0;cursor:pointer">Close</button></div><p style="color:#cdd7e8;font:13px sans-serif;text-align:center;margin:0">If Download does not start, press and hold the certificate and choose Save image.</p>';
  document.body.appendChild(ov);
  ov.querySelector('img').src=url;
  var a=ov.querySelector('#rkc-dl');a.href=url;a.download=name;
  var f=new File([blob],name,{type:'image/png'}),sh=ov.querySelector('#rkc-sh');
  var can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[f]}));}catch(e){}
  if(!can)sh.style.display='none';
  sh.onclick=function(){navigator.share({files:[f],title:'My certificate from RK Ranjan Classes',text:'I scored well in the RK Ranjan Classes practice test!'}).catch(function(){});};
  ov.querySelector('#rkc-x').onclick=function(){ov.remove();URL.revokeObjectURL(url);};
}
function fonts(){
  if(!document.getElementById('rkc-fonts')){var l=document.createElement('link');l.id='rkc-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500;1,700&display=swap';document.head.appendChild(l);}
  if(!(document.fonts&&document.fonts.load))return Promise.resolve();
  var p=Promise.all([document.fonts.load('italic 700 40px "Playfair Display"'),document.fonts.load('italic 500 30px "Playfair Display"'),document.fonts.load('700 30px "Playfair Display"')]);
  return Promise.race([p,new Promise(function(r){setTimeout(r,3500);})]).catch(function(){});
}
function ld(src){return new Promise(function(r){var i=new Image();i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=src;});}
function download(o){
  Promise.all([fonts(),ld('image/cert-tpl.webp'),ld('image/cert-logo.webp')]).then(function(a){
    var c=draw(o,a[1],a[2]),n='RK-Certificate-'+String(o.no||'')+'-'+String(o.name||'student').replace(/[^A-Za-z0-9]+/g,'-')+'.png';
    c.toBlob(function(b){if(b)show(b,n);},'image/png');
  });
}
window.RKCert={download:download};
})();
