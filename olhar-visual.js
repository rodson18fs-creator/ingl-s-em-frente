/* Inglês em Frente 0.5.6: acabamento visual do Olhar Pedagógico.
   Não modifica notas, respostas ou armazenamento. */
(function(){
'use strict';
const style=document.createElement('style');
style.textContent=`
.ief-olhar-refinado{background:#fffaf0!important;border:1px solid #e8d9aa!important;border-radius:24px!important;color:#23374c!important;box-shadow:0 8px 28px rgba(19,40,64,.07)!important;}
.ief-olhar-refinado h1,.ief-olhar-refinado h2,.ief-olhar-refinado h3,.ief-olhar-refinado h4,.ief-olhar-refinado strong{color:#17324a!important;opacity:1!important;}
.ief-olhar-refinado p,.ief-olhar-refinado li,.ief-olhar-refinado small{color:#385269!important;opacity:1!important;line-height:1.7!important;}
.ief-olhar-refinado li{padding:8px 10px!important;margin:6px 0!important;border-radius:10px!important;background:rgba(255,255,255,.76)!important;overflow-wrap:anywhere!important;}
.ief-olhar-refinado li::marker{color:#078b7a!important;}
.ief-olhar-refinado *{text-shadow:none!important;}
@media(max-width:640px){.ief-olhar-refinado{border-radius:18px!important}.ief-olhar-refinado li{padding:8px!important}}
`;
document.head.appendChild(style);
function enhance(){
 const headings=document.querySelectorAll('h1,h2,h3,h4,h5,h6,small,strong,span,div,p');
 for(const el of headings){
  if(el.children.length>2)continue;
  const text=(el.textContent||'').trim().replace(/\s+/g,' ').toUpperCase();
  if(text!=='OLHAR PEDAGÓGICO' && text!=='💡 OLHAR PEDAGÓGICO')continue;
  let node=el.parentElement, panel=null;
  for(let i=0;i<5&&node;i++,node=node.parentElement){
    if(node.querySelectorAll('li').length>=2 && (node.textContent||'').length<4000){panel=node;break;}
  }
  if(panel)panel.classList.add('ief-olhar-refinado');
 }
}
let scheduled=false;
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;enhance();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance,{once:true});else enhance();
new MutationObserver(schedule).observe(document.body||document.documentElement,{childList:true,subtree:true});
})();
