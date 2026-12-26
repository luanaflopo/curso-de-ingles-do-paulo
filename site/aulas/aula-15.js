AULAS[15] = {
  resumo: 'Hoje o assunto é o que você mais gosta: vídeos, filmes e música. Você diz do que gosta, dá sua opinião e aprende as frases que todo canal do YouTube repete.',
  objetivos: ['Dizer do que gosta com -ing', 'Dar opinião com I think… because…', 'Concordar e discordar com educação', 'Entender frases comuns do YouTube'],
  blocos: [
    { t: 'Gosto de fazer', p: 'Depois de {like}, {love} e {hate}, a ação vem com **-ing**: {I like watching videos}. É o nosso “gosto de assistir”, sem o “de”.', cmp: [['Gosto de cozinhar.', 'I like cooking.'], ['Adoro viajar.', 'I love traveling.'], ['Detesto esperar.', 'I hate waiting.']],
      ex: [['I like watching videos.', 'Gosto de assistir a vídeos.', 'ái láik uótching vídiouz'], ['She loves dancing.', 'Ela adora dançar.', 'chi lâvz dénsing'], ['I don’t like waiting.', 'Não gosto de esperar.', 'ái dôunt láik uêiring']] },
    { t: 'Do que você gosta?', p: 'Duas perguntas puxam qualquer conversa sobre gosto: {What kind of…?} (que tipo de) e {What’s your favorite…?}',
      ex: [['What kind of music do you like?', 'De que tipo de música você gosta?', 'uát káind ov miúzic du iú láik'], ['What’s your favorite movie?', 'Qual é o seu filme favorito?', 'uáts iór fêivorit múvi'], ['I like funny movies.', 'Gosto de filmes engraçados.', 'ái láik fâni múviz']] },
    { t: 'Dar opinião', p: '{I think} abre a opinião e {because} dá o motivo. Um motivo curto já basta.', cmp: [['Acho bom porque é curto.', 'I think it’s good because it’s short.']],
      ex: [['I think it’s a great movie.', 'Acho que é um ótimo filme.', 'ái thínk its a grêit múvi'], ['It’s boring because it’s too long.', 'É chato porque é longo demais.', 'its bóring bicóz its tú lóng'], ['In my opinion, the book is better.', 'Na minha opinião, o livro é melhor.', 'in mai opínian, dâ búk iz béter']] },
    { t: 'Concordar', p: 'Para “eu também” com algo de que os dois gostam: {Me too!} Se a frase é negativa, troque: {Me neither}.', cmp: [['Adoro este canal! Eu também!', 'Me too!'], ['Não gosto de terror. Nem eu.', 'Me neither.']],
      ex: [['I agree with you.', 'Concordo com você.', 'ái agrí uíth iú'], ['Me too!', 'Eu também!', 'mi tú'], ['That’s true.', 'É verdade.', 'déts trú']] },
    { t: 'Discordar sem brigar', p: 'Um “não concordo” seco assusta. Amacie com {I’m not sure}, {Maybe, but…} ou {I see your point, but…}',
      ex: [['I’m not sure about that.', 'Não tenho tanta certeza disso.', 'áim nót chúr abáut dét'], ['Maybe, but I prefer the first one.', 'Talvez, mas prefiro o primeiro.', 'mêibi, bât ái prifâr dâ fârst uân'], ['I see your point, but I don’t agree.', 'Entendo seu ponto, mas não concordo.', 'ái sí iór póint, bât ái dôunt agrí']] },
    { t: 'Inglês do YouTube', p: 'Todo vídeo usa as mesmas frases. Reconhecendo estas, você já entende o começo e o fim.',
      ex: [['Welcome back to my channel!', 'Bem-vindos de volta ao meu canal!', 'uélcam bék tu mai tchénol'], ['Don’t forget to subscribe.', 'Não se esqueça de se inscrever.', 'dôunt forguét tu sâbscráib'], ['Leave a comment below.', 'Deixe um comentário abaixo.', 'lív a cóment bilôu'], ['Turn on the subtitles.', 'Ative as legendas.', 'târn on dâ sâbtáirolz'], ['See you in the next video!', 'Até o próximo vídeo!', 'sí iú in dâ nékst vídiou']] }
  ],
  pegadinhas: [
    ['novel', 'Não é novela, é **romance, livro**. Novela de TV é {soap opera}.'],
    ['comic', 'Não é comício, é **cômico** ou **gibi**. Comício é {rally}.'],
    ['I like to much', 'Cuidado: “gosto muito” é {I like it a lot}. {Too much} é demais, em excesso.'],
    ['I’m agree', 'De novo ele! {Agree} já é verbo: {I agree}.']
  ],
  dialogos: [
    { t: 'O que você anda vendo?', falas: [['Ben', 'What do you like watching on YouTube?', 'O que você gosta de ver no YouTube?'], ['Paulo', 'I like watching travel videos.', 'Gosto de ver vídeos de viagem.'], ['Ben', 'Me too! What’s your favorite channel?', 'Eu também! Qual é o seu canal favorito?'], ['Paulo', 'It’s about trains. I like it because the man speaks slowly.', 'É sobre trens. Gosto porque o homem fala devagar.'], ['Ben', 'Nice! Send me the link.', 'Legal! Me mande o link.']] },
    { t: 'Livro ou filme?', falas: [['Kate', 'Did you like the movie? I think it’s amazing!', 'Você gostou do filme? Acho incrível!'], ['Paulo', 'I’m not sure. It’s too long.', 'Não sei bem. É longo demais.'], ['Kate', 'But the music is beautiful.', 'Mas a música é linda.'], ['Paulo', 'That’s true. I love the music.', 'É verdade. Adoro a música.'], ['Kate', 'In my opinion, the book is better.', 'Na minha opinião, o livro é melhor.'], ['Paulo', 'I agree! Books are always better.', 'Concordo! Livros são sempre melhores.']] },
    { t: 'O começo de um vídeo (para um dia de treino)', falas: [['Host', 'Hello, everyone! Welcome back to my channel!', 'Olá, pessoal! Bem-vindos de volta ao meu canal!'], ['Host', 'Today, I’m going to show you my kitchen.', 'Hoje vou mostrar a minha cozinha.'], ['Host', 'Don’t forget to subscribe and leave a comment below.', 'Não se esqueçam de se inscrever e deixar um comentário abaixo.'], ['Host', 'OK, let’s start!', 'Certo, vamos começar!']] }
  ],
  ex: [
    G('I like ___ videos.', 'Gosto de assistir a vídeos. (watch)', ['watching', 'to watch'], 'Depois de {like}, a ação vem com -ing.'),
    M('“Adoro viajar” em inglês é…', 'I love traveling.', ['I love of travel.', 'I’m love traveling.'], 'Não traduza o “de”.'),
    L([['channel', 'canal'], ['subtitles', 'legendas'], ['boring', 'chato'], ['funny', 'engraçado'], ['subscribe', 'inscrever-se']]),
    G('I like it ___ it’s short.', 'Gosto porque é curto.', ['because'], '{Because} dá o motivo.'),
    O('What kind of music do you like', 'De que tipo de música você gosta?', '{What kind of…} é que tipo de.'),
    M('“I don’t like horror movies.” Você também não gosta. O que diz?', 'Me neither.', ['Me too.', 'Yes, I do.'], 'Frase negativa pede {Me neither}.', 'I don’t like horror movies.'),
    D('I agree with you', 'Concordo com você'),
    M('O que o apresentador pede?', 'Que você se inscreva', ['Que você ligue a legenda', 'Que você volte ao começo'], '{Subscribe} é se inscrever.', 'Don’t forget to subscribe.'),
    G('In my ___, the book is better.', 'Na minha opinião, o livro é melhor.', ['opinion'], '{In my opinion} abre uma opinião.'),
    M('Você discorda, mas quer ser gentil.', 'Maybe, but I prefer the first one.', ['You are wrong about the first one.', 'No, no, no. The first one.'], '{Maybe, but…} amacia.'),
    D('Welcome back to my channel', 'Bem-vindos de volta ao meu canal'),
    G('She loves ___.', 'Ela adora dançar. (dance)', ['dancing', 'to dance'], '{Dance} perde o E: {dancing}.'),
    M('A pessoa achou o filme…', 'chato', ['engraçado', 'curto'], '{Boring} é chato.', 'The movie is boring because it’s too long.'),
    O('I don’t like waiting', 'Não gosto de esperar.', '{Waiting} vem depois de {like}.'),
    M('“I’m reading a novel.” O que a pessoa está fazendo?', 'Lendo um romance', ['Vendo uma novela', 'Lendo uma notícia'], '{Novel} é romance, livro.', 'I’m reading a novel.'),
    M('“Gosto muito” é…', 'I like it a lot.', ['I like it too much.', 'I like very.'], '{Too much} é em excesso.'),
    O('Leave a comment below', 'Deixe um comentário abaixo.', '{Below} é abaixo.'),
    D('What’s your favorite movie', 'Qual é o seu filme favorito?')
  ],
  conversa: { cena: 'A Maria quer indicações do que assistir. Fale de um vídeo, filme ou música de que você gosta, diga por quê e pergunte o gosto dela.', papel: 'You love movies and videos and want recommendations. Ask what he likes watching and why. Give one opinion of your own that he can politely disagree with. Encourage because, me too, me neither, I think. Speak about genres and topics in general, not plots.', sug: ['I like watching travel videos.', 'I think it’s good because…', 'Me too!', 'Maybe, but I prefer…'] },
  final: ['Gostar de fazer: {I like watching}, {I love traveling}.', 'Opinião com motivo: {I think… because…}', 'Eu também: {Me too}. Nem eu: {Me neither}.', '{Novel} é romance e {comic} é gibi ou cômico.'],
  tarefa: ['Veja um vídeo em inglês e anote quais frases do YouTube você reconheceu.', 'Escreva no caderno um comentário de duas frases sobre ele: {I think… because…}', 'Diga em voz alta 3 coisas de que gosta e 1 que detesta, com -ing.']
};
