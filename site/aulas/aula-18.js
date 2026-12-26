AULAS[18] = {
  resumo: 'Hoje você conta o seu dia do começo ao fim, com comida, casa, tempo e opinião no meio. É a revisão das aulas 13 a 17, com o miniteste do módulo.',
  objetivos: ['Rever as aulas 13 a 17', 'Contar seu dia do começo ao fim', 'Misturar hábito e agora sem se confundir', 'Descobrir o que vale rever'],
  blocos: [
    { t: 'A rotina', p: 'Da aula 13. {He} e {she} ganham S; a negativa usa {don’t} e {doesn’t}; a frequência vem antes do verbo.', cmp: [['ela não trabalha', 'she doesn’t work'], ['eu sempre caminho', 'I always walk']],
      ex: [['She usually wakes up before me.', 'Ela geralmente acorda antes de mim.', 'chi iújuali uêiks âp bifór mi'], ['He doesn’t have breakfast.', 'Ele não toma café da manhã.', 'hi dâzant rév brékfast']] },
    { t: 'À mesa', p: 'Da aula 14. {I’d like} para pedir; {some} e {any}; {many} para o que se conta e {much} para o que não se conta.', cmp: [['Eu gostaria de um pouco de…', 'I’d like some…'], ['Não tem nenhum…', 'There isn’t any…']],
      ex: [['I’d like some soup, please.', 'Eu gostaria de uma sopa, por favor.', 'áid láik sâm súp, plíz'], ['We don’t have any bread.', 'Não temos pão.', 'uí dôunt rév éni bréd']] },
    { t: 'O gosto e o motivo', p: 'Da aula 15. {I like watching}, {I think… because…}, {me too}, {me neither}.',
      ex: [['I like cooking because it’s relaxing.', 'Gosto de cozinhar porque é relaxante.', 'ái láik cúking bicóz its riléksing']] },
    { t: 'Casa e cidade', p: 'Da aula 16. {In}, {on}, {under}, {near}. Curta com -er, longa com {more}. O melhor é {the best}.', cmp: [['mais perto', 'closer'], ['mais confortável', 'more comfortable']],
      ex: [['The sofa is more comfortable than the chair.', 'O sofá é mais confortável que a cadeira.', 'dâ sôufa iz mór câmfterbol dén dâ tchér']] },
    { t: 'Agora ou sempre', p: 'Da aula 17. É o ponto que mais confunde do módulo. **Agora** pede -ing com {to be}. **Sempre** pede o verbo simples.', cmp: [['Bebo café todo dia.', 'I drink coffee every day.'], ['Estou bebendo café agora.', 'I’m drinking coffee now.']],
      ex: [['It rains a lot, but it’s not raining now.', 'Chove muito, mas não está chovendo agora.', 'it rêinz a lót, bât its nót rêining náu']] },
    { t: 'O seu dia inteiro', p: 'Ouça a história, **troque pelos seus dados** e conte em voz alta. São seis frases.',
      ex: [['I wake up at seven and make coffee.', 'Acordo às sete e faço café.'], ['I always read my messages first.', 'Sempre leio minhas mensagens primeiro.'], ['Then I go for a walk near the beach.', 'Depois caminho perto da praia.'], ['I have lunch at home because it’s cheaper.', 'Almoço em casa porque é mais barato.'], ['In the afternoon, I like watching videos.', 'À tarde, gosto de ver vídeos.'], ['Now I’m studying English!', 'Agora estou estudando inglês!']] }
  ],
  pegadinhas: [
    ['attend e resume', '{Attend} é **frequentar** e {resume} é **retomar**.'],
    ['pasta e beef', '{Pasta} é **macarrão** e {beef} é **carne bovina**.'],
    ['novel e mayor', '{Novel} é **romance** e {mayor} é **prefeito**.'],
    ['collar e legend', '{Collar} é **gola** e {legend} é **lenda**.']
  ],
  dialogos: [
    { t: 'Entrevista de vizinho novo', falas: [['Kate', 'Hi! I’m your new neighbor. What’s this street like?', 'Oi! Sou sua nova vizinha. Como é esta rua?'], ['Paulo', 'Hello! It’s quiet. There’s a very good bakery on the corner.', 'Olá! É tranquila. Tem uma padaria muito boa na esquina.'], ['Kate', 'Great! Do you go there every day?', 'Que bom! Você vai lá todo dia?'], ['Paulo', 'Yes, I do. I usually go at eight.', 'Vou, sim. Geralmente às oito.'], ['Kate', 'Does it always rain here?', 'Aqui sempre chove?'], ['Paulo', 'No, it doesn’t! Today is different.', 'Não! Hoje é diferente.']] },
    { t: 'Almoço em casa', falas: [['Paulo', 'Come in! I’m making pasta.', 'Entre! Estou fazendo macarrão.'], ['Ben', 'It smells great! Can I help?', 'O cheiro está ótimo! Posso ajudar?'], ['Paulo', 'Sure. The plates are on the table and the juice is in the fridge.', 'Claro. Os pratos estão na mesa e o suco está na geladeira.'], ['Ben', 'Is there any cheese?', 'Tem queijo?'], ['Paulo', 'Yes, there’s some near the bread.', 'Tem, sim, perto do pão.']] },
    { t: 'Combinando o domingo (para um dia de treino)', falas: [['Ana', 'What do you usually do on Sundays?', 'O que você costuma fazer aos domingos?'], ['Paulo', 'I usually watch a movie. I love old movies.', 'Costumo ver um filme. Adoro filmes antigos.'], ['Ana', 'Me too! They’re better than the new ones.', 'Eu também! São melhores que os novos.'], ['Paulo', 'I agree. Come and watch one with me!', 'Concordo. Venha ver um comigo!']] }
  ],
  ex: [
    M('“Bebo café todo dia” em inglês é…', 'I drink coffee every day.', ['I’m drinking coffee every day.', 'I drinking coffee every day.'], 'Hábito: presente simples.'),
    G('She ___ like onions.', 'Ela não gosta de cebola.', ['doesn’t', 'does not'], 'Com {she}: {doesn’t}.'),
    G('Look! It’s ___.', 'Olhe! Está chovendo. (rain)', ['raining'], 'Agora: -ing.'),
    L([['pasta', 'macarrão'], ['novel', 'romance'], ['mayor', 'prefeito'], ['collar', 'gola'], ['attend', 'frequentar']]),
    O('I’d like some soup please', 'Eu gostaria de uma sopa, por favor.', '{Some} em pedidos.'),
    M('Onde está o suco?', 'Na geladeira', ['Em cima da mesa', 'Perto do pão'], '{In the fridge} é dentro da geladeira.', 'The juice is in the fridge.'),
    G('This sofa is ___ comfortable than that one.', 'Este sofá é mais confortável que aquele.', ['more'], 'Longa: {more}.'),
    M('“I love old movies!” Você também. O que diz?', 'Me too!', ['Me neither!', 'I’m too!'], 'Frase positiva: {Me too}.', 'I love old movies!'),
    D('I usually wake up at seven', 'Geralmente acordo às sete', ['I usually wake up at 7']),
    G('How ___ people are coming?', 'Quantas pessoas vêm?', ['many'], 'Pessoas se contam: {many}.'),
    M('O que a pessoa está fazendo agora?', 'Cozinhando', ['Comendo', 'Lavando a louça'], '{Making pasta} é fazer macarrão.', 'I’m making pasta.'),
    O('She always calls me on Sundays', 'Ela sempre me liga aos domingos.', '{Always} antes do verbo, e S em {calls}.'),
    G('We don’t have ___ bread.', 'Não temos pão.', ['any'], 'Negativa: {any}.'),
    M('Qual está correta?', 'It’s the best bakery here.', ['It’s the most good bakery here.', 'It’s the goodest bakery here.'], '{Good} é irregular: {the best}.'),
    D('It’s not raining now', 'Não está chovendo agora', ['It isn’t raining now']),
    M('Por que ele almoça em casa?', 'É mais barato', ['É mais perto', 'É mais gostoso'], '{Cheaper} é mais barato.', 'I have lunch at home because it’s cheaper.'),
    G('He ___ TV every night.', 'Ele assiste à TV toda noite. (watch)', ['watches'], 'Termina em CH: ES.'),
    O('What’s the weather like today', 'Como está o tempo hoje?', '{Today} vai para o fim.'),
    D('I like cooking', 'Gosto de cozinhar', ['I like to cook']),
    M('São 68 °F lá fora. Está…', 'agradável', ['congelando', 'muito quente'], '68 °F são 20 °C.')
  ],
  conversa: { cena: 'A Maria é a nova vizinha. Conte como é o seu dia, o que está fazendo agora, do que gosta e como é o bairro.', papel: 'You are his new neighbor and very talkative. This is a review of the third module: ask about routine, food, what he likes and why, the neighborhood, the weather, and what he is doing now. Never ask for an address. If he mixes habit and now, react naturally, then correct it in "fix". Finish by inviting him for coffee.', sug: ['I usually wake up at seven.', 'I like watching videos because…', 'There’s a good bakery on the corner.', 'Now I’m studying English.'] },
  final: ['Sempre: {I drink}. Agora: {I’m drinking}.', '{She works}, {she doesn’t work}, {does she work?}', '{I’d like some…}, {we don’t have any…}', '{Cheaper}, {more expensive}, {the best}.'],
  tarefa: ['Grave no celular o seu dia inteiro em 6 frases e compare com a gravação da aula 6.', 'Escreva no caderno 3 pares: {I usually…, but now I’m…}', 'Reveja a aula com mais erros antes do módulo 4.']
};
