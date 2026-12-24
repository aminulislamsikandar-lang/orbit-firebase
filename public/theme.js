// Green rotating stars (faster while scrolling) and a top-bar dropdown for the landing page.
(function(){
  var box=document.createElement('div');box.id='jt-stars';box.setAttribute('aria-hidden','true');
  var blades='';for(var i=0;i<9;i++)blades+='<rect x="8" y="-7.5" width="'+(i%3?84:92)+'" height="15" transform="rotate('+i*40+')"/>';
  var S=[['-90px','80px',null,null,300,4],['auto','110px','-50px',null,130,-7],['-60px',null,null,'30px',210,-5],['auto',null,'-150px','-120px',440,3]];
  var stars=S.map(function(s){
    box.insertAdjacentHTML('beforeend','<svg viewBox="-100 -100 200 200" width="'+s[4]+'" height="'+s[4]+'">'+blades+'</svg>');
    var el=box.lastChild;el.style.left=s[0];if(s[1])el.style.top=s[1];if(s[2])el.style.right=s[2];if(s[3])el.style.bottom=s[3];
    return {el:el,v:s[5],a:0};
  });
  document.body.appendChild(box);
  var boost=0,prev=null;
  addEventListener('scroll',function(){boost=Math.min(25,boost+2)},{passive:true,capture:true});
  function menu(){
    var bar=document.querySelector('.lpv header.lp-bar'),dock=document.querySelector('.lpv .lp-dock');
    if(!bar||!dock||bar.querySelector('.jt-menu')||!dock.children.length)return;
    var d=document.createElement('details');d.className='jt-menu';
    d.innerHTML='<summary class="lp-b">Menu ▾</summary><div></div>';
    while(dock.firstChild)d.lastChild.appendChild(dock.firstChild);
    d.lastChild.addEventListener('click',function(){d.open=false});
    bar.appendChild(d);
  }
  var LINES=['● Welcome to Jonaki AI','$ jonaki open class-10','✓ Notes, PYQs, ready answers','✓ AI doubts in Assamese & English','✓ ADRE · SSC · exam updates'];
  function hero(){
    var sec=document.querySelector('.lpv .lp-scene[data-v="hero"]');
    if(!sec||sec.querySelector('.jt-hero'))return;
    var h=document.createElement('div');h.className='jt-hero';
    h.innerHTML='<div class="jt-term"><div class="jt-th">jonaki: study</div><pre></pre></div><div class="jt-title">Jonaki AI</div><div class="jt-as" lang="as">জোনাকী</div><p>A little light for every exam.</p>';
    sec.appendChild(h);
    var pre=h.querySelector('pre'),all=LINES.join('\n'),n=matchMedia('(prefers-reduced-motion: reduce)').matches?all.length:0;
    (function type(){pre.textContent=all.slice(0,n);if(n++<all.length&&h.isConnected)setTimeout(type,35)})();
  }
  function build(){menu();hero()}
  build();
  new MutationObserver(build).observe(document.documentElement,{childList:true,subtree:true});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  requestAnimationFrame(function loop(t){
    var dt=prev===null?0:Math.min(.1,(t-prev)/1000);prev=t;boost*=Math.exp(-dt*2.5);
    if(document.querySelector('.lpv'))stars.forEach(function(s){s.a+=s.v*dt*(1+boost);s.el.style.transform='rotate('+s.a+'deg)'});
    requestAnimationFrame(loop);
  });
})();
