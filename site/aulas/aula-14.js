AULAS[14] = {
  resumo: 'Hoje você senta à mesa: lê o cardápio, faz o pedido, avisa o que não come e pede a conta, tudo com gentileza.',
  objetivos: ['Pedir com I’d like…', 'Usar some, any, much e many', 'Ler o cardápio e avisar o que não come', 'Pedir a conta'],
  blocos: [
    { t: 'Eu gostaria de…', p: '{I want} funciona, mas soa como “eu quero!”. No restaurante, prefira {I’d like…}, que é “eu gostaria”. Cuidado para não trocar por {I like}, “eu gosto”.', cmp: [['Eu gosto de peixe.', 'I like fish.'], ['Eu gostaria de peixe.', 'I’d like fish.']],
      ex: [['I’d like the chicken, please.', 'Eu gostaria do frango, por favor.', 'áid láik dâ tchíken, plíz'], ['What would you like to drink?', 'O que gostaria de beber?', 'uát uúd iú láik tu drínk']] },
    { t: 'O cardápio', p: 'As partes do {menu}: {starters} ou {appetizers} são as entradas, {main courses} são os pratos principais, {sides} são os acompanhamentos e {desserts}, as sobremesas.',
      ex: [['chicken', 'frango', 'tchíken'], ['beef', 'carne bovina', 'bíf'], ['fish', 'peixe', 'fích'], ['rice and beans', 'arroz e feijão', 'ráis énd bínz'], ['a salad', 'uma salada', 'a sélad'], ['ice cream', 'sorvete', 'áis crím']] },
    { t: 'Some e any', p: '{Some} é “um pouco de” ou “alguns”, em frases afirmativas e pedidos. {Any} aparece em perguntas e negativas.', cmp: [['Eu gostaria de um pouco de água.', 'I’d like some water.'], ['Vocês têm suco?', 'Do you have any juice?'], ['Não temos sopa.', 'We don’t have any soup.']],
      ex: [['Can I have some bread?', 'Pode me dar um pouco de pão?', 'kén ái rév sâm bréd'], ['Do you have any vegetarian dishes?', 'Vocês têm pratos vegetarianos?', 'du iú rév éni vedjetérian díchiz']] },
    { t: 'Much e many', p: 'O que se **conta** usa {many}: {many eggs}. O que **não se conta** usa {much}: {much sugar}. Na dúvida, {a lot of} serve para os dois.', cmp: [['muitos ovos', 'many eggs'], ['muito açúcar', 'much sugar'], ['muito de qualquer coisa', 'a lot of']],
      ex: [['Not too much salt, please.', 'Sem muito sal, por favor.', 'nót tú mâtch sólt, plíz'], ['How many people?', 'Quantas pessoas?', 'ráu méni pípol']] },
    { t: 'O que você não come', p: 'Se tem alergia, diga com clareza e **antes** do pedido. {I’m allergic to…} é a frase mais importante. Para preferência, {I don’t eat…} basta.', cmp: [['Sou alérgico a camarão.', 'I’m allergic to shrimp.'], ['Não como carne.', 'I don’t eat meat.'], ['sem cebola', 'without onions']],
      ex: [['I’m allergic to peanuts.', 'Sou alérgico a amendoim.', 'áim alârdjic tu pínâts'], ['Is there milk in this?', 'Tem leite nisto?', 'iz dér mílk in dis'], ['Can I have it without onions?', 'Pode ser sem cebola?', 'kén ái rév it uidáut ânianz']] },
    { t: 'A conta', p: 'Nos Estados Unidos, a conta é {the check}. E a gorjeta ({tip}) é esperada: em geral, de 15% a 20%. Confira se já não veio incluída.',
      ex: [['Can we have the check, please?', 'Pode trazer a conta, por favor?', 'kén uí rév dâ tchék, plíz'], ['Is the tip included?', 'A gorjeta está incluída?', 'iz dâ típ inclúdid'], ['It was delicious!', 'Estava delicioso!', 'it uóz delíchâs']] }
  ],
  pegadinhas: [
    ['pasta', 'Não é pasta de documentos nem de dente, é **massa, macarrão**. Pasta de dente é {toothpaste}.'],
    ['beef', 'Não é bife, é **carne bovina**. Bife é {steak}.'],
    ['I like water', 'Assim você diz que gosta de água. Para pedir: {I’d like some water}.'],
    ['much ou many?', 'Dá para contar? {Many}. Não dá? {Much}. {Many eggs}, {much sugar}.']
  ],
  dialogos: [
    { t: 'Fazendo o pedido', falas: [['Waiter', 'Good evening! Are you ready to order?', 'Boa noite! Já querem pedir?'], ['Paulo', 'Yes. I’d like the fish with rice, please.', 'Sim. Eu gostaria do peixe com arroz, por favor.'], ['Waiter', 'And to drink?', 'E para beber?'], ['Paulo', 'Do you have any fresh juice?', 'Vocês têm suco natural?'], ['Waiter', 'We have orange juice.', 'Temos suco de laranja.'], ['Paulo', 'Perfect. With no ice, please.', 'Perfeito. Sem gelo, por favor.']] },
    { t: 'Avisando a alergia', falas: [['Paulo', 'Excuse me. I’m allergic to shrimp. Is there shrimp in this soup?', 'Com licença. Sou alérgico a camarão. Tem camarão nesta sopa?'], ['Waiter', 'Yes, there is. The chicken soup is safe.', 'Tem, sim. A sopa de frango é segura.'], ['Paulo', 'Can you check with the kitchen, please?', 'Pode confirmar com a cozinha, por favor?'], ['Waiter', 'Of course. One moment.', 'Claro. Um momento.'], ['Paulo', 'Thank you very much.', 'Muito obrigado.']] },
    { t: 'Pedindo a conta (para um dia de treino)', falas: [['Waiter', 'Would you like any dessert?', 'Gostaria de uma sobremesa?'], ['Paulo', 'No, thank you. It was delicious.', 'Não, obrigado. Estava delicioso.'], ['Waiter', 'Anything else?', 'Mais alguma coisa?'], ['Paulo', 'Just the check, please. Is the tip included?', 'Só a conta, por favor. A gorjeta está incluída?'], ['Waiter', 'No, it’s not.', 'Não, não está.']] }
  ],
  ex: [
    M('Você quer pedir frango com gentileza. O que diz?', 'I’d like the chicken, please.', ['I like the chicken, please.', 'I’m the chicken, please.'], '{I like} é “eu gosto”.'),
    G('I’d like ___ water, please.', 'Eu gostaria de um pouco de água, por favor.', ['some'], 'Pedido usa {some}.'),
    G('Do you have ___ juice?', 'Vocês têm suco?', ['any'], 'Pergunta usa {any}.'),
    L([['chicken', 'frango'], ['beef', 'carne bovina'], ['fish', 'peixe'], ['rice', 'arroz'], ['dessert', 'sobremesa']]),
    M('Dá para contar. Qual é a certa?', 'many eggs', ['much eggs', 'many egg'], 'Contável no plural: {many eggs}.'),
    O('Can we have the check please', 'Pode trazer a conta, por favor?', '{The check} é a conta nos Estados Unidos.'),
    M('A pessoa avisa que…', 'tem alergia a camarão', ['adora camarão', 'pediu camarão'], '{I’m allergic to…} avisa a alergia.', 'I’m allergic to shrimp.'),
    G('I’m allergic ___ peanuts.', 'Sou alérgico a amendoim.', ['to'], '{Allergic to}.'),
    D('It was delicious', 'Estava delicioso'),
    M('O garçom quer saber…', 'o que você vai beber', ['o que você vai comer', 'se você quer a conta'], '{Drink} é beber.', 'What would you like to drink?'),
    G('Not too ___ salt, please.', 'Sem muito sal, por favor.', ['much'], 'Sal não se conta: {much}.'),
    D('I’d like the fish, please', 'Eu gostaria do peixe, por favor', ['I would like the fish please', 'I’d like the fish']),
    M('No cardápio está escrito “pasta”. O que é?', 'Macarrão', ['Patê', 'Pão'], '{Pasta} é massa.'),
    O('Is there milk in this', 'Tem leite nisto?', '{Is there…?} pergunta se tem.'),
    M('“The tip is not included.” O que você ainda deve pagar?', 'A gorjeta', ['O imposto', 'A bebida'], '{Tip} é gorjeta.', 'The tip is not included.'),
    G('Can I have it ___ onions?', 'Pode ser sem cebola?', ['without'], '{Without} é sem.'),
    M('“I’d like a steak.” O que a pessoa pediu?', 'Um bife', ['Um palito', 'Um ensopado'], '{Steak} é bife; {beef} é carne bovina.', 'I’d like a steak.'),
    D('Do you have any vegetarian dishes', 'Vocês têm pratos vegetarianos?')
  ],
  conversa: { cena: 'A Maria é garçonete. Peça a bebida, o prato e avise uma coisa que você não come. No fim, peça a conta.', papel: 'You are a friendly waitress. Offer a drink, take the order, and include one small complication (one dish is not available). Ask if he has any allergies. Then offer dessert and bring the check when he asks. Do not ask for card numbers.', sug: ['I’d like the fish, please.', 'Do you have any juice?', 'I don’t eat meat.', 'Can I have the check, please?'] },
  final: ['Para pedir: {I’d like…, please}. {I like} é só gostar.', '{Some} em pedidos; {any} em perguntas e negativas.', 'Conta? {Many}. Não conta? {Much}.', 'Alergia se avisa antes: {I’m allergic to…}'],
  tarefa: ['Procure na internet um cardápio em inglês e escolha entrada, prato e bebida.', 'Faça o pedido em voz alta, do começo ao fim.', 'Escreva no caderno a frase que avisa o que você não come ou não pode comer.']
};
