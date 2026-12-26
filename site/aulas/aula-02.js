AULAS[2] = {
  resumo: 'Hoje você se apresenta: nome, cidade, país e profissão. Tudo isso com um único verbo, o to be, que é “ser” e “estar” ao mesmo tempo.',
  objetivos: ['Dizer seu nome e de onde você é', 'Usar I’m, you’re e it’s', 'Fazer e responder perguntas com Are you…?', 'Dizer sua profissão'],
  blocos: [
    { t: 'Um verbo que vale por dois', p: 'O verbo {to be} é “ser” **e** “estar”. Quem ouve entende pelo contexto.', cmp: [['Eu sou brasileiro.', 'I am Brazilian.'], ['Eu estou cansado.', 'I am tired.']],
      ex: [['I am', 'eu sou / eu estou', 'ái ém'], ['you are', 'você é / você está', 'iú ar'], ['it is', 'isso é / está', 'it iz']] },
    { t: 'A forma curta', p: 'Na fala, quase todo mundo junta as palavras. O apóstrofo mostra onde uma letra sumiu.', cmp: [['I am', 'I’m'], ['You are', 'You’re'], ['It is', 'It’s']],
      ex: [['I’m Paulo.', 'Eu sou o Paulo.', 'áim paulo'], ['You’re early!', 'Você chegou cedo!', 'iór ârli'], ['It’s late.', 'Está tarde.', 'its lêit']] },
    { t: 'O sujeito nunca some', p: 'Em português dizemos “sou de Salvador” sem o “eu”. Em inglês, **sempre** precisa de alguém na frente do verbo. Quando não há ninguém, entra o {it}.', cmp: [['Sou do Brasil.', 'I’m from Brazil.'], ['É bonito!', 'It’s beautiful!']],
      ex: [['It’s beautiful!', 'É bonito!', 'its biútiful']] },
    { t: 'Meu nome e meu lugar', p: '{From} indica origem. País, cidade e nacionalidade levam **letra maiúscula**. E Brazil se escreve com Z.',
      ex: [['My name is Paulo.', 'Meu nome é Paulo.', 'mai nêim iz paulo'], ['I’m from Salvador, Brazil.', 'Sou de Salvador, Brasil.', 'áim from salvador, brazíl'], ['I’m Brazilian.', 'Sou brasileiro.', 'áim brazílian']] },
    { t: 'Perguntar é inverter', p: 'Em português só mudamos a entonação. Em inglês, o verbo **pula para a frente**.', cmp: [['Você é do Brasil.', 'You are from Brazil.'], ['Você é do Brasil?', 'Are you from Brazil?']],
      ex: [['Are you from Brazil?', 'Você é do Brasil?', 'ar iú from brazíl'], ['Yes, I am.', 'Sim, sou.', 'iés, ái ém'], ['No, I’m not.', 'Não, não sou.', 'nôu, áim nót'], ['Where are you from?', 'De onde você é?', 'uér ar iú from']] },
    { t: 'Dizer “não”', p: 'O {not} vem **depois** do verbo, ao contrário do nosso “não”.', cmp: [['Eu não sou americano.', 'I’m not American.'], ['Eu não estou cansado.', 'I’m not tired.']],
      ex: [['I’m not tired.', 'Não estou cansado.', 'áim nót táierd']] },
    { t: 'Profissão pede “a”', p: 'Dizemos “sou professor”, sem artigo. Em inglês, ele é obrigatório: {a} antes de som de consoante, {an} antes de som de vogal.', cmp: [['Sou professor.', 'I’m a teacher.'], ['Sou engenheiro.', 'I’m an engineer.']],
      ex: [['I’m a teacher.', 'Sou professor.', 'áim a títcher'], ['I’m an engineer.', 'Sou engenheiro.', 'áim an endjinír'], ['I’m a public employee.', 'Sou servidor público.', 'áim a pâblic emplóii'], ['I’m a student.', 'Sou estudante.', 'áim a stúdent']] },
    { t: 'Aposentado: sem “a”', p: '{Retired} é um estado, não uma profissão. Por isso vai **sem** artigo, como {tired}.', cmp: [['Sou aposentado.', 'I’m retired.'], ['Sou professor aposentado.', 'I’m a retired teacher.']],
      ex: [['I’m retired.', 'Sou aposentado.', 'áim ritáierd']] }
  ],
  pegadinhas: [
    ['college', 'Não é colégio, é **faculdade**. Colégio é {school} ou {high school}.'],
    ['educated', 'Não é educado, é **instruído, com estudo**. Pessoa educada é {polite}.'],
    ['I’m agree', 'Tradução direta de “estou de acordo”. O certo é {I agree}, sem o am.'],
    ['Is beautiful', 'Falta o sujeito! Diga {It’s beautiful}.']
  ],
  dialogos: [
    { t: 'Num passeio guiado', falas: [['Tom', 'Hi! I’m Tom. What’s your name?', 'Oi! Eu sou o Tom. Qual é o seu nome?'], ['Paulo', 'My name is Paulo. Nice to meet you!', 'Meu nome é Paulo. Prazer!'], ['Tom', 'Nice to meet you too. Where are you from?', 'O prazer é meu. De onde você é?'], ['Paulo', 'I’m from Brazil. And you? Are you American?', 'Sou do Brasil. E você? É americano?'], ['Tom', 'No, I’m not. I’m from Ireland.', 'Não, não sou. Sou da Irlanda.']] },
    { t: 'No café', falas: [['Woman', 'Are you a student?', 'Você é estudante?'], ['Paulo', 'No, I’m not. I’m retired. And you?', 'Não, não sou. Sou aposentado. E você?'], ['Woman', 'I’m an engineer. Are you here on vacation?', 'Sou engenheira. Você está aqui de férias?'], ['Paulo', 'Yes, I am. It’s beautiful here!', 'Estou, sim. É lindo aqui!']] },
    { t: 'Num grupo de WhatsApp (para um dia de treino)', falas: [['Ben', 'Hi, everyone! I’m Ben, from Chicago.', 'Oi, gente! Eu sou o Ben, de Chicago.'], ['Paulo', 'Hi, Ben! I’m Paulo. I’m from Brazil.', 'Oi, Ben! Eu sou o Paulo. Sou do Brasil.'], ['Ben', 'Nice to meet you! Are you a teacher?', 'Prazer! Você é professor?'], ['Paulo', 'No, I’m not. I’m retired.', 'Não, não sou. Sou aposentado.']] }
  ],
  ex: [
    M('“Eu estou cansado” em inglês é…', 'I’m tired.', ['I have tired.', 'Am tired.'], '{To be} serve para “estar”, e o sujeito {I} é obrigatório.'),
    G('I ___ from Brazil.', 'Eu sou do Brasil.', ['am'], 'Com {I}, o verbo é {am}.'),
    G('My name ___ Paulo.', 'Meu nome é Paulo.', ['is'], '{My name} é uma coisa só, como {it}: usa {is}.'),
    M('Como fica a forma curta de “you are”?', 'you’re', ['your', 'you’s'], '{you’re} é “você é”. {your} é “seu, sua”. O som é quase igual.'),
    L([['I’m from…', 'Eu sou de…'], ['My name is…', 'Meu nome é…'], ['Are you…?', 'Você é…?'], ['I’m not…', 'Eu não sou…'], ['It’s…', 'Isso é…']]),
    O('Where are you from', 'De onde você é?', 'Na pergunta, {are} vem antes de {you}.'),
    M('Qual está correta?', 'It’s beautiful!', ['Is beautiful!', 'Beautiful it’s!'], 'Em inglês o sujeito não some.'),
    G('___ you from Ireland?', 'Você é da Irlanda?', ['are'], 'Para perguntar, o verbo vai para a frente.'),
    D('I’m from Brazil', 'Sou do Brasil'),
    M('Alguém pergunta: “Are you American?” Você não é. O que responde?', 'No, I’m not.', ['No, I not.', 'No, I don’t am.'], 'O {not} vem logo depois do verbo.', 'Are you American?'),
    G('I’m ___ engineer.', 'Sou engenheiro.', ['an'], '{an} vem antes de som de vogal: {an engineer}.'),
    O('I’m a teacher', 'Sou professor.', 'Profissão sempre com {a} ou {an}.'),
    M('“She is at college.” Onde ela está?', 'Na faculdade', ['No colégio', 'No colega'], '{college} é faculdade. Colégio é {school}.', 'She is at college.'),
    D('Nice to meet you', 'Prazer em conhecer você'),
    O('I’m not from Ireland', 'Não sou da Irlanda.', '{I’m not} vem primeiro, depois a origem.'),
    M('“He is very educated.” Isso quer dizer que ele…', 'estudou bastante', ['é muito gentil', 'é professor'], '{educated} fala de estudo. Gentil e educado é {polite}.', 'He is very educated.'),
    D('What’s your name', 'Qual é o seu nome?'),
    M('“Sou aposentado” em inglês é…', 'I’m retired.', ['I’m a retired.', 'I have retired.'], '{Retired} é um estado, como {tired}: sem {a}.'),
    D('I’m retired', 'Sou aposentado')
  ],
  conversa: { cena: 'Você conhece a Maria num passeio guiado. Diga seu nome, de onde é e o que faz. Pergunte o mesmo a ela.', papel: 'You meet the student on a guided walking tour. Practice: name, country, city, job, are you…?, yes I am, no I’m not.', sug: ['Hi! My name is …', 'I’m from Salvador, Brazil.', 'I’m retired.', 'Where are you from?'] },
  final: ['{I’m}, {you’re} e {it’s} valem para “ser” e para “estar”.', 'O sujeito nunca some: {It’s beautiful}.', 'Para perguntar, inverta: {You are} vira {Are you…?}', 'Profissão com {a} ou {an}: {I’m a teacher}.'],
  tarefa: ['Escreva no caderno 5 frases sobre você: nome, cidade, país, profissão e como está hoje.', 'Leia as 5 em voz alta e ouça de novo os exemplos da aula para comparar.', 'Transforme duas delas em perguntas para outra pessoa.']
};
