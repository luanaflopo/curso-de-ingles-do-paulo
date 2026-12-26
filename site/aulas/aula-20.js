AULAS[20] = {
  resumo: 'Hoje você aprende a dizer o que está sentindo, a pedir ajuda na farmácia e a chamar socorro. São frases que a gente torce para não usar, mas precisa ter prontas.',
  objetivos: ['Falar as partes do corpo', 'Dizer o que dói', 'Dar conselho com should e have to', 'Ir à farmácia e pedir socorro'],
  blocos: [
    { t: 'O corpo', p: 'Em inglês o corpo tem dono: **minha** cabeça, e não “a” cabeça. Diga sempre {my}. O plural de {foot} é {feet} e o de {tooth} é {teeth}.', cmp: [['Machuquei a perna.', 'I hurt my leg.'], ['um pé, dois pés', 'one foot → two feet']],
      ex: [['head', 'cabeça', 'réd'], ['stomach', 'estômago, barriga', 'stâmak'], ['back', 'costas', 'bék'], ['arm and leg', 'braço e perna', 'árm énd lég'], ['knee', 'joelho', 'ní (o K é mudo)'], ['throat', 'garganta', 'thrôut']] },
    { t: 'O que você tem', p: 'Dor mais comum: **parte do corpo + ache**. Para o resto, {My … hurts}. Com um, {hurts}; com dois, {hurt}.', cmp: [['Estou com dor de cabeça.', 'I have a headache.'], ['Minhas costas doem.', 'My back hurts.'], ['Meus pés doem.', 'My feet hurt.']],
      ex: [['I have a headache.', 'Estou com dor de cabeça.', 'ái rév a rédêik'], ['I have a fever.', 'Estou com febre.', 'ái rév a fíver'], ['My knee hurts.', 'Meu joelho dói.', 'mai ní rârts'], ['I feel dizzy.', 'Estou tonto.', 'ái fíl dízi']] },
    { t: 'Na farmácia', p: 'Fale com o farmacêutico, o {pharmacist}. Diga o sintoma, sua alergia e os remédios que já toma. Ele orienta o que pode ou não.', cmp: [['algo para…', 'something for…'], ['receita médica', 'prescription']],
      ex: [['Do you have something for a cough?', 'Você tem algo para tosse?', 'du iú rév sâmthing for a cóf'], ['I’m allergic to penicillin.', 'Sou alérgico a penicilina.', 'áim alârdjic tu penissílin'], ['I take this medicine every day.', 'Tomo este remédio todo dia.', 'ái têik dis médissin évri dêi'], ['Do I need a prescription?', 'Preciso de receita?', 'du ái níd a priscrípchân']] },
    { t: 'Conselho e obrigação', p: '{Should} é conselho: “deveria”. {Have to} é obrigação: “ter que”. {Should} não leva {to} depois.', cmp: [['Você deveria descansar.', 'You should rest.'], ['Tenho que ir ao médico.', 'I have to see a doctor.'], ['Não precisa se preocupar.', 'You don’t have to worry.']],
      ex: [['You should drink water.', 'Você deveria beber água.', 'iú chúd drínk uórer'], ['I have to go to the hospital.', 'Tenho que ir ao hospital.', 'ái rév tu gôu tu dâ róspital']] },
    { t: 'Pedir socorro', p: 'Nos Estados Unidos e no Canadá, o número de emergência é **911**. Diga três coisas: **o que houve, onde você está e quem precisa de ajuda**. Em outro país, pergunte o número assim que chegar.', cmp: [['Socorro!', 'Help!'], ['É uma emergência.', 'It’s an emergency.']],
      ex: [['I need a doctor, please.', 'Preciso de um médico, por favor.', 'ái níd a dóctor, plíz'], ['Please call an ambulance.', 'Por favor, chame uma ambulância.', 'plíz cól en émbiulans'], ['My friend can’t breathe.', 'Meu amigo não consegue respirar.', 'mai frénd ként brídh'], ['We’re at the Park Hotel.', 'Estamos no Park Hotel.', 'uír ét dâ párk routél']] },
    { t: 'No médico', p: 'As perguntas de sempre: onde dói, desde quando e o quanto. Se não entender, peça: {Is there an interpreter?}, um intérprete.',
      ex: [['Where does it hurt?', 'Onde dói?', 'uér dâz it rârt'], ['It started two days ago.', 'Começou há dois dias.', 'it stárted tú dêiz agôu'], ['Is there an interpreter?', 'Tem um intérprete?', 'iz dér en intârpriter']] }
  ],
  pegadinhas: [
    ['injury', 'Não é injúria, é **ferimento, lesão**. Injúria, ofensa, é {insult}.'],
    ['intoxicated', 'Muito cuidado: quer dizer **embriagado**. Intoxicação alimentar é {food poisoning}.'],
    ['constipated', 'Não é resfriado, é **com prisão de ventre**. Resfriado é {I have a cold}.'],
    ['I have pain of head', 'Tradução palavra por palavra. O natural é {I have a headache}.']
  ],
  dialogos: [
    { t: 'Na farmácia', falas: [['Pharmacist', 'Hi! How can I help you?', 'Oi! Como posso ajudar?'], ['Paulo', 'I have a headache. Do you have something for it?', 'Estou com dor de cabeça. Tem algo para isso?'], ['Pharmacist', 'Are you allergic to any medicine?', 'Você é alérgico a algum remédio?'], ['Paulo', 'No, but I take this medicine every day.', 'Não, mas tomo este remédio todo dia.'], ['Pharmacist', 'Let me check. OK, this one is safe with it.', 'Deixe eu conferir. Certo, este é seguro com ele.'], ['Paulo', 'Could you write down the instructions?', 'Poderia escrever as instruções?']] },
    { t: 'Ligando para o 911', falas: [['Operator', '911. What’s your emergency?', '911. Qual é a emergência?'], ['Paulo', 'My friend fell. He can’t walk.', 'Meu amigo caiu. Não consegue andar.'], ['Operator', 'Where are you?', 'Onde vocês estão?'], ['Paulo', 'At the Park Hotel, on Main Street.', 'No Park Hotel, na Main Street.'], ['Operator', 'Help is on the way. Stay on the line.', 'A ajuda está a caminho. Fique na linha.']] },
    { t: 'Conselho de amiga (para um dia de treino)', falas: [['Ana', 'You look tired, Paulo. Are you OK?', 'Você parece cansado, Paulo. Está bem?'], ['Paulo', 'My back hurts. It started yesterday.', 'Minhas costas doem. Começou ontem.'], ['Ana', 'You should rest. And you should see a doctor.', 'Você deveria descansar. E deveria ir ao médico.'], ['Paulo', 'You’re right. I have an appointment tomorrow.', 'Tem razão. Tenho consulta amanhã.']] }
  ],
  ex: [
    M('“Estou com dor de cabeça” em inglês é…', 'I have a headache.', ['I have a pain head.', 'I’m with headache.'], '{Head} + {ache}, com {I have a}.'),
    L([['head', 'cabeça'], ['back', 'costas'], ['knee', 'joelho'], ['throat', 'garganta'], ['stomach', 'barriga']]),
    G('My feet ___.', 'Meus pés doem.', ['hurt'], 'Dois pés: {hurt}, sem S.'),
    G('You ___ drink water.', 'Você deveria beber água.', ['should'], '{Should} é conselho.'),
    M('O que a pessoa sente?', 'Tontura', ['Febre', 'Dor nas costas'], '{Dizzy} é tonto.', 'I feel dizzy.'),
    O('Please call an ambulance', 'Por favor, chame uma ambulância.', '{Call} é chamar e ligar.'),
    M('Emergência nos Estados Unidos. Para que número você liga?', '911', ['192', '190'], '192 e 190 são do Brasil.'),
    G('I’m allergic ___ penicillin.', 'Sou alérgico a penicilina.', ['to'], '{Allergic to}.'),
    D('I need a doctor', 'Preciso de um médico', ['I need a doctor please']),
    M('Onde dói?', 'No joelho', ['Na garganta', 'Na cabeça'], '{Knee}: o K é mudo.', 'My knee hurts.'),
    G('I ___ to go to the hospital.', 'Tenho que ir ao hospital.', ['have', 'need'], '{Have to} é ter que.'),
    M('“He is intoxicated.” Ele está…', 'embriagado', ['com intoxicação alimentar', 'com alergia'], 'Intoxicação alimentar é {food poisoning}.', 'He is intoxicated.'),
    O('It started two days ago', 'Começou há dois dias.', '{Ago} vem depois do tempo.'),
    D('My back hurts', 'Minhas costas doem'),
    M('O atendente do 911 pergunta “Where are you?”. Você responde…', 'At the Park Hotel.', ['I’m fine, thanks.', 'I’m from Brazil.'], 'Ele precisa saber o lugar para mandar ajuda.', 'Where are you?'),
    G('Do you have something ___ a cough?', 'Você tem algo para tosse?', ['for'], '{Something for…} é algo para.'),
    M('“You don’t have to worry.” Isso quer dizer que você…', 'não precisa se preocupar', ['não pode se preocupar', 'tem que se preocupar'], '{Don’t have to} é não precisar.', 'You don’t have to worry.'),
    D('I have a fever', 'Estou com febre')
  ],
  conversa: { cena: 'A Maria é farmacêutica. Conte um sintoma inventado, diga se tem alergia e entenda a orientação dela.', papel: 'You are a pharmacist in a language role-play. Ask what the problem is, since when, and about allergies and daily medicine (he should invent it; tell him this is only practice). Never recommend a specific medicine, dose or treatment: say "ask a doctor" when needed. If he seems to describe a real health problem, stop the role-play and, in Portuguese, tell him to see a doctor or call emergency services.', sug: ['I have a headache.', 'It started yesterday.', 'I’m allergic to…', 'Could you write it down?'] },
  final: ['{I have a headache}. {My knee hurts}. {I feel dizzy}.', 'Conselho: {you should rest}. Obrigação: {I have to go}.', 'Socorro: o que houve, onde e quem. Nos Estados Unidos, 911.', '{Intoxicated} é embriagado e {injury} é ferimento.'],
  tarefa: ['Escreva em inglês, num papel para a carteira: suas alergias, os remédios que toma e um contato.', 'Aponte e diga 8 partes do corpo, sempre com {my}.', 'Repita 5 vezes, com voz firme: {I need a doctor. We’re at the hotel.}']
};
