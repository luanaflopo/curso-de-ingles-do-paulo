AULAS[13] = {
  resumo: 'Hoje você conta como é o seu dia. O presente simples é o tempo mais usado do inglês, e a única novidade é um S que os brasileiros vivem esquecendo.',
  objetivos: ['Contar o que você faz todo dia', 'Pôr o S com he e she', 'Dizer não com don’t e doesn’t', 'Usar always, usually, sometimes e never'],
  blocos: [
    { t: 'O que se repete', p: 'Para hábitos, use o verbo sem nada: {I watch}, {we watch}, {they watch}. Muito mais simples que as nossas terminações.', cmp: [['eu assisto, nós assistimos', 'I watch → we watch']],
      ex: [['I wake up at seven.', 'Acordo às sete.', 'ái uêik âp ét séven'], ['I have breakfast at home.', 'Tomo café da manhã em casa.', 'ái rév brékfast ét rôum'], ['We watch videos at night.', 'Assistimos a vídeos à noite.', 'uí uótch vídiouz ét náit']] },
    { t: 'O S de he e she', p: 'Só com {he}, {she} e {it} o verbo ganha **S**. Depois de CH, SH, S, X e O, ganha **ES**. {Have} vira {has}.', cmp: [['ele trabalha', 'he works'], ['ela assiste', 'she watches'], ['ele vai', 'he goes'], ['ela tem', 'she has']],
      ex: [['She works in a bank.', 'Ela trabalha num banco.', 'chi uârks in a bénk'], ['He goes to the market.', 'Ele vai ao mercado.', 'hi gôuz tu dâ márket'], ['My wife has a small shop.', 'Minha esposa tem uma lojinha.', 'mai uáif réz a smól chóp']] },
    { t: 'Dizer não', p: 'O ajudante volta: {don’t} para {I, you, we, they} e {doesn’t} para {he, she, it}. Com {doesn’t}, o S do verbo **desaparece**: ele já está no ajudante.', cmp: [['Não acordo cedo.', 'I don’t wake up early.'], ['Ela não trabalha.', 'She doesn’t work.']],
      ex: [['I don’t work on Mondays.', 'Não trabalho às segundas.', 'ái dôunt uârk on mândeiz'], ['He doesn’t like coffee.', 'Ele não gosta de café.', 'hi dâzant láik cófi']] },
    { t: 'Com que frequência', p: 'As palavras de frequência ficam **antes do verbo**. Com {to be}, ficam depois: {I am always}.', cmp: [['sempre (100%)', 'always'], ['geralmente', 'usually'], ['às vezes', 'sometimes'], ['nunca (0%)', 'never']],
      ex: [['I always drink water in the morning.', 'Sempre bebo água de manhã.', 'ái ólueiz drínk uórer in dâ mórning'], ['She usually calls me on Sundays.', 'Ela geralmente me liga aos domingos.', 'chi iújuali cólz mi on sândeiz'], ['He is never late.', 'Ele nunca se atrasa.', 'hi iz néver lêit']] },
    { t: 'As ações do dia', p: 'Decore em bloco, como expressões inteiras.',
      ex: [['get up', 'levantar-se', 'guét âp'], ['take a shower', 'tomar banho', 'têik a cháuer'], ['go for a walk', 'sair para caminhar', 'gôu for a uók'], ['take a nap', 'tirar um cochilo', 'têik a nép'], ['go to bed', 'ir dormir', 'gôu tu béd']] },
    { t: 'Ligando as ideias', p: 'Três palavrinhas transformam frases soltas numa história: {first} (primeiro), {then} (depois) e {after that} (depois disso).',
      ex: [['First, I make coffee.', 'Primeiro, faço café.', 'fârst, ái mêik cófi'], ['Then I read my messages.', 'Depois leio minhas mensagens.', 'dén ái ríd mai méssidjiz'], ['After that, I go for a walk.', 'Depois disso, saio para caminhar.', 'áfter dét, ái gôu for a uók']] }
  ],
  pegadinhas: [
    ['attend', 'Não é atender, é **comparecer, frequentar**. Atender o telefone é {answer the phone}.'],
    ['resume', 'Não é resumir, é **retomar**. Resumir é {summarize}.'],
    ['She work', 'Esqueceram o S! Com {he} e {she}: {She works}.'],
    ['She doesn’t works', 'S demais. Depois de {doesn’t}, o verbo fica puro: {She doesn’t work}.']
  ],
  dialogos: [
    { t: 'Um dia comum', falas: [['Ana', 'What do you do on weekdays, Paulo?', 'O que você faz durante a semana, Paulo?'], ['Paulo', 'I usually wake up at seven. First, I make coffee.', 'Geralmente acordo às sete. Primeiro, faço café.'], ['Ana', 'And then?', 'E depois?'], ['Paulo', 'Then I go for a walk. In the afternoon, I watch videos.', 'Depois saio para caminhar. À tarde, assisto a vídeos.'], ['Ana', 'Do you take a nap?', 'Você tira um cochilo?'], ['Paulo', 'Sometimes! It’s the best part of the day.', 'Às vezes! É a melhor parte do dia.']] },
    { t: 'Falando de um amigo', falas: [['Tom', 'Does your friend Ben live here?', 'Seu amigo Ben mora aqui?'], ['Paulo', 'No, he doesn’t. He lives in Chicago.', 'Não. Ele mora em Chicago.'], ['Tom', 'What does he do?', 'O que ele faz?'], ['Paulo', 'He works in a school. He never stops!', 'Ele trabalha numa escola. Nunca para!']] },
    { t: 'Mensagem de bom dia (para um dia de treino)', falas: [['Ana', 'Good morning! Do you always wake up early?', 'Bom dia! Você sempre acorda cedo?'], ['Paulo', 'Not always. On Sundays, I sleep late.', 'Nem sempre. Aos domingos, durmo até tarde.'], ['Ana', 'Me too! I don’t have breakfast on Sundays. I have lunch!', 'Eu também! Aos domingos não tomo café da manhã. Eu almoço!']] }
  ],
  ex: [
    G('She ___ in a bank.', 'Ela trabalha num banco. (work)', ['works'], 'Com {she}, o verbo ganha S.'),
    M('“Ele não gosta de café” em inglês é…', 'He doesn’t like coffee.', ['He doesn’t likes coffee.', 'He don’t like coffee.'], 'Depois de {doesn’t}, sem S.'),
    L([['always', 'sempre'], ['usually', 'geralmente'], ['sometimes', 'às vezes'], ['never', 'nunca'], ['then', 'depois']]),
    G('He ___ to the market on Fridays.', 'Ele vai ao mercado às sextas. (go)', ['goes'], '{Go} ganha ES: {goes}.'),
    O('I always drink water', 'Sempre bebo água.', 'A frequência vem antes do verbo.'),
    M('O que a pessoa faz primeiro?', 'Faz café', ['Lê as mensagens', 'Sai para caminhar'], '{First} é primeiro.', 'First, I make coffee. Then I read my messages.'),
    D('I wake up at seven', 'Acordo às sete', ['I wake up at 7']),
    G('I ___ work on Mondays.', 'Não trabalho às segundas.', ['don’t', 'do not'], 'Com {I}, o ajudante é {don’t}.'),
    M('Qual está correta?', 'He is never late.', ['He never is late.', 'He is late never.'], 'Com {to be}, a frequência vem depois do verbo.'),
    G('My wife ___ a small shop.', 'Minha esposa tem uma lojinha. (have)', ['has'], '{Have} vira {has}.'),
    M('Com que frequência ela liga?', 'Geralmente aos domingos', ['Sempre aos sábados', 'Nunca aos domingos'], '{Usually} é geralmente.', 'She usually calls me on Sundays.'),
    D('I go for a walk', 'Saio para caminhar'),
    O('She watches videos at night', 'Ela assiste a vídeos à noite.', '{Watch} termina em CH: ganha ES.'),
    G('___ he live here?', 'Ele mora aqui?', ['does'], 'Pergunta com {he}: {Does he…?}'),
    M('“I attend an English class.” O que a pessoa faz?', 'Frequenta uma aula de inglês', ['Atende uma turma de inglês', 'Entende a aula de inglês'], '{Attend} é frequentar, comparecer.', 'I attend an English class.'),
    M('“Take a nap” é…', 'tirar um cochilo', ['tomar um banho', 'fazer uma caminhada'], 'Banho é {take a shower}.'),
    O('After that I take a shower', 'Depois disso, tomo banho.', '{After that} abre a frase.'),
    D('He doesn’t like coffee', 'Ele não gosta de café', ['He does not like coffee'])
  ],
  conversa: { cena: 'A Maria quer saber como é o seu dia. Conte a sua rotina com first, then e after that, e pergunte sobre a dela.', papel: 'You are curious about the student’s daily routine. Ask about morning, afternoon and evening, and how often he does things (always, usually, sometimes, never). Ask one question about a friend or family member so that he has to use he/she + S. Tell a short bit about your own invented routine.', sug: ['I wake up at seven.', 'First, I make coffee.', 'I usually go for a walk.', 'And you?'] },
  final: ['Hábito: verbo sem nada. Com {he} e {she}, ganha S: {she works}.', 'Não: {I don’t}, {she doesn’t}. E o S some.', 'Frequência antes do verbo: {I always drink water}.', 'Para contar o dia: {first}, {then}, {after that}.'],
  tarefa: ['Escreva no caderno a sua rotina em 6 frases, com {first}, {then} e {after that}.', 'Conte a rotina de alguém da família: {He wakes up…}, {She works…}', 'Durante o dia, diga em voz alta 3 coisas que você sempre faz.']
};
