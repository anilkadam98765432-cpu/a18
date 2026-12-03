(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var FR=[["lemon", "Lemon", "#F6D743", 1.5, 3], ["lime", "Lime", "#6BBF59", 1, 2], ["orange", "Orange", "#F39A2B", 3, 5], ["grapefruit", "Grapefruit", "#F07B62", 4, 10], ["mandarin", "Mandarin", "#F4A340", 1.2, 2.5]],FK='lemon',MD='have';function fr(k){return FR.filter(function(f){return f[0]===k;})[0];}
function r(v){return Math.round(v*2)/2;}function sp(v,u){v=r(v);return (v%1?(Math.floor(v)?Math.floor(v)+'½':'½'):v)+' '+u;}
function yd(){var f=fr(FK),n=+$('yd-n').value,z,j,h,x;$('yd-nv').textContent=n;
 if(MD==='have'){z=f[3]*n;j=f[4]*n;h=n+' '+f[1].toLowerCase()+(n>1?'s':'')+' give you';x='Zest first, then roll the fruit firmly on the counter before juicing for the most juice.';}
 else{var zn=+$('yd-z').value,jn=+$('yd-j').value;$('yd-zv').textContent=zn;$('yd-jv').textContent=jn;n=Math.max(1,Math.ceil(Math.max(zn/f[3],jn/f[4])));z=f[3]*n;j=f[4]*n;h='You need '+n+' '+f[1].toLowerCase()+(n>1?'s':'');x='That allows a little extra, since fruit varies in size. Freeze any spare zest for later.';}
 $('yd-h').textContent=h;$('yd-z2').textContent=sp(z,'tsp');$('yd-j2').textContent=sp(j,'tbsp')+' ('+Math.round(j*15)+' ml)';$('yd-x').textContent=x;
 var b='';for(var i=0;i<Math.min(n,12);i++)b+='<i style="background:'+f[2]+';animation-delay:'+(i*.05)+'s"></i>';$('yd-bowl').innerHTML=b;$('yd-jl').style.height=Math.min(100,j*4)+'%';}
if($('yd-n')){all('#yd-f button').forEach(function(b){b.addEventListener('click',function(){FK=b.dataset.f;all('#yd-f button').forEach(function(x){x.classList.toggle('on',x===b);});yd();});});
 all('#yd-m button').forEach(function(b){b.addEventListener('click',function(){MD=b.dataset.m;all('#yd-m button').forEach(function(x){x.classList.toggle('on',x===b);});$('yd-needw').hidden=MD!=='need';$('yd-n').parentNode;$('yd-nl').style.display=$('yd-n').style.display=MD==='need'?'none':'';yd();});});
 ['yd-n','yd-z','yd-j'].forEach(function(i){$(i).addEventListener('input',yd);});yd();}
var SW={lemon:[['Lime',1,'Sharper and more floral; ideal in savoury dishes.','#6BBF59'],['Cider vinegar',.5,'For juice only, in dressings and sauces.','#E9E3C8'],['Orange plus a little vinegar',1,'Sweeter; add a splash of vinegar for sharpness.','#F39A2B']],
lime:[['Lemon',1,'Less floral but works almost everywhere.','#F6D743'],['Mandarin plus lemon',1,'Half and half gives a softer, rounder sharpness.','#F4A340'],['Rice vinegar',.5,'For juice only, in Asian-style dressings.','#E9E3C8']],
orange:[['Mandarin or clementine',1,'Almost identical, just a little sweeter.','#F4A340'],['Blood orange',1,'Deeper, berry-like flavour and a red colour.','#C7362B'],['Lemon plus honey',.5,'Half the juice, sweetened with a little honey.','#F6D743']],
yuzu:[['Lemon plus lime',1,'Half and half, with a pinch of grated mandarin zest.','#F6D743'],['Grapefruit plus lemon',1,'Equal parts mimic yuzu’s floral bitterness.','#F07B62'],['Mandarin',1,'Softer, but brings a similar perfume.','#F4A340']],
grapefruit:[['Orange plus lemon',1,'Two parts orange to one part lemon.','#F39A2B'],['Blood orange',1,'Sweeter, so add a squeeze of lemon.','#C7362B'],['Pomelo',1,'Milder cousin with a similar texture.','#E8E07A']],
blood:[['Orange plus a little pomegranate',1,'Mimics the berry notes and colour.','#F39A2B'],['Mandarin',1,'Sweet and fragrant, without the red colour.','#F4A340'],['Grapefruit',.75,'Use a little less; it is more bitter.','#F07B62']]},SF='lemon',SU='juice';
function sw(){var a=+$('sw-a').value;$('sw-av').textContent=a;$('sw-o').innerHTML=SW[SF].filter(function(s){return !(SU!=='juice'&&/vinegar|honey|pomegranate/i.test(s[0]));}).map(function(s){var amt=Math.round(a*s[1]*2)/2;return '<li><i style="background:'+s[3]+'"></i><div><b>'+s[0]+'</b><small>'+s[2]+'</small></div><span class="am">'+amt+' tbsp</span></li>';}).join('');
 $('sw-x').textContent=SU==='zest'?'For zest, swap teaspoon for teaspoon with any citrus; the flavour changes, the amount does not.':SU==='both'?'Use the same fruit for zest and juice where you can, so the flavours match.':'Taste as you go: citrus varies in sharpness from fruit to fruit.';}
if($('sw-a')){$('sw-a').addEventListener('input',sw);all('#sw-f button').forEach(function(b){b.addEventListener('click',function(){SF=b.dataset.f;all('#sw-f button').forEach(function(x){x.classList.toggle('on',x===b);});sw();});});all('#sw-u button').forEach(function(b){b.addEventListener('click',function(){SU=b.dataset.u;all('#sw-u button').forEach(function(x){x.classList.toggle('on',x===b);});sw();});});sw();}
})();
