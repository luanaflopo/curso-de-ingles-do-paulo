AULAS[21] = {
  resumo: 'Hoje você ganha o passado. A boa notícia: em inglês, a forma é a mesma para todo mundo. Nada de “fui, foi, fomos, foram”.',
  objetivos: ['Usar was e were', 'Formar o passado com -ed e acertar o som', 'Dizer quando foi: yesterday, last week, ago', 'Perguntar com Did you…?'],
  blocos: [
    { t: 'Was e were', p: 'O passado de {to be}. {Was} para {I, he, she, it} e {were} para {you, we, they}. Vale para “era”, “estava”, “foi” e “esteve”.', cmp: [['Eu estava cansado.', 'I was tired.'], ['Nós estávamos em casa.', 'We were at home.'], ['Foi ótimo!', 'It was great!']],
      ex: [['I was at home yesterday.', 'Eu estava em casa ontem.', 'ái uóz ét rôum iésterdei'], ['They were very nice.', 'Eles foram muito gentis.', 'dêi uér véri náis'], ['The weather was beautiful.', 'O tempo estava lindo.', 'dâ uéder uóz biútiful']] },
    { t: 'O final -ED', p: 'Os verbos regulares ganham **-ed**, igual para todos: {I worked}, {she worked}, {they worked}.', cmp: [['eu trabalhei, eles trabalharam', 'I worked → they worked'], ['ela ligou', 'she called']],
      ex: [['I watched a movie last night.', 'Assisti a um filme ontem à noite.', 'ái uótcht a múvi lést náit'], ['She called her son.', 'Ela ligou para o filho.', 'chi cóld râr sân'], ['We walked on the beach.', 'Caminhamos na praia.', 'uí uókt on dâ bítch']] },
    { t: 'O som do -ED', p: 'Aqui o brasileiro escorrega: **não diga “uórkedi”**. Na maioria, o -ed é só um T ou um D colado. Só vira “id” depois de T ou D.', cmp: [['som de T: worked, watched', 'uârkt → uótcht'], ['som de D: called, lived', 'cóld → lívd'], ['som de ID: wanted, needed', 'uónted → níded']],
      ex: [['worked', 'trabalhou', 'uârkt'], ['lived', 'morou', 'lívd'], ['wanted', 'queria', 'uónted'], ['stopped', 'parou', 'stópt']] },
    { t: 'Quando foi?', p: '{Yesterday} é ontem. {Last} é passado: {last week}. {Ago} é “há” e vem **depois** do tempo.', cmp: [['na semana passada', 'last week'], ['há dois dias', 'two days ago'], ['há muito tempo', 'a long time ago']],
      ex: [['I arrived three days ago.', 'Cheguei há três dias.', 'ái aráivd thrí dêiz agôu'], ['We moved here last year.', 'Mudamos para cá no ano passado.', 'uí múvd ríer lést íer']] },
    { t: 'Não e perguntas: DID', p: 'O ajudante do passado é {did}, igual para todos. Ele já carrega o passado, então o verbo **volta ao normal**.', cmp: [['Não trabalhei.', 'I didn’t work.'], ['Você gostou?', 'Did you like it?']],
      ex: [['I didn’t like the food.', 'Não gostei da comida.', 'ái dídant láik dâ fúd'], ['Did you sleep well?', 'Você dormiu bem?', 'dídju slíp uél'], ['Yes, I did.', 'Sim. (dormi, gostei…)', 'iés, ái díd']] },
    { t: 'Falar da vida', p: 'Para o que era costume e acabou, use {used to}: “costumava”. É perfeito para contar do trabalho antes da aposentadoria.', cmp: [['Eu trabalhava num banco.', 'I used to work in a bank.']],
      ex: [['I worked for thirty years.', 'Trabalhei por trinta anos.', 'ái uârkt for thâri íerz'], ['I used to get up at five.', 'Eu costumava levantar às cinco.', 'ái iústa guét âp ét fáiv'], ['I retired in 2015.', 'Eu me aposentei em 2015.', 'ái ritáierd in tuénti fiftín']] }
  ],
  pegadinhas: [
    ['assume', 'Não é assumir, é **supor**. Assumir um erro é {admit}; assumir um cargo é {take on}.'],
    ['realize', 'Não é realizar, é **perceber**. Realizar um sonho é {make a dream come true}.'],
    ['I didn’t went', 'O passado já está no {did}. O certo é {I didn’t go}.'],
    ['ago two days', 'A ordem é o contrário do “há dois dias”: {two days ago}.']
  ],
  dialogos: [
    { t: 'Como foi o fim de semana?', falas: [['Ben', 'How was your weekend?', 'Como foi o seu fim de semana?'], ['Paulo', 'It was great! I walked on the beach.', 'Foi ótimo! Caminhei na praia.'], ['Ben', 'Did you watch the game?', 'Você assistiu ao jogo?'], ['Paulo', 'No, I didn’t. I was tired. And you?', 'Não. Eu estava cansado. E você?'], ['Ben', 'I cooked for ten people!', 'Cozinhei para dez pessoas!']] },
    { t: 'O que você fazia?', falas: [['Kate', 'What did you do before you retired?', 'O que você fazia antes de se aposentar?'], ['Paulo', 'I used to work in an office.', 'Eu trabalhava num escritório.'], ['Kate', 'Did you like it?', 'Você gostava?'], ['Paulo', 'Yes, I did. But I didn’t like the traffic!', 'Gostava, sim. Mas não gostava do trânsito!'], ['Kate', 'When did you retire?', 'Quando você se aposentou?'], ['Paulo', 'A few years ago.', 'Há alguns anos.']] },
    { t: 'A mensagem de ontem (para um dia de treino)', falas: [['Ana', 'I called you last night, but you didn’t answer.', 'Liguei para você ontem à noite, mas você não atendeu.'], ['Paulo', 'Sorry! I was asleep. My phone was in the kitchen.', 'Desculpe! Eu estava dormindo. Meu celular estava na cozinha.'], ['Ana', 'No problem. I just wanted to say hello.', 'Sem problema. Eu só queria dar um oi.'], ['Paulo', 'I missed your call, but I listened to your message.', 'Perdi sua ligação, mas ouvi sua mensagem.']] }
  ],
  ex: [
    G('I ___ at home yesterday.', 'Eu estava em casa ontem.', ['was'], 'Com {I}: {was}.'),
    G('We ___ tired.', 'Nós estávamos cansados.', ['were'], 'Com {we}: {were}.'),
    M('“Não gostei da comida” em inglês é…', 'I didn’t like the food.', ['I didn’t liked the food.', 'I not liked the food.'], 'Com {didn’t}, o verbo volta ao normal.'),
    L([['yesterday', 'ontem'], ['last week', 'semana passada'], ['ago', 'há (tempo)'], ['last night', 'ontem à noite'], ['last year', 'ano passado']]),
    G('She ___ her son last night.', 'Ela ligou para o filho ontem à noite. (call)', ['called'], 'Regular: + ed.'),
    O('I arrived three days ago', 'Cheguei há três dias.', '{Ago} fica no fim.'),
    M('Quantas sílabas tem “worked”?', 'uma: uârkt', ['duas: uór-ked', 'três: uór-ke-di'], 'O -ed é só um T colado.', 'worked'),
    D('It was great', 'Foi ótimo'),
    G('___ you sleep well?', 'Você dormiu bem?', ['did'], 'Pergunta no passado: {did}.'),
    M('“Did you like it?” Você gostou. O que responde?', 'Yes, I did.', ['Yes, I liked it did.', 'Yes, I do.'], 'O ajudante volta na resposta: {did}.', 'Did you like it?'),
    D('I watched a movie last night', 'Assisti a um filme ontem à noite'),
    M('Quando a pessoa chegou?', 'Há dois dias', ['Daqui a dois dias', 'Às duas horas'], '{Ago} olha para trás.', 'She arrived two days ago.'),
    O('I used to work in an office', 'Eu trabalhava num escritório.', '{Used to} é costume que acabou.'),
    G('They ___ very nice to me.', 'Eles foram muito gentis comigo.', ['were'], 'Com {they}: {were}.'),
    M('Em qual o -ed soa como “id”?', 'wanted', ['worked', 'called'], 'Só depois de T ou D.'),
    M('“I realized it was late.” A pessoa…', 'percebeu que era tarde', ['realizou algo tarde', 'atrasou a realização'], '{Realize} é perceber.', 'I realized it was late.'),
    D('Did you sleep well', 'Você dormiu bem?'),
    O('We moved here last year', 'Mudamos para cá no ano passado.', '{Last year} no fim da frase.')
  ],
  conversa: { cena: 'A Maria quer saber como foi o seu dia de ontem e o que você fazia antes de se aposentar. Pergunte o mesmo a ela.', papel: 'You are a curious friend. Ask about yesterday (was/were, regular -ed verbs) and about what he used to do before he retired. Use mostly regular verbs yourself. Share short invented facts of your own past. If he uses a present verb for the past, correct it in "fix".', sug: ['It was great!', 'I watched a movie.', 'I used to work in an office.', 'Did you like it?'] },
  final: ['{I was}, {we were}. Regular: + {ed}, igual para todos.', 'O -ed cola na palavra: “uârkt”, e não “uórkedi”.', '{Did} já é passado: {I didn’t go}, {Did you go?}', '{Two days ago}: o {ago} fica no fim.'],
  tarefa: ['Escreva no caderno 5 frases sobre ontem, todas com -ed ou {was}.', 'Conte em voz alta, em 4 frases, no que você trabalhava: {I used to…}', 'Leia em voz alta, sem criar sílaba: {worked, watched, stopped, called, lived}.']
};
