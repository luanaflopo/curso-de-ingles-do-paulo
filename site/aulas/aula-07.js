AULAS[7] = {
  resumo: 'Hoje você passa pelo aeroporto em inglês: entende as placas, responde às perguntas da imigração e aponta as coisas com this, that, these e those.',
  objetivos: ['Responder às perguntas da imigração', 'Usar this, that, these e those', 'Reconhecer o vocabulário do aeroporto', 'Entender placas e avisos'],
  blocos: [
    { t: 'As perguntas de sempre', p: 'O agente quer saber três coisas: **por que** você veio, **quanto tempo** fica e **onde** se hospeda. Responda curto, sem contar a história toda.', cmp: [['Qual é o motivo da viagem?', 'What’s the purpose of your trip?'], ['Quanto tempo vai ficar?', 'How long are you staying?']],
      ex: [['I’m here on vacation.', 'Estou aqui de férias.', 'áim ríer on vêikêixân'], ['I’m staying for ten days.', 'Vou ficar dez dias.', 'áim stêing for tén dêiz'], ['I’m staying at a hotel.', 'Vou ficar num hotel.', 'áim stêing ét a routél']] },
    { t: 'Perto e longe', p: '{This} é este, aqui perto. {That} é aquele, longe. No plural, {these} (estes) e {those} (aqueles). Repare: {this} tem “i” curto e {these} tem “i” longo.', cmp: [['esta mala / estas malas', 'this suitcase → these suitcases'], ['aquela mala / aquelas malas', 'that suitcase → those suitcases']],
      ex: [['This is my passport.', 'Este é o meu passaporte.', 'dis iz mai pésport'], ['Those are my bags.', 'Aquelas são as minhas malas.', 'dôuz ar mai bégz'], ['Is that your suitcase?', 'Aquela é a sua mala?', 'iz dét iór sútkêis']] },
    { t: 'Palavras do aeroporto', p: 'Estas aparecem nas telas e nos avisos. {Boarding pass} é o cartão de embarque e {gate} é o portão.',
      ex: [['boarding pass', 'cartão de embarque', 'bórding pés'], ['Gate B12', 'portão B12', 'guêit bí tuélv'], ['carry-on bag', 'mala de mão', 'kérion bég'], ['window seat', 'assento na janela', 'uíndou sít'], ['aisle seat', 'assento no corredor', 'áil sít (o S é mudo)']] },
    { t: 'Placas', p: '{Arrivals} é chegada e {departures} é partida. Para sair com as malas, siga {Baggage claim} e depois {Customs}.',
      ex: [['Arrivals', 'Chegadas', 'aráivalz'], ['Departures', 'Partidas', 'dipártcherz'], ['Baggage claim', 'Retirada de bagagem', 'béguidj clêim'], ['Customs', 'Alfândega', 'câstâmz'], ['Restrooms', 'Banheiros', 'réstrumz']] },
    { t: 'Avisos no alto-falante', p: 'Não tente entender tudo. Procure três coisas: **o número do voo, a palavra e o portão**.',
      ex: [['Flight 210 is delayed.', 'O voo 210 está atrasado.', 'fláit tú tén iz dilêid'], ['Now boarding at gate twelve.', 'Embarque agora no portão doze.', 'náu bórding ét guêit tuélv'], ['The flight is on time.', 'O voo está no horário.', 'dâ fláit iz on táim']] },
    { t: 'Se você travar', p: 'É normal pedir ajuda na imigração. Diga com calma que fala pouco inglês e peça para repetir.',
      ex: [['I speak a little English.', 'Falo um pouco de inglês.', 'ái spík a lírou ínglich'], ['Can you repeat the question, please?', 'Pode repetir a pergunta, por favor?', 'kén iú ripít dâ kuéstchân, plíz'], ['Is there someone who speaks Portuguese?', 'Tem alguém que fale português?', 'iz dér sâmuân ru spíks pórtchuguiz']] }
  ],
  pegadinhas: [
    ['customs', 'Não são costumes, é a **alfândega**. Costumes são {traditions} ou {habits}.'],
    ['balcony', 'Não é balcão, é **varanda**. O balcão de check-in é {check-in counter}.'],
    ['this ou these?', '{This} é um só e {these} são vários. “Estas malas” é {these bags}, nunca “this bags”.'],
    ['I’m here for tourism', 'Dá para entender, mas o natural é {I’m here on vacation}.']
  ],
  dialogos: [
    { t: 'Na imigração', falas: [['Officer', 'Good morning. Passport, please.', 'Bom dia. Passaporte, por favor.'], ['Paulo', 'Good morning. Here it is.', 'Bom dia. Aqui está.'], ['Officer', 'What’s the purpose of your trip?', 'Qual é o motivo da viagem?'], ['Paulo', 'I’m here on vacation.', 'Estou aqui de férias.'], ['Officer', 'How long are you staying?', 'Quanto tempo vai ficar?'], ['Paulo', 'Ten days. I’m staying at a hotel.', 'Dez dias. Vou ficar num hotel.'], ['Officer', 'Welcome! Enjoy your stay.', 'Bem-vindo! Aproveite a estadia.']] },
    { t: 'No balcão da companhia', falas: [['Agent', 'Are these your bags?', 'Estas são as suas malas?'], ['Paulo', 'This one is my suitcase. That’s my carry-on bag.', 'Esta é a minha mala. Aquela é a mala de mão.'], ['Agent', 'Window or aisle?', 'Janela ou corredor?'], ['Paulo', 'Window, please.', 'Janela, por favor.'], ['Agent', 'Here’s your boarding pass. Gate twelve.', 'Aqui está o cartão de embarque. Portão doze.']] },
    { t: 'Onde está minha mala? (para um dia de treino)', falas: [['Paulo', 'Excuse me, where is baggage claim?', 'Com licença, onde fica a retirada de bagagem?'], ['Woman', 'It’s next to the restrooms.', 'Fica ao lado dos banheiros.'], ['Paulo', 'Thank you. And customs?', 'Obrigado. E a alfândega?'], ['Woman', 'After baggage claim. Follow that sign.', 'Depois da retirada. Siga aquela placa.']] }
  ],
  ex: [
    M('“How long are you staying?” O agente quer saber…', 'quanto tempo você fica', ['onde você vai ficar', 'por que você veio'], '{How long} é quanto tempo.', 'How long are you staying?'),
    M('Qual resposta combina com “What’s the purpose of your trip?”', 'I’m here on vacation.', ['I’m fine, thank you.', 'It’s gate twelve.'], '{Purpose} é o motivo da viagem.'),
    L([['gate', 'portão'], ['boarding pass', 'cartão de embarque'], ['suitcase', 'mala'], ['aisle', 'corredor'], ['delayed', 'atrasado']]),
    G('___ is my passport.', 'Este é o meu passaporte. (na sua mão)', ['this'], 'Um só, perto de você: {this}.'),
    G('___ are my bags.', 'Aquelas são as minhas malas. (longe)', ['those'], 'Várias e longe: {those}.'),
    M('A placa diz CUSTOMS. O que é?', 'A alfândega', ['Os costumes locais', 'O guichê de clientes'], '{Customs} é a alfândega.'),
    D('I’m here on vacation', 'Estou aqui de férias'),
    O('I’m staying at a hotel', 'Vou ficar num hotel.', '{I’m staying at…} diz onde você se hospeda.'),
    M('O que o aviso disse?', 'O voo está atrasado', ['O voo foi cancelado', 'O voo está no horário'], '{Delayed} é atrasado.', 'Flight 210 is delayed.'),
    M('Você acabou de pousar e quer a sua mala. Que placa segue?', 'Baggage claim', ['Departures', 'Check-in'], '{Baggage claim} é a retirada de bagagem.'),
    G('I’m staying ___ ten days.', 'Vou ficar dez dias.', ['for'], '{For} indica a duração.'),
    M('“Estas malas” em inglês é…', 'these bags', ['this bags', 'that bags'], 'Plural e perto: {these}.'),
    D('Window seat, please', 'Assento na janela, por favor', ['Window seat please', 'A window seat, please']),
    O('Is that your suitcase', 'Aquela é a sua mala?', 'Com {to be}, a pergunta inverte.'),
    M('Seu quarto tem “a balcony”. O que ele tem?', 'Uma varanda', ['Um balcão', 'Um bar'], '{Balcony} é varanda.', 'My room has a balcony.'),
    M('A que portão você vai?', '12', ['20', '2'], '{Twelve} é 12 e {twenty} é 20.', 'Now boarding at gate twelve.'),
    G('Can you ___ the question, please?', 'Pode repetir a pergunta, por favor?', ['repeat'], '{Repeat} é repetir.'),
    D('Where is baggage claim', 'Onde fica a retirada de bagagem?', ['Where’s baggage claim', 'Where is the baggage claim'])
  ],
  conversa: { cena: 'A Maria é agente da imigração. Responda às perguntas dela sobre a viagem. Pode inventar tudo.', papel: 'You are a friendly immigration officer. Ask, one at a time: purpose of the trip, how long, where he is staying, and if it is his first time here. Tell him he can invent the answers. Never ask for real documents, numbers or addresses. End with "Welcome!".', sug: ['I’m here on vacation.', 'Ten days.', 'I’m staying at a hotel.', 'Can you repeat the question, please?'] },
  final: ['Motivo, tempo e lugar: {on vacation}, {for ten days}, {at a hotel}.', 'Perto: {this} e {these}. Longe: {that} e {those}.', '{Customs} é alfândega e {balcony} é varanda.', 'No aviso, pesque o voo, a palavra e o portão.'],
  tarefa: ['Diga em voz alta as três respostas da imigração, até saírem sem pensar.', 'Aponte 6 coisas da casa: {this is…}, {those are…}', 'Escreva no caderno as 5 placas do aeroporto e a tradução.']
};
