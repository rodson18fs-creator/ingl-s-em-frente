/* Inglês em Frente: carregador de aulas incrementais.
   Carregado depois de curriculum.js e antes de engine.js.
   Futuras aulas podem ser listadas aqui, sem editar index.html. */
(function () {
  'use strict';
  const lessons = ['a11-04.js', 'a11-05.js'];
  if (document.readyState !== 'loading') {
    console.error('[IEF] modules.js precisa carregar durante o parse do HTML, antes de engine.js.');
    return;
  }
  lessons.forEach(function (file) {
    if (!/^[a-zA-Z0-9_-]+\.js$/.test(file)) throw new Error('Nome de aula inválido');
    document.write('<script src="' + file + '"><\/script>');
  });
})();
