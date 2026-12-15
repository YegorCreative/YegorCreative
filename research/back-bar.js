/* Back bar for tool pages opened on their own (not inside the Research Hub). */
(function(){
  try{ if(window.self!==window.top) return; }catch(e){ return; }
  if(document.getElementById('ycback')) return;
  var me=document.currentScript,HUB=(me&&me.getAttribute('data-back'))||'../photographic-research.html',LBL=(me&&me.getAttribute('data-label'))||'Photographic Research';
  function add(){
    if(!document.body) return;
    var dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches&&(getComputedStyle(document.documentElement).colorScheme||'').indexOf('dark')>-1;
    var bar=document.createElement('nav');bar.id='ycback';bar.setAttribute('aria-label','Back to '+LBL);
    bar.style.cssText='position:sticky;top:0;z-index:60;display:flex;align-items:center;box-sizing:border-box;width:100%;min-height:56px;padding:0 max(20px, env(safe-area-inset-right)) 0 max(20px, env(safe-area-inset-left));margin:0;'+
      'background:'+(dark?'rgba(17,24,39,.92)':'rgba(248,250,252,.9)')+';-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);'+
      'border-bottom:1px solid '+(dark?'rgba(255,255,255,.08)':'rgba(17,24,39,.08)')+';font:500 14px/1 Inter,system-ui,-apple-system,"Segoe UI",sans-serif';
    var a=document.createElement('a');a.href=HUB;a.textContent='← '+LBL;
    a.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:0 2px;color:'+(dark?'#c4b5fd':'#6d28d9')+';letter-spacing:-0.011em;text-decoration:none';
    a.addEventListener('click',function(e){
      try{ if(document.referrer&&document.referrer.indexOf(HUB.split('/').pop())>-1&&history.length>1){ e.preventDefault(); history.back(); } }catch(err){}
    });
    bar.appendChild(a);
    document.documentElement.insertBefore(bar,document.body);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',add); else add();
})();
