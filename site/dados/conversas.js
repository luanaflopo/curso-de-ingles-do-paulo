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
    ['Good news! Your suitcase is here!', 'Boa notícia! Sua mala está aqui!', 'Wonderful! Thank you so much!', [['Wonderful! Excuse me!', '{Excuse me} é “com licença”.'], ['Sorry! Goodbye!', 'Ele ajudou você, então agradeça.']]] ] }
];
