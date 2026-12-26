AULAS[5] = {
  resumo: 'Hoje você aprende a perguntar de tudo e, principalmente, o que dizer quando não entende ou quando falta a palavra. Com isso, a conversa não morre.',
  objetivos: ['Usar what, where, who, when, why e how', 'Perguntar com Do you…? e responder curto', 'Dizer que não entendeu e pedir para repetir', 'Continuar falando quando falta a palavra'],
  blocos: [
    { t: 'As seis palavras de pergunta', p: 'Elas vêm sempre **no começo**. Preste atenção em {who}: o W é mudo e soa “rú”.',
      ex: [['What’s this?', 'O que é isto?', 'uáts dis'], ['Where is the bank?', 'Onde fica o banco?', 'uér iz dâ bénk'], ['Who is she?', 'Quem é ela?', 'rú iz chi'], ['When is the party?', 'Quando é a festa?', 'uén iz dâ párti'], ['Why are you here?', 'Por que você está aqui?', 'uái ar iú ríer'], ['How are you?', 'Como vai você?', 'ráu ar iú']] },
    { t: 'O ajudante DO', p: 'Com {to be}, basta inverter. Com os **outros verbos**, entra um ajudante sem tradução: {do}. Ele só avisa que vem uma pergunta.', cmp: [['Você mora aqui.', 'You live here.'], ['Você mora aqui?', 'Do you live here?']],
      ex: [['Do you live here?', 'Você mora aqui?', 'du iú lív ríer'], ['Do you speak Portuguese?', 'Você fala português?', 'du iú spík pórtchuguiz'], ['Do you like coffee?', 'Você gosta de café?', 'du iú láik cófi']] },
    { t: 'Respostas curtas', p: 'Em português repetimos o verbo: “gosto”. Em inglês, responde-se com o **ajudante**: {Yes, I do}. Nunca “Yes, I like”.', cmp: [['Você gosta de café? Gosto.', 'Yes, I do.'], ['Você mora aqui? Não.', 'No, I don’t.']],
      ex: [['Yes, I do.', 'Sim. (gosto, moro, falo…)', 'iés, ái dú'], ['No, I don’t.', 'Não. (não gosto, não moro…)', 'nôu, ái dôunt']] },
    { t: 'Pergunta completa', p: 'A ordem é sempre a mesma: **palavra de pergunta + do + you + verbo**.', cmp: [['Onde você mora?', 'Where do you live?'], ['O que você quer?', 'What do you want?']],
      ex: [['Where do you live?', 'Onde você mora?', 'uér du iú lív'], ['What do you do?', 'O que você faz? (profissão)', 'uát du iú dú'], ['When do you travel?', 'Quando você viaja?', 'uén du iú trével']] },
    { t: 'Quando você não entende', p: 'Todo mundo passa por isso, até quem fala bem. Diga uma destas frases **sem pedir mil desculpas**.', cmp: [['Como? (não ouvi)', 'Sorry?'], ['O que quer dizer “check”?', 'What does “check” mean?']],
      ex: [['Sorry, I don’t understand.', 'Desculpe, não entendi.', 'sóri, ái dôunt anderstênd'], ['Can you say that again?', 'Pode dizer de novo?', 'kén iú sêi dét aguén'], ['Can you speak slowly, please?', 'Pode falar devagar, por favor?', 'kén iú spík slôuli, plíz'], ['What does that mean?', 'O que isso quer dizer?', 'uát dâz dét mín']] },
    { t: 'Quando falta a palavra', p: 'Não pare. Ganhe tempo, descreva ou aponte. {It’s a thing for…} resolve quase tudo.',
      ex: [['Let me think.', 'Deixa eu pensar.', 'lét mi thínk'], ['How do you say this in English?', 'Como se diz isto em inglês?', 'ráu du iú sêi dis in ínglich'], ['It’s a thing for the rain.', 'É uma coisa para a chuva.', 'its a thíng for dâ rêin'], ['It’s like a hat.', 'É como um chapéu.', 'its láik a hét']] },
    { t: 'Devolva a pergunta', p: 'A conversa anda quando você **responde e devolve**. Duas palavrinhas bastam: {And you?}',
      ex: [['I’m from Brazil. And you?', 'Sou do Brasil. E você?', 'áim from brazíl. énd iú'], ['Yes, I do. Do you?', 'Gosto, sim. E você?', 'iés, ái dú. du iú'], ['Really? Tell me more!', 'É mesmo? Conte mais!', 'ríli? tél mi mór']] }
  ],
  pegadinhas: [
    ['actually', 'Não é atualmente, é **na verdade**. Atualmente é {currently} ou {now}.'],
    ['library', 'Não é livraria, é **biblioteca**. Livraria é {bookstore}.'],
    ['How?', 'Para o nosso “Como?” de quem não ouviu, não use {How?}. Diga {Sorry?}'],
    ['Where you live?', 'Falta o ajudante. A forma natural é {Where do you live?}']
  ],
  dialogos: [
    { t: 'Conversa no banco da praça', falas: [['Tom', 'Hi! Do you live here?', 'Oi! Você mora aqui?'], ['Paulo', 'No, I don’t. I’m from Brazil. And you?', 'Não. Sou do Brasil. E você?'], ['Tom', 'Yes, I do. What do you do?', 'Moro, sim. O que você faz?'], ['Paulo', 'Sorry, can you say that again?', 'Desculpe, pode dizer de novo?'], ['Tom', 'Sure! What’s your job?', 'Claro! Qual é a sua profissão?'], ['Paulo', 'Ah, I’m retired!', 'Ah, sou aposentado!']] },
    { t: 'Faltou a palavra na loja', falas: [['Clerk', 'Hello! What do you need?', 'Olá! Do que você precisa?'], ['Paulo', 'I need… let me think. It’s a thing for the rain.', 'Preciso… deixa eu pensar. É uma coisa para a chuva.'], ['Clerk', 'An umbrella?', 'Um guarda-chuva?'], ['Paulo', 'Yes! How do you say that again?', 'Isso! Como se diz mesmo?'], ['Clerk', 'Umbrella.', 'Guarda-chuva.'], ['Paulo', 'Umbrella. Thank you!', 'Guarda-chuva. Obrigado!']] },
    { t: 'Convite por mensagem (para um dia de treino)', falas: [['Ana', 'Hi, Paulo! Do you like music?', 'Oi, Paulo! Você gosta de música?'], ['Paulo', 'Yes, I do! Why?', 'Gosto, sim! Por quê?'], ['Ana', 'There’s a party on Saturday!', 'Tem uma festa no sábado!'], ['Paulo', 'Great! Where is it?', 'Que bom! Onde é?'], ['Ana', 'At my house. See you there!', 'Na minha casa. Até lá!']] }
  ],
  ex: [
    L([['What', 'O que'], ['Where', 'Onde'], ['Who', 'Quem'], ['When', 'Quando'], ['Why', 'Por que']]),
    G('___ you live here?', 'Você mora aqui?', ['do'], 'Com outros verbos, a pergunta começa com {do}.'),
    M('“Do you like coffee?” Você gosta. O que responde?', 'Yes, I do.', ['Yes, I like.', 'Yes, I am.'], 'A resposta curta usa o ajudante {do}.', 'Do you like coffee?'),
    O('Where do you live', 'Onde você mora?', 'Palavra de pergunta + {do} + {you} + verbo.'),
    M('Você não ouviu o que a pessoa disse. O que diz?', 'Sorry?', ['How?', 'What do you do?'], '{How?} não serve para o nosso “Como?”.'),
    G('Can you ___ that again?', 'Pode dizer de novo?', ['say', 'repeat'], '{Say that again} é dizer de novo.'),
    D('I don’t understand', 'Não entendi'),
    M('O que a pessoa quer saber?', 'A sua profissão', ['Como você está', 'O que você quer'], '{What do you do?} pergunta o que você faz na vida.', 'What do you do?'),
    M('Faltou a palavra “guarda-chuva”. O que ajuda mais?', 'It’s a thing for the rain.', ['Good night!', 'Yes, I do.'], 'Descrever mantém a conversa viva.'),
    O('How do you say this in English', 'Como se diz isto em inglês?', 'Aprenda a pergunta como um bloco.'),
    G('What does that ___?', 'O que isso quer dizer?', ['mean'], '{Mean} é querer dizer, significar.'),
    M('Qual está correta?', 'Where do you live?', ['Where you live?', 'Where live you?'], 'Sem o {do}, a pergunta fica incompleta.'),
    D('Can you speak slowly, please', 'Pode falar devagar, por favor?', ['Can you speak slowly']),
    M('“Actually, I’m from Bahia.” O que quer dizer “actually”?', 'Na verdade', ['Atualmente', 'Antigamente'], 'Atualmente é {currently}.', 'Actually, I’m from Bahia.'),
    G('No, I ___.', 'Não, não gosto. (Do you like tea?)', ['don’t', 'do not'], '{No, I don’t} serve para qualquer verbo.'),
    M('“The library is closed.” O que está fechado?', 'A biblioteca', ['A livraria', 'O laboratório'], 'Livraria é {bookstore}.', 'The library is closed.'),
    O('When is the party', 'Quando é a festa?', 'Com {to be}, basta inverter: não precisa de {do}.'),
    D('Let me think', 'Deixa eu pensar'),
    G('I’m from Brazil. ___ you?', 'Sou do Brasil. E você?', ['and', 'what about', 'how about'], '{And you?} devolve a pergunta.')
  ],
  conversa: { cena: 'A Maria está sentada ao seu lado num banco da praça e puxa conversa. Responda, devolva as perguntas e, se não entender, peça para repetir.', papel: 'You are a friendly stranger sitting next to the student on a park bench. Ask simple questions with do you…?, where, what and when. Once in the chat, use one slightly harder word on purpose, so he can ask you to repeat or explain it. Praise him when he asks. Encourage him to ask you questions back.', sug: ['Sorry, can you say that again?', 'Yes, I do. And you?', 'Where do you live?', 'Let me think.'] },
  final: ['Com {to be}, inverta: {Where is it?} Com os outros verbos, use {do}: {Where do you live?}', 'Resposta curta: {Yes, I do} ou {No, I don’t}.', 'Não entendeu? {Sorry, can you say that again?}', 'Faltou a palavra? {It’s a thing for…}'],
  tarefa: ['Escreva no caderno 5 perguntas que você faria a alguém numa viagem.', 'Escolha 3 objetos da casa e descreva em inglês sem dizer o nome: {It’s a thing for…}', 'Repita em voz alta 5 vezes, até sair sem pensar: {Sorry, can you say that again?}']
};
