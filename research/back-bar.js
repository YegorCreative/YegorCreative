/* Research page chrome.
   Inside the Research Hub (iframe): marks <html class="yc-framed"> and adds nothing else.
   Opened on its own: adds the YegorCreative top bar (brand, back link, Start a Project)
   and the site's contact footer, copied live from index.html so it always matches. */
(function(){
  var me=document.currentScript;
  var framed=false;
  try{ framed=window.self!==window.top; }catch(e){ framed=true; }
  var root;
  try{ root=new URL('../',(me&&me.src)||location.href).href; }catch(e){ root='../'; }
  var HUB=(me&&me.getAttribute('data-back'))||'../photographic-research.html';
  var LBL=(me&&me.getAttribute('data-label'))||'Photographic Research';

  if(framed){ document.documentElement.classList.add('yc-framed'); return; }
  document.documentElement.classList.add('yc-standalone');
  if(document.getElementById('ycback')) return;

  function el(tag,attrs,html){var n=document.createElement(tag);for(var k in attrs){n.setAttribute(k,attrs[k]);}if(html!=null)n.innerHTML=html;return n;}

  function addBar(){
    var bar=el('nav',{id:'ycback','class':'ycr-bar','aria-label':'Site'});
    var left=el('div',{'class':'ycr-left'});
    var brand=el('a',{'class':'ycr-brand',href:root+'index.html','aria-label':'YegorCreative home'},
      '<span class="ycr-mark"><img src="'+root+'Assets/lionhead.png" alt="" width="28" height="28"></span><span class="ycr-name">YegorCreative</span>');
    var back=el('a',{'class':'ycr-back',href:HUB},
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg><span></span>');
    var sp=back.querySelector('span');sp.textContent=LBL;if(LBL==='Photographic Research'){sp.className='ycr-long';var sh=document.createElement('span');sh.className='ycr-short';sh.textContent='Research';back.appendChild(sh);}
    back.addEventListener('click',function(e){
      try{ if(document.referrer&&document.referrer.indexOf(HUB.split('/').pop())>-1&&history.length>1){ e.preventDefault(); history.back(); } }catch(err){}
    });
    left.appendChild(brand);left.appendChild(el('span',{'class':'ycr-sep','aria-hidden':'true'}));left.appendChild(back);
    var cta=el('a',{'class':'ycr-cta',href:root+'index.html#contact-form'},'Start a Project');
    bar.appendChild(left);bar.appendChild(cta);
    document.documentElement.insertBefore(bar,document.body);
  }

  function addFooter(){
    if(!window.fetch||!window.DOMParser||location.protocol==='file:') return;
    fetch(root+'index.html',{credentials:'same-origin'}).then(function(r){return r.ok?r.text():'';}).then(function(html){
      if(!html) return;
      var doc=new DOMParser().parseFromString(html,'text/html');
      var src=doc.querySelector('footer.yc-cf');
      if(!src||document.querySelector('footer.yc-cf')) return;
      var foot=document.importNode(src,true);
      foot.classList.add('ycr-foot');
      foot.removeAttribute('id');
      foot.querySelectorAll('[src],[href]').forEach(function(n){
        ['src','href'].forEach(function(a){
          var v=n.getAttribute(a); if(v==null) return;
          if(/^(https?:|mailto:|tel:|data:|\/\/)/i.test(v)) return;
          n.setAttribute(a,v.charAt(0)==='#'?root+'index.html'+v:root+v);
        });
      });
      var cs=getComputedStyle(document.body);
      var pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0,pb=parseFloat(cs.paddingBottom)||0;
      foot.style.margin='56px '+(-pr)+'px '+(-pb)+'px '+(-pl)+'px';
      var link=el('link',{rel:'stylesheet',href:root+'CSS/contact-footer.css'});
      link.addEventListener('load',function(){
        document.body.appendChild(foot);
        var s=document.createElement('script');s.src=root+'contact-footer.js';document.body.appendChild(s);
      });
      document.head.appendChild(link);
    }).catch(function(){});
  }

  function go(){ if(!document.body) return; addBar(); addFooter(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
