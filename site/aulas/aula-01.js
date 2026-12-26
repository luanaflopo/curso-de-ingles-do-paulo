AULAS[1] = {
  resumo: 'Hoje você aprende a cumprimentar, agradecer e se despedir. Também treina os três sons que mais entregam o sotaque brasileiro.',
  objetivos: ['Cumprimentar alguém de manhã, à tarde e à noite', 'Responder quando perguntarem “How are you?”', 'Fazer os sons de TH, H e R', 'Usar please, thank you, sorry e excuse me'],
  blocos: [
    { t: 'Oi e bom dia', p: '{Hello} serve para qualquer situação. {Hi} é o nosso “oi”, mais leve. Os outros mudam com a hora, como em português.',
      ex: [['Hello!', 'Olá!', 'relôu'], ['Hi!', 'Oi!', 'rái'], ['Good morning!', 'Bom dia!', 'gud mórnin'], ['Good afternoon!', 'Boa tarde!', 'gud afternún'], ['Good evening!', 'Boa noite! (ao chegar)', 'gud ívnin']] },
    { t: 'Duas “boas noites”', p: 'Em português, “boa noite” serve para chegar e para ir embora. Em inglês, são duas expressões.', cmp: [['Boa noite! (chegando)', 'Good evening!'], ['Boa noite! (indo embora ou dormir)', 'Good night!']],
      ex: [['Good night!', 'Boa noite! (despedida)', 'gud náit'], ['Bye!', 'Tchau!', 'bái'], ['See you tomorrow!', 'Até amanhã!', 'si iú tumórou']] },
    { t: 'Tudo bem?', p: '{How are you?} é o nosso “tudo bem?”. A resposta é curta e educada, e depois você devolve a pergunta com {And you?}', cmp: [['Tudo bem?', 'How are you?'], ['Tudo bem, obrigado. E você?', 'I’m fine, thank you. And you?']],
      ex: [['How are you?', 'Como vai você?', 'ráu ar iú'], ['I’m fine, thank you.', 'Estou bem, obrigado.', 'áim fáin, thénk iú'], ['Nice to meet you!', 'Prazer em conhecer você!', 'náis tu mít iú']] },
    { t: 'As palavras mágicas', p: '{Sorry} é para pedir desculpas. {Excuse me} é o “com licença”: chama alguém ou pede passagem. {Thank you} não muda: homem e mulher dizem igual.',
      ex: [['Please.', 'Por favor.', 'plíz'], ['Thank you.', 'Obrigado. (Mulher diz “obrigada”)', 'thénk iú'], ['You’re welcome.', 'De nada.', 'iór uélcam'], ['Sorry!', 'Desculpe!', 'sóri'], ['Excuse me.', 'Com licença.', 'eksquiúz mi']] },
    { t: 'O som do TH', p: 'Esse som não existe em português. Coloque a **ponta da língua entre os dentes** e sopre. Em {thank you}, só sai ar. Em {this}, a garganta vibra.',
      ex: [['thank', 'agradecer', 'língua entre os dentes, sopro'], ['three', 'três', 'não é “tri”'], ['this', 'este, esta', 'não é “dis”'], ['mother', 'mãe', 'língua entre os dentes, com voz']] },
    { t: 'H se fala, R não arranha', p: 'O H do inglês **tem som**: é um sopro leve, como o nosso R em “rato”. Já o R do inglês é o do interior paulista em “porta”, com a língua enrolada, sem tocar o céu da boca.', cmp: [['R de “rato”', 'hat (chapéu)'], ['R caipira de “porta”', 'rat (rato)']],
      ex: [['hat', 'chapéu', 'rét, com sopro'], ['rat', 'rato', 'língua enrolada'], ['house', 'casa', 'ráus'], ['red', 'vermelho', 'língua enrolada']] },
    { t: 'Sem “i” no final', p: 'Nós costumamos pôr um “i” no fim das palavras: “feicebúqui”. Em inglês, **pare na consoante**. É {good}, não “gúdi”. É {nice}, não “náici”.',
      ex: [['good', 'bom, boa', 'gud (pare no D)'], ['nice', 'legal, agradável', 'náis'], ['big', 'grande', 'big (pare no G)'], ['night', 'noite', 'náit (pare no T)']] }
  ],
  pegadinhas: [
    ['push', 'Parece “puxe”, mas é **empurre**. Nas portas, “puxe” é {pull}.'],
    ['exit', 'Parece “êxito”, mas é **saída**. Está em toda placa de aeroporto. Êxito é {success}.'],
    ['Good night', 'Não use ao chegar no restaurante à noite: soa como “tchau”. Ao chegar, diga {Good evening}.'],
    ['Thank you', 'Não diga “tank iú”: {tank} é tanque. Língua entre os dentes!']
  ],
  dialogos: [
    { t: 'De manhã, na recepção do hotel', falas: [['Clerk', 'Good morning! How are you?', 'Bom dia! Como vai?'], ['Paulo', 'Good morning! I’m fine, thank you. And you?', 'Bom dia! Estou bem, obrigado. E você?'], ['Clerk', 'I’m great, thanks!', 'Estou ótimo, obrigado!'], ['Paulo', 'See you later. Bye!', 'Até mais tarde. Tchau!'], ['Clerk', 'Bye! Have a nice day!', 'Tchau! Tenha um bom dia!']] },
    { t: 'Pedindo passagem no metrô', falas: [['Paulo', 'Excuse me, please.', 'Com licença, por favor.'], ['Man', 'Oh, sorry!', 'Ah, desculpe!'], ['Paulo', 'Thank you.', 'Obrigado.'], ['Man', 'You’re welcome.', 'De nada.']] },
    { t: 'Mensagem no WhatsApp (para um dia de treino)', falas: [['Ana', 'Hi, Paulo! Good morning!', 'Oi, Paulo! Bom dia!'], ['Paulo', 'Good morning, Ana! How are you?', 'Bom dia, Ana! Como vai?'], ['Ana', 'I’m great! Thank you for the video!', 'Estou ótima! Obrigada pelo vídeo!'], ['Paulo', 'You’re welcome! See you tomorrow!', 'De nada! Até amanhã!']] }
  ],
  ex: [
    M('São 9h da manhã. O que você diz?', 'Good morning!', ['Good evening!', 'Good night!'], '{Good morning} vale até o meio-dia.'),
    M('Você chega a um restaurante às 20h. O que você diz?', 'Good evening!', ['Good night!', 'Good afternoon!'], 'Ao chegar à noite, use {Good evening}. {Good night} é despedida.'),
    M('O que você ouviu?', 'hat', ['rat', 'that'], '{hat} começa com um sopro, como o nosso R de “rato”.', 'hat'),
    L([['Please', 'Por favor'], ['Sorry', 'Desculpe'], ['Excuse me', 'Com licença'], ['Thank you', 'Obrigado'], ['You’re welcome', 'De nada']]),
    G('How ___ you?', 'Como vai você?', ['are'], 'A pergunta inteira é {How are you?}'),
    G('I’m fine, ___ you.', 'Estou bem, obrigado.', ['thank'], '{Thank you}, com a língua entre os dentes.'),
    D('Good morning', 'Bom dia'),
    O('Nice to meet you', 'Prazer em conhecer você.', 'É uma expressão pronta, para quem você conhece naquele momento.'),
    M('A porta diz PUSH. O que você faz?', 'Empurro', ['Puxo', 'Espero'], '{Push} é empurrar. Puxar é {pull}.'),
    M('A placa diz EXIT. O que ela indica?', 'A saída', ['O sucesso', 'A entrada'], '{Exit} é saída. Entrada é {entrance}.'),
    M('O que você ouviu?', 'three', ['tree', 'free'], '{three} é três e {tree} é árvore. A diferença está na língua entre os dentes.', 'three'),
    G('Good ___! See you tomorrow.', 'Boa noite! Até amanhã.', ['night'], 'Aqui é despedida, então {Good night}.'),
    D('See you tomorrow', 'Até amanhã'),
    O('I’m fine thank you', 'Estou bem, obrigado.', 'Primeiro a resposta, depois o agradecimento.'),
    M('Você quer passar e há uma pessoa na frente. O que você diz?', 'Excuse me.', ['You’re welcome.', 'Goodbye.'], '{Excuse me} pede passagem ou atenção.'),
    D('How are you', 'Como vai você?'),
    M('Uma amiga escreve no WhatsApp: “Thank you for the video!” O que você responde?', 'You’re welcome!', ['Excuse me!', 'Good night!'], '{You’re welcome} é o “de nada”.'),
    O('Thank you for the video', 'Obrigado pelo vídeo.', '{Thank you for…} serve para agradecer qualquer coisa.')
  ],
  conversa: { cena: 'Você encontra a Maria no café da manhã do hotel. Cumprimente, pergunte como ela está e se despeça.', papel: 'You meet the student at breakfast in a hotel. Practice only greetings: good morning, how are you, nice to meet you, thank you, bye.', sug: ['Good morning!', 'I’m fine, thank you. And you?', 'Nice to meet you!', 'See you tomorrow. Bye!'] },
  final: ['{Good evening} é para chegar. {Good night} é para ir embora.', '{How are you?} pede uma resposta curta: {I’m fine, thank you. And you?}', 'TH é com a língua entre os dentes, H é um sopro e a palavra termina na consoante.', '{Push} é empurrar e {exit} é saída.'],
  tarefa: ['Diga {Good morning} em voz alta ao acordar, até a próxima aula.', 'Na frente do espelho, repita 5 vezes: {thank you}, {three}, {this}. Confira se a língua aparece.', 'Escreva no caderno uma mensagem de WhatsApp em inglês: cumprimente, pergunte como a pessoa está e se despeça.']
};
