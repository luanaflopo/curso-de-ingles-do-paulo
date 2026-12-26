AULAS[17] = {
  resumo: 'Hoje você puxa a conversa mais fácil do mundo, a do tempo, e aprende a dizer o que está acontecendo agora. De quebra, entende Fahrenheit antes de sair sem casaco.',
  objetivos: ['Falar do tempo', 'Dizer o que está acontecendo agora', 'Saber quando usar I wear e I’m wearing', 'Entender Celsius e Fahrenheit'],
  blocos: [
    { t: 'Como está o tempo?', p: 'O tempo sempre usa {it}: {It’s hot}. Em português dizemos “está calor”, sem ninguém na frente. Em inglês, o {it} é obrigatório.', cmp: [['Está calor.', 'It’s hot.'], ['Está ventando.', 'It’s windy.'], ['Está nublado.', 'It’s cloudy.']],
      ex: [['What’s the weather like?', 'Como está o tempo?', 'uáts dâ uéder láik'], ['It’s sunny and warm.', 'Está sol e agradável.', 'its sâni énd uórm'], ['It’s cold and rainy.', 'Está frio e chuvoso.', 'its côuld énd rêini'], ['It’s snowing!', 'Está nevando!', 'its snôuing']] },
    { t: 'Acontecendo agora', p: 'O nosso “estou fazendo” é igualzinho: {to be} + verbo com **-ing**. O erro comum é esquecer o {to be}.', cmp: [['Estou falando.', 'I’m talking.'], ['Ela está dormindo.', 'She’s sleeping.'], ['Está chovendo.', 'It’s raining.']],
      ex: [['It’s raining now.', 'Está chovendo agora.', 'its rêining náu'], ['I’m waiting for the bus.', 'Estou esperando o ônibus.', 'áim uêiring for dâ bâs'], ['What are you doing?', 'O que você está fazendo?', 'uát ar iú dúing']] },
    { t: 'Sempre ou agora?', p: 'Aqui o inglês é mais rígido que o português. Hábito: {I wear}. Agora: {I’m wearing}. “Uso óculos” é hábito; “estou de óculos” é agora.', cmp: [['Uso óculos (sempre).', 'I wear glasses.'], ['Estou de casaco (agora).', 'I’m wearing a coat.']],
      ex: [['I usually wear shorts.', 'Geralmente uso bermuda.', 'ái iújuali uér chórts'], ['Today I’m wearing a coat.', 'Hoje estou de casaco.', 'tudêi áim uéring a côut']] },
    { t: 'Roupas', p: 'Calça, bermuda e óculos são **plural** em inglês: {these pants}. {Jacket} é a jaqueta e {coat}, o casaco pesado.',
      ex: [['a shirt', 'uma camisa', 'a chârt'], ['pants', 'calça', 'pénts'], ['a sweater', 'um suéter', 'a suéter'], ['gloves and a scarf', 'luvas e um cachecol', 'glâvz énd a scárf'], ['boots', 'botas', 'búts']] },
    { t: 'Fahrenheit sem conta', p: 'Os Estados Unidos usam Fahrenheit. Não faça conta: guarde quatro pontos.', cmp: [['0 °C, congela', '32 °F'], ['10 °C, frio', '50 °F'], ['20 °C, agradável', '68 °F'], ['30 °C, calor', '86 °F']],
      ex: [['It’s fifty degrees.', 'Está fazendo 50 graus (10 °C).', 'its fífti digríz'], ['Bring a jacket.', 'Leve uma jaqueta.', 'bríng a djéket']] },
    { t: 'Puxar conversa', p: 'Com um desconhecido, comece pelo tempo e termine com {isn’t it?}, o nosso “né?”.', cmp: [['Dia bonito, né?', 'Nice day, isn’t it?'], ['Está frio, né?', 'It’s cold, isn’t it?']],
      ex: [['Nice day, isn’t it?', 'Dia bonito, né?', 'náis dêi, ízant it'], ['I love this weather.', 'Adoro este tempo.', 'ái lâv dis uéder'], ['It’s hotter in my city.', 'Na minha cidade é mais quente.', 'its róter in mai síri']] }
  ],
  pegadinhas: [
    ['collar', 'Não é colar, é **gola** ou **coleira**. Colar é {necklace}.'],
    ['legend', 'Não é legenda de filme, é **lenda**. Legenda é {subtitles}.'],
    ['I raining', 'Quem chove é o tempo, e com {to be}: {It’s raining}.'],
    ['I have cold', 'Frio, calor e fome usam {to be}: {I’m cold}, {I’m hot}.']
  ],
  dialogos: [
    { t: 'No ponto de ônibus', falas: [['Woman', 'It’s cold today, isn’t it?', 'Está frio hoje, né?'], ['Paulo', 'Yes, it is! I’m from Brazil. I’m wearing two sweaters!', 'Está, sim! Sou do Brasil. Estou com dois suéteres!'], ['Woman', 'Oh! What’s the weather like in Brazil now?', 'Ah! Como está o tempo no Brasil agora?'], ['Paulo', 'It’s hot and sunny in my city.', 'Está quente e ensolarado na minha cidade.'], ['Woman', 'Lucky you! Look, the bus is coming.', 'Que sorte! Olhe, o ônibus está vindo.']] },
    { t: 'Chamada de vídeo', falas: [['Ana', 'Hi, Paulo! What are you doing?', 'Oi, Paulo! O que você está fazendo?'], ['Paulo', 'I’m making coffee. It’s raining here.', 'Estou fazendo café. Está chovendo aqui.'], ['Ana', 'Really? It’s sunny here. I’m sitting in the backyard.', 'Sério? Aqui está sol. Estou sentada no quintal.'], ['Paulo', 'Send me some sun, please!', 'Me mande um pouco de sol, por favor!']] },
    { t: 'O que levar na mala (para um dia de treino)', falas: [['Paulo', 'What’s the weather like in New York in January?', 'Como é o tempo em Nova York em janeiro?'], ['Ben', 'It’s very cold. Thirty degrees.', 'Muito frio. Trinta graus.'], ['Paulo', 'Thirty? That’s hot!', 'Trinta? Isso é calor!'], ['Ben', 'Thirty Fahrenheit, my friend. It snows!', 'Trinta Fahrenheit, meu amigo. Neva!'], ['Paulo', 'Oh no. I need a coat.', 'Ai, ai. Preciso de um casaco.']] }
  ],
  ex: [
    G('___ hot today.', 'Está calor hoje. (forma curta)', ['It’s', 'It is'], 'O tempo sempre pede {it}.'),
    M('“Está chovendo” em inglês é…', 'It’s raining.', ['Is raining.', 'It raining.'], '{It} + {is} + -ing.'),
    L([['sunny', 'ensolarado'], ['cloudy', 'nublado'], ['windy', 'com vento'], ['coat', 'casaco'], ['gloves', 'luvas']]),
    G('I’m ___ for the bus.', 'Estou esperando o ônibus. (wait)', ['waiting'], 'Agora: {to be} + -ing.'),
    M('O que a pessoa está fazendo agora?', 'Café', ['Compras', 'Uma caminhada'], '{I’m making coffee}.', 'I’m making coffee.'),
    M('Um hábito: “Uso óculos.”', 'I wear glasses.', ['I’m wearing glasses.', 'I wearing glasses.'], 'Hábito é o presente simples.'),
    O('What’s the weather like', 'Como está o tempo?', 'Aprenda como um bloco.'),
    G('Today I’m ___ a coat.', 'Hoje estou de casaco. (wear)', ['wearing'], 'Agora, hoje: {I’m wearing}.'),
    D('It’s raining now', 'Está chovendo agora'),
    M('O aplicativo americano marca 50 °F. O que você leva?', 'Uma jaqueta', ['Uma bermuda', 'Um ventilador'], '50 °F são 10 °C: frio.'),
    O('What are you doing', 'O que você está fazendo?', '{Are} vem antes de {you}.'),
    M('Como está o tempo?', 'Frio e com vento', ['Frio e com neve', 'Quente e com vento'], '{Windy} é com vento.', 'It’s cold and windy today.'),
    G('Nice day, ___ it?', 'Dia bonito, né?', ['isn’t'], '{Isn’t it?} é o nosso “né?”.'),
    D('I’m waiting for the bus', 'Estou esperando o ônibus'),
    M('Um americano diz que está fazendo 86 graus. Está…', 'calor', ['congelando', 'agradável, com brisa'], '86 °F são 30 °C.'),
    M('“Turn on the subtitles.” O que ligar?', 'As legendas', ['As luzes', 'O aquecedor'], 'Legenda é {subtitles}; {legend} é lenda.', 'Turn on the subtitles.'),
    O('She is wearing a red scarf', 'Ela está usando um cachecol vermelho.', 'A cor vem antes da roupa.'),
    G('I ___ cold.', 'Estou com frio.', ['am', '’m'], 'Frio e calor usam {to be}.')
  ],
  conversa: { cena: 'Chamada de vídeo com a Maria. Diga como está o tempo, o que você está fazendo e o que está vestindo. Pergunte o mesmo a ela.', papel: 'You are on a friendly video call from a cold city. Ask about the weather, what he is doing right now, and what he usually wears there. Contrast now (I’m wearing) and habit (I usually wear). Keep the clothing questions simple and about the weather. Mention a temperature in Fahrenheit and see if he asks about it.', sug: ['It’s hot and sunny here.', 'What’s the weather like there?', 'I’m drinking coffee.', 'I usually wear shorts.'] },
  final: ['Tempo pede {it}: {It’s hot}, {It’s raining}.', 'Agora: {I’m waiting}. Sempre: {I wait}.', '32 °F congela, 68 °F é agradável, 86 °F é calor.', '{Collar} é gola e {legend} é lenda.'],
  tarefa: ['Diga em inglês como está o tempo agora e o que você está fazendo.', 'Mude a previsão do celular para inglês por um dia, ou busque {weather today}.', 'Escreva no caderno 3 hábitos com {I usually wear…} e 1 frase com {Today I’m wearing…}']
};
