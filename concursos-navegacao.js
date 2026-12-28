/* Inglês em Frente 0.6.4: organização das aulas dentro do módulo 1.
   Não altera dados, notas ou conteúdo pedagógico. */
(()=>{'use strict';const style=document.createElement('style');style.textContent=`.ief-module-open{display:block;width:100%;padding:11px 14px;margin:10px 0;background:#ffda72;color:#142d43;border:0;border-radius:12px;font-weight:800;cursor:pointer;text-align:left}.ief-module-lessons[hidden]{display:none}.ief-module-lessons{margin:12px 0 0;padding:12px;border:1px solid #c9dfd9;border-radius:14px;background:#f5faf8}.ief-module-lessons button{display:block;width:100%;margin:7px 0!important;text-align:left!important}.ief-module-lessons .ief-planned{color:#60798a;padding:8px 5px;font-size:14px;border-bottom:1px solid #e2ece9}.ief-module-open:focus-visible,.ief-module-lessons button:focus-visible{outline:3px solid #098a78}`;document.head.append(style);
const planned=['Artigos, plurais e demonstrativos','Grupos nominais: a ordem das palavras','Presente simples','Preposições mais frequentes','Simulado 1 e revisão'];
function enhance(){const root=document.querySelector('.ief-conc-dialog');if(!root||!root.textContent.includes('Seu percurso'))return;const grid=root.querySelector('.grid');const card=grid?.querySelector('.card');if(!card||card.querySelector('.ief-module-open'))return;
const title=card.querySelector('strong');if(!title||!title.textContent.includes('Módulo 1'))return;
const original=Array.from(card.querySelectorAll('button')).find(b=>b.textContent.includes('Abrir primeira aula'));
const second=root.querySelector('.ief-c2-button'),third=root.querySelector('.ief-c3-button');
const toggle=document.createElement('button');toggle.type='button';toggle.className='ief-module-open';toggle.textContent='📚 Abrir módulo 1 • Ver aulas';toggle.setAttribute('aria-expanded','false');
const list=document.createElement('div');list.className='ief-module-lessons';list.hidden=true;
if(original){original.textContent='01 • Diagnóstico e primeiros passos na leitura';list.append(original)}
if(second){second.textContent='02 • Falsos cognatos essenciais';list.append(second)}
if(third){third.textContent='03 • Pronomes e verbo to be';list.append(third)}
planned.forEach((name,i)=>{const p=document.createElement('div');p.className='ief-planned';p.textContent=String(i+4).padStart(2,'0')+' • '+name+'  |  Em desenvolvimento';list.append(p)});
toggle.addEventListener('click',()=>{list.hidden=!list.hidden;toggle.setAttribute('aria-expanded',String(!list.hidden));toggle.textContent=list.hidden?'📚 Abrir módulo 1 • Ver aulas':'📖 Fechar lista do módulo 1'});
card.append(toggle,list);
}
let scheduled=false;const observer=new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;enhance()})});observer.observe(document.body,{childList:true,subtree:true});enhance();
})();
