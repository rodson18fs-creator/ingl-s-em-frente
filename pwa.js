/* Ingles em Frente - controle de instalacao e atualizacao, teste 0.5.1 */
(() => {
  'use strict';
  // Sinal visual pequeno e reversivel, sem alterar aulas ou dados.
  function showVersion() {
    if (document.getElementById('ief-update-test-indicator')) return;
    const tag = document.createElement('span');
    tag.id = 'ief-update-test-indicator';
    tag.textContent = 'PWA 0.5.1';
    tag.title = 'Teste de atualizacao do aplicativo instalado';
    tag.style.cssText = 'display:inline-block;margin:8px 0;padding:4px 9px;border-radius:20px;background:#e4f5ed;color:#0c8069;border:1px solid #a9dacc;font:700 11px/1.5 system-ui,sans-serif';
    const foot = document.querySelector('footer');
    if (foot) foot.appendChild(tag);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showVersion, {once: true});
  else showVersion();
  // Instalacao e updates so funcionam em origem segura (HTTPS ou localhost).
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  let pendingInstall = null;
  let refreshing = false;
  let updateShown = false;
  let reg = null;
  const banner = document.createElement('section');
  banner.id = 'ief-pwa-banner';
  banner.style.cssText = 'position:fixed;z-index:9999;bottom:18px;left:18px;right:18px;max-width:520px;margin:auto;border:1px solid #a9dacc;border-radius:16px;background:#142d43;color:white;box-shadow:0 15px 40px #001f3555;padding:16px;display:none;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;font:14px/1.55 system-ui,sans-serif';
  banner.setAttribute('role', 'status');
  const msg = document.createElement('span');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.style.cssText = 'border:0;border-radius:10px;background:#ffdc76;color:#14243a;padding:10px 14px;font-weight:800;cursor:pointer';
  banner.append(msg, btn);
  document.body.appendChild(banner);
  function show(text, caption, action) {
    msg.textContent = text; btn.textContent = caption; btn.onclick = action;
    banner.style.display = 'flex';
  }
  function waiting() { return reg && reg.waiting; }
  function offerUpdate() {
    if (updateShown || !navigator.serviceWorker.controller || !waiting()) return;
    updateShown = true;
    show('Nova versao do Ingles em Frente disponivel. Termine e salve suas respostas antes de atualizar.', 'Atualizar', () => {
      banner.style.display = 'none';
      const worker = waiting();
      if (worker) worker.postMessage({type:'SKIP_WAITING'});
    });
  }
  function monitor(registration) {
    reg = registration;
    if (registration.waiting) offerUpdate();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed') offerUpdate();
      });
    });
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) { refreshing = true; location.reload(); }
  });
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(r => {
    monitor(r);
    r.update().catch(() => {});
  }).catch(() => {});
  window.addEventListener('beforeinstallprompt', ev => {
    ev.preventDefault(); pendingInstall = ev;
    if (updateShown) return;
    show('Instale o Ingles em Frente para abrir como aplicativo independente.', 'Instalar', async () => {
      banner.style.display = 'none';
      if (pendingInstall) { await pendingInstall.prompt(); pendingInstall = null; }
    });
  });
  window.addEventListener('appinstalled', () => { pendingInstall = null; banner.style.display = 'none'; });
})();
