// Diagnóstico e checkpoints: 3 versões de 15 perguntas, com 3 por área (fácil, média, difícil).
// [área, pergunta, certa, erradas, { ouvir, txt }]  ou, na escrita, [área, frase em português, [respostas aceitas]]
var AREAS = { voc: 'Vocabulário', ver: 'Verbos', lei: 'Leitura', esc: 'Escuta', wri: 'Escrita' };
var TESTES = [
  [
    ['voc', 'Como se diz “café da manhã”?', 'breakfast', ['lunch', 'dinner']],
    ['ver', 'She ___ from Canada.', 'is', ['are', 'am']],
    ['lei', 'O que a placa diz?', 'Não abre às segundas', ['Só abre às segundas', 'Fecha mais cedo às segundas'], { txt: 'CLOSED ON MONDAYS' }],
    ['esc', 'Onde a pessoa está?', 'Num restaurante', ['Num aeroporto', 'Numa farmácia'], { ouvir: 'Good evening! A table for two?' }],
    ['wri', 'Eu sou do Brasil.', ['I’m from Brazil', 'I come from Brazil']],
    ['voc', 'Onde você compra remédio?', 'pharmacy', ['library', 'bakery']],
    ['ver', 'He ___ TV every night.', 'watches', ['watch', 'watching']],
    ['lei', 'A que horas é o encontro?', 'Às 8', ['Às 7', 'Foi cancelado'], { txt: 'Hi, Paulo! I’m late. The bus is full. See you at 8, not 7.' }],
    ['esc', 'Quanto custa?', '15 dólares', ['50 dólares', '5 dólares'], { ouvir: 'It’s fifteen dollars.' }],
    ['wri', 'Quanto custa isso?', ['How much is it', 'How much is this', 'How much is that', 'How much does it cost', 'How much does this cost', 'How much does that cost']],
    ['voc', '“The store is crowded.” A loja está…', 'cheia de gente', ['fechada', 'em promoção']],
    ['ver', 'Yesterday I ___ to the beach.', 'went', ['go', 'goed']],
    ['lei', 'Do que a pessoa não gostou?', 'Do café da manhã', ['Do preço', 'Do lago'], { txt: 'We stayed at a small hotel near the lake. The room was cheap, but the breakfast wasn’t very good.' }],
    ['esc', 'O que a pessoa quer saber?', 'Onde fica o metrô', ['Quanto custa o metrô', 'Que horas o metrô fecha'], { ouvir: 'Could you tell me where the nearest subway station is?' }],
    ['wri', 'Eu vou viajar amanhã.', ['I’m going to travel tomorrow', 'I will travel tomorrow', 'I’m traveling tomorrow', 'I’m travelling tomorrow', 'Tomorrow I will travel', 'Tomorrow I’m going to travel', 'Tomorrow I’m traveling', 'I’m going to take a trip tomorrow']]
  ],
  [
    ['voc', 'Como se diz “chave”?', 'key', ['cheese', 'kitchen']],
    ['ver', 'They ___ my friends.', 'are', ['is', 'am']],
    ['lei', 'O que a placa diz?', 'É proibido estacionar', ['O parque está fechado', 'O estacionamento é grátis'], { txt: 'NO PARKING' }],
    ['esc', 'O que a pessoa quer saber?', 'Seu nome', ['Sua idade', 'Seu endereço'], { ouvir: 'What’s your name?' }],
    ['wri', 'Meu nome é Paulo.', ['My name is Paulo', 'My name’s Paulo', 'I’m Paulo']],
    ['voc', 'O que é “luggage”?', 'bagagem', ['linguagem', 'lugar']],
    ['ver', 'She ___ like fish.', 'doesn’t', ['don’t', 'isn’t']],
    ['lei', 'O que você deve levar?', 'Algo para beber', ['Algo para comer', 'Um presente'], { txt: 'Hi! The party is on Saturday at Ana’s house. Please bring something to drink.' }],
    ['esc', 'A que horas o trem sai?', '7h30', ['7h13', '6h30'], { ouvir: 'The train leaves at seven thirty.' }],
    ['wri', 'Onde fica o banheiro?', ['Where is the bathroom', 'Where is the restroom', 'Where is the toilet', 'Where is the men’s room']],
    ['voc', '“My flight was delayed.” O voo…', 'atrasou', ['foi cancelado', 'chegou cedo']],
    ['ver', 'We ___ a great movie last night.', 'saw', ['see', 'seen']],
    ['lei', 'Por que a pessoa está em casa?', 'Está chovendo', ['Está cansada', 'O parque fechou'], { txt: 'I usually walk in the park in the morning, but today it’s raining, so I’m watching videos at home.' }],
    ['esc', 'O que a pessoa pediu?', 'Café com leite, sem açúcar', ['Café com açúcar, sem leite', 'Café puro'], { ouvir: 'I’d like a coffee with milk, but no sugar, please.' }],
    ['wri', 'Ela trabalhou ontem.', ['She worked yesterday', 'Yesterday she worked', 'She was working yesterday']]
  ],
  [
    ['voc', 'Como se diz “segunda-feira”?', 'Monday', ['Sunday', 'Tuesday']],
    ['ver', 'I ___ tired today.', 'am', ['is', 'have']],
    ['lei', 'O que a placa diz?', 'Nunca fecha', ['Abre às 2 horas', 'Fecha à meia-noite'], { txt: 'OPEN 24 HOURS' }],
    ['esc', 'Quando se diz isso?', 'Ao conhecer alguém', ['Ao ir embora', 'Ao pedir desculpas'], { ouvir: 'Nice to meet you!' }],
    ['wri', 'Obrigado pela ajuda.', ['Thank you for your help', 'Thanks for your help', 'Thank you for the help', 'Thanks for the help', 'Thank you for helping', 'Thank you for helping me', 'Thanks for helping me']],
    ['voc', 'No restaurante, o que é “the check”?', 'a conta', ['o cardápio', 'a gorjeta']],
    ['ver', 'What time ___ the store open?', 'does', ['do', 'is']],
    ['lei', 'O que a pessoa está procurando?', 'O telefone', ['O carro', 'O hotel'], { txt: 'Paulo, I’m at the hotel. I can’t find my phone. Did I leave it in your car?' }],
    ['esc', 'O que você deve fazer?', 'Virar à esquerda no banco', ['Virar à direita no banco', 'Passar direto pelo banco'], { ouvir: 'Turn left at the bank.' }],
    ['wri', 'Que horas são?', ['What time is it', 'What’s the time', 'Do you have the time']],
    ['voc', '“I’m looking for my glasses.” A pessoa está…', 'procurando os óculos', ['usando os óculos', 'comprando óculos']],
    ['ver', 'We ___ travel next month.', 'are going to', ['going to', 'went to']],
    ['lei', 'Quem não paga na terça-feira?', 'As crianças', ['Todo mundo', 'Os idosos'], { txt: 'The museum is free on Fridays. On other days, tickets are ten dollars, but children don’t pay.' }],
    ['esc', 'Por que a pessoa não ligou?', 'O telefone ficou sem bateria', ['Ela esqueceu', 'Ela perdeu o telefone'], { ouvir: 'I was going to call you, but my phone died.' }],
    ['wri', 'Eu não fui ao mercado.', ['I didn’t go to the market', 'I didn’t go to the supermarket', 'I didn’t go to the grocery store', 'I didn’t go to the store']]
  ]
];

