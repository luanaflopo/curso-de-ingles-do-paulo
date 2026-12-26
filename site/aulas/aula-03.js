AULAS[3] = {
  resumo: 'Hoje você conta de 0 a 20, soletra seu nome e passa seu telefone. É o que mais pedem em hotel, aeroporto e reserva.',
  objetivos: ['Contar de 0 a 20', 'Soletrar seu nome letra por letra', 'Dar um telefone e um número de quarto', 'Dizer e perguntar a idade'],
  blocos: [
    { t: 'De 0 a 10', p: 'Atenção a {three}, com a língua entre os dentes, e a {eight}, que termina no T, sem “i”.',
      ex: [['zero', '0', 'zírou'], ['one', '1', 'uân'], ['two', '2', 'tú'], ['three', '3', 'thrí'], ['four', '4', 'fór'], ['five', '5', 'fáiv'], ['six', '6', 'siks'], ['seven', '7', 'séven'], ['eight', '8', 'êit'], ['nine', '9', 'náin'], ['ten', '10', 'tén']] },
    { t: 'De 11 a 20', p: '{Eleven} e {twelve} são únicos. Do 13 ao 19, todos terminam em **-teen**, com a voz forte e longa no final.', cmp: [['quatro → catorze', 'four → fourteen'], ['seis → dezesseis', 'six → sixteen']],
      ex: [['eleven', '11', 'iléven'], ['twelve', '12', 'tuélv'], ['thirteen', '13', 'thârtín'], ['fourteen', '14', 'fortín'], ['fifteen', '15', 'fiftín'], ['sixteen', '16', 'sikstín'], ['seventeen', '17', 'seventín'], ['eighteen', '18', 'eitín'], ['nineteen', '19', 'naintín'], ['twenty', '20', 'tuénti']] },
    { t: 'As letras que confundem', p: 'As vogais trocam de nome: a letra **E** se chama “í” e a letra **I** se chama “ái”. G e J também se embaralham.', cmp: [['A = “á”', 'A = “êi”'], ['E = “é”', 'E = “í”'], ['I = “i”', 'I = “ái”']],
      ex: [['A', 'letra A', 'êi'], ['E', 'letra E', 'í'], ['I', 'letra I', 'ái'], ['G', 'letra G', 'djí'], ['J', 'letra J', 'djêi'], ['H', 'letra H', 'êitch'], ['R', 'letra R', 'ár'], ['W', 'letra W', 'dâbliu'], ['Y', 'letra Y', 'uái']] },
    { t: 'O alfabeto inteiro', p: 'Ouça em grupos e repita. O Z é “zí” nos Estados Unidos e “zéd” na Inglaterra. As letras com acento não existem: São vira {S, A, O}.',
      ex: [['A, B, C, D, E, F, G', 'primeiro grupo'], ['H, I, J, K, L, M, N, O, P', 'segundo grupo'], ['Q, R, S, T, U, V', 'terceiro grupo'], ['W, X, Y, Z', 'quarto grupo']] },
    { t: 'Pode soletrar?', p: 'Brasileiro ouve muito esta pergunta. Fale devagar, uma letra por vez. Para letra repetida, diga {double}.', cmp: [['Como se soletra?', 'How do you spell that?'], ['dois L', 'double L']],
      ex: [['How do you spell that?', 'Como se soletra isso?', 'ráu du iú spél dét'], ['It’s P, A, U, L, O.', 'É P, A, U, L, O.', 'pí, êi, iú, él, ôu'], ['Can you repeat that, please?', 'Pode repetir, por favor?', 'kén iú ripít dét, plíz']] },
    { t: 'Telefone e quarto', p: 'Telefone se fala **número por número**. O zero pode ser {zero} ou {oh}, como a letra O. Quarto de hotel segue a mesma ideia.', cmp: [['meia', 'six (nunca “half”)'], ['quarto 205', 'room two oh five']],
      ex: [['My phone number is…', 'Meu telefone é…', 'mai fôun nâmber iz'], ['I’m in room two oh five.', 'Estou no quarto 205.', 'áim in rúm tú ôu fáiv']] },
    { t: 'Idade: ser, não ter', p: 'Em português nós **temos** anos. Em inglês, nós **somos** anos: usa-se {to be}, nunca {have}.', cmp: [['Eu tenho 20 anos.', 'I’m twenty years old.'], ['Quantos anos você tem?', 'How old are you?']],
      ex: [['How old are you?', 'Quantos anos você tem?', 'ráu ôuld ar iú'], ['I’m twenty years old.', 'Tenho 20 anos.', 'áim tuénti íerz ôuld'], ['I’m sixty-five years old.', 'Tenho 65 anos.', 'áim síksti fáiv íerz ôuld']] }
  ],
  pegadinhas: [
    ['data', 'Não é a data do calendário, é **dados**, informação. Data do calendário é {date}.'],
    ['notice', 'Não é notícia, é **aviso** (ou “perceber”). Notícia é {news}.'],
    ['meia', 'Nosso “meia” para o 6 não existe em inglês. Diga sempre {six}.'],
    ['I have 20 years', 'Erro clássico! O certo é {I’m twenty years old}, ou só {I’m twenty}.']
  ],
  dialogos: [
    { t: 'Check-in no hotel', falas: [['Clerk', 'Good evening! What’s your last name, please?', 'Boa noite! Qual é o seu sobrenome, por favor?'], ['Paulo', 'It’s Lima.', 'É Lima.'], ['Clerk', 'How do you spell that?', 'Como se soletra?'], ['Paulo', 'L, I, M, A.', 'L, I, M, A.'], ['Clerk', 'Thank you. You’re in room twelve.', 'Obrigado. Você está no quarto 12.'], ['Paulo', 'Room twelve. Thank you!', 'Quarto 12. Obrigado!']] },
    { t: 'Trocando telefone', falas: [['Tom', 'What’s your phone number?', 'Qual é o seu telefone?'], ['Paulo', 'It’s five, five, five, zero, one, nine, eight.', 'É 555-0198.'], ['Tom', 'Sorry, can you repeat that, please?', 'Desculpe, pode repetir, por favor?'], ['Paulo', 'Sure! Five, five, five, zero, one, nine, eight.', 'Claro! 555-0198.'], ['Tom', 'Got it. Thanks!', 'Anotado. Obrigado!']] },
    { t: 'Mandando o número no WhatsApp (para um dia de treino)', falas: [['Ana', 'Hi, Paulo! Is this your new number?', 'Oi, Paulo! Este é o seu número novo?'], ['Paulo', 'Yes, it is!', 'É, sim!'], ['Ana', 'Great! How do you spell your last name?', 'Ótimo! Como se soletra o seu sobrenome?'], ['Paulo', 'It’s L, I, M, A. Lima.', 'É L, I, M, A. Lima.']] }
  ],
  ex: [
    L([['three', '3'], ['five', '5'], ['eight', '8'], ['eleven', '11'], ['twelve', '12']]),
    M('Que número você ouviu?', '15', ['5', '16'], '{fifteen} é 15. O final é forte: fif-TEEN.', 'fifteen'),
    M('Que número você ouviu?', '8', ['18', '6'], '{eight} é 8. Já 18 é {eighteen}.', 'eight'),
    G('ten, eleven, ___', '10, 11, 12', ['twelve', '12'], '{twelve} é 12.'),
    G('eighteen, nineteen, ___', '18, 19, 20', ['twenty', '20'], '{twenty} é 20.'),
    M('Que letra você ouviu?', 'E', ['I', 'A'], 'A letra E se chama “í” em inglês.', 'E'),
    M('Que letra você ouviu?', 'J', ['G', 'H'], 'J é “djêi” e G é “djí”.', 'J'),
    D('thirteen', '13', ['13']),
    M('“Eu tenho 20 anos” em inglês é…', 'I’m twenty years old.', ['I have twenty years.', 'I’m with twenty years.'], 'Idade usa {to be}.'),
    O('How do you spell that', 'Como se soletra isso?', 'Aprenda a pergunta como um bloco só.'),
    G('How ___ are you?', 'Quantos anos você tem?', ['old'], 'Literalmente, “quão velho você é?”'),
    M('Ouça e descubra: que nome foi soletrado?', 'PAULO', ['PEDRO', 'PABLO'], 'P é “pí”, A é “êi”, U é “iú”: {P, A, U, L, O}.', 'P, A, U, L, O'),
    O('What’s your phone number', 'Qual é o seu telefone?', '{What’s} abre a pergunta.'),
    M('No telefone, como se diz “meia”?', 'six', ['half', 'sock'], '{half} é metade e {sock} é a meia do pé!'),
    D('I’m in room ten', 'Estou no quarto 10', ['I’m in room 10']),
    M('“The data is wrong.” O que está errado?', 'Os dados', ['A data do calendário', 'O dado do jogo'], '{data} é informação. Data do calendário é {date}.', 'The data is wrong.'),
    D('Can you repeat that, please', 'Pode repetir, por favor?'),
    M('Num vídeo do YouTube, alguém diz: “Number seven!” Que número é?', '7', ['6', '11'], '{seven} é 7. {six} é 6 e {eleven} é 11.', 'Number seven!')
  ],
  conversa: { cena: 'A Maria é recepcionista de um hotel. Faça o check-in: diga o nome, soletre o sobrenome e confirme o quarto. Pode inventar os dados.', papel: 'You are a hotel receptionist checking the student in. Ask for last name, spelling and a phone number (tell them they can invent one), then give a room number from 1 to 20. Never ask for real documents or cards.', sug: ['Good evening! My last name is …', 'It’s L, I, M, A.', 'Can you repeat that, please?', 'Room twelve. Thank you!'] },
  final: ['Do 13 ao 19, tudo termina em {teen}, com força no final.', 'A letra E é “í” e a letra I é “ái”.', 'Telefone se fala número por número, e 6 é sempre {six}.', 'Idade é com {to be}: {I’m twenty years old}.'],
  tarefa: ['Grave um áudio no celular soletrando seu nome completo e ouça depois.', 'Conte de 0 a 20 em voz alta. Depois volte do 20 ao 0.', 'Durante o dia, leia em inglês os números que aparecerem: placas, preços e andares.']
};
