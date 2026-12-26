AULAS[9] = {
  resumo: 'Hoje você vai às compras: pergunta o preço, pede outro tamanho ou cor, compara dois produtos e paga do seu jeito.',
  objetivos: ['Perguntar preços', 'Comparar: cheaper, bigger, better', 'Falar cores e tamanhos', 'Pagar em dinheiro ou cartão'],
  blocos: [
    { t: 'Quanto custa?', p: '{How much is this?} para uma coisa e {How much are these?} para várias. Sapatos, óculos e calças são **sempre plural** em inglês.', cmp: [['Quanto custa esta camisa?', 'How much is this shirt?'], ['Quanto custam estes sapatos?', 'How much are these shoes?']],
      ex: [['How much is this hat?', 'Quanto custa este chapéu?', 'ráu mâtch iz dis rét'], ['How much are these glasses?', 'Quanto custam estes óculos?', 'ráu mâtch ar díz gléssiz']] },
    { t: 'Como se lê um preço', p: '$12.50 se lê {twelve fifty}, sem dizer “dollars” nem “cents”. E lembre: na maioria das lojas americanas, o imposto ({tax}) é somado **no caixa**.',
      ex: [['It’s twelve fifty.', 'São $12,50.', 'its tuélv fífti'], ['It’s twenty dollars plus tax.', 'São 20 dólares mais imposto.', 'its tuénti dólarz plâs téks']] },
    { t: 'Cores', p: 'A cor vem **antes** da coisa e não muda no plural: {a red shirt}, {red shirts}.', cmp: [['uma camisa vermelha', 'a red shirt'], ['sapatos pretos', 'black shoes']],
      ex: [['black and white', 'preto e branco', 'blék énd uáit'], ['blue', 'azul', 'blú'], ['green', 'verde', 'grín'], ['yellow', 'amarelo', 'iélou'], ['brown', 'marrom', 'bráun'], ['gray', 'cinza', 'grêi']] },
    { t: 'Tamanho e provador', p: 'Os tamanhos são {small}, {medium}, {large} e {extra large}. Experimentar roupa é {try on}.',
      ex: [['Do you have this in a large?', 'Você tem este em tamanho G?', 'du iú rév dis in a lárdj'], ['Can I try this on?', 'Posso experimentar?', 'kén ái trái dis on'], ['It’s too small.', 'É pequeno demais.', 'its tú smól'], ['It fits!', 'Serviu!', 'it fíts']] },
    { t: 'Comparar', p: 'Palavra curta ganha **-er** e depois vem {than} (do que). As irregulares mais usadas são {better} (melhor) e {worse} (pior).', cmp: [['Este é mais barato.', 'This one is cheaper.'], ['maior do que aquele', 'bigger than that one'], ['Este é melhor.', 'This one is better.']],
      ex: [['Do you have a cheaper one?', 'Você tem um mais barato?', 'du iú rév a tchíper uân'], ['The blue one is bigger.', 'O azul é maior.', 'dâ blú uân iz bíguer'], ['This is better than that.', 'Isto é melhor do que aquilo.', 'dis iz béter dén dét']] },
    { t: 'Na hora de pagar', p: 'A pergunta do caixa é {Cash or card?} Se não quiser levar, {I’m just looking} ou {No, thank you} resolvem com gentileza.',
      ex: [['Cash or card?', 'Dinheiro ou cartão?', 'késh or cárd'], ['Can I pay by card?', 'Posso pagar com cartão?', 'kén ái pêi bai cárd'], ['I’ll take it.', 'Vou levar.', 'áil têik it'], ['Can I have a receipt, please?', 'Pode me dar o recibo, por favor?', 'kén ái rév a rissít, plíz (o P é mudo)']] }
  ],
  pegadinhas: [
    ['fabric', 'Não é fábrica, é **tecido**. Fábrica é {factory}.'],
    ['costume', 'Não é costume, é **fantasia**. Costume é {habit}.'],
    ['more cheap', 'Tradução de “mais barato”. Com palavra curta, o natural é {cheaper}.'],
    ['large', 'No tamanho da roupa, {large} é **G, grande**, e não largo. Largo é {wide}.']
  ],
  dialogos: [
    { t: 'Na loja de roupas', falas: [['Clerk', 'Hi! Can I help you?', 'Oi! Posso ajudar?'], ['Paulo', 'Yes, please. How much is this shirt?', 'Sim, por favor. Quanto custa esta camisa?'], ['Clerk', 'It’s twenty-five dollars.', 'São 25 dólares.'], ['Paulo', 'Do you have it in blue?', 'Você tem em azul?'], ['Clerk', 'Sure. What size?', 'Claro. Que tamanho?'], ['Paulo', 'Large, please. Can I try it on?', 'G, por favor. Posso experimentar?']] },
    { t: 'Escolhendo entre dois', falas: [['Paulo', 'This hat is nice, but it’s expensive.', 'Este chapéu é bonito, mas é caro.'], ['Clerk', 'The brown one is cheaper.', 'O marrom é mais barato.'], ['Paulo', 'It’s better too! I’ll take it.', 'É melhor também! Vou levar.'], ['Clerk', 'Cash or card?', 'Dinheiro ou cartão?'], ['Paulo', 'Card, please. Can I have a receipt?', 'Cartão, por favor. Pode me dar o recibo?']] },
    { t: 'Só olhando (para um dia de treino)', falas: [['Clerk', 'Hello! Are you looking for something?', 'Olá! Está procurando alguma coisa?'], ['Paulo', 'No, thank you. I’m just looking.', 'Não, obrigado. Só estou olhando.'], ['Clerk', 'These shoes are on sale today.', 'Estes sapatos estão em promoção hoje.'], ['Paulo', 'Really? How much are they?', 'É mesmo? Quanto custam?']] }
  ],
  ex: [
    M('Você quer saber o preço destes sapatos. O que pergunta?', 'How much are these shoes?', ['How much is this shoes?', 'How many are these shoes?'], 'Sapatos são plural: {are these}.'),
    G('How ___ is this hat?', 'Quanto custa este chapéu?', ['much'], '{How much} pergunta o preço.'),
    L([['cheap', 'barato'], ['expensive', 'caro'], ['small', 'pequeno'], ['receipt', 'recibo'], ['size', 'tamanho']]),
    M('Que preço você ouviu?', '$12,50', ['$20,50', '$12,15'], '{Twelve fifty} é 12,50.', 'It’s twelve fifty.'),
    O('Can I try this on', 'Posso experimentar?', '{Try on} é experimentar roupa.'),
    G('This one is ___ than that one.', 'Este é mais barato do que aquele. (cheap)', ['cheaper'], 'Palavra curta + {er}.'),
    M('“Uma camisa vermelha” em inglês é…', 'a red shirt', ['a shirt red', 'a reds shirt'], 'A cor vem antes e não muda.'),
    D('How much is this shirt', 'Quanto custa esta camisa?'),
    M('O caixa pergunta “Cash or card?” Você quer usar o cartão.', 'Card, please.', ['Receipt, please.', 'Cash, please.'], '{Cash} é dinheiro vivo.', 'Cash or card?'),
    G('It’s too small. Do you have a ___?', 'É pequeno demais. Tem tamanho G?', ['large'], '{Large} é G.'),
    M('“This one is better.” A pessoa acha que este é…', 'melhor', ['maior', 'mais barato'], '{Better} é melhor; {bigger} é maior.', 'This one is better.'),
    D('I’ll take it', 'Vou levar', ['I will take it']),
    M('Você não quer comprar nada. O que diz ao vendedor?', 'I’m just looking.', ['I’ll take it.', 'It fits!'], '{I’m just looking} é “só estou olhando”.'),
    O('The blue one is bigger', 'O azul é maior.', '{One} evita repetir o nome da coisa.'),
    M('“This fabric is nice.” O que é bonito?', 'O tecido', ['A fábrica', 'A fantasia'], '{Fabric} é tecido.', 'This fabric is nice.'),
    G('Can I pay ___ card?', 'Posso pagar com cartão?', ['by', 'with'], '{Pay by card} ou {with a card}.'),
    M('A etiqueta diz $20 e o caixa cobra $21,60. O que é a diferença?', 'O imposto', ['A gorjeta', 'Um erro de troco'], 'O {tax} costuma ser somado no caixa.'),
    D('Do you have a cheaper one', 'Você tem um mais barato?')
  ],
  conversa: { cena: 'A Maria é vendedora numa loja de roupas. Peça um produto, pergunte o preço, compare dois e decida se leva.', papel: 'You are a cheerful clothing store clerk. Offer two items with different colors, sizes and prices so he can compare them (cheaper, bigger, better). Let him ask the price, ask to try it on, and pay. Never ask for card numbers.', sug: ['How much is this shirt?', 'Do you have a cheaper one?', 'Can I try it on?', 'I’ll take it.'] },
  final: ['Uma coisa: {How much is this?} Várias: {How much are these?}', 'Curta + er: {cheaper}, {bigger}. Irregular: {better}.', 'A cor vem antes: {a red shirt}.', '{Fabric} é tecido e {costume} é fantasia.'],
  tarefa: ['Abra o guarda-roupa e descreva 5 peças: {a blue shirt}, {black shoes}…', 'Compare 3 pares de coisas da casa: {This is bigger than that}.', 'Leia em voz alta 5 preços de um folheto, em inglês.']
};