var FASES = [
  { t: 'Base', o: 'Entender e dizer o essencial sem travar.', l: ['Vocabulário: apresentação, gentileza, números, família', 'Estruturas: to be, perguntas com What, Where e How', 'Escuta: frases curtas, primeiro devagar', 'Fala: frases prontas em voz alta', 'Leitura: placas e mensagens de WhatsApp', 'Escrita: mensagens de 1 ou 2 linhas'] },
  { t: 'Ampliação', o: 'Resolver uma viagem e contar a sua rotina.', l: ['Vocabulário: hotel, comida, compras, direções, rotina', 'Estruturas: presente simples, Can I…?, I’d like…', 'Escuta: velocidade normal', 'Fala: respostas de 2 frases', 'Leitura: cardápios, reservas e legendas curtas', 'Escrita: mensagens com perguntas'] },
  { t: 'Consolidação', o: 'Conversar sobre ontem, hoje e amanhã.', l: ['Vocabulário: opiniões, saúde, viagens', 'Estruturas: passado simples e going to', 'Escuta: vídeos curtos com legenda em inglês', 'Fala: conversas mais longas', 'Leitura: textos curtos do dia a dia', 'Escrita: contar um dia em 5 frases'] }
];
var IGNORAR = ['Present perfect (I have done): aparece depois do A2', 'Listas longas de phrasal verbs', 'Gírias e palavras raras', 'Perder o sotaque: basta ser entendido', 'Filmes sem legenda: comece com legenda em inglês', 'Regras e exceções que não aparecem na conversa'];
var DEPOIS = [
  ['Meses 4 a 6', 'Firmar o A2: 1 conversa livre por semana, cartas e vídeos curtos com legenda em inglês.'],
  ['Meses 7 a 9', 'Histórias e opiniões: contar viagens, comentar vídeos, falar por mais tempo.'],
  ['Meses 10 a 12', 'Assuntos variados e episódios de séries com legenda em inglês, rumo ao B1.']
];
var FOCO = { voc: 'Palavras: revise as cartas em voz alta e crie uma frase com cada uma.', ver: 'Verbos: nas cartas e exercícios, repare em quem faz a ação e quando.', lei: 'Leitura: leia os diálogos das aulas antes de abrir a tradução.', esc: 'Escuta: ouça sem ler, duas vezes, antes de mostrar a frase.', wri: 'Escrita: responda sempre com uma frase completa, não só uma palavra.' };
