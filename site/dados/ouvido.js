// Treino de ouvido: [frase, como a voz deve dizer (se for diferente), tradução, [2 traduções erradas], [[trecho, como soa, o que acontece]]]
var OUVIDO = [
  { t: 'Contrações', s: 'Duas palavras viram uma.', f: [
    ['Hi, everyone! It’s great to see you.', '', 'Oi, gente! É ótimo ver vocês.', ['Oi, gente! Está ficando tarde.', 'Oi, gente! Vejo vocês amanhã.'], [['It’s', 'its', 'It + is numa sílaba só']]],
    ['I’m watching a video.', '', 'Estou assistindo a um vídeo.', ['Vou gravar um vídeo.', 'Assisti ao vídeo.'], [['I’m', 'aim', 'I + am'], ['watching a', 'uótchina', 'as duas palavras se ligam']]],
    ['We’re at the beach.', '', 'Estamos na praia.', ['Fomos à praia.', 'Moramos na praia.'], [['We’re', 'uír', 'we + are quase somem']]],
    ['That’s my brother.', '', 'Aquele é o meu irmão.', ['Esta é a minha mãe.', 'Aquele é o meu vizinho.'], [['That’s', 'déts', 'that + is; som de TH com voz']]],
    ['She’s on the phone.', '', 'Ela está ao telefone.', ['Ela perdeu o telefone.', 'Ela comprou um telefone.'], [['She’s on', 'chízon', 'she + is, ligado à palavra seguinte']]],
    ['Don’t worry about it.', '', 'Não se preocupe com isso.', ['Não fale sobre isso.', 'Não trabalhe tanto.'], [['Don’t', 'dôun', 'o T quase some'], ['about it', 'abáurit', 'o T vira um R rápido, como em “caro”']]],
    ['I can’t find my glasses.', '', 'Não consigo achar meus óculos.', ['Consigo achar meus óculos.', 'Quebrei meus óculos.'], [['can’t', 'kén', 'o T some; a vogal fica forte e é ela que mostra o “não”']]],
    ['What’s your favorite movie?', '', 'Qual é o seu filme favorito?', ['Onde fica o cinema?', 'Qual é a sua música favorita?'], [['What’s your', 'uátchor', 'what + is + your se juntam']]]
  ] },
  { t: 'Ligações', s: 'O fim de uma palavra gruda no começo da outra.', f: [
    ['Turn it off, please.', '', 'Desligue, por favor.', ['Ligue, por favor.', 'Vire à esquerda, por favor.'], [['Turn it off', 'târnirof', 'três palavras soam como uma']]],
    ['Pick up the phone.', '', 'Atenda o telefone.', ['Desligue o telefone.', 'Traga o telefone.'], [['Pick up', 'pikâp', 'o K passa para a palavra seguinte']]],
    ['Come in and sit down.', '', 'Entre e sente-se.', ['Venha e fique de pé.', 'Saia e feche a porta.'], [['Come in and', 'câminen', 'tudo ligado; o D de and some']]],
    ['I need a cup of coffee.', '', 'Preciso de uma xícara de café.', ['Preciso de uma cópia da chave.', 'Quero um copo d’água.'], [['cup of', 'câpa', 'of vira só um “a” fraco']]],
    ['Can I ask you a question?', '', 'Posso fazer uma pergunta?', ['Pode responder à pergunta?', 'Posso pedir uma mesa?'], [['Can I', 'kenái', 'o N liga com I'], ['ask you a', 'éskiua', 'sem pausa entre as três']]],
    ['Take a look at this photo.', '', 'Dê uma olhada nesta foto.', ['Tire uma foto disto.', 'Apague esta foto.'], [['Take a', 'têica', 'o K passa para o “a”'], ['look at', 'lúket', 'uma palavra só']]],
    ['Is it open on Sunday?', '', 'Está aberto no domingo?', ['Abre na segunda?', 'Fecha no domingo?'], [['Is it', 'ízit', 'ligadas'], ['open on', 'ôupenon', 'o N passa para “on”']]],
    ['Thanks for all of your help.', '', 'Obrigado por toda a sua ajuda.', ['Obrigado, não preciso de ajuda.', 'Obrigado por ligar de volta.'], [['all of your', 'ólavior', 'of quase some no meio']]]
  ] },
  { t: 'Reduções', s: 'Gonna, wanna, gotta: na fala, quase todo mundo encurta.', f: [
    ['I’m going to call you later.', 'I’m gonna call you later.', 'Vou ligar para você mais tarde.', ['Liguei para você mais cedo.', 'Vou visitar você mais tarde.'], [['going to', 'gonna', 'going to + verbo vira “gôna”']]],
    ['Do you want to watch a movie?', 'Do you wanna watch a movie?', 'Você quer ver um filme?', ['Você viu o filme?', 'Você quer sair do cinema?'], [['want to', 'wanna', 'want to vira “uóna”']]],
    ['I’ve got to go now.', 'I gotta go now.', 'Tenho que ir agora.', ['Consegui chegar agora.', 'Quero ir com você.'], [['I’ve got to', 'I gotta', 'got to vira “góra”; o ’ve some']]],
    ['Let me show you something.', 'Lemme show you something.', 'Deixa eu te mostrar uma coisa.', ['Me mostre alguma coisa.', 'Deixa eu te vender uma coisa.'], [['Let me', 'lemme', 'o T some']]],
    ['Give me a minute.', 'Gimme a minute.', 'Me dê um minuto.', ['Falta um minuto.', 'Me dê o cardápio.'], [['Give me', 'gimme', 'o V some']]],
    ['Tell them I’m here.', 'Tell ’em I’m here.', 'Diga a eles que estou aqui.', ['Diga a ele que estou longe.', 'Eles disseram que estão aqui.'], [['them', '’em', 'o TH some e fica só “em”']]],
    ['I don’t know what to say.', 'I dunno what to say.', 'Não sei o que dizer.', ['Não sei aonde ir.', 'Não quero dizer nada.'], [['don’t know', 'dunno', 'vira “danôu”']]],
    ['It’s kind of expensive.', 'It’s kinda expensive.', 'É meio caro.', ['É muito barato.', 'É gentil da sua parte.'], [['kind of', 'kinda', 'aqui quer dizer “meio, um pouco”, e não “gentil”']]]
  ] },
  { t: 'Sons que somem', s: 'Frases de vídeos, séries e conversas.', f: [
    ['Don’t forget to like the video.', '', 'Não esqueça de curtir o vídeo.', ['Não gostei do vídeo.', 'Não esqueça de gravar o vídeo.'], [['Don’t forget to', 'dôun forguéta', 'os Ts do meio somem']]],
    ['What did you do last night?', 'What’d you do last night?', 'O que você fez ontem à noite?', ['O que você vai fazer hoje à noite?', 'Onde você dormiu ontem?'], [['did you', 'djiu', 'D + Y soam como “dj”'], ['last night', 'lés náit', 'o T de last some']]],
    ['He must be at home by now.', '', 'Ele já deve estar em casa.', ['Ele precisa sair de casa.', 'Ele acabou de comprar a casa.'], [['must be', 'mâs bi', 'o T some antes de outra consoante']]],
    ['Did you see his new series?', '', 'Você viu a série nova dele?', ['Você viu a irmã nova dele?', 'Você conhece o ator da série?'], [['Did you', 'djiu', 'D + Y soam como “dj”'], ['see his', 'síiz', 'o H de his some no meio da frase']]],
    ['Have you ever been to New York?', '', 'Você já foi a Nova York?', ['Você vai a Nova York?', 'Você mora em Nova York?'], [['Have you ever', 'viuéver', 'have quase some no começo'], ['been to', 'binta', 'to vira “ta”']]],
    ['I should have told her the truth.', 'I shoulda told her the truth.', 'Eu devia ter contado a verdade a ela.', ['Eu vou contar a verdade a ela.', 'Ela devia ter contado a verdade.'], [['should have', 'shoulda', 'have vira só um “a”'], ['told her', 'tôulder', 'o H de her some']]],
    ['You have to see this place.', 'You hafta see this place.', 'Você tem que ver este lugar.', ['Você já viu este lugar.', 'Você tem um lugar para mim.'], [['have to', 'hafta', 'o V soa como F e to vira “ta”']]],
    ['There’s nothing left in the fridge.', '', 'Não sobrou nada na geladeira.', ['A geladeira está à esquerda.', 'Deixei tudo na geladeira.'], [['There’s', 'dérz', 'there + is'], ['left in', 'léftin', 'left aqui é “sobrou”, e não “esquerda”']]]
  ] },
  { t: 'Conversa rápida', s: 'Tudo junto, em frases mais longas.', f: [
    ['What are you going to do this weekend?', 'Whatcha gonna do this weekend?', 'O que você vai fazer neste fim de semana?', ['O que você fez no fim de semana?', 'Aonde você vai na semana que vem?'], [['What are you', 'whatcha', 'três palavras viram “uátcha”'], ['going to', 'gonna', 'redução']]],
    ['I would have called you, but my phone died.', 'I woulda called you, but my phone died.', 'Eu teria ligado, mas meu celular ficou sem bateria.', ['Eu liguei, mas seu celular estava desligado.', 'Eu vou ligar quando comprar um celular.'], [['would have', 'woulda', 'have vira “a”'], ['but my', 'bâmai', 'o T de but some']]],
    ['Could you tell him I’m running a little late?', '', 'Pode dizer a ele que estou um pouco atrasado?', ['Pode dizer a ele que vou correr mais tarde?', 'Ele disse que chegou um pouco tarde?'], [['Could you', 'cúdju', 'D + Y soam como “dj”'], ['tell him', 'télim', 'o H de him some'], ['little', 'lírou', 'o T do meio vira um R rápido']]],
    ['If you want to come with us, let me know.', 'If you wanna come with us, lemme know.', 'Se quiser vir com a gente, me avise.', ['Se você vier, traga alguém.', 'Se não quiser vir, tudo bem.'], [['want to', 'wanna', 'redução'], ['let me', 'lemme', 'o T some']]],
    ['I used to watch that show with my kids every night.', '', 'Eu assistia a esse programa com meus filhos toda noite.', ['Meus filhos usam o relógio toda noite.', 'Vou assistir ao programa com meus filhos hoje.'], [['used to', 'iústa', 'o D some e to vira “ta”'], ['that show', 'dé chôu', 'o T de that some']]],
    ['It’s not that I don’t like it, it’s just too long.', '', 'Não é que eu não goste, é só longo demais.', ['Eu não gosto, porque é muito longo.', 'Eu gosto, mesmo sendo muito curto.'], [['like it', 'láikit', 'ligadas'], ['just too', 'djâstu', 'os dois Ts viram um só']]],
    ['Do you know what time they’re going to get here?', 'Do you know what time they’re gonna get here?', 'Você sabe a que horas eles vão chegar?', ['Você sabe a que horas eles saíram?', 'Você sabe quanto tempo eles vão ficar?'], [['Do you', 'diu', 'quase uma sílaba só'], ['they’re going to', 'they’re gonna', 'contração e redução juntas']]],
    ['Before we start, let me tell you a quick story.', 'Before we start, lemme tell you a quick story.', 'Antes de começar, deixa eu contar uma história rápida.', ['Depois de começar, conto a história toda.', 'Antes de sair, me conte uma história.'], [['let me', 'lemme', 'o T some'], ['tell you a', 'téliua', 'sem pausa entre as três']]]
  ] }
];
// Shadowing: *palavra* marca o que se fala com mais força
var SOMBRA = [
  ['*Good* to *see* you!', 'Que bom ver você!'],
  ['*How* was your *day*?', 'Como foi o seu dia?'],
  ['I’m *watching* a *video*.', 'Estou assistindo a um vídeo.'],
  ['Can I *ask* you a *question*?', 'Posso fazer uma pergunta?'],
  ['I *don’t* *know* the *word*.', 'Não sei a palavra.'],
  ['*Let* me *think* for a *second*.', 'Deixa eu pensar um segundo.'],
  ['I *went* to the *beach* on *Sunday*.', 'Fui à praia no domingo.'],
  ['I’m going to *call* you *tomorrow*.', 'Vou ligar para você amanhã.'],
  ['It *depends* on the *weather*.', 'Depende do tempo.'],
  ['I *like* the *place*, but it’s *too* *expensive*.', 'Gosto do lugar, mas é caro demais.']
];
