/* Inglês em Frente • Conteúdo incremental 0.5.2
 * Unidade A1.1: Pedir, agradecer e reparar pequenos mal-entendidos.
 * Arquivo carregado APÓS curriculum.js e ANTES de engine.js.
 * Acrescenta uma aula, não altera as anteriores.
 */
(function () {
  'use strict';
  const curriculum = window.IEF_CURRICULUM;
  if (!Array.isArray(curriculum)) {
    console.error('[Inglês em Frente] Currículo não encontrado. Verifique a ordem dos scripts.');
    return;
  }
  const lessonId = 'a11-politeness';
  if (curriculum.some(lesson => lesson.id === lessonId)) return;

  const choice = (question, options, correct, feedback) =>
    ({kind:'choice',question,options,correct,feedback});
  const order = (question,tokens,correct,hint) =>
    ({kind:'order',question,tokens,correct,feedback:hint});
  const write = (question,criteria,example) =>
    ({kind:'write',question,criteria,example});
  const speech = (question,target) =>
    ({kind:'speech',question,target});
  const stage = (id,title,category,context,tips,task,extra={}) =>
    ({id,title,category,context,tips,task,...extra});

  curriculum.push({
    id:lessonId,
    unit:'A1.1',
    title:'Por favor, obrigado e com licença',
    objective:'Fazer pedidos simples, agradecer, pedir licença e reparar pequenos problemas de comunicação.',
    stages:[
      stage('scene','Uma conversa educada','OBSERVE O CONTEXTO',
        'Você entra numa biblioteca para estudar. Precisa de uma cadeira e quer pedir ajuda sem parecer brusco. Observe o tom da conversa e por que cada expressão aparece.',
        ['Excuse me serve para chamar a atenção de uma pessoa de maneira educada.','Please torna um pedido mais cortês.','Thank you reconhece a ajuda recebida.','De nada pode ser respondido com “You’re welcome”.'],
        choice('Por que Ana diz “Excuse me” no começo?',[ 'Para se despedir.','Para chamar a atenção com educação.','Para contar de onde é.' ],1,
          'Ela usa “Excuse me” para iniciar o contato educadamente.'),
        {dialogue:[
          ['Ana','Excuse me. Is this chair free?','Com licença. Esta cadeira está livre?'],
          ['Ben','Yes, it is.','Sim, está.'],
          ['Ana','Thank you!','Obrigado(a)!'],
          ['Ben','You’re welcome!','De nada!']
        ]}
      ),
      stage('meaning','Quatro expressões, quatro intenções','SIGNIFICADO E USO',
        'Please, thank you, excuse me e sorry são muito frequentes, mas não fazem o mesmo trabalho. O importante é saber qual intenção queremos comunicar.',
        ['Please acompanha uma solicitação.','Thank you expressa gratidão.','Excuse me pode atrair a atenção ou pedir passagem.','Sorry reconhece uma falha ou inconveniente.'],
        choice('Uma pessoa ajudou você a encontrar sua sala. Qual resposta combina com a situação?',
          ['Thank you!','Excuse me!','Good night!'],0,
          '“Thank you!” reconhece uma ajuda. “Excuse me” costuma iniciar contato ou pedir licença.'),
        {vocab:[
          ['Please','Por favor','Pedido gentil'],
          ['Thank you','Obrigado(a)','Gratidão'],
          ['Thanks','Valeu / obrigado(a)','Gratidão informal'],
          ['You’re welcome','De nada','Resposta ao agradecimento'],
          ['Excuse me','Com licença','Iniciar contato / passar'],
          ['Sorry','Desculpa','Reconhecer um inconveniente']
        ]}
      ),
      stage('recognition','Pequenas diferenças que importam','ESCOLHA EM CONTEXTO',
        'Imagine que você está atravessando um lugar ocupado e precisa que alguém deixe espaço para passar. Você não precisa fazer uma longa explicação.',
        ['Excuse me é adequado ao pedir passagem.','Sorry também pode aparecer após um esbarrão ou um inconveniente.','Uma mesma expressão precisa ser interpretada no contexto.'],
        choice('Qual fala é mais adequada para pedir passagem?',
          ['Excuse me.','You’re welcome.','Nice to meet you.'],0,
          '“Excuse me” pode funcionar como um pedido educado de passagem.')
      ),
      stage('listening','O que aconteceu?','COMPREENSÃO AUDITIVA',
        'Um estudante precisa interromper outra pessoa para pedir informação. Escute o áudio e identifique o propósito do pedido.',
        ['A expressão inicial chama a atenção.','O pedido pode vir em forma de pergunta.','Concentre-se primeiro no objetivo geral da fala.'],
        choice('O falante está principalmente ...',
          ['Agradecendo por um presente.','Pedindo ajuda educadamente.','Despedindo-se de alguém.'],1,
          'Ele pede ajuda: “Could you help me, please?”'),
        {audio:'Excuse me. Could you help me, please?'}
      ),
      stage('structure','Organize um pedido gentil','CONSTRUÇÃO DE FRASES',
        'Um pedido simples pode ser feito de várias maneiras. Nesta etapa, organizamos uma frase curta que inclui “please”. Mais adiante veremos muitos outros modos de pedir.',
        ['Can I...? é uma forma frequente de fazer pedidos simples.','Please pode aparecer no fim da frase.','A ordem ajuda a construir uma pergunta reconhecível.'],
        order('Monte: “Posso sentar aqui, por favor?”',
          ['please?','sit here,','Can I'],['Can I','sit here,','please?'],
          'A sequência é “Can I sit here, please?”')
      ),
      stage('repair','Quando você não compreende','REPARAR A COMUNICAÇÃO',
        'Nem sempre entendemos tudo de primeira, especialmente em uma língua nova. Pedir que alguém repita é parte normal da comunicação.',
        ['“Sorry?” com entonação de pergunta pode indicar que você não entendeu.','“Could you repeat that, please?” pede repetição de maneira mais explícita.','Pedir esclarecimento é uma estratégia de comunicação, não um fracasso.'],
        choice('Você não entendeu uma instrução. Qual é a melhor resposta?',
          ['Could you repeat that, please?','You’re welcome!','See you later!'],0,
          '“Could you repeat that, please?” pede esclarecimento de forma educada.'),
        {dialogue:[
          ['Nina','The class starts at nine.','A aula começa às nove.'],
          ['Leo','Sorry? Could you repeat that, please?','Desculpa? Você pode repetir, por favor?'],
          ['Nina','At nine.','Às nove.']
        ]}
      ),
      stage('oral','Fale de forma educada','PRODUÇÃO ORAL',
        'Ouça o pedido e tente repeti-lo com uma pausa natural após “Excuse me”. Você pode praticar com o microfone, quando disponível, ou escrever a transcrição.',
        ['O objetivo é transmitir o pedido com clareza.','Não tente imitar exatamente um sotaque.','O resultado aqui verifica somente a transcrição, não atribui nota de fluência ou precisão.'],
        speech('Diga ou transcreva a frase que ouviu.','Excuse me. Could you help me, please?'),
        {audio:'Excuse me. Could you help me, please?'}
      ),
      stage('reply','Uma resposta simpática','CONTINUAR A INTERAÇÃO',
        'Depois de receber ajuda, a conversa pode terminar em poucas palavras. Observe como Ben responde à gratidão.',
        ['“You’re welcome” é uma resposta comum a “Thank you”.','“No problem” também pode ser usado, de maneira informal, em muitos contextos.'],
        choice('Ana diz “Thank you!”. Qual resposta é adequada?',
          ['You’re welcome!','Where are you from?','Good morning?'],0,
          '“You’re welcome!” responde ao agradecimento.'),
        {dialogue:[
          ['Ana','Thanks for your help!','Obrigado(a) pela ajuda!'],
          ['Ben','You’re welcome!','De nada!']
        ]}
      ),
      stage('transfer','Um pedido em lugar novo','TRANSFERÊNCIA PARA OUTRO CONTEXTO',
        'Agora você está numa cafeteria e precisa pedir um copo de água. Não é a biblioteca do primeiro diálogo, mas a intenção comunicativa é parecida.',
        ['Identifique a necessidade antes de escolher as palavras.','Um pedido deve deixar claro o que você quer e demonstrar cortesia.'],
        choice('Qual fala serve para pedir um copo de água?',
          ['Can I have some water, please?','Thank you for the water yesterday!','Excuse me, goodbye!'],0,
          '“Can I have some water, please?” comunica um pedido direto e educado.')
      ),
      stage('mission','Missão: um encontro gentil','MISSÃO INTEGRADA',
        'Em uma atividade internacional, você chega perto de um colega, quer se apresentar e demonstrar educação. Escreva uma fala curta cumprimentando, dizendo seu nome e expressando prazer pelo encontro.',
        ['Uma produção personalizada vale mais que repetir palavras soltas.','Você pode usar “Hi” ou “Hello”.','Esta versão confere alguns elementos; não é uma avaliação completa de escrita.'],
        write('Escreva uma saudação, diga seu nome e use “Nice to meet you”.',
          ['greet','name','meet'],
          'Hello! I’m Ana. Nice to meet you!')
      )
    ]
  });
})();
