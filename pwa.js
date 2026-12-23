/* Inglês em Frente • Interface de atualização PWA 0.5.2 */
(() => {
  'use strict';
  if (!document.getElementById('ief-update-test-indicator')) {
    const tag = document.createElement('span');
    tag.id = 'ief-update-test-indicator';
    tag.textContent = 'PWA 0.5.2';
    tag.title = 'Versão do aplicativo instalado';
    tag.style.cssText = 'display:inline-block;margin:8px 0;padding:4px 9px;border-radius:20px;background:#e4f5ed;color:#0c8069;border:1px solid #a9dacc;font:700 11px/1.5 system-ui,sans-serif';
    const put = () => { const footer=document.querySelector('footer'); if (footer) footer.appendChild(tag); };
    if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',put,{once:true}); else put();
  }
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  let waitingRegistration=null, updateOffered=false, reloading=false, deferredInstall=null;
  const box=document.createElement('section');
  box.setAttribute('role','status');
  box.id='ief-pwa-banner';
  box.style.cssText='position:fixed;z-index:9999;bottom:18px;left:18px;right:18px;max-width:520px;margin:auto;border:1px solid #a9dacc;border-radius:16px;background:#142d43;color:white;box-shadow:0 15px 40px #001f3555;padding:16px;display:none;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;font:14px/1.55 system-ui,sans-serif';
  const label=document.createElement('span');
  const action=document.createElement('button'); action.type='button';
  action.style.cssText='border:0;border-radius:10px;background:#ffdc76;color:#14243a;padding:10px 14px;font-weight:800;cursor:pointer';
  box.append(label,action); document.body.appendChild(box);
  function offer(text,caption,callback){label.textContent=text;action.textContent=caption;action.onclick=callback;box.style.display='flex';}
  function offerUpdate(){
    if (updateOffered || !navigator.serviceWorker.controller || !waitingRegistration?.waiting) return;
    updateOffered=true;
    offer('Nova versão pronta. Termine sua atividade e salve o progresso antes de atualizar.','Atualizar',()=>{
      box.style.display='none';
      waitingRegistration?.waiting?.postMessage({type:'SKIP_WAITING'});
    });
  }
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if (!reloading){reloading=true;location.reload();}
  });
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
    waitingRegistration=reg;
    if(reg.waiting)offerUpdate();
    reg.addEventListener('updatefound',()=>{
      const worker=reg.installing;
      if(worker)worker.addEventListener('statechange',()=>{
        if(worker.state==='installed')offerUpdate();
      });
    });
    reg.update().catch(()=>{});
  }).catch(()=>{});
  window.addEventListener('beforeinstallprompt', ev=>{
    ev.preventDefault();deferredInstall=ev;
    if(updateOffered)return;
    offer('Instale o Inglês em Frente no computador.','Instalar',async()=>{
      box.style.display='none';
      if(deferredInstall){await deferredInstall.prompt();deferredInstall=null;}
    });
  });
  window.addEventListener('appinstalled',()=>{deferredInstall=null;box.style.display='none';});
})();
