AULAS[11] = {
  resumo: 'Hoje você anda pela cidade: compra passagem, pergunta como chegar e entende as direções, mesmo quando a pessoa fala rápido.',
  objetivos: ['Comprar passagem', 'Perguntar como chegar a um lugar', 'Entender turn left, go straight', 'Dizer onde fica: next to, between, across from'],
  blocos: [
    { t: 'Os meios de transporte', p: 'Vai-se {by} bus, {by} train, {by} car. A exceção é a pé: {on foot}. Pegar um transporte é {take}.', cmp: [['de ônibus', 'by bus'], ['a pé', 'on foot'], ['pegar o metrô', 'take the subway']],
      ex: [['I take the bus.', 'Eu pego o ônibus.', 'ái têik dâ bâs'], ['Let’s take a taxi.', 'Vamos pegar um táxi.', 'léts têik a téksi'], ['We go on foot.', 'Vamos a pé.', 'uí gôu on fút']] },
    { t: 'Comprar passagem', p: 'Só ida é {one-way}. Ida e volta é {round trip}. Comece com {A ticket to…}',
      ex: [['A ticket to Boston, please.', 'Uma passagem para Boston, por favor.', 'a tíket tu bóston, plíz'], ['One-way or round trip?', 'Só ida ou ida e volta?', 'uân uêi or ráund tríp'], ['What time does the train leave?', 'A que horas o trem sai?', 'uát táim dâz dâ trêin lív'], ['Which platform?', 'Qual plataforma?', 'uítch plétform']] },
    { t: 'Como chego a…?', p: 'A pergunta que resolve é {How do I get to…?} Com {Excuse me} antes, fica perfeita.', cmp: [['Como chego à praia?', 'How do I get to the beach?'], ['Fica longe?', 'Is it far?']],
      ex: [['Excuse me, how do I get to the museum?', 'Com licença, como chego ao museu?', 'eksquiúz mi, ráu du ái guét tu dâ miuzíam'], ['Is it far from here?', 'Fica longe daqui?', 'iz it fár from ríer'], ['Can I walk there?', 'Dá para ir a pé?', 'kén ái uók dér']] },
    { t: 'As direções', p: 'São poucas palavras: {left}, {right} e {straight}. Para virar, {turn}. Para seguir, {go straight}. {Block} é quarteirão.',
      ex: [['Turn left at the bank.', 'Vire à esquerda no banco.', 'târn léft ét dâ bénk'], ['Turn right on Main Street.', 'Vire à direita na Main Street.', 'târn ráit on mêin strít'], ['Go straight for two blocks.', 'Siga reto por dois quarteirões.', 'gôu strêit for tú blóks'], ['It’s on your left.', 'Fica à sua esquerda.', 'its on iór léft']] },
    { t: 'Onde fica', p: 'Quatro expressões localizam quase tudo. {Across from} é do outro lado da rua, **em frente**.', cmp: [['ao lado do hotel', 'next to the hotel'], ['entre o banco e o café', 'between the bank and the café'], ['em frente ao parque', 'across from the park'], ['na esquina', 'on the corner']],
      ex: [['It’s next to the pharmacy.', 'Fica ao lado da farmácia.', 'its nékst tu dâ fármaci'], ['It’s across from the park.', 'Fica em frente ao parque.', 'its acrós from dâ párk']] },
    { t: 'Repita para confirmar', p: 'O truque de quem viaja: **repita o que entendeu**. Se estiver errado, a pessoa corrige na hora.',
      ex: [['So, left at the bank and then straight?', 'Então, esquerda no banco e depois reto?', 'sôu, léft ét dâ bénk énd dén strêit'], ['Can you show me on the map?', 'Pode me mostrar no mapa?', 'kén iú chôu mi on dâ mép'], ['I’m lost.', 'Estou perdido.', 'áim lóst']] }
  ],
  pegadinhas: [
    ['assist', 'Não é assistir, é **ajudar**. Assistir a um vídeo é {watch}.'],
    ['pull', 'Não é pular, é **puxar**. Pular é {jump}.'],
    ['How I get to…?', 'Falta o ajudante. O natural é {How do I get to…?}'],
    ['right', '{Right} é direita **e** certo. “Turn right” é vire à direita; “That’s right” é isso mesmo.']
  ],
  dialogos: [
    { t: 'Na estação', falas: [['Paulo', 'Good morning. A ticket to Boston, please.', 'Bom dia. Uma passagem para Boston, por favor.'], ['Clerk', 'One-way or round trip?', 'Só ida ou ida e volta?'], ['Paulo', 'Round trip. What time does the train leave?', 'Ida e volta. A que horas o trem sai?'], ['Clerk', 'At ten fifteen, platform four.', 'Às 10h15, plataforma quatro.'], ['Paulo', 'Ten fifteen, platform four. Thank you!', '10h15, plataforma quatro. Obrigado!']] },
    { t: 'Perdido na rua', falas: [['Paulo', 'Excuse me, I’m lost. How do I get to the museum?', 'Com licença, estou perdido. Como chego ao museu?'], ['Woman', 'Go straight for two blocks and turn left at the bank.', 'Siga reto por dois quarteirões e vire à esquerda no banco.'], ['Paulo', 'Two blocks, and left at the bank?', 'Dois quarteirões, e esquerda no banco?'], ['Woman', 'That’s right. It’s across from the park.', 'Isso mesmo. Fica em frente ao parque.'], ['Paulo', 'Is it far?', 'É longe?'], ['Woman', 'No, it’s a five-minute walk.', 'Não, são cinco minutos a pé.']] },
    { t: 'No carro de aplicativo (para um dia de treino)', falas: [['Driver', 'Hi! Are you Paulo?', 'Oi! Você é o Paulo?'], ['Paulo', 'Yes, I am. To the airport, please.', 'Sou, sim. Para o aeroporto, por favor.'], ['Driver', 'No problem. What time is your flight?', 'Sem problema. A que horas é o seu voo?'], ['Paulo', 'At six. Is there traffic?', 'Às seis. Tem trânsito?'], ['Driver', 'A little. Twenty minutes.', 'Um pouco. Vinte minutos.']] }
  ],
  ex: [
    M('“Turn left.” Para onde você vai?', 'Para a esquerda', ['Para a direita', 'Em frente'], '{Left} é esquerda.', 'Turn left.'),
    G('How ___ I get to the museum?', 'Como chego ao museu?', ['do'], '{How do I get to…?}'),
    L([['straight', 'reto'], ['corner', 'esquina'], ['block', 'quarteirão'], ['map', 'mapa'], ['subway', 'metrô']]),
    M('Você quer ir e voltar. Que passagem pede?', 'round trip', ['one-way', 'platform'], '{Round trip} é ida e volta.'),
    G('Go ___ for two blocks.', 'Siga reto por dois quarteirões.', ['straight'], '{Go straight} é seguir reto.'),
    O('It’s next to the pharmacy', 'Fica ao lado da farmácia.', '{Next to} é ao lado de.'),
    D('I’m lost', 'Estou perdido', ['I am lost']),
    M('Onde fica o museu?', 'Em frente ao parque', ['Atrás do parque', 'Dentro do parque'], '{Across from} é em frente, do outro lado da rua.', 'It’s across from the park.'),
    G('Turn ___ at the bank.', 'Vire à direita no banco.', ['right'], '{Right} é direita.'),
    M('A que horas o trem sai?', '10h15', ['10h50', '12h15'], '{Ten fifteen}.', 'The train leaves at ten fifteen.'),
    O('A ticket to Boston please', 'Uma passagem para Boston, por favor.', '{A ticket to…} já é o pedido inteiro.'),
    M('A pessoa explicou o caminho. O que ajuda mais a não errar?', 'Repetir o que você entendeu', ['Dizer “yes” e sair andando', 'Pedir desculpas pelo inglês'], 'Repetindo, a pessoa corrige se for preciso.'),
    D('Is it far from here', 'Fica longe daqui?', ['Is it far']),
    G('I go ___ bus.', 'Vou de ônibus.', ['by'], '{By bus}, {by car}, {by train}.'),
    M('“Can I assist you?” A pessoa quer…', 'ajudar você', ['assistir com você', 'sentar com você'], '{Assist} é ajudar.', 'Can I assist you?'),
    M('A porta diz PULL. O que você faz?', 'Puxo', ['Empurro', 'Pulo'], '{Pull} é puxar; {push} é empurrar.'),
    O('What time does the train leave', 'A que horas o trem sai?', 'Com {the train}, o ajudante é {does}.'),
    D('Can you show me on the map', 'Pode me mostrar no mapa?')
  ],
  conversa: { cena: 'Você está perdido e para a Maria na rua. Pergunte como chegar a um lugar, repita o caminho e confirme.', papel: 'You are a local on the street. He is lost. Give simple directions with 2 or 3 steps (go straight, turn left, next to, across from). Wait for him to repeat them. If he gets one wrong, kindly say it again. Then ask where he is from.', sug: ['Excuse me, I’m lost.', 'How do I get to the beach?', 'Left at the bank and then straight?', 'Is it far?'] },
  final: ['A pergunta-chave: {How do I get to…?}', '{Turn left}, {turn right}, {go straight}.', 'Onde fica: {next to}, {between}, {across from}.', 'Repita o caminho para confirmar.'],
  tarefa: ['Descreva em voz alta o caminho da sua casa até a padaria: {Go straight}, {turn right}…', 'Escreva no caderno onde ficam 3 lugares do bairro, com {next to} e {across from}.', 'Ouça de novo o diálogo “Perdido na rua” e desenhe o caminho.']
};
