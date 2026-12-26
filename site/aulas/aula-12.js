AULAS[12] = {
  resumo: 'Hoje você faz a viagem inteira, do avião ao hotel, usando tudo o que viu nas aulas 7 a 11. No fim, o miniteste do módulo.',
  objetivos: ['Rever as aulas 7 a 11', 'Simular uma chegada completa, do avião ao hotel', 'Resolver um imprevisto', 'Descobrir o que vale rever'],
  blocos: [
    { t: '1. Imigração', p: 'Da aula 7. Três respostas curtas: motivo, tempo e lugar. {This} e {these} para perto, {that} e {those} para longe.', cmp: [['de férias, dez dias, num hotel', 'on vacation, for ten days, at a hotel']],
      ex: [['I’m here on vacation for ten days.', 'Estou aqui de férias por dez dias.', 'áim ríer on vêikêixân for tén dêiz'], ['These are my bags.', 'Estas são as minhas malas.', 'díz ar mai bégz']] },
    { t: '2. Horas e datas', p: 'Da aula 8. {In} mês, {on} dia, {at} hora. Confira se ouviu {fifteen} ou {fifty}: repita os algarismos.', cmp: [['na sexta às 9h', 'on Friday at nine AM'], ['15 ou 50?', 'One, five or five, zero?']],
      ex: [['My flight is on Friday at nine AM.', 'Meu voo é na sexta às 9h.', 'mai fláit iz on fráidei ét náin êi ém']] },
    { t: '3. Compras', p: 'Da aula 9. {How much is…?} para um, {How much are…?} para vários. Para comparar, {cheaper}, {bigger}, {better}.', cmp: [['mais barato do que', 'cheaper than']],
      ex: [['How much is a SIM card?', 'Quanto custa um chip de celular?', 'ráu mâtch iz a sím cárd'], ['Do you have a cheaper one?', 'Você tem um mais barato?', 'du iú rév a tchíper uân']] },
    { t: '4. Até o hotel', p: 'Da aula 11. {How do I get to…?}, {turn left}, {go straight}, {next to}, {across from}. E repita o caminho.',
      ex: [['How do I get to the hotel?', 'Como chego ao hotel?', 'ráu du ái guét tu dâ routél'], ['Is there a bus to downtown?', 'Tem ônibus para o centro?', 'iz dér a bâs tu dáuntáun']] },
    { t: '5. No hotel', p: 'Da aula 10. {There is} e {there are} para o que tem. {Can I have…, please?} para pedir. {It doesn’t work} para reclamar.',
      ex: [['I have a reservation under Lima.', 'Tenho uma reserva no nome de Lima.', 'ái rév a rezervêixân ânder lima'], ['Is there a restaurant near here?', 'Tem um restaurante aqui perto?', 'iz dér a réstorant níer ríer']] },
    { t: 'E se der errado?', p: 'Imprevisto pede três passos: **diga o problema, peça ajuda e agradeça**. Não precisa de frase bonita.',
      ex: [['My suitcase isn’t here.', 'Minha mala não está aqui.', 'mai sútkêis ízant ríer'], ['Can you help me, please?', 'Pode me ajudar, por favor?', 'kén iú rélp mi, plíz'], ['Thank you for your help.', 'Obrigado pela ajuda.', 'thénk iú for iór rélp']] }
  ],
  pegadinhas: [
    ['customs e balcony', '{Customs} é **alfândega** e {balcony} é **varanda**.'],
    ['fabric e costume', '{Fabric} é **tecido** e {costume} é **fantasia**.'],
    ['lunch e hazard', '{Lunch} é **almoço** e {hazard} é **perigo**.'],
    ['assist e eventually', '{Assist} é **ajudar** e {eventually} é **por fim**.']
  ],
  dialogos: [
    { t: 'Da alfândega à rua', falas: [['Paulo', 'Excuse me, how do I get to downtown?', 'Com licença, como chego ao centro?'], ['Woman', 'You can take the train or a taxi.', 'Você pode pegar o trem ou um táxi.'], ['Paulo', 'Which is cheaper?', 'Qual é mais barato?'], ['Woman', 'The train. It’s five dollars.', 'O trem. São cinco dólares.'], ['Paulo', 'Where is the station?', 'Onde fica a estação?'], ['Woman', 'Go straight. It’s across from gate C.', 'Siga reto. Fica em frente ao portão C.']] },
    { t: 'O quarto errado', falas: [['Paulo', 'Good evening. I have a reservation under Lima.', 'Boa noite. Tenho uma reserva no nome de Lima.'], ['Clerk', 'One night, right?', 'Uma noite, certo?'], ['Paulo', 'No, three nights. From Friday to Monday.', 'Não, três noites. De sexta a segunda.'], ['Clerk', 'Oh, I’m sorry. Yes, three nights. Room six fifteen.', 'Ah, desculpe. Sim, três noites. Quarto 615.'], ['Paulo', 'Six fifteen or six fifty?', '615 ou 650?'], ['Clerk', 'Six, one, five.', 'Seis, um, cinco.']] },
    { t: 'A mala que não veio (para um dia de treino)', falas: [['Paulo', 'Hello. My suitcase isn’t here. Can you help me?', 'Olá. Minha mala não está aqui. Pode me ajudar?'], ['Agent', 'Of course. What color is it?', 'Claro. De que cor ela é?'], ['Paulo', 'It’s blue. It’s bigger than that one.', 'É azul. É maior do que aquela.'], ['Agent', 'Which hotel are you staying at?', 'Em que hotel você está hospedado?'], ['Paulo', 'At the Park Hotel, on Main Street.', 'No Park Hotel, na Main Street.'], ['Agent', 'OK. We’ll call you tomorrow.', 'Certo. Vamos ligar amanhã.']] }
  ],
  ex: [
    M('O agente pergunta: “How long are you staying?”', 'For ten days.', ['At a hotel.', 'On vacation.'], '{How long} pede a duração.', 'How long are you staying?'),
    G('My flight is ___ Friday.', 'Meu voo é na sexta.', ['on'], 'Dia pede {on}.'),
    M('Que quarto você ouviu?', '615', ['650', '660'], '{Six fifteen} é 6-1-5.', 'You’re in room six fifteen.'),
    O('How do I get to the hotel', 'Como chego ao hotel?', 'Não esqueça o {do}.'),
    L([['cheaper', 'mais barato'], ['round trip', 'ida e volta'], ['towel', 'toalha'], ['gate', 'portão'], ['receipt', 'recibo']]),
    G('___ there a restaurant near here?', 'Tem um restaurante aqui perto?', ['is'], '{Is there…?} pergunta se tem.'),
    M('“Estas malas são minhas” em inglês é…', 'These bags are mine.', ['This bags are mine.', 'Those bag is mine.'], 'Perto e plural: {these}.'),
    D('The shower doesn’t work', 'O chuveiro não funciona'),
    M('O caminho é…', 'reto e depois à direita', ['à direita e depois reto', 'reto e depois à esquerda'], '{Go straight and then turn right}.', 'Go straight and then turn right.'),
    G('The train is ___ than the taxi.', 'O trem é mais barato do que o táxi.', ['cheaper'], '{Cheap} + {er}.'),
    M('A que horas é o café da manhã?', 'Às 7h30', ['Às 17h30', 'Às 7h13'], '{Seven thirty in the morning}.', 'Breakfast is at seven thirty in the morning.'),
    D('My suitcase isn’t here', 'Minha mala não está aqui', ['My suitcase is not here']),
    O('Can I have a receipt please', 'Pode me dar o recibo, por favor?', '{Can I have…} para pedir.'),
    M('“It’s across from the bank.” Onde fica?', 'Em frente ao banco', ['Ao lado do banco', 'Atrás do banco'], '{Next to} seria ao lado.', 'It’s across from the bank.'),
    G('How much ___ these shoes?', 'Quanto custam estes sapatos?', ['are'], 'Plural: {are}.'),
    M('Passagem marcada para 07/09, nos Estados Unidos. Que dia é?', '9 de julho', ['7 de setembro', '9 de setembro'], 'Primeiro o mês, depois o dia.'),
    M('“We’ll eventually arrive.” Isso quer dizer que…', 'uma hora vamos chegar', ['talvez a gente chegue', 'chegamos de vez em quando'], '{Eventually} é por fim.', 'We’ll eventually arrive.'),
    O('Is there a bus to downtown', 'Tem ônibus para o centro?', '{Downtown} é o centro da cidade.'),
    D('I’m here on vacation for ten days', 'Estou aqui de férias por dez dias', ['I’m here on vacation for 10 days']),
    G('I’m staying ___ a hotel.', 'Estou hospedado num hotel.', ['at', 'in'], '{At a hotel} é o mais comum.')
  ],
  conversa: { cena: 'A viagem completa: a Maria será a agente, depois uma pessoa na rua e, por fim, a recepcionista. Vá do avião ao quarto.', papel: 'Role-play a full arrival in three short scenes, and announce each one: first you are an immigration officer (2 questions), then a person on the street giving directions (2 steps), then a hotel receptionist with one small mistake in the reservation that he must correct. He can invent all data. Never ask for documents, card numbers or addresses. At the end, praise one concrete thing he did well.', sug: ['I’m here on vacation.', 'How do I get to the hotel?', 'I have a reservation.', 'No, three nights.'] },
  final: ['Imigração: motivo, tempo e lugar.', '{In}, {on} e {at}: do mais largo ao mais exato.', '{Is there…?} para perguntar, {Can I have…?} para pedir.', 'Problema: diga, peça ajuda e agradeça.'],
  tarefa: ['Faça a viagem inteira em voz alta, sozinho, com os dois papéis.', 'Escreva no caderno um cartão de emergência com 6 frases que levaria no bolso.', 'Reveja a aula que deu mais erros antes do módulo 3.']
};
