/* Inglês em Frente 0.5.5: apoio pedagógico não invasivo.
   Executar após modules.js e antes de engine.js. */
(function(){
'use strict';
const lessons=window.IEF_CURRICULUM;
if(!Array.isArray(lessons))return;
const patterns=[
 {re:/what is your name|my name/i,explain:'Para perguntar o nome, use What is your name? Para responder, use My name is ... .',try:'Faça uma pergunta sobre nome e responda com um nome fictício.'},
 {re:/where are you from|i.m from|i am from/i,explain:'Where are you from? pergunta origem. I am from ... responde de onde alguém é.',try:'Imagine um colega de outro país e troque pergunta e resposta.'},
 {re:/how are you|i.m fine|i am fine/i,explain:'How are you? pergunta como a pessoa está. Responda e, se fizer sentido, devolva com And you?',try:'Crie duas respostas diferentes para How are you?'},
 {re:/excuse me|please|thank you|sorry/i,explain:'Excuse me chama a atenção ou pede passagem; please suaviza pedidos; thank you agradece; sorry pede desculpas.',try:'Imagine uma situação em que você precisa pedir ajuda educadamente.'},
 {re:/hello|goodbye|hi\b/i,explain:'Hi é mais informal; hello é uma saudação geral; goodbye encerra a conversa.',try:'Escolha uma saudação e uma despedida adequadas a uma situação.'}
];
let changed=0;
for(const lesson of lessons){
 if(!Array.isArray(lesson.stages))continue;
 for(const stage of lesson.stages){
  if(!stage||!stage.task||!Array.isArray(stage.tips))continue;
  const corpus=[stage.context,stage.task.question,stage.task.target,stage.title].filter(Boolean).join(' ');
  const found=patterns.find(p=>p.re.test(corpus));
  if(!found)continue;
  const addition='PARE E PENSE: '+found.explain;
  const practice='PRATIQUE DE OUTRO JEITO: '+found.try;
  if(!stage.tips.includes(addition)){stage.tips.push(addition);changed++;}
  if(!stage.tips.includes(practice)){stage.tips.push(practice);changed++;}
 }
}
window.IEF_PEDAGOGY={version:'0.5.5',addedHints:changed,mode:'contextual-guidance'};
})();
