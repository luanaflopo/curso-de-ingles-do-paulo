AULAS[6] = {
  resumo: 'Hoje é dia de juntar tudo. Você revê as aulas 1 a 5, monta uma apresentação completa sobre você e faz o miniteste do módulo.',
  objetivos: ['Rever as aulas 1 a 5', 'Fazer uma apresentação completa sobre você', 'Manter uma conversa de primeiro encontro', 'Descobrir o que vale rever'],
  blocos: [
    { t: 'Chegar e sair', p: 'Da aula 1. Ao chegar à noite, {Good evening}. Ao ir embora, {Good night}. E {How are you?} pede resposta curta e a pergunta de volta.', cmp: [['Boa noite! (chegando)', 'Good evening!'], ['Boa noite! (saindo)', 'Good night!']],
      ex: [['Good evening! How are you?', 'Boa noite! Como vai?', 'gud ívnin! ráu ar iú'], ['I’m great, thank you. And you?', 'Estou ótimo, obrigado. E você?', 'áim grêit, thénk iú. énd iú']] },
    { t: 'Ser e estar', p: 'Da aula 2. {I’m}, {you’re}, {it’s}: o sujeito **nunca some**. Profissão pede {a} ou {an}, mas {retired} vai sem artigo.', cmp: [['É bonito!', 'It’s beautiful!'], ['Sou aposentado.', 'I’m retired.']],
      ex: [['I’m Paulo and I’m from Brazil.', 'Sou o Paulo e sou do Brasil.', 'áim paulo énd áim from brazíl'], ['I’m not from Portugal.', 'Não sou de Portugal.', 'áim nót from pórtchugal']] },
    { t: 'Números e letras', p: 'Da aula 3. Idade é com {to be}. No telefone, 6 é sempre {six}. A letra E é “í” e a letra I é “ái”.', cmp: [['Tenho 65 anos.', 'I’m sixty-five years old.'], ['Como se soletra?', 'How do you spell that?']],
      ex: [['It’s L, I, M, A.', 'É L, I, M, A.', 'its él, ái, ém, êi'], ['I’m in room sixteen.', 'Estou no quarto 16.', 'áim in rúm sikstín']] },
    { t: 'Quem é quem', p: 'Da aula 4. {His} é dele, {her} é dela. O dono vem na frente: {Ana’s phone}. Para apresentar, {This is…}', cmp: [['a casa da Ana', 'Ana’s house'], ['o amigo dele', 'his friend']],
      ex: [['This is my friend. His name is Ben.', 'Este é meu amigo. O nome dele é Ben.', 'dis iz mai frénd. hiz nêim iz ben'], ['They’re Ana’s neighbors.', 'Eles são vizinhos da Ana.', 'dér ánaz nêiborz']] },
    { t: 'Perguntar e não travar', p: 'Da aula 5. Com {to be}, inverta. Com os outros verbos, chame o {do}. Se não entender, peça para repetir e siga em frente.', cmp: [['De onde você é?', 'Where are you from?'], ['Onde você mora?', 'Where do you live?']],
      ex: [['Sorry, can you say that again?', 'Desculpe, pode dizer de novo?', 'sóri, kén iú sêi dét aguén'], ['Do you speak Portuguese?', 'Você fala português?', 'du iú spík pórtchuguiz']] },
    { t: 'A sua apresentação', p: 'Agora junte as peças. Ouça cada frase, **troque pelos seus dados** e diga tudo em sequência, sem pressa.',
      ex: [['Hello! My name is Paulo.', 'Olá! Meu nome é Paulo.'], ['I’m from Salvador, Brazil.', 'Sou de Salvador, Brasil.'], ['I’m retired.', 'Sou aposentado.'], ['I like music and videos.', 'Gosto de música e de vídeos.'], ['I’m learning English to travel.', 'Estou aprendendo inglês para viajar.'], ['Nice to meet you! And you?', 'Prazer! E você?']] }
  ],
  pegadinhas: [
    ['push e exit', '{Push} é **empurre** e {exit} é **saída**. Puxe é {pull}.'],
    ['college e library', '{College} é **faculdade** e {library} é **biblioteca**.'],
    ['parents e sensible', '{Parents} são **os pais** e {sensible} é **sensato**.'],
    ['actually e data', '{Actually} é **na verdade** e {data} são **dados**. A data do calendário é {date}.']
  ],
  dialogos: [
    { t: 'Primeiro encontro no hotel', falas: [['Woman', 'Good evening! Is this seat free?', 'Boa noite! Este lugar está livre?'], ['Paulo', 'Good evening! Yes, it is.', 'Boa noite! Está, sim.'], ['Woman', 'Thank you. I’m Kate. What’s your name?', 'Obrigada. Sou a Kate. Qual é o seu nome?'], ['Paulo', 'I’m Paulo. Nice to meet you! Where are you from?', 'Sou o Paulo. Prazer! De onde você é?'], ['Woman', 'I’m from Canada. Do you live here?', 'Sou do Canadá. Você mora aqui?'], ['Paulo', 'No, I don’t. I’m from Brazil. I’m on vacation.', 'Não. Sou do Brasil. Estou de férias.']] },
    { t: 'Trocando contato', falas: [['Woman', 'Do you have WhatsApp?', 'Você tem WhatsApp?'], ['Paulo', 'Yes, I do. My number is five, five, five, zero, one, six, six.', 'Tenho, sim. Meu número é 555-0166.'], ['Woman', 'Sorry, can you say that again?', 'Desculpe, pode dizer de novo?'], ['Paulo', 'Sure! Five, five, five, zero, one, six, six.', 'Claro! 555-0166.'], ['Woman', 'Got it. Good night, Paulo!', 'Anotado. Boa noite, Paulo!'], ['Paulo', 'Good night! See you tomorrow.', 'Boa noite! Até amanhã.']] },
    { t: 'A foto da viagem (para um dia de treino)', falas: [['Ana', 'Hi, Paulo! Nice photo! Who’s she?', 'Oi, Paulo! Bela foto! Quem é ela?'], ['Paulo', 'This is Kate. She’s from Canada.', 'Esta é a Kate. Ela é do Canadá.'], ['Ana', 'And who’s the man on the right?', 'E quem é o homem à direita?'], ['Paulo', 'He’s her brother. His name is Mark.', 'É o irmão dela. O nome dele é Mark.']] }
  ],
  ex: [
    M('Você chega ao restaurante à noite. O que diz?', 'Good evening!', ['Good night!', 'Goodbye!'], '{Good night} é só para ir embora.'),
    G('___ from Brazil.', 'Sou do Brasil. (forma curta)', ['I’m', 'I am'], 'O sujeito não some: {I’m from…}'),
    M('“Sou aposentado” em inglês é…', 'I’m retired.', ['I’m a retired.', 'Am retired.'], '{Retired} vai sem {a}, e o {I} é obrigatório.'),
    O('How do you spell that', 'Como se soletra isso?', 'Aprenda como um bloco.'),
    M('Que número você ouviu?', '16', ['6', '60'], '{sixteen} é 16, com força no final. {sixty} é 60.', 'sixteen'),
    M('“O amigo dela” em inglês é…', 'her friend', ['his friend', 'friend’s her'], 'A dona é ela: {her}.'),
    O('Where do you live', 'Onde você mora?', 'Com {live}, a pergunta precisa de {do}.'),
    M('“Do you speak English?” Você fala um pouco. O que responde?', 'Yes, I do. A little.', ['Yes, I am. A little.', 'Yes, I speak it is.'], 'A resposta curta repete o {do}.', 'Do you speak English?'),
    D('Nice to meet you', 'Prazer em conhecer você'),
    G('This is ___ phone. (Ana)', 'Este é o celular da Ana.', ['Ana’s'], 'O dono na frente, com {’s}.'),
    M('Você não entendeu a pergunta. O que diz?', 'Sorry, can you say that again?', ['Yes, thank you. Goodbye!', 'How? How? How?'], 'Peça para repetir e siga em frente.'),
    D('Where are you from', 'De onde você é?'),
    L([['parents', 'pais'], ['library', 'biblioteca'], ['college', 'faculdade'], ['exit', 'saída'], ['actually', 'na verdade']]),
    M('“Eu tenho 65 anos” em inglês é…', 'I’m sixty-five years old.', ['I have sixty-five years.', 'I’m with sixty-five years.'], 'Idade usa {to be}.'),
    G('___ is my friend Ben.', 'Este é meu amigo Ben. (apresentando)', ['this'], '{This is…} apresenta homem ou mulher.'),
    M('O que a pessoa quer saber?', 'Quem é o homem', ['Onde está o homem', 'Como está o homem'], '{Who} é quem.', 'Who is the man?'),
    O('They’re from Canada', 'Eles são do Canadá.', '{They} serve para eles e elas.'),
    D('I don’t understand', 'Não entendi'),
    G('Good ___! See you tomorrow.', 'Boa noite! Até amanhã.', ['night'], 'É despedida: {Good night}.'),
    M('Qual está correta?', 'It’s beautiful here!', ['Is beautiful here!', 'Here beautiful is!'], 'Sem {it}, a frase fica sem sujeito.')
  ],
  conversa: { cena: 'Primeiro encontro: a Maria se senta à sua mesa no café do hotel. Cumprimente, apresente-se, faça duas perguntas e se despeça.', papel: 'You sit at the student’s table in a hotel café. This is a review of the first module: greetings, name, country, job or retired, family or friends, do you…? questions, goodbye. Let him ask you at least two questions. After about six exchanges, say goodbye warmly and tell him one thing he did well.', sug: ['Good evening! I’m Paulo.', 'I’m from Brazil. And you?', 'Do you like the hotel?', 'Nice to meet you! Good night!'] },
  final: ['O sujeito nunca some: {I’m}, {it’s}, {they’re}.', 'Idade é com {to be}: {I’m sixty-five}.', 'O dono vem na frente: {Ana’s phone}.', 'Pergunta com outros verbos leva {do}. Se não entender, peça para repetir.'],
  tarefa: ['Grave no celular a sua apresentação completa, com 6 frases. Guarde: você vai comparar no fim do curso.', 'Escreva no caderno os 3 exercícios que mais deram trabalho.', 'Reveja a aula que deu mais erros antes de começar o módulo 2.']
};
