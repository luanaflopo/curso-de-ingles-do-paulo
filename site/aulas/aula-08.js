AULAS[8] = {
  resumo: 'Hoje você diz as horas, marca datas e entende números grandes, como preços e números de quarto. E resolve de vez o in, on e at do tempo.',
  objetivos: ['Entender números até 1.000', 'Dizer e perguntar as horas', 'Falar dias, meses e datas', 'Escolher in, on ou at'],
  blocos: [
    { t: 'De 20 em diante', p: 'As dezenas terminam em **-ty**, com a força no começo: {THIRty}. As de 13 a 19 terminam em **-teen**, com a força no fim: {thirTEEN}. Essa é a troca que mais dá confusão em preço.', cmp: [['13 e 30', 'thirteen → thirty'], ['15 e 50', 'fifteen → fifty'], ['16 e 60', 'sixteen → sixty']],
      ex: [['thirty', '30', 'thâri'], ['forty-five', '45', 'fóri fáiv'], ['fifty', '50', 'fífti'], ['one hundred', '100', 'uân hândred'], ['two hundred and ten', '210', 'tú hândred énd tén'], ['one thousand', '1.000', 'uân tháuzand']] },
    { t: 'Que horas são?', p: 'O jeito mais fácil é ler o relógio: **a hora e depois os minutos**. Para hora cheia, use {o’clock}.', cmp: [['São sete e meia.', 'It’s seven thirty.'], ['São nove e quinze.', 'It’s nine fifteen.'], ['São três horas.', 'It’s three o’clock.']],
      ex: [['What time is it?', 'Que horas são?', 'uát táim iz it'], ['It’s ten twenty.', 'São dez e vinte.', 'its tén tuénti'], ['It’s noon.', 'É meio-dia.', 'its nún']] },
    { t: 'AM e PM', p: 'Nos Estados Unidos quase não se usa 14h ou 20h. {AM} vai da meia-noite ao meio-dia e {PM}, do meio-dia à meia-noite.', cmp: [['8h', '8 AM'], ['20h', '8 PM'], ['14h30', '2:30 PM']],
      ex: [['The store opens at eight AM.', 'A loja abre às 8h.', 'dâ stór ôupenz ét êit êi ém'], ['Dinner is at seven PM.', 'O jantar é às 19h.', 'díner iz ét séven pí ém']] },
    { t: 'Dias e meses', p: 'Em inglês, dias e meses levam **letra maiúscula**. Atenção a {Tuesday} e {Thursday}, que se parecem.',
      ex: [['Monday', 'segunda-feira', 'mândei'], ['Tuesday', 'terça-feira', 'túzdei'], ['Wednesday', 'quarta-feira', 'uénzdei (o primeiro D é mudo)'], ['Thursday', 'quinta-feira', 'thârzdei'], ['January and February', 'janeiro e fevereiro', 'djénueri énd fébrueri'], ['July and August', 'julho e agosto', 'djulái énd ógâst']] },
    { t: 'A data ao contrário', p: 'Nos Estados Unidos, o **mês vem antes do dia**. 03/04 é 4 de março, e não 3 de abril. Na dúvida, escreva o mês por extenso. O dia se diz com número de ordem: {first}, {second}, {third}, {fourth}…', cmp: [['4 de março', 'March fourth'], ['1º de maio', 'May first']],
      ex: [['My birthday is June tenth.', 'Meu aniversário é 10 de junho.', 'mai bârthdei iz djún ténth'], ['What’s the date today?', 'Que dia é hoje?', 'uáts dâ dêit tudêi']] },
    { t: 'In, on, at', p: 'Pense num funil. {In} é o mais largo: mês, ano e parte do dia. {On} é o dia. {At} é o ponto exato: a hora.', cmp: [['em julho, de manhã', 'in July, in the morning'], ['na segunda, no dia 10', 'on Monday, on June tenth'], ['às 8h, à noite', 'at eight, at night']],
      ex: [['The party is on Saturday at nine.', 'A festa é no sábado às nove.', 'dâ párti iz on sáturdei ét náin'], ['I travel in July.', 'Viajo em julho.', 'ái trével in djulái']] }
  ],
  pegadinhas: [
    ['eventually', 'Não é eventualmente, é **por fim, uma hora ou outra**. Eventualmente é {occasionally}.'],
    ['journal', 'Não é jornal, é **diário** ou **revista científica**. Jornal é {newspaper}.'],
    ['03/04', 'Nos Estados Unidos é **4 de março**. Confira datas de passagem e de hotel com o mês por extenso.'],
    ['in the night', 'De manhã é {in the morning}, à tarde é {in the afternoon}, mas à noite é {at night}.']
  ],
  dialogos: [
    { t: 'O horário do passeio', falas: [['Paulo', 'Excuse me, what time is the tour?', 'Com licença, a que horas é o passeio?'], ['Clerk', 'It’s at nine thirty in the morning.', 'É às nove e meia da manhã.'], ['Paulo', 'On Tuesday or on Thursday?', 'Na terça ou na quinta?'], ['Clerk', 'On Thursday, July eighth.', 'Na quinta, 8 de julho.'], ['Paulo', 'Great. Nine thirty on Thursday.', 'Ótimo. Nove e meia na quinta.']] },
    { t: 'Quinze ou cinquenta?', falas: [['Paulo', 'How much is this?', 'Quanto custa isto?'], ['Woman', 'It’s fifteen dollars.', 'São quinze dólares.'], ['Paulo', 'Sorry, fifty? Five, zero?', 'Desculpe, cinquenta? Cinco, zero?'], ['Woman', 'No, fifteen. One, five.', 'Não, quinze. Um, cinco.'], ['Paulo', 'Ah, fifteen! Thank you.', 'Ah, quinze! Obrigado.']] },
    { t: 'Marcando pelo WhatsApp (para um dia de treino)', falas: [['Ana', 'Hi, Paulo! Are you free on Sunday?', 'Oi, Paulo! Você está livre no domingo?'], ['Paulo', 'Yes, I am. What time?', 'Estou, sim. A que horas?'], ['Ana', 'At four in the afternoon.', 'Às quatro da tarde.'], ['Paulo', 'Perfect! See you on Sunday at four.', 'Perfeito! Até domingo às quatro.']] }
  ],
  ex: [
    M('Que número você ouviu?', '30', ['13', '33'], '{Thirty} tem a força no começo.', 'thirty'),
    M('Que preço você ouviu?', '15 dólares', ['50 dólares', '5 dólares'], '{Fifteen}: a força no fim.', 'It’s fifteen dollars.'),
    M('O relógio marca 7:30. Como se diz?', 'It’s seven thirty.', ['It’s seven and half.', 'It’s thirty seven.'], 'Primeiro a hora, depois os minutos.'),
    L([['Monday', 'segunda'], ['Tuesday', 'terça'], ['Wednesday', 'quarta'], ['Thursday', 'quinta'], ['Saturday', 'sábado']]),
    G('What ___ is it?', 'Que horas são?', ['time'], '{What time is it?} é a pergunta das horas.'),
    G('The party is ___ Saturday.', 'A festa é no sábado.', ['on'], 'Dia pede {on}.'),
    G('Dinner is ___ seven.', 'O jantar é às sete.', ['at'], 'Hora pede {at}.'),
    M('O voo sai às 8 PM. No Brasil, dizemos…', '20h', ['8h', '18h'], '{PM} é depois do meio-dia.'),
    D('What time is it', 'Que horas são?'),
    M('A reserva americana diz 03/04. Que dia é?', '4 de março', ['3 de abril', '4 de abril'], 'Nos Estados Unidos, o mês vem primeiro.'),
    O('I travel in July', 'Viajo em julho.', 'Mês pede {in}.'),
    M('Que dia você ouviu?', 'quinta-feira', ['terça-feira', 'sábado'], '{Thursday} tem o TH; {Tuesday} começa com T.', 'See you on Thursday.'),
    D('It’s ten twenty', 'São dez e vinte', ['It’s 10:20', 'It’s 10 20']),
    G('I sleep ___ night.', 'Durmo à noite.', ['at'], 'A exceção do funil: {at night}.'),
    M('Que horas são?', '3h em ponto', ['3h15', '13h30'], '{O’clock} é hora cheia.', 'It’s three o’clock.'),
    O('My birthday is in June', 'Meu aniversário é em junho.', 'Só o mês: {in June}.'),
    M('“I read the newspaper.” O que a pessoa lê?', 'O jornal', ['O diário', 'A revista'], 'Jornal é {newspaper}; {journal} é diário.', 'I read the newspaper.'),
    M('Qual é maior?', 'two hundred and ten', ['one hundred and ninety', 'two hundred and one'], '210 é maior que 201 e 190.')
  ],
  conversa: { cena: 'A Maria quer marcar um café com você. Combine o dia e a hora, e confirme no fim.', papel: 'You are a friend arranging a coffee with the student. Propose a day he cannot make, so that he suggests another. Practice days, times with AM/PM, in/on/at. Confirm the final day and time at the end.', sug: ['Are you free on Friday?', 'What time?', 'At four in the afternoon.', 'See you on Friday at four!'] },
  final: ['{Thirty} é forte no começo; {thirteen}, no fim. Na dúvida, repita: {three, zero?}', 'Horas: a hora e depois os minutos, {seven thirty}.', '{In} mês, {on} dia, {at} hora. E {at night}.', 'Data americana: mês antes do dia.'],
  tarefa: ['Durante o dia, diga as horas em inglês 5 vezes.', 'Escreva no caderno 4 datas importantes da família, com o mês por extenso.', 'Treine em voz alta: {thirteen, thirty; fifteen, fifty; sixteen, sixty}.']
};
