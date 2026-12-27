// Temas da conversa livre: [nome, instrução para a Maria]
var TEMAS = [
  ['Vida cotidiana', 'everyday life: morning routine, food, family, weekend, messages from friends'],
  ['Viagens', 'travel: places he knows or wants to visit, hotels, airports, food on trips'],
  ['Opiniões', 'simple opinions about videos, movies, series, music, phones and social media'],
  ['Trabalho', 'work: the job he had before retiring, jobs in his family, what a good job is'],
  ['Histórias', 'short stories: a good memory, a funny day, a trip, a childhood place'],
  ['Situação inesperada', 'a role-play with a small surprise, such as lost luggage, a wrong order in a restaurant, or a phone that does not work. Tell him in one line what the situation is']
];
// Diálogos guiados, sem IA: [fala, tradução, certa, [[errada, por que não]]]
var GUIADAS = [
  { t: 'Mensagem de uma amiga', f: [
    ['Hi, Paulo! How are you today?', 'Oi, Paulo! Como você está hoje?', 'I’m great, thank you! And you?', [['I have great, thanks!', 'Estado usa {to be}: {I’m great}.'], ['I’m from Brazil.', 'Ela perguntou como você está, não de onde você é.']]],
    ['I’m fine! What are you doing?', 'Estou bem! O que você está fazendo?', 'I’m watching a video.', [['I watching a video.', 'Falta o {I’m} antes de {watching}.'], ['I’m a video.', 'Assim você diz que é um vídeo!']]],
    ['Nice! Is it a good video?', 'Legal! O vídeo é bom?', 'Yes, it is. It’s very funny.', [['Yes, is very funny.', 'Falta o sujeito: {it’s} very funny.'], ['Yes, I am.', 'A pergunta é sobre o vídeo: {it is}.']]],
    ['Can you send me the link?', 'Pode me mandar o link?', 'Sure! Here it is.', [['Sure! Here is.', 'Falta o {it}: {Here it is}.'], ['You’re welcome.', 'Isso é “de nada”, e ela ainda não agradeceu.']]],
    ['Thank you! See you on Sunday!', 'Obrigada! Até domingo!', 'You’re welcome! See you on Sunday!', [['Good evening! See you!', '{Good evening} é para chegar, não para se despedir.'], ['See you in Sunday!', 'Com dias da semana, use {on}: {on Sunday}.']]] ] },
  { t: 'No restaurante', f: [
    ['Good evening! A table for one?', 'Boa noite! Mesa para um?', 'Good evening! For two, please.', [['Good night! For two, please.', '{Good night} é despedida. Ao chegar, {Good evening}.'], ['I have two years.', 'Isso não responde. Ela quer saber quantas pessoas são.']]],
    ['Here’s the menu. What would you like to drink?', 'Aqui está o cardápio. O que gostaria de beber?', 'I’d like some water, please.', [['I want water.', 'Dá para entender, mas soa seco. {I’d like…, please} é mais gentil.'], ['I like water.', '{I like} é “eu gosto”. Para pedir, {I’d like}.']]],
    ['And to eat?', 'E para comer?', 'The chicken, please.', [['The kitchen, please.', '{Kitchen} é cozinha. Frango é {chicken}.'], ['The pasta of teeth, please.', '{Pasta} é macarrão. Pasta de dente é {toothpaste}.']]],
    ['Is everything OK with the food?', 'Está tudo certo com a comida?', 'Yes, it’s delicious!', [['Yes, is delicious!', 'Falta o sujeito: {it’s} delicious.'], ['Yes, I’m delicious!', 'Assim você diz que você é delicioso!']]],
    ['Great! Anything else?', 'Ótimo! Mais alguma coisa?', 'Just the check, please.', [['Just the account, please.', '{Account} é conta de banco. No restaurante, {the check}.'], ['Just the bill of light, please.', 'Conta de luz não! Aqui é {the check}.']]] ] },
  { t: 'A mala sumiu', f: [
    ['Hello, sir. How can I help you?', 'Olá, senhor. Como posso ajudar?', 'I can’t find my suitcase.', [['I don’t find my suitcase.', 'Para “não consigo achar”, use {can’t find}.'], ['I lost my flight.', 'Isso seria sobre o voo, não sobre a mala.']]],
    ['I’m sorry to hear that. What color is it?', 'Sinto muito. De que cor ela é?', 'It’s blue.', [['Is blue.', 'O sujeito não some: {It’s blue}.'], ['It has blue.', 'Cor usa {to be}: {It’s blue}.']]],
    ['Is it big or small?', 'É grande ou pequena?', 'It’s a big blue suitcase.', [['It’s a suitcase big and blue.', 'Em inglês, o adjetivo vem antes: {a big blue suitcase}.'], ['Yes, it is.', 'A pergunta pede para escolher: {big} ou {small}.']]],
    ['What’s your last name, please?', 'Qual é o seu sobrenome, por favor?', 'It’s Lima. L, I, M, A.', [['It’s Paulo.', 'Esse é o primeiro nome, {first name}.'], ['I’m sixty-five.', 'Essa é a idade.']]],
    ['Good news! Your suitcase is here!', 'Boa notícia! Sua mala está aqui!', 'Wonderful! Thank you so much!', [['Wonderful! Excuse me!', '{Excuse me} é “com licença”.'], ['Sorry! Goodbye!', 'Ele ajudou você, então agradeça.']]] ] },
  { t: 'No aeroporto', f: [
    ['Good morning. What’s the purpose of your trip?', 'Bom dia. Qual é o motivo da sua viagem?', 'I’m here on vacation.', [['I’m here in vacation.', 'De férias é {on vacation}.'], ['My trip is good.', 'Ele perguntou o motivo da viagem, não como ela está.']]],
    ['How long are you staying?', 'Quanto tempo vai ficar?', 'For ten days.', [['Since ten days.', 'Duração leva {for}: {for ten days}.'], ['Ten kilometers.', '{How long} aqui é tempo, não distância.']]],
    ['Where are you staying?', 'Onde vai ficar?', 'At a hotel downtown.', [['I’m stay in hotel.', 'O natural é {At a hotel} ou {I’m staying at a hotel}.'], ['By plane.', 'Isso responde como você veio, não onde vai ficar.']]],
    ['Are you traveling alone?', 'Está viajando sozinho?', 'No, I’m with a friend.', [['No, I’m with friend.', 'Falta o {a}: {with a friend}.'], ['Yes, please.', '{Yes, please} serve para aceitar algo oferecido.']]],
    ['Welcome! Enjoy your stay.', 'Bem-vindo! Aproveite a estadia.', 'Thank you very much!', [['You’re welcome!', 'Isso é “de nada”. Aqui, agradeça.'], ['Welcome!', 'Quem dá as boas-vindas é quem recebe.']]] ] },
  { t: 'Perguntando o caminho', f: [
    ['Hi! Are you lost? Can I help you?', 'Oi! Está perdido? Posso ajudar?', 'Yes, please. Where’s the museum?', [['Yes, please. Where the museum is?', 'Na pergunta, o verbo vem antes: {Where is the museum?}'], ['No, I’m fine. Goodbye.', 'Você precisa da ajuda. Aproveite!']]],
    ['Go straight and turn left at the bank.', 'Siga reto e vire à esquerda no banco.', 'Straight, then left at the bank. Is it far?', [['Right at the bank. Is far?', 'Ela disse {left}, esquerda. E falta o {it}: {Is it far?}'], ['I don’t need money.', 'O banco é só o ponto de referência.']]],
    ['No, it’s about ten minutes on foot.', 'Não, são uns dez minutos a pé.', 'Great! I can walk there.', [['Great! I can to walk.', 'Depois de {can}, sem {to}: {I can walk}.'], ['Great! I need ten feet.', '{On foot} é “a pé”.']]],
    ['It closes at five, so don’t be late.', 'Fecha às cinco, então não se atrase.', 'Thanks for telling me. What time is it now?', [['Thanks. What hour is now?', 'As horas se perguntam assim: {What time is it?}'], ['It opens at five.', '{Close} é fechar; {open} é abrir.']]],
    ['It’s three thirty. You have time!', 'São três e meia. Dá tempo!', 'Perfect. Have a nice day!', [['Perfect. Good night!', 'São três e meia da tarde: {Good night} é só para a noite.'], ['I have three years.', 'Ela falou das horas, não de idade.']]] ] },
  { t: 'Na farmácia', f: [
    ['Hello. How can I help you?', 'Olá. Como posso ajudar?', 'I have a headache.', [['I’m with pain of head.', 'Tradução ao pé da letra. O natural é {I have a headache}.'], ['I have a head.', 'Assim você diz só que tem uma cabeça!']]],
    ['When did it start?', 'Quando começou?', 'It started this morning.', [['It start this morning.', 'No passado: {started}.'], ['It starts tomorrow.', 'Amanhã ainda não aconteceu!']]],
    ['Are you allergic to any medicine?', 'É alérgico a algum remédio?', 'Yes, I’m allergic to penicillin.', [['Yes, I have allergic of penicillin.', 'Diga {I’m allergic to…}'], ['Yes, I love medicine.', 'Ela quer saber de alergia. Essa resposta importa.']]],
    ['Do you take any other medicine?', 'Toma algum outro remédio?', 'Yes. I have a list here.', [['Yes. I do a list.', 'Ter uma lista: {I have a list}.'], ['No problem.', 'Não responde à pergunta. Diga {yes} ou {no}.']]],
    ['OK. You should also talk to a doctor.', 'Certo. Você também deveria falar com um médico.', 'You’re right. Could you write that down?', [['You have right. Can you to write?', 'Ter razão é {You’re right}, e {can} não leva {to}.'], ['I’m a doctor.', 'Ela aconselhou você a procurar um médico.']]] ] },
  { t: 'Convite para o cinema', f: [
    ['Would you like to see a movie tomorrow?', 'Gostaria de ver um filme amanhã?', 'I’d love to! What time?', [['I like movie tomorrow!', 'Para aceitar um convite: {I’d love to!}'], ['I went yesterday.', 'O convite é para amanhã, e {yesterday} é ontem.']]],
    ['At eight. Is that OK for you?', 'Às oito. Está bom para você?', 'It’s a little late. How about six?', [['Is a little late. Six?', 'Falta o sujeito: {It’s a little late}.'], ['I’m eight.', 'Assim você diz que tem oito anos!']]],
    ['Six is perfect. Do you like comedies?', 'Seis é perfeito. Você gosta de comédias?', 'Yes, but I’d rather see a drama.', [['Yes, but I rather to see a drama.', 'O certo é {I’d rather see}, sem {to}.'], ['Yes, I am.', 'Pergunta com {do} se responde com {do}: {Yes, I do}.']]],
    ['OK! I’ll buy the tickets.', 'Certo! Eu compro os ingressos.', 'Thanks! I’ll pay for the popcorn.', [['Thanks! I pay for the popcorn now.', 'Decisão de agora leva {will}: {I’ll pay}.'], ['I bought the tickets last year.', 'Vocês estão combinando o cinema de amanhã.']]],
    ['Great! See you tomorrow!', 'Ótimo! Até amanhã!', 'See you tomorrow! I can’t wait!', [['See you yesterday!', '{Yesterday} é ontem.'], ['I can’t go!', 'Assim você desmarca! “Mal posso esperar” é {I can’t wait}.']]] ] }
];
