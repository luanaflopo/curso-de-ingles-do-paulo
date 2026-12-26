AULAS[10] = {
  resumo: 'Hoje você faz o check-in, descobre o que tem no hotel, pede o que falta e avisa quando algo não funciona.',
  objetivos: ['Fazer check-in e check-out', 'Usar there is e there are', 'Pedir com Can I…? e Could I…?', 'Relatar um problema no quarto'],
  blocos: [
    { t: 'Chegando', p: 'Uma frase abre a conversa: {I have a reservation}. Depois vem o nome, que você já sabe soletrar.', cmp: [['Tenho uma reserva.', 'I have a reservation.'], ['Está no nome de Lima.', 'It’s under Lima.']],
      ex: [['I’d like to check in, please.', 'Gostaria de fazer o check-in, por favor.', 'áid láik tu tchék in, plíz'], ['I have a reservation.', 'Tenho uma reserva.', 'ái rév a rezervêixân'], ['It’s for three nights.', 'É para três noites.', 'its for thrí náits']] },
    { t: 'There is, there are', p: 'O nosso “tem” ou “há” vira {there is} para um e {there are} para vários. **Nunca** traduza “tem” por {have} aqui.', cmp: [['Tem uma piscina.', 'There’s a pool.'], ['Tem dois restaurantes.', 'There are two restaurants.'], ['Tem café da manhã?', 'Is there breakfast?']],
      ex: [['There’s a gym on the second floor.', 'Tem uma academia no segundo andar.', 'dérz a djím on dâ sécand flór'], ['There are two beds.', 'Há duas camas.', 'dér ar tú bédz'], ['Is there Wi-Fi in the room?', 'Tem Wi-Fi no quarto?', 'iz dér uái-fái in dâ rúm']] },
    { t: 'O andar', p: 'Nos Estados Unidos, o térreo já é o {first floor}. Então o {second floor} é o nosso **primeiro andar**.', cmp: [['térreo', 'first floor'], ['1º andar', 'second floor']],
      ex: [['Your room is on the fifth floor.', 'Seu quarto fica no quinto andar deles (o nosso quarto).', 'iór rúm iz on dâ fífth flór'], ['Where is the elevator?', 'Onde fica o elevador?', 'uér iz dâ élevêirer']] },
    { t: 'Pedir com gentileza', p: '{Can I…?} é educado e serve para tudo. {Could I…?} é um pouco mais formal. O {please} no fim faz milagre.', cmp: [['Pode me dar uma toalha?', 'Can I have a towel, please?'], ['Poderia sair mais tarde?', 'Could I check out later, please?']],
      ex: [['Can I have another pillow, please?', 'Pode me dar outro travesseiro, por favor?', 'kén ái rév anáder pílou, plíz'], ['Could I leave my bags here?', 'Eu poderia deixar minhas malas aqui?', 'cúd ái lív mai bégz ríer']] },
    { t: 'Não funciona', p: 'Guarde uma frase só: **a coisa** + {doesn’t work}. {The shower doesn’t work}. {The TV doesn’t work}.',
      ex: [['The shower doesn’t work.', 'O chuveiro não funciona.', 'dâ cháuer dâzant uârk'], ['There’s no hot water.', 'Não tem água quente.', 'dérz nôu rót uórer'], ['The room is too noisy.', 'O quarto é barulhento demais.', 'dâ rúm iz tú nóizi']] },
    { t: 'Indo embora', p: '{Check out} é fechar a conta. Pergunte o horário na chegada, para não pagar mais uma diária.',
      ex: [['What time is check-out?', 'A que horas é o check-out?', 'uát táim iz tchék áut'], ['I’d like to check out, please.', 'Gostaria de fazer o check-out, por favor.', 'áid láik tu tchék áut, plíz'], ['Everything was great.', 'Foi tudo ótimo.', 'évrithing uóz grêit']] }
  ],
  pegadinhas: [
    ['lunch', 'Não é lanche, é **almoço**. Lanche é {snack}.'],
    ['hazard', 'Não é azar, é **perigo**. Azar é {bad luck}.'],
    ['Have a pool here?', 'Tradução de “tem piscina aqui?”. O natural é {Is there a pool here?}'],
    ['second floor', 'É o nosso **primeiro andar**, porque o térreo deles já conta como primeiro.']
  ],
  dialogos: [
    { t: 'Check-in', falas: [['Clerk', 'Good evening! How can I help you?', 'Boa noite! Como posso ajudar?'], ['Paulo', 'Good evening. I have a reservation. It’s under Lima.', 'Boa noite. Tenho uma reserva. Está no nome de Lima.'], ['Clerk', 'Three nights, right?', 'Três noites, certo?'], ['Paulo', 'Yes. Is there breakfast?', 'Sim. Tem café da manhã?'], ['Clerk', 'Yes, from seven to ten, on the first floor.', 'Sim, das sete às dez, no térreo.'], ['Paulo', 'Great. And what time is check-out?', 'Ótimo. E a que horas é o check-out?'], ['Clerk', 'At eleven AM.', 'Às 11h.']] },
    { t: 'Ligando para a recepção', falas: [['Clerk', 'Front desk. How can I help you?', 'Recepção. Como posso ajudar?'], ['Paulo', 'Hi, this is room five twelve. The shower doesn’t work.', 'Oi, aqui é do quarto 512. O chuveiro não funciona.'], ['Clerk', 'I’m sorry about that. I’ll send someone now.', 'Sinto muito. Vou mandar alguém agora.'], ['Paulo', 'Thank you. And can I have another towel, please?', 'Obrigado. E pode me dar outra toalha, por favor?'], ['Clerk', 'Of course!', 'Claro!']] },
    { t: 'Deixando as malas (para um dia de treino)', falas: [['Paulo', 'I’d like to check out, please.', 'Gostaria de fazer o check-out, por favor.'], ['Clerk', 'Sure. How was your stay?', 'Claro. Como foi a estadia?'], ['Paulo', 'Everything was great. Could I leave my bags here?', 'Foi tudo ótimo. Eu poderia deixar minhas malas aqui?'], ['Clerk', 'No problem. Until what time?', 'Sem problema. Até que horas?'], ['Paulo', 'Until three PM.', 'Até as 15h.']] }
  ],
  ex: [
    M('Você chega ao hotel com reserva. O que diz primeiro?', 'I have a reservation.', ['I have a receipt.', 'I’d like to check out.'], '{Reservation} é reserva.'),
    G('There ___ a pool in the hotel.', 'Tem uma piscina no hotel.', ['is'], 'Uma piscina só: {there is}.'),
    G('There ___ two beds in the room.', 'Há duas camas no quarto.', ['are'], 'Duas camas: {there are}.'),
    M('Como perguntar se tem Wi-Fi?', 'Is there Wi-Fi?', ['Have Wi-Fi?', 'There Wi-Fi is?'], 'Na pergunta, {is} vem antes de {there}.'),
    L([['towel', 'toalha'], ['pillow', 'travesseiro'], ['elevator', 'elevador'], ['floor', 'andar'], ['shower', 'chuveiro']]),
    O('Can I have a towel please', 'Pode me dar uma toalha, por favor?', '{Can I have…, please?} serve para pedir qualquer coisa.'),
    M('O que não funciona?', 'O chuveiro', ['A TV', 'O elevador'], '{The shower doesn’t work.}', 'The shower doesn’t work.'),
    G('The TV doesn’t ___.', 'A TV não funciona.', ['work'], '{Work} também é funcionar.'),
    D('I have a reservation', 'Tenho uma reserva'),
    M('Seu quarto fica no “second floor” de um hotel americano. No Brasil, seria…', 'o primeiro andar', ['o segundo andar', 'o térreo'], 'O térreo deles já é o {first floor}.'),
    M('Até que horas vai o café da manhã?', 'Até as 10h', ['Até as 7h', 'Até as 11h'], '{From seven to ten}.', 'Breakfast is from seven to ten.'),
    D('What time is check-out', 'A que horas é o check-out?', ['What time is checkout', 'What time is check out']),
    O('There’s no hot water', 'Não tem água quente.', '{There’s no…} diz que não tem.'),
    M('“Lunch is at noon.” O que é ao meio-dia?', 'O almoço', ['O lanche', 'O jantar'], '{Lunch} é almoço; lanche é {snack}.', 'Lunch is at noon.'),
    G('It’s ___ three nights.', 'É para três noites.', ['for'], '{For} indica a duração.'),
    M('A placa diz HAZARD. O que ela avisa?', 'Perigo', ['Azar', 'Saída'], '{Hazard} é perigo.'),
    O('Could I leave my bags here', 'Eu poderia deixar minhas malas aqui?', '{Could I} é mais formal que {Can I}.'),
    D('Can I have another pillow, please', 'Pode me dar outro travesseiro, por favor?', ['Can I have another pillow'])
  ],
  conversa: { cena: 'A Maria é recepcionista. Faça o check-in, pergunte o que tem no hotel e depois ligue para avisar um problema no quarto.', papel: 'You are a hotel receptionist. First do the check-in, then answer his questions about breakfast, Wi-Fi, pool and check-out time. After that, say "Later that night, your phone rings" and let him report a problem in the room. He can invent all data. Never ask for documents or card numbers.', sug: ['I have a reservation.', 'Is there breakfast?', 'The shower doesn’t work.', 'Can I have another towel, please?'] },
  final: ['Tem um: {there is}. Tem vários: {there are}. Pergunta: {Is there…?}', 'Peça com {Can I have…, please?}', 'Problema: a coisa + {doesn’t work}.', '{Lunch} é almoço e {hazard} é perigo.'],
  tarefa: ['Descreva um cômodo da sua casa: {There’s a…}, {There are two…}', 'Diga em voz alta 4 pedidos ao hotel com {Can I have…, please?}', 'Escreva no caderno o que você diria se a TV, o chuveiro ou o Wi-Fi não funcionasse.']
};
